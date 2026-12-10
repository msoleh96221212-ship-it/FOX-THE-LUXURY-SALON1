import { useState } from 'react';
import { Star, Crown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SocialProofWall } from './SocialProofWall';
import { VipMembershipCard } from './VipMembershipCard';

type ReviewsSubTab = 'reviews' | 'vip';

export function ReviewsVipHub() {
  const [subTab, setSubTab] = useState<ReviewsSubTab>('reviews');

  return (
    <section className="relative pt-2 md:pt-4 pb-6 px-4 sm:px-6 lg:px-8 w-full max-w-full">
      <div className="max-w-7xl mx-auto w-full max-w-full space-y-5">
        {/* Luminous Glass Header + Non-Overflowing 2-Column Mobile Sub-Tabs */}
        <div className="liquid-glass rounded-[28px] p-4 sm:p-7 space-y-4 w-full max-w-full">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#F5D376]">
              Sample Verified Reviews · 4.5★ across 450+ Srinagar Ratings
            </p>
            <h1 className="mt-1.5 font-editorial text-[clamp(1.7rem,4vw,3rem)] font-medium text-white leading-tight">
              Client Reviews &amp; FOX Privé Lounge Pass
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-200 max-w-xl leading-relaxed">
              Read client highlights from Sanat Nagar &amp; Lal Bazar, publish your own review live, or preview your interactive 3D FOX Privé Priority Lounge Pass.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Reviews and VIP Pass Switcher"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 p-1.5 rounded-[22px] sm:rounded-full liquid-glass-tile w-full sm:w-auto"
          >
            {[
              { id: 'reviews' as const, label: 'Client Reviews (4.5★)', shortLabel: 'Reviews (4.5★)', Icon: Star },
              { id: 'vip' as const, label: 'FOX Privé VIP Pass', shortLabel: 'VIP Pass', Icon: Crown },
            ].map(({ id, label, shortLabel, Icon }) => {
              const active = subTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSubTab(id)}
                  className={`relative min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-[16px] sm:rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[#070709] font-semibold'
                      : 'text-white/90 hover:text-[#F5D376]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="reviewsVipSubTabPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[16px] sm:rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] shadow-[0_4px_16px_rgba(212,175,55,0.36)]"
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="relative z-10 sm:hidden truncate">{shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline whitespace-nowrap">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {subTab === 'reviews' ? (
            <motion.div
              key="rv-reviews"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <SocialProofWall />
            </motion.div>
          ) : (
            <motion.div
              key="rv-vip"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <VipMembershipCard />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
