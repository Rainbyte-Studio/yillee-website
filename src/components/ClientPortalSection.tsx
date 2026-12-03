import React from 'react';
import { SiteContent } from '../i18n/content';

interface ClientPortalSectionProps {
  content: SiteContent;
}

export const ClientPortalSection: React.FC<ClientPortalSectionProps> = ({ content }) => {
  const { clientPortalSection } = content;

  return (
    <section
      id="client-portal"
      aria-labelledby="client-portal-heading"
      className="py-20 sm:py-28 border-t border-black/[0.08] dark:border-white/[0.09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF]">
            {clientPortalSection.eyebrow}
          </p>
          <h2
            id="client-portal-heading"
            className="mt-2 font-heading text-2xl sm:text-4xl font-semibold tracking-tight text-[#17181B] dark:text-[#F5F5F7]"
          >
            {clientPortalSection.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
            {clientPortalSection.intro}
          </p>
        </div>

        {/* Highlights + Factual Studio vs. Portal Responsibility Comparison */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 columns: The 5 highlighted distinctions */}
          <div className="lg:col-span-5 divide-y divide-black/[0.08] dark:divide-white/[0.09] border-y border-black/[0.08] dark:border-white/[0.09]">
            {clientPortalSection.highlights.map((item, idx) => (
              <div key={item.title} className="py-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-semibold text-[#0066DD] dark:text-[#64AAFF] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-heading text-base font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right 7 columns: Factual comparison of Studio Workspace vs. Invited Client Portal */}
          <div className="lg:col-span-7 space-y-6">
            {/* Studio Workspace Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1A1B1E] border border-black/[0.09] dark:border-white/[0.1]">
              <div className="pb-4 border-b border-black/[0.08] dark:border-white/[0.09]">
                <p className="text-xs font-semibold text-[#0066DD] dark:text-[#64AAFF]">
                  Internal view
                </p>
                <h3 className="mt-1 font-heading text-lg sm:text-xl font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                  {clientPortalSection.studioSideTitle}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#686C77] dark:text-[#8E93A0]">
                  {clientPortalSection.studioSideSubtitle}
                </p>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                {clientPortalSection.studioSideItems.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[#0066DD] dark:text-[#64AAFF] font-semibold shrink-0"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Invited Client Portal Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1A1B1E] border border-black/[0.09] dark:border-white/[0.1]">
              <div className="pb-4 border-b border-black/[0.08] dark:border-white/[0.09]">
                <p className="text-xs font-semibold text-[#0066DD] dark:text-[#64AAFF]">
                  Client-facing view (invitation-only)
                </p>
                <h3 className="mt-1 font-heading text-lg sm:text-xl font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                  {clientPortalSection.portalSideTitle}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#686C77] dark:text-[#8E93A0]">
                  {clientPortalSection.portalSideSubtitle}
                </p>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                {clientPortalSection.portalSideItems.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[#0066DD] dark:text-[#64AAFF] font-semibold shrink-0"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
