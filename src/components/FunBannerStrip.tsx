import { ArrowRight, ZoomIn } from 'lucide-react';
import { FranchiseId } from '../types';
import { CHARACTER_SPOTLIGHTS } from './CharacterZoomModal';

interface FunBannerStripProps {
  counts: Partial<Record<FranchiseId, number>>;
  activeFranchise: FranchiseId | 'all';
  onPickHero: (hero: FranchiseId) => void;
  onZoomHero: (hero: FranchiseId) => void;
}

const HERO_CARDS: Array<{
  id: FranchiseId;
  title: string;
  tagline: string;
  accentBg: string;
  accentBorder: string;
  badgeColor: string;
  countSuffix: string;
  zoomClass: string;
}> = [
  {
    id: 'phantom',
    title: 'The Phantom',
    tagline: 'Jungle hero & loyal wolf Devil',
    accentBg: 'bg-[#F4F4F5]',
    accentBorder: 'hover:border-[#111827]',
    badgeColor: '#111827',
    countSuffix: 'Adventures',
    zoomClass: 'animate-zoom-phantom',
  },
  {
    id: 'mandrake',
    title: 'Mandrake',
    tagline: 'Top-hat magician & thrilling mysteries',
    accentBg: 'bg-[#FEF2F2]',
    accentBorder: 'hover:border-[#DC2626]',
    badgeColor: '#DC2626',
    countSuffix: 'Mysteries',
    zoomClass: 'animate-zoom-mandrake',
  },
  {
    id: 'popeye',
    title: 'Popeye',
    tagline: 'Brave sailor & funny sea voyages',
    accentBg: 'bg-[#F0FDF4]',
    accentBorder: 'hover:border-[#166534]',
    badgeColor: '#166534',
    countSuffix: 'Voyages',
    zoomClass: 'animate-zoom-popeye',
  },
];

