import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';

function RooftopCircularSeal() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex h-24 w-24 items-center justify-center rounded-full border border-[#344B3C]/25 bg-[#F8F3EC]/95 shadow-sm backdrop-blur-xs sm:h-28 sm:w-28"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="h-full w-full"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 48, repeat: Infinity, ease: 'linear' }
        }
      >
        <defs>
          <path
            id="noor-seal-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#344B3C"
          fontSize="8.3"
          fontWeight="500"
          letterSpacing="2.4"
          fontFamily="DM Sans, sans-serif"
        >
          <textPath href="#noor-seal-circle" startOffset="0%">
            NOOR ROOFTOP • CHANDIGARH • GOLDEN HOUR •
          </textPath>
        </text>
      </motion.svg>

      {/* Center Minimal Botanical Star / Sun */}
      <span className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-[#D5AAA5]/45 text-[#344B3C]">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
        </svg>
      </span>
    </div>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="bg-[#F8F3EC] pb-16 pt-22 text-[#332E2B] lg:pb-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Quiet Top Coordinate Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#344B3C]/16 pb-4 text-[11px] font-medium tracking-[0.16em] uppercase text-[#665E59]">
          <span>Sector 8-C, Chandigarh</span>
          <span className="hidden text-[#344B3C] sm:inline">
            Rooftop Café &amp; Contemporary Indian Kitchen
          </span>
          <span className="tabular-nums text-[#344B3C]">Tue – Sun · 11:30 – 23:30</span>
        </div>

        {/* Asymmetrical Editorial Rooftop Opening */}
        <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Oversized Editorial Typography + Warm Lead + Refined CTAs (6 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-6 lg:pr-6"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#D5AAA5]" aria-hidden="true" />
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#344B3C]">
                  Open-Air Terrace &amp; Dining Room
                </p>
              </div>

              <h1 className="mt-6 font-editorial text-balance text-[clamp(3.1rem,6.3vw,5.85rem)] font-normal leading-[0.94] tracking-[-0.03em] text-[#332E2B]">
                Come for the view.
                <span className="mt-2 block italic text-[#344B3C]">
                  Stay for the feeling.
                </span>
              </h1>

              <p className="mt-8 max-w-[40ch] text-[15px] leading-[1.82] text-[#665E59]">
                Sunlit pour-overs and crisp small plates beneath olive trees by afternoon; warm
                rattan lamps, botanical spritzes, and open-fire Indian cooking once sunset settles
                over Chandigarh.
              </p>
            </div>

            <div className="mt-10 border-t border-[#344B3C]/16 pt-7">
              <div className="flex flex-wrap items-center gap-7">
                <a
                  href="#reservations"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#344B3C] px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F3EC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#496653]"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#menu"
                  className="inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.1em] uppercase text-[#332E2B] underline decoration-[#D5AAA5] decoration-2 underline-offset-[6px] whitespace-nowrap shrink-0 transition-colors hover:text-[#344B3C] hover:decoration-[#344B3C]"
                >
                  Explore Menu
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                <span>11:30 Café &amp; Pour-Overs</span>
                <span aria-hidden="true" className="text-[#D5AAA5]">·</span>
                <span>18:00 Sunset Drinks &amp; Dinner</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Atmospheric Rooftop Photograph + Decorative Circular Seal (6 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative">
              <div className="border border-[#A8B5A0]/40 p-2 sm:p-3">
                <EditorialImage
                  src={IMAGES.heroRooftop}
                  alt="NOOR open-air rooftop terrace at golden sunset with olive trees, rattan pendant lamps, warm plaster walls, and guests dining"
                  priority
                  className="aspect-[4/3] w-full lg:aspect-[5/4]"
                />
              </div>

              {/* Custom Decorative Circular NOOR Seal */}
              <div className="absolute -bottom-6 left-4 z-10 sm:-bottom-7 sm:-left-7">
                <RooftopCircularSeal />
              </div>
            </div>

            <p className="mt-5 text-right text-[11px] tracking-[0.1em] uppercase text-[#665E59]">
              Golden Hour · Madhya Marg Rooftop
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
