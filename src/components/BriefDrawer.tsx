import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import {
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  type ServiceOption,
} from '../data/content';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  WHATSAPP_URL,
} from '../data/packages';
import { useRegion } from '../context/RegionContext';
import {
  createBriefReference,
  hasValidationErrors,
  validateBriefForm,
  type BriefFormErrors,
  type BriefFormValues,
  type SubmittedBriefRecord,
} from '../utils/advisory';

const STORAGE_KEY = 'ru_procurement_last_brief';

interface BriefDrawerProps {
  open: boolean;
  initialService: ServiceOption;
  onClose: () => void;
}

export function BriefDrawer({
  open,
  initialService,
  onClose,
}: BriefDrawerProps) {
  const { isUK } = useRegion();
  const [values, setValues] = useState<BriefFormValues>({
    name: '',
    organization: '',
    email: '',
    service: initialService,
    timeline: TIMELINE_OPTIONS[1],
    projectBrief: '',
  });
  const [errors, setErrors] = useState<BriefFormErrors>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedBriefRecord | null>(null);

  useEffect(() => {
    setValues((prev) => ({ ...prev, service: initialService }));
  }, [initialService]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && !submittedRecord) {
        // Keep form fresh unless user just submitted; saved brief accessible on confirm.
        void saved;
      }
    } catch {
      // Ignore storage access errors in restricted iframes.
    }
  }, [open, submittedRecord]);

  if (!open) return null;

  const updateField = <K extends keyof BriefFormValues>(
    field: K,
    value: BriefFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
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
    const validationErrors = validateBriefForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const record: SubmittedBriefRecord = {
      ...values,
      name: values.name.trim(),
      organization: values.organization.trim(),
      email: values.email.trim(),
      projectBrief: values.projectBrief.trim(),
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
      // Ignore storage quota / restriction errors.
    }

    setSubmittedRecord(record);
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setValues({
      name: '',
      organization: '',
      email: '',
      service: initialService,
      timeline: TIMELINE_OPTIONS[1],
      projectBrief: '',
    });
    setErrors({});
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14px] text-[#111317] placeholder:text-[#525866]/55 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]/60 focus-visible:border-[#2E5E8A]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#07193B]/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-lg flex-col bg-[#F9F9FB] border-l hairline-border shadow-2xl animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b hairline-border bg-white px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow-label text-[#2E5E8A] text-[10px]">
              {isUK ? 'UK Advisory · 15-Minute Eligibility Call' : '15-Minute Eligibility Call'}
            </p>
            <h2
              id="brief-drawer-title"
              className="font-display mt-1 text-[21px] font-bold tracking-[-0.02em] text-[#0A224E]"
            >
              Check if you qualify
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close brief drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border hairline-border bg-[#F9F9FB] text-[#0A224E] hover:border-[#2E5E8A] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          {submittedRecord ? (
            <div className="flex flex-col py-6 animate-fade-in">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A224E] text-[#7EA8CC]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-6 text-[24px] font-bold tracking-[-0.02em] text-[#0A224E]">
                Brief received.
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#525866]">
                Thank you, {submittedRecord.name}. Your{' '}
                {submittedRecord.service.toLowerCase()} inquiry has been logged
                for advisory review. Our advisory team will respond to{' '}
                <span className="font-medium text-[#111317]">
                  {submittedRecord.email}
                </span>{' '}
                within one business day.
              </p>

              <div className="mt-7 rounded-2xl border hairline-border bg-white p-5 space-y-3 text-[13.5px]">
                <div className="flex items-center justify-between border-b hairline-border pb-3">
                  <span className="text-[#525866]">Reference</span>
                  <span className="font-display font-semibold tabular-nums text-[#0A224E]">
                    {submittedRecord.referenceId}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#525866]">Organisation</span>
                  <span className="font-medium text-[#111317]">
                    {submittedRecord.organization}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#525866]">Service</span>
                  <span className="font-medium text-[#111317]">
                    {submittedRecord.service}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#525866]">Timeline</span>
                  <span className="font-medium text-[#111317]">
                    {submittedRecord.timeline}
                  </span>
                </div>
                <div className="border-t hairline-border pt-3">
                  <span className="text-[#525866]">Brief Summary</span>
                  <p className="mt-1.5 text-[#111317] leading-[1.55]">
                    {submittedRecord.projectBrief}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[#0A224E] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#0E2C63] transition-colors cursor-pointer"
                >
                  Return to Site
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border hairline-border bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#0A224E] hover:border-[#2E5E8A] transition-colors cursor-pointer"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="rounded-xl border hairline-border bg-white p-4">
                <p className="text-[12px] font-semibold text-[#0A224E]">
                  Prefer a faster reply?
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1F9D55] px-4 text-[12px] font-semibold text-white hover:bg-[#1A8849] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp us</span>
                  </a>
                  <a
                    href={CONTACT_PHONE_TEL}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border hairline-border bg-[#F9F9FB] px-3.5 text-[12px] font-semibold text-[#0A224E] hover:border-[#2E5E8A] transition-colors tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#2E5E8A]" aria-hidden="true" />
                    <span>{CONTACT_PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>

              <p className="text-[13.5px] leading-[1.6] text-[#525866]">
                {isUK
                  ? 'Or send a short summary below to book a 15-minute eligibility call on your UK tender or framework.'
                  : 'Or send a short summary below to book a 15-minute eligibility call on your NSW tender or panel application.'}
              </p>

              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-[12.5px] font-semibold text-[#0A224E]"
                >
                  Full Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="e.g. Jordan Matthews"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'brief-name-err' : undefined}
                  className={`${inputBase} ${
                    errors.name ? 'border-red-500' : 'border-[#0A224E]/15'
                  }`}
                />
                {errors.name && (
                  <p
                    id="brief-name-err"
                    className="mt-1.5 text-[12px] text-red-700"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-organization"
                  className="block text-[12.5px] font-semibold text-[#0A224E]"
                >
                  Organisation
                </label>
                <input
                  id="brief-organization"
                  type="text"
                  autoComplete="organization"
                  value={values.organization}
                  onChange={(e) => updateField('organization', e.target.value)}
                  placeholder="Company or public entity"
                  aria-invalid={Boolean(errors.organization)}
                  aria-describedby={
                    errors.organization ? 'brief-org-err' : undefined
                  }
                  className={`${inputBase} ${
                    errors.organization
                      ? 'border-red-500'
                      : 'border-[#0A224E]/15'
                  }`}
                />
                {errors.organization && (
                  <p
                    id="brief-org-err"
                    className="mt-1.5 text-[12px] text-red-700"
                  >
                    {errors.organization}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-[12.5px] font-semibold text-[#0A224E]"
                >
                  Work Email
                </label>
                <input
                  id="brief-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder={
                    isUK ? 'name@organisation.co.uk' : 'name@organisation.com.au'
                  }
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'brief-email-err' : undefined}
                  className={`${inputBase} ${
                    errors.email ? 'border-red-500' : 'border-[#0A224E]/15'
                  }`}
                />
                {errors.email && (
                  <p
                    id="brief-email-err"
                    className="mt-1.5 text-[12px] text-red-700"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brief-service"
                    className="block text-[12.5px] font-semibold text-[#0A224E]"
                  >
                    Service Needed
                  </label>
                  <select
                    id="brief-service"
                    value={values.service}
                    onChange={(e) =>
                      updateField('service', e.target.value as ServiceOption)
                    }
                    className={`${inputBase} border-[#0A224E]/15 cursor-pointer`}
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
                    htmlFor="brief-timeline"
                    className="block text-[12.5px] font-semibold text-[#0A224E]"
                  >
                    Target Timeline
                  </label>
                  <select
                    id="brief-timeline"
                    value={values.timeline}
                    onChange={(e) => updateField('timeline', e.target.value)}
                    className={`${inputBase} border-[#0A224E]/15 cursor-pointer`}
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
                  htmlFor="brief-summary"
                  className="block text-[12.5px] font-semibold text-[#0A224E]"
                >
                  Project Brief
                </label>
                <textarea
                  id="brief-summary"
                  rows={4}
                  value={values.projectBrief}
                  onChange={(e) => updateField('projectBrief', e.target.value)}
                  placeholder={
                    isUK
                      ? 'e.g. framework, ITT deadline, JCT/NEC4 contract scope...'
                      : 'Share tender value, key risks, deadline, or contract structure goals...'
                  }
                  aria-invalid={Boolean(errors.projectBrief)}
                  aria-describedby={
                    errors.projectBrief ? 'brief-summary-err' : undefined
                  }
                  className={`${inputBase} resize-none ${
                    errors.projectBrief
                      ? 'border-red-500'
                      : 'border-[#0A224E]/15'
                  }`}
                />
                {errors.projectBrief && (
                  <p
                    id="brief-summary-err"
                    className="mt-1.5 text-[12px] text-red-700"
                  >
                    {errors.projectBrief}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0A224E] px-6 py-3 text-[14px] font-semibold text-white border border-[#0A224E] hover:border-[#2E5E8A] hover:bg-[#0E2C63] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] focus-visible:ring-offset-2"
                >
                  <span>Submit Brief</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7EA8CC]" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
