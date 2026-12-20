import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import http from 'http';
import net from 'net';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { COMIC_CATALOGUE, STORE_ORIGIN } from './src/data/catalogue.ts';
import type { CatalogueApiResponse, ComicItem, EditionFormat, FranchiseId, LanguageOption } from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWLISTED_HOSTS = new Set(['store.lyfexdigital.com']);
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

let cachedResponse: { payload: CatalogueApiResponse; expiresAt: number } | null = null;

function isPrivateOrBlockedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === 'metadata.google.internal' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  const ipType = net.isIP(lower);
  if (ipType === 4) {
    const parts = lower.split('.').map(Number);
    if (parts[0] === 127 || parts[0] === 10 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  }
  if (ipType === 6) {
    if (lower === '::1' || lower === '::' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80:')) {
      return true;
    }
  }

  return false;
}

function getSafeExternalFeedUrl(rawUrl: string | undefined): URL | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (isPrivateOrBlockedHost(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function sanitizeText(value: unknown, fallback = '', maxLen = 220): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/<[^>]*>/g, ' ').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned.length > 0 ? cleaned.slice(0, maxLen) : fallback;
}

function sanitizeImageUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (
    trimmed.startsWith('./src/assets/images/') ||
    trimmed.startsWith('./src/assets/covers/') ||
    trimmed.startsWith('/src/assets/images/') ||
    trimmed.startsWith('/src/assets/covers/')
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function parsePositiveNumber(value: unknown, fallback: number): number {
  const num = typeof value === 'number' ? value : typeof value === 'string' ? Number(value.replace(/[^\d.]/g, '')) : NaN;
  return Number.isFinite(num) && num > 0 ? Math.round(num) : fallback;
}

function inferFranchise(title: string, categoryText = ''): { id: FranchiseId; label: string; accent: string; secondary: string } {
  const combined = `${title} ${categoryText}`.toLowerCase();
  if (combined.includes('mandrake')) {
    return { id: 'mandrake', label: 'Mandrake the Magician', accent: '#BE123C', secondary: '#4C0519' };
  }
  if (combined.includes('flash gordon')) {
    return { id: 'flash-gordon', label: 'Flash Gordon', accent: '#1D4ED8', secondary: '#1E3A8A' };
  }
  if (combined.includes('rip kirby')) {
    return { id: 'rip-kirby', label: 'Rip Kirby', accent: '#334155', secondary: '#0F172A' };
  }
  if (combined.includes('popeye')) {
    return { id: 'popeye', label: 'Popeye', accent: '#0369A1', secondary: '#0C4A6E' };
  }
  if (combined.includes('simpson')) {
    return { id: 'simpsons', label: 'The Simpsons', accent: '#B45309', secondary: '#78350F' };
  }
  if (combined.includes('unwanted') || combined.includes('horror tales') || combined.includes('ghost planet')) {
    return { id: 'shakti-imprints', label: 'Shakti Imprints', accent: '#C2410C', secondary: '#7C2D12' };
  }
  if (combined.includes('t-shirt') || combined.includes('standee')) {
    return { id: 'merchandise', label: 'Merchandise', accent: '#BE185D', secondary: '#831843' };
  }
  if (combined.includes('illustrated')) {
    return { id: 'illustrated-stories', label: 'Illustrated Stories', accent: '#92400E', secondary: '#451A03' };
  }
  return { id: 'phantom', label: 'The Phantom', accent: '#5B21B6', secondary: '#2E1065' };
}

function inferFormat(title: string, rawFormat = ''): EditionFormat {
  const combined = `${title} ${rawFormat}`.toLowerCase();
  if (combined.includes('t-shirt') || combined.includes('standee') || combined.includes('merch')) return 'Merchandise';
  if (combined.includes('box')) return 'Box Set';
  if (combined.includes('combo') || combined.includes('bundle') || combined.includes('pack')) return 'Combo Pack';
  if (combined.includes('saga') || combined.includes('special') || combined.includes('graphic novel')) return 'Special Graphic Novel';
  return 'Single Issue';
}

function inferLanguages(raw: unknown): LanguageOption[] {
  const valid: LanguageOption[] = ['English', 'Hindi', 'Bengali'];
  if (Array.isArray(raw)) {
    const found = raw
      .map((item) => sanitizeText(item, ''))
      .filter((item): item is LanguageOption => valid.includes(item as LanguageOption));
    if (found.length > 0) return Array.from(new Set(found));
  }
  if (typeof raw === 'string') {
    const lower = raw.toLowerCase();
    const matched = valid.filter((lang) => lower.includes(lang.toLowerCase()));
    if (matched.length > 0) return matched;
  }
  return ['English'];
}

function normalizeRemoteItem(raw: Record<string, unknown>, index: number, origin: string): ComicItem | null {
  const title = sanitizeText(raw.title ?? raw.name, '', 120);
  if (!title) return null;

  const categoryText = sanitizeText(raw.category ?? raw.product_type ?? raw.franchise ?? raw.tags, '', 100);
  const franchise = inferFranchise(title, categoryText);

  const variantList = Array.isArray(raw.variants) ? (raw.variants as Array<Record<string, unknown>>) : [];
  const firstVariant = variantList[0];

  const offers = typeof raw.offers === 'object' && raw.offers !== null ? (raw.offers as Record<string, unknown>) : null;
  const price = parsePositiveNumber(raw.price ?? firstVariant?.price ?? offers?.price, 249);
  const mrp = Math.max(price, parsePositiveNumber(raw.mrp ?? raw.compare_at_price ?? firstVariant?.compare_at_price, price));

  const rawImages = Array.isArray(raw.images) ? raw.images : [];
  const firstImage =
    raw.coverImage ??
    raw.image ??
    (typeof rawImages[0] === 'string'
      ? rawImages[0]
      : typeof rawImages[0] === 'object' && rawImages[0] !== null
        ? (rawImages[0] as Record<string, unknown>).src
        : undefined);

  const coverImage = sanitizeImageUrl(firstImage);
  const id = sanitizeText(raw.id ?? raw.sku ?? `${franchise.id}-${index + 1}`, `item-${index + 1}`, 64).replace(/[^a-zA-Z0-9_-]/g, '-');
  const sku = sanitizeText(raw.sku ?? firstVariant?.sku ?? id.toUpperCase(), id.toUpperCase(), 32);
  const format = inferFormat(title, sanitizeText(raw.format ?? raw.product_type, '', 60));

  return {
    id,
    sku,
    franchise: franchise.id,
    franchiseLabel: franchise.label,
    title,
    subtitle: sanitizeText(raw.subtitle ?? raw.handle ?? `${franchise.label} Edition`, `${franchise.label} Edition`, 90),
    issueNumber: typeof raw.issueNumber === 'string' ? sanitizeText(raw.issueNumber, '', 16) : undefined,
    format,
    publisher: sanitizeText(raw.publisher ?? raw.vendor, 'Shakti Comics', 60),
    mrp,
    price,
    pages: parsePositiveNumber(raw.pages, 44),
    binding: sanitizeText(raw.binding, format === 'Box Set' ? 'Rigid Slipcase Set' : 'Glossy Paperback', 60),
    languages: inferLanguages(raw.languages ?? raw.language ?? title),
    inStock: typeof raw.inStock === 'boolean' ? raw.inStock : typeof raw.available === 'boolean' ? raw.available : true,
    highlightTag: typeof raw.highlightTag === 'string' ? sanitizeText(raw.highlightTag, '', 28) : undefined,
    description: sanitizeText(
      raw.description ?? raw.body_html,
      `Licensed ${franchise.label} edition fetched dynamically from ${origin}.`,
      360
    ),
    coverImage,
    coverStyle: coverImage ? 'illustrated' : format === 'Box Set' ? 'collector-box' : 'archival-edition',
    accentHex: franchise.accent,
    secondaryHex: franchise.secondary,
    featured: franchise.id === 'phantom' || franchise.id === 'mandrake' || franchise.id === 'popeye',
    sourceUrl: origin,
  };
}

function extractItemsFromPayload(rawBody: string, contentType: string, origin: string): { items: ComicItem[]; challengeDetected: boolean } {
  const challengeDetected =
    rawBody.includes('/aes.js') || rawBody.includes('slowAES.decrypt') || rawBody.includes('document.cookie="__test=');

  if (challengeDetected) {
    return { items: [], challengeDetected: true };
  }

  // Try JSON payload first
  if (contentType.includes('json') || rawBody.trim().startsWith('{') || rawBody.trim().startsWith('[')) {
    try {
      const parsed = JSON.parse(rawBody) as unknown;
      const list = Array.isArray(parsed)
        ? parsed
        : typeof parsed === 'object' && parsed !== null
          ? ((parsed as Record<string, unknown>).products ??
            (parsed as Record<string, unknown>).items ??
            (parsed as Record<string, unknown>).data ??
            [])
          : [];
      if (Array.isArray(list)) {
        const items = list
          .filter((entry): entry is Record<string, unknown> => typeof entry === 'object' && entry !== null)
          .map((entry, idx) => normalizeRemoteItem(entry, idx, origin))
          .filter((item): item is ComicItem => item !== null);
        if (items.length > 0) return { items, challengeDetected: false };
      }
    } catch {
      // Fall through to HTML JSON-LD parsing
    }
  }

  // Try schema.org JSON-LD blocks inside HTML
  const ldJsonMatches = rawBody.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  const extracted: ComicItem[] = [];
  for (const match of ldJsonMatches) {
    try {
      const parsed = JSON.parse(match[1]) as Record<string, unknown> | Array<Record<string, unknown>>;
      const nodes = Array.isArray(parsed) ? parsed : [parsed];
      for (const node of nodes) {
        if (node['@type'] === 'Product') {
          const item = normalizeRemoteItem(node, extracted.length, origin);
          if (item) extracted.push(item);
        } else if (node['@type'] === 'ItemList' && Array.isArray(node.itemListElement)) {
          for (const el of node.itemListElement as Array<Record<string, unknown>>) {
            const product = typeof el.item === 'object' && el.item !== null ? (el.item as Record<string, unknown>) : el;
            const item = normalizeRemoteItem(product, extracted.length, origin);
            if (item) extracted.push(item);
          }
        }
      }
    } catch {
      // Ignore malformed JSON-LD block
    }
  }

  return { items: extracted, challengeDetected: false };
}

async function fetchCatalogueFromRemote(): Promise<CatalogueApiResponse> {
  const customFeed = getSafeExternalFeedUrl(process.env.CATALOGUE_FEED_URL);
  const candidates: URL[] = customFeed
    ? [customFeed]
    : [
        new URL('/products.json', STORE_ORIGIN),
        new URL('/api/products', STORE_ORIGIN),
        new URL('/', STORE_ORIGIN),
      ];

  let lastReason = 'Unable to reach store.lyfexdigital.com directly.';

  for (const candidate of candidates) {
    if (!customFeed && !ALLOWLISTED_HOSTS.has(candidate.hostname)) continue;
    try {
      const response = await fetch(candidate.toString(), {
        headers: {
          Accept: 'application/json, text/html;q=0.8',
          'User-Agent': 'LyfexComicsFlagshipStore/1.0',
        },
        signal: AbortSignal.timeout(5500),
      });

      const contentType = response.headers.get('content-type') || '';
      const rawText = await response.text();
      const { items, challengeDetected } = extractItemsFromPayload(rawText, contentType, candidate.origin);

      if (items.length > 0) {
        return {
          source: 'live',
          origin: candidate.origin,
          fetchedAt: new Date().toISOString(),
          count: items.length,
          notice: null,
          items,
        };
      }

      if (challengeDetected) {
        lastReason = 'store.lyfexdigital.com returned a browser verification challenge instead of a public JSON feed.';
        break;
      }

      lastReason = `${candidate.pathname} responded with HTTP ${response.status} without structured product listings.`;
    } catch (err) {
      const cause = err instanceof Error && 'cause' in err && err.cause instanceof Error ? err.cause.message : '';
      if (cause.toLowerCase().includes('certificate') || cause.toLowerCase().includes('issuer')) {
        lastReason = 'store.lyfexdigital.com HTTPS certificate chain could not be verified by the server.';
      } else {
        lastReason = 'Connection to store.lyfexdigital.com timed out or was refused.';
      }
    }
  }

  return {
    source: 'snapshot',
    origin: STORE_ORIGIN,
    fetchedAt: new Date().toISOString(),
    count: COMIC_CATALOGUE.length,
    notice: `${lastReason} Displaying the verified Phantom, Mandrake & Popeye catalogue snapshot. You can retry Live Sync or import a JSON export directly.`,
    items: COMIC_CATALOGUE,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/config', (_req: Request, res: Response) => {
    const envPhone = (process.env.STORE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
    res.json({
      storeOrigin: STORE_ORIGIN,
      whatsappNumber: envPhone.length >= 10 ? envPhone : null,
      customFeedConfigured: Boolean(getSafeExternalFeedUrl(process.env.CATALOGUE_FEED_URL)),
    });
  });

  app.get('/api/catalogue', async (req: Request, res: Response) => {
    const forceRefresh = req.query.refresh === '1' || req.query.refresh === 'true';

    if (!forceRefresh && cachedResponse && Date.now() < cachedResponse.expiresAt) {
      res.json(cachedResponse.payload);
      return;
    }

    const payload = await fetchCatalogueFromRemote();
    cachedResponse = {
      payload,
      expiresAt: Date.now() + (payload.source === 'live' ? CACHE_TTL_MS : 60 * 1000),
    };
    res.json(payload);
  });

  const isProduction = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  const httpServer = http.createServer(app);

  if (isProduction && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: hmrDisabled
        ? { middlewareMode: true, hmr: false, ws: false }
        : { middlewareMode: true, ws: { server: httpServer } },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Lyfex Comics server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
