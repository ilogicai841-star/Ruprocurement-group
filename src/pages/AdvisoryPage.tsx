import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Check, Maximize2 } from 'lucide-react';
import {
  CLIENT_SAMPLES,
  MANDATES,
  OFFICIAL_PROOFS,
  type MandateItem,
  type NavRoute,
  type OfficialProofDoc,
  type PracticeKey,
  type ServiceOption,
} from '../data/content';
import { routeToHash } from '../utils/advisory';
import { useRegion } from '../context/RegionContext';
import { UK_CLIENT_SAMPLES, UK_MANDATES } from '../data/ukContent';
import { FaqSection } from '../components/FaqSection';
import { ProcessSection } from '../components/ProcessSection';
import { SampleDocCard } from '../components/SampleDocCard';
import { SectionRule, SubpageHeader } from '../components/SubpageHeader';
import { ToolsMarquee } from '../components/ToolsMarquee';

interface AdvisoryPageProps {
  initialPractice?: string;
  focus?: string;
  onOpenBrief: (service?: ServiceOption) => void;
  onOpenProof?: (proofId: OfficialProofDoc['id']) => void;
  onOpenSample?: (sampleId: string) => void;
  onNavigate?: (route: NavRoute, params?: Record<string, string>) => void;
}

interface PracticeMedia {
  banner: string;
  bannerAlt: string;
  bannerPosition: string;
  detail: string;
  detailAlt: string;
  leadHeadline: string;
  narrative: string;
  secondParagraph: string;
}

const PRACTICE_MEDIA: Record<string, PracticeMedia> = {
  'tender-bid-advisory': {
    banner: '/assets/photos/construction_site.jpg',
    bannerAlt: 'Architectural blueprint review with precision scale ruler',
    bannerPosition: 'object-[50%_72%]',
    detail: '/assets/photos/contract_review.jpg',
    detailAlt: 'Executives reviewing commercial bid documentation and plans',
    leadHeadline: 'Structured, Compliant and Commercially Sharp Bid Submissions',
    narrative:
      'We support contractors and suppliers across every stage of competitive tendering—from early go/no-go assessment and compliance mapping through to final executive sign-off.',
    secondParagraph:
      'Every submission is built directly around the buyer’s evaluation criteria, pairing defensible pricing logic with clear evidence so your business clears technical thresholds and stands apart from rival bids.',
  },
  'contract-drafting-audit': {
    banner: '/assets/photos/contract_review.jpg',
    bannerAlt: 'Senior advisors auditing commercial contract schedules',
    bannerPosition: 'object-center',
    detail: '/assets/photos/modern_building.jpg',
    detailAlt: 'Minimalist commercial building facade representing risk governance',
    leadHeadline: 'Balanced Risk Allocation Before Signature and Execution',
    narrative:
      'Unclear variation pathways, uncapped liquidated damages, and mismatched subcontract flow-downs erode margin long after award. We audit draft agreements line by line against real delivery exposure.',
    secondParagraph:
      'Whether working under Australian Standard suites (AS 4000 / 2124), FIDIC forms, or bespoke MSAs, you receive a concise redline register your directors and legal counsel can act on immediately.',
  },
  'strategic-sourcing': {
    banner: '/assets/photos/city_infrastructure.jpg',
    bannerAlt: 'Sydney Harbour and commercial central business district infrastructure',
    bannerPosition: 'object-[50%_62%]',
    detail: '/assets/photos/architecture_towers.jpg',
    detailAlt: 'Commercial towers representing enterprise supply chain programs',
    leadHeadline: 'Disciplined Supplier Vetting and Competitive Negotiation',
    narrative:
      'Strong procurement protects delivery continuity as closely as unit cost. We design weighted RFP scorecards, run structured market soundings, and vet supplier capacity across financial, WHS, and quality criteria.',
    secondParagraph:
      'From initial shortlist through Best and Final Offer (BAFO) negotiation, our process gives leadership auditable award justification and predictable supplier performance.',
  },
};

