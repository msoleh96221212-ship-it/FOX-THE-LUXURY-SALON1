import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Crown,
  MessageCircle,
  Pencil,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Wand2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  AppTab,
  SALON_IMAGES,
  buildWhatsAppUrl,
  getSrinagarSalonStatus,
} from '../data/salonData';
import { SalonImage } from './SalonImage';
import { BookingPreset } from './BookingDrawer';
import { useSalonCms } from '../context/SalonCmsContext';

interface HeroSectionProps {
  onOpenBooking: (preset?: BookingPreset) => void;
  onNavigate: (tab: AppTab, subView?: string) => void;
}

export function HeroSection({ onOpenBooking, onNavigate }: HeroSectionProps) {
  const { cmsData, liveEditMode, isAdmin, openAuthModal, openStudioEditor } =
    useSalonCms();
  const [liveStatus, setLiveStatus] = useState(() => getSrinagarSalonStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveStatus(getSrinagarSalonStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const { overview } = cmsData;
  const featuredTransformation = cmsData.transformations[0];
  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hello FOX — The Luxury Salon! I would like to book an appointment or request a consultation quote in Srinagar.'
  );

  const mobileQuickTiles = [
    {
      title: 'Bridal Rituals',
      subtitle: 'Airbrush & Couture',
      Icon: Crown,
      onClick: () => onNavigate('services', 'bridal-menu'),
    },
    {
      title: 'Hair Artistry',
      subtitle: 'Balayage & Keratin',
      Icon: Scissors,
      onClick: () => onNavigate('services', 'hair'),
    },
    {
      title: 'Find Your Ritual',
      subtitle: '3-Step Diagnostic',
      Icon: Wand2,
      onClick: () => onNavigate('services', 'quiz'),
    },
    {
      title: 'Instant WhatsApp',
      subtitle: '+91 95411 16661',
      Icon: MessageCircle,
      href: quickWhatsAppUrl,
    },
  ];

  return (
    <section className="relative pt-2 md:pt-4 pb-6 px-4 sm:px-6 lg:px-8 w-full max-w-full">
      <div className="max-w-7xl mx-auto w-full max-w-full space-y-5 md:space-y-6">
        {/* Tasteful Sample Interactive Preview Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-tile text-[11px] sm:text-xs text-stone-200 max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-[#F5D376] shrink-0" aria-hidden="true" />
            <span className="truncate">
              <strong className="font-semibold text-[#F5D376]">
                Sample Interactive Preview
              </strong>{' '}
              · Ready to Customize
            </span>
          </div>

          <button
            type="button"
            onClick={() => (isAdmin ? openStudioEditor('overview') : openAuthModal())}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full liquid-glass-tile text-xs text-[#F5D376] hover:border-[#F5D376]/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Pencil className="w-3 h-3" aria-hidden="true" />
            <span>{isAdmin ? 'Customize in Studio CMS' : 'Owner? Customize Live'}</span>
          </button>
        </div>

        {/* ================================================================
            MOBILE APP SHELL (< 768px): Compact Full-Bleed Rounded Glass Hero
            + Dedicated 2x2 Thumb-Reach Quick Action Grid
            ================================================================ */}
        <div className="md:hidden space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[66svh] rounded-[28px] overflow-hidden border border-white/18 shadow-[0_20px_56px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.28)] flex items-end"
          >
            {liveEditMode && (
              <button
                type="button"
                onClick={() => openStudioEditor('overview')}
                className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass-sheet border-[#E5C158]/65 text-[11px] font-semibold text-[#E5C158] cursor-pointer"
              >
                <Pencil className="w-3 h-3" />
                <span>Edit</span>
              </button>
            )}

            <div className="absolute inset-0">
              <SalonImage
                src={overview.heroImage || SALON_IMAGES.heroInterior.src}
                alt={SALON_IMAGES.heroInterior.alt}
                fallbackCategory="interior"
                priority
                showSampleBadge={false}
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/68 to-[#060608]/20"
              />
            </div>

            <div className="relative z-10 w-full p-5 space-y-3.5">
              {/* Compact Live Srinagar Status */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-glass-sheet text-[11px] text-white">
                <span className="font-semibold text-[#F5D376]">
                  {liveStatus.statusText}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="tabular-nums text-stone-200">
                  {overview.heroScheduleLabel}
                </span>
              </div>

              <h1 className="font-editorial text-balance text-[2rem] font-medium leading-[1.08] tracking-tight text-white">
                {overview.heroHeadline}
              </h1>

              <p className="text-[13px] text-stone-200 leading-relaxed">
                {overview.heroSubtitle}
              </p>

              <div className="pt-1 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'menu')}
                  className="btn-sheen flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] text-[#070709] text-xs font-semibold active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Rituals</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      serviceName: 'Private Hijabi-Friendly Suite Reservation',
                      artist: 'Saiqa',
                    })
                  }
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full liquid-glass-sheet text-white text-xs font-medium active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F5D376]" aria-hidden="true" />
                  <span>Private Suite</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Dedicated 2x2 Thumb-Reach Frosted Liquid Glass Quick Action Grid */}
          <div
            aria-label="Thumb-Reach Quick Actions"
            className="grid grid-cols-2 gap-3 w-full max-w-full"
          >
            {mobileQuickTiles.map(({ title, subtitle, Icon, onClick, href }) => {
              const content = (
                <>
                  <div className="w-10 h-10 rounded-full bg-[#F5D376]/18 border border-[#F5D376]/45 flex items-center justify-center text-[#F5D376] shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <div className="text-sm font-semibold text-white leading-snug">
                      {title}
                    </div>
                    <p className="text-[11px] text-stone-200 mt-0.5 truncate">
                      {subtitle}
                    </p>
                  </div>
                </>
              );

              if (href) {
                return (
                  <a
                    key={title}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass liquid-glass-interactive rounded-[24px] p-4 flex flex-col justify-between min-h-[116px] active:scale-[0.98] transition-transform"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <button
                  key={title}
                  type="button"
                  onClick={onClick}
                  className="liquid-glass liquid-glass-interactive text-left rounded-[24px] p-4 flex flex-col justify-between min-h-[116px] active:scale-[0.98] transition-transform cursor-pointer"
                >
                  {content}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            DESKTOP EDITORIAL HERO (>= 768px): Split-Screen Luminous Glass
            Showcase + Architectural Photography
            ================================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:grid md:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left Luminous Liquid-Glass Editorial Narrative */}
          <div className="md:col-span-7 liquid-glass rounded-[28px] p-8 lg:p-11 flex flex-col justify-between gap-7 relative">
            {liveEditMode && (
              <button
                type="button"
                onClick={() => openStudioEditor('overview')}
                className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full liquid-glass-sheet border-[#E5C158]/70 text-xs font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Hero</span>
              </button>
            )}

            <div>
              <div className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full liquid-glass-tile text-xs text-white">
                <span className="font-semibold text-[#F5D376]">
                  {liveStatus.statusText}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="tabular-nums text-stone-200">
                  {overview.heroScheduleLabel}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-stone-200">{overview.heroBranchesLabel}</span>
              </div>

              <h1 className="mt-5 font-editorial text-balance text-[clamp(2.45rem,4.1vw,3.85rem)] font-medium leading-[1.06] tracking-tight text-white">
                {overview.heroHeadline}
              </h1>

              <p className="mt-4 text-sm lg:text-base text-stone-200 leading-relaxed max-w-2xl">
                {overview.heroSubtitle}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'menu')}
                  className="btn-sheen min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-sm font-semibold tracking-wide hover:shadow-[0_0_28px_rgba(229,193,88,0.48)] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full liquid-glass-tile hover:border-[#E5C158]/60 text-[#F8F6F2] text-sm font-medium active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              {/* Desktop Quick Route Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                {[
                  { label: 'Bridal Configurator', onClick: () => onNavigate('services', 'bridal') },
                  { label: 'Find Your Ritual Quiz', onClick: () => onNavigate('services', 'quiz') },
                  { label: '3 Srinagar Branches', onClick: () => onNavigate('branches') },
                  { label: 'Master Artisans', onClick: () => onNavigate('gallery') },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={link.onClick}
                    className="min-h-[38px] inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/12 hover:border-[#E5C158]/55 text-xs text-[#DDD7CE] hover:text-[#E5C158] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Full-Height Rounded Glass Interior Visual */}
          <div className="md:col-span-5 relative min-h-[430px] rounded-[28px] overflow-hidden border border-white/18 shadow-[0_22px_58px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.28)]">
            <SalonImage
              src={overview.heroImage || SALON_IMAGES.heroInterior.src}
              alt={SALON_IMAGES.heroInterior.alt}
              fallbackCategory="interior"
              priority
              showSampleBadge={false}
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#060608]/88 via-transparent to-[#060608]/15"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-[20px] liquid-glass-sheet p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[11px] font-medium text-[#E5C158]">
                  Sanat Nagar Flagship · Sky City
                </span>
                <p className="text-xs text-[#DDD7CE] truncate mt-0.5">
                  Real Srinagar studio interior · Private suites &amp; massage chairs
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/45 text-xs font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] transition-colors whitespace-nowrap cursor-pointer"
              >
                Studio Tour
              </button>
            </div>
          </div>
        </motion.div>

        {/* ================================================================
            SHARED LIQUID-GLASS BENTO HIGHLIGHTS (Responsive Full-Width on Mobile,
            12-Column Editorial Split on Desktop)
            ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">
          {/* Hijabi-Friendly Private Suite Card */}
          <div className="relative lg:col-span-7 liquid-glass liquid-glass-interactive rounded-[28px] p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch">
            {liveEditMode && (
              <button
                type="button"
                onClick={() => openStudioEditor('overview')}
                className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full liquid-glass-sheet border-[#E5C158]/65 text-[11px] font-semibold text-[#E5C158] cursor-pointer"
              >
                <Pencil className="w-3 h-3" />
                <span>Edit</span>
              </button>
            )}

            <div className="relative sm:w-52 md:w-56 h-48 sm:h-auto shrink-0 rounded-[20px] overflow-hidden bg-[#0E0E13]">
              <SalonImage
                src={overview.suiteImage || SALON_IMAGES.skinSpa.src}
                alt={SALON_IMAGES.skinSpa.alt}
                fallbackCategory="skin"
                showSampleBadge={false}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 min-w-0">
              <div>
                <div className="text-xs font-semibold text-[#E5C158] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{overview.suiteBadge}</span>
                </div>
                <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#F8F6F2] leading-snug">
                  {overview.suiteTitle}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#DDD7CE] leading-relaxed">
                  {overview.suiteDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <span className="text-xs text-[#DDD7CE]/80">
                  {overview.suiteHostLine}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      serviceName: 'Private Hijabi-Friendly Suite Reservation',
                      artist: 'Saiqa',
                    })
                  }
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/48 text-xs font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Reserve Private Suite</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Featured Transformation Preview */}
          {featuredTransformation && (
            <div className="relative lg:col-span-5 liquid-glass liquid-glass-interactive rounded-[28px] p-4 sm:p-6 flex flex-col justify-between gap-4">
              <div className="relative h-48 sm:h-52 rounded-[20px] overflow-hidden bg-[#0E0E13]">
                <SalonImage
                  src={featuredTransformation.image}
                  alt={featuredTransformation.title}
                  fallbackCategory={featuredTransformation.fallbackCategory}
                  isSampleLook={featuredTransformation.isSampleLook}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060608]/88 via-[#060608]/20 to-transparent"
                />
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <span className="text-[11px] font-medium text-[#E5C158]">
                    Sample Transformation · {featuredTransformation.artist}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#F8F6F2] leading-tight">
                    {featuredTransformation.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-[#DDD7CE] line-clamp-2">
                  {featuredTransformation.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full liquid-glass-tile text-xs font-semibold text-[#F8F6F2] hover:border-[#E5C158]/60 hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Compare</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 4-Column Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              value: '4.5★',
              hasStar: true,
              label: '450+ public ratings',
              onClick: () => onNavigate('reviews'),
            },
            {
              value: `${cmsData.branches.length} Studios`,
              hasStar: false,
              label: 'Sanat Nagar · Lal Bazar · Sonwar',
              onClick: () => onNavigate('branches'),
            },
            {
              value: `${cmsData.artisans.length} Artisans`,
              hasStar: false,
              label: 'Mehak, Leeza, Palavi & team',
              onClick: () => onNavigate('gallery'),
            },
            {
              value: '10 AM – 9 PM',
              hasStar: false,
              label: `Daily · ${liveStatus.istTimeFormatted}`,
              onClick: () => onOpenBooking(),
            },
          ].map((stat) => (
            <button
              key={stat.value}
              type="button"
              onClick={stat.onClick}
              className="liquid-glass-lite text-left rounded-[24px] p-4 sm:p-5 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                {stat.hasStar && (
                  <Star
                    className="w-4 h-4 text-[#E5C158] fill-[#E5C158]"
                    aria-hidden="true"
                  />
                )}
                <span className="font-editorial text-xl sm:text-2xl font-semibold tabular-nums text-[#F8F6F2]">
                  {stat.value}
                </span>
              </div>
              <p className="mt-1 text-[11px] sm:text-xs text-[#DDD7CE]/80 tabular-nums truncate">
                {stat.label}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
