import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogueSection } from './components/CatalogueSection';
import { CharacterZoomModal } from './components/CharacterZoomModal';
import { Footer } from './components/Footer';
import { FunBannerStrip } from './components/FunBannerStrip';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProductModal } from './components/ProductModal';
import { WorldsExplorer } from './components/WorldsExplorer';
import { COMIC_CATALOGUE, WORLD_REALMS } from './data/catalogue';
import {
  CartItem,
  CatalogueApiResponse,
  ComicItem,
  CustomerDetails,
  EditionFormat,
  FranchiseId,
  LanguageOption,
} from './types';
import { DEFAULT_STORE_WHATSAPP } from './utils/whatsapp';

const CART_STORAGE_KEY = 'lyfex_comics_bag_v1';
const CUSTOMER_STORAGE_KEY = 'lyfex_comics_customer_v1';
const WHATSAPP_STORAGE_KEY = 'lyfex_comics_whatsapp_v1';

const DEFAULT_CUSTOMER: CustomerDetails = {
  fullName: '',
  phone: '',
  city: '',
  pinCode: '',
  paymentMethod: 'UPI',
  note: '',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [comics, setComics] = useState<ComicItem[]>(COMIC_CATALOGUE);
  const [loadingCatalogue, setLoadingCatalogue] = useState<boolean>(true);

  const [bagItems, setBagItems] = useState<CartItem[]>(() =>
    readJsonStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [customer, setCustomer] = useState<CustomerDetails>(() => {
    const saved = readJsonStorage<Partial<CustomerDetails>>(CUSTOMER_STORAGE_KEY, DEFAULT_CUSTOMER);
    const validMethod = saved.paymentMethod === 'Bank Transfer' ? 'Bank Transfer' : 'UPI';
    return {
      fullName: typeof saved.fullName === 'string' ? saved.fullName : '',
      phone: typeof saved.phone === 'string' ? saved.phone : '',
      city: typeof saved.city === 'string' ? saved.city : '',
      pinCode: typeof saved.pinCode === 'string' ? saved.pinCode : '',
      paymentMethod: validMethod,
      note: typeof saved.note === 'string' ? saved.note : '',
    };
  });
  const [storeWhatsApp, setStoreWhatsApp] = useState<string>(() => {
    try {
      return window.localStorage.getItem(WHATSAPP_STORAGE_KEY) || DEFAULT_STORE_WHATSAPP;
    } catch {
      return DEFAULT_STORE_WHATSAPP;
    }
  });

  const [selectedComic, setSelectedComic] = useState<ComicItem | null>(null);
  const [zoomFranchise, setZoomFranchise] = useState<FranchiseId | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeFormatPreset, setActiveFormatPreset] = useState<EditionFormat | 'All'>('All');
  const [activeFranchisePreset, setActiveFranchisePreset] = useState<FranchiseId | 'all'>('all');
  const [activeSection, setActiveSection] = useState<string>('top');

  const isStaticPages = useMemo(() => {
    const flag = import.meta.env.VITE_STATIC_PAGES === 'true';
    const onGitHubPages =
      typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
    return flag || onGitHubPages;
  }, []);

  const fetchCatalogue = useCallback(async () => {
    if (isStaticPages) {
      setLoadingCatalogue(false);
      return;
    }
    setLoadingCatalogue(true);
    try {
      const response = await fetch('/api/catalogue', { headers: { Accept: 'application/json' } });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as CatalogueApiResponse;
      if (Array.isArray(data.items) && data.items.length > 0) {
        setComics(data.items);
      }
    } catch {
      // Keep default licensed catalogue silently
    } finally {
      setLoadingCatalogue(false);
    }
  }, [isStaticPages]);

  useEffect(() => {
    void fetchCatalogue();

    if (isStaticPages) {
      return;
    }

    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg: { whatsappNumber?: string | null } | null) => {
        if (cfg?.whatsappNumber && !window.localStorage.getItem(WHATSAPP_STORAGE_KEY)) {
          setStoreWhatsApp(cfg.whatsappNumber);
        }
      })
      .catch(() => {
        // Ignore optional config failure
      });
  }, [fetchCatalogue, isStaticPages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage quota errors
    }
  }, [customer]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WHATSAPP_STORAGE_KEY, storeWhatsApp);
    } catch {
      // Ignore storage quota errors
    }
  }, [storeWhatsApp]);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const heroCounts = useMemo<Record<FranchiseId, number>>(() => {
    const counts: Record<FranchiseId, number> = {
      phantom: 0,
      mandrake: 0,
      'flash-gordon': 0,
      'rip-kirby': 0,
      popeye: 0,
      simpsons: 0,
      'shakti-imprints': 0,
      'illustrated-stories': 0,
      merchandise: 0,
    };
    for (const c of comics) counts[c.franchise] += 1;
    return counts;
  }, [comics]);

  const spotlightComics = useMemo<ComicItem[]>(() => {
    const phantom = comics.find((c) => c.franchise === 'phantom' && c.coverImage) ?? comics.find((c) => c.franchise === 'phantom');
    const mandrake = comics.find((c) => c.franchise === 'mandrake' && c.coverImage) ?? comics.find((c) => c.franchise === 'mandrake');
    const popeye = comics.find((c) => c.franchise === 'popeye' && c.coverImage) ?? comics.find((c) => c.franchise === 'popeye');
    const picked = [phantom, mandrake, popeye].filter((item): item is ComicItem => Boolean(item));
    return picked.length === 3 ? picked : comics.slice(0, 3);
  }, [comics]);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'box-sets') {
      setActiveFormatPreset('Box Set');
      setActiveSection('catalogue');
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (sectionId === 'catalogue') {
      setActiveSection('catalogue');
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (sectionId === 'top') {
      setActiveSection('top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddToBag = (comic: ComicItem, language: LanguageOption, quantity = 1) => {
    setBagItems((prev) => {
      const idx = prev.findIndex((i) => i.comicId === comic.id && i.language === language);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: Math.min(20, updated[idx].quantity + quantity),
        };
        return updated;
      }
      return [
        ...prev,
        {
          comicId: comic.id,
          title: comic.title,
          franchiseLabel: comic.franchiseLabel,
          language,
          unitPrice: comic.price,
          quantity,
          sku: comic.sku,
          coverImage: comic.coverImage,
          accentHex: comic.accentHex,
          issueNumber: comic.issueNumber,
        },
      ];
    });
  };

  const handleUpdateQty = (comicId: string, language: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => {
          if (item.comicId === comicId && item.language === language) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (comicId: string, language: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.comicId === comicId && item.language === language))
    );
  };



  return (
    <div className="min-h-screen bg-white text-[#111827] overflow-x-clip">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          spotlightComics={spotlightComics}
          onSelectComic={setSelectedComic}
          onBrowseCatalogue={() => {
            setActiveFormatPreset('All');
            setActiveFranchisePreset('all');
            handleNavigate('catalogue');
          }}
          onExploreWorlds={() => handleNavigate('worlds')}
        />

        <FunBannerStrip
          counts={heroCounts}
          activeFranchise={activeFranchisePreset}
          onPickHero={(hero) => {
            setActiveFranchisePreset(hero);
            setActiveFormatPreset('All');
            handleNavigate('catalogue');
          }}
          onZoomHero={(hero) => setZoomFranchise(hero)}
        />

        <CatalogueSection
          comics={comics}
          loading={loadingCatalogue}
          onSelectComic={setSelectedComic}
          onQuickAdd={(comic, language) => handleAddToBag(comic, language, 1)}
          activeFormatPreset={activeFormatPreset}
          onFormatChange={setActiveFormatPreset}
          activeFranchisePreset={activeFranchisePreset}
          onFranchiseChange={setActiveFranchisePreset}
        />

        <WorldsExplorer
          realms={WORLD_REALMS}
          comics={comics}
          onSelectComic={setSelectedComic}
        />
      </main>

      <Footer storeWhatsApp={storeWhatsApp} onNavigate={handleNavigate} />

      <MobileBottomNav
        activeSection={activeSection}
        bagCount={bagCount}
        onNavigate={handleNavigate}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <ProductModal
        comic={selectedComic}
        storeWhatsApp={storeWhatsApp}
        onClose={() => setSelectedComic(null)}
        onAddToBag={handleAddToBag}
      />

      <CharacterZoomModal
        activeFranchise={zoomFranchise}
        counts={heroCounts}
        comics={comics}
        onChangeFranchise={setZoomFranchise}
        onClose={() => setZoomFranchise(null)}
        onShopFranchise={(hero) => {
          setActiveFranchisePreset(hero);
          setActiveFormatPreset('All');
          handleNavigate('catalogue');
        }}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={bagItems}
        customer={customer}
        storeWhatsApp={storeWhatsApp}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCustomerChange={setCustomer}
        onStoreWhatsAppChange={setStoreWhatsApp}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
