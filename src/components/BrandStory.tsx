import { IMAGES } from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';

const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Seasonal Provenance',
    body: 'We work with micro-seasons across Punjab and the Himalayan foothills—winter sarson, spring morels, heirloom Dehraduni grains, and single-estate spices harvested at peak oil.',
  },
  {
    index: '02',
    title: 'Live Hearth & Patience',
    body: 'Some dishes ask for forty seconds on seasoned cast iron; others demand twenty-four hours beside cooling clay tandoor embers. Fire dictates the pace of our kitchen.',
  },
  {
    index: '03',
    title: 'Modernist Calm',
    body: 'Shaped by Chandigarh’s architectural clarity—honest limewash, exposed concrete, hand-hammered copper, and space left intentionally open for unhurried conversation.',
  },
];

export function BrandStory() {
  return (
    <section
      id="our-story"
      className="bg-[#FAF7F2] py-24 text-[#191715] lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Text Column (7 cols) */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#555D45]">
              Our Story · Culinary Philosophy
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.01em] text-[#191715]">
              Tradition, reimagined.
            </h2>

            <div className="mt-10 max-w-prose space-y-6 text-[16px] leading-[1.78] text-[#191715]/85">
              <p className="first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:font-editorial first-letter:text-[3.5rem] first-letter:leading-[0.82] first-letter:text-[#B0673E]">
                Indian kitchens have always understood restraint long before excess arrived. In
                the North, a dish could hinge on a single tempering of cumin in warm clarified
                butter, or the patience to let whole black lentils rest over dying coals until
                morning. At NOOR, we return to that clarity—stripping away heaviness to let grain,
                smoke, acidity, and whole spice speak distinctly.
              </p>
              <p>
                Situated in the quiet tree-lined grid of Chandigarh, our dining room draws from
                both heirloom craft and modernist proportion. Milk is cultured in-house each dawn;
                spices are sun-dried and stone-ground before evening service; clay tandoors are fed
                with seasoned hardwood rather than rushed with gas.
              </p>
              <p>
                Rather than reinventing for spectacle, we ask what happens when classical Indian
                techniques meet present-day precision—honoring the memory of the dish while giving
                every ingredient room to breathe.
              </p>
            </div>

            {/* Wide Editorial Pull Quote */}
            <blockquote className="mt-12 border-y border-[#191715]/12 py-8">
              <p className="font-editorial text-2xl italic leading-[1.38] text-[#191715] lg:text-[28px]">
                “Fire is not merely a method of cooking; it is the quiet cadence that remembers
                every hand before ours.”
              </p>
              <footer className="mt-3 text-xs tracking-[0.08em] text-[#635D56]">
                NOOR Kitchen Ethos · Chandigarh
              </footer>
            </blockquote>
          </div>

          {/* Right Offset Vertical Photograph (5 cols) */}
          <div className="lg:col-span-5 lg:pt-8">
            <EditorialImage
              src={IMAGES.storyFire}
              alt="Chef finishing a plated course beside glowing clay tandoor embers and copper vessels"
              className="aspect-[3/4] w-full"
            />
            <p className="mt-3 font-editorial text-sm italic text-[#635D56]">
              Fig. 01 — Final herb placement beside the live clay tandoor before evening service.
            </p>
          </div>
        </div>

        {/* Three Editorial Pillars separated by hairline rules (no boxed cards) */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#191715]/12 pt-12 md:grid-cols-3 md:gap-12">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col">
              <span className="font-editorial text-sm tabular-nums text-[#B0673E]">
                {pillar.index}
              </span>
              <h3 className="mt-2 font-editorial text-2xl font-normal text-[#191715]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#635D56]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
