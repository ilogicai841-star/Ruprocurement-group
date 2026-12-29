import { GOVERNANCE_FRAMEWORKS } from '../data/content';
import { useRegion } from '../context/RegionContext';
import { UK_GOVERNANCE_FRAMEWORKS } from '../data/ukContent';

export function GovernanceStrip() {
  const { isUK } = useRegion();
  const frameworks = isUK ? UK_GOVERNANCE_FRAMEWORKS : GOVERNANCE_FRAMEWORKS;

  return (
    <section
      aria-label="Standards, codes, and contract frameworks"
      className="border-t hairline-border bg-white py-9 sm:py-11"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <p className="eyebrow-label text-center text-[10px] text-[#525866]">
          {isUK
            ? 'UK Standards, Frameworks & Governance Alignment'
            : 'Standards, Codes & Governance Alignment'}
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-6 items-center">
          {frameworks.map((fw, idx) => (
            <div
              key={fw.code}
              className={`flex flex-col items-center text-center ${
                idx === frameworks.length - 1
                  ? 'col-span-2 sm:col-span-1'
                  : ''
              }`}
            >
              <span className="font-display text-[13.5px] sm:text-[14px] font-bold tracking-[-0.02em] text-[#0A224E]/85">
                {fw.code}
              </span>
              <span className="mt-0.5 text-[10.5px] font-medium text-[#525866]">
                {fw.name}
              </span>
              <span className="mt-0.5 text-[10px] text-[#525866]/75">
                {fw.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
