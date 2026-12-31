export type ServiceOption =
  | 'Tender Advisory'
  | 'Contract Solutions'
  | 'Procurement Strategy';

export interface MandateItem {
  id: string;
  index: string;
  title: string;
  outcomeTag: string;
  description: string;
  serviceOption: ServiceOption;
  deliverables: string[];
  typicalTimeline: string;
}

export interface ToolBadge {
  name: string;
  category: string;
  iconKey:
    | 'ariba'
    | 'oracle'
    | 'docusign'
    | 'coupa'
    | 'iso'
    | 'fidic'
    | 'powerbi'
    | 'dynamics';
}

export interface ClientQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  sector: string;
  mandateValue: string;
}

export interface TestimonialChapter {
  id: string;
  timeLabel: string;
  startSec: number;
  title: string;
  transcript: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const CONTACT_EMAIL = 'ru@ruprocurementgroup.com';

export type NavRoute =
  | '/'
  | '/advisory'
  | '/brands'
  | '/results'
  | '/firm'
  | '/privacy'
  | '/terms';

export interface NavDropdownItem {
  label: string;
  description: string;
  route: NavRoute;
  params?: Record<string, string>;
}

export interface NavLinkItem {
  label: string;
  route: NavRoute;
  params?: Record<string, string>;
  items?: readonly NavDropdownItem[];
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  {
    label: 'Home',
    route: '/',
  },
  {
    label: 'Advisory',
    route: '/advisory',
    items: [
      {
        label: 'Practice Overview',
        description: 'All capabilities, engagement cycle, and standards',
        route: '/advisory',
      },
      {
        label: 'Tender & Bid Advisory',
        description: 'Compliance matrices and competitive submission strategy',
        route: '/advisory',
        params: { practice: 'tender-bid-advisory' },
      },
      {
        label: 'Contract Drafting & Risk Audit',
        description: 'MSAs, SLAs, and commercial liability protection',
        route: '/advisory',
        params: { practice: 'contract-drafting-audit' },
      },
      {
        label: 'Strategic Sourcing & Vetting',
        description: 'Structured RFPs, supplier scoring, and negotiation',
        route: '/advisory',
        params: { practice: 'strategic-sourcing' },
      },
    ],
  },
  {
    label: 'Brands',
    route: '/brands',
    items: [
      {
        label: 'All Partner Brands',
        description: 'Full portfolio of organisations supported by RU',
        route: '/brands',
      },
      {
        label: 'Construction',
        description: 'Clay Constructions & Bruinstone Construction',
        route: '/brands',
        params: { sector: 'construction' },
      },
      {
        label: 'Remedial & Repairs',
        description: 'Mainworx remedial, renovation, and repair scopes',
        route: '/brands',
        params: { sector: 'remedial' },
      },
      {
        label: 'Specialist Trades',
        description: 'Patriot Tiling commercial & subcontract support',
        route: '/brands',
        params: { sector: 'trades' },
      },
    ],
  },
  {
    label: 'Results',
    route: '/results',
    items: [
      {
        label: 'Track Record & Approvals',
        description: 'Official NSW outcomes and verifiable client deliverables',
        route: '/results',
      },
      {
        label: 'Recent Wins & Approvals',
        description: 'Scheme approval, tender win, and NSW panel appointment',
        route: '/results',
        params: { focus: 'wins' },
      },
      {
        label: 'Official Proof Letters',
        description: 'Read scanned NSW government notices and confirmations',
        route: '/results',
        params: { focus: 'proofs' },
      },
      {
        label: 'Sample Document Library',
        description: 'Browse 25 client capability, WHS, risk, and policy PDFs',
        route: '/results',
        params: { focus: 'samples' },
      },
    ],
  },
  {
    label: 'Process',
    route: '/advisory',
    params: { focus: 'process' },
  },
  {
    label: 'About',
    route: '/firm',
    items: [
      {
        label: 'About RU',
        description: 'Firm positioning, coverage, and NSW advisory focus',
        route: '/firm',
      },
      {
        label: 'Operating Principles',
        description: 'Commercial rigour, clarity, and quiet execution',
        route: '/firm',
        params: { focus: 'principles' },
      },
      {
        label: 'Governance & FAQ',
        description: 'Compliance frameworks, confidentiality, and engagement',
        route: '/firm',
        params: { focus: 'faq' },
      },
    ],
  },
  {
    label: 'Contact Us',
    route: '/firm',
    params: { focus: 'contact' },
  },
];

export interface SectorShowcaseItem {
  id: string;
  index: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  sectorKey: BrandSectorKey;
}

export const SECTOR_SHOWCASE: readonly SectorShowcaseItem[] = [
  {
    id: 'commercial-construction',
    index: '01',
    title: 'Commercial Construction',
    caption:
      'Tender compliance, commercial schedules, and risk-balanced head and subcontract structuring.',
    image: '/assets/photos/architecture_towers.jpg',
    alt: 'Commercial glass high-rise towers looking skyward',
    sectorKey: 'construction',
  },
  {
    id: 'remedial-built-env',
    index: '02',
    title: 'Remedial & Built Environment',
    caption:
      'Pre-qualification, panel governance, and variation controls for building rectification and maintenance.',
    image: '/assets/photos/modern_building.jpg',
    alt: 'Minimalist white architectural building facade',
    sectorKey: 'remedial',
  },
  {
    id: 'tender-governance',
    index: '03',
    title: 'Tender & Contract Governance',
    caption:
      'Structured RFP submissions, pricing discipline, and executive review ahead of board sign-off.',
    image: '/assets/photos/contract_review.jpg',
    alt: 'Executives reviewing commercial contract documentation and plans',
    sectorKey: 'all',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ADVISORY_FAQS: readonly FaqItem[] = [
  {
    id: 'faq-schemes',
    question: 'Do you manage NSW government scheme and panel applications end-to-end?',
    answer:
      'Yes. We structure eligibility evidence, compliance schedules, WHS/QA references, and commercial narratives required for government prequalification schemes and panel appointments.',
  },
  {
    id: 'faq-contracts',
    question: 'How do you protect margin during contract review and negotiation?',
    answer:
      'We audit indemnity caps, liquidated damages, delay clauses, variation approval workflows, and payment terms—producing a concise redline register for executive sign-off before execution.',
  },
  {
    id: 'faq-turnaround',
    question: 'How quickly can RU engage on an active tender deadline?',
    answer:
      'Once conflict clearance and scope are confirmed within 24 business hours, our team deploys immediately against your submission timetable, working directly alongside directors and estimators.',
  },
  {
    id: 'faq-confidentiality',
    question: 'How are pricing models and commercial documents handled?',
    answer:
      'Every engagement operates under strict confidentiality. Draft agreements, pricing schedules, and client records are handled strictly within the assigned advisory scope.',
  },
];

export type BrandLogoKey = 'clay' | 'mainworx' | 'patriot' | 'bruinstone';

export type BrandSectorKey = 'all' | 'construction' | 'remedial' | 'trades';

export interface BrandPartner {
  id: BrandLogoKey;
  index: string;
  name: string;
  sectorKey: Exclude<BrandSectorKey, 'all'>;
  sectorLabel: string;
  focusAreas: string[];
  summary: string;
  serviceOption: ServiceOption;
}

export const BRAND_SECTORS: readonly { key: BrandSectorKey; label: string }[] = [
  { key: 'all', label: 'All Brands' },
  { key: 'construction', label: 'Construction' },
  { key: 'remedial', label: 'Remedial & Repairs' },
  { key: 'trades', label: 'Specialist Trades' },
];

export const BRAND_PARTNERS: readonly BrandPartner[] = [
  {
    id: 'clay',
    index: '01',
    name: 'Clay Constructions',
    sectorKey: 'construction',
    sectorLabel: 'Building & Construction',
    focusAreas: ['Tender & Bid Advisory', 'Commercial Submissions'],
    summary:
      'Procurement and tender readiness support across commercial building opportunities, compliance scheduling, and contract structuring.',
    serviceOption: 'Tender Advisory',
  },
  {
    id: 'mainworx',
    index: '02',
    name: 'Mainworx',
    sectorKey: 'remedial',
    sectorLabel: 'Remedial, Renovations & Repairs',
    focusAreas: ['Scheme & Panel Readiness', 'Contract Governance'],
    summary:
      'Advisory across remedial building, renovation, and repair scopes—aligning documentation, risk controls, and pricing governance for panel and tender participation.',
    serviceOption: 'Contract Solutions',
  },
  {
    id: 'patriot',
    index: '03',
    name: 'Patriot Tiling',
    sectorKey: 'trades',
    sectorLabel: 'Specialist Tiling',
    focusAreas: ['Subcontract Review', 'Tender Documentation'],
    summary:
      'Commercial support for specialist trade contracting, tightening subcontract terms, variation clauses, and competitive bid presentation.',
    serviceOption: 'Contract Solutions',
  },
  {
    id: 'bruinstone',
    index: '04',
    name: 'Bruinstone Construction',
    sectorKey: 'construction',
    sectorLabel: 'Construction',
    focusAreas: ['Procurement Strategy', 'Risk & Compliance'],
    summary:
      'Structured procurement advisory supporting supplier alignment, prequalification discipline, and defensible commercial delivery.',
    serviceOption: 'Procurement Strategy',
  },
];

export interface FirmPrinciple {
  number: string;
  title: string;
  description: string;
}

export const FIRM_PRINCIPLES: readonly FirmPrinciple[] = [
  {
    number: '01',
    title: 'Commercial Rigour',
    description:
      'Every submission schedule, pricing note, and contract clause is tested against margin protection and real-world delivery exposure before sign-off.',
  },
  {
    number: '02',
    title: 'Regulatory Clarity',
    description:
      'Government schemes, public-sector panels, and enterprise RFPs reward precision. We translate complex compliance criteria into structured, auditable responses.',
  },
  {
    number: '03',
    title: 'Quiet Execution',
    description:
      'A dedicated, multidisciplinary advisory team embedded directly with owners, directors, and project teams—moving cleanly from initial brief through executed contract.',
  },
];

export const TOOLS_ECOSYSTEM: ToolBadge[] = [
  { name: 'SAP Ariba', category: 'E-Sourcing', iconKey: 'ariba' },
  { name: 'Oracle Procurement', category: 'ERP Suite', iconKey: 'oracle' },
  { name: 'DocuSign CLM', category: 'Contract Lifecycle', iconKey: 'docusign' },
  { name: 'Coupa', category: 'Spend Management', iconKey: 'coupa' },
  { name: 'ISO Standards', category: 'Compliance', iconKey: 'iso' },
  { name: 'FIDIC Contracts', category: 'Construction Law', iconKey: 'fidic' },
  { name: 'Power BI', category: 'Spend Analytics', iconKey: 'powerbi' },
  { name: 'Microsoft Dynamics', category: 'Operations', iconKey: 'dynamics' },
];

export const MANDATES: MandateItem[] = [
  {
    id: 'tender-bid-advisory',
    index: '01',
    title: 'Tender & Bid Advisory',
    outcomeTag: 'End-to-End Bid Strategy',
    description:
      'Qualification, compliance matrices, and persuasive commercial submissions built to clear scoring thresholds and outperform rival bids.',
    serviceOption: 'Tender Advisory',
    deliverables: [
      'Go / No-Go bid risk assessment',
      'Line-by-line RFP compliance matrix',
      'Pricing model & commercial narrative review',
    ],
    typicalTimeline: '2–6 weeks per tender cycle',
  },
  {
    id: 'contract-drafting-audit',
    index: '02',
    title: 'Contract Drafting & Risk Audit',
    outcomeTag: 'Commercial Protection',
    description:
      'Watertight MSAs, SLAs, and FIDIC-aligned schedules that close liability gaps, clarify change controls, and protect operating margin.',
    serviceOption: 'Contract Solutions',
    deliverables: [
      'Clause-by-clause indemnity & liability redlines',
      'Variation, termination & SLA governance terms',
      'Executive risk register for sign-off',
    ],
    typicalTimeline: '1–3 weeks per agreement',
  },
  {
    id: 'strategic-sourcing',
    index: '03',
    title: 'Strategic Sourcing & Vendor Vetting',
    outcomeTag: 'Cost & Compliance Optimization',
    description:
      'Structured RFP execution, multi-tier supplier due diligence, and competitive negotiation that cut total cost without supply disruption.',
    serviceOption: 'Procurement Strategy',
    deliverables: [
      'Market sounding & vendor shortlisting',
      'Weighted technical & commercial scorecards',
      'BAFO negotiation & award transition plan',
    ],
    typicalTimeline: '4–8 weeks end-to-end',
  },
];

export interface OfficialProofDoc {
  id: 'buy-nsw-scheme' | 'nsw-ed-panel' | 'buy-nsw-confirmation';
  title: string;
  shortLabel: string;
  authority: string;
  client: string;
  reference: string;
  dateLabel: string;
  image: string;
  alt: string;
  caption: string;
}

export const OFFICIAL_PROOFS: readonly OfficialProofDoc[] = [
  {
    id: 'buy-nsw-scheme',
    title: 'buy.nsw Scheme Approval — General Construction Works',
    shortLabel: 'buy.nsw Scheme Approval',
    authority: 'NSW Government · buy.nsw',
    client: 'Mainworx Pty Ltd',
    reference: 'General construction works up to $1M',
    dateLabel: '11 November 2026',
    image: '/assets/proof/buy_nsw_scheme_approval.png',
    alt: 'Official buy.nsw approval notice for Mainworx Pty Ltd under General construction works up to $1M',
    caption:
      'Official confirmation approving Mainworx Pty Ltd onto the buy.nsw scheme for general construction works up to $1M—unlocking limited tender and scheme-only supply opportunities.',
  },
  {
    id: 'nsw-ed-panel',
    title: 'Standing Offer Deed Acceptance — Roofing Trade Services',
    shortLabel: 'NSW Dept. of Education Letter',
    authority: 'NSW Department of Education · School Infrastructure',
    client: 'Mainworx Pty Ltd',
    reference: 'SINSW07554/25',
    dateLabel: '17 December 2026',
    image: '/assets/proof/nsw_education_panel_letter.png',
    alt: 'Official NSW Department of Education School Infrastructure acceptance letter SINSW07554/25 for Mainworx Pty Ltd',
    caption:
      'Official School Infrastructure NSW acceptance letter appointing Mainworx Pty Ltd to a Standing Offer Deed for Roofing Trade Services.',
  },
  {
    id: 'buy-nsw-confirmation',
    title: 'Client Confirmation — buy.nsw Scheme Approval',
    shortLabel: 'Client Approval Confirmation',
    authority: 'Client Correspondence · MAINWORX',
    client: 'Marco Campisi, Mainworx',
    reference: 'Forwarded buy.nsw approval email',
    dateLabel: '11 November 2026',
    image: '/assets/proof/buy_nsw_client_confirmation.png',
    alt: 'Client confirmation email from Marco Campisi at MAINWORX forwarding the official buy.nsw approval notice',
    caption:
      'Direct client confirmation from Mainworx forwarding the official buy.nsw approval notice (buy.nsw@customerservice.nsw.gov.au) received on 11 November 2026. Personal mobile number redacted for privacy.',
  },
];

export interface RecentOutcome {
  id: string;
  index: string;
  category: string;
  headline: string;
  summary: string;
  proofId?: OfficialProofDoc['id'];
}

export const RECENT_OUTCOMES: RecentOutcome[] = [
  {
    id: 'scheme-approval',
    index: '01',
    category: 'Scheme Approval',
    headline: 'Approved onto a Scheme',
    summary:
      'Mainworx Pty Ltd approved under buy.nsw for General construction works up to $1M (Nov 2026).',
    proofId: 'buy-nsw-scheme',
  },
  {
    id: 'tender-award',
    index: '02',
    category: 'Tender Award',
    headline: 'Successfully Won a Tender',
    summary:
      'Secured a competitive tender award through structured compliance and commercial positioning.',
  },
  {
    id: 'nsw-appointment',
    index: '03',
    category: 'Client Success',
    headline: 'Appointed to a NSW Panel',
    summary:
      'Mainworx Pty Ltd accepted by NSW Department of Education (SINSW07554/25) — Roofing Trade Services.',
    proofId: 'nsw-ed-panel',
  },
];

export interface ClientVideoTestimonial {
  available: boolean;
  eyebrow: string;
  statusLabel: string;
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  clientLabel?: string;
}

export const CLIENT_VIDEO_TESTIMONIAL: ClientVideoTestimonial = {
  available: false,
  eyebrow: 'Client Video Testimonial',
  statusLabel: 'Coming Soon',
  title: 'Recorded client feedback is on the way.',
  description:
    'We are preparing a recorded client video testimonial for publication. Until it is released, you can review our verified NSW government approval letters and real client sample PDFs directly below, or email our team to request a private reference.',
  videoUrl: '',
  posterUrl: '/assets/photos/contract_review.jpg',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Submit Your Brief',
    summary: 'Scope, timeline, and tender or contract goals.',
    detail:
      'Share the RFP package, draft agreement, or sourcing objective. We confirm conflict clearance, advisory scope, and immediate milestones within 24 business hours.',
  },
  {
    number: '02.',
    title: 'Strategy & Structuring',
    summary: 'Risk audit, compliance, and commercial drafting.',
    detail:
      'We build the compliance matrix, stress-test pricing assumptions, close legal-commercial exposure, and align internal stakeholders around a defensible position.',
  },
  {
    number: '03.',
    title: 'Execution & Award',
    summary: 'Final submission, negotiation, and sign-off.',
    detail:
      'From final red-team review and clarification responses to BAFO negotiation and contract execution, we stand beside your leadership team through close.',
  },
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  'Tender Advisory',
  'Contract Solutions',
  'Procurement Strategy',
];

export const TIMELINE_OPTIONS = [
  'Immediate (Under 2 weeks)',
  'Short-Term (2–4 weeks)',
  'Planned Mandate (1–3 months)',
  'Ongoing Retainer',
] as const;

export interface AdvisoryPillar {
  id: string;
  index: string;
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  highlights: readonly string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  targetRoute: NavRoute;
  targetParams: Record<string, string>;
  ctaLabel: string;
}

export const HOME_PILLARS: readonly AdvisoryPillar[] = [
  {
    id: 'tender-strategy',
    index: '01',
    label: 'Tender Strategy & Bid Readiness',
    eyebrow: 'Competitive Tendering',
    headline: 'Built to clear scoring thresholds before submission day.',
    summary:
      'We structure go/no-go evaluations, line-by-line compliance matrices, and executive commercial narratives—positioning your submission cleanly against evaluation criteria.',
    highlights: [
      'Compliance & eligibility matrices',
      'Commercial pricing & schedule review',
      'Red-team pre-submission quality check',
    ],
    image: '/assets/photos/construction_site.jpg',
    imageAlt: 'Architectural blueprints reviewed with precision scale ruler',
    imageCaption: 'Blueprint & Submission Structuring',
    targetRoute: '/advisory',
    targetParams: { practice: 'tender-bid-advisory' },
    ctaLabel: 'Explore Tender Advisory',
  },
  {
    id: 'contract-governance',
    index: '02',
    label: 'Contract Structuring & Risk Control',
    eyebrow: 'Commercial Protection',
    headline: 'Balanced risk allocation from draft review to execution.',
    summary:
      'We audit head contracts, subcontracts, and multi-year MSAs to close indemnity exposure, tighten variation controls, and protect operating margin ahead of signature.',
    highlights: [
      'Clause-by-clause liability & delay audits',
      'Subcontract flow-down alignment',
      'Executive risk register for board sign-off',
    ],
    image: '/assets/photos/city_infrastructure.jpg',
    imageAlt: 'Sydney Harbour and commercial central business district skyline',
    imageCaption: 'NSW & National Infrastructure Governance',
    targetRoute: '/advisory',
    targetParams: { practice: 'contract-drafting-audit' },
    ctaLabel: 'Explore Contract Solutions',
  },
];

export interface GovernanceFramework {
  code: string;
  name: string;
  subtitle: string;
}

export const GOVERNANCE_FRAMEWORKS: readonly GovernanceFramework[] = [
  { code: 'AS 4000 / 2124', name: 'Australian Standards', subtitle: 'Contract Suites' },
  { code: 'FIDIC', name: 'International Forms', subtitle: 'Contract Suites' },
  { code: 'ISO 20400', name: 'Sustainable Procurement', subtitle: 'Guidance Aligned' },
  { code: 'NSW', name: 'Procurement Policy', subtitle: 'Scheme & Panel Ready' },
  { code: 'WHS & QA', name: 'Probity & Governance', subtitle: 'Audit-Ready Delivery' },
];

export type SampleCategory =
  | 'all'
  | 'capability-compliance'
  | 'whs-swms'
  | 'risk-continuity'
  | 'policies-esg';

export type PracticeKey =
  | 'tender-bid-advisory'
  | 'contract-drafting-audit'
  | 'strategic-sourcing';

export interface SampleDocument {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  shortTitle: string;
  category: Exclude<SampleCategory, 'all'>;
  categoryLabel: string;
  pages: number;
  dateLabel: string;
  pdfUrl: string;
  thumbnail: string;
  practices: readonly PracticeKey[];
  featured?: boolean;
  orientation?: 'portrait' | 'landscape';
}

export const SAMPLE_CATEGORIES: readonly { key: SampleCategory; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'capability-compliance', label: 'Capability & Compliance' },
  { key: 'whs-swms', label: 'WHS & SWMS' },
  { key: 'risk-continuity', label: 'Risk & Continuity' },
  { key: 'policies-esg', label: 'Policies & ESG' },
];

export const CLIENT_SAMPLES: readonly SampleDocument[] = [
  // Mainworx Pty Ltd (13 unique latest-edition documents, 8 Dec 2026)
  {
    id: 'mw-capability',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Capability Statement ($20M PLI Edition)',
    shortTitle: 'Capability Statement',
    category: 'capability-compliance',
    categoryLabel: 'Capability & Compliance',
    pages: 2,
    dateLabel: 'Dec 2026',
    pdfUrl: '/assets/aistudio/MAINWORX-Capability-Statement_3_9280a7c1.pdf',
    thumbnail: '/assets/samples/mainworx-capability-statement.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
  },
  {
    id: 'mw-compliance',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Company Compliance Documentation',
    shortTitle: 'Compliance Pack',
    category: 'capability-compliance',
    categoryLabel: 'Capability & Compliance',
    pages: 10,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Company-Compliance-Documentation_212ca5ca.pdf',
    thumbnail: '/assets/samples/mainworx-company-compliance.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
  },
  {
    id: 'mw-whs-manual',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Work Health & Safety Management Manual',
    shortTitle: 'WHS Management Manual',
    category: 'whs-swms',
    categoryLabel: 'WHS & SWMS',
    pages: 12,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-WHS-Management-Manual_f72d853b.pdf',
    thumbnail: '/assets/samples/mainworx-whs-manual.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
  },
  {
    id: 'mw-project-risk',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Project Risk & Contingency Plan',
    shortTitle: 'Project Risk & Contingency',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Continuity',
    pages: 8,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Project-Risk-and-Contingency-Plan_41683aa8.pdf',
    thumbnail: '/assets/samples/mainworx-project-risk-contingency.jpg',
    practices: ['contract-drafting-audit'],
    featured: true,
  },
  {
    id: 'mw-swms-works',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Safe Work Method Statement — Roofing Works',
    shortTitle: 'SWMS: Roofing Works',
    category: 'whs-swms',
    categoryLabel: 'WHS & SWMS',
    pages: 10,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-SWMS-Roofing-Works_52318fbb.pdf',
    thumbnail: '/assets/samples/mainworx-swms-roofing-works.jpg',
    practices: [],
  },
  {
    id: 'mw-swms-modules',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'SWMS — 4 Roofing Modules Pack',
    shortTitle: 'SWMS: 4 Modules Pack',
    category: 'whs-swms',
    categoryLabel: 'WHS & SWMS',
    pages: 13,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-SWMS-Roofing-Modules_4cbd6b0c.pdf',
    thumbnail: '/assets/samples/mainworx-swms-roofing-modules.jpg',
    practices: [],
  },
  {
    id: 'mw-risk-procedure',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Risk Assessment Procedure (RAP-001 v1.0)',
    shortTitle: 'Risk Assessment Procedure',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Continuity',
    pages: 10,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Risk-Assessment-Procedure_60bae8e7.pdf',
    thumbnail: '/assets/samples/mainworx-risk-assessment-procedure.jpg',
    practices: [],
  },
  {
    id: 'mw-bcp',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Business Continuity Plan',
    shortTitle: 'Business Continuity Plan',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Continuity',
    pages: 11,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Business-Continuity-Plan_5628aa34.pdf',
    thumbnail: '/assets/samples/mainworx-business-continuity.jpg',
    practices: ['contract-drafting-audit'],
  },
  {
    id: 'mw-coi',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Conflict-of-Interest Policy',
    shortTitle: 'Conflict-of-Interest Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 8,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Conflict-of-Interest-Policy_f5b49042.pdf',
    thumbnail: '/assets/samples/mainworx-conflict-of-interest.jpg',
    practices: ['contract-drafting-audit'],
  },
  {
    id: 'mw-environmental',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Environmental Policy',
    shortTitle: 'Environmental Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 11,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Environmental-Policy_1f77c5f4.pdf',
    thumbnail: '/assets/samples/mainworx-environmental-policy.jpg',
    practices: [],
  },
  {
    id: 'mw-safeguarding',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Safeguarding Policy',
    shortTitle: 'Safeguarding Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 11,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Safeguarding-Policy_7b9be447.pdf',
    thumbnail: '/assets/samples/mainworx-safeguarding-policy.jpg',
    practices: [],
  },
  {
    id: 'mw-modern-slavery',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Modern Slavery Statement',
    shortTitle: 'Modern Slavery Statement',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 8,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Modern-Slavery-Statement_3ab12bd7.pdf',
    thumbnail: '/assets/samples/mainworx-modern-slavery.jpg',
    practices: ['strategic-sourcing'],
  },
  {
    id: 'mw-cyber',
    clientId: 'mainworx',
    clientName: 'Mainworx Pty Ltd',
    title: 'Cyber Security Policy (v1.0)',
    shortTitle: 'Cyber Security Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 9,
    dateLabel: '8 Dec 2026',
    pdfUrl: '/assets/aistudio/Mainworx-Cyber-Security-Policy_39126eb4.pdf',
    thumbnail: '/assets/samples/mainworx-cyber-security.jpg',
    practices: ['strategic-sourcing'],
  },

  // Clay Constructions / PBDLBR Group Pty Ltd (3 documents, 26 Jun 2026)
  {
    id: 'clay-qmp',
    clientId: 'clay',
    clientName: 'Clay Constructions',
    title: 'Quality Management Plan (PBDLBR Group Pty Ltd)',
    shortTitle: 'Quality Management Plan',
    category: 'capability-compliance',
    categoryLabel: 'Capability & Compliance',
    pages: 11,
    dateLabel: '26 Jun 2026',
    pdfUrl: '/assets/aistudio/QUALITY_MANAGEMENT_PLAN_BY_PBDLBR_Group_PTY_LTD_fbb0680c.pdf',
    thumbnail: '/assets/samples/clay-quality-management-plan.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
  },
  {
    id: 'clay-risk',
    clientId: 'clay',
    clientName: 'Clay Constructions',
    title: 'Risk Management Policy & Procedure',
    shortTitle: 'Risk Management Policy',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Continuity',
    pages: 11,
    dateLabel: '26 Jun 2026',
    pdfUrl: '/assets/aistudio/RISK_MANAGEMENT_POLICY_AND_PROCEDURE_BY__PBDLBR_Group_PTY_LTD_1_f57bc023.pdf',
    thumbnail: '/assets/samples/clay-risk-management-policy.jpg',
    practices: ['contract-drafting-audit'],
  },
  {
    id: 'clay-modern-slavery',
    clientId: 'clay',
    clientName: 'Clay Constructions',
    title: 'Modern Slavery Statement',
    shortTitle: 'Modern Slavery Statement',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 7,
    dateLabel: '26 Jun 2026',
    pdfUrl: '/assets/aistudio/MODERN_SLAVERY_STATEMENT_BY__PBDLBR_Group_PTY_LTD_fa323f92.pdf',
    thumbnail: '/assets/samples/clay-modern-slavery.jpg',
    practices: [],
  },

  // Bruinstone Construction (4 documents, 10 Jul 2026)
  {
    id: 'bs-whs',
    clientId: 'bruinstone',
    clientName: 'Bruinstone Construction',
    title: 'Work Health & Safety Policy',
    shortTitle: 'Work Health & Safety Policy',
    category: 'whs-swms',
    categoryLabel: 'WHS & SWMS',
    pages: 10,
    dateLabel: '10 Jul 2026',
    pdfUrl: '/assets/aistudio/Bruinstone_Construction_Work_Health_And_Safety_Policy_b6bf5973.pdf',
    thumbnail: '/assets/samples/bruinstone-whs-policy.jpg',
    practices: [],
    featured: true,
  },
  {
    id: 'bs-environmental',
    clientId: 'bruinstone',
    clientName: 'Bruinstone Construction',
    title: 'Environmental Management Policy',
    shortTitle: 'Environmental Management',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 8,
    dateLabel: '10 Jul 2026',
    pdfUrl: '/assets/aistudio/Bruinstone_Construction_Environmental_Management_Policy_e177a4dd.pdf',
    thumbnail: '/assets/samples/bruinstone-environmental-policy.jpg',
    practices: [],
  },
  {
    id: 'bs-equality',
    clientId: 'bruinstone',
    clientName: 'Bruinstone Construction',
    title: 'Equality & Diversity Policy',
    shortTitle: 'Equality & Diversity Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 7,
    dateLabel: '10 Jul 2026',
    pdfUrl: '/assets/aistudio/Bruinstone_Construction_Equality_And_Diversity_Policy_4304f015.pdf',
    thumbnail: '/assets/samples/bruinstone-equality-diversity.jpg',
    practices: [],
  },
  {
    id: 'bs-modern-slavery',
    clientId: 'bruinstone',
    clientName: 'Bruinstone Construction',
    title: 'Modern Slavery Statement',
    shortTitle: 'Modern Slavery Statement',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 8,
    dateLabel: '10 Jul 2026',
    pdfUrl: '/assets/aistudio/Bruinstone_Construction_Modern___Slavery_Statement_34f436c7.pdf',
    thumbnail: '/assets/samples/bruinstone-modern-slavery.jpg',
    practices: ['strategic-sourcing'],
  },

  // Patriot Tiling (5 documents, 2026 Edition)
  {
    id: 'pt-whs',
    clientId: 'patriot',
    clientName: 'Patriot Tiling',
    title: 'Health & Safety Policy (2026 Edition)',
    shortTitle: 'Health & Safety Policy',
    category: 'whs-swms',
    categoryLabel: 'WHS & SWMS',
    pages: 8,
    dateLabel: '2026 Edition',
    pdfUrl: '/assets/aistudio/HEALTH___SAFETY_POLICY_Patriot_Tiling_804f9aac.pdf',
    thumbnail: '/assets/samples/patriot-health-safety.jpg',
    practices: [],
  },
  {
    id: 'pt-risk',
    clientId: 'patriot',
    clientName: 'Patriot Tiling',
    title: 'Risk Management Information',
    shortTitle: 'Risk Management',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Continuity',
    pages: 8,
    dateLabel: '2026 Edition',
    pdfUrl: '/assets/aistudio/RISK_MANAGEMENT_Patriot_Tiling_a696b679.pdf',
    thumbnail: '/assets/samples/patriot-risk-management.jpg',
    practices: [],
  },
  {
    id: 'pt-environmental',
    clientId: 'patriot',
    clientName: 'Patriot Tiling',
    title: 'Environmental Management Policy',
    shortTitle: 'Environmental Management',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 8,
    dateLabel: '2026 Edition',
    pdfUrl: '/assets/aistudio/ENVIRONMENTAL_MAGAGEMENT_POLICY_Patriot_Tiling_e50be5f1.pdf',
    thumbnail: '/assets/samples/patriot-environmental-policy.jpg',
    practices: [],
  },
  {
    id: 'pt-equality',
    clientId: 'patriot',
    clientName: 'Patriot Tiling',
    title: 'Equality & Diversity Policy',
    shortTitle: 'Equality & Diversity Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 8,
    dateLabel: '2026 Edition',
    pdfUrl: '/assets/aistudio/EQUALITY___DIVERSITY_POLICY_Patriot_Tiling_8632a83a.pdf',
    thumbnail: '/assets/samples/patriot-equality-diversity.jpg',
    practices: [],
  },
  {
    id: 'pt-modern-slavery',
    clientId: 'patriot',
    clientName: 'Patriot Tiling',
    title: 'Modern Slavery Declaration',
    shortTitle: 'Modern Slavery Declaration',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 7,
    dateLabel: '2026 Edition',
    pdfUrl: '/assets/aistudio/MODERN_SLAVERY_DECLARATION_Patriot_Tiling_9b80fb36.pdf',
    thumbnail: '/assets/samples/patriot-modern-slavery.jpg',
    practices: ['strategic-sourcing'],
  },
];


