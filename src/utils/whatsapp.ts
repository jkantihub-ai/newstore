import { CartItem, ComicItem, CustomerDetails, EditionFormat, FranchiseId, LanguageOption } from '../types';

export const DEFAULT_STORE_WHATSAPP = '919822000000';
export const FREE_SHIPPING_THRESHOLD = 999;
export const FLAT_SHIPPING_FEE = 70;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
}

export function cleanWhatsAppDigits(input: string): string {
  const digits = input.replace(/\D/g, '');
  return digits.length >= 10 ? digits : DEFAULT_STORE_WHATSAPP;
}

export function buildSingleItemWhatsAppMessage(
  title: string,
  sku: string,
  language: LanguageOption,
  unitPrice: number,
  quantity: number
): string {
  const lineTotal = unitPrice * quantity;
  const shipping = calculateShipping(lineTotal);
  const grandTotal = lineTotal + shipping;

  return [
    'Hello store.lyfexdigital.com! Order via WhatsApp:',
    '',
    `• ${title} (${language})`,
    `  SKU: ${sku} | Qty: ${quantity} × ${formatINR(unitPrice)} = ${formatINR(lineTotal)}`,
    '',
    `Subtotal: ${formatINR(lineTotal)}`,
    `Shipping: ${shipping === 0 ? 'Free' : formatINR(shipping)}`,
    `Estimated Total: ${formatINR(grandTotal)}`,
    '',
    'Please confirm stock availability and payment details.',
  ].join('\n');
}

