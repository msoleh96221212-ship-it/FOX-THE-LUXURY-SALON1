import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  CURATED_SAMPLE_IMAGES,
  ImageFallbackCategory,
} from '../data/salonData';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  fallbackTitle?: string;
  fallbackCategory?: ImageFallbackCategory;
  isSampleLook?: boolean;
  showSampleBadge?: boolean;
}

/**
 * Self-Healing Luxury Image Component:
 * 1. Prioritizes the primary src (the 6 real uploaded photos in /assets/aistudio/ or curated look).
 * 2. Automatically self-heals on error to a curated local high-resolution editorial image for its category.
 * 3. Falls back to an obsidian-champagne luxury gradient emblem if all imagery is unavailable.
 * 4. Displays a tiny frosted preview badge ("Sample Look • Your Salon Photos Here") on sample editorial images.
 */
export function SalonImage({
  src,
  alt,
  className = '',
  style,
  priority = false,
  fallbackTitle = 'FOX — The Luxury Salon',
  fallbackCategory = 'interior',
  isSampleLook = false,
  showSampleBadge = true,
}: SalonImageProps) {
  const [stage, setStage] = useState<'primary' | 'curated' | 'gradient'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [src, fallbackCategory]);

  const curatedFallback = CURATED_SAMPLE_IMAGES[fallbackCategory];
  const activeSrc = stage === 'primary' ? src : curatedFallback;
  const isDisplayingSample =
    (stage === 'primary' && isSampleLook) ||
    (stage === 'curated' && fallbackCategory !== 'interior');

  const handleImageError = () => {
    if (stage === 'primary' && curatedFallback && curatedFallback !== src) {
      setStage('curated');
    } else {
      setStage('gradient');
    }
  };

  if (stage === 'gradient') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191612] via-[#0B0B0E] to-[#231B11] text-center p-6 rounded-3xl border border-white/12 ${className}`}
        style={style}
      >
        <Sparkles className="w-6 h-6 text-[#D4AF37]/80 mb-2" aria-hidden="true" />
        <span className="font-editorial text-lg tracking-wide text-[#FAF8F5]">
          {fallbackTitle}
        </span>
        <span className="text-xs text-[#9E968C] mt-1">Srinagar, Kashmir</span>
      </div>
    );
  }

  return (
    <>
      <img
        src={activeSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={handleImageError}
        className={className}
        style={style}
      />
      {showSampleBadge && isDisplayingSample && (
        <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center px-2.5 py-1 rounded-full liquid-glass-sheet text-[10px] font-medium tracking-wide text-[#F8F6F2]">
          Sample Look · Editable in CMS
        </span>
      )}
    </>
  );
}
