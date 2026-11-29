import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { DEMO_CONTACT } from '../data/restaurantData';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Story', href: '#our-story', id: 'our-story' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Rooftop', href: '#experiences', id: 'experiences' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#344B3C]/14 bg-[#F8F3EC]/95 text-[#332E2B] backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-12">
        {/* Zone 1: Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-editorial text-2xl font-medium tracking-[0.24em] uppercase whitespace-nowrap shrink-0 text-[#332E2B]"
        >
          NOOR
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-2 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#344B3C]'
                    : 'text-[#665E59] hover:text-[#332E2B]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C17A60]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservations"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center bg-[#344B3C] px-5 py-2 text-[12px] font-medium tracking-[0.1em] uppercase text-[#F8F3EC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#C17A60] hover:text-[#332E2B]"
          >
            Reserve
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-[#332E2B] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="flex max-h-[calc(100dvh-4rem)] min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto border-t border-[#344B3C]/14 bg-[#F8F3EC] px-6 pb-8 pt-4 text-[#332E2B] lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[54px] items-baseline justify-between border-b border-[#344B3C]/12 py-3.5 transition-colors hover:text-[#344B3C]"
              >
                <span className="font-editorial text-[28px] font-normal">
                  {link.label}
                </span>
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#C17A60]">
                  View
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-5">
            <a
              href="#reservations"
              onClick={handleLinkClick}
              className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#344B3C] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F8F3EC] transition-colors hover:bg-[#C17A60] hover:text-[#332E2B]"
            >
              Reserve a Table
            </a>
            <div className="flex flex-col gap-1 border-t border-[#344B3C]/14 pt-4 text-xs text-[#665E59]">
              <p className="font-medium text-[#332E2B]">
                {DEMO_CONTACT.addressLine1} · Chandigarh
              </p>
              <p className="tabular-nums">
                Tue–Sun · Café 11:30–16:30 · Dinner 18:00–23:30
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