function HeroArtwork({ id }: { id: FranchiseId }) {
  if (id === 'phantom') {
    return (
      <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#FFFFFF" stroke="#111827" strokeWidth="3" />
        <path d="M40 16l20 8v15c0 12.5-8.5 21.5-20 25-11.5-3.5-20-12.5-20-25V24l20-8z" fill="#111827" />
        <path d="M27 37c4-3 9-3 13 0 4-3 9-3 13 0l-3 7c-3.5 1.5-7 1-10-2-3 3-6.5 3.5-10 2l-3-7z" fill="#FFFFFF" />
        <circle cx="33.5" cy="39.5" r="2.1" fill="#111827" />
        <circle cx="46.5" cy="39.5" r="2.1" fill="#111827" />
        <path d="M40 48l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" fill="#DC2626" />
      </svg>
    );
  }
  if (id === 'mandrake') {
    return (
      <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
        <rect x="26" y="19" width="28" height="27" rx="4" fill="#111827" />
        <rect x="26" y="37" width="28" height="6" fill="#DC2626" />
        <rect x="17" y="45" width="46" height="6" rx="3" fill="#111827" />
        <line x1="22" y1="62" x2="54" y2="54" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="48" y1="55.5" x2="55" y2="53.8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 22l1.8 4.8L66.5 28.5l-4.7 1.8L60 35l-1.8-4.7-4.7-1.8 4.7-1.7z" fill="#DC2626" />
        <path d="M18 26l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z" fill="#166534" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#FFFFFF" stroke="#166534" strokeWidth="3" />
      <path d="M16 56q6-5 12 0t12 0 12 0 12 0" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <circle cx="40" cy="22" r="5" fill="none" stroke="#111827" strokeWidth="4" />
      <path d="M40 27v26M30 33h20M22 44c0 10.5 8 16 18 16s18-5.5 18-16" fill="none" stroke="#111827" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M22 44l-4 5m4-5l5 3m31-3l4 5m-4-5l-5 3" fill="none" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M55 21c4-1 7 1 8 5-4 1-7-1-8-5z" fill="#166534" />
      <circle cx="24" cy="24" r="3" fill="#DC2626" />
    </svg>
  );
}

const MARQUEE_ITEMS = [
  'store.lyfexdigital.com',
  '218 Products · 9 Collections',
  'Phantom · Mandrake · Flash Gordon · Rip Kirby · Popeye',
  'The Simpsons · Illustrated Stories · Shakti Imprints · Merch',
  'English · Hindi · Bengali',
  'Free Shipping Above ₹999',
  'Merry Christmas & Happy New Year 2027',
];

export function FunBannerStrip({
  counts,
  activeFranchise,
  onPickHero,
  onZoomHero,
}: FunBannerStripProps) {
  return (
    <section
      aria-label="Choose your comic hero"
      className="relative overflow-hidden border-b border-[#E4E4E7] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Top 3 featured hero cards with per-character zoom animations */}
        <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-5">
          {HERO_CARDS.map((card, idx) => {
            const isActive = activeFranchise === card.id;
            return (
              <div
                key={card.id}
                style={{ animationDelay: `${idx * 90}ms` }}
                className={`group relative flex items-center gap-4 rounded-2xl border-2 p-4 animate-fade-up transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl ${
                  isActive
                    ? 'border-[#111827] bg-white shadow-md ring-2 ring-[#111827]/10'
                    : `border-[#E4E4E7] ${card.accentBg} ${card.accentBorder}`
                }`}
              >
                <button
                  type="button"
                  onClick={() => onPickHero(card.id)}
                  className="flex min-w-0 flex-1 items-center gap-4 text-left cursor-pointer"
                >
                  <div className={card.zoomClass} style={{ animationDelay: `${idx * 0.45}s` }}>
                    <HeroArtwork id={card.id} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-extrabold text-[#111827] truncate">
                        {card.title}
                      </h2>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#DC2626]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#52525B] line-clamp-1">
                      {card.tagline}
                    </p>
                    <p
                      className="mt-2 inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-bold text-white tabular-nums"
                      style={{ backgroundColor: card.badgeColor }}
                    >
                      {counts[card.id] ?? 0} {card.countSuffix}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onZoomHero(card.id)}
                  aria-label={`Zoom ${card.title}`}
                  title={`Zoom ${card.title}`}
                  className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white/95 text-[#111827] shadow-sm transition-transform duration-200 hover:scale-110 hover:border-[#111827] hover:bg-[#111827] hover:text-white active:scale-95 cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        {/* All 9 characters zoom showcase strip */}
        <div className="mt-6 border-t border-[#F4F4F5] pt-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#DC2626]">
              <ZoomIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Character Zoom Gallery</span>
            </p>
            <span className="text-[11px] font-medium text-[#52525B]">
              Tap any character to zoom in
            </span>
          </div>

          <div className="flex items-stretch gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 sm:gap-2.5">
            {CHARACTER_SPOTLIGHTS.map((char, idx) => {
              const isActive = activeFranchise === char.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => onZoomHero(char.id)}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className={`group flex w-[108px] shrink-0 sm:w-auto flex-col items-center rounded-2xl border-2 p-2 text-center animate-char-pop transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-lg active:scale-95 cursor-pointer ${
                    isActive
                      ? 'border-[#111827] bg-white shadow-md'
                      : `border-[#E4E4E7] ${char.bgClass} hover:border-[#111827]/50`
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-black/5">
                    <img
                      src={char.sampleCover}
                      alt={char.name}
                      loading="lazy"
                      className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-125 ${char.zoomClass}`}
                      style={{ animationDelay: `${idx * 0.28}s` }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-1 bottom-1 flex h-6 w-6 items-center justify-center rounded-full text-white opacity-90 shadow-sm transition-transform duration-200 group-hover:scale-110"
                      style={{ backgroundColor: char.accentHex }}
                    >
                      <ZoomIn className="h-3 w-3" />
                    </span>
                  </div>
                  <span className="mt-2 font-display text-xs font-extrabold leading-tight text-[#111827] line-clamp-1">
                    {char.name}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#52525B] tabular-nums">
                    {counts[char.id] ?? 0} items
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Smooth infinite comic marquee ticker (pauses on hover) */}
      <div
        aria-hidden="true"
        className="marquee-wrapper overflow-hidden border-t border-[#E4E4E7] bg-[#111827] py-2.5 text-white"
      >
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span
              key={idx}
              className="mx-6 inline-flex items-center gap-3 whitespace-nowrap font-display text-xs sm:text-sm font-bold tracking-wide"
            >
              <svg
                viewBox="0 0 16 16"
                className={`h-3.5 w-3.5 shrink-0 ${
                  idx % 2 === 0 ? 'text-[#DC2626]' : 'text-[#4ADE80]'
                }`}
              >
                <path
                  fill="currentColor"
                  d="M8 0l2 5.5L16 8l-6 2.5L8 16l-2-5.5L0 8l6-2.5z"
                />
              </svg>
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
