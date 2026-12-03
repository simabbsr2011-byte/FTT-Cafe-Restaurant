import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Interiors',
  'Rooftop',
  'Food',
  'Mocktails',
  'VIP Lounge',
  'Live Kitchen',
];

export function GallerySection() {
  const { ref, isVisible } = useScrollReveal();
  const [selectedFilter, setSelectedFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-[#FAF5EE] py-20 text-[#1D140E] lg:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C96F0E]">
            Visual Journey
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Moments at FTT
          </h2>
          <p className="mt-3 text-base text-[#5E4C3E] sm:text-lg">
            Explore the ambience, flavors, and experiences.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedFilter === category}
              onClick={() => {
                setSelectedFilter(category);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 sm:text-sm ${
                selectedFilter === category
                  ? 'bg-[#1D140E] text-[#FBF7F2] shadow-md'
                  : 'border border-[#DECDB8] bg-white text-[#4E3D30] hover:border-[#E88B1E] hover:text-[#C96F0E]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Columns */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const heightClass =
              item.aspect === 'tall'
                ? 'aspect-[3/4]'
                : item.aspect === 'wide'
                  ? 'aspect-[16/10]'
                  : 'aspect-square';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-[#160F0A] text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B1E]"
              >
                <div className={`relative w-full overflow-hidden ${heightClass}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0805]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400">
                        {item.category}
                      </span>
                      <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#FBF7F2]">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-[#FBF7F2] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#E88B1E] group-hover:text-[#120B07]">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-amber-400 hover:text-amber-400"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
              );
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-amber-400 hover:text-amber-400 sm:left-4 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#120C08] shadow-luxury"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="max-h-[72vh] w-full object-contain"
            />
            <div className="flex items-center justify-between px-4 py-3.5 text-[#FBF7F2] sm:px-6 sm:py-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                  {activeItem.category}
                </span>
                <h3 className="font-serif text-lg font-semibold sm:text-xl">{activeItem.title}</h3>
              </div>
              <span className="text-xs text-[#C7B7A6]">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-amber-400 hover:text-amber-400 sm:right-4 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
