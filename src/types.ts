export type FranchiseId =
  | 'phantom'
  | 'mandrake'
  | 'flash-gordon'
  | 'rip-kirby'
  | 'popeye'
  | 'simpsons'
  | 'shakti-imprints'
  | 'illustrated-stories'
  | 'merchandise';

export type EditionFormat =
  | 'Single Issue'
  | 'Special Graphic Novel'
  | 'Combo Pack'
  | 'Box Set'
  | 'Merchandise';

export type LanguageOption = 'English' | 'Hindi' | 'Bengali';

export type CatalogueSourceType = 'live' | 'snapshot' | 'imported';

export interface ComicItem {
  id: string;
  sku: string;
  franchise: FranchiseId;
  franchiseLabel: string;
  title: string;
  subtitle: string;
  issueNumber?: string;
  format: EditionFormat;
  publisher: string;
  isbn?: string;
  mrp: number;
  price: number;
  pages?: number;
  binding?: string;
  languages: LanguageOption[];
  inStock: boolean;
  highlightTag?: string;
  description: string;
  coverImage?: string;
  coverStyle: 'illustrated' | 'collector-box' | 'archival-edition';
  accentHex: string;
  secondaryHex: string;
  featured?: boolean;
  sourceUrl?: string;
}

export interface CatalogueApiResponse {
  source: CatalogueSourceType;
  origin: string;
  fetchedAt: string;
  count: number;
  notice: string | null;
  items: ComicItem[];
}

export interface CartItem {
  comicId: string;
  title: string;
  franchiseLabel: string;
  language: LanguageOption;
  unitPrice: number;
  quantity: number;
  sku: string;
  coverImage?: string;
  accentHex: string;
  issueNumber?: string;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  city: string;
  pinCode: string;
  paymentMethod: 'UPI' | 'Bank Transfer';
  note: string;
}

export interface WorldScene {
  id: string;
  title: string;
  setting: string;
  caption: string;
}

export interface WorldRealm {
  id: FranchiseId;
  name: string;
  heroTitle: string;
  location: string;
  firstPublished: string;
  creatorCredit: string;
  accentHex: string;
  coverImage: string;
  summary: string;
  scenes: WorldScene[];
  keyCharacters: string[];
}
