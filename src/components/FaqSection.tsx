import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SiteContent } from '../i18n/content';

interface FaqSectionProps {
  content: SiteContent;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ content }) => {
  const { faq } = content;
  // Open the first two questions by default for immediate zero-latency scannability
  const [openIds, setOpenIds] = useState<string[]>([
    faq.items[0]?.id ?? '',
    faq.items[1]?.id ?? '',
  ]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === faq.items.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(faq.items.map((item) => item.id));
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-28 border-t border-black/[0.08] dark:border-white/[0.09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 columns: FAQ Heading & Expand/Collapse control */}
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm font-semibold text-[#0066DD] dark:text-[#64AAFF]">
              {faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-[#17181B] dark:text-[#F5F5F7]"
            >
              {faq.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
              {faq.intro}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleToggleAll}
                className="focus-ring px-3.5 py-2 rounded-lg text-xs font-semibold text-[#17181B] dark:text-[#F5F5F7] bg-white dark:bg-[#1A1B1E] border border-black/[0.1] dark:border-white/[0.12] hover:border-[#0066DD] dark:hover:border-[#64AAFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {allExpanded ? faq.collapseAll : faq.expandAll}
              </button>
            </div>
          </div>

          {/* Right 8 columns: Accessible Accordion List */}
          <div className="lg:col-span-8 divide-y divide-black/[0.08] dark:divide-white/[0.09] border-y border-black/[0.08] dark:border-white/[0.09]">
            {faq.items.map((item) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="focus-ring w-full py-4 flex items-center justify-between gap-4 text-left font-heading text-base sm:text-lg font-semibold text-[#17181B] dark:text-[#F5F5F7] hover:text-[#0066DD] dark:hover:text-[#64AAFF] transition-colors cursor-pointer rounded-md"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 shrink-0 text-[#686C77] dark:text-[#8E93A0] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#0066DD] dark:text-[#64AAFF]' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className={isOpen ? 'pb-5 pr-6' : 'hidden'}
                  >
                    <p className="text-sm sm:text-base text-[#4A4D55] dark:text-[#B9BDC7] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
