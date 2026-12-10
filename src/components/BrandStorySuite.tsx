import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { SALON_IMAGES } from '../data/salonData';
import { SalonImage } from './SalonImage';
import { Reveal } from './Reveal';

interface BrandStorySuiteProps {
  onOpenBooking: (preset?: { serviceName?: string; artist?: string }) => void;
}

export function BrandStorySuite({ onOpenBooking }: BrandStorySuiteProps) {
  return (
    <section id="story" className="relative py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Frosted Glass Brand Narrative Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <Reveal className="lg:col-span-5 flex">
            <div className="liquid-glass rounded-[30px] p-7 sm:p-10 flex flex-col justify-between w-full">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-[#D4AF37]/30 text-xs tracking-[0.14em] text-[#E8CF7A] mb-5">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  The House of FOX · Srinagar
                </span>
                <h2 className="font-editorial text-balance text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.1] text-[#FAF8F5]">
                  Global Atelier Standards, Crafted for Kashmir
                </h2>
                <p className="mt-5 text-[15px] sm:text-base text-[#FAF8F5]/78 leading-relaxed">
                  Born at Sky City in Sanat Nagar and expanded to Lal Bazar and Sonwar Bagh, FOX — The Luxury Salon brings the architectural serenity of Milan and London ateliers to the heart of Srinagar.
                </p>
                <p className="mt-4 text-[15px] sm:text-base text-[#9E968C] leading-relaxed">
                  Every detail is deliberate—from hospital-grade sterilization and authentic Spanish Skeyndor clinical rituals to infrared hair therapy and unhurried one-on-one consultations led by our senior directors.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.10] grid grid-cols-3 gap-3">
                {[
                  { title: 'Skeyndor', sub: 'Clinical Bar' },
                  { title: '100%', sub: 'Sanitized Tools' },
                  { title: 'Unisex', sub: 'Private Wings' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3 text-center"
                  >
                    <div className="font-editorial text-xl sm:text-2xl font-semibold text-[#E8CF7A] tabular-nums">
                      {item.title}
                    </div>
                    <p className="text-[11px] text-[#9E968C] mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            <div className="sm:col-span-7 rounded-[30px] overflow-hidden border border-white/[0.14] bg-[#111115] shadow-[0_16px_45px_rgba(0,0,0,0.5)] group">
              <SalonImage
                src={SALON_IMAGES.skinSpa.src}
                alt={SALON_IMAGES.skinSpa.alt}
                className="w-full h-72 sm:h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="sm:col-span-5 flex flex-col gap-5">
              <div className="flex-1 rounded-[28px] overflow-hidden border border-white/[0.14] bg-[#111115] shadow-[0_16px_45px_rgba(0,0,0,0.45)] group">
                <SalonImage
                  src={SALON_IMAGES.mensGrooming.src}
                  alt={SALON_IMAGES.mensGrooming.alt}
                  className="w-full h-52 sm:h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex-1 rounded-[28px] overflow-hidden border border-white/[0.14] bg-[#111115] shadow-[0_16px_45px_rgba(0,0,0,0.45)] group">
                <SalonImage
                  src={SALON_IMAGES.nailStudio.src}
                  alt={SALON_IMAGES.nailStudio.alt}
                  className="w-full h-52 sm:h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Dedicated Hijabi-Friendly & Private Suite Liquid Glass Highlight Banner */}
        <Reveal delay={0.14} className="mt-8">
          <div className="liquid-glass liquid-glass-interactive rounded-[32px] p-7 sm:p-10 lg:p-12 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D4AF37]/12 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/35 text-xs tracking-[0.14em] text-[#E8CF7A] mb-4">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Private Sanctuary &amp; Discreet Comfort
                </span>
                <h3 className="font-editorial text-balance text-2xl sm:text-3xl lg:text-4xl font-medium text-[#FAF8F5] leading-snug">
                  Hijabi-Friendly Private Suites &amp; Robotic Spa Lounge
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] text-[#FAF8F5]/78 leading-relaxed max-w-2xl">
                  Designed with deep respect for personal privacy. Enjoy fully enclosed, female-staffed hijabi styling and bridal rooms, whisper-quiet climate-controlled lounges, and zero-gravity robotic massage chairs beneath our signature botanical canopy.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5 lg:items-end">
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {[
                    'Enclosed Hijabi Stations',
                    'Female Master Artists',
                    'Robotic Massage Chairs',
                    'AC Relaxation Lounge',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs text-[#FAF8F5]/90"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      serviceName: 'Private Hijabi-Friendly Suite Reservation',
                      artist: 'Saiqa',
                    })
                  }
                  className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C55B] to-[#C8A22B] text-[#08080A] text-xs sm:text-sm font-semibold tracking-wide hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Reserve Private Suite</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
