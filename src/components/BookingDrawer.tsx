import { useEffect, useMemo, useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  ArrowUpRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BranchInfo,
  SERVICE_CATEGORIES,
  ServiceCategory,
  buildWhatsAppUrl,
} from '../data/salonData';
import { useSalonCms } from '../context/SalonCmsContext';

export interface BookingPreset {
  branchId?: BranchInfo['id'];
  category?: string;
  serviceName?: string;
  artist?: string;
}

interface BookingDrawerProps {
  isOpen: boolean;
  preset: BookingPreset | null;
  onClose: () => void;
}

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:30 PM',
  '4:00 PM',
  '5:30 PM',
  '7:00 PM',
  '8:00 PM',
];

function getDefaultDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingDrawer({ isOpen, preset, onClose }: BookingDrawerProps) {
  const { cmsData } = useSalonCms();
  const branches = cmsData.branches;
  const services = cmsData.services;
  const artisans = cmsData.artisans;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [branchId, setBranchId] = useState<BranchInfo['id']>(
    branches[0]?.id || 'sanat-nagar'
  );
  const [category, setCategory] = useState<ServiceCategory>('Hair Artistry');
  const [serviceName, setServiceName] = useState<string>(
    services[4]?.name || services[0]?.name || 'Bespoke Salon Consultation'
  );
  const [artist, setArtist] = useState<string>('Any Available Master Artisan');
  const [date, setDate] = useState<string>(getDefaultDateString);
  const [timeSlot, setTimeSlot] = useState<string>('12:00 PM');
  const [clientName, setClientName] = useState<string>('');
  const [hijabiSuite, setHijabiSuite] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setCopied(false);
    if (preset?.branchId) {
      setBranchId(preset.branchId);
    }
    if (
      preset?.category &&
      (SERVICE_CATEGORIES as string[]).includes(preset.category)
    ) {
      setCategory(preset.category as ServiceCategory);
    }
    if (preset?.serviceName) {
      setServiceName(preset.serviceName);
    }
    if (preset?.artist) {
      setArtist(preset.artist);
    }
  }, [isOpen, preset]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeBranch = useMemo(
    () => branches.find((b) => b.id === branchId) ?? branches[0],
    [branches, branchId]
  );

  const categoryServices = useMemo(
    () => services.filter((s) => s.category === category),
    [services, category]
  );

  const formattedMessage = useMemo(() => {
    const lines = [
      'Hello FOX — The Luxury Salon, I would like to confirm an appointment & consultation quote:',
      '',
      `• Branch: ${activeBranch.name}`,
      `• Service: ${serviceName}`,
      `• Preferred Artisan: ${artist}`,
      `• Date & Time: ${date} at ${timeSlot} (IST)`,
    ];
    if (clientName.trim()) {
      lines.push(`• Guest Name: ${clientName.trim()}`);
    }
    if (hijabiSuite) {
      lines.push('• Suite Preference: Private Hijabi-Friendly Station');
    }
    if (notes.trim()) {
      lines.push(`• Notes: ${notes.trim()}`);
    }
    lines.push('', 'Please confirm my slot. Thank you!');
    return lines.join('\n');
  }, [
    activeBranch,
    serviceName,
    artist,
    date,
    timeSlot,
    clientName,
    hijabiSuite,
    notes,
  ]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end md:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
        >
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#060608]/78 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Native Bottom-Sheet on Mobile (<768px) -> Side Glass Drawer on Desktop */}
          <motion.div
            initial={{ y: '100%', opacity: 0.85 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.85 }}
            transition={{ type: 'spring', stiffness: 330, damping: 34 }}
            className="relative z-10 w-full md:max-w-lg liquid-glass-sheet text-[#F8F6F2] border-t md:border border-white/20 rounded-t-[32px] md:rounded-[28px] max-h-[90svh] md:max-h-none md:h-full flex flex-col overflow-hidden"
          >
            {/* Mobile Drag-Handle Indicator Pill */}
            <div
              aria-hidden="true"
              className="w-10 h-1.5 rounded-full bg-white/25 mx-auto mt-3 mb-1 md:hidden shrink-0"
            />

            {/* Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-white/12 flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="text-xs font-medium text-[#E5C158]">
                  Step {step} of 4 · Instant WhatsApp Confirmation
                </p>
                <h2
                  id="booking-drawer-title"
                  className="font-editorial text-2xl sm:text-3xl font-medium text-[#F8F6F2] mt-1"
                >
                  Reserve Your Appointment
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="w-11 h-11 rounded-full flex items-center justify-center liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158] hover:text-[#E5C158] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Rounded Progress Bar */}
            <div className="px-5 sm:px-6 pt-3 shrink-0">
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C158]"
                  animate={{ width: `${(step / 4) * 100}%` }}
                  transition={{ duration: 0.28 }}
                />
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
              {step === 1 && (
                <div>
                  <h3 className="font-editorial text-xl text-[#FAF8F5] mb-3.5">
                    01. Choose Your Srinagar Studio
                  </h3>
                  <div className="space-y-2.5">
                    {branches.map((branch) => {
                      const selected = branch.id === branchId;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => setBranchId(branch.id)}
                          className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#D4AF37]/[0.11] border-[#D4AF37]/65'
                              : 'bg-white/[0.04] border-white/[0.11] hover:border-[#D4AF37]/45'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-sm sm:text-base text-[#FAF8F5]">
                              {branch.name}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[11px] text-[#E8CF7A]">
                              {branch.tierLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#9E968C] leading-relaxed">
                            {branch.shortAddress}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setHijabiSuite((v) => !v)}
                    aria-pressed={hijabiSuite}
                    className={`mt-4 w-full text-left p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      hijabiSuite
                        ? 'bg-[#D4AF37]/[0.11] border-[#D4AF37]/65'
                        : 'bg-white/[0.04] border-white/[0.11] hover:border-[#D4AF37]/45'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium text-[#FAF8F5]">
                        Request Private Hijabi-Friendly Station
                      </div>
                      <p className="text-xs text-[#9E968C] mt-0.5">
                        Enclosed private styling &amp; exclusively female service team
                      </p>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                        hijabiSuite
                          ? 'bg-[#D4AF37] border-[#D4AF37] text-[#08080A]'
                          : 'border-white/25 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-editorial text-xl text-[#FAF8F5] mb-3.5">
                    02. Select Service Category &amp; Ritual
                  </h3>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setCategory(cat);
                          const first = services.find((s) => s.category === cat);
                          if (first) setServiceName(first.name);
                        }}
                        className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          category === cat
                            ? 'bg-[#D4AF37] text-[#08080A] border-[#D4AF37]'
                            : 'bg-white/[0.04] border-white/[0.13] text-[#FAF8F5]/80 hover:border-[#D4AF37]/50'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {categoryServices.map((item) => {
                      const selected = serviceName === item.name;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setServiceName(item.name);
                            setArtist(item.specialist);
                          }}
                          className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#D4AF37]/[0.11] border-[#D4AF37]/65'
                              : 'bg-white/[0.04] border-white/[0.11] hover:border-[#D4AF37]/45'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-medium text-[#FAF8F5]">
                              {item.name}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[11px] text-[#E8CF7A] shrink-0">
                              {item.quoteLabel}
                            </span>
                          </div>
                          <div className="mt-1 text-xs text-[#9E968C] tabular-nums">
                            {item.duration} · Lead: {item.specialist}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="font-editorial text-xl text-[#FAF8F5] mb-3.5">
                    03. Choose Your Preferred Master Artisan
                  </h3>
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setArtist('Any Available Master Artisan')}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        artist === 'Any Available Master Artisan'
                          ? 'bg-[#D4AF37]/[0.11] border-[#D4AF37]/65'
                          : 'bg-white/[0.04] border-white/[0.11] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#FAF8F5]">
                        First Available Senior Specialist
                      </div>
                      <p className="text-xs text-[#9E968C] mt-0.5">
                        Curated by Saiqa for your selected ritual and timing
                      </p>
                    </button>

                    {artisans.map((member) => {
                      const selected =
                        artist.toLowerCase().includes(member.name.toLowerCase()) ||
                        artist === member.name;
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => setArtist(member.name)}
                          className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#D4AF37]/[0.11] border-[#D4AF37]/65'
                              : 'bg-white/[0.04] border-white/[0.11] hover:border-[#D4AF37]/45'
                          }`}
                        >
                          <div className="text-sm font-medium text-[#FAF8F5]">
                            {member.name}
                          </div>
                          <p className="text-xs text-[#E8CF7A] mt-0.5">{member.role}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="font-editorial text-xl text-[#FAF8F5]">
                    04. Select Date, Srinagar Time Slot &amp; Confirm
                  </h3>

                  <div>
                    <label htmlFor="booking-date" className="block text-xs text-[#9E968C] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/[0.14] px-4 py-2.5 text-sm text-[#FAF8F5] tabular-nums focus:outline-none focus:border-[#D4AF37]/60"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-[#9E968C] mb-1.5">
                      Time Slot (Open Daily 10:00 AM – 9:00 PM)
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`min-h-[42px] py-2 px-2 rounded-full text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                            timeSlot === slot
                              ? 'bg-[#D4AF37] text-[#08080A] border-[#D4AF37]'
                              : 'bg-white/[0.05] text-[#FAF8F5]/85 border-white/[0.12] hover:border-[#D4AF37]/55'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="client-name" className="block text-xs text-[#9E968C] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full min-h-[44px] rounded-2xl bg-white/[0.06] border border-white/[0.14] px-4 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#9E968C] focus:outline-none focus:border-[#D4AF37]/60"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-xs text-[#9E968C] mb-1.5">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Hair length, bridal consultation notes, or group size..."
                      className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.14] px-4 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#9E968C] focus:outline-none focus:border-[#D4AF37]/60 resize-none"
                    />
                  </div>

                  <div className="rounded-3xl bg-white/[0.05] border border-[#D4AF37]/30 p-4 text-xs space-y-1.5">
                    <div className="text-[#E8CF7A] tracking-[0.14em] mb-1.5 font-medium">
                      RESERVATION SUMMARY
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#9E968C]">Branch</span>
                      <span className="text-[#FAF8F5] text-right">{activeBranch.name}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#9E968C]">Service</span>
                      <span className="text-[#FAF8F5] text-right">{serviceName}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#9E968C]">Artisan</span>
                      <span className="text-[#FAF8F5] text-right">{artist}</span>
                    </div>
                    <div className="flex justify-between gap-2 tabular-nums">
                      <span className="text-[#9E968C]">Schedule</span>
                      <span className="text-[#FAF8F5] text-right">
                        {date} · {timeSlot}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Bottom Footer */}
            <div className="px-5 sm:px-6 py-3.5 pb-safe border-t border-white/[0.10] bg-white/[0.02] flex items-center justify-between gap-3 shrink-0">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                  className="min-h-[48px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.14] text-xs sm:text-sm text-[#FAF8F5] hover:border-[#D4AF37]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-xs text-[#9E968C] tabular-nums">+91 95411 16661</span>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)}
                  className="btn-sheen min-h-[48px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C55B] to-[#C8A22B] text-[#08080A] text-xs sm:text-sm font-semibold hover:shadow-[0_0_22px_rgba(212,175,55,0.4)] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    aria-label="Copy booking summary"
                    className="min-h-[48px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.16] text-xs text-[#FAF8F5] hover:border-[#D4AF37]/60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(formattedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen min-h-[48px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C55B] to-[#C8A22B] text-[#08080A] text-xs sm:text-sm font-semibold hover:shadow-[0_0_24px_rgba(212,175,55,0.45)] transition-all whitespace-nowrap"
                  >
                    <span>Send to WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
