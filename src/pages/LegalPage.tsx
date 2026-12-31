import { Mail, MessageCircle, Phone } from 'lucide-react';
import { SubpageHeader } from '../components/SubpageHeader';
import { useRegion } from '../context/RegionContext';
import { CONTACT_EMAIL, type NavRoute } from '../data/content';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  WHATSAPP_URL,
} from '../data/packages';

interface LegalPageProps {
  kind: 'privacy' | 'terms';
  onNavigate?: (route: NavRoute, params?: Record<string, string>) => void;
}

export function LegalPage({ kind, onNavigate }: LegalPageProps) {
  const { isUK } = useRegion();
  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';

  return (
    <div className="animate-fade-in bg-white">
      <SubpageHeader
        title={title}
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: title }]}
        onNavigate={onNavigate}
      />

      <section className="py-10 sm:py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <div className="border-b hairline-border pb-6">
            <p className="eyebrow-label text-[#2E5E8A]">
              {isUK ? 'United Kingdom & International' : 'Australia & International'}
            </p>
            <p className="mt-3 text-[13.5px] leading-[1.7] text-[#525866]">
              Last updated: December 2026 &middot; Applies to{' '}
              <span className="font-medium text-[#0A224E]">
                ruprocurementgroup.com
              </span>{' '}
              and advisory engagements delivered by RU Procurement &amp; Contract
              Solutions{isUK ? ' UK' : ''}.
            </p>
          </div>

          {isPrivacy ? (
            <div className="mt-8 space-y-8 text-[14px] leading-[1.74] text-[#333A48]">
              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  1. Information we collect
                </h2>
                <p className="mt-2.5">
                  When you submit a brief, book a 15-minute call, email us, or
                  message us on WhatsApp, we collect the details you provide:
                  your name, company or organisation name, email address, phone
                  number, target deadline, and any tender or contract documents
                  you share with us for review.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  2. How we use your information
                </h2>
                <p className="mt-2.5">
                  We use your information strictly to assess tender eligibility,
                  run conflict-of-interest checks, prepare your documents and
                  submissions, respond to enquiries, and deliver the advisory
                  services you request. We do not sell, rent, or trade your
                  contact details or commercial documents to third parties.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  3. Confidentiality of tender records
                </h2>
                <p className="mt-2.5">
                  Pricing schedules, insurance certificates, licences, method
                  statements, and draft agreements shared with us are treated as
                  confidential commercial information and are accessed only for
                  the agreed advisory scope.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  4. Browser storage &amp; third-party links
                </h2>
                <p className="mt-2.5">
                  Brief forms on this website may store your most recent draft
                  reference locally in your browser so you can review it after
                  submission. When you click a WhatsApp button, you leave this
                  site and communicate via WhatsApp under its own privacy terms.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  5. Your privacy rights &amp; retention
                </h2>
                <p className="mt-2.5">
                  {isUK
                    ? 'Under UK GDPR and the Data Protection Act 2018, you may request access to, correction of, or deletion of personal data we hold about you at any time.'
                    : 'In line with the Australian Privacy Principles (Privacy Act 1988), you may request access to, correction of, or deletion of personal information we hold about you at any time.'}{' '}
                  We keep enquiry and client records only for as long as needed
                  to deliver services or meet legal and accounting obligations.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-8 text-[14px] leading-[1.74] text-[#333A48]">
              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  1. Fixed-fee scope before work starts
                </h2>
                <p className="mt-2.5">
                  All paid advisory packages are delivered for a fixed fee
                  agreed in writing before work commences. There are no success
                  fees and no hidden charges. Any work outside the agreed scope
                  will be quoted separately for your written approval.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  2. Payment terms
                </h2>
                <ul className="mt-2.5 list-disc pl-5 space-y-2">
                  <li>
                    {isUK
                      ? 'Tender Eligibility Check (£149 fixed): paid upfront prior to review.'
                      : 'Eligibility Check (A$299 fixed): paid upfront prior to review.'}
                  </li>
                  <li>
                    {isUK
                      ? 'Document Preparation (from £495) and Full Tender Support (from £1,495): 50% deposit before work starts, remaining balance due before final submission.'
                      : 'Document & Panel Preparation (from A$995) and Full Tender / Panel Submission Support (from A$2,995): 50% deposit before work starts, remaining balance due before final submission.'}
                  </li>
                  <li>
                    {isUK
                      ? 'If you proceed to Full Tender Support for the same contract, the £149 Eligibility Check fee is credited in full.'
                      : 'If you proceed to Full Submission Support for the same opportunity, the A$299 Eligibility Check fee is credited in full.'}
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  3. Exclusivity on live contracts
                </h2>
                <p className="mt-2.5">
                  For Full Tender Support and Full Submission Support, once your
                  deposit is paid, we will not assist any competing bidder on
                  the same contract or opportunity.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  4. Client evidence &amp; honest outcome policy
                </h2>
                <p className="mt-2.5">
                  You remain responsible for ensuring all licences, insurances,
                  turnover figures, references, and operational claims you give
                  us are accurate and truthful. We cannot guarantee a tender win
                  — no honest consultant can. We guarantee a compliant, complete
                  submission based on the true evidence you provide.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  5. Not formal legal representation
                </h2>
                <p className="mt-2.5">
                  Our advisory service provides commercial procurement,
                  tendering, and contract risk support. It does not constitute
                  regulated solicitor or barrister legal advice.
                </p>
              </div>
            </div>
          )}

          {/* Direct Contact Card */}
          <div className="mt-12 rounded-2xl border hairline-border bg-[#F6F7F9] p-6 sm:p-7">
            <h3 className="font-display text-[17px] font-bold text-[#0A224E]">
              Questions about these {isPrivacy ? 'privacy practices' : 'terms'}?
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#525866]">
              Contact RU Procurement &amp; Contract Solutions{isUK ? ' UK' : ''}{' '}
              directly using any of the options below.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-[13px] font-semibold text-[#0A224E]">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  isPrivacy ? 'Privacy Policy Enquiry' : 'Terms of Service Enquiry'
                )}`}
                className="inline-flex items-center gap-2 hover:text-[#2E5E8A] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#2E5E8A]" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                href={CONTACT_PHONE_TEL}
                className="inline-flex items-center gap-2 hover:text-[#2E5E8A] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#2E5E8A]" aria-hidden="true" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#2E5E8A] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#2E5E8A]" aria-hidden="true" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
