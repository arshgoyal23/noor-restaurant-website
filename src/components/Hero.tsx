import { ArrowDownRight } from 'lucide-react';
import { IMAGES } from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#191715] text-[#FAF7F2] lg:min-h-screen"
    >
      {/* Full-bleed architectural room photography */}
      <div className="absolute inset-0">
        <EditorialImage
          src={IMAGES.hero}
          alt="NOOR dining room in Chandigarh featuring arched windows, warm copper pendant lamps, and charred teak tables"
          priority
          className="h-full w-full"
          imgClassName="object-cover object-center"
        />
        {/* Measured scrim balancing warm atmospheric depth with WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/92 via-[#141210]/48 to-[#141210]/30"
        />
      </div>

      {/* Asymmetrical Editorial Baseline Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-12 pt-32 lg:px-10 lg:pb-16">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Typographic Column (8 cols) */}
          <div className="lg:col-span-8">
            <p className="mb-4 text-[13px] font-medium tracking-[0.14em] text-[#F2ECE1]/80">
              Chandigarh · Contemporary Indian Dining
            </p>

            <h1 className="font-editorial text-balance text-[clamp(2.65rem,5.4vw,4.85rem)] font-normal leading-[1.04] tracking-[-0.015em] text-[#FAF7F2]">
              A new perspective on Indian dining.
            </h1>

            <p className="mt-5 max-w-lg font-editorial text-xl italic leading-relaxed text-[#F2ECE1]/90 sm:text-2xl">
              Rooted in tradition. Inspired by the extraordinary.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#reservations"
                className="inline-flex min-h-[46px] items-center justify-center bg-[#FAF7F2] px-7 py-3 text-[13px] font-medium tracking-[0.06em] text-[#191715] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#B0673E] hover:text-[#FAF7F2]"
              >
                Reserve a Table
              </a>
              <a
                href="#menu"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#FAF7F2]/45 px-7 py-3 text-[13px] font-medium tracking-[0.06em] text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10"
              >
                <span>Explore Menu</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Architectural Service Plaque (4 cols) */}
          <div className="border-t border-[#FAF7F2]/20 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-xs tracking-[0.12em] text-[#E6A37D]">
              A modern expression of Indian cuisine
            </p>
            <dl className="mt-4 space-y-2.5 text-xs tracking-[0.04em] text-[#F2ECE1]/80">
              <div className="flex justify-between gap-4">
                <dt className="text-[#F2ECE1]/60">Location</dt>
                <dd className="text-right">Sector 8-C, Chandigarh (Demo)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#F2ECE1]/60">Lunch</dt>
                <dd className="tabular-nums text-right">Tue – Sun · 12:30 – 15:30</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#F2ECE1]/60">Dinner</dt>
                <dd className="tabular-nums text-right">Tue – Sun · 18:30 – 23:30</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
