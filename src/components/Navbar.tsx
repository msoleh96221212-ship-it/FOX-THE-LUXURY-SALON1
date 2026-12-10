import { motion } from 'motion/react';
import { AppTab } from '../data/salonData';

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenBooking: () => void;
}

const DESKTOP_TABS: Array<{ id: AppTab; label: string }> = [
  { id: 'overview', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'branches', label: 'Branches' },
];

export function Navbar({
  activeTab,
  onSelectTab,
  onOpenBooking,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full max-w-full px-4 sm:px-6 pt-3 pb-2">
      <div className="max-w-7xl mx-auto h-[52px] md:h-16 px-4 md:px-6 rounded-full bg-white/[0.08] backdrop-blur-2xl border border-white/[0.22] shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.32)] flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: FOX Wordmark + Tiny Gold SRINAGAR Tag */}
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className="inline-flex items-baseline gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D376] rounded-full px-1 cursor-pointer group"
        >
          <span className="font-editorial text-[22px] md:text-[26px] font-semibold tracking-[0.24em] text-white group-hover:text-[#F5D376] transition-colors leading-none">
            FOX
          </span>
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#F5D376] leading-none">
            SRINAGAR
          </span>
        </button>

        {/* Zone 2: Desktop Navigation Links (Strictly Hidden < 768px) */}
        <nav
          aria-label="Primary App Views"
          className="hidden md:flex items-center gap-1"
        >
          {DESKTOP_TABS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#070709] font-semibold'
                    : 'text-white/90 hover:text-[#F5D376]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktopNavActivePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] shadow-[0_4px_18px_rgba(212,175,55,0.4)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Crisp Book Now Champagne-Gold Pill */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-sheen min-h-[38px] md:min-h-[42px] inline-flex items-center justify-center px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-semibold tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] text-[#070709] hover:shadow-[0_0_24px_rgba(245,211,118,0.48)] active:scale-[0.97] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D376]"
          >
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
}
