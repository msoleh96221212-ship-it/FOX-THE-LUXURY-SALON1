import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { MobileBottomDock } from './components/MobileBottomDock';
import { HeroSection } from './components/HeroSection';
import { ServicesHub, ServicesSubView } from './components/ServicesHub';
import { GalleryHub } from './components/GalleryHub';
import { ReviewsVipHub } from './components/ReviewsVipHub';
import { BranchLocator } from './components/BranchLocator';
import { Footer } from './components/Footer';
import { BookingDrawer, BookingPreset } from './components/BookingDrawer';
import { FoxConciergeChat } from './components/FoxConciergeChat';
import { AdminAuthModal } from './components/AdminAuthModal';
import { AdminControlDock } from './components/AdminControlDock';
import { AdminStudioDrawer } from './components/AdminStudioDrawer';
import { SalonCmsProvider } from './context/SalonCmsContext';
import { AppTab, Artisan, BranchInfo, ServiceItem } from './data/salonData';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [servicesSubView, setServicesSubView] = useState<ServicesSubView>('menu');
  const [servicesInitialCategory, setServicesInitialCategory] = useState<string | null>(
    null
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | null>(null);
  const [conciergePrompt, setConciergePrompt] = useState<string | null>(null);
  const [mapsQuotaReached, setMapsQuotaReached] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleNavigate = useCallback((tab: AppTab, subView?: string) => {
    setActiveTab(tab);
    if (tab === 'services') {
      if (subView === 'menu' || subView === 'quiz' || subView === 'bridal') {
        setServicesSubView(subView);
        setServicesInitialCategory(null);
      } else if (subView === 'hair') {
        setServicesSubView('menu');
        setServicesInitialCategory('Hair Artistry');
      } else if (subView === 'bridal-menu') {
        setServicesSubView('menu');
        setServicesInitialCategory('Bridal & Makeup');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openBooking = useCallback((preset?: BookingPreset) => {
    setBookingPreset(preset ?? null);
    setBookingOpen(true);
  }, []);

  const handleBookService = useCallback(
    (service: ServiceItem) => {
      openBooking({
        category: service.category,
        serviceName: service.name,
        artist: service.specialist,
      });
    },
    [openBooking]
  );

  const handleBookArtisan = useCallback(
    (artisan: Artisan) => {
      openBooking({
        serviceName: artisan.signatureService,
        artist: artisan.name,
      });
    },
    [openBooking]
  );

  const handleBookBranch = useCallback(
    (branchId: BranchInfo['id']) => {
      openBooking({ branchId });
    },
    [openBooking]
  );

  const handleConsumeConciergePrompt = useCallback(() => {
    setConciergePrompt(null);
  }, []);

  return (
    <SalonCmsProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen w-full max-w-full overflow-x-clip text-white flex flex-col">
          {/* Fixed Ambient Mesh Layer (-z-10) with 3 Vivid Soft-Blurred Glowing Light Pools */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 bg-[#070709] overflow-hidden"
          >
            {/* Pool 1: #D4AF37 Gold at Top-Left */}
            <div
              className="orb-drift-a absolute -top-24 -left-24 w-[360px] h-[360px] sm:w-[560px] sm:h-[560px] rounded-full blur-[90px] sm:blur-[120px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,175,55,0.34) 0%, rgba(212,175,55,0.12) 48%, transparent 74%)',
              }}
            />
            {/* Pool 2: #F3D59B Warm Champagne at Center-Right */}
            <div
              className="orb-drift-b absolute top-[30%] -right-24 w-[340px] h-[340px] sm:w-[540px] sm:h-[540px] rounded-full blur-[95px] sm:blur-[130px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(243,213,155,0.26) 0%, rgba(243,213,155,0.09) 48%, transparent 74%)',
              }}
            />
            {/* Pool 3: #9E7B2F Amber at Bottom-Left */}
            <div
              className="orb-drift-c absolute -bottom-24 left-[4%] w-[380px] h-[380px] sm:w-[580px] sm:h-[580px] rounded-full blur-[95px] sm:blur-[130px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(158,123,47,0.32) 0%, rgba(212,175,55,0.10) 50%, transparent 76%)',
              }}
            />
          </div>

          {mapsQuotaReached && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          <div className="relative z-10 flex-1 flex flex-col w-full max-w-full">
            {/* Clean Sticky Frosted Glass Header (Never Overlaps Page Titles Below) */}
            <Navbar
              activeTab={activeTab}
              onSelectTab={(tab) => handleNavigate(tab)}
              onOpenBooking={() => openBooking()}
            />

            {/* 5 Instant Tabbed Views + Generous pb-40 Mobile Safe Space */}
            <main className="flex-1 w-full max-w-full pb-40 md:pb-12">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="view-overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-full"
                  >
                    <HeroSection
                      onOpenBooking={openBooking}
                      onNavigate={handleNavigate}
                    />
                  </motion.div>
                )}

                {activeTab === 'services' && (
                  <motion.div
                    key="view-services"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-full"
                  >
                    <ServicesHub
                      initialSubView={servicesSubView}
                      initialCategory={servicesInitialCategory}
                      onBookService={handleBookService}
                      onBookRecommendation={(rec) =>
                        openBooking({
                          category: rec.category,
                          serviceName: rec.serviceName,
                          artist: rec.artist,
                        })
                      }
                      onAskConcierge={(prompt) => setConciergePrompt(prompt)}
                      onScheduleBridalConsultation={(suiteTitle) =>
                        openBooking({
                          category: 'Bridal & Makeup',
                          serviceName: `Complimentary Bridal Consultation · ${suiteTitle}`,
                          artist: 'Leeza & Saiqa',
                        })
                      }
                    />
                  </motion.div>
                )}

                {activeTab === 'gallery' && (
                  <motion.div
                    key="view-gallery"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-full"
                  >
                    <GalleryHub
                      onBookArtisan={handleBookArtisan}
                      onOpenBooking={openBooking}
                    />
                  </motion.div>
                )}

                {activeTab === 'reviews' && (
                  <motion.div
                    key="view-reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-full"
                  >
                    <ReviewsVipHub />
                  </motion.div>
                )}

                {activeTab === 'branches' && (
                  <motion.div
                    key="view-branches"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-full"
                  >
                    <BranchLocator onBookBranch={handleBookBranch} />
                  </motion.div>
                )}
              </AnimatePresence>

              <Footer
                onOpenBooking={() => openBooking()}
                onSelectTab={(tab) => handleNavigate(tab)}
              />
            </main>
          </div>

          {/* Dedicated Native Mobile Bottom Navigation Dock (< 768px) */}
          <MobileBottomDock
            activeTab={activeTab}
            onSelectTab={(tab) => handleNavigate(tab)}
          />

          {/* Native Bottom-Sheet (Mobile) / Slide-Over (Desktop) Booking Drawer */}
          <BookingDrawer
            isOpen={bookingOpen}
            preset={bookingPreset}
            onClose={() => setBookingOpen(false)}
          />

          {/* Compact Glowing FOX AI Floating Orb + Fluid Spring Concierge Sheet */}
          <FoxConciergeChat
            externalPrompt={conciergePrompt}
            onConsumeExternalPrompt={handleConsumeConciergePrompt}
          />

          {/* Partner & Staff Auth Modal, Collapsible Admin Pill & Studio CMS Sheet */}
          <AdminAuthModal />
          <AdminControlDock />
          <AdminStudioDrawer />
        </div>
      </MotionConfig>
    </SalonCmsProvider>
  );
}
