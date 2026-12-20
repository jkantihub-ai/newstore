import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Snowflake, Sparkles, X } from 'lucide-react';
import { ComicItem } from '../types';
import { formatINR } from '../utils/whatsapp';
import { ComicCover } from './ComicCover';

interface HeroSectionProps {
  spotlightComics: ComicItem[];
  onSelectComic: (comic: ComicItem) => void;
  onBrowseCatalogue: () => void;
  onExploreWorlds: () => void;
}

type SeasonTheme = 'both' | 'christmas' | 'newyear';

const THEME_STORAGE_KEY = 'lyfex_season_theme_v1';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getCountdownTo(isoTarget: string): CountdownParts {
  const target = new Date(isoTarget).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

const SNOWFLAKES = [
  { left: '6%', size: 12, delay: '0s', duration: '11s' },
  { left: '16%', size: 9, delay: '2.4s', duration: '13s' },
  { left: '28%', size: 11, delay: '1.1s', duration: '12s' },
  { left: '42%', size: 8, delay: '4.2s', duration: '14s' },
  { left: '56%', size: 10, delay: '0.8s', duration: '11.5s' },
  { left: '69%', size: 12, delay: '3.1s', duration: '12.5s' },
  { left: '81%', size: 9, delay: '1.7s', duration: '13.5s' },
  { left: '92%', size: 11, delay: '2.9s', duration: '10.5s' },
];

export function HeroSection({
  spotlightComics,
  onSelectComic,
  onBrowseCatalogue,
  onExploreWorlds,
}: HeroSectionProps) {
  const [first, second, third] = spotlightComics;
  const [theme, setTheme] = useState<SeasonTheme>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'christmas' || saved === 'newyear' || saved === 'both') return saved;
    } catch {
      // Ignore storage error
    }
    return 'both';
  });
  const [xmasCountdown, setXmasCountdown] = useState<CountdownParts>(() =>
    getCountdownTo('2026-12-25T00:00:00')
  );
  const [nyCountdown, setNyCountdown] = useState<CountdownParts>(() =>
    getCountdownTo('2027-01-01T00:00:00')
  );
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setXmasCountdown(getCountdownTo('2026-12-25T00:00:00'));
      setNyCountdown(getCountdownTo('2027-01-01T00:00:00'));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  const isChristmas = theme === 'christmas';
  const isNewYear = theme === 'newyear';
  const isBoth = theme === 'both';

  const heroBgClass = isChristmas
    ? 'xmas-clean-hero'
    : isNewYear
      ? 'ny-clean-hero'
      : 'festive-dual-hero';

  const bannerBgClass = isChristmas
    ? 'bg-[#166534]'
    : isNewYear
      ? 'bg-[#DC2626]'
      : 'bg-gradient-to-r from-[#166534] via-[#B91C1C] to-[#DC2626]';

  const showSnow = isChristmas || isBoth;
  const activeCountdown = isChristmas
    ? xmasCountdown
    : isNewYear
      ? nyCountdown
      : xmasCountdown.arrived
        ? nyCountdown
        : xmasCountdown;

  const countdownLabel = isChristmas
    ? xmasCountdown.arrived
      ? 'Merry Christmas!'
      : 'Countdown to Christmas'
    : isNewYear
      ? nyCountdown.arrived
        ? 'New Year Collection Live'
        : 'Countdown to 2027'
      : xmasCountdown.arrived
        ? nyCountdown.arrived
          ? 'Happy New Year 2027'
          : 'Countdown to 2027'
        : 'Countdown to Christmas';

  const countdownValue = activeCountdown.arrived
    ? isChristmas || (!isNewYear && !xmasCountdown.arrived)
      ? 'Merry Christmas'
      : 'Happy 2027'
    : `${activeCountdown.days}d ${pad2(activeCountdown.hours)}h ${pad2(activeCountdown.minutes)}m ${pad2(activeCountdown.seconds)}s`;

  const bannerText = isChristmas
    ? 'Merry Christmas · Free shipping on prepaid orders above ₹999'
    : isNewYear
      ? 'Happy New Year 2027 · Free shipping on prepaid orders above ₹999'
      : 'Merry Christmas & Happy New Year 2027 · Free shipping above ₹999';

  const eyebrowText = isChristmas
    ? 'Christmas Gift Edition · Official Flagship Store'
    : isNewYear
      ? 'New Year 2027 Edition · Official Flagship Store'
      : 'Christmas & New Year 2027 · Official Flagship Store';

  const headlineText = isChristmas
    ? 'Gift Phantom, Mandrake & Popeye this Christmas.'
    : isNewYear
      ? 'Start 2027 with Phantom, Mandrake & Popeye.'
      : 'Celebrate Christmas & 2027 with Phantom, Mandrake & Popeye.';

  const accentTextClass = isChristmas ? 'text-[#166534]' : 'text-[#DC2626]';
  const primaryBtnClass = isChristmas
    ? 'bg-[#166534] hover:bg-[#14532D] focus-visible:outline-[#166534]'
    : 'bg-[#DC2626] hover:bg-[#B91C1C] focus-visible:outline-[#DC2626]';

  return (
    <section
      id="top"
      className={`relative overflow-hidden border-b border-[#E4E4E7] ${heroBgClass}`}
    >
      {bannerVisible && (
        <div className={`${bannerBgClass} text-white`}>
          <div className="mx-auto flex min-h-[36px] max-w-6xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
            <p className="flex items-center gap-1.5 text-xs font-medium tracking-wide truncate">
              {showSnow ? (
                <Snowflake className="h-3.5 w-3.5 shrink-0 text-white/90" aria-hidden="true" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-white/90" aria-hidden="true" />
              )}
              <span className="truncate">{bannerText}</span>
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss seasonal notice"
              className="p-0.5 text-white/85 hover:text-white cursor-pointer shrink-0"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Subtle bright-mode snowflakes for Christmas / Dual theme */}
      {showSnow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-9 bottom-0 overflow-hidden"
        >
          {SNOWFLAKES.map((flake, i) => (
            <span
              key={i}
              className="holiday-flake absolute -top-4 text-[#166534]/20"
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            >
              <Snowflake style={{ width: flake.size, height: flake.size }} />
            </span>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className={`inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide ${accentTextClass}`}>
                {isChristmas ? (
                  <Snowflake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{eyebrowText}</span>
              </p>
            </div>

            <h1 className="mt-3 font-display text-[clamp(2.3rem,5vw,3.9rem)] font-extrabold leading-[1.04] tracking-tight text-[#111827]">
              {headlineText}
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#52525B]">
              Licensed Phantom, Mandrake &amp; Popeye print editions, specials, and collector box sets in English, Hindi, and Bengali. Prepaid WhatsApp ordering only.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBrowseCatalogue}
                className={`inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${primaryBtnClass}`}
              >
                <span>Shop Catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreWorlds}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-5 py-3 text-sm font-semibold text-[#111827] whitespace-nowrap transition-colors hover:border-[#111827] cursor-pointer"
              >
                <span>Explore Universes</span>
              </button>
            </div>

            {/* Subtle compact theme switcher */}
            <div
              role="group"
              aria-label="Seasonal theme"
              className="mt-6 inline-flex items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white/90 p-1"
            >
              {(
                [
                  { id: 'both', label: 'Holiday' },
                  { id: 'christmas', label: 'Christmas' },
                  { id: 'newyear', label: 'New Year' },
                ] as Array<{ id: SeasonTheme; label: string }>
              ).map((opt) => {
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    aria-pressed={active}
                    className={`min-h-[30px] rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? opt.id === 'christmas'
                          ? 'bg-[#166534] text-white'
                          : opt.id === 'newyear'
                            ? 'bg-[#DC2626] text-white'
                            : 'bg-[#111827] text-white'
                        : 'text-[#52525B] hover:text-[#111827]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            {first && second && third ? (
              <div className="mx-auto grid max-w-lg grid-cols-3 items-end gap-3 sm:gap-4 lg:max-w-none">
                <button
                  type="button"
                  onClick={() => onSelectComic(first)}
                  className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] cursor-pointer"
                >
                  <div className="w-full overflow-hidden rounded-lg bg-[#F4F4F5] p-1.5 shadow-md shadow-black/8 transition-transform duration-200 group-hover:-translate-y-1">
                    <ComicCover comic={first} priority />
                  </div>
                  <span className="mt-2.5 text-xs font-semibold text-[#111827] truncate">
                    {first.franchiseLabel}
                  </span>
                  <span className="font-mono text-xs text-[#52525B] tabular-nums">
                    {formatINR(first.price)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectComic(second)}
                  className="group flex -translate-y-4 sm:-translate-y-6 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] cursor-pointer"
                >
                  <div className="w-full overflow-hidden rounded-lg bg-[#F4F4F5] p-1.5 shadow-lg shadow-black/12 ring-1 ring-[#E4E4E7] transition-transform duration-200 group-hover:-translate-y-1">
                    <ComicCover comic={second} priority />
                  </div>
                  <span className="mt-2.5 text-xs font-semibold text-[#111827] truncate">
                    Mandrake
                  </span>
                  <span className="font-mono text-xs text-[#52525B] tabular-nums">
                    {formatINR(second.price)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectComic(third)}
                  className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] cursor-pointer"
                >
                  <div className="w-full overflow-hidden rounded-lg bg-[#F4F4F5] p-1.5 shadow-md shadow-black/8 transition-transform duration-200 group-hover:-translate-y-1">
                    <ComicCover comic={third} priority />
                  </div>
                  <span className="mt-2.5 text-xs font-semibold text-[#111827] truncate">
                    {third.franchiseLabel}
                  </span>
                  <span className="font-mono text-xs text-[#52525B] tabular-nums">
                    {formatINR(third.price)}
                  </span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {[0, 1, 2].map((idx) => (
                  <div key={idx} className="aspect-[3/4] rounded-lg bg-[#F4F4F5] animate-pulse" />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E4E4E7] pt-6 sm:grid-cols-4 lg:mt-14">
          <div>
            <p className="font-mono text-lg font-semibold text-[#111827] tabular-nums">
              {countdownValue}
            </p>
            <p className="text-xs text-[#52525B]">{countdownLabel}</p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-[#111827]">3 Languages</p>
            <p className="text-xs text-[#52525B]">English, Hindi &amp; Bengali</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 font-display text-lg font-bold text-[#111827]">
              <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
              <span>Prepaid WhatsApp</span>
            </p>
            <p className="text-xs text-[#52525B]">UPI &amp; Bank Transfer</p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-[#111827]">Pan-India Shipping</p>
            <p className="text-xs text-[#52525B]">Free on orders above ₹999</p>
          </div>
        </div>
      </div>
    </section>
  );
}
