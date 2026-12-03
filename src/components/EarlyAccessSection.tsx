import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteContent } from '../i18n/content';

interface EarlyAccessSectionProps {
  content: SiteContent;
}

/**
 * Private beta / waitlist section. "Join the waitlist" sends people to the app's own
 * sign-up (app.yillee.com), where new studios request access during setup and are
 * approved by an operator. This website does not collect or store any request.
 */
export const EarlyAccessSection: React.FC<EarlyAccessSectionProps> = ({ content }) => {
  const { earlyAccess, meta } = content;

  return (
    <section
      id="early-access"
      aria-labelledby="early-access-heading"
      className="py-20 sm:py-28 border-t border-black/[0.08] dark:border-white/[0.09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#1A1B1E] rounded-2xl border border-black/[0.1] dark:border-white/[0.12] p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 columns: heading, copy and the waitlist CTA */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF]">
                {earlyAccess.eyebrow} · {meta.creator}
              </p>
              <h2
                id="early-access-heading"
                className="mt-2 font-heading text-2xl sm:text-4xl font-semibold tracking-tight text-[#17181B] dark:text-[#F5F5F7]"
              >
                {earlyAccess.heading}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                {earlyAccess.supportingText}
              </p>

              <div className="mt-8">
                <a
                  href={meta.waitlistSignUpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-[#0066DD] hover:bg-[#0052B5] dark:bg-[#0A84FF] dark:hover:bg-[#3399FF] text-white transition-colors whitespace-nowrap"
                >
                  <span>{earlyAccess.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#686C77] dark:text-[#8E93A0] leading-relaxed">
                {earlyAccess.ctaNotice}
              </p>

              <div className="mt-6 pt-6 border-t border-black/[0.08] dark:border-white/[0.09] space-y-2 text-sm">
                <p className="text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">{earlyAccess.invitedNote}</p>
                <p className="text-[#4A4D55] dark:text-[#B9BDC7]">
                  {earlyAccess.questionsLabel}{' '}
                  <a
                    href={`mailto:${meta.contactEmail}`}
                    className="focus-ring font-semibold text-[#0066DD] dark:text-[#64AAFF] underline-offset-4 hover:underline rounded-sm"
                  >
                    {meta.contactEmail}
                  </a>
                </p>
              </div>
            </div>

            {/* Right 5 columns: how the waitlist works */}
            <div className="lg:col-span-5 bg-[#F7F7F8] dark:bg-[#141518] rounded-xl border border-black/[0.08] dark:border-white/[0.09] p-5 sm:p-6">
              <h3 className="font-heading text-sm font-semibold text-[#17181B] dark:text-[#F5F5F7] pb-3 border-b border-black/[0.08] dark:border-white/[0.09]">
                {earlyAccess.stepsHeading}
              </h3>
              <ol className="mt-4 space-y-4">
                {earlyAccess.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="shrink-0 w-6 h-6 rounded-full bg-[#0066DD]/10 dark:bg-[#64AAFF]/15 text-[#0066DD] dark:text-[#64AAFF] text-xs font-semibold inline-flex items-center justify-center"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#17181B] dark:text-[#F5F5F7]">{step.title}</div>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#686C77] dark:text-[#8E93A0] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
