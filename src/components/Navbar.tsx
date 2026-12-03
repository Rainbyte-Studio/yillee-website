import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { ThemeMode } from '../hooks/useTheme';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavbarProps {
  content: SiteContent;
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ content, theme, onThemeChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: content.nav.features, href: '#features' },
    { label: content.nav.howItWorks, href: '#how-it-works' },
    { label: content.nav.clientPortal, href: '#client-portal' },
    { label: content.nav.faq, href: '#faq' },
  ];

  // Focus first item when mobile menu opens
  useEffect(() => {
    if (mobileMenuOpen) {
      const timer = window.setTimeout(() => {
        firstMenuLinkRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [mobileMenuOpen]);

  // Handle Escape key and click outside for mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 pt-2.5 pb-1">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0066DD] focus:text-white dark:focus:bg-[#0A84FF] focus:font-medium focus:text-sm"
      >
        {content.nav.skipToContent}
      </a>

      <div className="max-w-7xl mx-auto">
        <div className="liquid-glass rounded-2xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single text element, Pacifico Regular 400, monochrome, no icon/badge) */}
          <a
            href="#top"
            aria-label={content.nav.wordmarkAriaLabel}
            className="focus-ring yillee-wordmark text-2xl sm:text-[1.65rem] text-[#17181B] dark:text-[#F5F5F7] whitespace-nowrap shrink-0 rounded-md px-1"
          >
            {content.meta.productName}
          </a>

          {/* Zone 2: Primary Desktop Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4D55] dark:text-[#B9BDC7]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring py-1 hover:text-[#17181B] dark:hover:text-[#F5F5F7] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 rounded-sm"
              >
                {item.label}
              </a>
            ))}
            <a
              href={content.meta.crmSignInUrl}
              className="focus-ring py-1 text-[#17181B] dark:text-[#F5F5F7] hover:text-[#0066DD] dark:hover:text-[#64AAFF] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 rounded-sm"
            >
              {content.nav.signIn}
            </a>
          </nav>

          {/* Zone 3: Primary Action & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#early-access"
              className="focus-ring hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold bg-[#0066DD] hover:bg-[#0052B5] dark:bg-[#0A84FF] dark:hover:bg-[#3399FF] text-white transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.requestEarlyAccess}
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileMenuOpen ? content.nav.closeMenu : content.nav.openMenu}
              className="focus-ring md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#17181B] dark:text-[#F5F5F7] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown (Liquid Glass overlay surface) */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-menu"
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="false"
            aria-label="Mobile navigation"
            className="md:hidden mt-2 liquid-glass-menu rounded-2xl p-5"
          >
            <nav aria-label="Mobile primary" className="flex flex-col space-y-1">
              {navItems.map((item, idx) => (
                <a
                  key={item.href}
                  ref={idx === 0 ? firstMenuLinkRef : undefined}
                  href={item.href}
                  onClick={handleMobileLinkClick}
                  className="focus-ring px-3 py-2.5 rounded-lg text-base font-medium text-[#17181B] dark:text-[#F5F5F7] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={content.meta.crmSignInUrl}
                onClick={handleMobileLinkClick}
                className="focus-ring px-3 py-2.5 rounded-lg text-base font-medium text-[#0066DD] dark:text-[#64AAFF] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-colors"
              >
                {content.nav.signIn}
              </a>
            </nav>

            <div className="mt-4 pt-4 border-t border-black/[0.08] dark:border-white/[0.1] flex flex-col gap-4">
              <a
                href="#early-access"
                onClick={handleMobileLinkClick}
                className="focus-ring w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0066DD] hover:bg-[#0052B5] dark:bg-[#0A84FF] dark:hover:bg-[#3399FF] text-white transition-colors"
              >
                {content.nav.requestEarlyAccess}
              </a>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-xs font-medium text-[#4A4D55] dark:text-[#B9BDC7]">
                  {content.nav.themeLabel}
                </span>
                <ThemeSwitcher
                  theme={theme}
                  onChange={onThemeChange}
                  labels={content.nav}
                  variant="inline"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
