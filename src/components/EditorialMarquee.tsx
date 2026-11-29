import { motion, useReducedMotion } from 'motion/react';

const ROOFTOP_NOTES = [
  'Open-Air Terrace',
  'Botanical Spritzes',
  'Wood-Fired Kulcha',
  'Single-Estate Pour-Overs',
  'Clay Tandoor',
  'Sunset Aperitifs',
  'Shared Plates',
];

export function EditorialMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[#344B3C]/14 bg-[#A8B5A0]/22 py-3.5 text-[#344B3C]"
    >
      {shouldReduceMotion ? (
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 text-[11px] font-medium tracking-[0.18em] uppercase lg:px-12">
          {ROOFTOP_NOTES.slice(0, 5).map((phrase) => (
            <span key={phrase}>{phrase}</span>
          ))}
        </div>
      ) : (
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-10 whitespace-nowrap text-[11px] font-medium tracking-[0.2em] uppercase"
        >
          {[...ROOFTOP_NOTES, ...ROOFTOP_NOTES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-10">
              <span>{phrase}</span>
              <span aria-hidden="true" className="text-[#C17A60]">·</span>
            </span>
          ))}
        </motion.div>
      )}
    </div>
  );
}
