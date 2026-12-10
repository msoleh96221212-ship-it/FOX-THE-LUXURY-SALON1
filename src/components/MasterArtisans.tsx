import { ArrowUpRight, Pencil } from 'lucide-react';
import { Artisan } from '../data/salonData';
import { SalonImage } from './SalonImage';
import { useSalonCms } from '../context/SalonCmsContext';

interface MasterArtisansProps {
  onBookArtisan: (artisan: Artisan) => void;
}

export function MasterArtisans({ onBookArtisan }: MasterArtisansProps) {
  const { cmsData, liveEditMode, openStudioEditor } = useSalonCms();
  const artisans = cmsData.artisans;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
      {artisans.map((artisan) => (
        <article
          key={artisan.id}
          className="relative liquid-glass-lite group rounded-[28px] overflow-hidden flex flex-col justify-between hover:-translate-y-1"
        >
          <div>
            <div className="p-2.5 pb-0">
              <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#0E0E13]">
                <SalonImage
                  src={artisan.image}
                  alt={artisan.imageAlt}
                  fallbackCategory={artisan.fallbackCategory}
                  isSampleLook={artisan.isSampleLook}
                  fallbackTitle={artisan.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-[#060608]/18 to-transparent"
                />
                {liveEditMode && (
                  <button
                    type="button"
                    onClick={() => openStudioEditor('gallery', artisan.id)}
                    className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full liquid-glass-sheet border-[#E5C158]/70 text-[10px] font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                )}
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <span className="font-editorial text-2xl font-medium text-[#F8F6F2] tracking-wide">
                    {artisan.name}
                  </span>
                  <span className="px-2.5 py-1 rounded-full liquid-glass-sheet border-white/20 font-editorial text-xs tracking-[0.16em] text-[#E5C158]">
                    {artisan.monogram}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-5 pb-4">
              <p className="text-xs tracking-[0.04em] text-[#E5C158] font-semibold">
                {artisan.role}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#DDD7CE] leading-relaxed">
                {artisan.specialty}
              </p>
            </div>
          </div>

          <div className="px-5 pb-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
            <span className="text-[11px] text-[#DDD7CE]/75 truncate">
              Sample Profile · {artisan.experienceNote}
            </span>
            <button
              type="button"
              onClick={() => onBookArtisan(artisan)}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-xs font-semibold hover:shadow-[0_0_20px_rgba(229,193,88,0.42)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book {artisan.name.split(' ')[0]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
