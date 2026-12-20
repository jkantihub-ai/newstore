import { useMemo, useState } from 'react';
import {
  Anchor,
  BookOpen,
  Check,
  Flame,
  LayoutGrid,
  List,
  Plus,
  Rocket,
  Search,
  Shield,
  Shirt,
  Smile,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import {
  ComicItem,
  EditionFormat,
  FranchiseId,
  LanguageOption,
} from '../types';
import { formatINR } from '../utils/whatsapp';
import { ComicCover } from './ComicCover';
import { ScrollReveal } from './ScrollReveal';

interface CatalogueSectionProps {
  comics: ComicItem[];
  loading: boolean;
  onSelectComic: (comic: ComicItem) => void;
  onQuickAdd: (comic: ComicItem, language: LanguageOption) => void;
  activeFormatPreset: EditionFormat | 'All';
  onFormatChange: (format: EditionFormat | 'All') => void;
  activeFranchisePreset?: FranchiseId | 'all';
  onFranchiseChange?: (franchise: FranchiseId | 'all') => void;
}

type SortOption =
  | 'catalogue'
  | 'featured'
  | 'issue-desc'
  | 'price-asc'
  | 'price-desc'
  | 'title-asc';
type ViewMode = 'grid' | 'list';

const FRANCHISE_ORDER: Record<FranchiseId, number> = {
  phantom: 0,
  mandrake: 1,
  'flash-gordon': 2,
  'rip-kirby': 3,
  popeye: 4,
  simpsons: 5,
  'shakti-imprints': 6,
  'illustrated-stories': 7,
  merchandise: 8,
};

const LANGUAGE_ORDER: Record<LanguageOption, number> = {
  English: 0,
  Hindi: 1,
  Bengali: 2,
};

const TAG_ORDER: Record<string, number> = {
  'Pre-Order': 0,
  New: 1,
  'Special Issue': 2,
  'Best Seller': 3,
  'First Reprint': 4,
  Combo: 5,
  'Last 50': 6,
  'Few Left': 7,
};

function compareNaturalTitle(a: ComicItem, b: ComicItem): number {
  const titleCmp = a.title.localeCompare(b.title, undefined, {
    numeric: true,
    sensitivity: 'base',
  });
  if (titleCmp !== 0) return titleCmp;
  return (LANGUAGE_ORDER[a.languages[0]] ?? 9) - (LANGUAGE_ORDER[b.languages[0]] ?? 9);
}

function getNumericIssue(comic: ComicItem): number | null {
  if (comic.issueNumber) {
    const match = comic.issueNumber.match(/^#(\d+)$/);
    if (match) return Number(match[1]);
  }
  const titleMatch = comic.title.match(/#(\d+)\b/);
  if (titleMatch) return Number(titleMatch[1]);
  return null;
}

const FRANCHISE_FILTERS: Array<{ id: FranchiseId | 'all'; label: string }> = [
  { id: 'all', label: 'All Items' },
  { id: 'phantom', label: 'The Phantom' },
  { id: 'mandrake', label: 'Mandrake' },
  { id: 'flash-gordon', label: 'Flash Gordon' },
  { id: 'rip-kirby', label: 'Rip Kirby' },
  { id: 'popeye', label: 'Popeye' },
  { id: 'simpsons', label: 'The Simpsons' },
  { id: 'shakti-imprints', label: 'Shakti Imprints' },
  { id: 'illustrated-stories', label: 'Illustrated Stories' },
  { id: 'merchandise', label: 'Merchandise' },
];

const ALL_FORMATS: Array<EditionFormat | 'All'> = [
  'All',
  'Single Issue',
  'Special Graphic Novel',
  'Combo Pack',
  'Box Set',
  'Merchandise',
];

const LANGUAGE_FILTERS: Array<LanguageOption | 'All'> = ['All', 'English', 'Hindi', 'Bengali'];
const PAGE_SIZE = 24;

export function CatalogueSection({
  comics,
  loading,
  onSelectComic,
  onQuickAdd,
  activeFormatPreset,
  onFormatChange,
  activeFranchisePreset,
  onFranchiseChange,
}: CatalogueSectionProps) {
  const [localFranchise, setLocalFranchise] = useState<FranchiseId | 'all'>('all');
  const franchise = activeFranchisePreset ?? localFranchise;
  const setFranchise = (next: FranchiseId | 'all') => {
    if (onFranchiseChange) {
      onFranchiseChange(next);
    } else {
      setLocalFranchise(next);
    }
  };
  const [language, setLanguage] = useState<LanguageOption | 'All'>('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('catalogue');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  // Live counts for franchise tabs
  const franchiseCounts = useMemo(() => {
    const counts: Record<FranchiseId | 'all', number> = {
      all: comics.length,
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
    for (const item of comics) {
      counts[item.franchise] += 1;
    }
    return counts;
  }, [comics]);

  // Live counts for language pills scoped to selected franchise + format
  const languageCounts = useMemo(() => {
    const scoped = comics.filter((item) => {
      if (franchise !== 'all' && item.franchise !== franchise) return false;
      if (activeFormatPreset !== 'All' && item.format !== activeFormatPreset) return false;
      return true;
    });
    const counts: Record<LanguageOption | 'All', number> = {
      All: scoped.length,
      English: 0,
      Hindi: 0,
      Bengali: 0,
    };
    for (const item of scoped) {
      for (const lang of item.languages) {
        counts[lang] += 1;
      }
    }
    return counts;
  }, [comics, franchise, activeFormatPreset]);

  // Only show format filters that actually have items in the catalogue
  const availableFormats = useMemo(() => {
    const present = new Set<EditionFormat>(comics.map((c) => c.format));
    return ALL_FORMATS.filter((fmt) => fmt === 'All' || present.has(fmt));
  }, [comics]);

  const filteredComics = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = comics.filter((item) => {
      if (franchise !== 'all' && item.franchise !== franchise) return false;
      if (activeFormatPreset !== 'All' && item.format !== activeFormatPreset) return false;
      if (language !== 'All' && !item.languages.includes(language)) return false;
      if (q) {
        const haystack =
          `${item.title} ${item.subtitle} ${item.franchiseLabel} ${item.sku} ${item.isbn ?? ''} ${item.highlightTag ?? ''} ${item.languages.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'catalogue') {
      return list;
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price || compareNaturalTitle(a, b));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price || compareNaturalTitle(a, b));
    }
    if (sortBy === 'title-asc') {
      return [...list].sort(compareNaturalTitle);
    }
    if (sortBy === 'issue-desc') {
      return [...list].sort((a, b) => {
        const ai = getNumericIssue(a);
        const bi = getNumericIssue(b);
        if (ai !== null && bi !== null && ai !== bi) return bi - ai;
        if (ai !== null && bi === null) return -1;
        if (ai === null && bi !== null) return 1;
        return (
          FRANCHISE_ORDER[a.franchise] - FRANCHISE_ORDER[b.franchise] ||
          compareNaturalTitle(a, b)
        );
      });
    }
    // Featured: spotlight items first, then tagged priority, franchise, language, numeric issue desc
    return [...list].sort((a, b) => {
      const aFeat = a.featured ? 0 : 1;
      const bFeat = b.featured ? 0 : 1;
      if (aFeat !== bFeat) return aFeat - bFeat;

      const aTag = a.highlightTag ? (TAG_ORDER[a.highlightTag] ?? 8) : 9;
      const bTag = b.highlightTag ? (TAG_ORDER[b.highlightTag] ?? 8) : 9;
      if (aTag !== bTag) return aTag - bTag;

      const fCmp = FRANCHISE_ORDER[a.franchise] - FRANCHISE_ORDER[b.franchise];
      if (fCmp !== 0) return fCmp;

      const lCmp = (LANGUAGE_ORDER[a.languages[0]] ?? 9) - (LANGUAGE_ORDER[b.languages[0]] ?? 9);
      if (lCmp !== 0) return lCmp;

      const ai = getNumericIssue(a);
      const bi = getNumericIssue(b);
      if (ai !== null && bi !== null && ai !== bi) return bi - ai;
      return compareNaturalTitle(a, b);
    });
  }, [comics, franchise, activeFormatPreset, language, query, sortBy]);

  const displayedComics = useMemo(
    () => filteredComics.slice(0, visibleCount),
    [filteredComics, visibleCount]
  );
  const remainingCount = Math.max(0, filteredComics.length - displayedComics.length);

  const resetPagination = () => setVisibleCount(PAGE_SIZE);

  const handleResetAll = () => {
    setFranchise('all');
    onFormatChange('All');
    setLanguage('All');
    setQuery('');
    setSortBy('catalogue');
    resetPagination();
  };

  const handleAdd = (comic: ComicItem) => {
    const chosenLanguage =
      language !== 'All' && comic.languages.includes(language) ? language : comic.languages[0];
    onQuickAdd(comic, chosenLanguage);
    setRecentlyAddedId(comic.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === comic.id ? null : prev));
    }, 1200);
  };

  const hasActiveFilters =
    franchise !== 'all' ||
    activeFormatPreset !== 'All' ||
    language !== 'All' ||
    query.trim().length > 0;

  return (
    <section id="catalogue" className="border-b border-[#E4E4E7] bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#DC2626]">
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0 animate-starburst-spin" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M10 1l2.2 5.4L18 7.5l-4.2 3.8 1.2 5.7L10 14.2 5 17l1.2-5.7L2 7.5l5.8-1.1z"
                />
              </svg>
              <span>Pick a Hero &amp; Start Reading</span>
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
              Official Comic Store
            </h2>
          </div>

          <p key={filteredComics.length} className="text-xs font-semibold text-[#52525B] tabular-nums animate-pop-in">
            Showing {displayedComics.length} of {filteredComics.length} editions
          </p>
        </ScrollReveal>

        {/* Search + Character Tabs */}
        <div className="mt-6 space-y-4 border-y border-[#E4E4E7] py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter by character"
              className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#F4F4F5] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {FRANCHISE_FILTERS.map((f) => {
                const isActive = franchise === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFranchise(f.id);
                      resetPagination();
                    }}
                    className={`group/tab inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer ${
                      isActive
                        ? 'bg-[#DC2626] text-white shadow-sm'
                        : 'text-[#52525B] hover:bg-white hover:text-[#111827]'
                    }`}
                  >
                    <span className="inline-flex transition-transform duration-200 group-hover/tab:scale-125">
                      {f.id === 'all' && <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'phantom' && <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'mandrake' && <Wand2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'flash-gordon' && <Rocket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'rip-kirby' && <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'popeye' && <Anchor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'simpsons' && <Smile className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'shakti-imprints' && <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'illustrated-stories' && <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      {f.id === 'merchandise' && <Shirt className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                    </span>
                    <span>{f.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-white/85' : 'text-[#71717A]'
                      }`}
                    >
                      {franchiseCounts[f.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  resetPagination();
                }}
                placeholder="Search title, issue, ISBN..."
                aria-label="Search comics"
                className="min-h-[42px] w-full rounded-lg border border-[#D4D4D8] bg-white pl-9 pr-9 text-sm text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    resetPagination();
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#52525B] hover:text-[#111827] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Language Pills + Format Tabs + Sort & View Toggle */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <div
                role="group"
                aria-label="Filter by language"
                className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {LANGUAGE_FILTERS.map((lang) => {
                  const isActive = language === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setLanguage(lang);
                        resetPagination();
                      }}
                      className={`inline-flex min-h-[34px] items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#DC2626] bg-[#DC2626] text-white'
                          : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#111827] hover:text-[#111827]'
                      }`}
                    >
                      <span>{lang === 'All' ? 'All Languages' : lang}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isActive ? 'text-white/80' : 'text-[#71717A]'
                        }`}
                      >
                        {languageCounts[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Filter by format"
                className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {availableFormats.map((fmt) => {
                  const isActive = activeFormatPreset === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => {
                        onFormatChange(fmt);
                        resetPagination();
                      }}
                      className={`min-h-[32px] border-b-2 px-1 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#111827] text-[#111827]'
                          : 'border-transparent text-[#52525B] hover:text-[#111827]'
                      }`}
                    >
                      {fmt === 'All' ? 'All Formats' : fmt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 md:justify-end">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="text-xs font-semibold text-[#DC2626] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer mr-1"
                >
                  Clear filters
                </button>
              )}

              <select
                aria-label="Sort comics"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  resetPagination();
                }}
                className="min-h-[36px] rounded-lg border border-[#D4D4D8] bg-white px-2.5 py-1 text-xs font-semibold text-[#111827] focus:border-[#111827] focus:outline-none cursor-pointer"
              >
                <option value="catalogue">Sort: Catalogue Order</option>
                <option value="featured">Featured First</option>
                <option value="issue-desc">Issue #: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">Title: A–Z</option>
              </select>

              <div
                role="group"
                aria-label="Catalogue view mode"
                className="inline-flex items-center rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-[#52525B] hover:text-[#111827]'
                  }`}
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-[#52525B] hover:text-[#111827]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Catalogue Results */}
        {loading && comics.length === 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
              <div key={n} className="space-y-3">
                <div className="aspect-[3/4] w-full rounded-lg bg-[#F4F4F5] animate-pulse" />
                <div className="h-3 w-2/3 rounded bg-[#F4F4F5] animate-pulse" />
                <div className="h-4 w-5/6 rounded bg-[#F4F4F5] animate-pulse" />
              </div>
            ))}
          </div>
        ) : filteredComics.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-xl font-bold text-[#111827]">
              Oops — no comics matched that!
            </p>
            <p className="mt-2 text-sm text-[#52525B]">
              Try picking another hero, switching languages, or clearing your search.
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-[#DC2626] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#B91C1C] cursor-pointer"
            >
              Show All {comics.length} Comics
            </button>
          </div>
        ) : viewMode === 'list' ? (
          <div className="mt-6 divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-white">
            {displayedComics.map((comic, idx) => {
              const justAdded = recentlyAddedId === comic.id;
              return (
                <article
                  key={comic.id}
                  style={{ animationDelay: `${Math.min(idx % PAGE_SIZE, 10) * 28}ms` }}
                  className="group flex items-center gap-3.5 p-3 sm:gap-5 sm:p-4 animate-fade-up transition-colors hover:bg-[#FAFAFA]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectComic(comic)}
                    className="h-[72px] w-[54px] shrink-0 overflow-hidden rounded-md bg-[#F4F4F5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                    aria-label={`View details for ${comic.title}`}
                  >
                    {comic.coverImage ? (
                      <img
                        src={comic.coverImage}
                        alt={comic.title}
                        loading="lazy"
                        className="h-full w-full object-contain bg-white transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full flex-col items-center justify-center p-1 text-center text-white"
                        style={{
                          background: `linear-gradient(145deg, ${comic.accentHex} 0%, ${comic.secondaryHex} 100%)`,
                        }}
                      >
                        <span className="font-mono text-[10px] font-semibold leading-tight tabular-nums">
                          {comic.issueNumber ?? (comic.franchise === 'phantom' ? 'PHM' : comic.franchise === 'mandrake' ? 'MAN' : 'POP')}
                        </span>
                        <span className="mt-0.5 text-[8px] font-medium uppercase tracking-wider text-white/80">
                          {comic.languages[0].slice(0, 2)}
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-[11px] font-semibold text-[#52525B]">
                        {comic.franchiseLabel}
                      </span>
                      <span className="text-[#D4D4D8]" aria-hidden="true">·</span>
                      <span className="text-[11px] font-medium text-[#52525B]">
                        {comic.languages.join(', ')}
                      </span>
                      {comic.highlightTag && (
                        <span className="text-[11px] font-semibold text-[#DC2626]">
                          {comic.highlightTag}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectComic(comic)}
                      className="mt-0.5 block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                    >
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#111827] group-hover:text-[#DC2626] transition-colors line-clamp-1">
                        {comic.title}
                      </h3>
                    </button>

                    <p className="mt-0.5 text-[11px] text-[#71717A] truncate">
                      {comic.format}
                      {comic.isbn ? ` · ISBN ${comic.isbn}` : ''}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                    <span className="font-mono text-sm sm:text-[15px] font-semibold text-[#111827] tabular-nums">
                      {formatINR(comic.price)}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAdd(comic)}
                      aria-label={`Add ${comic.title} to bag`}
                      className={`relative inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-1.5 rounded-xl px-2.5 sm:px-3.5 text-xs font-bold whitespace-nowrap transition-transform active:scale-95 cursor-pointer ${
                        justAdded
                          ? 'bg-[#15803D] text-white animate-pop-in'
                          : 'bg-[#111827] text-white hover:bg-[#DC2626]'
                      }`}
                    >
                      {justAdded && (
                        <svg
                          viewBox="0 0 40 40"
                          className="animate-burst-pop absolute -inset-3 h-14 w-14 text-[#DC2626]"
                          aria-hidden="true"
                        >
                          <circle cx="8" cy="8" r="2.5" fill="currentColor" />
                          <circle cx="32" cy="8" r="2.5" fill="#166534" />
                          <circle cx="6" cy="30" r="2" fill="#166534" />
                          <circle cx="34" cy="30" r="2" fill="currentColor" />
                        </svg>
                      )}
                      {justAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="hidden sm:inline">Added!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="hidden sm:inline">Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {displayedComics.map((comic, idx) => {
              const justAdded = recentlyAddedId === comic.id;
              return (
                <article
                  key={comic.id}
                  style={{ animationDelay: `${Math.min(idx % PAGE_SIZE, 11) * 32}ms` }}
                  className="group flex flex-col rounded-2xl border border-[#E4E4E7] bg-white p-2.5 sm:p-3 animate-fade-up transition-all duration-200 hover:-translate-y-1 hover:border-[#111827]/25 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onSelectComic(comic)}
                    className="relative w-full overflow-hidden rounded-xl bg-[#FAFAFA] p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
                  >
                    <ComicCover comic={comic} />
                  </button>

                  <div className="mt-2.5 flex flex-1 flex-col px-0.5">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium text-[#52525B]">
                      <span>{comic.languages.join(' · ')}</span>
                      {comic.highlightTag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-[#DC2626]">
                            {comic.highlightTag}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectComic(comic)}
                      className="mt-0.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
                    >
                      <h3 className="text-sm font-bold leading-snug text-[#111827] group-hover:text-[#DC2626] transition-colors line-clamp-2">
                        {comic.title}
                      </h3>
                    </button>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-[#F4F4F5]">
                      <span className="font-mono text-sm sm:text-[15px] font-bold text-[#111827] tabular-nums">
                        {formatINR(comic.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAdd(comic)}
                        aria-label={`Add ${comic.title} to bag`}
                        className={`relative inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl px-3 text-xs font-bold whitespace-nowrap transition-transform active:scale-95 cursor-pointer ${
                          justAdded
                            ? 'bg-[#15803D] text-white animate-pop-in'
                            : 'bg-[#111827] text-white hover:bg-[#DC2626]'
                        }`}
                      >
                        {justAdded && (
                          <svg
                            viewBox="0 0 40 40"
                            className="animate-burst-pop absolute -inset-3 h-14 w-14 text-[#DC2626]"
                            aria-hidden="true"
                          >
                            <circle cx="8" cy="8" r="2.5" fill="currentColor" />
                            <circle cx="32" cy="8" r="2.5" fill="#166534" />
                            <circle cx="6" cy="30" r="2" fill="#166534" />
                            <circle cx="34" cy="30" r="2" fill="currentColor" />
                          </svg>
                        )}
                        {justAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {remainingCount > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="btn-shine inline-flex min-h-[44px] items-center rounded-xl bg-[#111827] px-6 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC2626] active:scale-95 cursor-pointer"
            >
              Show {Math.min(PAGE_SIZE, remainingCount)} More
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filteredComics.length)}
              className="inline-flex min-h-[44px] items-center rounded-xl border-2 border-[#D4D4D8] bg-white px-5 py-2.5 text-sm font-bold text-[#111827] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111827] active:scale-95 cursor-pointer"
            >
              Show All ({filteredComics.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
