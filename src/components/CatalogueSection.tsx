import { useMemo, useState } from 'react';
import { Check, Info, Plus, RefreshCw, Search, Upload, X } from 'lucide-react';
import {
  CatalogueSourceType,
  ComicItem,
  EditionFormat,
  FranchiseId,
  LanguageOption,
} from '../types';
import { formatINR, parseImportedCatalogueJson } from '../utils/whatsapp';
import { ComicCover } from './ComicCover';

interface CatalogueSectionProps {
  comics: ComicItem[];
  loading: boolean;
  source: CatalogueSourceType;
  notice: string | null;
  lastSyncedAt: string | null;
  onSyncLive: () => void;
  onImportCatalogue: (items: ComicItem[]) => void;
  onSelectComic: (comic: ComicItem) => void;
  onQuickAdd: (comic: ComicItem, language: LanguageOption) => void;
  activeFormatPreset: EditionFormat | 'All';
  onFormatChange: (format: EditionFormat | 'All') => void;
}

const FRANCHISE_FILTERS: Array<{ id: FranchiseId | 'all'; label: string }> = [
  { id: 'all', label: 'All Titles' },
  { id: 'phantom', label: 'The Phantom' },
  { id: 'mandrake', label: 'Mandrake' },
  { id: 'popeye', label: 'Popeye' },
];

const FORMAT_FILTERS: Array<EditionFormat | 'All'> = [
  'All',
  'Single Issue',
  'Special Graphic Novel',
  'Combo Pack',
  'Box Set',
];

const LANGUAGE_FILTERS: Array<LanguageOption | 'All'> = ['All', 'English', 'Hindi', 'Bengali'];

