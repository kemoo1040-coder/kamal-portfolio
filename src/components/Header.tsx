import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeaderProps {
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#creator', label: 'Creator' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
];

export function Header({ onOpenCv }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E2E2DD] bg-[#F6F6F4]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F6F6F4]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#"
          className="font-display shrink-0 text-lg font-bold tracking-tight whitespace-nowrap text-[#0D0D0F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87318]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 text-sm font-medium whitespace-nowrap text-[#58585E] transition-colors duration-150 hover:text-[#0D0D0F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87318]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenCv}
            className="shrink-0 cursor-pointer text-sm font-medium whitespace-nowrap text-[#58585E] transition-colors duration-150 hover:text-[#0D0D0F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87318]"
          >
            CV
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#0D0D0F] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-all duration-150 hover:bg-[#A87318] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87318] md:inline-flex"
          >
            <span>Let’s talk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#E2E2DD] bg-white text-[#0D0D0F] transition-colors hover:border-[#0D0D0F] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-b border-[#E2E2DD] bg-[#F6F6F4] px-5 pt-2 pb-5 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center border-b border-[#E2E2DD]/70 text-base font-medium text-[#0D0D0F]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenCv();
              }}
              className="flex min-h-11 cursor-pointer items-center border-b border-[#E2E2DD]/70 text-left text-base font-medium text-[#0D0D0F]"
            >
              View CV
            </button>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#0D0D0F] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>Let’s talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
