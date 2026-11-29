import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { FOOD_SCROLL_ROW_IMAGES } from '../data/restaurantData';

export function FoodScrollRow() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['3%', '-20%']
  );

  return (
    <div
      ref={sectionRef}
      aria-hidden="true"
      className="w-full overflow-hidden bg-[#F8F3EC] py-12 sm:py-16 lg:py-20"
    >
      <motion.div
        style={{ x }}
        className="flex w-max flex-nowrap items-center gap-4 px-4 will-change-transform sm:gap-6 sm:px-8 lg:gap-8 lg:px-12"
      >
        {FOOD_SCROLL_ROW_IMAGES.map((item) => (
          <div
            key={item.id}
            className="aspect-[4/5] w-[52vw] max-w-[330px] shrink-0 overflow-hidden bg-[#ECE4DA] sm:w-[32vw] md:w-[25vw] lg:w-[21vw]"
          >
            <img
              src={item.src}
              alt={item.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
