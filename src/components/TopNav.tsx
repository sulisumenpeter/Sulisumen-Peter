import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface TopNavProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'websites', label: 'Websites', href: '/websites/' },
  { id: 'impact', label: 'Impact', href: '#impact' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function TopNav({ activeSection }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E6E0D6]/80 sm:rounded-t-[26px]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-base sm:text-lg font-extrabold tracking-[0.04em] text-[#141A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EE4D2B]"
        >
          {PROFILE.brandWordmark}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EE4D2B] ${
                  isActive
                    ? 'text-[#141A17]'
                    : 'text-[#5D6963] hover:text-[#141A17]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EE4D2B] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#collaborate"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase text-white bg-[#EE4D2B] hover:bg-[#D83E1E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112F27]"
          >
            Explore Solutions
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#141A17] hover:bg-[#E4F0EA] transition-colors focus-visible:outline-2 focus-visible:outline-[#EE4D2B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden border-t border-[#E6E0D6] bg-[#FAF7F2] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E4F0EA] text-[#112F27] font-semibold'
                      : 'text-[#36403B] hover:bg-[#F3EFE7]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-[0.06em] uppercase text-white bg-[#EE4D2B] hover:bg-[#D83E1E] rounded-md transition-colors"
            >
              Explore Solutions
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
