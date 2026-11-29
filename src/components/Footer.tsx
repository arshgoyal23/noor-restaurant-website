import { useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { DEMO_CONTACT, RESTAURANT_WHATSAPP_NUMBER } from '../data/restaurantData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Rooftop', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const whatsappUrl = `https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}`;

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
    <footer className="bg-[#344B3C] text-[#F8F3EC]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-editorial text-4xl font-normal tracking-[0.26em] uppercase text-[#F8F3EC]"
            >
              NOOR
            </a>
            <p className="mt-5 max-w-xs font-editorial text-xl italic text-[#D5AAA5]">
              {DEMO_CONTACT.tagline}
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#F8F3EC]/70">
              An open-air rooftop café and contemporary Indian kitchen on Madhya Marg—built for
              sunlit afternoons, golden hour drinks, and lingering evenings.
            </p>
          </div>

          {/* Navigation Column (2 cols) */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D5AAA5]">
              Index
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F3EC]/78 transition-colors hover:text-[#D5AAA5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact Column (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D5AAA5]">
              Visit &amp; Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#F8F3EC]/82">
              <p>
                {DEMO_CONTACT.addressLine1}
                <br />
                {DEMO_CONTACT.addressLine2}
              </p>
              <p className="tabular-nums">{DEMO_CONTACT.phone}</p>
              <p>{DEMO_CONTACT.email}</p>
              <p className="text-xs text-[#A8B5A0]">
                Tue – Sun · Café 11:30–16:30 · Dinner 18:00–23:30
              </p>
            </div>

            <div className="mt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 text-xs tracking-[0.06em] text-[#F8F3EC]/90 transition-colors hover:text-[#D5AAA5]"
              >
                <MessageCircle className="h-4 w-4 text-[#D5AAA5]" aria-hidden="true" />
                <span>WhatsApp Host Desk</span>
              </a>
            </div>
          </div>

          {/* Newsletter Column (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D5AAA5]">
              Dispatches
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F8F3EC]/80">
              Seasonal menu transitions, rooftop listening evenings, and private terrace dinners.
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                className="mt-5 border border-[#A8B5A0]/30 bg-[#293D30] p-4 text-xs leading-relaxed text-[#F8F3EC]/90"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D5AAA5]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F8F3EC]">
                      Note recorded for {subscribedEmail}
                    </p>
                    <p className="mt-1 text-[#A8B5A0]">
                      Seasonal dispatches are sent quarterly ahead of each menu transition.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubscribedEmail(null)}
                      className="mt-2 underline underline-offset-4 hover:text-[#D5AAA5]"
                    >
                      Use another email
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for seasonal updates
                </label>
                <div className="flex border-b border-[#A8B5A0]/45 focus-within:border-[#D5AAA5]">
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
                    className="w-full min-w-0 bg-transparent py-2.5 pr-3 text-sm text-[#F8F3EC] placeholder:text-[#A8B5A0]/70 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-[#D5AAA5] px-5 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase text-[#332E2B] transition-colors hover:bg-[#F8F3EC] hover:text-[#344B3C]"
                  >
                    Join
                  </button>
                </div>
                {newsletterError && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#F5B8B0]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{newsletterError}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#F8F3EC]/16 pt-8 text-[11px] tracking-[0.06em] uppercase text-[#A8B5A0] sm:flex-row sm:items-center">
          <p>© 2026 NOOR Chandigarh · Rooftop Level, SCO 14, Sector 8-C</p>
          <p>{DEMO_CONTACT.instagramHandle} · Tue – Sun</p>
        </div>
      </div>
    </footer>
  );
}
