import { useState } from 'react';
import { AlertCircle, CheckCircle2, Instagram } from 'lucide-react';
import { DEMO_CONTACT } from '../data/restaurantData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [socialNoteOpen, setSocialNoteOpen] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#FAF7F2]/10 bg-[#191715] text-[#FAF7F2]">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-editorial text-3xl font-medium tracking-[0.2em] uppercase text-[#FAF7F2]"
            >
              NOOR
            </a>
            <p className="mt-4 max-w-xs font-editorial text-xl italic text-[#F2ECE1]/85">
              {DEMO_CONTACT.tagline}
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#F2ECE1]/60">
              Contemporary Indian dining inspired by seasonal ingredients, open fire, and
              understated architectural hospitality in Chandigarh.
            </p>
          </div>

          {/* Navigation Column (2 cols) */}
          <div className="lg:col-span-2">
            <p className="text-xs font-medium tracking-[0.12em] text-[#B0673E]">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F2ECE1]/75 transition-colors hover:text-[#FAF7F2]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Contact Column (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.12em] text-[#B0673E]">
              Visit & Contact (Demo)
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#F2ECE1]/75">
              <p>
                {DEMO_CONTACT.addressLine1}
                <br />
                {DEMO_CONTACT.addressLine2}
              </p>
              <p className="tabular-nums">{DEMO_CONTACT.phone}</p>
              <p>{DEMO_CONTACT.email}</p>
              <p className="text-xs text-[#F2ECE1]/55">
                Tue – Sun · Lunch 12:30–15:30 · Dinner 18:30–23:30
              </p>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setSocialNoteOpen((prev) => !prev)}
                className="inline-flex min-h-[38px] items-center gap-2 text-xs tracking-[0.06em] text-[#F2ECE1]/80 transition-colors hover:text-[#FAF7F2]"
              >
                <Instagram className="h-4 w-4 text-[#B0673E]" aria-hidden="true" />
                <span>{DEMO_CONTACT.instagramHandle}</span>
              </button>
              {socialNoteOpen && (
                <p className="mt-2 text-xs text-[#F2ECE1]/55">
                  Demo Instagram placeholder — no live social profile connected.
                </p>
              )}
            </div>
          </div>

          {/* Newsletter Column (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.12em] text-[#B0673E]">
              Seasonal Notes
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F2ECE1]/75">
              Receive seasonal menu dispatches and private salon dinner dates.
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                className="mt-5 border border-[#FAF7F2]/15 bg-[#262320] p-4 text-xs leading-relaxed text-[#F2ECE1]/85"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B0673E]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#FAF7F2]">
                      Demo subscription previewed for {subscribedEmail}
                    </p>
                    <p className="mt-1 text-[#F2ECE1]/60">
                      No external mailing API is connected in this portfolio showcase.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubscribedEmail(null)}
                      className="mt-2 underline underline-offset-4 hover:text-[#FAF7F2]"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for seasonal updates
                </label>
                <div className="flex border border-[#FAF7F2]/25 focus-within:border-[#B0673E]">
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="your@email.com"
                    aria-invalid={Boolean(newsletterError)}
                    className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#F2ECE1]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-[#FAF7F2] px-4 py-2.5 text-xs font-medium tracking-[0.06em] text-[#191715] transition-colors hover:bg-[#B0673E] hover:text-[#FAF7F2]"
                  >
                    Join
                  </button>
                </div>
                {newsletterError && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E08E6D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{newsletterError}</span>
                  </p>
                )}
                <p className="mt-2 text-[11px] text-[#F2ECE1]/45">
                  Demo-only newsletter UI · No backend connected
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Portfolio Disclaimer */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#FAF7F2]/12 pt-8 text-xs text-[#F2ECE1]/55 sm:flex-row sm:items-center">
          <p>© 2026 NOOR Chandigarh. Fictional restaurant concept for portfolio showcase.</p>
          <p>Demo content · Fictional address, menu & reservations</p>
        </div>
      </div>
    </footer>
  );
}
