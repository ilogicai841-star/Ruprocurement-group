export const CONTACT_PHONE_DISPLAY = '+44 7366 984374';
export const CONTACT_PHONE_TEL = 'tel:+447366984374';
export const WHATSAPP_NUMBER = '447366984374';
export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello, I would like help with a tender.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20would%20like%20help%20with%20a%20tender.`;

export const BOOK_CALL_LABEL = 'Check if you qualify — book a 15-minute call';
export const BOOK_CALL_SHORT_LABEL = 'Book 15-min call';

export function buildWhatsAppUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface HeroBenefitCopy {
  headline: string;
  subheadline: string;
  tagline: string;
  proofCta: string;
  bookCallLabel: string;
}

export const AU_HERO_BENEFIT_COPY: HeroBenefitCopy = {
  headline: 'Get panel-ready and tender-ready in NSW.',
  subheadline:
    'Tender and panel application support for construction, remedial, roofing, tiling and specialist trades — eligibility checks, document preparation and full submission support.',
  tagline:
    'Eligibility checks, document preparation, and full tender or panel submission support in NSW.',
  proofCta: 'View Official Proof',
  bookCallLabel: BOOK_CALL_LABEL,
};

export const UK_HERO_BENEFIT_COPY: HeroBenefitCopy = {
  headline: 'Win public-sector contracts without guessing if you qualify.',
  subheadline:
    'We check your eligibility, prepare your documents, and help you submit a compliant tender — for cleaning, facilities, grounds maintenance, construction, glazing, flooring, plumbing and property services across the UK.',
  tagline:
    'Fixed-fee eligibility checks, document preparation, and full UK tender support — from review to submission.',
  proofCta: 'View Packages & Prices',
  bookCallLabel: BOOK_CALL_LABEL,
};

export interface ServicePackage {
  id: string;
  index: string;
  name: string;
  price: string;
  priceNote: string;
  tagline: string;
  features: readonly string[];
  ctaLabel: string;
  whatsAppMessage: string;
  featured?: boolean;
}

export const UK_PACKAGES: readonly ServicePackage[] = [
  {
    id: 'uk-eligibility-check',
    index: '01',
    name: 'Tender Eligibility Check',
    price: '£149',
    priceNote: 'fixed',
    tagline: 'Know before you spend days on a bid you cannot pass.',
    features: [
      'Review of one live tender against the pass/fail rules',
      'Turnover, insurance, experience and document checklist',
      'Clear bid / no-bid answer within 48 hours',
      '15-minute call to talk through the result',
      '£149 credited in full if you book Full Tender Support for the same contract',
    ],
    ctaLabel: 'Start my eligibility check',
    whatsAppMessage:
      'Hello, I would like to book the UK Tender Eligibility Check (£149 fixed).',
  },
  {
    id: 'uk-document-prep',
    index: '02',
    name: 'Document Preparation',
    price: '£495',
    priceNote: 'from',
    tagline: 'The documents buyers ask for, prepared properly.',
    features: [
      'Capability statement',
      'Method statements and policy documents checklist',
      'Selection Questionnaire (SQ/PSQ) support',
      'Evidence organised and ready to reuse on future bids',
      'Delivered in 3–5 working days',
    ],
    ctaLabel: 'Prepare my documents',
    whatsAppMessage:
      'Hello, I would like help with UK Document Preparation (from £495).',
    featured: true,
  },
  {
    id: 'uk-full-tender',
    index: '03',
    name: 'Full Tender Support',
    price: '£1,495',
    priceNote: 'from',
    tagline: 'One contract, handled end to end.',
    features: [
      'Eligibility and compliance check',
      'SQ/PSQ completion support',
      'Quality answers structured and written from your evidence',
      'Pricing schedule checked against the scope',
      'Portal submission support and final compliance check',
      'One round of revisions included',
      'Exclusivity: once your deposit is paid, we will not help another bidder on the same contract',
    ],
    ctaLabel: 'Get full tender support',
    whatsAppMessage:
      'Hello, I would like UK Full Tender Support (from £1,495).',
  },
];

export const UK_PAYMENT_TERMS: readonly string[] = [
  'Eligibility Check: £149 paid upfront.',
  'Document Preparation and Full Tender Support: 50% deposit before work starts, balance before submission.',
  'Fixed fee agreed in writing before any work starts. No success fees, no surprises.',
  'We cannot guarantee a win — no honest consultant can. We guarantee a compliant, complete submission based on true evidence you provide.',
];

export const AU_PACKAGES: readonly ServicePackage[] = [
  {
    id: 'au-eligibility-check',
    index: '01',
    name: 'Eligibility Check',
    price: 'A$299',
    priceNote: 'fixed',
    tagline: 'Check pass/fail rules before investing time in an application.',
    features: [
      'Review of one tender or panel opportunity against the requirements',
      'Insurance, licences, experience and document checklist',
      'Clear apply / do-not-apply answer within 48 hours',
      '15-minute call to talk through the result',
      'A$299 credited in full if you book Full Submission Support for the same opportunity',
    ],
    ctaLabel: 'Start my eligibility check',
    whatsAppMessage:
      'Hello, I would like to book the Australian Eligibility Check (A$299 fixed).',
  },
  {
    id: 'au-document-prep',
    index: '02',
    name: 'Document & Panel Preparation',
    price: 'A$995',
    priceNote: 'from',
    tagline: 'Your capability and compliance pack, ready to reuse.',
    features: [
      'Capability statement',
      'Method statements, SWMS/policy document checklist',
      'Prequalification and panel application support (including buy.nsw)',
      'Evidence organised and ready to reuse',
      'Delivered in 3–5 working days',
    ],
    ctaLabel: 'Prepare my documents',
    whatsAppMessage:
      'Hello, I would like help with Australian Document & Panel Preparation (from A$995).',
    featured: true,
  },
  {
    id: 'au-full-submission',
    index: '03',
    name: 'Full Tender / Panel Submission Support',
    price: 'A$2,995',
    priceNote: 'from',
    tagline: 'One tender or panel opportunity, handled end to end.',
    features: [
      'Eligibility and compliance check',
      'Application/questionnaire completion support',
      'Quality answers structured and written from your evidence',
      'Pricing schedule checked against the scope',
      'Portal submission support and final compliance check',
      'One round of revisions included',
      'Exclusivity: once your deposit is paid, we will not help another bidder on the same opportunity',
    ],
    ctaLabel: 'Get full submission support',
    whatsAppMessage:
      'Hello, I would like Australian Full Tender / Panel Submission Support (from A$2,995).',
  },
];

export const AU_PAYMENT_TERMS: readonly string[] = [
  'Eligibility Check: A$299 paid upfront.',
  'Document Preparation and Full Submission Support: 50% deposit before work starts, balance before submission.',
  'Fixed fee agreed in writing before any work starts. No success fees, no surprises.',
  'We cannot guarantee a win — no honest consultant can. We guarantee a compliant, complete submission based on true evidence you provide.',
];
