import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({ bagCount, onOpenBag, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-12 md:h-16 w-full border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="inline-flex items-center gap-2 font-display text-xl md:text-2xl font-extrabold tracking-tight text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
        >
          <svg
            viewBox="0 0 28 28"
            className="h-6 w-6 md:h-7 md:w-7 shrink-0 text-[#DC2626]"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M14 1.5l2.7 5.2 5.7-1.2-1.1 5.7 5.2 2.8-5.2 2.8 1.1 5.7-5.7-1.2-2.7 5.2-2.7-5.2-5.7 1.2 1.1-5.7-5.2-2.8 5.2-2.8-1.1-5.7 5.7 1.2z"
            />
            <text
              x="14"
              y="17.8"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              L
            </text>
          </svg>
          <span>Lyfex Comics</span>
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
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            Comics
          </a>
          <a
            href="#box-sets"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('box-sets');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            Box Sets
          </a>
          <a
            href="#worlds"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('worlds');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            Heroes
          </a>
          <a
            href="#ordering"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('ordering');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626]"
          >
            How to Order
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`Open shopping bag with ${bagCount} items`}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#DC2626] px-4 py-1.5 text-xs md:text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-sm transition-transform duration-150 hover:bg-[#B91C1C] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span key={bagCount} className="inline-block tabular-nums animate-pop-in">
            My Bag ({bagCount})
          </span>
        </button>
      </div>
    </header>
  );
}
