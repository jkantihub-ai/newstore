import { BookOpen, Compass, Home, ShoppingBag } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: string;
  bagCount: number;
  onNavigate: (sectionId: string) => void;
  onOpenBag: () => void;
}

export function MobileBottomNav({
  activeSection,
  bagCount,
  onNavigate,
  onOpenBag,
}: MobileBottomNavProps) {
  const tabs = [
    { id: 'top', label: 'Home', icon: Home },
    { id: 'catalogue', label: 'Comics', icon: BookOpen },
    { id: 'worlds', label: 'Heroes', icon: Compass },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E4E4E7] bg-white/95 backdrop-blur-md md:hidden pb-safe"
    >
      <div className="grid h-14 grid-cols-4 items-center px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                isActive ? 'text-[#DC2626]' : 'text-[#52525B] hover:text-[#111827]'
              }`}
            >
              <Icon
                key={isActive ? 'active' : 'idle'}
                className={`h-[19px] w-[19px] ${isActive ? 'animate-pop-in' : ''}`}
                strokeWidth={isActive ? 2.25 : 1.75}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`Open bag with ${bagCount} items`}
          className="relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#111827] transition-transform active:scale-90 cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.9} aria-hidden="true" />
            {bagCount > 0 && (
              <span
                key={bagCount}
                className="animate-pop-in absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DC2626] px-1 font-mono text-[10px] font-semibold text-white tabular-nums"
              >
                {bagCount}
              </span>
            )}
          </div>
          <span className="whitespace-nowrap">Bag</span>
        </button>
      </div>
    </nav>
  );
}