const UK_PRACTICE_MEDIA: Record<string, PracticeMedia> = {
  'tender-bid-advisory': {
    banner: '/assets/photos/construction_site.jpg',
    bannerAlt: 'Architectural blueprint review with precision scale ruler',
    bannerPosition: 'object-[50%_72%]',
    detail: '/assets/photos/contract_review.jpg',
    detailAlt: 'Specialists reviewing UK framework bid documentation',
    leadHeadline: 'Structured, Compliant and High-Scoring UK Framework Bids',
    narrative:
      'We support UK contractors and service providers across every stage of competitive tendering—from early bid/no-bid assessment and SQ/DPS compliance mapping through final director sign-off.',
    secondParagraph:
      'Each submission is structured directly around buyer evaluation weighting, combining clear method statements, social value commitments (PPN 06/21), and defensible pricing assumptions.',
  },
  'contract-drafting-audit': {
    banner: '/assets/photos/contract_review.jpg',
    bannerAlt: 'Advisors reviewing commercial contract schedules',
    bannerPosition: 'object-center',
    detail: '/assets/photos/modern_building.jpg',
    detailAlt: 'Modern commercial facade representing risk governance',
    leadHeadline: 'Balanced Risk Allocation Under JCT, NEC4 & Commercial MSAs',
    narrative:
      'Unclear variation notices, uncapped liquidated damages, and uneven subcontract flow-downs erode margin after award. We review draft agreements clause by clause against real operational delivery.',
    secondParagraph:
      'Whether bidding under JCT, NEC4, or bespoke UK service agreements, your leadership receives a clear, practical redline schedule prior to signing.',
  },
  'strategic-sourcing': {
    banner: '/assets/photos/city_infrastructure.jpg',
    bannerAlt: 'Commercial central business district infrastructure',
    bannerPosition: 'object-[50%_62%]',
    detail: '/assets/photos/architecture_towers.jpg',
    detailAlt: 'Commercial towers representing enterprise supply chain programmes',
    leadHeadline: 'Disciplined Supplier Vetting and Value-Focused Negotiation',
    narrative:
      'Effective procurement protects programme delivery alongside commercial value. We build weighted ITT scorecards, manage structured market engagement, and verify supplier readiness across SSIP, H&S, and quality standards.',
    secondParagraph:
      'From initial shortlist through Best and Final Offer (BAFO) negotiation, our process delivers transparent award justification and smooth mobilisation.',
  },
};

const DEFAULT_MEDIA = PRACTICE_MEDIA['tender-bid-advisory'];

