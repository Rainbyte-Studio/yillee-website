import React from 'react';
import { SiteContent } from '../i18n/content';

interface FeatureSectionsProps {
  content: SiteContent;
}

export const FeatureSections: React.FC<FeatureSectionsProps> = ({ content }) => {
  const { sections } = content.features;

  const primaryDomains = [
    sections.clientsAssets,
    sections.quotesProjects,
    sections.servicesRenewals,
    sections.billingExpenses,
    sections.supportRequests,
    sections.clientPortal,
  ];

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-20 sm:py-28 border-t border-black/[0.08] dark:border-white/[0.09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF]">
            {content.features.eyebrow}
          </p>
          <h2
            id="features-heading"
            className="mt-2 font-heading text-2xl sm:text-4xl font-semibold tracking-tight text-[#17181B] dark:text-[#F5F5F7]"
          >
            {content.features.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
            {content.features.intro}
          </p>
          <p className="mt-3 text-xs sm:text-sm text-[#686C77] dark:text-[#8E93A0]">
            {content.features.betaStatement}
          </p>
        </div>

        {/* 6 Capability Domains in a clean, factual two-column editorial grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {primaryDomains.map((domain) => {
            const hasOperationalNote = 'operationalNote' in domain && Boolean(domain.operationalNote);
            const isClientPortal = domain.index === sections.clientPortal.index;

            return (
              <div
                key={domain.index}
                className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1A1B1E] border border-black/[0.08] dark:border-white/[0.09]"
              >
                <div>
                  <div className="text-xs font-semibold text-[#0066DD] dark:text-[#64AAFF] tabular-nums">
                    {domain.index}. Capability
                  </div>
                  <h3 className="mt-1.5 font-heading text-xl sm:text-2xl font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base font-medium text-[#17181B] dark:text-[#F5F5F7] leading-relaxed">
                    {domain.lead}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                    {domain.details.map((item) => (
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

                {hasOperationalNote && (
                  <div className="mt-6 pt-4 border-t border-black/[0.08] dark:border-white/[0.09]">
                    <p className="text-xs text-[#686C77] dark:text-[#8E93A0] leading-relaxed">
                      {(domain as { operationalNote: string }).operationalNote}
                    </p>
                  </div>
                )}

                {isClientPortal && (
                  <div className="mt-6 pt-4 border-t border-black/[0.08] dark:border-white/[0.09]">
                    <a
                      href="#client-portal"
                      className="focus-ring inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF] hover:underline underline-offset-4 rounded-sm"
                    >
                      <span>See how Studio Workspace and Client Portal views compare</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
