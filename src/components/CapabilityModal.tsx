import { useEffect } from 'react';
import { ArrowUpRight, Printer, X } from 'lucide-react';
import {
  BRAND_PARTNERS,
  CONTACT_EMAIL,
  MANDATES,
  OFFICIAL_PROOFS,
  type ServiceOption,
} from '../data/content';
import { useRegion } from '../context/RegionContext';
import { UK_BRAND_PARTNERS, UK_MANDATES } from '../data/ukContent';
import { BrandLogo } from './BrandLogo';

interface CapabilityModalProps {
  open: boolean;
  onClose: () => void;
  onStartBrief: (service?: ServiceOption) => void;
}

export function CapabilityModal({
  open,
  onClose,
  onStartBrief,
}: CapabilityModalProps) {
  const { isUK } = useRegion();
  const activeMandates = isUK ? UK_MANDATES : MANDATES;
  const activeBrands = isUK ? UK_BRAND_PARTNERS : BRAND_PARTNERS;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#05122B]/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="RU Procurement & Contract Solutions Capability Statement"
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92svh] w-full max-w-[860px] flex-col overflow-hidden rounded-lg bg-[#E4E7EC] shadow-2xl animate-scale-in"
      >
        {/* Minimal Utility Toolbar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#0A224E]/[0.12] bg-white px-5 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-[12.5px] font-semibold text-[#0A224E]">
              {isUK ? 'RU UK Capability Statement' : 'RU Capability Statement'}
            </span>
            <span aria-hidden="true" className="hidden sm:inline-block h-3.5 w-px bg-[#0A224E]/15" />
            <span className="hidden sm:inline text-[11.5px] text-[#525866]">
              2026 Edition &middot; 2-Page Corporate Profile
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 rounded border border-[#0A224E]/20 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#0A224E] hover:border-[#0A224E] transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close capability statement"
              className="flex h-8 w-8 items-center justify-center rounded border border-[#0A224E]/15 bg-white text-[#0A224E] hover:border-[#0A224E] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Printed A4 Sheet Preview */}
        <div className="overflow-y-auto px-3 py-5 sm:px-8 sm:py-7 space-y-6">
          {/* Page 1: Corporate Cover & Practice Summary */}
          <article className="mx-auto w-full max-w-[760px] bg-white border border-[#0A224E]/[0.1] shadow-[0_12px_30px_-18px_rgba(10,34,78,0.3)] overflow-hidden">
            {/* Architectural Navy Photographic Masthead */}
            <header className="relative bg-[#0A224E] px-7 py-9 sm:px-10 sm:py-11 text-white overflow-hidden">
              <img
                src="/assets/photos/city_infrastructure.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25 grayscale"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A224E] via-[#0A224E]/90 to-[#0A224E]/75"
              />
              <div className="relative">
                <BrandLogo tone="light" className="w-[155px]" />
                <h2 className="font-display mt-8 text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.08]">
                  Capability Statement
                </h2>
                <p className="mt-2.5 max-w-lg text-[13px] sm:text-[13.5px] leading-[1.58] text-white/82">
                  {isUK
                    ? 'UK procurement advisory, public sector framework qualification, competitive ITT bidding, and JCT/NEC4 contract risk management for construction, property, and facilities businesses.'
                    : 'Procurement advisory, government scheme prequalification, competitive tendering, and contract risk management for construction, remedial, and specialist trade businesses.'}
                </p>
              </div>
            </header>

            {/* Thin Brand Rule */}
            <div aria-hidden="true" className="h-[3px] w-full bg-[#2E5E8A]" />

            {/* Two-Column Company Details Block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 border-b border-[#0A224E]/[0.1] bg-[#F7F8FA] px-7 py-5 sm:px-10 text-[12px]">
              <dl className="space-y-2.5">
                <div className="flex justify-between gap-4 border-b border-[#0A224E]/[0.06] pb-1.5">
                  <dt className="font-medium text-[#525866]">Practice</dt>
                  <dd className="font-semibold text-[#111317] text-right">
                    {isUK
                      ? 'RU Procurement & Contract Solutions UK'
                      : 'RU Procurement & Contract Solutions'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#0A224E]/[0.06] pb-1.5">
                  <dt className="font-medium text-[#525866]">Jurisdiction</dt>
                  <dd className="font-semibold text-[#111317] text-right">
                    {isUK
                      ? 'United Kingdom & International'
                      : 'New South Wales & National'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#525866]">Advisory Team</dt>
                  <dd className="font-semibold text-[#0A224E] text-right">
                    {CONTACT_EMAIL}
                  </dd>
                </div>
              </dl>

              <dl className="space-y-2.5">
                <div className="flex justify-between gap-4 border-b border-[#0A224E]/[0.06] pb-1.5">
                  <dt className="font-medium text-[#525866]">Primary Focus</dt>
                  <dd className="font-semibold text-[#111317] text-right">
                    {isUK
                      ? 'Frameworks, ITTs & Contracts'
                      : 'Tenders, Panels & Contracts'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#0A224E]/[0.06] pb-1.5">
                  <dt className="font-medium text-[#525866]">Contract Suites</dt>
                  <dd className="font-semibold text-[#111317] text-right">
                    {isUK
                      ? 'JCT / NEC4, Frameworks, MSAs'
                      : 'AS 4000 / 2124, FIDIC, MSAs'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#525866]">Edition</dt>
                  <dd className="font-semibold text-[#111317] text-right">
                    December 2026
                  </dd>
                </div>
              </dl>
            </div>

            {/* Overview & Core Services Table */}
            <div className="px-7 py-7 sm:px-10 sm:py-8 space-y-6">
              <div>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#0A224E] border-b-2 border-[#0A224E] pb-1.5">
                  Company Overview
                </h3>
                <p className="mt-3 text-[12.5px] sm:text-[13px] leading-[1.68] text-[#2F3542]">
                  {isUK
                    ? 'RU Procurement & Contract Solutions UK is a dedicated advisory team working directly with company directors, estimators, and operations leads across the United Kingdom to prepare compliant framework bids, SQ/ITT responses, social value narratives, and balanced JCT/NEC4 contracts. Our specialists structure engagements around clear deliverables, confidential pricing control, and practical delivery requirements.'
                    : 'RU Procurement & Contract Solutions is a dedicated advisory team working directly with company directors, estimators, and project leads to prepare compliant tender submissions, government scheme applications, operational policy packs, and balanced commercial contracts. Our specialists structure engagements around clear deliverables, confidential handling of pricing data, and practical delivery requirements rather than generic templates.'}
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#0A224E] border-b-2 border-[#0A224E] pb-1.5">
                  Core Advisory Services
                </h3>
                <div className="mt-3 divide-y divide-[#0A224E]/[0.08] border-b border-[#0A224E]/[0.08]">
                  {activeMandates.map((m) => (
                    <div
                      key={m.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 py-3.5 text-[12.5px]"
                    >
                      <div className="sm:col-span-4 font-semibold text-[#0A224E]">
                        {m.title}
                        <span className="block text-[11px] font-normal text-[#525866] mt-0.5">
                          {m.typicalTimeline}
                        </span>
                      </div>
                      <div className="sm:col-span-8 text-[#2F3542] leading-[1.58]">
                        {m.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <footer className="flex items-center justify-between border-t border-[#0A224E]/[0.08] bg-[#F7F8FA] px-7 py-3 sm:px-10 text-[10.5px] text-[#525866]">
              <span>
                {isUK
                  ? 'RU Procurement & Contract Solutions UK'
                  : 'RU Procurement & Contract Solutions'}
              </span>
              <span className="tabular-nums">Page 1 of 2</span>
            </footer>
          </article>

          {/* Page 2: Verified Government Approvals, Client Portfolio & Governance */}
          <article className="mx-auto w-full max-w-[760px] bg-white border border-[#0A224E]/[0.1] shadow-[0_12px_30px_-18px_rgba(10,34,78,0.3)] overflow-hidden">
            <div className="h-[4px] w-full bg-[#0A224E]" />
            <div className="px-7 py-7 sm:px-10 sm:py-8 space-y-6">
              <div>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#0A224E] border-b-2 border-[#0A224E] pb-1.5">
                  {isUK
                    ? 'Group Government Approvals & Appointments'
                    : 'Recent NSW Government Approvals & Appointments'}
                </h3>
                <table className="mt-3 w-full border-collapse text-left text-[12px]">
                  <thead>
                    <tr className="border-b border-[#0A224E]/20 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#525866]">
                      <th className="py-2 pr-3">Approval / Notice</th>
                      <th className="py-2 pr-3 hidden sm:table-cell">Client</th>
                      <th className="py-2 pr-3">Reference</th>
                      <th className="py-2 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0A224E]/[0.08] text-[#2F3542]">
                    {OFFICIAL_PROOFS.map((doc) => (
                      <tr key={doc.id}>
                        <td className="py-2.5 pr-3 font-semibold text-[#0A224E]">
                          {doc.shortLabel}
                        </td>
                        <td className="py-2.5 pr-3 hidden sm:table-cell">
                          {doc.client}
                        </td>
                        <td className="py-2.5 pr-3">{doc.reference}</td>
                        <td className="py-2.5 text-right whitespace-nowrap tabular-nums">
                          {doc.dateLabel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#0A224E] border-b-2 border-[#0A224E] pb-1.5">
                  Representative Client Portfolio
                </h3>
                <table className="mt-3 w-full border-collapse text-left text-[12px]">
                  <thead>
                    <tr className="border-b border-[#0A224E]/20 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#525866]">
                      <th className="py-2 pr-3">Organisation</th>
                      <th className="py-2 pr-3">Sector</th>
                      <th className="py-2 text-right">Scope Supported</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0A224E]/[0.08] text-[#2F3542]">
                    {activeBrands.map((b) => (
                      <tr key={b.id}>
                        <td className="py-2.5 pr-3 font-semibold text-[#0A224E]">
                          {b.name}
                        </td>
                        <td className="py-2.5 pr-3">{b.sectorLabel}</td>
                        <td className="py-2.5 text-right">
                          {b.focusAreas.join(' · ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#0A224E]/[0.1] pt-5 text-[12px]">
                <div>
                  <h4 className="font-bold text-[#0A224E]">
                    Typical Document Deliverables
                  </h4>
                  <ul className="mt-2 space-y-1 text-[#2F3542] list-disc pl-4">
                    {isUK ? (
                      <>
                        <li>Framework &amp; ITT Quality Submissions</li>
                        <li>SQ / PQQ &amp; DPS Compliance Packs</li>
                        <li>RAMS, H&amp;S &amp; Mobilisation Method Statements</li>
                        <li>Social Value (PPN 06/21) Responses</li>
                        <li>Commercial Risk &amp; Redline Schedules</li>
                      </>
                    ) : (
                      <>
                        <li>Capability Statements &amp; Tender Responses</li>
                        <li>Company Compliance Documentation Packs</li>
                        <li>WHS Management Manuals &amp; Roofing/Trade SWMS</li>
                        <li>Project Risk, Contingency &amp; Continuity Plans</li>
                        <li>Environmental, Modern Slavery &amp; Governance Policies</li>
                      </>
                    )}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-[#0A224E]">
                    Standards &amp; Platforms
                  </h4>
                  <ul className="mt-2 space-y-1 text-[#2F3542] list-disc pl-4">
                    {isUK ? (
                      <>
                        <li>UK Procurement Act 2023 &amp; Find a Tender Ready</li>
                        <li>JCT &amp; NEC4 Main and Subcontract Suites</li>
                        <li>SSIP, CHAS &amp; Constructionline Aligned</li>
                        <li>ISO 9001, 14001 &amp; Social Value (PPN 06/21)</li>
                        <li>SAP Ariba, Coupa, Oracle Procurement &amp; DocuSign CLM</li>
                      </>
                    ) : (
                      <>
                        <li>NSW Government buy.nsw &amp; School Infrastructure panels</li>
                        <li>Australian Standard Suites (AS 4000 / AS 2124)</li>
                        <li>FIDIC International Contract Conditions</li>
                        <li>ISO 20400 Sustainable Procurement Alignment</li>
                        <li>SAP Ariba, Coupa, Oracle Procurement &amp; DocuSign CLM</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              {/* Plain Executive Sign-Off Band */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#0A224E] px-6 py-5 text-white">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#7EA8CC] font-semibold">
                    Enquiries &amp; Tender Support
                  </p>
                  <p className="mt-1 text-[13px] text-white/90">
                    {CONTACT_EMAIL} &middot;{' '}
                    {isUK
                      ? 'United Kingdom & International Advisory'
                      : 'New South Wales & National Advisory'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartBrief('Tender Advisory');
                  }}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 bg-[#2E5E8A] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#3A72A6] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Discuss a Scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <footer className="flex items-center justify-between border-t border-[#0A224E]/[0.08] bg-[#F7F8FA] px-7 py-3 sm:px-10 text-[10.5px] text-[#525866]">
              <span>
                {isUK
                  ? 'RU Procurement & Contract Solutions UK · Confidential Commercial Profile'
                  : 'RU Procurement & Contract Solutions · Confidential Commercial Profile'}
              </span>
              <span className="tabular-nums">Page 2 of 2</span>
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}
