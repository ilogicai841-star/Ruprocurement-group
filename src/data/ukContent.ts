import type {
  AdvisoryPillar,
  ClientVideoTestimonial,
  FaqItem,
  FirmPrinciple,
  GovernanceFramework,
  MandateItem,
  NavLinkItem,
  OfficialProofDoc,
  ProcessStep,
  RecentOutcome,
  SampleCategory,
  SampleDocument,
  ServiceOption,
} from './content';

export interface UkSectorShowcaseItem {
  id: string;
  index: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  sectorKey: UkBrandSectorKey;
}

export type UkBrandLogoKey =
  | 'rmss'
  | 'rb'
  | 'new-vision'
  | 'cm-flooring'
  | 'buildwise'
  | 'tch'
  | 'aiko'
  | 'jt-plumbing'
  | 'santoro';

export type UkBrandSectorKey = 'all' | 'construction' | 'property' | 'fm';

export interface UkBrandPartner {
  id: UkBrandLogoKey;
  index: string;
  name: string;
  sectorKey: Exclude<UkBrandSectorKey, 'all'>;
  sectorLabel: string;
  focusAreas: string[];
  summary: string;
  serviceOption: ServiceOption;
}

export const UK_BRAND_SECTORS: readonly {
  key: UkBrandSectorKey;
  label: string;
}[] = [
  { key: 'all', label: 'All Brands' },
  { key: 'construction', label: 'Construction & Glazing' },
  { key: 'property', label: 'Property & Interiors' },
  { key: 'fm', label: 'Facilities, Grounds & Cleaning' },
];

export const UK_BRAND_PARTNERS: readonly UkBrandPartner[] = [
  {
    id: 'buildwise',
    index: '01',
    name: 'Buildwise UK Construction Ltd',
    sectorKey: 'construction',
    sectorLabel: 'Building & Construction',
    focusAreas: ['Public Sector Frameworks', 'Tender Submissions'],
    summary:
      'Bid management, pre-qualification documentation, and commercial submission support for UK building, refurbishment, and construction opportunities.',
    serviceOption: 'Tender Advisory',
  },
  {
    id: 'rb',
    index: '02',
    name: 'RB Installations Ltd',
    sectorKey: 'construction',
    sectorLabel: 'Commercial Installations',
    focusAreas: ['Contract Review', 'Compliance Readiness'],
    summary:
      'Tender structuring, RAMS-ready compliance alignment, and subcontract risk review supporting commercial installation programmes across the UK.',
    serviceOption: 'Contract Solutions',
  },
  {
    id: 'new-vision',
    index: '03',
    name: 'New Vision Windows and Doors',
    sectorKey: 'construction',
    sectorLabel: 'Windows, Doors & Glazing',
    focusAreas: ['Framework Readiness', 'Bid Writing'],
    summary:
      'Structured tender responses, quality method statements, and commercial governance tailored for fenestration, replacement, and housing upgrade works.',
    serviceOption: 'Tender Advisory',
  },
  {
    id: 'jt-plumbing',
    index: '04',
    name: 'JT Plumbing and Property Services',
    sectorKey: 'property',
    sectorLabel: 'Plumbing & Property Services',
    focusAreas: ['Subcontract Terms', 'Tender Support'],
    summary:
      'Commercial tender preparation, SLA clarification, and policy alignment for responsive plumbing, maintenance, and property works contracts.',
    serviceOption: 'Contract Solutions',
  },
  {
    id: 'santoro',
    index: '05',
    name: 'Santoro Property Services',
    sectorKey: 'property',
    sectorLabel: 'Property Maintenance & Services',
    focusAreas: ['Procurement Strategy', 'Compliance Packs'],
    summary:
      'End-to-end documentation, social value positioning, and risk-balanced contract reviews for UK residential and commercial property services.',
    serviceOption: 'Procurement Strategy',
  },
  {
    id: 'cm-flooring',
    index: '06',
    name: 'C&M Carpets & Flooring',
    sectorKey: 'property',
    sectorLabel: 'Flooring & Interior Finishes',
    focusAreas: ['Supply & Fit Bids', 'Contract Governance'],
    summary:
      'Practical tendering and commercial schedule reviews supporting specialist flooring packages across housing, education, and commercial interiors.',
    serviceOption: 'Tender Advisory',
  },
  {
    id: 'rmss',
    index: '07',
    name: 'RMSS LTD',
    sectorKey: 'fm',
    sectorLabel: 'Support & Site Services',
    focusAreas: ['Public Tenders', 'Contract Compliance'],
    summary:
      'Structured bidding, mobilisation planning, and commercial governance helping service teams compete clearly on UK public and private frameworks.',
    serviceOption: 'Tender Advisory',
  },
  {
    id: 'tch',
    index: '08',
    name: 'The Cleaning Hub (TCH)',
    sectorKey: 'fm',
    sectorLabel: 'Window Cleaning & Supplies',
    focusAreas: ['Framework Bids', 'Service Agreements'],
    summary:
      'Commercial bid support, health and safety alignment, and contract drafting for specialist window cleaning, supplies, and facilities contracts.',
    serviceOption: 'Procurement Strategy',
  },
  {
    id: 'aiko',
    index: '09',
    name: 'Aiko Bespoke Cleaning Company',
    sectorKey: 'fm',
    sectorLabel: 'Bespoke Cleaning Services',
    focusAreas: ['SLA Structuring', 'Quality Submissions'],
    summary:
      'Tailored tender narratives, quality assurance plans, and service-level agreement reviews supporting bespoke commercial cleaning contracts.',
    serviceOption: 'Tender Advisory',
  },
];

