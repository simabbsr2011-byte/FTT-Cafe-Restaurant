import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS } from '../data/siteData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-amber-500/15 bg-[#0F0A07]/95 py-3 shadow-luxury backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0C0806]/85 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Brand Logo */}
        <a
          href="#home"
          className="group flex items-center focus:outline-none"
          aria-label={BRAND_CONFIG.name}
        >
          <img
            src={BRAND_CONFIG.logoPath}
            alt={BRAND_CONFIG.name}
            className="h-11 w-auto object-contain drop-shadow-[0_4px_14px_rgba(232,139,30,0.28)] transition-transform duration-300 group-hover:scale-105 sm:h-14 lg:h-16"
          />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium tracking-wide text-[#FBF7F2]/85 transition-colors hover:text-[#F5A623] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#E88B1E] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#reservations"
            className="hidden rounded-full bg-[#E88B1E] px-5 py-2.5 text-sm font-semibold text-[#120B07] shadow-md transition-all duration-300 hover:bg-[#F5A623] hover:shadow-amber-500/25 sm:inline-flex"
          >
            Book a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FBF7F2] transition hover:border-amber-400/50 hover:text-amber-400 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-amber-500/15 bg-[#120C08]/98 px-6 pb-6 pt-4 backdrop-blur-lg lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-[#FBF7F2]/90 transition hover:bg-white/5 hover:text-[#F5A623]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reservations"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#E88B1E] px-5 py-3 text-sm font-semibold text-[#120B07] transition hover:bg-[#F5A623]"
            >
              Book a Table
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
