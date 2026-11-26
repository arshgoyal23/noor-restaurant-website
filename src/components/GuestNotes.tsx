import { SAMPLE_GUEST_NOTES } from '../data/restaurantData';
import { Reveal } from './Reveal';

export function GuestNotes() {
  return (
    <section className="border-t border-[#191715]/10 bg-[#FAF7F2] py-20 text-[#191715] lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#191715]/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#555D45]">
              Guestbook Impressions
            </p>
            <h2 className="font-editorial text-balance text-3xl font-normal text-[#191715] lg:text-4xl">
              Evenings remembered at the table.
            </h2>
          </div>
          <p className="text-xs tracking-[0.04em] text-[#635D56]">
            Illustrative sample impressions for portfolio presentation — not real customer reviews.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {SAMPLE_GUEST_NOTES.map((note, idx) => (
            <Reveal key={note.id} delayMs={idx * 70}>
              <figure className="flex h-full flex-col justify-between border-b border-[#191715]/10 pb-8 md:border-b-0 md:pb-0">
                <blockquote className="font-editorial text-xl italic leading-[1.55] text-[#191715] lg:text-[22px]">
                  “{note.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-[#191715]/10 pt-4">
                  <p className="text-xs font-medium tracking-[0.06em] text-[#B0673E]">
                    {note.seating}
                  </p>
                  <p className="mt-1 text-xs text-[#635D56]">{note.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
