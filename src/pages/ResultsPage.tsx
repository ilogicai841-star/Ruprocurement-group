import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Clock, FileText, Mail } from 'lucide-react';
import { ResultsSection } from '../components/ResultsSection';
import { SampleDocCard } from '../components/SampleDocCard';
import { SectionRule, SubpageHeader } from '../components/SubpageHeader';
import { useRegion } from '../context/RegionContext';
import {
  BRAND_PARTNERS,
  CLIENT_SAMPLES,
  CONTACT_EMAIL,
  SAMPLE_CATEGORIES,
  type NavRoute,
  type OfficialProofDoc,
  type SampleCategory,
  type ServiceOption,
} from '../data/content';
import {
  UK_BRAND_PARTNERS,
  UK_CLIENT_SAMPLES,
  UK_SAMPLE_CATEGORIES,
} from '../data/ukContent';

interface ResultsPageProps {
  focus?: string;
  onOpenCapabilities: () => void;
  onOpenProof: (proofId: OfficialProofDoc['id']) => void;
  onOpenSample: (sampleId: string) => void;
  onOpenBrief: (service?: ServiceOption) => void;
  onNavigate?: (route: NavRoute, params?: Record<string, string>) => void;
}

const DEFAULT_LIBRARY_LIMIT = 8;

