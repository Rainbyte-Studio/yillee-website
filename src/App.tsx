/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { getContent } from './i18n/content';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { FeatureSections } from './components/FeatureSections';
import { ClientPortalSection } from './components/ClientPortalSection';
import { EarlyAccessSection } from './components/EarlyAccessSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const content = getContent('en');
  const { theme, setTheme } = useTheme();

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F7F8] text-[#17181B] dark:bg-[#101113] dark:text-[#F5F5F7]">
      {/* Floating Top Navigation */}
      <Navbar content={content} theme={theme} onThemeChange={setTheme} />

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              {/* Restrained Private Beta Kicker (unboxed clean typography) */}
              <p className="text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF] tracking-tight">
                {content.hero.betaKicker}
              </p>

              {/* Main Hero Heading */}
              <h1
                id="hero-heading"
                className="mt-3 font-heading text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold tracking-tight leading-[1.08] text-[#17181B] dark:text-[#F5F5F7]"
              >
                {content.hero.heading}
              </h1>

              {/* Supporting Copy */}
              <p className="mt-5 text-lg sm:text-xl text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed max-w-2xl">
                {content.hero.supportingCopy}
              </p>

              {/* Primary and Secondary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#early-access"
                  className="focus-ring inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-[#0066DD] hover:bg-[#0052B5] dark:bg-[#0A84FF] dark:hover:bg-[#3399FF] text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {content.hero.primaryCta}
                </a>

                <a
                  href="#features"
                  className="focus-ring inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-white dark:bg-[#1A1B1E] hover:bg-[#EFEFF2] dark:hover:bg-[#222429] text-[#17181B] dark:text-[#F5F5F7] border border-black/[0.1] dark:border-white/[0.12] transition-colors whitespace-nowrap shrink-0"
                >
                  {content.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Factual Workspace Scope Summary (Editorial 4-pillar overview) */}
            <div className="mt-14 sm:mt-16 pt-8 border-t border-black/[0.08] dark:border-white/[0.09]">
              <p className="text-xs font-semibold text-[#686C77] dark:text-[#8E93A0] tracking-wide">
                {content.hero.scopeSummaryLabel}
              </p>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {content.hero.scopePillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-2xl bg-white dark:bg-[#1A1B1E] border border-black/[0.08] dark:border-white/[0.09]"
                  >
                    <dt className="font-heading text-base font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                      {pillar.title}
                    </dt>
                    <dd className="mt-2 text-xs sm:text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                      {pillar.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Core Value Section: Practical Problems Addressed */}
        <section
          aria-labelledby="core-value-heading"
          className="py-20 sm:py-28 border-t border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#1A1B1E]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 4 columns: Section introduction */}
              <div className="lg:col-span-4">
                <p className="text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF]">
                  {content.coreValue.eyebrow}
                </p>
                <h2
                  id="core-value-heading"
                  className="mt-2 font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-[#17181B] dark:text-[#F5F5F7]"
                >
                  {content.coreValue.heading}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                  {content.coreValue.intro}
                </p>
              </div>

              {/* Right 8 columns: Editorial problem -> resolution ledger */}
              <div className="lg:col-span-8 divide-y divide-black/[0.08] dark:divide-white/[0.09] border-y border-black/[0.08] dark:border-white/[0.09]">
                {content.coreValue.problems.map((item) => (
                  <div
                    key={item.index}
                    className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                  >
                    <div className="md:col-span-5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold text-[#0066DD] dark:text-[#64AAFF] tabular-nums">
                          {item.index}.
                        </span>
                        <h3 className="font-heading text-base sm:text-lg font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-[#686C77] dark:text-[#8E93A0] leading-relaxed">
                        {item.problem}
                      </p>
                    </div>

                    <div className="md:col-span-7 md:pl-6 md:border-l border-black/[0.07] dark:border-white/[0.08]">
                      <div className="text-xs font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                        How Yillee organizes it
                      </div>
                      <p className="mt-1 text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                        {item.resolution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Feature Sections (6 domains + Beta statement) */}
        <FeatureSections content={content} />

        {/* How It Works Section (4-step workflow + Studio control principle) */}
        <section
          id="how-it-works"
          aria-labelledby="how-it-works-heading"
          className="py-20 sm:py-28 border-t border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#1A1B1E]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF]">
                {content.howItWorks.eyebrow}
              </p>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-heading text-2xl sm:text-4xl font-semibold tracking-tight text-[#17181B] dark:text-[#F5F5F7]"
              >
                {content.howItWorks.heading}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                {content.howItWorks.intro}
              </p>
            </div>

            {/* 4-Step Editorial Workflow */}
            <ol className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {content.howItWorks.steps.map((step) => (
                <li
                  key={step.stepNumber}
                  className="flex flex-col justify-between p-6 rounded-2xl bg-[#F7F7F8] dark:bg-[#141518] border border-black/[0.08] dark:border-white/[0.09]"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#0066DD] dark:text-[#64AAFF] tabular-nums">
                      {step.stepNumber}
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-black/[0.07] dark:border-white/[0.08] text-xs text-[#686C77] dark:text-[#8E93A0] leading-relaxed">
                    {step.studioControlNote}
                  </p>
                </li>
              ))}
            </ol>

            {/* Studio Control Callout */}
            <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#F7F7F8] dark:bg-[#141518] border border-black/[0.08] dark:border-white/[0.09] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <h3 className="font-heading text-base sm:text-lg font-semibold text-[#17181B] dark:text-[#F5F5F7]">
                  {content.howItWorks.studioControlBannerTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                  {content.howItWorks.studioControlBannerBody}
                </p>
              </div>
              <div className="shrink-0">
                <a
                  href="#early-access"
                  className="focus-ring inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#0066DD] hover:bg-[#0052B5] dark:bg-[#0A84FF] dark:hover:bg-[#3399FF] text-white transition-colors whitespace-nowrap"
                >
                  {content.nav.requestEarlyAccess}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Client Portal Section */}
        <ClientPortalSection content={content} />

        {/* Private Beta / Waitlist Section */}
        <EarlyAccessSection content={content} />

        {/* FAQ Section */}
        <FaqSection content={content} />
      </main>

      {/* Footer & Legal Links */}
      <Footer content={content} theme={theme} onThemeChange={setTheme} />
    </div>
  );
}
