import { useEffect, useState } from 'react';
import { Sparkles, Wand2, HeartHandshake } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ServiceItem } from '../data/salonData';
import { ServiceMenu } from './ServiceMenu';
import { RitualQuiz } from './RitualQuiz';
import { BridalPackageBuilder } from './BridalPackageBuilder';

export type ServicesSubView = 'menu' | 'quiz' | 'bridal';

interface ServicesHubProps {
  initialSubView?: ServicesSubView;
  initialCategory?: string | null;
  onBookService: (service: ServiceItem) => void;
  onBookRecommendation: (preset: {
    serviceName: string;
    artist: string;
    category: string;
  }) => void;
  onAskConcierge: (prompt: string) => void;
  onScheduleBridalConsultation: (suiteTitle: string) => void;
}

const SUB_TABS: Array<{
  id: ServicesSubView;
  label: string;
  shortLabel: string;
  Icon: typeof Sparkles;
}> = [
  { id: 'menu', label: 'Service Menu', shortLabel: 'Service Menu', Icon: Sparkles },
  { id: 'quiz', label: 'Find Your Ritual', shortLabel: 'Ritual Quiz', Icon: Wand2 },
  {
    id: 'bridal',
    label: 'Bridal Configurator',
    shortLabel: 'Bridal Suite',
    Icon: HeartHandshake,
  },
];

export function ServicesHub({
  initialSubView = 'menu',
  initialCategory = null,
  onBookService,
  onBookRecommendation,
  onAskConcierge,
  onScheduleBridalConsultation,
}: ServicesHubProps) {
  const [subView, setSubView] = useState<ServicesSubView>(initialSubView);

  useEffect(() => {
    setSubView(initialSubView);
  }, [initialSubView]);

  return (
    <section className="relative pt-2 md:pt-4 pb-6 px-4 sm:px-6 lg:px-8 w-full max-w-full">
      <div className="max-w-7xl mx-auto w-full max-w-full space-y-5">
        {/* Luminous Glass Header */}
        <div className="liquid-glass rounded-[28px] p-4 sm:p-7 space-y-4 w-full max-w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#F5D376]">
                Sample Services Preview · Consultation-Based Quotes
              </p>
              <h1 className="mt-1.5 font-editorial text-[clamp(1.7rem,4vw,3rem)] font-medium text-white leading-tight">
                Services, Ritual Quiz &amp; Bridal Couture
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-stone-200 max-w-xl leading-relaxed">
                Explore sample salon rituals, take our 3-step diagnostic quiz, or build your custom Kashmiri bridal checklist—every item is fully editable in Partner &amp; Staff Studio.
              </p>
            </div>
          </div>

          {/* 3-Column Full-Width Mobile Grid (Zero Overflow) -> Inline Strip on Desktop */}
          <div
            role="tablist"
            aria-label="Services & Rituals Tools"
            className="grid grid-cols-3 sm:inline-flex items-center gap-1.5 p-1.5 rounded-[22px] sm:rounded-full liquid-glass-tile w-full sm:w-auto"
          >
            {SUB_TABS.map(({ id, label, shortLabel, Icon }) => {
              const active = subView === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSubView(id)}
                  className={`relative min-h-[42px] inline-flex items-center justify-center gap-1.5 px-2 sm:px-4 py-2 rounded-[16px] sm:rounded-full text-[11px] sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[#070709] font-semibold'
                      : 'text-white/90 hover:text-[#F5D376]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="servicesHubSubTabPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[16px] sm:rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] shadow-[0_4px_16px_rgba(212,175,55,0.36)]"
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 shrink-0 hidden xs:inline sm:inline" aria-hidden="true" />
                  <span className="relative z-10 sm:hidden truncate">{shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline whitespace-nowrap">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Instant Animated Sub-View Canvas */}
        <AnimatePresence mode="wait">
          {subView === 'menu' && (
            <motion.div
              key="sub-menu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <ServiceMenu
                initialCategory={initialCategory}
                onBookService={onBookService}
              />
            </motion.div>
          )}

          {subView === 'quiz' && (
            <motion.div
              key="sub-quiz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <RitualQuiz
                onBookRecommendation={onBookRecommendation}
                onAskConcierge={onAskConcierge}
              />
            </motion.div>
          )}

          {subView === 'bridal' && (
            <motion.div
              key="sub-bridal"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <BridalPackageBuilder
                onScheduleConsultation={onScheduleBridalConsultation}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
