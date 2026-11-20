import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppRoute } from '../utils/router';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (path: string, hash?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; path: string; hash?: string; matchType?: AppRoute['type'] }> = [
  { label: 'Workbench', path: '/', hash: 'workbench' },
  { label: 'Guides', path: '/', hash: 'guides', matchType: 'guide' },
  { label: 'Rate Check', path: '/', hash: 'rate-check' },
  { label: 'Glossary', path: '/ai-glossary/', matchType: 'glossary' },
  { label: 'About', path: '/about/', matchType: 'about' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="font-editorial text-xl font-semibold tracking-tight text-[#151D18] whitespace-nowrap shrink-0"
        >
          AI Freelance Kit
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4E5B53]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchType && currentRoute.type === item.matchType;
            const href = item.hash ? `/#${item.hash}` : item.path;
            return (
              <a
                key={item.label}
                href={href}
                onClick={(e) => handleNavClick(e, item.path, item.hash)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#2E6645]/60 ${
                  isActive ? 'text-[#151D18] underline decoration-[#2E6645]' : 'hover:text-[#151D18]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('/', 'workbench');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Try a prompt
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#151D18] hover:bg-[#ECEAE3] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E3E0D7] bg-[#F8F7F4] px-6 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const href = item.hash ? `/#${item.hash}` : item.path;
            return (
              <a
                key={item.label}
                href={href}
                onClick={(e) => handleNavClick(e, item.path, item.hash)}
                className="block py-2.5 text-base font-medium text-[#151D18] hover:text-[#2E6645] transition-colors"
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-[#E3E0D7]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('/', 'workbench');
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-[#F8F7F4] bg-[#143625] rounded-md hover:bg-[#1D4A33] transition-colors cursor-pointer"
            >
              Try a prompt
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
