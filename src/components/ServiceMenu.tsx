import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  ArrowUpRight,
  MessageCircle,
  Pencil,
  Clock,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceItem,
  buildWhatsAppUrl,
} from '../data/salonData';
import { SalonImage } from './SalonImage';
import { useSalonCms } from '../context/SalonCmsContext';

interface ServiceMenuProps {
  initialCategory?: string | null;
  onBookService: (service: ServiceItem) => void;
}

export function ServiceMenu({
  initialCategory = null,
  onBookService,
}: ServiceMenuProps) {
  const { cmsData, liveEditMode, openStudioEditor } = useSalonCms();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>(
    'Bridal & Makeup'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [detailService, setDetailService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (
      initialCategory &&
      (SERVICE_CATEGORIES as string[]).includes(initialCategory)
    ) {
      setSelectedCategory(initialCategory as ServiceCategory);
      setSearchQuery('');
    }
  }, [initialCategory]);

  useEffect(() => {
    if (!detailService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detailService]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cmsData.services.filter((item) => {
      const matchesCat =
        q.length > 0 || selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.specialist.toLowerCase().includes(q)
      );
    });
  }, [cmsData.services, selectedCategory, searchQuery]);

  const categories: Array<'All' | ServiceCategory> = [...SERVICE_CATEGORIES, 'All'];

  return (
    <div className="space-y-5">
      {/* Non-Overflowing 2-Column Mobile Category Grid + Compact Frosted Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 w-full max-w-full">
        <div
          role="tablist"
          aria-label="Service Categories"
          className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-[22px] sm:rounded-[28px] liquid-glass-tile w-full lg:w-auto"
        >
          {categories.map((category) => {
            const active = selectedCategory === category && !searchQuery.trim();
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(category);
                }}
                className={`relative min-h-[40px] px-3 sm:px-4 py-2 rounded-[16px] sm:rounded-full text-xs sm:text-sm font-medium transition-colors text-center cursor-pointer ${
                  active
                    ? 'text-[#070709] font-semibold'
                    : 'text-white/90 hover:text-[#F5D376]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeServiceTabPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[16px] sm:rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] shadow-[0_4px_16px_rgba(212,175,55,0.36)]"
                  />
                )}
                <span className="relative z-10 truncate block">
                  {category === 'All'
                    ? 'All Rituals'
                    : category === 'Skin & Anti-Aging Spa'
                      ? 'Skin & Spa'
                      : category === 'Nails & Hand Spa'
                        ? 'Nails'
                        : category === 'Men’s Luxury Grooming'
                          ? 'Men’s Grooming'
                          : category}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto">
          {liveEditMode && (
            <button
              type="button"
              onClick={() => openStudioEditor('services')}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/60 text-xs font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Manage Services</span>
            </button>
          )}
          <div className="w-full lg:w-72 shrink-0">
            <label htmlFor="service-search" className="sr-only">
              Search salon services or specialists
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#DDD7CE]/75 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search keratin, Skeyndor, Mehak..."
                className="w-full min-h-[44px] rounded-full liquid-glass-tile pl-10 pr-9 py-2.5 text-xs sm:text-sm text-[#F8F6F2] placeholder:text-[#DDD7CE]/60 focus:outline-none focus:border-[#E5C158]/65"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[#DDD7CE] hover:text-[#F8F6F2] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Full-Width Readable Cards on Mobile -> Multi-Column Editorial Grid on Desktop */}
      {filteredServices.length === 0 ? (
        <div className="py-12 text-center rounded-[28px] liquid-glass px-6">
          <p className="font-editorial text-2xl text-[#F8F6F2]">
            No matching rituals found
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-[#DDD7CE]">
            Try searching for balayage, bridal, keratin, facial, or reset your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 min-h-[44px] px-6 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#060608] cursor-pointer"
          >
            Show All Rituals
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {filteredServices.map((service) => {
            const quoteUrl = buildWhatsAppUrl(
              `Hello FOX — The Luxury Salon! Could you please share a consultation quote for "${service.name}" (preferred specialist: ${service.specialist})?`
            );
            return (
              <article
                key={service.id}
                className="relative liquid-glass-lite rounded-[28px] overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="p-2.5 pb-0">
                    <button
                      type="button"
                      onClick={() => setDetailService(service)}
                      aria-label={`View details for ${service.name}`}
                      className="block relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-[#0E0E13] cursor-pointer text-left"
                    >
                      <SalonImage
                        src={service.image}
                        alt={service.name}
                        fallbackCategory={service.fallbackCategory}
                        isSampleLook={service.isSampleLook}
                        fallbackTitle={service.name}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full liquid-glass-sheet border-[#E5C158]/45 text-[11px] font-medium text-[#E5C158]">
                        {service.quoteLabel}
                      </span>
                    </button>

                    {liveEditMode && (
                      <button
                        type="button"
                        onClick={() => openStudioEditor('services', service.id)}
                        className="absolute top-5 right-5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full liquid-glass-sheet border-[#E5C158]/70 text-[10px] font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    )}
                  </div>

                  <div className="p-5 pb-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-200 tabular-nums">
                      <span>
                        {service.code}. · {service.duration}
                      </span>
                      <span className="text-[#F5D376] font-medium truncate">
                        Lead: {service.specialist}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailService(service)}
                      className="mt-2 text-left font-editorial text-2xl font-medium text-white group-hover:text-[#F5D376] transition-colors leading-snug cursor-pointer"
                    >
                      {service.name}
                    </button>

                    <p className="mt-2 text-xs sm:text-sm text-stone-200 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center gap-2.5">
                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full liquid-glass-tile text-xs font-medium text-[#F8F6F2] hover:border-[#E5C158]/60 hover:text-[#E5C158] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle
                      className="w-3.5 h-3.5 text-[#E5C158] shrink-0"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Quote</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onBookService(service)}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-xs font-semibold hover:shadow-[0_0_20px_rgba(229,193,88,0.42)] transition-all whitespace-nowrap cursor-pointer"
                  >
                    <span>Book</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Native Liquid-Glass Bottom Sheet for Service Details */}
      <AnimatePresence>
        {detailService && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailService(null)}
              className="fixed inset-0 bg-[#060608]/78 backdrop-blur-md"
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: '100%', opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full sm:max-w-lg rounded-t-[32px] sm:rounded-[32px] liquid-glass-sheet border-t sm:border border-white/20 px-5 pt-3 pb-safe sm:p-6 max-h-[88svh] overflow-y-auto"
            >
              <div
                aria-hidden="true"
                className="w-10 h-1.5 rounded-full bg-white/25 mx-auto mb-3 sm:hidden"
              />

              <div className="relative aspect-[16/10] w-full rounded-[22px] overflow-hidden bg-[#0E0E13]">
                <SalonImage
                  src={detailService.image}
                  alt={detailService.name}
                  fallbackCategory={detailService.fallbackCategory}
                  isSampleLook={detailService.isSampleLook}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setDetailService(null)}
                  aria-label="Close service details"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full liquid-glass-sheet flex items-center justify-center text-[#F8F6F2] hover:text-[#E5C158] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-xs font-medium text-[#E5C158]">
                  {detailService.category} · {detailService.quoteLabel}
                </p>
                <h3
                  id="service-detail-title"
                  className="font-editorial text-2xl sm:text-3xl text-[#F8F6F2] leading-tight"
                >
                  {detailService.name}
                </h3>
                <p className="text-sm text-[#DDD7CE] leading-relaxed">
                  {detailService.description}
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-[20px] liquid-glass-tile p-3.5 flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#E5C158] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] text-[#DDD7CE]/75">Duration</div>
                      <div className="text-xs font-semibold text-[#F8F6F2] tabular-nums">
                        {detailService.duration}
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[20px] liquid-glass-tile p-3.5 flex items-center gap-2.5">
                    <UserCheck className="w-4 h-4 text-[#E5C158] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] text-[#DDD7CE]/75">Lead Artisan</div>
                      <div className="text-xs font-semibold text-[#F8F6F2] truncate">
                        {detailService.specialist}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello FOX — The Luxury Salon! Could you please share a consultation quote for "${detailService.name}" with ${detailService.specialist}?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full liquid-glass-tile text-xs sm:text-sm font-medium text-[#F8F6F2] hover:border-[#E5C158]/60 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E5C158]" />
                    <span>WhatsApp Quote</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = detailService;
                      setDetailService(null);
                      onBookService(chosen);
                    }}
                    className="btn-sheen flex-1 min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
