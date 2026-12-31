import { ArrowUpRight, Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { useRegion } from '../context/RegionContext';
import { CONTACT_EMAIL } from '../data/content';
import {
  AU_PACKAGES,
  AU_PAYMENT_TERMS,
  BOOK_CALL_LABEL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  UK_PACKAGES,
  UK_PAYMENT_TERMS,
  buildWhatsAppUrl,
} from '../data/packages';

interface PackagesSectionProps {
  onBookCall: () => void;
}

export function PackagesSection({ onBookCall }: PackagesSectionProps) {
  const { isUK } = useRegion();
  const packages = isUK ? UK_PACKAGES : AU_PACKAGES;
  const paymentTerms = isUK ? UK_PAYMENT_TERMS : AU_PAYMENT_TERMS;

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="border-t hairline-border bg-[#F9F9FB] py-16 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow-label text-[#2E5E8A]">
              {isUK ? 'UK Fixed-Fee Packages' : 'Australia Fixed-Fee Packages'}
            </p>
            <h2
              id="packages-heading"
              className="font-display mt-2.5 text-[clamp(1.48rem,2.6vw,2.2rem)] font-bold tracking-[-0.028em] leading-[1.14] text-[#0A224E]"
              style={{ textWrap: 'balance' }}
            >
              {isUK
                ? 'Clear UK pricing before any work starts.'
                : 'Clear Australian pricing before any work starts.'}
            </h2>
            <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#525866]">
              {isUK
                ? 'Choose the level of support you need for UK public-sector tenders, frameworks, and commercial bids. No success fees, no surprises.'
                : 'Choose the level of support you need for NSW panel applications, prequalification, and tender submissions. No success fees, no surprises.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onBookCall}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 self-start lg:self-auto rounded-full bg-white border hairline-border px-5 py-2 text-[12.5px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] hover:text-[#2E5E8A] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
          >
            <span>{BOOK_CALL_LABEL}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Column Pricing Grid — Equal Height & Bottom-Aligned CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <article
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-6 sm:p-8 transition-colors ${
                  isFeatured
                    ? 'bg-[#0A224E] border-[#0A224E] text-white'
                    : 'bg-white hairline-border text-[#111317] hover:border-[#2E5E8A]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-display text-[11.5px] font-semibold tracking-[0.06em] uppercase ${
                      isFeatured ? 'text-[#7EA8CC]' : 'text-[#2E5E8A]'
                    }`}
                  >
                    Package {pkg.index}
                  </span>
                  {pkg.priceNote === 'fixed' ? (
                    <span
                      className={`text-[11px] font-medium ${
                        isFeatured ? 'text-white/75' : 'text-[#525866]'
                      }`}
                    >
                      Fixed fee
                    </span>
                  ) : (
                    <span
                      className={`text-[11px] font-medium ${
                        isFeatured ? 'text-white/75' : 'text-[#525866]'
                      }`}
                    >
                      Starting fee
                    </span>
                  )}
                </div>

                <h3
                  className={`font-display mt-3 text-[20px] sm:text-[21px] font-bold tracking-[-0.022em] leading-[1.2] ${
                    isFeatured ? 'text-white' : 'text-[#0A224E]'
                  }`}
                >
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  {pkg.priceNote === 'from' && (
                    <span
                      className={`text-[12.5px] font-medium ${
                        isFeatured ? 'text-white/70' : 'text-[#525866]'
                      }`}
                    >
                      from
                    </span>
                  )}
                  <span
                    className={`font-display text-[36px] sm:text-[40px] font-bold leading-none tracking-[-0.035em] tabular-nums ${
                      isFeatured ? 'text-white' : 'text-[#0A224E]'
                    }`}
                  >
                    {pkg.price}
                  </span>
                  {pkg.priceNote === 'fixed' && (
                    <span
                      className={`text-[12.5px] font-medium ${
                        isFeatured ? 'text-white/70' : 'text-[#525866]'
                      }`}
                    >
                      fixed
                    </span>
                  )}
                </div>

                <p
                  className={`mt-3 text-[13px] leading-[1.58] ${
                    isFeatured ? 'text-white/80' : 'text-[#525866]'
                  }`}
                >
                  {pkg.tagline}
                </p>

                <div
                  className={`my-6 h-px ${
                    isFeatured ? 'bg-white/15' : 'bg-[#0A224E]/[0.08]'
                  }`}
                />

                <ul className="flex-1 space-y-3">
                  {pkg.features.map((feature) => {
                    const isExclusivity = feature.startsWith('Exclusivity:');
                    return (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-[13px] leading-[1.52] ${
                          isFeatured ? 'text-white/90' : 'text-[#1E2430]'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isFeatured ? 'text-[#7EA8CC]' : 'text-[#2E5E8A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          {isExclusivity ? (
                            <>
                              <strong
                                className={
                                  isFeatured
                                    ? 'font-semibold text-white'
                                    : 'font-semibold text-[#0A224E]'
                                }
                              >
                                Exclusivity:
                              </strong>
                              {feature.slice('Exclusivity:'.length)}
                            </>
                          ) : (
                            feature
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 pt-2 shrink-0">
                  <a
                    href={buildWhatsAppUrl(pkg.whatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC] ${
                      isFeatured
                        ? 'bg-white text-[#0A224E] hover:bg-[#F2F4F8]'
                        : 'bg-[#0A224E] text-white hover:bg-[#0E2C63]'
                    }`}
                  >
                    <MessageCircle
                      className={`h-4 w-4 shrink-0 ${
                        isFeatured ? 'text-[#2E5E8A]' : 'text-[#7EA8CC]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{pkg.ctaLabel}</span>
                  </a>
                  <p
                    className={`mt-2.5 text-center text-[11px] ${
                      isFeatured ? 'text-white/65' : 'text-[#525866]'
                    }`}
                  >
                    Opens WhatsApp &middot; {CONTACT_PHONE_DISPLAY}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* How Payment Works — Clean Hairline Summary Strip */}
        <div className="mt-10 sm:mt-12 rounded-2xl border hairline-border bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow-label text-[#2E5E8A]">
                {isUK ? 'How Payment Works (UK)' : 'How Payment Works (Australia)'}
              </p>
              <h3 className="font-display mt-2 text-[19px] font-bold tracking-[-0.02em] text-[#0A224E]">
                Transparent terms agreed in writing.
              </h3>
              <div className="mt-4 flex flex-col items-start gap-2 text-[12.5px]">
                <a
                  href={CONTACT_PHONE_TEL}
                  className="inline-flex items-center gap-2 font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                  <span className="tabular-nums">{CONTACT_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    isUK ? 'UK Tender Package Enquiry' : 'Australian Tender Package Enquiry'
                  )}`}
                  className="inline-flex items-center gap-2 font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t lg:border-t-0 lg:border-l hairline-border pt-5 lg:pt-0 lg:pl-8">
              {paymentTerms.map((term) => (
                <li
                  key={term}
                  className="flex items-start gap-2.5 text-[13px] leading-[1.58] text-[#1E2430]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E5E8A]"
                    aria-hidden="true"
                  />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