export function buildCartWhatsAppMessage(items: CartItem[], customer: CustomerDetails): string {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shipping = calculateShipping(subtotal);
  const grandTotal = subtotal + shipping;

  const lines: string[] = [
    'Hello store.lyfexdigital.com! New Order via WhatsApp:',
    '',
    'Selected Items:',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.title} (${item.language}) — Qty ${item.quantity} × ${formatINR(item.unitPrice)} = ${formatINR(item.unitPrice * item.quantity)} [${item.sku}]`
    ),
    '',
    `Subtotal: ${formatINR(subtotal)}`,
    `Shipping: ${shipping === 0 ? 'Free' : formatINR(shipping)}`,
    `Order Total: ${formatINR(grandTotal)}`,
    `Payment Preference: ${customer.paymentMethod}`,
  ];

  const hasCustomerInfo =
    customer.fullName.trim() || customer.phone.trim() || customer.city.trim() || customer.pinCode.trim();

  if (hasCustomerInfo) {
    lines.push('', 'Delivery Details:');
    if (customer.fullName.trim()) lines.push(`Name: ${customer.fullName.trim()}`);
    if (customer.phone.trim()) lines.push(`Phone: ${customer.phone.trim()}`);
    if (customer.city.trim() || customer.pinCode.trim()) {
      const location = [customer.city.trim(), customer.pinCode.trim()].filter(Boolean).join(' - ');
      lines.push(`Location: ${location}`);
    }
  }

  if (customer.note.trim()) {
    lines.push('', `Note: ${customer.note.trim()}`);
  }

  lines.push('', 'Please confirm availability and dispatch timeline.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = cleanWhatsAppDigits(phoneDigits);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

function safeImageUrl(value: unknown): string | undefined {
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
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function parseImportedCatalogueJson(rawJson: string): { items: ComicItem[]; error: string | null } {
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    const list = Array.isArray(parsed)
      ? parsed
      : typeof parsed === 'object' && parsed !== null
        ? ((parsed as Record<string, unknown>).products ??
          (parsed as Record<string, unknown>).items ??
          (parsed as Record<string, unknown>).data ??
          null)
        : null;

    if (!Array.isArray(list) || list.length === 0) {
      return { items: [], error: 'JSON must be a non-empty array or contain a "products"/"items" array.' };
    }

    const items: ComicItem[] = [];
    list.forEach((raw, idx) => {
      if (typeof raw !== 'object' || raw === null) return;
      const obj = raw as Record<string, unknown>;
      const title = typeof obj.title === 'string' ? obj.title.trim() : typeof obj.name === 'string' ? obj.name.trim() : '';
      if (!title) return;

      const lower = `${title} ${String(obj.category ?? obj.product_type ?? '')}`.toLowerCase();
      let franchise: FranchiseId = 'phantom';
      let franchiseLabel = 'The Phantom';
      let accentHex = '#5B21B6';
      let secondaryHex = '#2E1065';

      if (lower.includes('mandrake')) {
        franchise = 'mandrake';
        franchiseLabel = 'Mandrake the Magician';
        accentHex = '#BE123C';
        secondaryHex = '#4C0519';
      } else if (lower.includes('flash gordon')) {
        franchise = 'flash-gordon';
        franchiseLabel = 'Flash Gordon';
        accentHex = '#1D4ED8';
        secondaryHex = '#1E3A8A';
      } else if (lower.includes('rip kirby')) {
        franchise = 'rip-kirby';
        franchiseLabel = 'Rip Kirby';
        accentHex = '#334155';
        secondaryHex = '#0F172A';
      } else if (lower.includes('popeye')) {
        franchise = 'popeye';
        franchiseLabel = 'Popeye';
        accentHex = '#0369A1';
        secondaryHex = '#0C4A6E';
      } else if (lower.includes('simpson')) {
        franchise = 'simpsons';
        franchiseLabel = 'The Simpsons';
        accentHex = '#B45309';
        secondaryHex = '#78350F';
      } else if (lower.includes('t-shirt') || lower.includes('standee')) {
        franchise = 'merchandise';
        franchiseLabel = 'Merchandise';
        accentHex = '#BE185D';
        secondaryHex = '#831843';
      } else if (lower.includes('illustrated')) {
        franchise = 'illustrated-stories';
        franchiseLabel = 'Illustrated Stories';
        accentHex = '#92400E';
        secondaryHex = '#451A03';
      }

      const format: EditionFormat = lower.includes('t-shirt') || lower.includes('standee')
        ? 'Merchandise'
        : lower.includes('box')
          ? 'Box Set'
          : lower.includes('combo') || lower.includes('pack')
            ? 'Combo Pack'
            : lower.includes('special') || lower.includes('saga')
              ? 'Special Graphic Novel'
              : 'Single Issue';

      const priceNum = Number(String(obj.price ?? 249).replace(/[^\d.]/g, ''));
      const price = Number.isFinite(priceNum) && priceNum > 0 ? Math.round(priceNum) : 249;
      const mrpNum = Number(String(obj.mrp ?? obj.compare_at_price ?? price).replace(/[^\d.]/g, ''));
      const mrp = Number.isFinite(mrpNum) && mrpNum >= price ? Math.round(mrpNum) : price;

      const langs: LanguageOption[] = Array.isArray(obj.languages)
        ? obj.languages.filter((l): l is LanguageOption => l === 'English' || l === 'Hindi' || l === 'Bengali')
        : ['English'];

      const coverImage = safeImageUrl(obj.coverImage ?? obj.image);

      items.push({
        id: String(obj.id ?? obj.sku ?? `import-${idx + 1}`).replace(/[^a-zA-Z0-9_-]/g, '-'),
        sku: String(obj.sku ?? `IMP-${idx + 1}`).slice(0, 32),
        franchise,
        franchiseLabel,
        title: title.slice(0, 120),
        subtitle: String(obj.subtitle ?? `${franchiseLabel} Edition`).slice(0, 90),
        issueNumber: typeof obj.issueNumber === 'string' ? obj.issueNumber : undefined,
        format,
        publisher: String(obj.publisher ?? obj.vendor ?? 'Shakti Comics').slice(0, 60),
        mrp,
        price,
        pages: Number.isFinite(Number(obj.pages)) && Number(obj.pages) > 0 ? Math.round(Number(obj.pages)) : 44,
        binding: String(obj.binding ?? (format === 'Box Set' ? 'Rigid Slipcase Set' : 'Glossy Paperback')),
        languages: langs.length > 0 ? langs : ['English'],
        inStock: typeof obj.inStock === 'boolean' ? obj.inStock : true,
        highlightTag: typeof obj.highlightTag === 'string' ? obj.highlightTag : undefined,
        description: String(obj.description ?? `Imported licensed ${franchiseLabel} edition.`).slice(0, 320),
        coverImage,
        coverStyle: coverImage ? 'illustrated' : format === 'Box Set' ? 'collector-box' : 'archival-edition',
        accentHex,
        secondaryHex,
      });
    });

    if (items.length === 0) {
      return { items: [], error: 'No valid products with a "title" or "name" field were found.' };
    }

    return { items, error: null };
  } catch {
    return { items: [], error: 'Invalid JSON syntax. Please check your catalogue JSON and try again.' };
  }
}
