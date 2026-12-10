import { useState } from 'react';
import { ArrowUpRight, Check, Pencil } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../data/salonData';
import { useSalonCms } from '../context/SalonCmsContext';

export function VipMembershipCard() {
  const { cmsData, liveEditMode, openStudioEditor } = useSalonCms();
  const { vipPass } = cmsData;
  const giftExperiences =
    vipPass.giftExperiences.length > 0
      ? vipPass.giftExperiences
      : ['Bridal Couture Sanctuary'];

  const [cardMode, setCardMode] = useState<'prive' | 'gift'>('prive');
  const [recipientName, setRecipientName] = useState('Amina Mir');
  const [selectedExperience, setSelectedExperience] = useState<string>(
    giftExperiences[0]
  );
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const activeExperience = giftExperiences.includes(selectedExperience)
    ? selectedExperience
    : giftExperiences[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 14;
    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const whatsAppText =
    cardMode === 'prive'
      ? 'Hello FOX — The Luxury Salon! I would like to inquire about the FOX Privé Priority Lounge Pass and salon privileges across Sanat Nagar, Lal Bazar, and Sonwar Bagh.'
      : `Hello FOX — The Luxury Salon! I would like to request a Digital Luxury Gift Invitation for "${activeExperience}" in honor of ${recipientName.trim() || 'a loved one'}. Could you share bespoke voucher options?`;

  return (
    <div className="relative liquid-glass rounded-[28px] p-5 sm:p-8 lg:p-10">
      {liveEditMode && (
        <button
          type="button"
          onClick={() => openStudioEditor('reviews')}
          className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/60 text-xs font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>Edit VIP Pass</span>
        </button>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Privileges & Mode Switch */}
        <div className="lg:col-span-6 w-full max-w-full">
          <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1.5 rounded-[22px] sm:rounded-full liquid-glass-tile w-full sm:w-auto">
            {[
              { id: 'prive' as const, label: 'Priority Lounge Pass', shortLabel: 'Lounge Pass' },
              { id: 'gift' as const, label: 'Bridal Gift Invitation', shortLabel: 'Gift Pass' },
            ].map((tab) => {
              const active = cardMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCardMode(tab.id)}
                  className={`relative min-h-[40px] px-3 sm:px-4 py-2 rounded-[16px] sm:rounded-full text-xs sm:text-sm font-medium transition-colors text-center cursor-pointer ${
                    active
                      ? 'text-[#070709] font-semibold'
                      : 'text-white/90 hover:text-[#F5D376]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="priveModePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[16px] sm:rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B]"
                    />
                  )}
                  <span className="relative z-10 sm:hidden truncate block">{tab.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {cardMode === 'prive' ? (
            <ul className="mt-6 space-y-3 text-xs sm:text-sm text-[#DDD7CE]">
              {vipPass.privePerks.map((perk) => (
                <li key={perk} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/48 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#E5C158]" aria-hidden="true" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="gift-recipient"
                  className="block text-xs font-medium text-[#DDD7CE] mb-1.5"
                >
                  Recipient Name (Previewed live on pass)
                </label>
                <input
                  id="gift-recipient"
                  type="text"
                  maxLength={32}
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Enter recipient name"
                  className="w-full max-w-sm min-h-[44px] rounded-[20px] liquid-glass-tile px-4 py-2.5 text-sm text-[#F8F6F2] focus:outline-none focus:border-[#E5C158]/65"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-[#DDD7CE] mb-2">
                  Curated Experience Tier (Ask for Price on WhatsApp)
                </p>
                <div className="flex flex-wrap gap-2">
                  {giftExperiences.map((exp) => (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => setSelectedExperience(exp)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        activeExperience === exp
                          ? 'bg-[#E5C158] text-[#060608] border-[#E5C158] font-semibold'
                          : 'liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158]/60'
                      }`}
                    >
                      {exp}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mt-6">
            <a
              href={buildWhatsAppUrl(whatsAppText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-xs sm:text-sm font-semibold hover:shadow-[0_0_24px_rgba(229,193,88,0.45)] transition-all whitespace-nowrap"
            >
              <span>
                {cardMode === 'prive'
                  ? 'Inquire for Priority Lounge Access'
                  : 'Request Gift Invitation on WhatsApp'}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right 3D-Tilt Liquid Metallic Pass */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="w-full max-w-[440px] [perspective:1100px] cursor-pointer"
          >
            <div
              className="relative aspect-[1.586/1] w-full rounded-[28px] p-5 sm:p-7 flex flex-col justify-between overflow-hidden border border-[#E5C158]/55 shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.32)] transition-transform duration-150 ease-out"
              style={{
                background:
                  'linear-gradient(135deg, rgba(32,28,22,0.92) 0%, rgba(10,10,14,0.96) 54%, rgba(42,32,18,0.92) 100%)',
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(229,193,88,0.30) 0%, rgba(232,180,184,0.10) 38%, transparent 72%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#E5C158]/25"
              />

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <div className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[0.26em] text-[#E5C158]">
                    FOX
                  </div>
                  <div className="text-[10px] tracking-[0.18em] text-[#DDD7CE]/75 mt-0.5">
                    THE LUXURY SALON · SRINAGAR
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E5C158]/16 border border-[#E5C158]/40 text-[10px] tracking-[0.12em] text-[#E5C158]">
                  {cardMode === 'prive' ? 'PRIVÉ LOUNGE' : 'GIFT INVITATION'}
                </span>
              </div>

              <div className="relative z-10 my-auto">
                {cardMode === 'prive' ? (
                  <div>
                    <div className="text-[10px] tracking-[0.16em] text-[#DDD7CE]/75">
                      ALL-BRANCH PRIORITY ACCESS
                    </div>
                    <div className="font-editorial text-lg sm:text-2xl text-[#F8F6F2] mt-1 tracking-wide">
                      Sanat Nagar · Lal Bazar · Sonwar Bagh
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="text-[10px] tracking-[0.16em] text-[#DDD7CE]/75">
                      RESERVED EXCLUSIVELY FOR
                    </div>
                    <div className="font-editorial text-2xl sm:text-3xl text-[#F8F6F2] mt-0.5 truncate">
                      {recipientName.trim() || 'Valued Guest'}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative z-10 flex items-end justify-between border-t border-[#E5C158]/25 pt-3">
                <div>
                  <div className="text-[10px] tracking-[0.14em] text-[#DDD7CE]/75">
                    {cardMode === 'prive' ? 'ACCESS TIER' : 'CURATED EXPERIENCE'}
                  </div>
                  <div className="font-editorial text-base sm:text-xl font-medium text-[#E5C158] truncate max-w-[210px]">
                    {cardMode === 'prive'
                      ? vipPass.accessTierLabel
                      : activeExperience}
                  </div>
                </div>
                <div className="text-right text-[11px] text-[#F8F6F2]/85 tabular-nums">
                  {vipPass.passPhone}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#DDD7CE]/80 text-center">
            Drag or hover over the pass to preview liquid metallic depth
          </p>
        </div>
      </div>
    </div>
  );
}
