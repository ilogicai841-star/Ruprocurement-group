import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, FileCheck2, FileText, Mail } from 'lucide-react';
import {
  BRAND_PARTNERS,
  BRAND_SECTORS,
  CLIENT_SAMPLES,
  CONTACT_EMAIL,
  OFFICIAL_PROOFS,
  type BrandLogoKey,
  type BrandSectorKey,
  type NavRoute,
  type OfficialProofDoc,
  type ServiceOption,
} from '../data/content';
import {
  UK_BRAND_PARTNERS,
  UK_BRAND_SECTORS,
  UK_CLIENT_SAMPLES,
  type UkBrandLogoKey,
  type UkBrandSectorKey,
} from '../data/ukContent';
import { filterBySector } from '../utils/advisory';
import { useRegion } from '../context/RegionContext';
import { ClientLogo } from '../components/ClientLogo';
import { UkClientLogo } from '../components/UkClientLogo';
import { SampleDocCard } from '../components/SampleDocCard';
import { SectionRule, SubpageHeader } from '../components/SubpageHeader';

interface BrandsPageProps {
  initialSector?: string;
  onOpenBrief: (service?: ServiceOption) => void;
  onOpenProof: (proofId: OfficialProofDoc['id']) => void;
  onOpenSample: (sampleId: string) => void;
  onNavigate?: (route: NavRoute, params?: Record<string, string>) => void;
}

const VALID_AU_SECTORS: readonly BrandSectorKey[] = [
  'all',
  'construction',
  'remedial',
  'trades',
];

const VALID_UK_SECTORS: readonly UkBrandSectorKey[] = [
  'all',
  'construction',
  'property',
  'fm',
];

const INITIAL_VISIBLE_PER_BRAND = 6;

