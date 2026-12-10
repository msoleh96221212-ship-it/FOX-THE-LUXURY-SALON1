import { useMemo, useState } from 'react';
import { Check, Minus, Plus, ArrowUpRight, Calendar } from 'lucide-react';
import { BRIDAL_RITUAL_OPTIONS, buildWhatsAppUrl } from '../data/salonData';

interface BridalPackageBuilderProps {
  onScheduleConsultation: (summary: string) => void;
}

export function BridalPackageBuilder({
  onScheduleConsultation,
}: BridalPackageBuilderProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'airbrush-makeup',
    'bridal-hair-drape',
    'pre-bridal-skin',
  ]);
  const [familyGuests, setFamilyGuests] = useState<number>(2);
  const [privateHijabiSuite, setPrivateHijabiSuite] = useState<boolean>(true);
  const [weddingMonth, setWeddingMonth] = useState<string>('');

  const toggleRitual = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (id === 'airbrush-makeup') {
        return [...prev.filter((item) => item !== 'hd-makeup'), id];
      }
      if (id === 'hd-makeup') {
        return [...prev.filter((item) => item !== 'airbrush-makeup'), id];
      }
      return [...prev, id];
    });
  };

  const chosenRituals = useMemo(
    () => BRIDAL_RITUAL_OPTIONS.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const suiteTitle = useMemo(() => {
    const count = chosenRituals.length + (familyGuests > 0 ? 1 : 0);
    if (count >= 5) return 'Grand Couture Kashmiri Bridal Suite';
    if (count >= 3) return 'Royal Nikah & Walima Bridal Edit';
    if (count >= 1) return 'Bespoke Bridal Atelier Selection';
    return 'Custom Bridal Itinerary';
  }, [chosenRituals.length, familyGuests]);

  const bridalSummaryText = useMemo(() => {
    const items =
      chosenRituals.length > 0
        ? chosenRituals.map((a) => `• ${a.name} (Lead: ${a.specialist})`).join('\n')
        : '• Bridal Consultation & Custom Ritual Selection';
    const familyLine =
      familyGuests > 0
        ? `\n• Party Makeup for Family & Bridesmaids (${familyGuests} guest${familyGuests > 1 ? 's' : ''})`
        : '';
    const suiteLine = privateHijabiSuite
      ? '\n• Private Hijabi-Friendly Bridal Suite Requested'
      : '';
    const dateLine = weddingMonth.trim()
      ? `\n• Tentative Wedding Date / Month: ${weddingMonth.trim()}`
      : '';

    return `Hello FOX — The Luxury Salon! I have configured my "${suiteTitle}" checklist and would love a personalized bridal consultation quote:\n\n${items}${familyLine}${suiteLine}${dateLine}\n\nPlease share availability with Leeza, Palavi & Saiqa for a bridal consultation.`;
  }, [chosenRituals, familyGuests, privateHijabiSuite, weddingMonth, suiteTitle]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Checklist Column */}
      <div className="lg:col-span-7 space-y-2.5">
        {BRIDAL_RITUAL_OPTIONS.map((ritual) => {
          const checked = selectedIds.includes(ritual.id);
          return (
            <button
              key={ritual.id}
              type="button"
              onClick={() => toggleRitual(ritual.id)}
              aria-pressed={checked}
              className={`w-full text-left p-4 rounded-[22px] border transition-all duration-200 flex items-start justify-between gap-3 cursor-pointer ${
                checked
                  ? 'bg-[#E5C158]/[0.12] border-[#E5C158]/60 shadow-[0_10px_28px_rgba(212,175,55,0.12)]'
                  : 'liquid-glass-lite'
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span
                  className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center border shrink-0 transition-all ${
                    checked
                      ? 'bg-[#E5C158] border-[#E5C158] text-[#060608]'
                      : 'border-white/25 bg-white/[0.05] text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#F8F6F2]">
                    {ritual.name}
                  </div>
                  <p className="mt-0.5 text-xs text-[#DDD7CE]">{ritual.subtitle}</p>
                </div>
              </div>
              <span className="text-[11px] font-medium text-[#E5C158] whitespace-nowrap shrink-0">
                {ritual.specialist}
              </span>
            </button>
          );
        })}

        {/* Family Stepper & Private Hijabi Suite Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="liquid-glass-lite rounded-[22px] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-[#F8F6F2]">
                Family Party Makeup
              </div>
              <p className="text-[11px] text-[#DDD7CE]/80">Custom group quote</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setFamilyGuests((n) => Math.max(0, n - 1))}
                aria-label="Decrease family makeup guests"
                className="w-10 h-10 rounded-full flex items-center justify-center liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-semibold tabular-nums text-[#E5C158]">
                {familyGuests}
              </span>
              <button
                type="button"
                onClick={() => setFamilyGuests((n) => Math.min(10, n + 1))}
                aria-label="Increase family makeup guests"
                className="w-10 h-10 rounded-full flex items-center justify-center liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPrivateHijabiSuite((v) => !v)}
            aria-pressed={privateHijabiSuite}
            className={`text-left p-4 rounded-[22px] border transition-all flex items-center justify-between gap-3 cursor-pointer ${
              privateHijabiSuite
                ? 'bg-[#E5C158]/[0.12] border-[#E5C158]/60'
                : 'liquid-glass-lite'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-[#F8F6F2]">
                Hijabi Bridal Suite
              </div>
              <p className="text-[11px] text-[#DDD7CE]/80">Female-only enclosed room</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/45 text-[11px] font-semibold text-[#E5C158] whitespace-nowrap shrink-0">
              {privateHijabiSuite ? 'Included' : 'Add'}
            </span>
          </button>
        </div>
      </div>

      {/* Right Summary Panel */}
      <div className="lg:col-span-5 lg:sticky lg:top-24">
        <div className="liquid-glass rounded-[28px] p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-[#E5C158]">Consultation Quote</span>
            <span className="text-[#DDD7CE]/80 tabular-nums">
              {chosenRituals.length} selected
            </span>
          </div>

          <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#F8F6F2]">
            {suiteTitle}
          </h3>

          <div className="mt-4 space-y-2 border-t border-b border-white/10 py-4 text-xs sm:text-sm">
            {chosenRituals.length === 0 && familyGuests === 0 ? (
              <p className="text-[#DDD7CE]">
                Tap bridal rituals to compose your custom checklist.
              </p>
            ) : (
              <>
                {chosenRituals.map((ritual) => (
                  <div
                    key={ritual.id}
                    className="flex items-center justify-between gap-3 text-[#F8F6F2]"
                  >
                    <span className="truncate">{ritual.name}</span>
                    <span className="text-[11px] text-[#E5C158] shrink-0">
                      {ritual.specialist}
                    </span>
                  </div>
                ))}
                {familyGuests > 0 && (
                  <div className="flex items-center justify-between gap-3 text-[#F8F6F2]">
                    <span>Family / Bridesmaid Glam</span>
                    <span className="text-[11px] text-[#E5C158] tabular-nums shrink-0">
                      {familyGuests} guest{familyGuests > 1 ? 's' : ''}
                    </span>
                  </div>
                )}
                {privateHijabiSuite && (
                  <div className="flex items-center justify-between gap-3 text-[#E5C158]">
                    <span>Private Hijabi-Friendly Suite</span>
                    <span className="text-[11px] shrink-0">Priority</span>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="mt-4">
            <label
              htmlFor="wedding-month"
              className="block text-xs text-[#DDD7CE] mb-1.5"
            >
              Tentative Wedding Date or Month (Optional)
            </label>
            <input
              id="wedding-month"
              type="text"
              value={weddingMonth}
              onChange={(e) => setWeddingMonth(e.target.value)}
              placeholder="e.g., October 2026 · Nikah & Walima"
              className="w-full min-h-[44px] rounded-[20px] liquid-glass-tile px-4 py-2.5 text-xs sm:text-sm text-[#F8F6F2] placeholder:text-[#DDD7CE]/55 focus:outline-none focus:border-[#E5C158]/65"
            />
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl(bridalSummaryText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-xs sm:text-sm font-semibold tracking-wide hover:shadow-[0_0_24px_rgba(229,193,88,0.45)] transition-all whitespace-nowrap"
            >
              <span>Send Checklist on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onScheduleConsultation(suiteTitle)}
              className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full liquid-glass-tile text-[#F8F6F2] text-xs sm:text-sm font-medium hover:border-[#E5C158]/55 hover:text-[#E5C158] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
              <span>Book Bridal Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
