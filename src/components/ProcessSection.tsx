import { PROCESS_STEPS } from '../data/content';
import { useRegion } from '../context/RegionContext';
import { UK_PROCESS_STEPS } from '../data/ukContent';
import { SectionRule } from './SubpageHeader';

export function ProcessSection() {
  const { isUK } = useRegion();
  const steps = isUK ? UK_PROCESS_STEPS : PROCESS_STEPS;

  return (
    <section
      id="process"
      className="bg-[#F6F7F9] py-16 sm:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <SectionRule title={isUK ? 'How We Work' : 'Our Process'} />
          <p className="mt-3.5 text-[13.5px] sm:text-[14px] leading-[1.68] text-[#525866]">
            {isUK
              ? 'Three structured stages guiding UK bids from tender pack review through contract mobilisation.'
              : 'Three structured phases taking your team cleanly from initial brief through signed execution.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-[16px] bg-white p-7 border hairline-border"
            >
              <span className="font-display text-[12px] font-semibold tracking-[0.04em] text-[#2E5E8A] tabular-nums">
                {step.number}
              </span>
              <h3 className="font-display mt-2.5 text-[17px] font-bold tracking-[-0.015em] text-[#0A224E]">
                {step.title}
              </h3>
              <p className="mt-2 text-[13px] font-medium text-[#111317]">
                {step.summary}
              </p>
              <p className="mt-2 text-[13px] leading-[1.64] text-[#525866]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
