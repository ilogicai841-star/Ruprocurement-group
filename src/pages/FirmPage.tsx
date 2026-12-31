import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  FIRM_PRINCIPLES,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  type NavRoute,
  type ServiceOption,
} from '../data/content';
import {
  BOOK_CALL_LABEL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  WHATSAPP_URL,
} from '../data/packages';
import {
  createBriefReference,
  hasValidationErrors,
  validateBriefForm,
  type BriefFormErrors,
  type BriefFormValues,
  type SubmittedBriefRecord,
} from '../utils/advisory';
import { FaqSection } from '../components/FaqSection';
import { SectionRule, SubpageHeader } from '../components/SubpageHeader';
import { ToolsMarquee } from '../components/ToolsMarquee';
import { useRegion } from '../context/RegionContext';
import { UK_FIRM_PRINCIPLES } from '../data/ukContent';

const STORAGE_KEY = 'ru_procurement_last_brief';

interface FirmPageProps {
  focus?: string;
  onOpenBrief: (service?: ServiceOption) => void;
  onOpenCapabilities: () => void;
  onNavigate?: (route: NavRoute, params?: Record<string, string>) => void;
}

export function FirmPage({
  focus,
  onOpenBrief,
  onOpenCapabilities,
  onNavigate,
}: FirmPageProps) {
  const { isUK } = useRegion();
  const principles = isUK ? UK_FIRM_PRINCIPLES : FIRM_PRINCIPLES;
  const [copied, setCopied] = useState(false);
  const [formValues, setFormValues] = useState<BriefFormValues>({
    name: '',
    organization: '',
    email: '',
    service: 'Tender Advisory',
    timeline: TIMELINE_OPTIONS[1],
    projectBrief: '',
  });
  const [errors, setErrors] = useState<BriefFormErrors>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedBriefRecord | null>(null);

  const isContactView = focus === 'contact';

  useEffect(() => {
    if (!focus || focus === 'contact') return;
    const id = focus === 'principles' ? 'principles' : focus === 'faq' ? 'faq' : '';
    if (!id) return;
    const timer = window.setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focus]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  const updateField = <K extends keyof BriefFormValues>(
    field: K,
    value: BriefFormValues[K]
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBriefForm(formValues);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const record: SubmittedBriefRecord = {
      ...formValues,
      name: formValues.name.trim(),
      organization: formValues.organization.trim(),
      email: formValues.email.trim(),
      projectBrief: formValues.projectBrief.trim(),
      referenceId: createBriefReference(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors in restricted iframes.
    }

    setSubmittedRecord(record);
    setErrors({});
  };

  const inputBase =
    'mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-[13.5px] text-[#111317] placeholder:text-[#525866]/55 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]/50 focus-visible:border-[#2E5E8A]';

  if (isContactView) {
    return (
      <div className="animate-fade-in bg-white">
        {/* Ecologiq-inspired Atmospheric Navy Contact Hero with Curved White Arch */}
        <section className="ru-contact-grid relative pt-[124px] sm:pt-[144px] pb-24 sm:pb-28 text-center text-white overflow-hidden">
          <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
            <h1
              className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.12] text-white"
              style={{ textWrap: 'balance' }}
            >
              Let&rsquo;s build what&rsquo;s next,{' '}
              <span className="text-[#7EA8CC]">together</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[13.5px] sm:text-[14.5px] leading-[1.7] text-white/80">
              {isUK
                ? 'Speak with our UK advisory team about upcoming framework deadlines, ITT submissions, or confidential JCT/NEC4 contract reviews.'
                : 'Speak with our advisory team about upcoming tender deadlines, NSW scheme approvals, or confidential contract audits.'}
            </p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('contact-desk')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-7 py-2.5 text-[13px] font-semibold text-[#0A224E] shadow-[0_14px_30px_-12px_rgba(4,14,34,0.45)] hover:bg-[#F2F4F8] transition-colors cursor-pointer"
              >
                <span>Send a message</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-14 w-full text-white"
          >
            <path d="M0,64 Q720,0 1440,64 L1440,64 L0,64 Z" fill="currentColor" />
          </svg>
        </section>

        {/* Ecologiq-style Two-Column Contact Section: Soft Gray Info Cards + Real Validated Form */}
        <section
          id="contact-desk"
          className="bg-white pt-10 pb-20 sm:pt-14 sm:pb-24 scroll-mt-20"
        >
          <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
            <h2 className="font-display text-center text-[clamp(1.45rem,2.4vw,1.95rem)] font-bold tracking-[-0.025em] text-[#111317]">
              Get in touch with our team
            </h2>

            <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Soft Gray Direct Advisory Desk Cards */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-[16px] bg-[#F4F5F7] p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#0A224E]">
                    <Mail className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                    <span>Advisory Desk</span>
                  </div>
                  <h3 className="font-display mt-2.5 text-[16px] font-bold text-[#111317]">
                    Discuss your next mandate
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.65] text-[#525866]">
                    {isUK
                      ? 'For framework deadlines, ITT submissions, or contract risk reviews across the United Kingdom.'
                      : 'For tender deadlines, panel submissions, or contract risk reviews across NSW and Australia.'}
                  </p>
                  <div className="mt-4 space-y-2.5 border-t border-[#0A224E]/[0.08] pt-3.5">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-4 text-[12.5px] font-semibold text-white hover:bg-[#1A8849] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp &middot; {CONTACT_PHONE_DISPLAY}</span>
                    </a>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <a
                        href={CONTACT_PHONE_TEL}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                        <span>{CONTACT_PHONE_DISPLAY}</span>
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=Procurement%20or%20Tender%20Enquiry`}
                        className="text-[12.5px] font-medium text-[#0A224E] hover:text-[#2E5E8A] transition-colors"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#525866]" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="rounded-[16px] bg-[#F4F5F7] p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#0A224E]">
                    <Building2 className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                    <span>Coverage &amp; Priority Deadlines</span>
                  </div>
                  <h3 className="font-display mt-2.5 text-[16px] font-bold text-[#111317]">
                    {isUK
                      ? 'UK & International Procurement'
                      : 'NSW & National Procurement'}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.65] text-[#525866]">
                    Standard response within one business day after conflict
                    clearance. Closing date under 2 weeks? Include your deadline
                    in the brief for priority same-day review by our team.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-[#0A224E]/[0.08] pt-3.5">
                    <button
                      type="button"
                      onClick={onOpenCapabilities}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                      <span>Capability Statement</span>
                    </button>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=Urgent%20Tender%20Deadline`}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                      <span>Email Team Directly</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Direct Inquiry Form */}
              <div className="lg:col-span-7">
                {submittedRecord ? (
                  <div className="rounded-[16px] border hairline-border bg-[#F9F9FB] p-7 sm:p-9 animate-fade-in">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A224E] text-[#7EA8CC]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-5 text-[21px] font-bold tracking-[-0.02em] text-[#0A224E]">
                      Message received.
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.68] text-[#525866]">
                      Thank you, {submittedRecord.name}. Your inquiry has been
                      logged under reference{' '}
                      <span className="font-semibold text-[#0A224E] tabular-nums">
                        {submittedRecord.referenceId}
                      </span>
                      . Our advisory team will respond to{' '}
                      <span className="font-medium text-[#111317]">
                        {submittedRecord.email}
                      </span>{' '}
                      within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRecord(null);
                        setFormValues({
                          name: '',
                          organization: '',
                          email: '',
                          service: 'Tender Advisory',
                          timeline: TIMELINE_OPTIONS[1],
                          projectBrief: '',
                        });
                      }}
                      className="mt-6 inline-flex min-h-[40px] items-center justify-center rounded-full border hairline-border bg-white px-5 py-2 text-[12.5px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[12.5px] font-semibold text-[#111317]"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          value={formValues.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          placeholder="Jordan Matthews"
                          aria-invalid={Boolean(errors.name)}
                          className={`${inputBase} ${
                            errors.name ? 'border-red-500' : 'border-[#D8DDE6]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-[11.5px] text-red-700">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block text-[12.5px] font-semibold text-[#111317]"
                        >
                          Organisation <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          autoComplete="organization"
                          value={formValues.organization}
                          onChange={(e) =>
                            updateField('organization', e.target.value)
                          }
                          placeholder="Company or public entity"
                          aria-invalid={Boolean(errors.organization)}
                          className={`${inputBase} ${
                            errors.organization
                              ? 'border-red-500'
                              : 'border-[#D8DDE6]'
                          }`}
                        />
                        {errors.organization && (
                          <p className="mt-1 text-[11.5px] text-red-700">
                            {errors.organization}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12.5px] font-semibold text-[#111317]"
                      >
                        Work Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={formValues.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder={
                          isUK
                            ? 'name@organisation.co.uk'
                            : 'name@organisation.com.au'
                        }
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputBase} ${
                          errors.email ? 'border-red-500' : 'border-[#D8DDE6]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11.5px] text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-[12.5px] font-semibold text-[#111317]"
                        >
                          Practice Area
                        </label>
                        <select
                          id="contact-service"
                          value={formValues.service}
                          onChange={(e) =>
                            updateField(
                              'service',
                              e.target.value as ServiceOption
                            )
                          }
                          className={`${inputBase} border-[#D8DDE6] cursor-pointer`}
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-timeline"
                          className="block text-[12.5px] font-semibold text-[#111317]"
                        >
                          Target Timeline
                        </label>
                        <select
                          id="contact-timeline"
                          value={formValues.timeline}
                          onChange={(e) =>
                            updateField('timeline', e.target.value)
                          }
                          className={`${inputBase} border-[#D8DDE6] cursor-pointer`}
                        >
                          {TIMELINE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brief"
                        className="block text-[12.5px] font-semibold text-[#111317]"
                      >
                        Message / Project Brief{' '}
                        <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="contact-brief"
                        rows={4}
                        value={formValues.projectBrief}
                        onChange={(e) =>
                          updateField('projectBrief', e.target.value)
                        }
                        placeholder="Outline your tender deadline, scheme objective, or contract review needs..."
                        aria-invalid={Boolean(errors.projectBrief)}
                        className={`${inputBase} resize-none ${
                          errors.projectBrief
                            ? 'border-red-500'
                            : 'border-[#D8DDE6]'
                        }`}
                      />
                      {errors.projectBrief && (
                        <p className="mt-1 text-[11.5px] text-red-700">
                          {errors.projectBrief}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A224E] px-7 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0E2C63] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] focus-visible:ring-offset-2"
                      >
                        <span>Send Message</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        <FaqSection />
        <ToolsMarquee />
      </div>
    );
  }

  return (
    <div className="animate-fade-in bg-white">
      {/* Ecologiq-style Centered About Header */}
      <SubpageHeader
        title="About"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'About' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Ecologiq-style "Our Purpose." Narrative Block paired with Sydney Harbour photography */}
      <section className="pt-6 pb-16 sm:pt-10 sm:pb-24 bg-white">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#111317]">
                Our Purpose.
              </h2>

              <p className="font-display mt-4 text-[17px] sm:text-[19px] font-bold leading-[1.38] tracking-[-0.015em] text-[#0A224E]">
                To bring commercial precision, compliance clarity, and calm
                executive discipline to every tender and contract award.
              </p>

              <p className="mt-4 text-[13.5px] italic text-[#2E5E8A]">
                &ldquo;Structured procurement built for defensible outcomes and
                long-term margin protection.&rdquo;
              </p>

              <p className="mt-5 text-[13.5px] leading-[1.76] text-[#525866]">
                {isUK
                  ? 'RU Procurement & Contract Solutions UK extends our international advisory practice to serve UK directors, estimators, and service operators competing across public sector frameworks and commercial contracts. From the outset, our focus has been on turning dense tender packs into clear, auditable submissions.'
                  : 'RU Procurement & Contract Solutions was established with a clear intent: to bring '}
                {!isUK && (
                  <>
                    <strong className="font-semibold text-[#111317]">
                      rigorous tendering discipline, contract governance, and
                      practical commercial judgment
                    </strong>{' '}
                    together for directors, estimators, and growing contractors
                    competing in demanding public and private sectors. From the
                    outset, our focus has been on translating dense compliance
                    criteria into clear, auditable submissions.
                  </>
                )}
              </p>

              <p className="mt-4 text-[13.5px] leading-[1.76] text-[#525866]">
                {isUK ? (
                  <>
                    As compliance standards under the Procurement Act 2023,
                    SSIP, and social value frameworks have evolved, our team has
                    remained deliberately{' '}
                    <strong className="font-semibold text-[#111317]">
                      collaborative, discreet, and commercially grounded
                    </strong>
                    . Working alongside leadership across construction, glazing,
                    property, and facilities sectors, we safeguard margin under
                    JCT, NEC4, and service agreements from brief to award.
                  </>
                ) : (
                  <>
                    As regulatory expectations and scheme standards across NSW and
                    Australia have tightened, our practice has remained
                    deliberately{' '}
                    <strong className="font-semibold text-[#111317]">
                      team-based, collaborative, and confidential
                    </strong>
                    . Our tender writers, contract analysts, and procurement
                    specialists work together alongside business owners—protecting
                    margin before signature and aligning every schedule with
                    real-world delivery capacity.
                  </>
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate('/firm', { focus: 'contact' });
                    } else {
                      onOpenBrief('Tender Advisory');
                    }
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0A224E] px-6 py-2.5 text-[12.5px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-[#0E2C63] transition-colors cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenCapabilities}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                  <span>View Capability Statement</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-2">
              <div className="rounded-2xl border hairline-border bg-[#F6F7F9] p-7 sm:p-9">
                <div className="flex items-center gap-2 text-[#2E5E8A]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <p className="eyebrow-label text-[10.5px]">
                    Direct Advisory Access
                  </p>
                </div>

                <h3
                  className="font-display mt-3 text-[21px] sm:text-[23px] font-bold tracking-[-0.022em] leading-[1.22] text-[#0A224E]"
                  style={{ textWrap: 'balance' }}
                >
                  Speak directly with our tender desk before you commit.
                </h3>

                <p className="mt-3 text-[13.5px] leading-[1.68] text-[#525866]">
                  {isUK
                    ? 'Every engagement begins with a straight eligibility check and a fixed fee agreed in writing. No success fees, no surprises, and strict exclusivity once your deposit is paid.'
                    : 'Every engagement begins with a straight eligibility check and a fixed fee agreed in writing. No success fees, no surprises, and strict exclusivity once your deposit is paid.'}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-[#0A224E]/[0.08] pt-5 text-[13px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#525866]">WhatsApp &amp; Phone</span>
                    <a
                      href={CONTACT_PHONE_TEL}
                      className="font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors tabular-nums"
                    >
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#525866]">Direct Email</span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#525866]">Eligibility Answer</span>
                    <span className="font-semibold text-[#0A224E]">
                      Within 48 hours
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-5 text-[13px] font-semibold text-white hover:bg-[#1A8849] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp us</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenBrief('Tender Advisory')}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0A224E] px-5 text-[12.5px] font-semibold text-white hover:bg-[#0E2C63] transition-colors cursor-pointer"
                  >
                    <span>Book 15-min call</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-[11.5px] text-[#525866]">
                  {BOOK_CALL_LABEL}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles — Soft Surface Corporate Grid */}
      <section
        id="principles"
        className="bg-[#F6F7F9] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <SectionRule title="Operating Principles" />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((item) => (
              <div
                key={item.number}
                className="rounded-[16px] bg-white p-7 sm:p-8 border hairline-border"
              >
                <span className="font-display text-[12px] font-semibold text-[#2E5E8A] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-display mt-3 text-[18px] font-bold tracking-[-0.02em] text-[#0A224E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#525866]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <ToolsMarquee />
    </div>
  );
}
