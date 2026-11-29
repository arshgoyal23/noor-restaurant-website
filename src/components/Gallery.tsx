import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Rooftop',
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="scroll-mt-20 bg-[#F8F3EC] py-20 text-[#332E2B] lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#344B3C]/16 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C17A60]">
              Terrace &amp; Table
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.4rem,4.4vw,3.9rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#332E2B]">
              Sunlight, greenery, <span className="italic text-[#344B3C]">and warm lamps.</span>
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
                  className={`min-h-[38px] px-4 py-2 text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#344B3C] text-[#F8F3EC]'
                      : 'border border-[#344B3C]/22 text-[#665E59] hover:border-[#344B3C] hover:text-[#332E2B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lookbook Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open full view of ${item.title}`}
              className={`group flex flex-col text-left ${
                activeFilter === 'All' && item.aspectClass.includes('md:col-span-2')
                  ? 'md:col-span-2'
                  : ''
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#EAE0DA] ${
                  activeFilter === 'All'
                    ? item.aspectClass.replace('md:col-span-2 ', '')
                    : 'aspect-[4/3]'
                }`}
              >
                <EditorialImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center bg-[#F8F3EC]/92 text-[#332E2B] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#344B3C]/16 pt-2.5">
                <span className="font-editorial text-lg text-[#332E2B] transition-colors group-hover:text-[#344B3C]">
                  {item.title}
                </span>
                <span className="shrink-0 text-[10px] tracking-[0.14em] uppercase text-[#C17A60]">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Forest Olive Exhibition Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery view: ${activeItem.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#332E2B]/94 p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-[#F8F3EC]/16 bg-[#344B3C] text-[#F8F3EC]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#F8F3EC]/16 px-5 py-4">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.14em] uppercase text-[#A8B5A0]">
                  <span className="tabular-nums text-[#D5AAA5]">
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
                  className="inline-flex h-10 w-10 items-center justify-center text-[#F8F3EC]/85 transition-colors hover:text-[#F8F3EC]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex max-h-[68vh] items-center justify-center overflow-hidden bg-[#26382C]">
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
                      className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#344B3C]/85 text-[#F8F3EC] transition-colors hover:bg-[#D5AAA5] hover:text-[#332E2B]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#344B3C]/85 text-[#F8F3EC] transition-colors hover:bg-[#D5AAA5] hover:text-[#332E2B]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-[#F8F3EC]/16 px-6 py-5">
                <h3 className="font-editorial text-2xl font-normal text-[#F8F3EC]">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F8F3EC]/75">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
