import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ComicItem, FranchiseId } from '../types';

export interface CharacterSpotlightMeta {
  id: FranchiseId;
  name: string;
  tagline: string;
  bio: string;
  accentHex: string;
  bgClass: string;
  zoomClass: string;
  badgeText: string;
  sampleCover: string;
}

export const CHARACTER_SPOTLIGHTS: CharacterSpotlightMeta[] = [
  {
    id: 'phantom',
    name: 'The Phantom',
    tagline: 'Jungle hero & loyal wolf Devil',
    bio: 'Brave protector of the deep jungle, patrolling from the Skull Cave with his loyal wolf Devil and white horse Hero.',
    accentHex: '#111827',
    bgClass: 'bg-[#F4F4F5]',
    zoomClass: 'animate-zoom-phantom',
    badgeText: 'Stealth Zoom',
    sampleCover: './src/assets/covers/phm-en-30.jpg',
  },
  {
    id: 'mandrake',
    name: 'Mandrake',
    tagline: 'Top-hat magician & thrilling mysteries',
    bio: 'Master illusionist with a gleaming top hat, swift gestures, and his strong friend Lothar solving impossible mysteries.',
    accentHex: '#DC2626',
    bgClass: 'bg-[#FEF2F2]',
    zoomClass: 'animate-zoom-mandrake',
    badgeText: 'Magic Zoom',
    sampleCover: './src/assets/covers/man-en-16.jpg',
  },
  {
    id: 'flash-gordon',
    name: 'Flash Gordon',
    tagline: 'Rocket hero across distant worlds',
    bio: 'Fearless space explorer racing rockets across the stars of Mongo alongside Dale Arden and Dr. Zarkov.',
    accentHex: '#1D4ED8',
    bgClass: 'bg-[#EFF6FF]',
    zoomClass: 'animate-zoom-flash',
    badgeText: 'Rocket Zoom',
    sampleCover: './src/assets/covers/fg-en-13.jpg',
  },
  {
    id: 'rip-kirby',
    name: 'Rip Kirby',
    tagline: 'Clever detective & sharp clues',
    bio: 'Sharp-eyed sleuth cracking ingenious puzzles and daring mysteries with wit, style, and magnifying-glass focus.',
    accentHex: '#334155',
    bgClass: 'bg-[#F8FAFC]',
    zoomClass: 'animate-zoom-kirby',
    badgeText: 'Focus Zoom',
    sampleCover: './src/assets/covers/rk-en-bleak-trap.jpg',
  },
  {
    id: 'popeye',
    name: 'Popeye',
    tagline: 'Brave sailor & funny sea voyages',
    bio: 'Spinach-powered sailor chasing wild sea laughs with Olive Oyl, Bluto, Wimpy, and Swee’Pea on the open waves.',
    accentHex: '#166534',
    bgClass: 'bg-[#F0FDF4]',
    zoomClass: 'animate-zoom-popeye',
    badgeText: 'Power Zoom',
    sampleCover: './src/assets/covers/pop-en-get-lorst.jpg',
  },
  {
    id: 'simpsons',
    name: 'The Simpsons',
    tagline: 'Laugh-out-loud Springfield comic fun',
    bio: 'Homer, Bart, Lisa, Marge, and Maggie in bright, wacky comic adventures packed with jokes and wild surprises.',
    accentHex: '#B45309',
    bgClass: 'bg-[#FFFBEB]',
    zoomClass: 'animate-zoom-simpsons',
    badgeText: 'Wobble Zoom',
    sampleCover: './src/assets/covers/sim-en-frightfest.jpg',
  },
  {
    id: 'shakti-imprints',
    name: 'Shakti Imprints',
    tagline: 'Bold original comic adventures',
    bio: 'Action-packed Indian graphic stories brimming with courage, twists, and vivid comic-panel artwork.',
    accentHex: '#C2410C',
    bgClass: 'bg-[#FFF7ED]',
    zoomClass: 'animate-zoom-shakti',
    badgeText: 'Action Zoom',
    sampleCover: './src/assets/covers/shk-en-unwanted-killer.jpg',
  },
  {
    id: 'illustrated-stories',
    name: 'Illustrated Stories',
    tagline: 'World tales & collector box sets',
    bio: 'Easy-to-read illustrated storybooks and giftable collection boxes bringing beloved world tales to life.',
    accentHex: '#92400E',
    bgClass: 'bg-[#FEFCE8]',
    zoomClass: 'animate-zoom-stories',
    badgeText: 'Story Zoom',
    sampleCover: './src/assets/covers/cls-box-2.jpg',
  },
  {
    id: 'merchandise',
    name: 'Merchandise',
    tagline: 'Collector tees & desk standees',
    bio: 'Vibrant printed T-shirts and glossy collector standees to celebrate your favorite heroes every day.',
    accentHex: '#BE185D',
    bgClass: 'bg-[#FDF2F8]',
    zoomClass: 'animate-zoom-merch',
    badgeText: 'Bounce Zoom',
    sampleCover: './src/assets/covers/mer-rafale-tee.jpg',
  },
];

