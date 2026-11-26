import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DEMO_CONTACT } from '../data/restaurantData';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Our Story', href: '#our-story', id: 'our-story' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Experiences', href: '#experiences', id: 'experiences' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const navBg =
    isScrolled || mobileOpen
      ? 'bg-[#FAF7F2]/96 backdrop-blur-md border-b border-[#191715]/10 text-[#191715]'
      : 'bg-gradient-to-b from-[#141210]/65 via-[#141210]/25 to-transparent text-[#FAF7F2]';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${navBg}`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 lg:h-[76px] lg:px-10">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-editorial text-2xl font-medium tracking-[0.22em] uppercase whitespace-nowrap shrink-0 lg:text-[26px]"
        >
          NOOR
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`group relative py-1.5 text-[13px] font-medium tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isScrolled
                    ? isActive
                      ? 'text-[#191715]'
                      : 'text-[#635D56] hover:text-[#191715]'
                    : isActive
                      ? 'text-[#FAF7F2]'
                      : 'text-[#FAF7F2]/80 hover:text-[#FAF7F2]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1px] origin-left transition-transform duration-200 ${
                    isScrolled ? 'bg-[#B0673E]' : 'bg-[#FAF7F2]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservations"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isScrolled || mobileOpen
                ? 'bg-[#191715] text-[#FAF7F2] hover:bg-[#B0673E]'
                : 'border border-[#FAF7F2]/55 bg-[#191715]/25 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#191715]'
            }`}
          >
            Reservations
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Editorial Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="flex min-h-[calc(100dvh-4rem)] flex-col justify-between border-t border-[#191715]/10 bg-[#FAF7F2] px-6 pb-8 pt-4 text-[#191715] lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[52px] items-baseline justify-between border-b border-[#191715]/10 py-3.5 transition-colors hover:text-[#B0673E]"
              >
                <span className="font-editorial text-[26px] font-normal">
                  {link.label}
                </span>
                <span className="font-editorial text-xs tabular-nums text-[#635D56]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-6">
            <a
              href="#reservations"
              onClick={handleLinkClick}
              className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#191715] px-6 py-3 text-sm font-medium tracking-[0.06em] text-[#FAF7F2] transition-colors hover:bg-[#B0673E]"
            >
              Reserve a Table
            </a>
            <div className="flex flex-col gap-1 border-t border-[#191715]/10 pt-4 text-xs text-[#635D56]">
              <p className="font-medium text-[#191715]">
                {DEMO_CONTACT.addressLine1} · Chandigarh (Demo)
              </p>
              <p className="tabular-nums">
                Tue–Sun · Lunch 12:30–15:30 · Dinner 18:30–23:30
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