export function ResultsPage({
  focus,
  onOpenCapabilities,
  onOpenProof,
  onOpenSample,
  onOpenBrief,
  onNavigate,
}: ResultsPageProps) {
  const { isUK, setRegion } = useRegion();
  const [clientFilter, setClientFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<SampleCategory>('all');
  const [showAllSamples, setShowAllSamples] = useState(false);

  const samplePool = isUK ? UK_CLIENT_SAMPLES : CLIENT_SAMPLES;
  const brandPool = isUK ? UK_BRAND_PARTNERS : BRAND_PARTNERS;
  const categoryPool = isUK ? UK_SAMPLE_CATEGORIES : SAMPLE_CATEGORIES;

  useEffect(() => {
    setClientFilter('all');
    setCategoryFilter('all');
    setShowAllSamples(false);
  }, [isUK]);

  useEffect(() => {
    if (!focus) return;
    const id =
      focus === 'wins'
        ? 'recent-wins'
        : focus === 'proofs' || focus === 'quotes'
          ? 'official-proofs'
          : focus === 'samples'
            ? 'sample-library'
            : '';
    if (!id) return;
    const timer = window.setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focus]);

  const filteredSamples = useMemo(() => {
    return samplePool.filter((doc) => {
      const matchClient =
        clientFilter === 'all' || doc.clientId === clientFilter;
      const matchCategory =
        categoryFilter === 'all' || doc.category === categoryFilter;
      return matchClient && matchCategory;
    });
  }, [samplePool, clientFilter, categoryFilter]);

  const isUnfiltered = clientFilter === 'all' && categoryFilter === 'all';
  const defaultFeaturedOrder = useMemo(() => {
    const pickIds = isUK
      ? [
          'uk-rmss-delivery-methodology',
          'uk-rb-company-profile',
          'uk-cm-business-plan-full',
          'uk-tch-method-statement',
          'uk-new-vision-risk-assessment',
          'uk-aiko-method-statement',
          'uk-buildwise-health-safety',
          'uk-santoro-method-statement',
        ]
      : [
          'mw-capability',
          'clay-qmp',
          'bs-whs',
          'pt-whs',
          'mw-compliance',
          'mw-project-risk',
          'clay-risk',
          'bs-modern-slavery',
        ];
    const picked = pickIds
      .map((id) => samplePool.find((d) => d.id === id))
      .filter((d): d is NonNullable<typeof d> => Boolean(d));
    const pickedSet = new Set(picked.map((d) => d.id));
    return [...picked, ...samplePool.filter((d) => !pickedSet.has(d.id))];
  }, [isUK, samplePool]);

  const displayedSamples = isUnfiltered
    ? showAllSamples
      ? defaultFeaturedOrder
      : defaultFeaturedOrder.slice(0, DEFAULT_LIBRARY_LIMIT)
    : filteredSamples;
  const remainingCount = isUnfiltered
    ? defaultFeaturedOrder.length - displayedSamples.length
    : 0;

  return (
    <div className="animate-fade-in bg-white">
      {/* Ecologiq-style Centered Title, Breadcrumb & Wide Rounded Banner */}
      <SubpageHeader
        title="Results"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Results' },
        ]}
        onNavigate={onNavigate}
        bannerImage="/assets/photos/modern_building.jpg"
        bannerAlt="Modern commercial building facade representing delivered outcomes"
        bannerPosition="object-center"
      />

      {/* Centered Track Record Narrative */}
      <section className="bg-white pt-6 pb-8 sm:pt-8 sm:pb-10">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8 text-center">
          <SectionRule title={isUK ? 'Group Track Record' : 'Our Track Record'} />
          <p className="mt-4 text-[13.5px] sm:text-[14px] leading-[1.74] text-[#525866]">
            {isUK
              ? 'We measure advisory work by verifiable commercial results: contract awards won, government panel approvals secured, and exposure closed before signature across our UK and international team.'
              : 'We measure advisory work strictly by commercial outcomes: scheme approvals secured, tenders cleared at full compliance, panel appointments awarded, and contract exposure closed before execution.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenCapabilities}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border hairline-border bg-[#F6F7F9] px-5 py-2 text-[12.5px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:bg-white transition-colors cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
              <span>View Capability Statement</span>
            </button>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('sample-library')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0A224E] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0E2C63] transition-colors cursor-pointer"
            >
              <span>Browse {samplePool.length} Sample PDFs</span>
            </button>
          </div>
        </div>
      </section>

      {!isUK && (
        <ResultsSection
          onOpenProof={onOpenProof}
          onOpenBrief={onOpenBrief}
          hideHeader
        />
      )}

      {/* Filterable Real Client Sample Document Library */}
      <section
        id="sample-library"
        className="border-t hairline-border bg-[#F9F9FB] py-14 sm:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionRule
            title={isUK ? 'UK Sample Library' : 'Sample Document Library'}
          />
          {isUK && samplePool.length === 0 ? (
            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border hairline-border bg-white p-8 sm:p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0A224E]/[0.06] text-[#2E5E8A]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-5 text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#0A224E]">
                UK sample packs are coming soon.
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.68] text-[#525866]">
                Separate UK tender responses, method statements, and compliance
                packs are being prepared for publication here. Email our UK team
                for private sample access, or view our Australia portfolio’s 25
                published deliverables in the meantime.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=UK%20Sample%20Pack%20Request`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0A224E] px-6 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0E2C63] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                  <span>Request UK Sample Pack</span>
                </a>
                <button
                  type="button"
                  onClick={() => setRegion('au')}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border hairline-border bg-[#F6F7F9] px-5 py-2 text-[12.5px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Inspect Australia Samples (25)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="mx-auto mt-4 max-w-2xl text-center text-[13.5px] sm:text-[14px] leading-[1.7] text-[#525866]">
                {isUK
                  ? `${samplePool.length} real UK client deliverables across company profiles, business plans, delivery methodologies, risk assessments, method statements, and compliance policies. Filter by brand or category and click any cover to read or download the full PDF.`
                  : `${samplePool.length} real client deliverables across capability statements, WHS manuals, SWMS packs, risk procedures, and governance policies. Filter by client or discipline and click any cover to read or download the full PDF.`}
              </p>

          {/* Client Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter sample documents by client"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={clientFilter === 'all'}
              onClick={() => {
                setClientFilter('all');
                setShowAllSamples(false);
              }}
              className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                clientFilter === 'all'
                  ? 'bg-[#0A224E] text-white'
                  : 'bg-white border hairline-border text-[#525866] hover:text-[#0A224E]'
              }`}
            >
              All Clients ({samplePool.length})
            </button>
            {brandPool.map((brand) => {
              const count = samplePool.filter(
                (d) => d.clientId === brand.id
              ).length;
              if (count === 0) return null;
              const isActive = clientFilter === brand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setClientFilter(brand.id);
                    setShowAllSamples(true);
                  }}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#0A224E] text-white'
                      : 'bg-white border hairline-border text-[#525866] hover:text-[#0A224E]'
                  }`}
                >
                  {brand.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Category Underline Filter Row */}
          <div
            role="tablist"
            aria-label="Filter sample documents by category"
            className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b hairline-border pb-3"
          >
            {categoryPool.map((cat) => {
              const isActive = categoryFilter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setCategoryFilter(cat.key);
                    setShowAllSamples(cat.key !== 'all');
                  }}
                  className={`pb-1 text-[12px] font-semibold transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'border-[#2E5E8A] text-[#0A224E]'
                      : 'border-transparent text-[#525866] hover:text-[#0A224E]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {displayedSamples.length > 0 ? (
            <>
              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {displayedSamples.map((doc) => (
                  <SampleDocCard
                    key={doc.id}
                    doc={doc}
                    onOpen={onOpenSample}
                    showClient
                  />
                ))}
              </div>

              {isUnfiltered && remainingCount > 0 && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllSamples(true)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border hairline-border bg-white px-6 py-2 text-[12.5px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:text-[#2E5E8A] transition-colors cursor-pointer"
                  >
                    <span>Show all {samplePool.length} sample documents</span>
                    <ChevronDown className="h-4 w-4 text-[#2E5E8A]" aria-hidden="true" />
                  </button>
                </div>
              )}

              {isUnfiltered && showAllSamples && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAllSamples(false);
                      document
                        .getElementById('sample-library')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border hairline-border bg-white px-5 py-2 text-[12px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] transition-colors cursor-pointer"
                  >
                    <span>Show featured 8 only</span>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-10 rounded-[14px] border hairline-border bg-white p-10 text-center">
              <p className="text-[13.5px] text-[#525866]">
                No sample documents match that client and category combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setClientFilter('all');
                  setCategoryFilter('all');
                }}
                className="mt-3 text-[12.5px] font-semibold text-[#0A224E] underline underline-offset-4 hover:text-[#2E5E8A] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
            </>
          )}
        </div>
      </section>

      {isUK && (
        <ResultsSection
          onOpenProof={onOpenProof}
          onOpenBrief={onOpenBrief}
        />
      )}
    </div>
  );
}
