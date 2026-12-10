import { useRef, useState } from 'react';
import { MoveHorizontal, Play, Film, Link2 } from 'lucide-react';
import { motion } from 'motion/react';
import { normalizeYouTubeUrl } from '../data/salonData';
import { SalonImage } from './SalonImage';
import { useSalonCms } from '../context/SalonCmsContext';

interface TransformationsAndTourProps {
  mode: 'slider' | 'video';
  onOpenBooking: (preset?: { serviceName?: string; artist?: string }) => void;
}

export function TransformationsAndTour({
  mode,
  onOpenBooking,
}: TransformationsAndTourProps) {
  const { cmsData } = useSalonCms();
  const transformations = cmsData.transformations;
  const videoReels = cmsData.videoReels;

  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [showCustomUrlInput, setShowCustomUrlInput] = useState(false);

  const safeCaseIdx = Math.min(activeCaseIdx, Math.max(0, transformations.length - 1));
  const safeReelIdx = Math.min(activeReelIdx, Math.max(0, videoReels.length - 1));
  const activeCase = transformations[safeCaseIdx];
  const activeReel = videoReels[safeReelIdx];

  const updateSliderFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(6, Math.min(94, rawPct));
    setSliderPos(Math.round(clamped));
  };

  const normalizedCustom = customVideoUrl.trim()
    ? normalizeYouTubeUrl(customVideoUrl)
    : '';
  const resolvedVideoSrc =
    normalizedCustom ||
    (activeReel ? normalizeYouTubeUrl(activeReel.embedUrl) || activeReel.embedUrl : '');
  const isMp4 = /\.mp4(\?.*)?$/i.test(resolvedVideoSrc);

  if (mode === 'slider') {
    if (!activeCase) return null;
    const beforeSrc = activeCase.beforeImage || activeCase.image;
    const usesDistinctBefore = Boolean(activeCase.beforeImage);
    return (
      <div className="space-y-5">
        {/* Non-Overflowing Artist Case Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 w-full max-w-full">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-[22px] sm:rounded-full liquid-glass-tile w-full sm:w-auto">
            {transformations.map((item, idx) => {
              const active = idx === safeCaseIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveCaseIdx(idx);
                    setSliderPos(52);
                  }}
                  className={`relative min-h-[40px] flex-1 sm:flex-none px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'text-[#070709] font-semibold'
                      : 'text-white/90 hover:text-[#F5D376]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="transformCasePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B]"
                    />
                  )}
                  <span className="relative z-10">{item.artist}</span>
                </button>
              );
            })}
          </div>
          <span className="text-xs text-stone-200">
            Drag handle left or right to compare
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSliderFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDragging) return;
                updateSliderFromClientX(e.clientX);
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerCancel={() => setIsDragging(false)}
              className="relative aspect-[4/3] w-full rounded-[28px] overflow-hidden border border-white/18 shadow-[0_20px_50px_rgba(0,0,0,0.6)] select-none touch-none cursor-ew-resize bg-[#0E0E13]"
            >
              <SalonImage
                src={activeCase.image}
                alt={`${activeCase.title} — After`}
                fallbackCategory={activeCase.fallbackCategory}
                isSampleLook={activeCase.isSampleLook}
                showSampleBadge={false}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: activeCase.afterFilter }}
              />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <SalonImage
                  src={beforeSrc}
                  alt={`${activeCase.title} — Before`}
                  fallbackCategory={activeCase.fallbackCategory}
                  isSampleLook={activeCase.isSampleLook}
                  showSampleBadge={false}
                  className="w-full h-full object-cover"
                  style={usesDistinctBefore ? undefined : { filter: activeCase.beforeFilter }}
                />
              </div>

              {activeCase.isSampleLook && (
                <span className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center px-2.5 py-1 rounded-full liquid-glass-sheet text-[10px] text-[#F8F6F2]">
                  Sample Look · Your Salon Photos Here
                </span>
              )}

              <div className="pointer-events-none absolute top-3.5 left-3.5 rounded-full liquid-glass-sheet px-3 py-1 text-[10px] sm:text-[11px] text-[#F8F6F2]">
                {activeCase.beforeLabel}
              </div>
              <div className="pointer-events-none absolute top-3.5 right-3.5 rounded-full liquid-glass-sheet px-3 py-1 text-[10px] sm:text-[11px] text-[#E5C158] border-[#E5C158]/45">
                {activeCase.afterLabel}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#E5C158] shadow-[0_0_16px_rgba(229,193,88,0.85)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full liquid-glass-sheet border-[#E5C158] flex items-center justify-center text-[#E5C158]">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="mt-3.5 flex items-center gap-3 px-1">
              <label
                htmlFor="comparison-range"
                className="text-xs text-[#DDD7CE] whitespace-nowrap"
              >
                Compare
              </label>
              <input
                id="comparison-range"
                type="range"
                min={6}
                max={94}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full accent-[#E5C158] cursor-pointer"
              />
              <span className="text-xs text-[#E5C158] tabular-nums w-10 text-right">
                {sliderPos}%
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="liquid-glass rounded-[28px] p-5 sm:p-7 flex flex-col justify-between w-full">
              <div>
                <p className="text-xs font-semibold text-[#E5C158]">
                  Sample Transformation Dossier
                </p>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#F8F6F2] leading-snug">
                  {activeCase.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#DDD7CE] leading-relaxed">
                  {activeCase.summary}
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs sm:text-sm">
                  <div className="flex justify-between gap-4 rounded-[20px] liquid-glass-tile px-4 py-2.5">
                    <dt className="text-[#DDD7CE]/80">Protocol</dt>
                    <dd className="text-[#F8F6F2] text-right">{activeCase.ritual}</dd>
                  </div>
                  <div className="flex justify-between gap-4 rounded-[20px] liquid-glass-tile px-4 py-2.5">
                    <dt className="text-[#DDD7CE]/80">Lead Artist</dt>
                    <dd className="text-[#E5C158] font-medium text-right">
                      {activeCase.artist}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 rounded-[20px] liquid-glass-tile px-4 py-2.5">
                    <dt className="text-[#DDD7CE]/80">Studio Time</dt>
                    <dd className="text-[#F8F6F2] tabular-nums text-right">
                      {activeCase.duration}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    serviceName: activeCase.ritual,
                    artist: activeCase.artist,
                  })
                }
                className="btn-sheen mt-6 min-h-[48px] w-full py-3 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-sm font-semibold hover:shadow-[0_0_24px_rgba(229,193,88,0.45)] transition-all cursor-pointer"
              >
                Book This Transformation
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Video Tour & Reels Mode
  if (!activeReel) return null;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#DDD7CE]">
          Inside Sky City Flagship · Sanat Nagar Promo Reel &amp; Studio Highlights
        </span>
        <button
          type="button"
          onClick={() => setShowCustomUrlInput((v) => !v)}
          className="min-h-[40px] inline-flex items-center gap-2 text-xs text-[#F8F6F2] hover:text-[#E5C158] rounded-full liquid-glass-tile hover:border-[#E5C158]/55 px-4 py-2 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Link2 className="w-3.5 h-3.5 text-[#E5C158]" aria-hidden="true" />
          <span>
            {showCustomUrlInput ? 'Hide Video URL' : 'Preview Custom YouTube / MP4'}
          </span>
        </button>
      </div>

      {showCustomUrlInput && (
        <div className="p-3.5 rounded-[24px] liquid-glass flex flex-col sm:flex-row gap-2.5">
          <label htmlFor="custom-reel-url" className="sr-only">
            Custom YouTube or MP4 video URL
          </label>
          <input
            id="custom-reel-url"
            type="url"
            value={customVideoUrl}
            onChange={(e) => setCustomVideoUrl(e.target.value)}
            placeholder="Paste any YouTube watch/share/Shorts link or .mp4 reel URL..."
            className="flex-1 min-h-[44px] rounded-full liquid-glass-tile px-4 py-2 text-xs sm:text-sm text-[#F8F6F2] placeholder:text-[#DDD7CE]/55 focus:outline-none focus:border-[#E5C158]/65"
          />
          {customVideoUrl && (
            <button
              type="button"
              onClick={() => setCustomVideoUrl('')}
              className="min-h-[44px] px-4 py-2 rounded-full text-xs liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158] cursor-pointer whitespace-nowrap"
            >
              Restore Default Reel
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 liquid-glass rounded-[28px] p-3 flex flex-col">
          <div className="relative aspect-video w-full rounded-[20px] overflow-hidden bg-black">
            {isMp4 ? (
              <video
                key={resolvedVideoSrc}
                src={resolvedVideoSrc}
                controls
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <iframe
                key={resolvedVideoSrc}
                src={resolvedVideoSrc}
                title={activeReel.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            )}
          </div>
          <div className="px-2.5 pt-3.5 pb-1.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl text-[#F8F6F2]">
                {normalizedCustom ? 'Custom Studio Showcase' : activeReel.title}
              </h3>
              <p className="text-xs text-[#DDD7CE] mt-0.5">
                {normalizedCustom
                  ? 'Playing custom salon media preview'
                  : activeReel.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full liquid-glass-tile text-xs text-[#E5C158] tabular-nums">
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{activeReel.duration}</span>
            </span>
          </div>
        </div>

        {/* Full-width vertical list on mobile -> sidebar playlist on desktop */}
        <div className="lg:col-span-4 grid grid-cols-1 gap-3">
          {videoReels.map((reel, idx) => {
            const isSelected = !normalizedCustom && idx === safeReelIdx;
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  setCustomVideoUrl('');
                  setActiveReelIdx(idx);
                }}
                className={`w-full group text-left flex items-stretch rounded-[22px] p-2.5 border transition-all overflow-hidden cursor-pointer ${
                  isSelected
                    ? 'bg-[#E5C158]/[0.14] border-[#E5C158]/65 shadow-[0_8px_24px_rgba(212,175,55,0.16)]'
                    : 'liquid-glass-lite'
                }`}
              >
                <div className="relative w-24 h-20 shrink-0 rounded-[16px] overflow-hidden bg-black">
                  <SalonImage
                    src={reel.thumbnail}
                    alt={reel.title}
                    showSampleBadge={false}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#060608]/35">
                    <span className="w-8 h-8 rounded-full flex items-center justify-center liquid-glass-sheet border-[#E5C158]/70 text-[#E5C158]">
                      <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="px-3 py-1 flex flex-col justify-center min-w-0">
                  <span className="text-sm font-medium text-[#F8F6F2] truncate">
                    {reel.title}
                  </span>
                  <span className="text-xs text-[#DDD7CE]/80 mt-0.5 line-clamp-2">
                    {reel.subtitle}
                  </span>
                  <span className="text-[11px] text-[#E5C158] mt-1 tabular-nums">
                    {reel.duration}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
