import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MenuCategory, SIGNATURE_DISHES } from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';

interface SignatureDishesProps {
  onSelectCategory: (category: MenuCategory) => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SignatureDishes({ onSelectCategory }: SignatureDishesProps) {
  const [activeId, setActiveId] = useState<string>(SIGNATURE_DISHES[0].id);
  const shouldReduceMotion = useReducedMotion();
  const showcaseRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-14, 14]
  );

  const activeDish =
    SIGNATURE_DISHES.find((d) => d.id === activeId) ?? SIGNATURE_DISHES[0];

  const handleViewInMenu = (category: MenuCategory) => {
    onSelectCategory(category);
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={showcaseRef}
      className="bg-[#A8B5A0]/20 py-20 text-[#332E2B] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header Reveal */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 items-end gap-6 border-b border-[#344B3C]/16 pb-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C17A60]">
              From the Kitchen &amp; Tandoor
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#332E2B]">
              Four plates <span className="italic text-[#344B3C]">worth lingering over.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed tracking-[0.04em] text-[#665E59] lg:col-span-5 lg:justify-self-end">
            Select any dish to inspect its preparation, palate notes, and recommended drink
            pairing on the terrace.
          </p>
        </motion.div>

        {/* Split Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Index (6 cols) */}
          <div className="divide-y divide-[#344B3C]/16 border-b border-[#344B3C]/16 lg:col-span-6">
            {SIGNATURE_DISHES.map((dish, idx) => {
              const isSelected = dish.id === activeDish.id;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <motion.div
                  key={dish.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                    ease: EDITORIAL_EASE,
                  }}
                  className="py-6 lg:py-8"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(dish.id)}
                    onMouseEnter={() => setActiveId(dish.id)}
                    aria-pressed={isSelected}
                    className="group flex w-full items-baseline justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-editorial text-xl italic tabular-nums transition-colors duration-300 ${
                          isSelected ? 'text-[#C17A60]' : 'text-[#665E59]'
                        }`}
                      >
                        {num}
                      </span>
                      <div>
                        <h3
                          className={`font-editorial text-3xl font-normal tracking-[-0.02em] transition-all duration-300 sm:text-4xl lg:text-[40px] ${
                            isSelected
                              ? 'translate-x-1 text-[#344B3C]'
                              : 'text-[#332E2B]/65 group-hover:translate-x-1 group-hover:text-[#332E2B]'
                          }`}
                        >
                          {dish.name}
                        </h3>
                        <p className="mt-1 text-xs tracking-[0.04em] text-[#665E59]">
                          {dish.provenance}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 font-editorial text-xl tabular-nums text-[#332E2B]">
                      ₹{dish.priceInr.toLocaleString('en-IN')}
                    </span>
                  </button>

                  {/* Mobile Inline Detail */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        key={`mobile-${dish.id}`}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="mt-6 space-y-4 lg:hidden"
                      >
                        <div className="overflow-hidden">
                          <EditorialImage
                            src={dish.image}
                            alt={dish.alt}
                            className="aspect-[4/3] w-full"
                          />
                        </div>
                        <p className="text-[15px] leading-[1.75] text-[#332E2B]/85">
                          {dish.description}
                        </p>
                        <div className="border-t border-[#344B3C]/14 pt-3 text-xs leading-relaxed text-[#665E59]">
                          <p>
                            <strong className="font-medium text-[#332E2B]">Palate:</strong>{' '}
                            {dish.tastingNote}
                          </p>
                          <p className="mt-1">
                            <strong className="font-medium text-[#332E2B]">Pairing:</strong>{' '}
                            {dish.pairing}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleViewInMenu(dish.category)}
                          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-[#344B3C] underline decoration-[#C17A60] underline-offset-4"
                        >
                          <span>View in {dish.category}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Exhibition Plate (6 cols) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeDish.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#EAE0DA]">
                    <motion.div
                      style={{ y: parallaxY }}
                      className="h-full w-full scale-[1.06]"
                    >
                      <EditorialImage
                        src={activeDish.image}
                        alt={activeDish.alt}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </motion.div>
                  </div>

                  <div className="mt-6 grid grid-cols-12 gap-6 border-t border-[#344B3C]/16 pt-6">
                    <div className="col-span-7">
                      <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#C17A60]">
                        {activeDish.subtitle}
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.75] text-[#332E2B]/85">
                        {activeDish.description}
                      </p>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between pl-4 text-xs leading-relaxed text-[#665E59]">
                      <div className="space-y-3 border-b border-[#344B3C]/14 pb-4">
                        <div>
                          <p className="font-medium tracking-[0.08em] uppercase text-[#344B3C]">
                            Palate
                          </p>
                          <p className="mt-1">{activeDish.tastingNote}</p>
                        </div>
                        <div>
                          <p className="font-medium tracking-[0.08em] uppercase text-[#344B3C]">
                            Pairing
                          </p>
                          <p className="mt-1">{activeDish.pairing}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleViewInMenu(activeDish.category)}
                        className="group mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-[#332E2B] transition-colors hover:text-[#344B3C]"
                      >
                        <span>Locate in {activeDish.category}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#C17A60] transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
