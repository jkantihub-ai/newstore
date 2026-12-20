import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { LyfexLogo } from './LyfexLogo';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({ bagCount, onOpenBag, onNavigate }: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 h-14 md:h-[72px] w-full border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          aria-label="store.lyfexdigital.com Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
        >
          <LyfexLogo variant="brand" size="md" showDomain />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#52525B]"
        >
          <a
            href="#catalogue"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catalogue');
            }}
            className="whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            Comics
          </a>
          <a
            href="#box-sets"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('box-sets');
            }}
            className="whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            Box Sets
          </a>
          <a
            href="#worlds"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('worlds');
            }}
            className="whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            Heroes
          </a>
          <a
            href="#ordering"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('ordering');
            }}
            className="whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            How to Order
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`Open shopping bag with ${bagCount} items`}
          className="btn-shine group inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#DC2626] px-4 py-1.5 text-xs md:text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#B91C1C] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 shrink-0 group-hover-wiggle" aria-hidden="true" />
          <span key={bagCount} className="inline-block tabular-nums animate-pop-in">
            My Bag ({bagCount})
          </span>
        </button>
      </div>

      {/* Live reading scroll progress bar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-transparent">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#166534] via-[#DC2626] to-[#DC2626] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
