import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { MANDATES, type ServiceOption } from '../data/content';

interface MandatesSectionProps {
  onSelectMandate: (service: ServiceOption) => void;
}

export function MandatesSection({ onSelectMandate }: MandatesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="advisory" className="py-14 sm:py-24">
      <div id="mandates" className="mx-auto max-w-6xl px-5 sm:px-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="eyebrow-label text-[#2E5E8A]">
              Advisory &amp; Selected Mandates
            </p>
            <h2
              className="font-display mt-2.5 sm:mt-3 text-[clamp(1.7rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0A224E]"
              style={{ textWrap: 'balance' }}
            >
              Commercial discipline across every stage of procurement.
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] sm:text-[15px] leading-[1.6] text-[#525866]">
            Focused advisory practices tailored for high-stakes bids, complex
            agreements, and enterprise vendor portfolios.
          </p>
        </div>

        {/* Open architectural ledger — hairlines and whitespace instead of 3 floating rounded boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-b hairline-border divide-y lg:divide-y-0 lg:divide-x divide-[#0A224E]/[0.08]">
          {MANDATES.map((mandate) => {
            const isExpanded = expandedId === mandate.id;

            return (
              <article
                key={mandate.id}
                className="group relative flex flex-col justify-between py-7 sm:py-9 lg:px-8 first:lg:pl-0 last:lg:pr-0 transition-colors duration-200"
              >
                {/* Subtle gold hairline reveal along top edge on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-px h-[2px] origin-left scale-x-0 bg-[#2E5E8A] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />

                <div className="flex flex-col">
                  <div className="flex items-baseline justify-between gap-3 text-[12px]">
                    <span className="font-display font-semibold tabular-nums text-[#2E5E8A]">
                      {mandate.index}.
                    </span>
                    <span className="text-[#525866] font-medium">
                      {mandate.outcomeTag}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-[20px] sm:text-[21px] font-semibold tracking-[-0.02em] leading-[1.25] text-[#0A224E]">
                    {mandate.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#525866]">
                    {mandate.description}
                  </p>
                </div>

                <div className="mt-6 sm:mt-8 pt-4 border-t hairline-border">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : mandate.id)
                    }
                    aria-expanded={isExpanded}
                    className="flex min-h-[36px] w-full items-center justify-between text-[12.5px] font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                  >
                    <span>Core deliverables</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#2E5E8A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div className="mt-3 space-y-2 animate-fade-in">
                      {mandate.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#525866]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E5E8A]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                      <p className="pt-1.5 text-[12px] text-[#525866]/85 tabular-nums">
                        Typical cycle: {mandate.typicalTimeline}
                      </p>
                    </div>
                  )}

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onSelectMandate(mandate.serviceOption)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                    >
                      <span>Discuss this mandate</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
