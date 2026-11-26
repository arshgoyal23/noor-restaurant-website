import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  MenuCategory,
  SIGNATURE_DISHES,
  SignatureDish,
} from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface SignatureDishesProps {
  onSelectCategory: (category: MenuCategory) => void;
}

export function SignatureDishes({ onSelectCategory }: SignatureDishesProps) {
  const [selectedDish, setSelectedDish] = useState<SignatureDish | null>(null);

  useEffect(() => {
    if (!selectedDish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDish]);

  const handleViewInMenu = (category: MenuCategory) => {
    setSelectedDish(null);
    onSelectCategory(category);
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const [leadDish, diptychLeft, diptychRight, closingDish] = SIGNATURE_DISHES;

  return (
    <section className="bg-[#F2ECE1] py-24 text-[#191715] lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#191715]/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#555D45]">
              Signature Creations
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#191715]">
              Four expressions from the hearth.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#635D56]">
            Dishes that define NOOR’s kitchen—built on long reductions, open flame, and quiet
            seasonal precision. Select any creation for tasting and pairing notes.
          </p>
        </div>

        {/* 1. Lead Architectural Spread: Paneer Khurchan */}
        <Reveal className="mt-14">
          <article className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() => setSelectedDish(leadDish)}
                aria-label={`Inspect tasting notes for ${leadDish.name}`}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <div className="overflow-hidden">
                  <EditorialImage
                    src={leadDish.image}
                    alt={leadDish.alt}
                    className="aspect-[16/10] w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </button>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.12em] text-[#B0673E]">
                01 · {leadDish.provenance}
              </p>
              <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#191715]/12 pb-3.5">
                <h3 className="font-editorial text-3xl font-normal text-[#191715] lg:text-4xl">
                  {leadDish.name}
                </h3>
                <span className="font-editorial text-2xl tabular-nums text-[#191715]">
                  ₹{leadDish.priceInr.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="mt-3 text-xs tracking-[0.04em] text-[#635D56]">
                {leadDish.subtitle}
              </p>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#191715]/85">
                {leadDish.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => setSelectedDish(leadDish)}
                  className="text-[13px] font-medium tracking-[0.06em] text-[#191715] underline decoration-[#B0673E]/60 underline-offset-4 transition-colors hover:text-[#B0673E]"
                >
                  Tasting Notes
                </button>
                <button
                  type="button"
                  onClick={() => handleViewInMenu(leadDish.category)}
                  className="group inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-[#635D56] transition-colors hover:text-[#191715]"
                >
                  <span>In {leadDish.category}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 2. Asymmetric Paired Diptych: Dal Noor & Saffron Biryani */}
        <div className="mt-20 grid grid-cols-1 items-start gap-14 border-t border-[#191715]/12 pt-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Left Diptych Item (7 cols) */}
          <Reveal className="lg:col-span-7">
            <article>
              <button
                type="button"
                onClick={() => setSelectedDish(diptychLeft)}
                aria-label={`Inspect tasting notes for ${diptychLeft.name}`}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <div className="overflow-hidden">
                  <EditorialImage
                    src={diptychLeft.image}
                    alt={diptychLeft.alt}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </button>
              <div className="mt-6 max-w-xl">
                <p className="text-xs font-medium tracking-[0.12em] text-[#B0673E]">
                  02 · {diptychLeft.provenance}
                </p>
                <div className="mt-2.5 flex items-baseline justify-between gap-4 border-b border-[#191715]/12 pb-3">
                  <h3 className="font-editorial text-3xl font-normal text-[#191715]">
                    {diptychLeft.name}
                  </h3>
                  <span className="font-editorial text-2xl tabular-nums text-[#191715]">
                    ₹{diptychLeft.priceInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-3 text-xs tracking-[0.04em] text-[#635D56]">
                  {diptychLeft.subtitle}
                </p>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#191715]/85">
                  {diptychLeft.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setSelectedDish(diptychLeft)}
                    className="text-[13px] font-medium tracking-[0.06em] text-[#191715] underline decoration-[#B0673E]/60 underline-offset-4 transition-colors hover:text-[#B0673E]"
                  >
                    Tasting Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleViewInMenu(diptychLeft.category)}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-[#635D56] transition-colors hover:text-[#191715]"
                  >
                    <span>In {diptychLeft.category}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Right Offset Diptych Item (5 cols, dropped baseline) */}
          <Reveal delayMs={90} className="lg:col-span-5 lg:mt-20">
            <article>
              <button
                type="button"
                onClick={() => setSelectedDish(diptychRight)}
                aria-label={`Inspect tasting notes for ${diptychRight.name}`}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <div className="overflow-hidden">
                  <EditorialImage
                    src={diptychRight.image}
                    alt={diptychRight.alt}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </button>
              <div className="mt-6">
                <p className="text-xs font-medium tracking-[0.12em] text-[#B0673E]">
                  03 · {diptychRight.provenance}
                </p>
                <div className="mt-2.5 flex items-baseline justify-between gap-4 border-b border-[#191715]/12 pb-3">
                  <h3 className="font-editorial text-3xl font-normal text-[#191715]">
                    {diptychRight.name}
                  </h3>
                  <span className="font-editorial text-2xl tabular-nums text-[#191715]">
                    ₹{diptychRight.priceInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-3 text-xs tracking-[0.04em] text-[#635D56]">
                  {diptychRight.subtitle}
                </p>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#191715]/85">
                  {diptychRight.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setSelectedDish(diptychRight)}
                    className="text-[13px] font-medium tracking-[0.06em] text-[#191715] underline decoration-[#B0673E]/60 underline-offset-4 transition-colors hover:text-[#B0673E]"
                  >
                    Tasting Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleViewInMenu(diptychRight.category)}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-[#635D56] transition-colors hover:text-[#191715]"
                  >
                    <span>In {diptychRight.category}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* 3. Inverted Closing Study: Tandoori Broccoli */}
        <Reveal className="mt-20 border-t border-[#191715]/12 pt-16 lg:mt-24">
          <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.12em] text-[#B0673E]">
                04 · {closingDish.provenance}
              </p>
              <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#191715]/12 pb-3.5">
                <h3 className="font-editorial text-3xl font-normal text-[#191715] lg:text-4xl">
                  {closingDish.name}
                </h3>
                <span className="font-editorial text-2xl tabular-nums text-[#191715]">
                  ₹{closingDish.priceInr.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="mt-3 text-xs tracking-[0.04em] text-[#635D56]">
                {closingDish.subtitle}
              </p>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#191715]/85">
                {closingDish.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => setSelectedDish(closingDish)}
                  className="text-[13px] font-medium tracking-[0.06em] text-[#191715] underline decoration-[#B0673E]/60 underline-offset-4 transition-colors hover:text-[#B0673E]"
                >
                  Tasting Notes
                </button>
                <button
                  type="button"
                  onClick={() => handleViewInMenu(closingDish.category)}
                  className="group inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-[#635D56] transition-colors hover:text-[#191715]"
                >
                  <span>In {closingDish.category}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedDish(closingDish)}
                aria-label={`Inspect tasting notes for ${closingDish.name}`}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <div className="overflow-hidden">
                  <EditorialImage
                    src={closingDish.image}
                    alt={closingDish.alt}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </button>
            </div>
          </article>
        </Reveal>
      </div>

      {/* Dish Tasting Detail Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Tasting notes for ${selectedDish.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/85 p-4 sm:p-6"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-[#FAF7F2] text-[#191715] md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-6">
              <EditorialImage
                src={selectedDish.image}
                alt={selectedDish.alt}
                className="aspect-[4/3] h-full w-full md:aspect-auto"
              />
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-medium tracking-[0.1em] text-[#B0673E]">
                    {selectedDish.provenance}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedDish(null)}
                    aria-label="Close tasting notes"
                    className="-mr-2 -mt-2 inline-flex h-10 w-10 items-center justify-center text-[#635D56] transition-colors hover:text-[#191715]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-4 border-b border-[#191715]/12 pb-3">
                  <h3 className="font-editorial text-3xl font-normal text-[#191715]">
                    {selectedDish.name}
                  </h3>
                  <span className="font-editorial text-2xl tabular-nums text-[#191715]">
                    ₹{selectedDish.priceInr.toLocaleString('en-IN')}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#191715]/85">
                  {selectedDish.description}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#191715]/10 pt-4 text-xs leading-relaxed">
                  <div>
                    <span className="font-medium tracking-[0.06em] text-[#555D45]">
                      Flavor Profile:
                    </span>
                    <p className="mt-0.5 text-[#635D56]">{selectedDish.tastingNote}</p>
                  </div>
                  <div>
                    <span className="font-medium tracking-[0.06em] text-[#555D45]">
                      Recommended Pairing:
                    </span>
                    <p className="mt-0.5 text-[#635D56]">{selectedDish.pairing}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#191715]/10 pt-5">
                <button
                  type="button"
                  onClick={() => handleViewInMenu(selectedDish.category)}
                  className="inline-flex min-h-[42px] items-center justify-center bg-[#191715] px-5 py-2 text-xs font-medium tracking-[0.06em] text-[#FAF7F2] transition-colors hover:bg-[#B0673E]"
                >
                  Open {selectedDish.category} Menu
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="min-h-[42px] px-3 py-2 text-xs text-[#635D56] hover:text-[#191715]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
