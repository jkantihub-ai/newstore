import { ArrowRight } from 'lucide-react';
import { FranchiseId } from '../types';

interface FunBannerStripProps {
  counts: Partial<Record<FranchiseId, number>>;
  activeFranchise: FranchiseId | 'all';
  onPickHero: (hero: FranchiseId) => void;
}

const HERO_CARDS: Array<{
  id: FranchiseId;
  title: string;
  tagline: string;
  accentBg: string;
  accentBorder: string;
  badgeColor: string;
  countSuffix: string;
}> = [
  {
    id: 'phantom',
    title: 'The Phantom',
    tagline: 'Jungle hero & loyal wolf Devil',
    accentBg: 'bg-[#F4F4F5]',
    accentBorder: 'hover:border-[#111827]',
    badgeColor: '#111827',
    countSuffix: 'Adventures',
  },
  {
    id: 'mandrake',
    title: 'Mandrake',
    tagline: 'Top-hat magician & thrilling mysteries',
    accentBg: 'bg-[#FEF2F2]',
    accentBorder: 'hover:border-[#DC2626]',
    badgeColor: '#DC2626',
    countSuffix: 'Mysteries',
  },
  {
    id: 'popeye',
    title: 'Popeye',
    tagline: 'Brave sailor & funny sea voyages',
    accentBg: 'bg-[#F0FDF4]',
    accentBorder: 'hover:border-[#166534]',
    badgeColor: '#166534',
    countSuffix: 'Voyages',
  },
];

function HeroArtwork({ id }: { id: FranchiseId }) {
  if (id === 'phantom') {
    return (
      <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true">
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
      <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
        {/* Top hat */}
        <rect x="26" y="19" width="28" height="27" rx="4" fill="#111827" />
        <rect x="26" y="37" width="28" height="6" fill="#DC2626" />
        <rect x="17" y="45" width="46" height="6" rx="3" fill="#111827" />
        {/* Magic wand & sparkles */}
        <line x1="22" y1="62" x2="54" y2="54" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="48" y1="55.5" x2="55" y2="53.8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 22l1.8 4.8L66.5 28.5l-4.7 1.8L60 35l-1.8-4.7-4.7-1.8 4.7-1.7z" fill="#DC2626" />
        <path d="M18 26l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z" fill="#166534" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#FFFFFF" stroke="#166534" strokeWidth="3" />
      {/* Sailor waves */}
      <path d="M16 56q6-5 12 0t12 0 12 0 12 0" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      {/* Anchor */}
      <circle cx="40" cy="22" r="5" fill="none" stroke="#111827" strokeWidth="4" />
      <path d="M40 27v26M30 33h20M22 44c0 10.5 8 16 18 16s18-5.5 18-16" fill="none" stroke="#111827" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M22 44l-4 5m4-5l5 3m31-3l4 5m-4-5l-5 3" fill="none" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
      {/* Tiny leaf emblem */}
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

export function FunBannerStrip({ counts, activeFranchise, onPickHero }: FunBannerStripProps) {
  return (
    <section
      aria-label="Choose your comic hero"
      className="relative overflow-hidden border-b border-[#E4E4E7] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-5">
          {HERO_CARDS.map((card, idx) => {
            const isActive = activeFranchise === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onPickHero(card.id)}
                style={{ animationDelay: `${idx * 90}ms` }}
                className={`group flex items-center gap-4 rounded-2xl border-2 p-4 text-left animate-fade-up transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? 'border-[#111827] bg-white shadow-md ring-2 ring-[#111827]/10'
                    : `border-[#E4E4E7] ${card.accentBg} ${card.accentBorder}`
                }`}
              >
                <div className="animate-float-slow" style={{ animationDelay: `${idx * 0.6}s` }}>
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
            );
          })}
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
