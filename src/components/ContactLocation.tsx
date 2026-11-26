import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { DEMO_CONTACT } from '../data/restaurantData';

interface Landmark {
  id: string;
  name: string;
  sector: string;
  distance: string;
  note: string;
  x: number;
  y: number;
  isPrimary?: boolean;
}

const CHANDIGARH_LANDMARKS: Landmark[] = [
  {
    id: 'noor',
    name: 'NOOR Dining Room (Demo)',
    sector: 'Sector 8-C · Madhya Marg',
    distance: 'SCO 14 · Main Entrance',
    note: 'Fictional flagship location along Madhya Marg, framed by Sector 8 avenues and heritage trees.',
    x: 47,
    y: 54,
    isPrimary: true,
  },
  {
    id: 'rose-garden',
    name: 'Rose Garden',
    sector: 'Sector 16',
    distance: '4 min drive · 1.4 km',
    note: 'West along Jan Marg toward Sector 16 botanical grounds.',
    x: 20,
    y: 68,
  },
  {
    id: 'capitol',
    name: 'Capitol Complex',
    sector: 'Sector 1',
    distance: '8 min drive · 3.1 km',
    note: 'North toward the Shivalik foothills and Le Corbusier modernist precinct.',
    x: 68,
    y: 22,
  },
  {
    id: 'sukhna',
    name: 'Sukhna Lake',
    sector: 'Sector 1 East',
    distance: '6 min drive · 2.3 km',
    note: 'East past Sector 7 toward the lake promenade.',
    x: 79,
    y: 46,
  },
];