export function CatalogueSection({
  comics,
  loading,
  source,
  notice,
  lastSyncedAt,
  onSyncLive,
  onImportCatalogue,
  onSelectComic,
  onQuickAdd,
  activeFormatPreset,
  onFormatChange,
}: CatalogueSectionProps) {
  const [franchise, setFranchise] = useState<FranchiseId | 'all'>('all');
  const [language, setLanguage] = useState<LanguageOption | 'All'>('All');
  const [query, setQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);

  const filteredComics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return comics.filter((item) => {
      if (franchise !== 'all' && item.franchise !== franchise) return false;
      if (activeFormatPreset !== 'All' && item.format !== activeFormatPreset) return false;
      if (language !== 'All' && !item.languages.includes(language)) return false;
      if (q) {
        const haystack =
          `${item.title} ${item.subtitle} ${item.franchiseLabel} ${item.sku} ${item.languages.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [comics, franchise, activeFormatPreset, language, query]);

  const handleAdd = (comic: ComicItem) => {
    const chosenLanguage =
      language !== 'All' && comic.languages.includes(language) ? language : comic.languages[0];
    onQuickAdd(comic, chosenLanguage);
    setRecentlyAddedId(comic.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === comic.id ? null : prev));
    }, 1200);
  };

  const handleImportSubmit = () => {
    const { items, error } = parseImportedCatalogueJson(importText);
    if (error) {
      setImportError(error);
      return;
    }
    setImportError(null);
    onImportCatalogue(items);
    setImportText('');
    setShowImport(false);
  };

  const handleFileUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setImportText(content);
      setImportError(null);
    };
    reader.readAsText(file);
  };

  const hasActiveFilters =
    franchise !== 'all' ||
    activeFormatPreset !== 'All' ||
    language !== 'All' ||
    query.trim().length > 0;

  const formattedSyncTime = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <section id="catalogue" className="border-b border-[#E4E4E7] bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#DC2626]">
              {source === 'live'
                ? 'Live Synced from store.lyfexdigital.com'
                : source === 'imported'
                  ? 'Custom Imported Catalogue JSON'
                  : 'Catalogue Sync · store.lyfexdigital.com'}
              {formattedSyncTime ? ` · Updated ${formattedSyncTime}` : ''}
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
              Official Comic Catalogue
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onSyncLive}
              disabled={loading}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#111827] disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{loading ? 'Syncing...' : 'Sync Live'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowImport((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#DC2626] hover:text-[#DC2626] cursor-pointer whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Import JSON</span>
            </button>
          </div>
        </div>

        {notice && !loading && (
          <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] px-4 py-3 text-xs leading-relaxed text-[#52525B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        )}

        {showImport && (
          <div className="mt-5 rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-4 sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-[#111827]">
                  Import Catalogue JSON
                </h3>
                <p className="mt-1 text-xs text-[#52525B]">
                  Paste or upload a Shopify, Catalogue Pro, or custom JSON product array to replace the displayed storefront items immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowImport(false)}
                aria-label="Close import panel"
                className="p-1 text-[#52525B] hover:text-[#111827] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <textarea
              rows={4}
              value={importText}
              onChange={(e) => {
                setImportText(e.target.value);
                setImportError(null);
              }}
              placeholder='[{"title": "The Phantom #35", "price": 299, "mrp": 299, "languages": ["English", "Hindi"]}]'
              className="mt-3 w-full rounded-lg border border-[#D4D4D8] bg-white p-3 font-mono text-xs text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
            />

            {importError && (
              <p className="mt-2 text-xs font-medium text-[#DC2626]">{importError}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-3.5 text-xs font-semibold text-[#111827] hover:border-[#111827] cursor-pointer">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Choose .json File</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={(e) => handleFileUpload(e.target.files?.[0])}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={handleImportSubmit}
                className="inline-flex min-h-[38px] items-center rounded-lg bg-[#111827] px-4 text-xs font-semibold text-white hover:bg-[#DC2626] cursor-pointer"
              >
                Load Products
              </button>
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-4 border-y border-[#E4E4E7] py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter by character"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F4F5] p-1"
            >
              {FRANCHISE_FILTERS.map((f) => {
                const isActive = franchise === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFranchise(f.id)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#111827] text-white shadow-sm'
                        : 'text-[#52525B] hover:text-[#111827]'
                    }`}
                  >
                    {f.label}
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
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, issue, SKU..."
                aria-label="Search comics"
                className="min-h-[42px] w-full rounded-lg border border-[#D4D4D8] bg-white pl-9 pr-9 text-sm text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#52525B] hover:text-[#111827] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {FORMAT_FILTERS.map((fmt) => {
                const isActive = activeFormatPreset === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => onFormatChange(fmt)}
                    className={`min-h-[34px] border-b-2 px-1.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#DC2626] text-[#111827]'
                        : 'border-transparent text-[#52525B] hover:text-[#111827]'
                    }`}
                  >
                    {fmt === 'All' ? 'All Formats' : fmt}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-xs text-[#52525B] tabular-nums">
                {filteredComics.length} of {comics.length} shown
              </span>
              <select
                aria-label="Filter by language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageOption | 'All')}
                className="min-h-[36px] rounded-md border border-[#D4D4D8] bg-white px-2.5 py-1 text-xs font-semibold text-[#111827] focus:border-[#111827] focus:outline-none cursor-pointer"
              >
                {LANGUAGE_FILTERS.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang === 'All' ? 'All Languages' : lang}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setFranchise('all');
                    onFormatChange('All');
                    setLanguage('All');
                    setQuery('');
                  }}
                  className="text-xs font-semibold text-[#DC2626] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {loading && comics.length === 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
            {[0, 1, 2, 3, 4, 5].map((n) => (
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
              No matching editions found
            </p>
            <p className="mt-2 text-sm text-[#52525B]">
              Try clearing your search or switching language and format filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFranchise('all');
                onFormatChange('All');
                setLanguage('All');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[#111827] px-5 py-2 text-sm font-semibold text-white hover:bg-[#DC2626] cursor-pointer"
            >
              Show All Comics
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-8">
            {filteredComics.map((comic) => {
              const justAdded = recentlyAddedId === comic.id;
              const discountPct =
                comic.mrp > comic.price ? Math.round(((comic.mrp - comic.price) / comic.mrp) * 100) : 0;

              return (
                <article key={comic.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectComic(comic)}
                    className="relative w-full overflow-hidden rounded-lg bg-[#F4F4F5] p-2.5 sm:p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
                  >
                    <ComicCover comic={comic} />
                  </button>

                  <div className="mt-3 flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] sm:text-xs text-[#52525B]">
                      <span>{comic.franchiseLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{comic.format}</span>
                      {comic.highlightTag && (
                        <>
                          <span aria-hidden="true" className="hidden sm:inline">·</span>
                          <span className="hidden sm:inline font-semibold text-[#DC2626]">
                            {comic.highlightTag}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectComic(comic)}
                      className="mt-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
                    >
                      <h3 className="text-sm sm:text-base font-bold leading-snug text-[#111827] group-hover:text-[#DC2626] transition-colors line-clamp-1">
                        {comic.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#52525B] line-clamp-1">
                        {comic.subtitle}
                      </p>
                    </button>

                    <p className="mt-1.5 text-[11px] text-[#71717A] truncate">
                      {comic.languages.join(' · ')}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-[#E4E4E7]">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="font-mono text-sm sm:text-[15px] font-semibold text-[#111827] tabular-nums">
                          {formatINR(comic.price)}
                        </span>
                        {comic.mrp > comic.price && (
                          <span className="font-mono text-[11px] text-[#71717A] line-through tabular-nums">
                            {formatINR(comic.mrp)}
                          </span>
                        )}
                        {discountPct > 0 && (
                          <span className="hidden sm:inline text-[11px] font-semibold text-[#15803D] tabular-nums">
                            -{discountPct}%
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(comic)}
                        aria-label={`Add ${comic.title} to bag`}
                        className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          justAdded
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#111827] text-white hover:bg-[#DC2626]'
                        }`}
                      >
                        {justAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="hidden sm:inline">Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="hidden sm:inline">Add</span>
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
      </div>
    </section>
  );
}
