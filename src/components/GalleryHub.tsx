import { useState } from 'react';
import { Users, SlidersHorizontal, Film, Camera, Pencil } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Artisan } from '../data/salonData';
import { MasterArtisans } from './MasterArtisans';
import { TransformationsAndTour } from './TransformationsAndTour';
import { SalonImage } from './SalonImage';
import { useSalonCms } from '../context/SalonCmsContext';

type GallerySubTab = 'artisans' | 'slider' | 'video' | 'photos';

interface GalleryHubProps {
  onBookArtisan: (artisan: Artisan) => void;
  onOpenBooking: (preset?: { serviceName?: string; artist?: string }) => void;
}

export function GalleryHub({ onBookArtisan, onOpenBooking }: GalleryHubProps) {
  const { cmsData, liveEditMode, openStudioEditor } = useSalonCms();
  const [subTab, setSubTab] = useState<GallerySubTab>('artisans');

  const GALLERY_SUB_TABS: Array<{
    id: GallerySubTab;
    label: string;
    shortLabel: string;
    Icon: typeof Users;
  }> = [
    {
      id: 'artisans',
      label: `Artisans (${cmsData.artisans.length})`,
      shortLabel: 'Artisans',
      Icon: Users,
    },
    {
      id: 'slider',
      label: 'Before & After',
      shortLabel: 'Before & After',
      Icon: SlidersHorizontal,
    },
    { id: 'video', label: 'Video Tour', shortLabel: 'Video Tour', Icon: Film },
    {
      id: 'photos',
      label: `Salon Photos (${cmsData.realGallery.length})`,
      shortLabel: 'Salon Photos',
      Icon: Camera,
    },
  ];

  return (
    <section className="relative pt-2 md:pt-4 pb-6 px-4 sm:px-6 lg:px-8 w-full max-w-full">
      <div className="max-w-7xl mx-auto w-full max-w-full space-y-5">
        {/* Luminous Glass Header + Compact 2x2 Mobile Sub-Tab Grid */}
        <div className="liquid-glass rounded-[28px] p-4 sm:p-7 space-y-4 w-full max-w-full">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#F5D376]">
                Sample Artist Showcase &amp; Real Srinagar Studio Photos
              </p>
              <h1 className="mt-1.5 font-editorial text-[clamp(1.7rem,4vw,3rem)] font-medium text-white leading-tight">
                Artisans, Transformations &amp; Gallery
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-stone-200 max-w-xl leading-relaxed">
                Explore sample stylist profiles, interactive before-and-after comparisons, our Sanat Nagar tour video, and authentic FOX Srinagar interior photography.
              </p>
            </div>

            {liveEditMode && (
              <button
                type="button"
                onClick={() => openStudioEditor('gallery')}
                className="min-h-[40px] self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5D376]/18 border border-[#F5D376]/60 text-xs font-semibold text-[#F5D376] hover:bg-[#F5D376] hover:text-[#070709] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Media</span>
              </button>
            )}
          </div>

          {/* Compact 2x2 Grid on Mobile (100% Visible, Zero Clipping) -> Inline Pill Strip on Desktop */}
          <div
            role="tablist"
            aria-label="Gallery & Artisans Views"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 p-1.5 rounded-[22px] sm:rounded-full liquid-glass-tile w-full sm:w-auto"
          >
            {GALLERY_SUB_TABS.map(({ id, label, shortLabel, Icon }) => {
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
                      layoutId="galleryHubSubTabPill"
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

        {/* Instant Animated Sub-View */}
        <AnimatePresence mode="wait">
          {subTab === 'artisans' && (
            <motion.div
              key="gal-artisans"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <MasterArtisans onBookArtisan={onBookArtisan} />
            </motion.div>
          )}

          {subTab === 'slider' && (
            <motion.div
              key="gal-slider"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <TransformationsAndTour
                mode="slider"
                onOpenBooking={onOpenBooking}
              />
            </motion.div>
          )}

          {subTab === 'video' && (
            <motion.div
              key="gal-video"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <TransformationsAndTour
                mode="video"
                onOpenBooking={onOpenBooking}
              />
            </motion.div>
          )}

          {subTab === 'photos' && (
            <motion.div
              key="gal-photos"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {/* Full-width vertical cards on mobile -> 2/3-col grid on desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {cmsData.realGallery.map((photo) => (
                  <figure
                    key={photo.id}
                    className="liquid-glass-lite rounded-[28px] overflow-hidden p-2.5 flex flex-col group"
                  >
                    <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-[#0E0E13]">
                      <SalonImage
                        src={photo.src}
                        alt={photo.alt}
                        fallbackCategory="interior"
                        showSampleBadge={false}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full liquid-glass-sheet border-[#E5C158]/45 text-[10px] font-medium text-[#E5C158]">
                        Real FOX Srinagar Studio
                      </span>
                    </div>
                    <figcaption className="px-3 pt-3.5 pb-2">
                      <div className="font-editorial text-xl text-[#F8F6F2]">
                        {photo.title}
                      </div>
                      <p className="mt-1 text-xs text-[#DDD7CE] leading-relaxed">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
