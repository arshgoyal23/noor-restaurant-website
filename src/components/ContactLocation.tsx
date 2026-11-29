import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { DEMO_CONTACT, RESTAURANT_WHATSAPP_NUMBER } from '../data/restaurantData';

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
    name: 'NOOR Rooftop',
    sector: 'Sector 8-C · Madhya Marg',
    distance: 'SCO 14 · Rooftop Lift Access',
    note: 'Open-air rooftop terrace along Madhya Marg overlooking Sector 8 tree-lined avenues.',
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
  const [activeLandmarkId, setActiveLandmarkId] = useState<string>('noor');
  const whatsappDirectUrl = `https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello NOOR, I have a question for the host desk.'
  )}`;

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
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#344B3C]/14 bg-[#F8F3EC] py-24 text-[#332E2B] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#344B3C]/16 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C17A60]">
              Visit &amp; Concierge
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.4rem,4.4vw,3.9rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#332E2B]">
              Find us <span className="italic text-[#344B3C]">upstairs in Chandigarh.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed tracking-[0.04em] text-[#665E59]">
            Direct lift access to the rooftop terrace off Madhya Marg in Sector 8-C, with evening
            valet parking along the avenue.
          </p>
        </div>

        {/* Content Split */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border-b border-[#344B3C]/14 pb-6">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#C17A60]">
                Address
              </p>
              <address className="mt-3 font-editorial text-2xl not-italic leading-snug text-[#332E2B]">
                {DEMO_CONTACT.addressLine1}
                <br />
                {DEMO_CONTACT.addressLine2}
              </address>
              <p className="mt-2 text-xs text-[#665E59]">
                Valet arrival off Madhya Marg · Private lift to terrace level
              </p>
              <a
                href="https://maps.google.com/?q=Sector+8-C+Madhya+Marg+Chandigarh"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase text-[#344B3C] underline decoration-[#C17A60] underline-offset-4 transition-colors hover:text-[#332E2B]"
              >
                <span>Open Sector 8-C Map</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border-b border-[#344B3C]/14 pb-6">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#C17A60]">
                Opening Hours
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                {DEMO_CONTACT.hours.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4">
                    <dt className="text-[#665E59]">{row.label}</dt>
                    <dd className="tabular-nums font-medium text-[#332E2B]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-4 border-b border-[#344B3C]/14 pb-6">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#C17A60]">
                Host Desk &amp; Inquiries
              </p>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#665E59]">Telephone &amp; WhatsApp</p>
                  <p className="mt-0.5 tabular-nums text-base font-medium text-[#332E2B]">
                    {DEMO_CONTACT.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', DEMO_CONTACT.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#344B3C]/25 px-3 py-1.5 text-xs font-medium text-[#332E2B] transition-colors hover:bg-[#344B3C] hover:text-[#F8F3EC]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#344B3C]" aria-hidden="true" />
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
                  <p className="text-xs text-[#665E59]">Email</p>
                  <p className="mt-0.5 truncate text-base font-medium text-[#332E2B]">
                    {DEMO_CONTACT.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', DEMO_CONTACT.email)}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 border border-[#344B3C]/25 px-3 py-1.5 text-xs font-medium text-[#332E2B] transition-colors hover:bg-[#344B3C] hover:text-[#F8F3EC]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#344B3C]" aria-hidden="true" />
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

            {/* Direct Concierge Actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#344B3C]/28 px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#332E2B] transition-colors hover:border-[#344B3C] hover:bg-[#A8B5A0]/25"
              >
                <MessageCircle className="h-4 w-4 text-[#344B3C]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C17A60]" aria-hidden="true" />
              </a>

              <a
                href="#reservations"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#344B3C]/28 px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#332E2B] transition-colors hover:border-[#344B3C] hover:bg-[#D5AAA5]/28"
              >
                <Instagram className="h-4 w-4 text-[#C17A60]" aria-hidden="true" />
                <span>{DEMO_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Sector Map */}
          <div className="lg:col-span-7">
            <div className="border border-[#344B3C]/18 bg-[#A8B5A0]/20 p-5 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#344B3C]">
                  Sector 8-C · Chandigarh
                </p>
                <span className="text-xs text-[#665E59]">
                  Select a landmark to inspect distance
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#344B3C]/18 bg-[#F8F3EC] sm:aspect-[16/10]">
                <svg
                  viewBox="0 0 800 500"
                  className="h-full w-full"
                  role="img"
                  aria-label="Illustrative architectural sector grid map of Chandigarh showing NOOR Rooftop in Sector 8-C"
                >
                  <g stroke="#344B3C" strokeOpacity="0.14" strokeWidth="1">
                    <line x1="0" y1="120" x2="800" y2="120" />
                    <line x1="0" y1="255" x2="800" y2="255" />
                    <line x1="0" y1="390" x2="800" y2="390" />
                    <line x1="175" y1="0" x2="175" y2="500" />
                    <line x1="385" y1="0" x2="385" y2="500" />
                    <line x1="595" y1="0" x2="595" y2="500" />
                  </g>

                  <g stroke="#C17A60" strokeOpacity="0.55" strokeWidth="3">
                    <line x1="0" y1="265" x2="800" y2="255" />
                    <line x1="385" y1="0" x2="385" y2="500" />
                  </g>

                  <path
                    d="M645 190 C690 175, 755 185, 780 230 C790 250, 765 275, 725 270 C675 265, 625 225, 645 190 Z"
                    fill="#A8B5A0"
                    fillOpacity="0.35"
                    stroke="#344B3C"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                  />

                  <g
                    fill="#665E59"
                    fillOpacity="0.85"
                    fontSize="11"
                    letterSpacing="2"
                    fontFamily="DM Sans, sans-serif"
                  >
                    <text x="200" y="215">SECTOR 9</text>
                    <text x="410" y="215">SECTOR 8-C</text>
                    <text x="620" y="330">SECTOR 7</text>
                    <text x="195" y="365">SECTOR 16</text>
                    <text x="28" y="253" fill="#344B3C">MADHYA MARG</text>
                  </g>
                </svg>

                {CHANDIGARH_LANDMARKS.map((lm) => {
                  const isActive = lm.id === activeLandmark.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setActiveLandmarkId(lm.id)}
                      style={{ left: `${lm.x}%`, top: `${lm.y}%` }}
                      aria-pressed={isActive}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ${
                        isActive ? 'z-20 scale-105' : 'z-10 hover:scale-105'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 border px-2 py-1 text-[11px] font-medium whitespace-nowrap sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
                          lm.isPrimary
                            ? isActive
                              ? 'border-[#344B3C] bg-[#344B3C] text-[#F8F3EC]'
                              : 'border-[#344B3C] bg-[#F8F3EC] text-[#344B3C]'
                            : isActive
                              ? 'border-[#D5AAA5] bg-[#D5AAA5] text-[#332E2B]'
                              : 'border-[#344B3C]/30 bg-[#F8F3EC]/95 text-[#332E2B]'
                        }`}
                      >
                        <MapPin className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span>{lm.name}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Landmark Detail Readout */}
              <div className="mt-5 flex flex-col justify-between gap-2 border-t border-[#344B3C]/16 pt-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-editorial text-xl text-[#332E2B]">
                    {activeLandmark.name} ·{' '}
                    <span className="text-base text-[#665E59]">{activeLandmark.sector}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#665E59]">{activeLandmark.note}</p>
                </div>
                <span className="shrink-0 text-xs font-medium tabular-nums tracking-[0.08em] uppercase text-[#C17A60]">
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
