import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Interiors',
  'Culinary',
  'Table & Craft',
];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="bg-[#FAF7F2] py-24 text-[#191715] lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#191715]/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#555D45]">
              Visual Archive
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#191715]">
              Light, plaster, stone, and fire.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter gallery images"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((cat) => {
              const isSelected = cat === activeFilter;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveFilter(cat);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#191715] text-[#FAF7F2]'
                      : 'border border-[#191715]/15 text-[#635D56] hover:border-[#191715]/40 hover:text-[#191715]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Asymmetric Editorial Gallery Grid (9 items = zero orphan grid holes) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open full view of ${item.title}`}
              className={`group relative flex flex-col text-left focus-visible:outline-none ${
                activeFilter === 'All' ? item.aspectClass : 'aspect-[4/3]'
              }`}
            >
              <div className="relative h-full w-full overflow-hidden bg-[#EBE4D8]">
                <EditorialImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                {/* Desktop Hover Caption Scrim */}
                <div className="pointer-events-none absolute inset-0 hidden flex-col justify-between bg-gradient-to-t from-[#141210]/85 via-[#141210]/15 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex">
                  <div className="flex justify-end">
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-[#FAF7F2]/90 text-[#191715]">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.1em] text-[#F2ECE1]/80">
                      {item.category}
                    </p>
                    <p className="mt-1 font-editorial text-xl text-[#FAF7F2]">
                      {item.title}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Mobile Caption Below Image */}
              <div className="mt-2.5 flex items-baseline justify-between gap-3 md:hidden">
                <p className="font-editorial text-lg text-[#191715]">{item.title}</p>
                <span className="text-[11px] tracking-[0.08em] text-[#635D56] shrink-0">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery view: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/95 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col bg-[#191715] text-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#FAF7F2]/12 px-5 py-4">
              <div className="flex items-center gap-3 text-xs tracking-[0.1em] text-[#F2ECE1]/70">
                <span className="tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.category}</span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center text-[#FAF7F2]/80 transition-colors hover:text-[#FAF7F2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative flex max-h-[68vh] items-center justify-center overflow-hidden bg-[#141210]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#191715]/80 text-[#FAF7F2] transition-colors hover:bg-[#B0673E]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#191715]/80 text-[#FAF7F2] transition-colors hover:bg-[#B0673E]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="border-t border-[#FAF7F2]/12 px-6 py-5">
              <h3 className="font-editorial text-2xl font-normal text-[#FAF7F2]">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F2ECE1]/75">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
