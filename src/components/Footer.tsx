import React from 'react';
import { SiteContent } from '../i18n/content';
import { ThemeMode } from '../hooks/useTheme';
import { ThemeSwitcher } from './ThemeSwitcher';

interface FooterProps {
  content: SiteContent;
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ content, theme, onThemeChange }) => {
  const { footer, meta, nav } = content;

  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#1A1B1E] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-black/[0.08] dark:border-white/[0.09]">
          {/* Col 1–5: Wordmark, Creator, Contact */}
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label={nav.wordmarkAriaLabel}
              className="focus-ring yillee-wordmark text-2xl text-[#17181B] dark:text-[#F5F5F7] rounded-md px-0.5"
            >
              {meta.productName}
            </a>

            <p className="mt-3 text-sm font-medium text-[#17181B] dark:text-[#F5F5F7]">
              {footer.builtBy}
            </p>
            <p className="mt-1 text-xs text-[#686C77] dark:text-[#8E93A0]">
              {footer.countryLine}
            </p>

            <div className="mt-4 text-sm">
              <span className="text-[#686C77] dark:text-[#8E93A0]">{footer.contactLabel}: </span>
              <a
                href={`mailto:${meta.contactEmail}`}
                className="focus-ring font-medium text-[#0066DD] dark:text-[#64AAFF] underline-offset-4 hover:underline rounded-sm"
              >
                {meta.contactEmail}
              </a>
            </div>
          </div>

          {/* Col 6–8: On this page */}
          <div className="md:col-span-3">
            <h2 className="font-heading text-xs font-semibold text-[#17181B] dark:text-[#F5F5F7]">
              {footer.navigationHeading}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7]">
              <li>
                <a
                  href="#features"
                  className="focus-ring hover:text-[#17181B] dark:hover:text-[#F5F5F7] underline-offset-4 hover:underline rounded-sm"
                >
                  {nav.features}
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="focus-ring hover:text-[#17181B] dark:hover:text-[#F5F5F7] underline-offset-4 hover:underline rounded-sm"
                >
                  {nav.howItWorks}
                </a>
              </li>
              <li>
                <a
                  href="#client-portal"
                  className="focus-ring hover:text-[#17181B] dark:hover:text-[#F5F5F7] underline-offset-4 hover:underline rounded-sm"
                >
                  {nav.clientPortal}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="focus-ring hover:text-[#17181B] dark:hover:text-[#F5F5F7] underline-offset-4 hover:underline rounded-sm"
                >
                  {nav.faq}
                </a>
              </li>
              <li>
                <a
                  href="#early-access"
                  className="focus-ring hover:text-[#17181B] dark:hover:text-[#F5F5F7] underline-offset-4 hover:underline rounded-sm"
                >
                  {nav.requestEarlyAccess}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 9–12: Application & Legal Links */}
          <div className="md:col-span-4">
            <h2 className="font-heading text-xs font-semibold text-[#17181B] dark:text-[#F5F5F7]">
              {footer.legalHeading}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7]">
              <li>
                <a
                  href={meta.crmSignInUrl}
                  className="focus-ring hover:text-[#0066DD] dark:hover:text-[#64AAFF] underline-offset-4 hover:underline rounded-sm"
                >
                  {footer.signIn}
                </a>
              </li>
              <li>
                <a
                  href={meta.supportUrl}
                  className="focus-ring hover:text-[#0066DD] dark:hover:text-[#64AAFF] underline-offset-4 hover:underline rounded-sm"
                >
                  {footer.support}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a
                  href={meta.privacyUrl}
                  className="focus-ring hover:text-[#0066DD] dark:hover:text-[#64AAFF] underline-offset-4 hover:underline rounded-sm"
                >
                  {footer.privacyPolicy}
                </a>
                <span className="text-xs text-[#686C77] dark:text-[#8E93A0]">
                  ({footer.draftBadge})
                </span>
              </li>
              <li className="flex items-center gap-2">
                <a
                  href={meta.termsUrl}
                  className="focus-ring hover:text-[#0066DD] dark:hover:text-[#64AAFF] underline-offset-4 hover:underline rounded-sm"
                >
                  {footer.termsOfService}
                </a>
                <span className="text-xs text-[#686C77] dark:text-[#8E93A0]">
                  ({footer.draftBadge})
                </span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-[#686C77] dark:text-[#8E93A0]">
              {meta.legalDraftNotice}
            </p>
          </div>
        </div>

        {/* Bottom bar: Copyright, Beta notice, and Theme Switcher */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[#686C77] dark:text-[#8E93A0] space-y-1">
            <p>{footer.copyright}</p>
            <p>{meta.betaNotice}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#686C77] dark:text-[#8E93A0]">
              {nav.themeLabel}:
            </span>
            <ThemeSwitcher
              theme={theme}
              onChange={onThemeChange}
              labels={nav}
              variant="inline"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
