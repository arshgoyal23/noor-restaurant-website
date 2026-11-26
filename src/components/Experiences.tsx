import { useState } from 'react';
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
      className="bg-[#191715] py-24 text-[#FAF7F2] lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#FAF7F2]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#B0673E]">
              Gatherings & Atmosphere
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#FAF7F2]">
              Spaces shaped around the occasion.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#F2ECE1]/75">
            From candlelit tables for two by the arched windows to closed-door celebratory dinners
            around our walnut monolith table.
          </p>
        </div>

        {/* Mobile Quick Selector (Visible below lg so photo stays in view on tap) */}
        <div
          role="tablist"
          aria-label="Dining Experiences Mobile Tabs"
          className="-mx-6 mt-8 flex gap-2 overflow-x-auto border-b border-[#FAF7F2]/12 px-6 pb-4 lg:hidden"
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
                className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#FAF7F2] text-[#191715]'
                    : 'border border-[#FAF7F2]/20 text-[#F2ECE1]/75 hover:text-[#FAF7F2]'
                }`}
              >
                {exp.index}. {exp.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Stage */}
        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-16">
          {/* Desktop Selector & Active Details (5 cols) */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div
              role="tablist"
              aria-label="Dining Experiences"
              className="hidden divide-y divide-[#FAF7F2]/12 border-b border-[#FAF7F2]/12 lg:block"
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
                    className={`group flex w-full items-start justify-between gap-4 py-6 text-left transition-colors duration-200 ${
                      isSelected ? 'text-[#FAF7F2]' : 'text-[#F2ECE1]/55 hover:text-[#FAF7F2]'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-editorial text-sm tabular-nums ${
                            isSelected ? 'text-[#B0673E]' : 'text-[#F2ECE1]/45'
                          }`}
                        >
                          {exp.index}
                        </span>
                        <h3 className="font-editorial text-2xl font-normal lg:text-3xl">
                          {exp.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 pl-7 text-xs tracking-[0.06em] text-[#F2ECE1]/65">
                        {exp.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      className={`mt-2 h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0 text-[#B0673E]'
                          : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Experience Details */}
            <div className="lg:mt-8">
              <h3 className="font-editorial text-3xl font-normal text-[#FAF7F2] lg:hidden">
                {activeExperience.title}
              </h3>

              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs tracking-[0.08em] text-[#E6A37D] lg:mt-0">
                <span>Capacity: {activeExperience.capacity}</span>
                <span aria-hidden="true">·</span>
                <span>{activeExperience.setting}</span>
              </div>

              <p className="mt-4 text-[15px] leading-[1.75] text-[#F2ECE1]/85">
                {activeExperience.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#FAF7F2]/12 pt-5 text-sm text-[#F2ECE1]/75">
                {activeExperience.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-[1px] w-3 shrink-0 bg-[#B0673E]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleInquiry}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#FAF7F2] px-7 py-3 text-[13px] font-medium tracking-[0.06em] text-[#191715] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#B0673E] hover:text-[#FAF7F2]"
                >
                  <span>Inquire for {activeExperience.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Atmospheric Stage (7 cols, placed first on mobile for immediate visual feedback) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <EditorialImage
              src={activeExperience.image}
              alt={activeExperience.alt}
              className="aspect-[16/10] w-full bg-[#262320]"
            />
            <div className="mt-4 flex items-baseline justify-between gap-4 text-xs tracking-[0.06em] text-[#F2ECE1]/60">
              <span className="font-editorial text-base italic text-[#F2ECE1]/80">
                {activeExperience.title} — {activeExperience.setting}
              </span>
              <span className="tabular-nums shrink-0">{activeExperience.capacity}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
