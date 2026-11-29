import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DINING_EXPERIENCES, DiningExperience } from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';

interface ExperiencesProps {
  onInquireExperience: (experience: DiningExperience) => void;
}

export function Experiences({ onInquireExperience }: ExperiencesProps) {
  const [activeId, setActiveId] = useState<string>(DINING_EXPERIENCES[0].id);

  const activeExperience =
    DINING_EXPERIENCES.find((exp) => exp.id === activeId) ?? DINING_EXPERIENCES[0];

  const handleInquiry = () => {
    onInquireExperience(activeExperience);
    const target = document.getElementById('reservations');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="experiences"
      className="scroll-mt-20 bg-[#344B3C] py-24 text-[#F8F3EC] lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Masthead */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F8F3EC]/18 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#D5AAA5]">
              Rooftop &amp; Gatherings
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.5rem,4.8vw,4.35rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#F8F3EC]">
              Corners made <span className="italic text-[#D5AAA5]">for every hour.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed tracking-[0.04em] text-[#F8F3EC]/75">
            From sunlit bistro tables under climbing jasmine to long evening dinners surrounded by
            warm lamps and open sky.
          </p>
        </div>

        {/* Mobile Quick Selector */}
        <div
          role="tablist"
          aria-label="Rooftop Seating Areas Mobile Tabs"
          className="-mx-6 mt-8 flex gap-2 overflow-x-auto border-b border-[#F8F3EC]/16 px-6 pb-4 lg:hidden"
        >
          {DINING_EXPERIENCES.map((exp) => {
            const isSelected = exp.id === activeExperience.id;
            return (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(exp.id)}
                className={`min-h-[40px] px-4 py-2 text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#D5AAA5] text-[#332E2B]'
                    : 'border border-[#F8F3EC]/25 text-[#F8F3EC]/80 hover:text-[#F8F3EC]'
                }`}
              >
                {exp.index} · {exp.title}
              </button>
            );
          })}
        </div>

        {/* Asymmetric 12-Column Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Vertical Margin Label (1 col on desktop) */}
          <div className="hidden lg:col-span-1 lg:flex lg:flex-col lg:items-start lg:justify-between lg:self-stretch">
            <span className="vertical-label text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8B5A0]">
              Terrace &amp; Salon
            </span>
            <span className="font-editorial text-5xl italic tabular-nums text-[#D5AAA5]">
              {activeExperience.index}
            </span>
          </div>

          {/* Left Selector & Room Brief (4 cols) */}
          <div className="order-2 lg:order-1 lg:col-span-4">
            <div
              role="tablist"
              aria-label="Rooftop Seating Areas"
              className="hidden divide-y divide-[#F8F3EC]/16 border-b border-[#F8F3EC]/16 lg:block"
            >
              {DINING_EXPERIENCES.map((exp) => {
                const isSelected = exp.id === activeExperience.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(exp.id)}
                    className={`group flex w-full items-baseline justify-between gap-4 py-5 text-left transition-colors duration-150 ${
                      isSelected ? 'text-[#F8F3EC]' : 'text-[#F8F3EC]/55 hover:text-[#F8F3EC]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-editorial text-base italic tabular-nums ${
                          isSelected ? 'text-[#D5AAA5]' : 'text-[#A8B5A0]/70'
                        }`}
                      >
                        {exp.index}
                      </span>
                      <span className="font-editorial text-2xl font-normal lg:text-[26px]">
                        {exp.title}
                      </span>
                    </div>
                    <span className="shrink-0 text-[11px] tabular-nums tracking-[0.06em] text-[#A8B5A0]">
                      {exp.capacity}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeExperience.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="lg:mt-8"
              >
                <h3 className="font-editorial text-3xl font-normal text-[#F8F3EC] lg:hidden">
                  {activeExperience.title}
                </h3>

                <p className="mt-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#D5AAA5] lg:mt-0">
                  {activeExperience.subtitle}
                </p>

                <p className="mt-4 text-sm leading-[1.82] text-[#F8F3EC]/85">
                  {activeExperience.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#F8F3EC]/16 pt-5 text-xs leading-relaxed text-[#F8F3EC]/80">
                  {activeExperience.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-[1px] w-3 shrink-0 bg-[#D5AAA5]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleInquiry}
                    className="inline-flex min-h-[46px] items-center justify-center gap-3 bg-[#D5AAA5] px-7 py-3 text-xs font-medium tracking-[0.1em] uppercase text-[#332E2B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F8F3EC] hover:text-[#344B3C]"
                  >
                    <span>Request {activeExperience.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Rooftop Stage (7 cols) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExperience.id}
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.55 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <EditorialImage
                  src={activeExperience.image}
                  alt={activeExperience.alt}
                  darkSurface
                  className="aspect-[16/10] w-full"
                />
                <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#F8F3EC]/18 pb-3 text-[11px] tracking-[0.08em] uppercase text-[#A8B5A0]">
                  <span>{activeExperience.setting}</span>
                  <span className="shrink-0 tabular-nums">{activeExperience.capacity}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