export const UK_SAMPLE_CATEGORIES: readonly { key: SampleCategory; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'capability-compliance', label: 'Profiles & Business Plans' },
  { key: 'whs-swms', label: 'H&S & Method Statements' },
  { key: 'risk-continuity', label: 'Risk & Delivery' },
  { key: 'policies-esg', label: 'Policies & ESG' },
];

// 18 unique UK client deliverables (3 byte-identical duplicate uploads excluded)
export const UK_CLIENT_SAMPLES: readonly SampleDocument[] = [
  // RMSS LTD (2 PDFs)
  {
    id: 'uk-rmss-delivery-methodology',
    clientId: 'rmss',
    clientName: 'RMSS LTD',
    title: 'Delivery Methodology — Overnight Security Services (YMCA London City & North)',
    shortTitle: 'Delivery Methodology',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Delivery',
    pages: 21,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/RMSS_DELIVERY_METHODOLOGY_2_13dbb8d1.pdf',
    thumbnail: '/assets/samples/uk-rmss-delivery-methodology.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
  },
  {
    id: 'uk-rmss-health-safety',
    clientId: 'rmss',
    clientName: 'RMSS LTD',
    title: 'Health, Safety & Welfare Policy',
    shortTitle: 'Health & Safety Policy',
    category: 'whs-swms',
    categoryLabel: 'H&S & Method Statements',
    pages: 13,
    dateLabel: 'Sep 2026',
    pdfUrl: '/assets/aistudio/HEALTH_AND_SAFETY_POLICY_FOR_RMSS_LTD_2_383c7bcb.pdf',
    thumbnail: '/assets/samples/uk-rmss-health-safety.jpg',
    practices: ['tender-bid-advisory'],
  },

  // RB Installations Ltd (3 PDFs)
  {
    id: 'uk-rb-company-profile',
    clientId: 'rb',
    clientName: 'RB Installations Ltd',
    title: 'Company Profile — Windows, Doors & Glazing Installations',
    shortTitle: 'Company Profile',
    category: 'capability-compliance',
    categoryLabel: 'Profiles & Business Plans',
    pages: 10,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/RB_Installations_Company_Profile_0936ee90.pdf',
    thumbnail: '/assets/samples/uk-rb-company-profile.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
    orientation: 'landscape',
  },
  {
    id: 'uk-rb-business-plan',
    clientId: 'rb',
    clientName: 'RB Installations Ltd',
    title: 'Strategic Business Plan (2026–2029)',
    shortTitle: 'Business Plan',
    category: 'capability-compliance',
    categoryLabel: 'Profiles & Business Plans',
    pages: 40,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/R_B_Installations__Essex__Ltd_BUSINESS_PLAN_c261107e.pdf',
    thumbnail: '/assets/samples/uk-rb-business-plan.jpg',
    practices: ['contract-drafting-audit', 'strategic-sourcing'],
  },
  {
    id: 'uk-rb-health-safety',
    clientId: 'rb',
    clientName: 'RB Installations Ltd',
    title: 'Health & Safety Policy (CDM 2015 Aligned)',
    shortTitle: 'Health & Safety Policy',
    category: 'whs-swms',
    categoryLabel: 'H&S & Method Statements',
    pages: 24,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/RB_INSTALLATION_LTD_HALTH_AND_SAFTY_POLICY_473696ea.pdf',
    thumbnail: '/assets/samples/uk-rb-health-safety.jpg',
    practices: ['contract-drafting-audit'],
  },

  // C&M Carpets & Flooring (3 PDFs)
  {
    id: 'uk-cm-business-plan-full',
    clientId: 'cm-flooring',
    clientName: 'C&M Carpets & Flooring',
    title: 'Comprehensive Business Plan (3–5 Year Growth Plan)',
    shortTitle: 'Business Plan (Full)',
    category: 'capability-compliance',
    categoryLabel: 'Profiles & Business Plans',
    pages: 62,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/C_M_Carpets_and_Flooring_business_plan_a73d5350.pdf',
    thumbnail: '/assets/samples/uk-cm-business-plan-full.jpg',
    practices: ['strategic-sourcing', 'contract-drafting-audit'],
    featured: true,
  },
  {
    id: 'uk-cm-company-profile',
    clientId: 'cm-flooring',
    clientName: 'C&M Carpets & Flooring',
    title: 'Company Profile — Commercial & Social Housing Flooring',
    shortTitle: 'Company Profile',
    category: 'capability-compliance',
    categoryLabel: 'Profiles & Business Plans',
    pages: 10,
    dateLabel: 'May 2026',
    pdfUrl: '/assets/aistudio/C_M_Carpets_and_Flooring_Company_Profile_1a1de572.pdf',
    thumbnail: '/assets/samples/uk-cm-company-profile.jpg',
    practices: ['tender-bid-advisory'],
    orientation: 'landscape',
  },
  {
    id: 'uk-cm-business-plan-deck',
    clientId: 'cm-flooring',
    clientName: 'C&M Carpets & Flooring',
    title: 'Executive Business Plan Deck',
    shortTitle: 'Business Plan Deck',
    category: 'capability-compliance',
    categoryLabel: 'Profiles & Business Plans',
    pages: 14,
    dateLabel: 'May 2026',
    pdfUrl: '/assets/aistudio/C_M_Carpets_and_Flooring_Business_Plan__1__815c0c6f.pdf',
    thumbnail: '/assets/samples/uk-cm-business-plan-deck.jpg',
    practices: ['strategic-sourcing'],
  },

  // The Cleaning Hub (TCH) (3 PDFs)
  {
    id: 'uk-tch-method-statement',
    clientId: 'tch',
    clientName: 'The Cleaning Hub (TCH)',
    title: 'Method Statement — Window Cleaning Services (Town & Country Housing)',
    shortTitle: 'Method Statement',
    category: 'whs-swms',
    categoryLabel: 'H&S & Method Statements',
    pages: 10,
    dateLabel: 'Sep 2026',
    pdfUrl: '/assets/aistudio/METHOD_STATEMENT_FOR_TCH_WINDOW_CLEANING_SERVICES_2f12edb2.pdf',
    thumbnail: '/assets/samples/uk-tch-method-statement.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
  },
  {
    id: 'uk-tch-modern-slavery',
    clientId: 'tch',
    clientName: 'The Cleaning Hub (TCH)',
    title: 'Modern Slavery Policy & Supply Chain Statement',
    shortTitle: 'Modern Slavery Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 7,
    dateLabel: 'Sep 2026',
    pdfUrl: '/assets/aistudio/MODERN_SLAVERY_STATEMENT_FOR_TCH_WINDOW_CLEANING_SERVICES_d4ae9edb.pdf',
    thumbnail: '/assets/samples/uk-tch-modern-slavery.jpg',
    practices: ['strategic-sourcing'],
  },
  {
    id: 'uk-tch-health-safety',
    clientId: 'tch',
    clientName: 'The Cleaning Hub (TCH)',
    title: 'Health & Safety Policy',
    shortTitle: 'Health & Safety Policy',
    category: 'whs-swms',
    categoryLabel: 'H&S & Method Statements',
    pages: 7,
    dateLabel: 'Sep 2026',
    pdfUrl: '/assets/aistudio/HEALTH_AND_SAFETY_POLICY_FOR_TCH_WINDOW_CLEANING_SERVICES_8e57abdc.pdf',
    thumbnail: '/assets/samples/uk-tch-health-safety.jpg',
    practices: ['tender-bid-advisory'],
  },

  // New Vision Windows and Doors (2 PDFs)
  {
    id: 'uk-new-vision-risk-assessment',
    clientId: 'new-vision',
    clientName: 'New Vision Windows and Doors',
    title: 'Window & Door Installation Risk Assessment Matrix',
    shortTitle: 'Risk Assessment',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Delivery',
    pages: 15,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/New_Vision_Windows_and_Doors_Risk_Assessment_ddea442d.pdf',
    thumbnail: '/assets/samples/uk-new-vision-risk-assessment.jpg',
    practices: ['contract-drafting-audit'],
    featured: true,
  },
  {
    id: 'uk-new-vision-health-safety',
    clientId: 'new-vision',
    clientName: 'New Vision Windows and Doors',
    title: 'Health & Safety Policy',
    shortTitle: 'Health & Safety Policy',
    category: 'whs-swms',
    categoryLabel: 'H&S & Method Statements',
    pages: 12,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/Health_and_Safety_Policy_for_New_Vision_Windows_and_Doors_056432df.pdf',
    thumbnail: '/assets/samples/uk-new-vision-health-safety.jpg',
    practices: ['tender-bid-advisory'],
  },

  // Aiko Bespoke Cleaning Company (3 PDFs)
  {
    id: 'uk-aiko-method-statement',
    clientId: 'aiko',
    clientName: 'Aiko Bespoke Cleaning Company',
    title: 'Method Statement — Bespoke Cleaning & Clearance Services',
    shortTitle: 'Method Statement',
    category: 'whs-swms',
    categoryLabel: 'H&S & Method Statements',
    pages: 13,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/Method_Statement_5f7b5d17.pdf',
    thumbnail: '/assets/samples/uk-aiko-method-statement.jpg',
    practices: ['tender-bid-advisory'],
    featured: true,
  },
  {
    id: 'uk-aiko-environmental-policy',
    clientId: 'aiko',
    clientName: 'Aiko Bespoke Cleaning Company',
    title: 'Environmental Policy & Waste Hierarchy',
    shortTitle: 'Environmental Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 13,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/ENVIRONMENTAL_POLICY_531b7abe.pdf',
    thumbnail: '/assets/samples/uk-aiko-environmental-policy.jpg',
    practices: ['strategic-sourcing'],
  },
  {
    id: 'uk-aiko-health-safety-safeguarding',
    clientId: 'aiko',
    clientName: 'Aiko Bespoke Cleaning Company',
    title: 'Health, Safety & Safeguarding Policy',
    shortTitle: 'H&S & Safeguarding Policy',
    category: 'policies-esg',
    categoryLabel: 'Policies & ESG',
    pages: 16,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/HEALTH__SAFETY_AND_SAFEGUARDING_POLICY_bd799784.pdf',
    thumbnail: '/assets/samples/uk-aiko-health-safety-safeguarding.jpg',
    practices: ['contract-drafting-audit'],
  },

  // Buildwise UK Construction Ltd (1 PDF)
  {
    id: 'uk-buildwise-health-safety',
    clientId: 'buildwise',
    clientName: 'Buildwise UK Construction Ltd',
    title: 'Health & Safety Policy',
    shortTitle: 'Health & Safety Policy',
    category: 'whs-swms',
    categoryLabel: 'H&S & Method Statements',
    pages: 6,
    dateLabel: '2026',
    pdfUrl: '/assets/aistudio/HEALTH_AND_SAFETY_FOR_Buildwise_UK_Construction_Ltd_UPDATED_1_469d3216.pdf',
    thumbnail: '/assets/samples/uk-buildwise-health-safety.jpg',
    practices: ['tender-bid-advisory'],
  },

  // Santoro Property Services (1 PDF)
  {
    id: 'uk-santoro-method-statement',
    clientId: 'santoro',
    clientName: 'Santoro Property Services',
    title: 'Method Statement — Residential Refurbishment Works',
    shortTitle: 'Method Statement',
    category: 'risk-continuity',
    categoryLabel: 'Risk & Delivery',
    pages: 5,
    dateLabel: '2025',
    pdfUrl: '/assets/aistudio/METHOD_STATEMEN1_FOR_JOE_8879c5c3.pdf',
    thumbnail: '/assets/samples/uk-santoro-method-statement.jpg',
    practices: ['tender-bid-advisory'],
  },
];

