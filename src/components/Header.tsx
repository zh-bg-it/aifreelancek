import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onJumpToWorkbench: () => void;
}

const NAV_LINKS = [
  { label: 'Workbench', href: '#workbench' },
  { label: 'Guides', href: '#guides' },
  { label: 'Case Study', href: '#case-study' },
  { label: 'Rate Check', href: '#rate-check' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ onJumpToWorkbench }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E3E0D7]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl font-semibold tracking-tight text-[#151D18] whitespace-nowrap shrink-0"
        >
          AI Freelance Kit
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4E5B53]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#151D18] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#2E6645]/60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToWorkbench}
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
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-base font-medium text-[#151D18] hover:text-[#2E6645] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#E3E0D7]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJumpToWorkbench();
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
