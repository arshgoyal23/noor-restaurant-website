import { IMAGES } from '../data/restaurantData';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function BrandStory() {
  return (
    <section
      id="our-story"
      className="scroll-mt-20 bg-[#F8F3EC] py-20 text-[#332E2B] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Opening Rooftop Editorial Statement */}
        <Reveal>
          <div className="border-b border-[#344B3C]/16 pb-14 lg:pb-20">
            <h2 className="max-w-5xl font-editorial text-balance text-[clamp(2.2rem,4.5vw,4.25rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#332E2B]">
              A café in the afternoon sun.{' '}
              <span className="italic text-[#344B3C]">A table under string lights by dusk.</span>
            </h2>
            <div className="mt-9 grid grid-cols-1 lg:grid-cols-12">
              <p className="text-[15px] leading-[1.82] text-[#665E59] lg:col-span-5 lg:col-start-8">
                High above Madhya Marg, NOOR moves at the pace of the day—starting with iced
                pour-overs, hibiscus spritzes, and crisp small plates beneath climbing greenery,
                then easing into charcoal-fired dishes and long evening conversations.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Spread */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-0">
          {/* Left Page: Kitchen Hearth Craft (5 cols) */}
          <div className="lg:col-span-5 lg:border-r lg:border-[#344B3C]/16 lg:pr-12">
            <Reveal>
              <div className="flex items-start gap-4">
                <span className="vertical-label hidden pt-2 text-[10px] font-medium tracking-[0.2em] uppercase text-[#665E59] sm:block">
                  Open Fire &amp; Garden Terrace
                </span>
                <div className="w-full">
                  <EditorialImage
                    src={IMAGES.storyRooftop}
                    alt="Golden-hour rooftop terrace table set with contemporary Indian dal and flatbread beside potted sage, olive tree, and blush plaster wall"
                    className="aspect-[3/4] w-full"
                  />
                  <p className="mt-3 text-[11px] tracking-[0.08em] uppercase text-[#665E59]">
                    Golden hour on the terrace, Sector 8-C
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Page: Narrative & Pull Quote (7 cols) */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-14">
            <Reveal delayMs={60}>
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C17A60]">
                The Atmosphere
              </p>
              <h3 className="mt-3 font-editorial text-balance text-[clamp(2.25rem,4.2vw,3.75rem)] font-normal leading-[1.02] tracking-[-0.03em] text-[#332E2B]">
                Warmth without formality.{' '}
                <span className="italic text-[#344B3C]">Craft without rush.</span>
              </h3>

              <div className="mt-9 max-w-[48ch] space-y-6 text-[15px] leading-[1.85] text-[#332E2B]/85">
                <p className="first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:font-editorial first-letter:text-[3.5rem] first-letter:leading-[0.8] first-letter:text-[#C17A60]">
                  We built NOOR for how people actually want to spend their hours—unhurried
                  afternoons over single-estate coffee and wood-fired sourdough kulchas, or
                  dates and catch-ups that stretch late beside warm table lamps.
                </p>
                <p>
                  In the kitchen, restraint guides everything: cultured butter pressed at dawn,
                  black lentils rested over dying embers overnight, and bright botanical drinks
                  that pair naturally with Chandigarh’s open evenings.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <blockquote className="mt-12 border-t border-[#D5AAA5] pt-8">
                <p className="max-w-xl font-editorial text-2xl italic leading-[1.38] text-[#344B3C] lg:text-[28px]">
                  “Good hospitality feels like a friend opening the terrace at golden hour—warm
                  light, generous plates, and nowhere else you need to be.”
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
