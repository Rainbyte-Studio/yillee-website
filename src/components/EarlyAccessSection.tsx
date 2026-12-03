import React, { useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { SiteContent, buildEarlyAccessMailto } from '../i18n/content';

interface EarlyAccessSectionProps {
  content: SiteContent;
}

export const EarlyAccessSection: React.FC<EarlyAccessSectionProps> = ({ content }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedOutline, setCopiedOutline] = useState(false);

  const mailtoHref = buildEarlyAccessMailto(content);
  const { earlyAccess, meta } = content;

  const copyToClipboard = async (text: string, onSuccess: () => void) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        onSuccess();
        return;
      }
    } catch {
      // Fallback below
    }
    // Textarea fallback for environments restricting navigator.clipboard
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleCopyEmail = () => {
    copyToClipboard(meta.contactEmail, () => {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 3000);
    });
  };

  const handleCopyOutline = () => {
    const fullTemplate = `To: ${meta.contactEmail}\nSubject: ${earlyAccess.mailtoSubject}\n\n${earlyAccess.mailtoBodyTemplate}`;
    copyToClipboard(fullTemplate, () => {
      setCopiedOutline(true);
      window.setTimeout(() => setCopiedOutline(false), 3000);
    });
  };

  return (
    <section
      id="early-access"
      aria-labelledby="early-access-heading"
      className="py-20 sm:py-28 border-t border-black/[0.08] dark:border-white/[0.09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#1A1B1E] rounded-2xl border border-black/[0.1] dark:border-white/[0.12] p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 columns: Heading, invitation copy, primary mailto CTA, and copy-email fallback */}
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

              {/* Primary mailto action */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <a
                  href={mailtoHref}
                  className="focus-ring inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-[#0066DD] hover:bg-[#0052B5] dark:bg-[#0A84FF] dark:hover:bg-[#3399FF] text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{earlyAccess.primaryCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="focus-ring inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold bg-[#F7F7F8] dark:bg-[#141518] hover:bg-[#EFEFF2] dark:hover:bg-[#222429] text-[#17181B] dark:text-[#F5F5F7] border border-black/[0.09] dark:border-white/[0.12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#0066DD] dark:text-[#64AAFF]" aria-hidden="true" />
                      <span>{earlyAccess.copiedEmailConfirmation}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#4A4D55] dark:text-[#B9BDC7]" aria-hidden="true" />
                      <span>{earlyAccess.copyEmailButton}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Accessible live status region for screen readers */}
              <div aria-live="polite" className="sr-only">
                {copiedEmail ? earlyAccess.copiedEmailConfirmation : ''}
                {copiedOutline ? earlyAccess.copiedTemplateConfirmation : ''}
              </div>

              {/* Explicit notice that action opens email application */}
              <p className="mt-4 text-xs sm:text-sm text-[#686C77] dark:text-[#8E93A0] leading-relaxed">
                {earlyAccess.emailClientNotice}
              </p>

              {/* Direct visible email address */}
              <div className="mt-6 pt-6 border-t border-black/[0.08] dark:border-white/[0.09] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="text-[#4A4D55] dark:text-[#B9BDC7]">
                  {earlyAccess.directEmailLabel}
                </span>
                <a
                  href={`mailto:${meta.contactEmail}`}
                  className="focus-ring font-semibold text-[#0066DD] dark:text-[#64AAFF] underline-offset-4 hover:underline rounded-sm"
                >
                  {meta.contactEmail}
                </a>
              </div>
            </div>

            {/* Right 5 columns: Suggested email body preview (read-only reference + copy outline button) */}
            <div className="lg:col-span-5 bg-[#F7F7F8] dark:bg-[#141518] rounded-xl border border-black/[0.08] dark:border-white/[0.09] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/[0.08] dark:border-white/[0.09]">
                <h3 className="font-heading text-xs sm:text-sm font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                  {earlyAccess.suggestedFieldsHeading}
                </h3>
                <button
                  type="button"
                  onClick={handleCopyOutline}
                  className="focus-ring inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-[#0066DD] dark:text-[#64AAFF] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedOutline ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{earlyAccess.copiedTemplateConfirmation}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{earlyAccess.copyTemplateButton}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 space-y-2 text-xs text-[#686C77] dark:text-[#8E93A0]">
                <div>
                  <span className="font-semibold text-[#17181B] dark:text-[#F5F5F7]">To:</span>{' '}
                  {meta.contactEmail}
                </div>
                <div>
                  <span className="font-semibold text-[#17181B] dark:text-[#F5F5F7]">Subject:</span>{' '}
                  {earlyAccess.mailtoSubject}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2.5 text-xs sm:text-sm font-medium text-[#17181B] dark:text-[#F5F5F7]">
                {earlyAccess.suggestedFields.map((field) => (
                  <div key={field} className="py-1 border-b border-dashed border-black/[0.08] dark:border-white/[0.08] last:border-b-0">
                    {field}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