export const UK_NAV_LINKS: readonly NavLinkItem[] = [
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
        description: 'UK capabilities, engagement model, and standards',
        route: '/advisory',
      },
      {
        label: 'Tender & Bid Advisory',
        description: 'UK frameworks, DPS bids, and scoring alignment',
        route: '/advisory',
        params: { practice: 'tender-bid-advisory' },
      },
      {
        label: 'Contract Drafting & Risk Audit',
        description: 'JCT, NEC4, MSAs, and commercial liability control',
        route: '/advisory',
        params: { practice: 'contract-drafting-audit' },
      },
      {
        label: 'Strategic Sourcing & Vetting',
        description: 'Structured ITT/RFPs, scoring, and negotiation',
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
        label: 'All UK Partner Brands',
        description: 'Nine UK organisations supported by our team',
        route: '/brands',
      },
      {
        label: 'Construction & Glazing',
        description: 'Buildwise UK, RB Installations & New Vision',
        route: '/brands',
        params: { sector: 'construction' },
      },
      {
        label: 'Property & Interiors',
        description: 'JT Plumbing, Santoro & C&M Carpets & Flooring',
        route: '/brands',
        params: { sector: 'property' },
      },
      {
        label: 'Facilities, Grounds & Cleaning',
        description: 'RMSS LTD, The Cleaning Hub & Aiko Bespoke',
        route: '/brands',
        params: { sector: 'fm' },
      },
    ],
  },
  {
    label: 'Results',
    route: '/results',
    items: [
      {
        label: 'Group Track Record',
        description: 'Verified contract wins and official panel approvals',
        route: '/results',
      },
      {
        label: 'Recent Wins & Approvals',
        description: 'Scheme approval, tender award, and panel appointment',
        route: '/results',
        params: { focus: 'wins' },
      },
      {
        label: 'Official Proof Letters',
        description: 'Read verified government approval notices',
        route: '/results',
        params: { focus: 'proofs' },
      },
      {
        label: 'UK Sample Library',
        description: '18 real UK profiles, policies, plans & RAMS PDFs',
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
        label: 'About RU UK',
        description: 'UK team positioning, coverage, and sector focus',
        route: '/firm',
      },
      {
        label: 'Operating Principles',
        description: 'Commercial rigour, compliance clarity, quiet execution',
        route: '/firm',
        params: { focus: 'principles' },
      },
      {
        label: 'Governance & FAQ',
        description: 'UK frameworks, confidentiality, and engagement terms',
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

export const UK_HERO_COPY = {
  subline:
    'We check your eligibility, prepare your documents, and help you submit a compliant tender — for cleaning, facilities, grounds maintenance, construction, glazing, flooring, plumbing and property services across the UK.',
  tagline:
    'Fixed-fee eligibility checks, document preparation, and full UK tender support — from review to submission.',
  proofCta: 'View Packages & Prices',
};

export const UK_MANDATE_COPY = {
  eyebrow: 'Our UK Mandate',
  headline:
    'Turning complex UK tender packs and framework criteria into clear, commercially defensible bids.',
  body:
    'Working directly alongside directors, estimators, and operations leads across cleaning, facilities, grounds maintenance, construction, glazing, flooring, plumbing, and property services, our specialists support every stage—from eligibility checks and SQ/PSQ responses through compliant portal submission.',
};

export const UK_MANDATES: readonly MandateItem[] = [
  {
    id: 'tender-bid-advisory',
    index: '01',
    title: 'Tender & Bid Advisory',
    outcomeTag: 'UK Framework & ITT Strategy',
    description:
      'Bid/no-bid reviews, quality method statements, and social value responses built to maximise evaluation scores on UK public and private tenders.',
    serviceOption: 'Tender Advisory',
    deliverables: [
      'Bid / No-Bid commercial risk assessment',
      'Line-by-line SQ, DPS & ITT compliance matrix',
      'Quality narrative, social value & pricing review',
    ],
    typicalTimeline: '2–6 weeks per tender cycle',
  },
  {
    id: 'contract-drafting-audit',
    index: '02',
    title: 'Contract Drafting & Risk Audit',
    outcomeTag: 'Commercial Protection',
    description:
      'Robust MSAs, SLAs, JCT and NEC4 contract schedules that close liability gaps, clarify variations, and protect operating margin before signature.',
    serviceOption: 'Contract Solutions',
    deliverables: [
      'Clause-by-clause indemnity & LADs redlines',
      'Variation, notice & SLA governance terms',
      'Executive risk register for director sign-off',
    ],
    typicalTimeline: '1–3 weeks per agreement',
  },
  {
    id: 'strategic-sourcing',
    index: '03',
    title: 'Strategic Sourcing & Vendor Vetting',
    outcomeTag: 'Cost & Compliance Control',
    description:
      'Structured procurement exercises, supplier due diligence, and competitive negotiation designed to optimise value without disrupting delivery.',
    serviceOption: 'Procurement Strategy',
    deliverables: [
      'Market engagement & supply-chain shortlisting',
      'Weighted technical, H&S & commercial scorecards',
      'BAFO negotiation & mobilisation transition plan',
    ],
    typicalTimeline: '4–8 weeks end-to-end',
  },
];

export const UK_SECTOR_SHOWCASE: readonly UkSectorShowcaseItem[] = [
  {
    id: 'uk-construction-glazing',
    index: '01',
    title: 'Construction & Glazing',
    caption:
      'Framework qualification, quality method statements, and subcontract risk control for building, installation, and glazing firms.',
    image: '/assets/photos/architecture_towers.jpg',
    alt: 'Commercial glass high-rise towers looking skyward',
    sectorKey: 'construction',
  },
  {
    id: 'uk-property-interiors',
    index: '02',
    title: 'Property & Interiors',
    caption:
      'Responsive maintenance tenders, flooring packages, and clear SLA terms across residential and commercial estates.',
    image: '/assets/photos/modern_building.jpg',
    alt: 'Minimalist architectural facade representing property services',
    sectorKey: 'property',
  },
  {
    id: 'uk-facilities-cleaning',
    index: '03',
    title: 'Facilities, Grounds & Cleaning Services',
    caption:
      'High-scoring quality submissions for commercial cleaning, grounds maintenance, security, and facilities contracts across the UK.',
    image: '/assets/photos/contract_review.jpg',
    alt: 'Advisory specialists reviewing UK tender and contract documentation',
    sectorKey: 'fm',
  },
];

export const UK_HOME_PILLARS: readonly AdvisoryPillar[] = [
  {
    id: 'tender-strategy',
    index: '01',
    label: 'Framework & ITT Bid Readiness',
    eyebrow: 'UK Competitive Tendering',
    headline: 'Structured to clear threshold scores ahead of submission.',
    summary:
      'We build clear compliance matrices, evidence-led method statements, and social value responses aligned directly to UK evaluation weighting—positioning your organisation cleanly against competing bidders.',
    highlights: [
      'SQ, DPS & Find a Tender compliance mapping',
      'Social value (PPN 06/21) & quality narratives',
      'Independent pre-submission review before upload',
    ],
    image: '/assets/photos/construction_site.jpg',
    imageAlt: 'Technical drawing review with precision scale ruler',
    imageCaption: 'Bid Planning & Method Statement Structuring',
    targetRoute: '/advisory',
    targetParams: { practice: 'tender-bid-advisory' },
    ctaLabel: 'Explore Tender Advisory',
  },
  {
    id: 'contract-governance',
    index: '02',
    label: 'JCT, NEC4 & Commercial Risk',
    eyebrow: 'Commercial Protection',
    headline: 'Defensible risk allocation from draft tender to execution.',
    summary:
      'We audit main contracts, subcontracts, and multi-year service agreements to close uncapped exposure, sharpen variation procedures, and safeguard margin prior to signing.',
    highlights: [
      'JCT, NEC4 & bespoke MSA liability reviews',
      'Subcontract back-to-back flow-down checks',
      'Plain-English risk summary for directors',
    ],
    image: '/assets/photos/city_infrastructure.jpg',
    imageAlt: 'Commercial city skyline representing UK procurement governance',
    imageCaption: 'UK Public & Commercial Contract Governance',
    targetRoute: '/advisory',
    targetParams: { practice: 'contract-drafting-audit' },
    ctaLabel: 'Explore Contract Solutions',
  },
];

export const UK_PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01.',
    title: 'Share Your Tender Pack',
    summary: 'Scope, deadline, and buyer criteria.',
    detail:
      'Send over the ITT, framework portal requirements, or draft agreement. We confirm conflict clearance, advisory scope, and immediate milestones within 24 working hours.',
  },
  {
    number: '02.',
    title: 'Drafting & Risk Review',
    summary: 'Compliance, method statements, and commercial checks.',
    detail:
      'Our specialists prepare the compliance tracker, structure quality and social value responses, audit pricing assumptions, and flag commercial contract exposure early.',
  },
  {
    number: '03.',
    title: 'Review, Submit & Mobilise',
    summary: 'Final sign-off, clarification responses, and award.',
    detail:
      'From final red-team quality checks and portal clarifications to contract negotiation and mobilisation sign-off, our team stays beside your leadership throughout.',
  },
];

export const UK_GOVERNANCE_FRAMEWORKS: readonly GovernanceFramework[] = [
  {
    code: 'JCT / NEC4',
    name: 'UK Contract Suites',
    subtitle: 'Main & Subcontracts',
  },
  {
    code: 'Procurement Act',
    name: 'UK Public Sector',
    subtitle: 'Framework & DPS Ready',
  },
  {
    code: 'SSIP / CHAS',
    name: 'Health & Safety',
    subtitle: 'Prequalification Aligned',
  },
  {
    code: 'ISO 9001 / 14001',
    name: 'Quality & Environment',
    subtitle: 'Policy Pack Aligned',
  },
  {
    code: 'PPN 06/21',
    name: 'Social Value',
    subtitle: 'Evaluation Ready',
  },
];

export const UK_FIRM_PRINCIPLES: readonly FirmPrinciple[] = [
  {
    number: '01',
    title: 'Commercial Rigour',
    description:
      'Every pricing note, programme schedule, and contract clause is tested against margin protection and real-world delivery obligations before sign-off.',
  },
  {
    number: '02',
    title: 'Regulatory Clarity',
    description:
      'Local authority frameworks, housing associations, and commercial buyers reward precision. We turn dense specification packs into clear, auditable responses.',
  },
  {
    number: '03',
    title: 'Quiet Execution',
    description:
      'A dedicated UK and international advisory team embedded discreetly alongside directors and operations leads—delivering cleanly from brief to signed award.',
  },
];

export const UK_ADVISORY_FAQS: readonly FaqItem[] = [
  {
    id: 'uk-faq-frameworks',
    question:
      'Do you support UK public sector frameworks, DPS portals, and local authority bids?',
    answer:
      'Yes. We manage SQ/PQQ documentation, dynamic purchasing system (DPS) applications, quality method statements, social value responses, and policy packs required across UK councils, housing associations, and commercial buyers.',
  },
  {
    id: 'uk-faq-contracts',
    question: 'How do you protect margin under JCT, NEC4, and service contracts?',
    answer:
      'We review indemnity caps, liquidated damages, payment cycles, variation notice periods, and SLA penalty clauses—delivering a clear director-ready redline schedule before contract execution.',
  },
  {
    id: 'uk-faq-turnaround',
    question: 'How quickly can your UK team step into a live tender deadline?',
    answer:
      'Once scope and conflict clearance are confirmed within 24 working hours, our tender writers and contract analysts mobilise directly around your portal closing date and internal sign-off timetable.',
  },
  {
    id: 'uk-faq-confidentiality',
    question:
      'How are pricing schedules and commercially sensitive records protected?',
    answer:
      'Every mandate operates under strict confidentiality. Rate cards, draft agreements, and company records are accessed exclusively by the assigned advisory team.',
  },
];

export const UK_VIDEO_TESTIMONIAL: ClientVideoTestimonial = {
  available: false,
  eyebrow: 'Client Video Testimonial',
  statusLabel: 'Coming Soon',
  title: 'Recorded client feedback is on the way.',
  description:
    'We are finalising a recorded client video testimonial for publication. In the meantime, you can inspect our group’s verified contract wins and official government approval letters below, or email our team for a confidential reference.',
  videoUrl: '',
  posterUrl: '/assets/photos/contract_review.jpg',
};

export const UK_RESULTS_COPY = {
  eyebrow: 'Group Track Record (Australia)',
  headline:
    '18 inspectable UK deliverables, plus our international group track record.',
  spotlightEyebrow: 'Group Track Record · Australia',
  spotlightTitle:
    'Appointed to NSW Dept. of Education Panel & buy.nsw Scheme (Australia).',
  spotlightSummary:
    'From our wider international group track record in Australia, client Mainworx Pty Ltd secured Standing Offer Deed acceptance for Roofing Trade Services (SINSW07554/25) and approval under buy.nsw for general construction works up to $1M.',
  deliverableMetricValue: '18',
  deliverableMetricLabel: 'Inspectable UK Deliverables',
  deliverableMetricBody:
    'Full company profiles, business plans, delivery methodologies, risk assessments, method statements, and compliance policies open directly in your browser.',
  secondMetricValue: '9',
  secondMetricLabel: 'Active UK Partner Brands',
  secondMetricBody:
    'Supporting UK businesses across cleaning, facilities, grounds maintenance, construction, glazing, flooring, plumbing, property refurbishment, and security services.',
  subHeadline: '18 Published UK Client Sample PDFs',
  subBody:
    'Browse 18 real UK tender documents across our nine active UK partner brands (8 brands currently have published sample PDFs), alongside verified group approvals from Australia below.',
  winsEyebrow: 'Group Track Record (Australia)',
  proofsEyebrow: 'Group Track Record · International Proof (Australia)',
  proofsHeadline: 'Official government approvals from our Australian group portfolio.',
  proofsBody:
    'These notices are from our group’s Australian engagements and are shown transparently as international track record. Select any document to inspect full size.',
};

export function getUkRecentOutcomes(auOutcomes: readonly RecentOutcome[]): readonly RecentOutcome[] {
  return auOutcomes;
}

export function getUkProofDocs(auProofs: readonly OfficialProofDoc[]): readonly OfficialProofDoc[] {
  return auProofs;
}
