import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BRAND_PARTNERS,
  MANDATES,
  SECTOR_SHOWCASE,
  type NavRoute,
  type OfficialProofDoc,
  type ServiceOption,
} from '../data/content';
import { AdvisorySpotlight } from '../components/AdvisorySpotlight';
import { ClientLogo } from '../components/ClientLogo';
import { FaqSection } from '../components/FaqSection';
import { Hero } from '../components/Hero';
import { PackagesSection } from '../components/PackagesSection';
import { ProcessSection } from '../components/ProcessSection';
import { ResultsSection } from '../components/ResultsSection';
import { ToolsMarquee } from '../components/ToolsMarquee';
import { UkClientLogo } from '../components/UkClientLogo';
import { useRegion } from '../context/RegionContext';
import {
  UK_BRAND_PARTNERS,
  UK_MANDATES,
  UK_MANDATE_COPY,
  UK_SECTOR_SHOWCASE,
} from '../data/ukContent';

interface HomePageProps {
  onNavigate: (route: NavRoute, params?: Record<string, string>) => void;
  onOpenBrief: (service?: ServiceOption) => void;
  onOpenProof: (proofId: OfficialProofDoc['id']) => void;
}

export function HomePage({
  onNavigate,
  onOpenBrief,
  onOpenProof,
}: HomePageProps) {
  const { isUK } = useRegion();
  const mandates = isUK ? UK_MANDATES : MANDATES;
  const sectors = isUK ? UK_SECTOR_SHOWCASE : SECTOR_SHOWCASE;

  const resultsBlock = (
    <ResultsSection
      onOpenProof={onOpenProof}
      onOpenBrief={onOpenBrief}
      onBrowseSamples={() => onNavigate('/results', { focus: 'samples' })}
    />
  );

  return (
    <div className="animate-fade-in">
      {/* 1. Benefit-Led Hero with 15-min call CTA, WhatsApp & phone */}
      <Hero
        onOpenBrief={() => onOpenBrief('Tender Advisory')}
        onViewProof={() =>
          document
            .getElementById('official-proofs')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      />

      {/* 2. Ecosystems & Compliance Marquee */}
      <ToolsMarquee />

      {/* 3. Clear Paid Packages & Prices (strictly separated by market) */}
      <PackagesSection onBookCall={() => onOpenBrief('Tender Advisory')} />

      {/* 4. On Australia root site, show NSW Official Proof directly after packages */}
      {!isUK && resultsBlock}

      {/* 5. Mission Statement Strip — Calm Editorial Thesis */}
      <section
        aria-label="Our mandate"
        className="border-t hairline-border bg-white py-16 sm:py-22"
      >
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <p className="eyebrow-label text-[#2E5E8A]">
            {isUK ? UK_MANDATE_COPY.eyebrow : 'Our Mandate'}
          </p>
          <p
            className="font-display mt-3.5 text-[clamp(1.15rem,2vw,1.58rem)] font-semibold tracking-[-0.022em] leading-[1.35] text-[#0A224E]"
            style={{ textWrap: 'balance' }}
          >
            {isUK
              ? UK_MANDATE_COPY.headline
              : 'We bridge commercial discipline and competitive tendering—turning complex briefs into compliant, defensible awards.'}
          </p>
          <p className="mx-auto mt-3.5 max-w-2xl text-[12.5px] sm:text-[13.5px] leading-[1.68] text-[#525866]">
            {isUK
              ? UK_MANDATE_COPY.body
              : 'Working directly with owners, directors, and estimators across NSW and national markets, our team of tender, contract, and procurement specialists brings structured governance from initial prequalification and RFP strategy through balanced contract execution.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/firm')}
            className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
          >
            <span>Discover More</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 6. Interactive Wide-Banner 2-Pillar Spotlight */}
      <AdvisorySpotlight onNavigate={onNavigate} />

      {/* 7. Editorial Capabilities Index — Spacious Full-Width Rows */}
      <section className="border-t hairline-border bg-[#F9F9FB] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-[#2E5E8A]">Advisory Practices</p>
              <h2
                className="font-display mt-2.5 text-[clamp(1.42rem,2.5vw,2.15rem)] font-bold tracking-[-0.028em] leading-[1.14] text-[#0A224E]"
                style={{ textWrap: 'balance' }}
              >
                Structured procurement built for high&#8209;stakes decisions.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/advisory')}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>View all capabilities</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="border-t border-b hairline-border divide-y divide-[#0A224E]/[0.08]">
            {mandates.map((mandate) => (
              <button
                key={mandate.id}
                type="button"
                onClick={() =>
                  onNavigate('/advisory', { practice: mandate.id })
                }
                className="group grid w-full grid-cols-1 md:grid-cols-12 items-start md:items-center gap-3 md:gap-8 py-6 sm:py-7 text-left transition-colors hover:bg-white/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2E5E8A]"
              >
                <span className="md:col-span-1 font-display text-[11.5px] font-semibold text-[#2E5E8A] tabular-nums">
                  {mandate.index}
                </span>
                <span className="md:col-span-4 font-display text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#0A224E] group-hover:translate-x-0.5 transition-transform duration-200">
                  {mandate.title}
                </span>
                <span className="md:col-span-5 text-[12.5px] leading-[1.6] text-[#525866]">
                  {mandate.description}
                </span>
                <span className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors">
                    <span>Explore</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Sector Experience Strip */}
      <section className="border-t hairline-border bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-xl">
              <p className="eyebrow-label text-[#2E5E8A]">Sector Experience</p>
              <h2
                className="font-display mt-2.5 text-[clamp(1.38rem,2.4vw,2.05rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0A224E]"
                style={{ textWrap: 'balance' }}
              >
                Commercial insight grounded in the sectors we advise.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/brands')}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>Explore sector brands</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sectors.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() =>
                  sector.sectorKey === 'all'
                    ? onNavigate('/advisory')
                    : onNavigate('/brands', { sector: sector.sectorKey })
                }
                className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
              >
                <div className="w-full overflow-hidden aspect-[4/3] bg-[#EEF0F4]">
                  <img
                    src={sector.image}
                    alt={sector.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 border-t border-[#2E5E8A]/60 pt-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.015em] text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors">
                      {sector.title}
                    </h3>
                    <span className="font-display text-[11px] font-medium text-[#2E5E8A] tabular-nums">
                      {sector.index}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-[1.58] text-[#525866]">
                    {sector.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Selected Brands & Partners Wall */}
      <section
        aria-label="Brands we have supported"
        className="border-t hairline-border bg-[#F9F9FB] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-9 sm:mb-11">
            <div>
              <p className="eyebrow-label text-[#2E5E8A]">
                {isUK ? 'UK Partner Brands' : 'Selected Brands & Partners'}
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.28rem,2.1vw,1.78rem)] font-bold tracking-[-0.025em] text-[#0A224E]">
                {isUK
                  ? 'Nine UK organisations supported across tendering and contracts.'
                  : 'Brands we have supported across delivery and tenders.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/brands')}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>{isUK ? 'View UK brand profiles' : 'View brand profiles'}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          {isUK ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 items-center border-t border-b hairline-border py-10 sm:py-12 gap-y-10 gap-x-6 sm:gap-x-10">
              {UK_BRAND_PARTNERS.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() =>
                    onNavigate('/brands', { sector: brand.sectorKey })
                  }
                  aria-label={`View engagement profile for ${brand.name}`}
                  className="group flex flex-col items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded p-2"
                >
                  <div className="flex h-[84px] sm:h-[96px] w-full items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
                    <UkClientLogo brand={brand.id} compact />
                  </div>
                  <span className="mt-2.5 text-[11px] font-medium text-[#525866] group-hover:text-[#0A224E] transition-colors text-center line-clamp-1">
                    {brand.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 items-center border-t border-b hairline-border py-10 sm:py-12 gap-y-10 gap-x-8 sm:gap-x-12">
              {BRAND_PARTNERS.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() =>
                    onNavigate('/brands', { sector: brand.sectorKey })
                  }
                  aria-label={`View engagement profile for ${brand.name}`}
                  className="group flex flex-col items-center justify-center transition-opacity duration-200 hover:opacity-100 opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                >
                  <div className="flex h-[88px] sm:h-[98px] w-full items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
                    {brand.id === 'clay' && (
                      <ClientLogo brand="clay" className="w-[158px] sm:w-[186px]" />
                    )}
                    {brand.id === 'mainworx' && (
                      <ClientLogo brand="mainworx" className="w-[72px] sm:w-[80px]" />
                    )}
                    {brand.id === 'patriot' && (
                      <ClientLogo brand="patriot" className="w-[162px] sm:w-[186px]" />
                    )}
                    {brand.id === 'bruinstone' && (
                      <ClientLogo brand="bruinstone" className="w-[96px] sm:w-[108px]" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 10. On UK site, move Australian Mainworx/NSW proof down and clearly label as Group Track Record */}
      {isUK && resultsBlock}

      {/* 11. Three-Phase Engagement Process */}
      <ProcessSection />

      {/* 12. Frequently Asked Questions (aligned with FAQPage JSON-LD) */}
      <FaqSection />
    </div>
  );
}
