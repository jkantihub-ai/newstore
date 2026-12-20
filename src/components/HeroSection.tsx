import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Snowflake, Sparkles, X } from 'lucide-react';
import { ComicItem } from '../types';
import { formatINR } from '../utils/whatsapp';
import { ComicCover } from './ComicCover';
import { LyfexLogo } from './LyfexLogo';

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

const SPARKLES = [
  { left: '12%', top: '24%', size: 14, delay: '0.4s', duration: '4.6s' },
  { left: '36%', top: '68%', size: 12, delay: '1.8s', duration: '5.2s' },
  { left: '54%', top: '22%', size: 15, delay: '0.9s', duration: '4.9s' },
  { left: '78%', top: '72%', size: 13, delay: '2.5s', duration: '5.4s' },
  { left: '90%', top: '34%', size: 16, delay: '1.2s', duration: '4.4s' },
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
    ? 'store.lyfexdigital.com · Christmas Gift Edition'
    : isNewYear
      ? 'store.lyfexdigital.com · New Year 2027 Edition'
      : 'store.lyfexdigital.com · Christmas & New Year 2027';

  const headlineText = isChristmas
    ? 'Gift Phantom, Mandrake, Flash Gordon & more.'
    : isNewYear
      ? 'Start 2027 with 218 comics, boxes & gifts.'
      : '218 Comics, Storybooks, Box Sets & Gifts.';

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

      {/* Crisp twinkling holiday string lights strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative w-full overflow-hidden border-b border-[#E4E4E7]/60 bg-white/60"
      >
        <svg viewBox="0 0 1200 28" className="block h-6 w-full" preserveAspectRatio="none">
          <path
            d="M0 4 Q100 22 200 4 T400 4 T600 4 T800 4 T1000 4 T1200 4"
            fill="none"
            stroke="#166534"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          {[
            { x: 60, y: 13, c: isNewYear ? '#DC2626' : '#166534', d: '0s' },
            { x: 140, y: 13, c: '#DC2626', d: '0.5s' },
            { x: 260, y: 13, c: isChristmas ? '#166534' : '#D97706', d: '1.0s' },
            { x: 340, y: 13, c: '#DC2626', d: '1.4s' },
            { x: 460, y: 13, c: '#166534', d: '0.3s' },
            { x: 540, y: 13, c: isChristmas ? '#DC2626' : '#D97706', d: '0.8s' },
            { x: 660, y: 13, c: '#DC2626', d: '1.2s' },
            { x: 740, y: 13, c: '#166534', d: '0.6s' },
            { x: 860, y: 13, c: isNewYear ? '#DC2626' : '#D97706', d: '1.5s' },
            { x: 940, y: 13, c: '#166534', d: '0.2s' },
            { x: 1060, y: 13, c: '#DC2626', d: '0.9s' },
            { x: 1140, y: 13, c: '#166534', d: '1.3s' },
          ].map((bulb, i) => (
            <circle
              key={i}
              cx={bulb.x}
              cy={bulb.y}
              r="5.5"
              fill={bulb.c}
              className="animate-twinkle"
              style={{ animationDelay: bulb.d }}
            />
          ))}
        </svg>
      </div>

      {/* Comic halftone dot pattern for bright playful texture */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-14 h-80 w-80 sm:h-[420px] sm:w-[420px] opacity-[0.14]"
        viewBox="0 0 200 200"
      >
        <defs>
          <pattern id="hero-halftone" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2.4" fill={isChristmas ? '#166534' : '#DC2626'} />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#hero-halftone)" />
      </svg>

      {/* Bright-mode falling snowflakes for Christmas / Dual theme */}
      {showSnow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-14 bottom-0 overflow-hidden"
        >
          {SNOWFLAKES.map((flake, i) => (
            <span
              key={i}
              className="holiday-flake absolute -top-4 text-[#166534]/45"
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            >
              <Snowflake style={{ width: flake.size + 4, height: flake.size + 4 }} />
            </span>
          ))}
        </div>
      )}

      {/* Drifting 4-point star sparkles for New Year / Dual theme */}
      {(isNewYear || isBoth) && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-14 bottom-0 overflow-hidden"
        >
          {SPARKLES.map((sp, i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              className="holiday-sparkle absolute text-[#DC2626]/55"
              style={{
                left: sp.left,
                top: sp.top,
                width: sp.size + 4,
                height: sp.size + 4,
                animationDelay: sp.delay,
                animationDuration: sp.duration,
              }}
            >
              <path
                fill="currentColor"
                d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"
              />
            </svg>
          ))}
        </div>
      )}

      {/* Decorative pine sprig corner graphic for Christmas / Dual theme */}
      {showSnow && (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -left-3 bottom-0 h-32 w-32 sm:h-40 sm:w-40 text-[#166534]/28"
          >
            <path
              fill="currentColor"
              d="M10 112c18-16 32-38 40-62-22 10-38 32-40 62zm16-2c22-12 42-28 56-48-24 6-46 22-56 48zm-10-22c6-20 18-38 34-52-18 8-30 28-34 52z"
            />
            <circle cx="52" cy="82" r="5.5" fill="#DC2626" opacity="0.85" />
            <circle cx="63" cy="91" r="4.5" fill="#DC2626" opacity="0.85" />
            <circle cx="47" cy="93" r="4" fill="#DC2626" opacity="0.75" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -right-3 bottom-0 h-28 w-28 sm:h-36 sm:w-36 -scale-x-100 text-[#166534]/24"
          >
            <path
              fill="currentColor"
              d="M10 112c18-16 32-38 40-62-22 10-38 32-40 62zm16-2c22-12 42-28 56-48-24 6-46 22-56 48z"
            />
            <circle cx="52" cy="82" r="5" fill="#DC2626" opacity="0.8" />
            <circle cx="62" cy="90" r="4" fill="#DC2626" opacity="0.75" />
          </svg>
        </>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 animate-fade-up">
            <div className="mb-4 inline-flex items-center rounded-2xl border border-[#E4E4E7] bg-white/90 px-3.5 py-2 shadow-sm">
              <LyfexLogo
                variant={isChristmas ? 'forest' : isNewYear ? 'sunset' : 'brand'}
                size="sm"
              />
            </div>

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
              Shop The Phantom, Mandrake, Flash Gordon, Rip Kirby, Popeye, The Simpsons, Shakti Imprints, Illustrated Stories &amp; Merchandise in English, Hindi, and Bengali. Easy prepaid ordering on WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBrowseCatalogue}
                className={`btn-shine group inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white whitespace-nowrap shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${primaryBtnClass}`}
              >
                <span>Browse Comics</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreWorlds}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl border-2 border-[#E4E4E7] bg-white px-5 py-3 text-sm font-bold text-[#111827] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111827] hover:shadow-sm active:scale-95 cursor-pointer"
              >
                <span>Meet the Heroes</span>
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

          <div className="relative lg:col-span-6 animate-fade-up" style={{ animationDelay: '120ms' }}>
            {first && second && third ? (
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Crisp radial comic action burst behind the spotlight covers */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 260"
                  className="pointer-events-none absolute -inset-x-6 -top-8 -bottom-4 h-[112%] w-[112%] opacity-[0.14]"
                >
                  <g fill={isChristmas ? '#166534' : '#DC2626'}>
                    <polygon points="180,130 162,0 198,0" />
                    <polygon points="180,130 278,8 308,30" />
                    <polygon points="180,130 356,92 360,128" />
                    <polygon points="180,130 342,208 318,236" />
                    <polygon points="180,130 218,260 182,260" />
                    <polygon points="180,130 82,250 52,226" />
                    <polygon points="180,130 0,164 4,126" />
                    <polygon points="180,130 20,52 46,24" />
                  </g>
                </svg>

                {/* Bouncing comic speech-bubble sticker */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-7 -left-1 sm:-left-3 z-20 animate-bounce-gentle"
                >
                  <div
                    className={`relative rounded-xl border-2 border-[#111827] px-3 py-1.5 text-xs font-extrabold text-white shadow-[3px_3px_0px_#111827] ${
                      isChristmas ? 'bg-[#166534]' : 'bg-[#DC2626]'
                    }`}
                  >
                    <span>{isChristmas ? 'Great Gifts!' : '218 Products!'}</span>
                    <span
                      className={`absolute -bottom-[7px] left-5 h-3 w-3 rotate-45 border-r-2 border-b-2 border-[#111827] ${
                        isChristmas ? 'bg-[#166534]' : 'bg-[#DC2626]'
                      }`}
                    />
                  </div>
                </div>

                {/* Rotating crisp comic starburst seal */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -right-2 sm:-right-3 z-20 flex h-16 w-16 sm:h-[70px] sm:w-[70px] items-center justify-center"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className={`animate-starburst-spin absolute inset-0 h-full w-full drop-shadow-sm ${
                      isChristmas ? 'text-[#166534]' : 'text-[#DC2626]'
                    }`}
                  >
                    <path
                      fill="currentColor"
                      d="M32 2l5.2 9.4 10.6-2-1.8 10.6 9.4 5.2-9.4 5.2 1.8 10.6-10.6-2L32 62l-5.2-9.4-10.6 2 1.8-10.6-9.4-5.2 9.4-5.2-1.8-10.6 10.6 2z"
                    />
                  </svg>
                  <span className="relative z-10 font-display text-[11px] sm:text-xs font-extrabold tracking-tight text-white leading-none text-center">
                    {isChristmas ? 'GIFT' : '2027'}
                  </span>
                </div>

                <div className="grid grid-cols-3 items-end gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectComic(first)}
                    className="group flex flex-col text-left animate-hero-float focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] cursor-pointer"
                    style={{ animationDelay: '0s' }}
                  >
                    <div className="w-full overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white p-1.5 shadow-md shadow-black/8 transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:-rotate-1">
                      <ComicCover comic={first} priority />
                    </div>
                    <span className="mt-2.5 text-xs font-bold text-[#111827] truncate">
                      {first.franchiseLabel}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#52525B] tabular-nums">
                      {formatINR(first.price)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectComic(second)}
                    className="group flex -translate-y-4 sm:-translate-y-6 flex-col text-left animate-hero-float focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] cursor-pointer"
                    style={{ animationDelay: '0.7s' }}
                  >
                    <div className="w-full overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white p-1.5 shadow-lg shadow-black/12 transition-transform duration-200 group-hover:-translate-y-1.5">
                      <ComicCover comic={second} priority />
                    </div>
                    <span className="mt-2.5 text-xs font-bold text-[#111827] truncate">
                      Mandrake
                    </span>
                    <span className="font-mono text-xs font-medium text-[#52525B] tabular-nums">
                      {formatINR(second.price)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectComic(third)}
                    className="group flex flex-col text-left animate-hero-float focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] cursor-pointer"
                    style={{ animationDelay: '1.4s' }}
                  >
                    <div className="w-full overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white p-1.5 shadow-md shadow-black/8 transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:rotate-1">
                      <ComicCover comic={third} priority />
                    </div>
                    <span className="mt-2.5 text-xs font-bold text-[#111827] truncate">
                      {third.franchiseLabel}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#52525B] tabular-nums">
                      {formatINR(third.price)}
                    </span>
                  </button>
                </div>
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

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4 lg:mt-14">
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 sm:p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
            <p className="font-mono text-base sm:text-lg font-bold text-[#DC2626] tabular-nums">
              {countdownValue}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#52525B]">{countdownLabel}</p>
          </div>
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 sm:p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
            <p className="font-display text-base sm:text-lg font-extrabold text-[#111827]">
              3 Languages
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#52525B]">English, Hindi &amp; Bengali</p>
          </div>
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 sm:p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
            <p className="flex items-center gap-1.5 font-display text-base sm:text-lg font-extrabold text-[#111827]">
              <MessageCircle className="h-4 w-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>Prepaid WhatsApp</span>
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#52525B]">UPI &amp; Bank Transfer</p>
          </div>
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 sm:p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
            <p className="font-display text-base sm:text-lg font-extrabold text-[#166534]">
              Pan-India Shipping
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#52525B]">Free on orders above ₹999</p>
          </div>
        </div>
      </div>
    </section>
  );
}
