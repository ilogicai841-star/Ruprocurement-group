import { TOOLS_ECOSYSTEM } from '../data/content';

export function ToolsMarquee() {
  return (
    <section
      aria-label="Ecosystems, compliance and procurement tools"
      className="border-b hairline-border bg-[#F9F9FB] py-8 sm:py-11"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="eyebrow-label text-center text-[#525866]">
          Ecosystems, Compliance &amp; Procurement Tools
        </p>
      </div>

      {/* Edge-faded typographic strip — zero pill boxes or icon circles */}
      <div className="marquee-wrapper marquee-mask mx-auto mt-6 sm:mt-7 max-w-6xl overflow-hidden">
        <div className="animate-marquee items-center">
          {[...TOOLS_ECOSYSTEM, ...TOOLS_ECOSYSTEM].map((tool, idx) => (
            <div
              key={`${tool.name}-${idx}`}
              aria-hidden={idx >= TOOLS_ECOSYSTEM.length}
              className="flex items-center shrink-0"
            >
              <div className="flex items-baseline gap-2 px-6 sm:px-8 whitespace-nowrap">
                <span className="font-display text-[12.5px] sm:text-[13.5px] font-semibold tracking-[-0.015em] text-[#0A224E]">
                  {tool.name}
                </span>
                <span className="text-[10.5px] sm:text-[11px] text-[#525866]">
                  {tool.category}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-[#0A224E]/12 shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