export function AdvisoryPage({
  initialPractice,
  focus,
  onOpenBrief,
  onOpenProof,
  onOpenSample,
  onNavigate,
}: AdvisoryPageProps) {
  const { region, isUK } = useRegion();
  const mandates = isUK ? UK_MANDATES : MANDATES;
  const samplePool = isUK ? UK_CLIENT_SAMPLES : CLIENT_SAMPLES;
  const mediaMap = isUK ? UK_PRACTICE_MEDIA : PRACTICE_MEDIA;

  const activeMandate: MandateItem | null = initialPractice
    ? (mandates.find((m) => m.id === initialPractice) ?? null)
    : null;

  useEffect(() => {
    if (focus !== 'process') return;
    const timer = window.setTimeout(() => {
      document
        .getElementById('process')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focus]);

  const navigatePractice = (practiceId?: string) => {
    if (onNavigate) {
      onNavigate('/advisory', practiceId ? { practice: practiceId } : undefined);
    }
  };

  if (activeMandate) {
    const media = mediaMap[activeMandate.id] ?? DEFAULT_MEDIA;
    const otherPractices = mandates.filter((m) => m.id !== activeMandate.id);
    const practiceSamples = samplePool.filter((doc) =>
      doc.practices.includes(activeMandate.id as PracticeKey)
    );

    return (
      <div className="animate-fade-in bg-white">
        <SubpageHeader
          title={activeMandate.title}
          breadcrumbs={[
            { label: 'Home', route: '/' },
            { label: 'Advisory', route: '/advisory' },
            { label: activeMandate.title },
          ]}
          onNavigate={onNavigate}
          bannerImage={media.banner}
          bannerAlt={media.bannerAlt}
          bannerPosition={media.bannerPosition}
        />

        {/* Ecologiq-style Alternating Photo + Editorial Service Deep-Dive */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[16px] bg-[#E8ECF2]">
                  <img
                    src={media.detail}
                    alt={media.detailAlt}
                    className="block aspect-[4/3] w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <SectionRule align="left" title="Our Services" />
                <h3
                  className="font-display mt-4 text-[clamp(1.3rem,2.1vw,1.68rem)] font-bold leading-[1.24] tracking-[-0.02em] text-[#0A224E]"
                  style={{ textWrap: 'balance' }}
                >
                  {media.leadHeadline}
                </h3>
                <p className="mt-4 text-[13.5px] sm:text-[14px] leading-[1.74] text-[#525866]">
                  {media.narrative}
                </p>
                <p className="mt-3.5 text-[13.5px] sm:text-[14px] leading-[1.74] text-[#525866]">
                  {media.secondParagraph}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenBrief(activeMandate.serviceOption)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0A224E] px-6 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#0E2C63] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] focus-visible:ring-offset-2"
                  >
                    <span>Brief this practice</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                  </button>
                  <span className="text-[12px] font-medium text-[#525866] tabular-nums">
                    Typical cycle: {activeMandate.typicalTimeline}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clean Soft-Surface Deliverables Band */}
        <section className="bg-[#F6F7F9] py-14 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <SectionRule title="Key Deliverables" />
            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeMandate.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3.5 rounded-[14px] bg-white p-6 border hairline-border"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0A224E]/[0.06] text-[#2E5E8A]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-[13.5px] font-medium leading-[1.55] text-[#111317]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Practice-Matched Real Client PDF Samples */}
        {onOpenSample && practiceSamples.length > 0 && (
          <section className="bg-white py-14 sm:py-16 border-b hairline-border">
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
              <SectionRule title="Sample Deliverables" />
              <p className="mx-auto mt-3.5 max-w-2xl text-center text-[13.5px] leading-[1.68] text-[#525866]">
                Real client documentation prepared under{' '}
                <span className="font-semibold text-[#0A224E]">
                  {activeMandate.title}
                </span>
                . Click any cover to read the full PDF or download a copy.
              </p>

              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {practiceSamples.map((doc) => (
                  <SampleDocCard
                    key={doc.id}
                    doc={doc}
                    onOpen={onOpenSample}
                    showClient
                  />
                ))}
              </div>

              {onNavigate && (
                <div className="mt-8 text-center">
                  <a
                    href={routeToHash('/results', { focus: 'samples' }, region)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/results', { focus: 'samples' });
                    }}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors"
                  >
                    <span>Browse all {samplePool.length} sample documents</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Cross-Navigation to Other Practices */}
        <section className="bg-white py-12 sm:py-14 border-b hairline-border">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-[#111317]">
                Explore other advisory practices
              </h3>
              <a
                href={routeToHash('/advisory', undefined, region)}
                onClick={(e) => {
                  e.preventDefault();
                  navigatePractice();
                }}
                className="text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors"
              >
                View all practices →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherPractices.map((practice) => (
                <a
                  key={practice.id}
                  href={routeToHash('/advisory', { practice: practice.id }, region)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigatePractice(practice.id);
                  }}
                  className="group flex items-center justify-between gap-5 rounded-[14px] bg-[#F6F7F9] p-6 transition-colors hover:bg-[#EDF0F5]"
                >
                  <div>
                    <p className="text-[12px] font-medium text-[#2E5E8A]">
                      {practice.outcomeTag}
                    </p>
                    <p className="font-display mt-1 text-[16px] font-bold text-[#0A224E] group-hover:text-[#0E2C63]">
                      {practice.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#0A224E] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {onOpenProof && (
          <section className="bg-white py-14 sm:py-16 border-b hairline-border">
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
              <SectionRule title={isUK ? 'Group Verified Approvals' : 'Verified Samples'} />
              <p className="mx-auto mt-3.5 max-w-2xl text-center text-[13.5px] leading-[1.68] text-[#525866]">
                {isUK
                  ? 'Official government approvals and panel acceptance notices from our international group track record. Select any document to inspect full size.'
                  : 'Official approvals, panel acceptance notices, and client confirmation from delivered engagements. Click any sample to inspect full size.'}
              </p>
              <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
                {OFFICIAL_PROOFS.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => onOpenProof(doc.id)}
                    className="group flex flex-col overflow-hidden rounded-[14px] border hairline-border bg-[#F6F7F9] text-left transition-colors hover:border-[#2E5E8A]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                  >
                    <div className="w-full bg-[#EAECEF] px-4 pt-5 pb-0">
                      <div className="mx-auto max-w-[280px] overflow-hidden rounded-t-md border border-b-0 border-[#0A224E]/[0.1] bg-white shadow-[0_12px_28px_-16px_rgba(10,34,78,0.22)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
                        <img
                          src={doc.image}
                          alt={doc.alt}
                          className="block w-full aspect-[4/4.85] object-cover object-top"
                        />
                      </div>
                    </div>
                    <div className="flex flex-1 items-center justify-between gap-3 bg-white border-t hairline-border px-5 py-4">
                      <div className="min-w-0">
                        <p className="font-display text-[13.5px] font-bold text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors truncate">
                          {doc.shortLabel}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#525866] truncate">
                          {doc.client} &middot; {doc.dateLabel}
                        </p>
                      </div>
                      <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#2E5E8A]" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        <ProcessSection />
        <FaqSection />
        <ToolsMarquee />
      </div>
    );
  }

  const featuredSamples = samplePool.filter((doc) => doc.featured).slice(0, 6);

  return (
    <div className="animate-fade-in bg-white">
      {/* Ecologiq-style Centered Title, Breadcrumb & Full-Width Panoramic Banner */}
      <SubpageHeader
        title="Advisory"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Advisory' },
        ]}
        onNavigate={onNavigate}
        bannerImage="/assets/photos/construction_site.jpg"
        bannerAlt="Technical architectural blueprint review with scale ruler"
        bannerPosition="object-[50%_72%]"
      />

      {/* Centered Horizontal-Rule Section Title + Alternating Editorial Service Bands */}
      <section className="py-10 sm:py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionRule title="Our Services" />
          <p className="mx-auto mt-4 max-w-2xl text-center text-[13.5px] sm:text-[14px] leading-[1.7] text-[#525866]">
            {isUK
              ? 'Three focused UK advisory practices supporting framework bids, balanced JCT and NEC4 contracts, and compliant supply chains.'
              : 'Three focused advisory practices supporting competitive bids, watertight contract frameworks, and resilient supply chains across NSW and national commercial sectors.'}
          </p>

          <div className="mt-14 sm:mt-16 space-y-16 sm:space-y-24">
            {mandates.map((mandate, idx) => {
              const media = mediaMap[mandate.id] ?? DEFAULT_MEDIA;
              const reversed = idx % 2 === 1;

              return (
                <article
                  key={mandate.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}
                  >
                    <a
                      href={routeToHash('/advisory', { practice: mandate.id }, region)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigatePractice(mandate.id);
                      }}
                      className="group block overflow-hidden rounded-[16px] bg-[#E8ECF2]"
                    >
                      <img
                        src={media.detail}
                        alt={media.detailAlt}
                        className="block aspect-[16/11] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </a>
                  </div>

                  <div
                    className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}
                  >
                    <SectionRule align="left" title={mandate.outcomeTag} />
                    <h3 className="font-display mt-3.5 text-[clamp(1.32rem,2.1vw,1.72rem)] font-bold tracking-[-0.025em] leading-[1.2] text-[#0A224E]">
                      {mandate.title}
                    </h3>
                    <p className="mt-3.5 text-[13.5px] leading-[1.72] text-[#525866]">
                      {mandate.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {mandate.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#111317]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E5E8A]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <a
                        href={routeToHash('/advisory', { practice: mandate.id }, region)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigatePractice(mandate.id);
                        }}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0A224E] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#0E2C63] transition-colors cursor-pointer"
                      >
                        <span>Explore practice</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenBrief(mandate.serviceOption)}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer"
                      >
                        <span>Brief this practice</span>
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

      {onOpenSample && featuredSamples.length > 0 && (
        <section className="bg-[#F6F7F9] py-14 sm:py-16 border-t hairline-border">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <SectionRule title="Sample Deliverables" />
            <p className="mx-auto mt-3.5 max-w-2xl text-center text-[13.5px] leading-[1.68] text-[#525866]">
              {isUK
                ? 'Selected UK company profiles, business plans, delivery methodologies, risk assessments, method statements, and compliance policies.'
                : 'Selected capability statements, compliance documentation, WHS manuals, and risk plans delivered for clients across NSW and QLD.'}
            </p>
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredSamples.map((doc) => (
                <SampleDocCard
                  key={doc.id}
                  doc={doc}
                  onOpen={onOpenSample}
                  showClient
                />
              ))}
            </div>
            {onNavigate && (
              <div className="mt-9 text-center">
                <a
                  href={routeToHash('/results', { focus: 'samples' }, region)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/results', { focus: 'samples' });
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0A224E] px-6 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#0E2C63] transition-colors"
                >
                  <span>Browse all {samplePool.length} sample documents</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {onOpenProof && (
        <section className="bg-white py-14 sm:py-16 border-t hairline-border">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <SectionRule title={isUK ? 'Group Verified Approvals' : 'Verified Samples'} />
            <p className="mx-auto mt-3.5 max-w-2xl text-center text-[13.5px] leading-[1.68] text-[#525866]">
              {isUK
                ? 'Official government scheme approvals and panel acceptance letters from our international group track record.'
                : 'Official NSW scheme approval, School Infrastructure panel acceptance letter, and client confirmation from our advisory portfolio.'}
            </p>
            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
              {OFFICIAL_PROOFS.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onOpenProof(doc.id)}
                  className="group flex flex-col overflow-hidden rounded-[14px] border hairline-border bg-[#F6F7F9] text-left transition-colors hover:border-[#2E5E8A]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                >
                  <div className="w-full bg-[#EAECEF] px-4 pt-5 pb-0">
                    <div className="mx-auto max-w-[280px] overflow-hidden rounded-t-md border border-b-0 border-[#0A224E]/[0.1] bg-white shadow-[0_12px_28px_-16px_rgba(10,34,78,0.22)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
                      <img
                        src={doc.image}
                        alt={doc.alt}
                        className="block w-full aspect-[4/4.85] object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 bg-white border-t hairline-border px-5 py-4">
                    <div className="min-w-0">
                      <p className="font-display text-[13.5px] font-bold text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors truncate">
                        {doc.shortLabel}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[#525866] truncate">
                        {doc.client} &middot; {doc.dateLabel}
                      </p>
                    </div>
                    <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#2E5E8A]" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <ProcessSection />
      <FaqSection />
      <ToolsMarquee />
    </div>
  );
}