interface CharacterZoomModalProps {
  activeFranchise: FranchiseId | null;
  counts: Partial<Record<FranchiseId, number>>;
  comics: ComicItem[];
  onChangeFranchise: (id: FranchiseId) => void;
  onClose: () => void;
  onShopFranchise: (id: FranchiseId) => void;
}

export function CharacterZoomModal({
  activeFranchise,
  counts,
  comics,
  onChangeFranchise,
  onClose,
  onShopFranchise,
}: CharacterZoomModalProps) {
  const [zoomLevel, setZoomLevel] = useState(1.15);
  const [coverIndex, setCoverIndex] = useState(0);

  const currentIdx = CHARACTER_SPOTLIGHTS.findIndex((c) => c.id === activeFranchise);
  const current = currentIdx >= 0 ? CHARACTER_SPOTLIGHTS[currentIdx] : null;

  const sampleCovers = current
    ? comics
        .filter((c) => c.franchise === current.id && c.coverImage)
        .slice(0, 4)
        .map((c) => ({ title: c.title, src: c.coverImage as string }))
    : [];

  useEffect(() => {
    setZoomLevel(1.15);
    setCoverIndex(0);
  }, [activeFranchise]);

  useEffect(() => {
    if (!current) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const next = CHARACTER_SPOTLIGHTS[(currentIdx + 1) % CHARACTER_SPOTLIGHTS.length];
        onChangeFranchise(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          CHARACTER_SPOTLIGHTS[
            (currentIdx - 1 + CHARACTER_SPOTLIGHTS.length) % CHARACTER_SPOTLIGHTS.length
          ];
        onChangeFranchise(prev.id);
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((z) => Math.min(2.2, Number((z + 0.2).toFixed(2))));
      } else if (e.key === '-') {
        setZoomLevel((z) => Math.max(1, Number((z - 0.2).toFixed(2))));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [current, currentIdx, onClose, onChangeFranchise]);

  if (!current) return null;

  const displayedCover =
    sampleCovers[coverIndex]?.src ?? current.sampleCover;
  const displayedTitle =
    sampleCovers[coverIndex]?.title ?? current.name;

  const goPrev = () => {
    const prev =
      CHARACTER_SPOTLIGHTS[
        (currentIdx - 1 + CHARACTER_SPOTLIGHTS.length) % CHARACTER_SPOTLIGHTS.length
      ];
    onChangeFranchise(prev.id);
  };

  const goNext = () => {
    const next = CHARACTER_SPOTLIGHTS[(currentIdx + 1) % CHARACTER_SPOTLIGHTS.length];
    onChangeFranchise(next.id);
  };

  const toggleQuickZoom = () => {
    setZoomLevel((z) => (z >= 1.7 ? 1 : 1.85));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="character-zoom-title"
    >
      <div
        className="animate-backdrop-fade absolute inset-0 bg-black/55 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-pop relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#E4E4E7] bg-white shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#E4E4E7] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="inline-block h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: current.accentHex }}
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold text-[#52525B] truncate tabular-nums">
              Character Zoom · {currentIdx + 1} / {CHARACTER_SPOTLIGHTS.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close character zoom"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#111827] transition-colors hover:bg-[#111827] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main zoom stage */}
        <div className="overflow-y-auto p-4 sm:p-6">
          <div
            key={current.id}
            className="grid items-center gap-6 md:grid-cols-12 animate-character-zoom-in"
          >
            {/* Interactive zoomed cover stage */}
            <div className="md:col-span-7">
              <div
                className={`relative aspect-[4/4] sm:aspect-[5/4] w-full overflow-hidden rounded-2xl border-2 border-[#E4E4E7] ${current.bgClass} flex items-center justify-center`}
              >
                {/* Animated comic starburst halo */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="animate-starburst-spin pointer-events-none absolute h-[135%] w-[135%] opacity-[0.12]"
                >
                  <g fill={current.accentHex}>
                    <polygon points="100,100 88,0 112,0" />
                    <polygon points="100,100 156,12 174,30" />
                    <polygon points="100,100 200,82 200,108" />
                    <polygon points="100,100 178,166 156,184" />
                    <polygon points="100,100 112,200 88,200" />
                    <polygon points="100,100 44,188 26,170" />
                    <polygon points="100,100 0,118 0,92" />
                    <polygon points="100,100 22,34 44,16" />
                  </g>
                </svg>

                {/* Prev / Next arrows overlaid on stage */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous character"
                  className="absolute left-2.5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4E4E7] bg-white/95 text-[#111827] shadow-sm transition-transform hover:scale-110 hover:border-[#111827] active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next character"
                  className="absolute right-2.5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4E4E7] bg-white/95 text-[#111827] shadow-sm transition-transform hover:scale-110 hover:border-[#111827] active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Click-to-zoom image frame */}
                <button
                  type="button"
                  onClick={toggleQuickZoom}
                  title="Click to zoom in or reset"
                  className="relative z-10 flex h-full w-full items-center justify-center p-6 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
                >
                  <div
                    className="transition-transform duration-300 ease-out"
                    style={{ transform: `scale(${zoomLevel})` }}
                  >
                    <img
                      key={displayedCover}
                      src={displayedCover}
                      alt={displayedTitle}
                      className={`h-56 sm:h-72 w-auto rounded-xl bg-white p-1.5 shadow-xl object-contain ring-1 ring-black/10 ${
                        zoomLevel <= 1.2 ? current.zoomClass : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Live zoom badge */}
                <span
                  className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold text-white shadow-sm tabular-nums"
                  style={{ backgroundColor: current.accentHex }}
                >
                  {Math.round(zoomLevel * 100)}%
                </span>
              </div>

              {/* Zoom controls */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.2).toFixed(2))))}
                    aria-label="Zoom out"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4D4D8] bg-white text-[#111827] hover:border-[#111827] cursor-pointer"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={2.2}
                    step={0.05}
                    value={zoomLevel}
                    onChange={(e) => setZoomLevel(Number(e.target.value))}
                    aria-label="Character zoom level"
                    className="h-1.5 w-28 sm:w-40 accent-[#111827] cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(2.2, Number((z + 0.2).toFixed(2))))}
                    aria-label="Zoom in"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4D4D8] bg-white text-[#111827] hover:border-[#111827] cursor-pointer"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D4D4D8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#111827] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Info + cover switcher */}
            <div className="flex flex-col md:col-span-5">
              <span
                className="inline-flex w-fit items-center rounded-md px-2.5 py-1 font-mono text-[11px] font-bold text-white"
                style={{ backgroundColor: current.accentHex }}
              >
                {current.badgeText}
              </span>

              <h2
                id="character-zoom-title"
                className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]"
              >
                {current.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#52525B]">{current.tagline}</p>

              <p className="mt-4 text-sm leading-relaxed text-[#111827]">{current.bio}</p>

              {sampleCovers.length > 1 && (
                <div className="mt-5">
                  <p className="text-xs font-bold text-[#52525B] mb-2">
                    Tap a cover to zoom
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {sampleCovers.map((sc, i) => (
                      <button
                        key={sc.src}
                        type="button"
                        onClick={() => {
                          setCoverIndex(i);
                          setZoomLevel(1.25);
                        }}
                        aria-label={`Zoom ${sc.title}`}
                        className={`overflow-hidden rounded-lg border-2 bg-white p-0.5 transition-all hover:scale-105 cursor-pointer ${
                          i === coverIndex
                            ? 'border-[#111827] shadow-sm'
                            : 'border-[#E4E4E7] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={sc.src}
                          alt={sc.title}
                          className="aspect-[3/4] w-full rounded object-contain"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onShopFranchise(current.id);
                  }}
                  className="btn-shine inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                  style={{ backgroundColor: current.accentHex }}
                >
                  <span>Shop {counts[current.id] ?? 0} Items</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* All 9 characters quick jump strip */}
          <div className="mt-6 border-t border-[#E4E4E7] pt-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {CHARACTER_SPOTLIGHTS.map((item) => {
                const selected = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeFranchise(item.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl border-2 px-2.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all hover:scale-105 cursor-pointer ${
                      selected
                        ? 'border-[#111827] bg-[#111827] text-white shadow-sm'
                        : 'border-[#E4E4E7] bg-white text-[#111827] hover:border-[#111827]/40'
                    }`}
                  >
                    <img
                      src={item.sampleCover}
                      alt=""
                      className="h-7 w-5 rounded bg-white object-contain"
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
