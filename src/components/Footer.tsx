import { ArrowUpRight, Lock } from 'lucide-react';
import {
  AppTab,
  PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '../data/salonData';
import { useSalonCms } from '../context/SalonCmsContext';

interface FooterProps {
  onOpenBooking: () => void;
  onSelectTab: (tab: AppTab) => void;
}

const QUICK_VIEWS: Array<{ id: AppTab; label: string }> = [
  { id: 'overview', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews & VIP' },
  { id: 'branches', label: 'Branches' },
];

export function Footer({ onOpenBooking, onSelectTab }: FooterProps) {
  const { isAdmin, openAuthModal, openStudioEditor } = useSalonCms();

  return (
    <footer className="relative pt-6 pb-2 px-4 sm:px-6 lg:px-8 w-full max-w-full">
      <div className="max-w-7xl mx-auto w-full max-w-full liquid-glass rounded-[28px] p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-5 border-b border-white/15">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-editorial text-2xl font-semibold tracking-[0.26em] text-white">
              FOX
            </span>
            <span className="text-xs text-stone-200">
              Sample Salon Preview · Sanat Nagar · Lal Bazar · Sonwar Bagh
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {QUICK_VIEWS.map((view) => (
              <button
                key={view.id}
                type="button"
                onClick={() => onSelectTab(view.id)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-full liquid-glass-tile text-xs text-white hover:border-[#F5D376]/55 hover:text-[#F5D376] transition-colors whitespace-nowrap cursor-pointer"
              >
                {view.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-sheen min-h-[44px] px-5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] text-[#070709] text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Book Appointment
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hello FOX — The Luxury Salon! I would like to inquire about appointments in Srinagar.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full liquid-glass-tile text-xs text-white hover:border-[#F5D376]/60 hover:text-[#F5D376] transition-colors tabular-nums whitespace-nowrap"
            >
              <span>WhatsApp {PHONE_DISPLAY}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-[11px] text-stone-200">
          <p>© {new Date().getFullYear()} FOX — The Luxury Salon, Srinagar, Kashmir.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span>
              Maps powered by Google ·{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#F5D376]"
              >
                Terms
              </a>
            </span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <button
              type="button"
              onClick={() => (isAdmin ? openStudioEditor() : openAuthModal())}
              className="min-h-[36px] inline-flex items-center gap-1.5 text-[#F5D376] hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>{isAdmin ? 'Partner & Staff Studio' : 'Partner & Staff'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