export function BrandsPage({
  initialSector,
  onOpenBrief,
  onOpenProof,
  onOpenSample,
  onNavigate,
}: BrandsPageProps) {
  const { isUK } = useRegion();

  const resolveAuSector = (value?: string): BrandSectorKey =>
    value && (VALID_AU_SECTORS as readonly string[]).includes(value)
      ? (value as BrandSectorKey)
      : 'all';

  const resolveUkSector = (value?: string): UkBrandSectorKey =>
    value && (VALID_UK_SECTORS as readonly string[]).includes(value)
      ? (value as UkBrandSectorKey)
      : 'all';

  const [auSector, setAuSector] = useState<BrandSectorKey>(() =>
    resolveAuSector(initialSector)
  );
  const [ukSector, setUkSector] = useState<UkBrandSectorKey>(() =>
    resolveUkSector(initialSector)
  );
  const [expandedPacks, setExpandedPacks] = useState<Partial<Record<BrandLogoKey, boolean>>>({});

  useEffect(() => {
    if (isUK) {
      setUkSector(resolveUkSector(initialSector));
    } else {
      setAuSector(resolveAuSector(initialSector));
    }
  }, [initialSector, isUK]);

  const toggleExpanded = (brandId: BrandLogoKey) => {
    setExpandedPacks((prev) => ({ ...prev, [brandId]: !prev[brandId] }));
  };

  const renderAuLogo = (id: string, compact = false) => {
    if (id === 'clay') {
      return (
        <ClientLogo
          brand="clay"
          className={compact ? 'w-[126px]' : 'w-[205px] sm:w-[235px]'}
        />
      );
    }
    if (id === 'mainworx') {
      return (
        <ClientLogo
          brand="mainworx"
          className={compact ? 'w-[54px]' : 'w-[100px] sm:w-[114px]'}
        />
      );
    }
    if (id === 'patriot') {
      return (
        <ClientLogo
          brand="patriot"
          className={compact ? 'w-[124px]' : 'w-[205px] sm:w-[235px]'}
        />
      );
    }
    return (
      <ClientLogo
        brand="bruinstone"
        className={compact ? 'w-[66px]' : 'w-[126px] sm:w-[144px]'}
      />
    );
  };

  if (isUK) {
    const visibleUkBrands = filterBySector(UK_BRAND_PARTNERS, ukSector);

    return (
      <div className="animate-fade-in bg-white">
        <SubpageHeader
          title="UK Brands"
          breadcrumbs={[
            { label: 'Home', route: '/' },
            { label: 'Brands' },
          ]}
          onNavigate={onNavigate}
        />

        <section className="pt-6 pb-14 sm:pt-8 sm:pb-18 bg-white">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <div className="max-w-xl">
              <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.12] text-[#111317]">
                Nine partners, one standard of readiness
                <span className="text-[#2E5E8A]">.</span>
              </h2>
              <p className="mt-4 text-[13.5px] sm:text-[14px] leading-[1.68] text-[#525866]">
                Dedicated framework tendering, compliance documentation, and
                contract governance supporting construction, glazing, property,
                and cleaning organisations across the United Kingdom.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {UK_BRAND_PARTNERS.map((brand) => {
                const docCount = UK_CLIENT_SAMPLES.filter((d) => d.clientId === brand.id).length;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => {
                      setUkSector('all');
                      window.setTimeout(() => {
                        document
                          .getElementById(`uk-brand-${brand.id}`)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }, 50);
                    }}
                    className="group flex flex-col justify-between rounded-[16px] bg-[#F4F5F7] p-6 text-left transition-colors hover:bg-[#ECEFF4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                  >
                    <div>
                      <div className="flex h-[76px] w-full items-center justify-start">
                        <UkClientLogo brand={brand.id} compact />
                      </div>
                      <h3 className="font-display mt-5 text-[16px] font-bold tracking-[-0.015em] text-[#111317]">
                        {brand.name}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#525866]">
                        {brand.sectorLabel}
                      </p>
                      <p className="mt-2 text-[11.5px] font-medium text-[#0A224E]/80 tabular-nums">
                        {docCount > 0
                          ? `${docCount} sample PDF${docCount === 1 ? '' : 's'}`
                          : 'Sample pack coming soon'}
                      </p>
                    </div>

                    <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111317] underline underline-offset-4 decoration-[#111317]/30 group-hover:text-[#0A224E] group-hover:decoration-[#2E5E8A]">
                      <span>View Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#F9F9FB] border-t hairline-border py-14 sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <SectionRule title="UK Partner Portfolio" />

            <div
              role="tablist"
              aria-label="Filter UK brands by sector"
              className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            >
              {UK_BRAND_SECTORS.map((item) => {
                const isActive = item.key === ukSector;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setUkSector(item.key)}
                    className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] ${
                      isActive
                        ? 'bg-[#0A224E] text-white'
                        : 'bg-white border hairline-border text-[#525866] hover:text-[#0A224E] hover:border-[#0A224E]/25'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 space-y-6">
              {visibleUkBrands.map((brand) => {
                const brandDocs = UK_CLIENT_SAMPLES.filter((d) => d.clientId === brand.id);
                return (
                  <article
                    id={`uk-brand-${brand.id}`}
                    key={brand.id}
                    className="rounded-[18px] bg-white border hairline-border p-7 sm:p-10 animate-fade-in scroll-mt-24"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-8 md:gap-12">
                      <div className="md:col-span-4 flex items-center justify-start md:justify-center md:pt-6">
                        <UkClientLogo brand={brand.id as UkBrandLogoKey} />
                      </div>

                      <div className="md:col-span-8 md:border-l hairline-border md:pl-10">
                        <p className="text-[12px] font-semibold text-[#2E5E8A]">
                          {brand.sectorLabel}
                        </p>
                        <h3 className="font-display mt-1.5 text-[21px] sm:text-[24px] font-bold tracking-[-0.025em] text-[#0A224E]">
                          {brand.name}
                        </h3>
                        <p className="mt-2.5 max-w-2xl text-[13.5px] leading-[1.7] text-[#525866]">
                          {brand.summary}
                        </p>

                        <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t hairline-border pt-4">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-medium text-[#111317]">
                            {brand.focusAreas.map((area, i) => (
                              <span key={area} className="inline-flex items-center gap-4">
                                {i > 0 && (
                                  <span
                                    aria-hidden="true"
                                    className="h-3 w-px bg-[#0A224E]/15"
                                  />
                                )}
                                <span>{area}</span>
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenBrief(brand.serviceOption)}
                            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <span>Discuss similar scope</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        {brandDocs.length > 0 ? (
                          <div className="mt-6 border-t hairline-border pt-6">
                            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0A224E] mb-4">
                              <FileText className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                              <span>
                                Prepared Deliverables &amp; Compliance Pack ({brandDocs.length})
                              </span>
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                              {brandDocs.map((doc) => (
                                <SampleDocCard
                                  key={doc.id}
                                  doc={doc}
                                  onOpen={onOpenSample}
                                  compact
                                />
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border hairline-border bg-[#F6F7F9] px-4 py-3">
                            <span className="text-[12px] text-[#525866]">
                              UK sample deliverables for {brand.name} are being
                              prepared separately.
                            </span>
                            <a
                              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                                `UK Sample Pack Request - ${brand.name}`
                              )}`}
                              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors whitespace-nowrap"
                            >
                              <Mail className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                              <span>Request UK Sample Pack</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Group Verified Approvals Strip */}
            <div className="mt-14 rounded-[18px] bg-white border hairline-border p-7 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
                <div>
                  <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#2E5E8A]">
                    <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Group Verified Approvals &amp; Achievements</span>
                  </p>
                  <h3 className="font-display mt-1.5 text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#0A224E]">
                    International government panel wins supporting our track record.
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {OFFICIAL_PROOFS.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => onOpenProof(doc.id)}
                    className="group flex items-center gap-3.5 rounded-[12px] border hairline-border bg-[#F6F7F9] p-3 text-left transition-colors hover:border-[#2E5E8A]/70 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                  >
                    <div className="h-20 w-[60px] shrink-0 overflow-hidden rounded border border-[#0A224E]/[0.1] bg-white">
                      <img
                        src={doc.image}
                        alt={doc.alt}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors leading-[1.3]">
                        {doc.shortLabel}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#525866] truncate">
                        {doc.reference}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[#525866]/80">
                        {doc.client} &middot; {doc.dateLabel}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const visibleBrands = filterBySector(BRAND_PARTNERS, auSector);

  return (
    <div className="animate-fade-in bg-white">
      <SubpageHeader
        title="Brands"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Brands' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="pt-6 pb-14 sm:pt-8 sm:pb-18 bg-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.12] text-[#111317]">
              Four partners, one standard of readiness
              <span className="text-[#2E5E8A]">.</span>
            </h2>
            <p className="mt-4 text-[13.5px] sm:text-[14px] leading-[1.68] text-[#525866]">
              Dedicated commercial, tendering, and contract governance support
              for construction, remedial, and specialist trade organizations
              across Australia.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_PARTNERS.map((brand) => {
              const docCount = CLIENT_SAMPLES.filter((d) => d.clientId === brand.id).length;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => {
                    setAuSector('all');
                    window.setTimeout(() => {
                      document
                        .getElementById(`brand-${brand.id}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 50);
                  }}
                  className="group flex flex-col justify-between rounded-[16px] bg-[#F4F5F7] p-6 text-left transition-colors hover:bg-[#ECEFF4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                >
                  <div>
                    <div className="flex h-14 items-center">
                      {renderAuLogo(brand.id, true)}
                    </div>
                    <h3 className="font-display mt-5 text-[16px] font-bold tracking-[-0.015em] text-[#111317]">
                      {brand.name}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#525866]">
                      {brand.sectorLabel}
                    </p>
                    <p className="mt-2 text-[11.5px] font-medium text-[#0A224E]/80 tabular-nums">
                      {docCount} sample PDFs
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111317] underline underline-offset-4 decoration-[#111317]/30 group-hover:text-[#0A224E] group-hover:decoration-[#2E5E8A]">
                    <span>View Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F9F9FB] border-t hairline-border py-14 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <SectionRule title="Partner Portfolio" />

          <div
            role="tablist"
            aria-label="Filter brands by sector"
            className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          >
            {BRAND_SECTORS.map((item) => {
              const isActive = item.key === auSector;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setAuSector(item.key)}
                  className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] ${
                    isActive
                      ? 'bg-[#0A224E] text-white'
                      : 'bg-white border hairline-border text-[#525866] hover:text-[#0A224E] hover:border-[#0A224E]/25'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 space-y-6">
            {visibleBrands.map((brand) => {
              const brandDocs = CLIENT_SAMPLES.filter((d) => d.clientId === brand.id);
              const isExpanded = Boolean(expandedPacks[brand.id]);
              const shownDocs =
                isExpanded || brandDocs.length <= INITIAL_VISIBLE_PER_BRAND
                  ? brandDocs
                  : brandDocs.slice(0, INITIAL_VISIBLE_PER_BRAND);
              const hiddenCount = brandDocs.length - shownDocs.length;

              return (
                <article
                  id={`brand-${brand.id}`}
                  key={brand.id}
                  className="rounded-[18px] bg-white border hairline-border p-7 sm:p-10 animate-fade-in scroll-mt-24"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-8 md:gap-12">
                    <div className="md:col-span-4 flex items-center justify-start md:justify-center md:pt-6">
                      {renderAuLogo(brand.id)}
                    </div>

                    <div className="md:col-span-8 md:border-l hairline-border md:pl-10">
                      <p className="text-[12px] font-semibold text-[#2E5E8A]">
                        {brand.sectorLabel}
                      </p>
                      <h3 className="font-display mt-1.5 text-[21px] sm:text-[24px] font-bold tracking-[-0.025em] text-[#0A224E]">
                        {brand.name}
                      </h3>
                      <p className="mt-2.5 max-w-2xl text-[13.5px] leading-[1.7] text-[#525866]">
                        {brand.summary}
                      </p>

                      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t hairline-border pt-4">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-medium text-[#111317]">
                          {brand.focusAreas.map((area, i) => (
                            <span key={area} className="inline-flex items-center gap-4">
                              {i > 0 && (
                                <span
                                  aria-hidden="true"
                                  className="h-3 w-px bg-[#0A224E]/15"
                                />
                              )}
                              <span>{area}</span>
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenBrief(brand.serviceOption)}
                          className="inline-flex items-center gap-1.5 self-start sm:self-auto text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Discuss similar scope</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {brand.id === 'mainworx' && (
                        <div className="mt-6 border-t hairline-border pt-6">
                          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0A224E] mb-4">
                            <FileCheck2 className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                            <span>Verified NSW Approvals &amp; Client Confirmation</span>
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                            {OFFICIAL_PROOFS.map((doc) => (
                              <button
                                key={doc.id}
                                type="button"
                                onClick={() => onOpenProof(doc.id)}
                                className="group flex items-center gap-3 rounded-[12px] border hairline-border bg-[#F6F7F9] p-2.5 text-left transition-colors hover:border-[#2E5E8A]/70 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                              >
                                <div className="h-20 w-[60px] shrink-0 overflow-hidden rounded border border-[#0A224E]/[0.1] bg-white shadow-[0_6px_16px_-10px_rgba(10,34,78,0.2)]">
                                  <img
                                    src={doc.image}
                                    alt={doc.alt}
                                    className="h-full w-full object-cover object-top"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-[12px] font-semibold text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors leading-[1.3]">
                                    {doc.shortLabel}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-[#525866] truncate">
                                    {doc.reference}
                                  </p>
                                  <p className="mt-0.5 text-[10.5px] text-[#525866]/80">
                                    {doc.dateLabel}
                                  </p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {brandDocs.length > 0 && (
                        <div className="mt-6 border-t hairline-border pt-6">
                          <div className="flex items-center justify-between gap-3 mb-4">
                            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0A224E]">
                              <FileText className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                              <span>
                                Prepared Deliverables &amp; Compliance Pack ({brandDocs.length})
                              </span>
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {shownDocs.map((doc) => (
                              <SampleDocCard
                                key={doc.id}
                                doc={doc}
                                onOpen={onOpenSample}
                                compact
                              />
                            ))}
                          </div>

                          {brandDocs.length > INITIAL_VISIBLE_PER_BRAND && (
                            <div className="mt-4">
                              <button
                                type="button"
                                onClick={() => toggleExpanded(brand.id)}
                                className="inline-flex items-center gap-1.5 rounded-full border hairline-border bg-[#F6F7F9] px-4 py-1.5 text-[12px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:bg-white transition-colors cursor-pointer"
                              >
                                <span>
                                  {isExpanded
                                    ? 'Show fewer documents'
                                    : `View ${hiddenCount} more ${brand.name} documents`}
                                </span>
                                <ChevronDown
                                  className={`h-3.5 w-3.5 text-[#2E5E8A] transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
