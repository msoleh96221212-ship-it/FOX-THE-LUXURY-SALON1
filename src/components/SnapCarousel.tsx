import { ReactNode, useEffect, useRef, useState } from 'react';

interface SnapCarouselProps {
  itemCount: number;
  ariaLabel: string;
  desktopGridClassName: string;
  children: ReactNode;
}

/**
 * Mobile-first horizontal touch-snap carousel (<768px) with interactive progress dots,
 * seamlessly expanding into a multi-column grid on desktop (md:+).
 */
export function SnapCarousel({
  itemCount,
  ariaLabel,
  desktopGridClassName,
  children,
}: SnapCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0 });
    }
  }, [itemCount]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || itemCount <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.round(ratio * (itemCount - 1));
    setActiveIndex(Math.max(0, Math.min(itemCount - 1, idx)));
  };

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const visibleDots = Math.min(itemCount, 8);

  return (
    <div>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        role="region"
        aria-label={ariaLabel}
        className={`flex w-full max-w-full overflow-x-auto snap-x snap-mandatory gap-4 pb-2 no-scrollbar md:pb-0 md:overflow-visible ${desktopGridClassName}`}
      >
        {children}
      </div>

      {itemCount > 1 && (
        <div
          className="mt-3 flex items-center justify-center gap-1.5 md:hidden"
          aria-hidden="false"
        >
          {Array.from({ length: visibleDots }).map((_, i) => {
            const mappedIndex =
              itemCount <= visibleDots
                ? i
                : Math.round((i / (visibleDots - 1)) * (itemCount - 1));
            const isActive =
              itemCount <= visibleDots
                ? i === activeIndex
                : Math.abs(mappedIndex - activeIndex) <=
                  Math.ceil(itemCount / visibleDots / 2);

            return (
              <button
                key={i}
                type="button"
                onClick={() => scrollToIndex(mappedIndex)}
                aria-label={`Slide ${mappedIndex + 1} of ${itemCount}`}
                className="p-1.5 cursor-pointer flex items-center justify-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-6 bg-[#D4AF37]'
                      : 'w-1.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
