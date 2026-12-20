import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, RefreshCw, X } from 'lucide-react';
import { CatalogueSourceType, ComicItem } from '../types';
import { formatINR } from '../utils/whatsapp';
import { ComicCover } from './ComicCover';

interface HeroSectionProps {
  spotlightComics: ComicItem[];
  source: CatalogueSourceType;
  loading: boolean;
  onSelectComic: (comic: ComicItem) => void;
  onBrowseCatalogue: () => void;
  onExploreWorlds: () => void;
  onSyncLive: () => void;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getCountdownTo2027(): CountdownParts {
  const target = new Date('2027-01-01T00:00:00').getTime();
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

export function HeroSection({
  spotlightComics,
  source,
  loading,
  onSelectComic,
  onBrowseCatalogue,
  onExploreWorlds,
  onSyncLive,
}: HeroSectionProps) {
  const [first, second, third] = spotlightComics;
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdownTo2027());
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownTo2027());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="relative overflow-x-clip border-b border-[#E4E4E7] ny-clean-hero">
      {bannerVisible && (
        <div className="bg-[#DC2626] text-white">
          <div className="mx-auto flex min-h-[36px] max-w-6xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
            <p className="text-xs font-medium tracking-wide truncate">
              Happy New Year 2027 · Free shipping on prepaid orders above ₹999 · No COD
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss New Year notice"
              className="p-0.5 text-white/85 hover:text-white cursor-pointer shrink-0"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#DC2626]">
              New Year 2027 Edition · store.lyfexdigital.com
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.03] tracking-tight text-[#111827]">
              Start 2027 with Phantom, Mandrake &amp; Popeye.
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#52525B]">
              Licensed print editions, graphic specials, and collector box sets in English, Hindi, and Bengali. Prepaid WhatsApp ordering only (no COD).
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBrowseCatalogue}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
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
              {countdown.arrived
                ? 'Happy 2027'
                : `${countdown.days}d ${pad2(countdown.hours)}h ${pad2(countdown.minutes)}m ${pad2(countdown.seconds)}s`}
            </p>
            <p className="text-xs text-[#52525B]">
              {countdown.arrived ? 'New Year Collection Live' : 'Countdown to 2027'}
            </p>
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
            <p className="text-xs text-[#52525B]">UPI &amp; Bank Transfer (No COD)</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-display text-lg font-bold text-[#111827]">
                {source === 'live' ? 'Live Feed' : source === 'imported' ? 'Imported Feed' : 'Synced Snapshot'}
              </p>
              <p className="text-xs text-[#52525B]">store.lyfexdigital.com</p>
            </div>
            <button
              type="button"
              onClick={onSyncLive}
              disabled={loading}
              aria-label="Sync catalogue from store.lyfexdigital.com"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#111827] transition-colors hover:border-[#DC2626] hover:text-[#DC2626] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
