import { Home, Sparkles, Images, Star, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { AppTab } from '../data/salonData';

interface MobileBottomDockProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const DOCK_ITEMS: Array<{
  id: AppTab;
  label: string;
  Icon: typeof Home;
}> = [
  { id: 'overview', label: 'Home', Icon: Home },
  { id: 'services', label: 'Services', Icon: Sparkles },
  { id: 'gallery', label: 'Gallery', Icon: Images },
  { id: 'reviews', label: 'Reviews', Icon: Star },
  { id: 'branches', label: 'Branches', Icon: MapPin },
];

export function MobileBottomDock({
  activeTab,
  onSelectTab,
}: MobileBottomDockProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-3 inset-x-3 z-40 md:hidden"
    >
      <div
        className="mx-auto max-w-md h-16 rounded-full bg-white/[0.10] backdrop-blur-2xl border border-white/[0.24] shadow-[0_14px_40px_rgba(0,0,0,0.62),inset_0_1px_1px_rgba(255,255,255,0.34)] px-1.5 grid grid-cols-5 items-center"
        style={{
          backgroundColor: 'rgba(18, 18, 24, 0.72)',
          backdropFilter: 'blur(28px) saturate(190%)',
          WebkitBackdropFilter: 'blur(28px) saturate(190%)',
        }}
      >
        {DOCK_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative h-[50px] flex flex-col items-center justify-center gap-0.5 rounded-full transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#070709]'
                  : 'text-white/80 hover:text-[#F5D376]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileDockActivePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] shadow-[0_4px_18px_rgba(212,175,55,0.45)]"
                />
              )}
              <Icon
                className="relative z-10 w-[18px] h-[18px]"
                strokeWidth={isActive ? 2.25 : 1.8}
                aria-hidden="true"
              />
              <span className="relative z-10 text-[10px] font-medium leading-none tracking-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