export function ContactLocation() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [activeNotice, setActiveNotice] = useState<'instagram' | 'whatsapp' | null>(null);
  const [activeLandmarkId, setActiveLandmarkId] = useState<string>('noor');

  const activeLandmark =
    CHANDIGARH_LANDMARKS.find((l) => l.id === activeLandmarkId) ??
    CHANDIGARH_LANDMARKS[0];

  const handleCopy = async (field: 'phone' | 'email', text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <section id="contact" className="bg-[#FAF7F2] py-24 text-[#191715] lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#191715]/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#555D45]">
              Location & Contact · Demo Information
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#191715]">
              Find us in Chandigarh.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed tracking-[0.04em] text-[#635D56]">
            All address, telephone, email, and social handles listed below are fictional
            placeholders created for this portfolio demonstration.
          </p>
        </div>

        {/* Content Split */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Fictional Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border-b border-[#191715]/12 pb-6">
              <p className="text-xs font-medium tracking-[0.1em] text-[#B0673E]">
                Address (Fictional Demo)
              </p>
              <address className="mt-3 font-editorial text-2xl not-italic leading-snug text-[#191715]">
                {DEMO_CONTACT.addressLine1}
                <br />
                {DEMO_CONTACT.addressLine2}
              </address>
              <p className="mt-2 text-xs text-[#635D56]">
                Valet courtyard entry off Madhya Marg · Ground level wheelchair accessible
              </p>
              <a
                href="https://maps.google.com/?q=Sector+8-C+Madhya+Marg+Chandigarh"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#191715] underline decoration-[#B0673E]/60 underline-offset-4 transition-colors hover:text-[#B0673E]"
              >
                <span>Open Sector 8-C Area Map</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border-b border-[#191715]/12 pb-6">
              <p className="text-xs font-medium tracking-[0.1em] text-[#B0673E]">
                Opening Hours
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                {DEMO_CONTACT.hours.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4">
                    <dt className="text-[#635D56]">{row.label}</dt>
                    <dd className="tabular-nums font-medium text-[#191715]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-4 border-b border-[#191715]/12 pb-6">
              <p className="text-xs font-medium tracking-[0.1em] text-[#B0673E]">
                Concierge & Inquiries (Demo Only)
              </p>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#635D56]">Telephone (Demo)</p>
                  <p className="mt-0.5 tabular-nums text-base font-medium text-[#191715]">
                    {DEMO_CONTACT.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', DEMO_CONTACT.phone)}
                  aria-label="Copy demo phone number"
                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#191715]/20 px-3 py-1.5 text-xs font-medium text-[#191715] transition-colors hover:bg-[#191715] hover:text-[#FAF7F2]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#555D45]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#635D56]">Email (Demo)</p>
                  <p className="mt-0.5 truncate text-base font-medium text-[#191715]">
                    {DEMO_CONTACT.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', DEMO_CONTACT.email)}
                  aria-label="Copy demo email address"
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 border border-[#191715]/20 px-3 py-1.5 text-xs font-medium text-[#191715] transition-colors hover:bg-[#191715] hover:text-[#FAF7F2]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#555D45]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Concierge Demo Actions */}
            <div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveNotice((prev) =>
                      prev === 'whatsapp' ? null : 'whatsapp'
                    )
                  }
                  aria-expanded={activeNotice === 'whatsapp'}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#191715]/20 px-4 py-2 text-xs font-medium tracking-[0.05em] text-[#191715] transition-colors hover:border-[#191715] hover:bg-[#F2ECE1]"
                >
                  <MessageCircle className="h-4 w-4 text-[#555D45]" aria-hidden="true" />
                  <span>WhatsApp Concierge (Demo)</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveNotice((prev) =>
                      prev === 'instagram' ? null : 'instagram'
                    )
                  }
                  aria-expanded={activeNotice === 'instagram'}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#191715]/20 px-4 py-2 text-xs font-medium tracking-[0.05em] text-[#191715] transition-colors hover:border-[#191715] hover:bg-[#F2ECE1]"
                >
                  <Instagram className="h-4 w-4 text-[#B0673E]" aria-hidden="true" />
                  <span>{DEMO_CONTACT.instagramHandle} (Demo)</span>
                </button>
              </div>

              {activeNotice === 'whatsapp' && (
                <p
                  role="status"
                  className="mt-3 text-xs leading-relaxed text-[#635D56]"
                >
                  Demo WhatsApp line ({DEMO_CONTACT.whatsappDisplay}): In a production rollout,
                  this connects guests directly to the restaurant’s maitre d’ messaging desk.
                </p>
              )}
              {activeNotice === 'instagram' && (
                <p
                  role="status"
                  className="mt-3 text-xs leading-relaxed text-[#635D56]"
                >
                  Placeholder social handle ({DEMO_CONTACT.instagramHandle}) for portfolio
                  demonstration—no live Instagram account is linked to this fictional brand.
                </p>
              )}
            </div>
          </div>

          {/* Right: Interactive Architectural Chandigarh Sector Grid Map */}
          <div className="lg:col-span-7">
            <div className="border border-[#191715]/12 bg-[#F2ECE1] p-5 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium tracking-[0.1em] text-[#555D45]">
                  Illustrative Sector Grid · Chandigarh (Demo Map)
                </p>
                <span className="text-xs text-[#635D56]">
                  Select a landmark to inspect distance
                </span>
              </div>

              {/* Architectural SVG Grid Map */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#191715]/12 bg-[#FAF7F2] sm:aspect-[16/10]">
                <svg
                  viewBox="0 0 800 500"
                  className="h-full w-full"
                  role="img"
                  aria-label="Illustrative architectural sector grid map of Chandigarh showing NOOR Dining Room in Sector 8-C"
                >
                  {/* Subtle Sector Grid Lines */}
                  <g stroke="#191715" strokeOpacity="0.08" strokeWidth="1">
                    <line x1="0" y1="120" x2="800" y2="120" />
                    <line x1="0" y1="255" x2="800" y2="255" />
                    <line x1="0" y1="390" x2="800" y2="390" />
                    <line x1="175" y1="0" x2="175" y2="500" />
                    <line x1="385" y1="0" x2="385" y2="500" />
                    <line x1="595" y1="0" x2="595" y2="500" />
                  </g>

                  {/* Primary Avenues (Madhya Marg & Jan Marg) */}
                  <g stroke="#B0673E" strokeOpacity="0.35" strokeWidth="3">
                    <line x1="0" y1="265" x2="800" y2="255" />
                    <line x1="385" y1="0" x2="385" y2="500" />
                  </g>

                  {/* Sukhna Lake Contour */}
                  <path
                    d="M645 190 C690 175, 755 185, 780 230 C790 250, 765 275, 725 270 C675 265, 625 225, 645 190 Z"
                    fill="#555D45"
                    fillOpacity="0.14"
                    stroke="#555D45"
                    strokeOpacity="0.3"
                    strokeWidth="1"
                  />

                  {/* Sector Labels */}
                  <g
                    fill="#635D56"
                    fillOpacity="0.65"
                    fontSize="11"
                    letterSpacing="2"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    <text x="200" y="215">SECTOR 9</text>
                    <text x="410" y="215">SECTOR 8-C</text>
                    <text x="620" y="330">SECTOR 7</text>
                    <text x="195" y="365">SECTOR 16</text>
                    <text x="28" y="253" fill="#8F4F2B">MADHYA MARG</text>
                  </g>
                </svg>

                {/* Interactive Landmark Buttons */}
                {CHANDIGARH_LANDMARKS.map((lm) => {
                  const isActive = lm.id === activeLandmark.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setActiveLandmarkId(lm.id)}
                      style={{ left: `${lm.x}%`, top: `${lm.y}%` }}
                      aria-pressed={isActive}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 focus-visible:outline-none ${
                        isActive ? 'z-20 scale-105' : 'z-10 hover:scale-105'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 border px-2 py-1 text-[11px] font-medium whitespace-nowrap sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
                          lm.isPrimary
                            ? isActive
                              ? 'border-[#191715] bg-[#191715] text-[#FAF7F2]'
                              : 'border-[#191715] bg-[#FAF7F2] text-[#191715]'
                            : isActive
                              ? 'border-[#B0673E] bg-[#B0673E] text-[#FAF7F2]'
                              : 'border-[#191715]/25 bg-[#FAF7F2]/95 text-[#191715]'
                        }`}
                      >
                        <MapPin className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span>{lm.name.replace(' (Demo)', '')}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Landmark Detail Readout */}
              <div className="mt-5 flex flex-col justify-between gap-2 border-t border-[#191715]/12 pt-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-editorial text-xl text-[#191715]">
                    {activeLandmark.name} ·{' '}
                    <span className="text-base text-[#635D56]">{activeLandmark.sector}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#635D56]">{activeLandmark.note}</p>
                </div>
                <span className="text-xs font-medium tabular-nums tracking-[0.06em] text-[#B0673E] shrink-0">
                  {activeLandmark.distance}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
