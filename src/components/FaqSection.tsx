import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { ADVISORY_FAQS } from '../data/content';
import { useRegion } from '../context/RegionContext';
import { UK_ADVISORY_FAQS } from '../data/ukContent';
import { SectionRule } from './SubpageHeader';

export function FaqSection() {
  const { isUK } = useRegion();
  const faqs = isUK ? UK_ADVISORY_FAQS : ADVISORY_FAQS;
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  useEffect(() => {
    setOpenId(faqs[0].id);
  }, [isUK, faqs]);

  return (
    <section
      id="faq"
      className="bg-white py-16 sm:py-22 scroll-mt-20"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <SectionRule title="Frequently Asked Questions" />
          <p className="mt-3.5 text-[13.5px] sm:text-[14px] leading-[1.68] text-[#525866]">
            {isUK
              ? 'Clear answers around UK framework tenders, JCT/NEC4 reviews, turnaround times, and confidentiality.'
              : 'Clear expectations around turnaround times, scheme submissions, and commercial confidentiality.'}
          </p>
        </div>

        <div className="border-t border-b hairline-border divide-y divide-[#0A224E]/[0.08]">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                >
                  <span className="font-display text-[15.5px] sm:text-[16.5px] font-semibold tracking-[-0.015em] text-[#0A224E]">
                    {item.question}
                  </span>
                  <Plus
                    className={`h-4 w-4 shrink-0 text-[#2E5E8A] transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 pr-8 animate-fade-in">
                    <p className="text-[13.5px] leading-[1.7] text-[#525866]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
