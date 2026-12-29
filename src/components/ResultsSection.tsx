import { ArrowUpRight, Clock, FileCheck2, FileText, Film, Mail, Maximize2 } from 'lucide-react';
import {
  BRAND_PARTNERS,
  CLIENT_SAMPLES,
  CLIENT_VIDEO_TESTIMONIAL,
  CONTACT_EMAIL,
  OFFICIAL_PROOFS,
  RECENT_OUTCOMES,
  type OfficialProofDoc,
  type ServiceOption,
} from '../data/content';
import { useRegion } from '../context/RegionContext';
import {
  UK_BRAND_PARTNERS,
  UK_CLIENT_SAMPLES,
  UK_RESULTS_COPY,
  UK_VIDEO_TESTIMONIAL,
} from '../data/ukContent';

interface ResultsSectionProps {
  onOpenProof?: (proofId: OfficialProofDoc['id']) => void;
  onOpenBrief?: (service?: ServiceOption) => void;
  onBrowseSamples?: () => void;
  hideHeader?: boolean;
}

export function ResultsSection({
  onOpenProof,
  onOpenBrief,
  onBrowseSamples,
  hideHeader = false,
}: ResultsSectionProps) {
  const { isUK } = useRegion();
  const verifiedNoticeCount = OFFICIAL_PROOFS.filter(
    (d) => d.id !== 'buy-nsw-confirmation'
  ).length;
  const latestNotice = OFFICIAL_PROOFS.find((d) => d.id === 'nsw-ed-panel');
  const videoSlot = isUK ? UK_VIDEO_TESTIMONIAL : CLIENT_VIDEO_TESTIMONIAL;

  return (
    <section
      id="results"
      className="border-t hairline-border bg-white py-14 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {!hideHeader && (
          <div className="mb-9 sm:mb-12 max-w-2xl">
            <p className="eyebrow-label text-[#2E5E8A]">
              {isUK ? UK_RESULTS_COPY.eyebrow : 'Verified Track Record'}
            </p>
            <h2
              className="font-display mt-2 sm:mt-2.5 text-[clamp(1.38rem,2.4vw,2.08rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0A224E]"
              style={{ textWrap: 'balance' }}
            >
              {isUK
                ? UK_RESULTS_COPY.headline
                : 'Real government approvals and inspectable client deliverables.'}
            </h2>
          </div>
        )}

        {/* Single focal navy surface paired with an open hairline-ruled ledger of real, verifiable proof */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Real NSW Dept. of Education & buy.nsw Approval Spotlight */}
          <article className="relative lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#0A224E] p-6 sm:p-8 text-white overflow-hidden">
            <img
              src="/assets/aistudio/image_2b7ad715.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale opacity-15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A224E]/85 via-[#0A224E]/95 to-[#07193B]"
            />

            <div className="relative flex items-center justify-between gap-3">
              <span className="eyebrow-label text-[#7EA8CC] text-[10.5px]">
                {isUK
                  ? UK_RESULTS_COPY.spotlightEyebrow
                  : 'Verified Client Outcome'}
              </span>
              <span className="text-[11.5px] font-medium text-white/75 tabular-nums">
                Dec 2026
              </span>
            </div>

            <div className="relative my-auto py-7">
              <span
                aria-hidden="true"
                className="block h-px w-10 bg-[#7EA8CC] mb-5"
              />
              <h3
                className="font-display text-[21px] sm:text-[24px] font-bold leading-[1.18] tracking-[-0.025em] text-white"
                style={{ textWrap: 'balance' }}
              >
                {isUK
                  ? UK_RESULTS_COPY.spotlightTitle
                  : 'Appointed to NSW Dept. of Education Panel & buy.nsw Scheme.'}
              </h3>
              <p className="mt-3 text-[13px] leading-[1.62] text-white/80">
                {isUK
                  ? UK_RESULTS_COPY.spotlightSummary
                  : 'Mainworx Pty Ltd secured Standing Offer Deed acceptance for Roofing Trade Services (SINSW07554/25) and approval under buy.nsw for general construction works up to $1M.'}
              </p>

              <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-[12px] text-white/85">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/65">NSW Education Panel</span>
                  <span className="font-semibold tabular-nums text-[#7EA8CC]">
                    SINSW07554/25
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/65">buy.nsw Scheme</span>
                  <span className="font-semibold text-white">
                    Works up to $1M
                  </span>
                </div>
              </div>
            </div>

            <div className="relative flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
              {onOpenProof && latestNotice && (
                <button
                  type="button"
                  onClick={() => onOpenProof(latestNotice.id)}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#0A224E] hover:bg-[#F2F4F8] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC]"
                >
                  <FileCheck2 className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                  <span>Read Official Letter</span>
                </button>
              )}
              {onOpenBrief && (
                <button
                  type="button"
                  onClick={() => onOpenBrief('Tender Advisory')}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#2E5E8A] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#3A72A6] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC]"
                >
                  <span>Qualify Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>

          {/* Right Column: Verifiable Figures & Direct Links to Live Documents */}
          <div className="lg:col-span-7 flex flex-col justify-between border-t hairline-border">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b hairline-border divide-y sm:divide-y-0 sm:divide-x divide-[#0A224E]/[0.08]">
              <div className="py-7 sm:py-8 sm:pr-8 flex flex-col justify-between">
                <div>
                  <p className="font-display text-[38px] sm:text-[46px] font-bold leading-none tracking-[-0.035em] text-[#0A224E] tabular-nums">
                    {isUK ? UK_CLIENT_SAMPLES.length : CLIENT_SAMPLES.length}
                  </p>
                  <p className="mt-2.5 text-[13px] font-semibold text-[#111317]">
                    {isUK
                      ? UK_RESULTS_COPY.deliverableMetricLabel
                      : 'Inspectable Client Deliverables'}
                  </p>
                </div>
                <p className="mt-4 sm:mt-5 text-[12px] leading-[1.58] text-[#525866]">
                  {isUK
                    ? UK_RESULTS_COPY.deliverableMetricBody
                    : 'Full capability statements, WHS manuals, SWMS packs, risk procedures, and compliance policies open directly in your browser.'}
                </p>
              </div>

              <div className="py-6 sm:py-8 sm:pl-8 flex flex-col justify-between">
                <div>
                  <p className="font-display text-[38px] sm:text-[46px] font-bold leading-none tracking-[-0.035em] text-[#0A224E] tabular-nums">
                    {isUK ? UK_BRAND_PARTNERS.length : BRAND_PARTNERS.length}
                  </p>
                  <p className="mt-2.5 text-[13px] font-semibold text-[#111317]">
                    {isUK
                      ? UK_RESULTS_COPY.secondMetricLabel
                      : 'Active Partner Organizations'}
                  </p>
                </div>
                <p className="mt-4 sm:mt-5 text-[12px] leading-[1.58] text-[#525866]">
                  {isUK
                    ? UK_RESULTS_COPY.secondMetricBody
                    : `${BRAND_PARTNERS.map((b) => b.name).join(', ')} — across construction, remedial, and specialist trade sectors.`}
                </p>
              </div>
            </div>

            <div className="pt-6 sm:pt-7 pb-2 flex flex-1 flex-col justify-between">
              <div>
                <h3 className="font-display text-[17px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#0A224E] leading-[1.22]">
                  {isUK
                    ? UK_RESULTS_COPY.subHeadline
                    : `${verifiedNoticeCount} Official NSW Government Approval Notices`}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[#525866]">
                  {isUK
                    ? UK_RESULTS_COPY.subBody
                    : 'Zero anonymous claims—every outcome shown here links directly to its formal notice, acceptance letter, or client confirmation.'}
                </p>
              </div>

              <div className="mt-6 border-t hairline-border pt-5 flex flex-wrap items-center gap-3">
                {onBrowseSamples && (
                  <button
                    type="button"
                    onClick={onBrowseSamples}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0A224E] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#0E2C63] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                    <span>
                      Browse {isUK ? UK_CLIENT_SAMPLES.length : CLIENT_SAMPLES.length} Sample PDFs
                    </span>
                  </button>
                )}

                {onOpenProof && (
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('official-proofs')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border hairline-border bg-[#F6F7F9] px-5 py-2 text-[12px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>Jump to Proof Gallery</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Wins & Approvals — open 3-column hairline ledger */}
        <div id="recent-wins" className="mt-14 sm:mt-16 scroll-mt-24">
          <p className="eyebrow-label text-[#2E5E8A] mb-5 sm:mb-6">
            {isUK ? UK_RESULTS_COPY.winsEyebrow : 'Recent Wins & Approvals'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b hairline-border divide-y md:divide-y-0 md:divide-x divide-[#0A224E]/[0.08]">
            {RECENT_OUTCOMES.map((outcome, idx) => (
              <div
                key={outcome.id}
                className={`py-6 sm:py-8 flex flex-col ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === RECENT_OUTCOMES.length - 1
                      ? 'md:pl-8'
                      : 'md:px-8'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow-label text-[10.5px] text-[#525866]">
                      {outcome.category}
                    </span>
                    <span className="font-display text-[12px] font-medium text-[#2E5E8A] tabular-nums">
                      {outcome.index}
                    </span>
                  </div>
                  <h3 className="font-display mt-2.5 text-[15.5px] sm:text-[16.5px] font-bold tracking-[-0.02em] leading-[1.24] text-[#0A224E]">
                    {outcome.headline}
                  </h3>
                </div>
                <p className="mt-2.5 text-[12px] leading-[1.58] text-[#525866]">
                  {outcome.summary}
                </p>

                {outcome.proofId && onOpenProof && (
                  <button
                    type="button"
                    onClick={() => onOpenProof(outcome.proofId!)}
                    className="mt-auto pt-3.5 inline-flex items-center gap-1.5 self-start text-[11.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                    <span>View Official Notice</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Client Video Testimonial Slot — Ready for real video upload */}
        <div
          id="video-testimonial"
          className="mt-14 sm:mt-16 scroll-mt-24 rounded-2xl border hairline-border bg-[#F9F9FB] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="relative lg:col-span-6 bg-[#0A224E] min-h-[220px] sm:min-h-[260px] flex items-center justify-center overflow-hidden">
              {videoSlot.available && videoSlot.videoUrl ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={videoSlot.posterUrl || undefined}
                  src={videoSlot.videoUrl}
                  aria-label={videoSlot.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <img
                    src={videoSlot.posterUrl}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale opacity-20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07193B]/95 via-[#0A224E]/85 to-[#0A224E]/70"
                  />
                  <div className="relative flex flex-col items-center text-center px-6 py-8">
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white"
                    >
                      <Film className="h-6 w-6 text-[#7EA8CC]" />
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7EA8CC]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{videoSlot.statusLabel}</span>
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium text-white/85">
                      {videoSlot.eyebrow}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
              <div>
                <p className="eyebrow-label text-[#2E5E8A]">
                  <span>{videoSlot.eyebrow}</span>
                  {!videoSlot.available && (
                    <span className="whitespace-nowrap text-[#525866]">
                      {' '}
                      &middot; {videoSlot.statusLabel}
                    </span>
                  )}
                </p>
                <h3
                  className="font-display mt-2.5 text-[20px] sm:text-[23px] font-bold tracking-[-0.025em] leading-[1.2] text-[#0A224E]"
                  style={{ textWrap: 'balance' }}
                >
                  {videoSlot.title}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.64] text-[#525866]">
                  {videoSlot.description}
                </p>
                {videoSlot.clientLabel && (
                  <p className="mt-3 text-[12px] font-semibold text-[#0A224E]">
                    {videoSlot.clientLabel}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-5 border-t hairline-border flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${
                    isUK
                      ? 'UK%20Client%20Reference%20Request'
                      : 'Client%20Reference%20Request'
                  }`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0A224E] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#0E2C63] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                  <span>Request a Reference</span>
                </a>
                {onOpenProof && (
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('official-proofs')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border hairline-border bg-[#F6F7F9] px-5 py-2 text-[12px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>View Official Letters</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Publicly Visible Official Government Approvals Gallery */}
        {onOpenProof && (
          <div id="official-proofs" className="mt-16 sm:mt-20 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-10">
              <div className="max-w-2xl">
                <p className="eyebrow-label text-[#2E5E8A]">
                  {isUK
                    ? UK_RESULTS_COPY.proofsEyebrow
                    : 'Verified Documentation'}
                </p>
                <h3
                  className="font-display mt-2 text-[clamp(1.22rem,2.1vw,1.72rem)] font-bold tracking-[-0.025em] leading-[1.18] text-[#0A224E]"
                  style={{ textWrap: 'balance' }}
                >
                  {isUK
                    ? UK_RESULTS_COPY.proofsHeadline
                    : 'Official NSW Government approvals & panel letters.'}
                </h3>
                <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.58] text-[#525866]">
                  {isUK
                    ? UK_RESULTS_COPY.proofsBody
                    : 'Real client outcomes backed by formal approval documentation. Click any document to read full size.'}
                </p>
              </div>

              {onOpenBrief && (
                <button
                  type="button"
                  onClick={() => onOpenBrief('Tender Advisory')}
                  className="inline-flex min-h-[38px] items-center gap-2 self-start md:self-auto rounded-full bg-[#0A224E] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#0D2B61] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] focus-visible:ring-offset-2"
                >
                  <span>Qualify Your Business</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
              {OFFICIAL_PROOFS.map((doc, idx) => (
                <article
                  key={doc.id}
                  className="group flex flex-col border hairline-border bg-[#F9F9FB] rounded-2xl overflow-hidden transition-colors hover:border-[#2E5E8A]/70"
                >
                  {/* Visible High-Trust Document Preview Frame */}
                  <button
                    type="button"
                    onClick={() => onOpenProof(doc.id)}
                    aria-label={`Open full view of ${doc.title}`}
                    className="relative block w-full bg-[#EAECEF] px-4 pt-5 pb-0 sm:px-5 sm:pt-6 text-left overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2E5E8A]"
                  >
                    <div className="relative mx-auto max-w-[320px] overflow-hidden rounded-t-md border border-b-0 border-[#0A224E]/[0.1] bg-white shadow-[0_14px_32px_-16px_rgba(10,34,78,0.22)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
                      <img
                        src={doc.image}
                        alt={doc.alt}
                        className="block w-full aspect-[4/4.85] object-cover object-top"
                      />
                    </div>
                  </button>

                  {/* Caption & Action Row */}
                  <div className="flex flex-1 flex-col justify-between bg-white border-t hairline-border px-5 py-4 sm:px-5 sm:py-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="eyebrow-label text-[9.5px] text-[#2E5E8A] truncate">
                          {doc.authority}
                        </span>
                        <span className="font-display text-[11.5px] font-medium text-[#525866] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                      </div>
                      <h4 className="font-display mt-1.5 text-[14.5px] sm:text-[15px] font-bold tracking-[-0.02em] leading-[1.25] text-[#0A224E]">
                        {doc.shortLabel}
                      </h4>
                      <p className="mt-1 text-[11.5px] leading-[1.5] text-[#525866]">
                        <span className="font-medium text-[#111317]">
                          {doc.client}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-[#2E5E8A]">
                          &middot;
                        </span>
                        <span>{doc.dateLabel}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] leading-[1.45] text-[#525866]/85">
                        {doc.reference}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProof(doc.id)}
                      className="mt-3.5 pt-3 border-t hairline-border inline-flex w-full items-center justify-between text-[11.5px] font-semibold text-[#0A224E] group-hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                    >
                      <span>View Full Sample</span>
                      <Maximize2 className="h-3 w-3 text-[#2E5E8A]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {onBrowseSamples && (
              <div className="mt-8 flex justify-center sm:justify-start">
                <button
                  type="button"
                  onClick={onBrowseSamples}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border hairline-border bg-[#F6F7F9] px-5 py-2 text-[12px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
                >
                  <span>
                    Browse {isUK ? UK_CLIENT_SAMPLES.length : CLIENT_SAMPLES.length} Client Sample Documents
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
