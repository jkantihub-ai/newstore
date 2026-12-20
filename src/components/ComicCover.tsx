import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { ComicItem } from '../types';

interface ComicCoverProps {
  comic: ComicItem;
  className?: string;
  priority?: boolean;
}

export function ComicCover({ comic, className = '', priority = false }: ComicCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (comic.coverImage && !imgFailed) {
    return (
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-md bg-white p-1 ${className}`}
      >
        <img
          src={comic.coverImage}
          alt={`${comic.title} — ${comic.subtitle}`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-black/8" />
      </div>
    );
  }

  const isBoxSet = comic.coverStyle === 'collector-box';

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-md text-white select-none ${className}`}
      style={{
        background: `linear-gradient(145deg, ${comic.accentHex} 0%, ${comic.secondaryHex} 100%)`,
      }}
    >
      {/* Clean geometric accent glow */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25"
        style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)' }}
      />
      {isBoxSet && (
        <div className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-black/25 border-r border-white/15" />
      )}

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className={`flex items-center justify-between text-[11px] font-medium text-white/80 ${isBoxSet ? 'pl-2' : ''}`}>
          <span className="font-mono tabular-nums">{comic.issueNumber ?? comic.sku}</span>
          <span>{comic.format}</span>
        </div>

        <div className={`my-auto flex flex-col items-start text-left ${isBoxSet ? 'pl-2' : ''}`}>
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
            {comic.franchise === 'phantom' && (
              <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 3L4 7v5c0 5 3.4 8.7 8 9.8 4.6-1.1 8-4.8 8-9.8V7l-8-4z" />
                <path d="M8.5 11.5L12 13l3.5-1.5" />
              </svg>
            )}
            {comic.franchise === 'mandrake' && (
              <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 18h16M7 18V9a2 2 0 012-2h6a2 2 0 012 2v9M7 14h10" />
                <circle cx="12" cy="4" r="1.3" />
              </svg>
            )}
            {comic.franchise === 'popeye' && (
              <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="5.5" r="2" />
                <path d="M12 7.5v12M8.5 10.5h7M5.5 13.5a6.5 6.5 0 0013 0" />
              </svg>
            )}
            {imgFailed && <BookOpen className="h-5 w-5" aria-hidden="true" />}
          </div>

          <p className="text-[11px] font-medium text-white/80">
            {comic.franchiseLabel}
          </p>
          <h4 className="mt-1 font-display text-xl sm:text-2xl font-bold leading-tight tracking-tight text-white">
            {comic.title}
          </h4>
          <p className="mt-1.5 text-xs leading-snug text-white/80 line-clamp-2">
            {comic.subtitle}
          </p>
        </div>

        <div className={`flex items-center justify-between border-t border-white/20 pt-3 text-[11px] text-white/80 ${isBoxSet ? 'pl-2' : ''}`}>
          <span>{comic.publisher}</span>
          <span className="font-mono tabular-nums">
            {comic.pages ? `${comic.pages} pp` : comic.languages[0]}
          </span>
        </div>
      </div>
    </div>
  );
}
