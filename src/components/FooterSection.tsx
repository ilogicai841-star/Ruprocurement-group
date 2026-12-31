import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useRegion } from '../context/RegionContext';
import {
  BRAND_PARTNERS,
  CONTACT_EMAIL,
  MANDATES,
  type NavRoute,
  type ServiceOption,
} from '../data/content';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  WHATSAPP_URL,
} from '../data/packages';
import { UK_BRAND_PARTNERS, UK_MANDATES } from '../data/ukContent';
import { routeToHash } from '../utils/advisory';
import { BrandLogo } from './BrandLogo';

interface FooterSectionProps {
  onNavigate: (route: NavRoute, params?: Record<string, string>) => void;
  onOpenBrief: (service?: ServiceOption) => void;
  onOpenCapabilities: () => void;
}

interface AccordionLink {
  label: string;
  onClick: () => void;
  href?: string;
}

interface FooterAccordionProps {
  id: string;
  title: string;
  isOpen: boolean;
  onToggle: (id: string) => void;
  links: readonly AccordionLink[];
}

function FooterAccordion({
  id,
  title,
  isOpen,
  onToggle,
  links,
}: FooterAccordionProps) {
  return (
    <div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`footer-panel-${id}`}
        onClick={() => onToggle(id)}
        className="group flex w-full items-center justify-between gap-2 py-0.5 text-left text-[10.5px] font-medium uppercase tracking-[0.035em] leading-[1.35] text-[#1E2430] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 text-[#525866] group-hover:text-[#2E5E8A] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#2E5E8A]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          id={`footer-panel-${id}`}
          className="mt-1.5 mb-0.5 space-y-1 border-l border-[#0A224E]/[0.1] pl-2.5 animate-fade-in"
        >
          {links.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    item.onClick();
                  }}
                  className="block text-[11px] leading-[1.4] text-[#525866] hover:text-[#0A224E] transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="block text-left text-[11px] leading-[1.4] text-[#525866] hover:text-[#0A224E] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function FooterSection({
  onNavigate,
  onOpenBrief,
  onOpenCapabilities,
}: FooterSectionProps) {
  const { region, isUK, setRegion } = useRegion();
  const mandates = isUK ? UK_MANDATES : MANDATES;
  const brands = isUK ? UK_BRAND_PARTNERS : BRAND_PARTNERS;
  const [copied, setCopied] = useState(false);
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({});
  const h = (route: NavRoute, params?: Record<string, string>) =>
    routeToHash(route, params, region);

  const togglePanel = (id: string) => {
    setOpenPanels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: NavRoute,
    params?: Record<string, string>
  ) => {
    e.preventDefault();
    onNavigate(route, params);
  };

  const go = (route: NavRoute, params?: Record<string, string>) => () =>
    onNavigate(route, params);

  return (
    <footer className="bg-[#F2F1F3] border-t hairline-border text-[#111317]">
      {/* Main 5-Column Full-Width Directory — Compact Ecologiq Silhouette */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-8 pb-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[1.22fr_0.82fr_1.28fr_1.26fr_1.12fr] lg:gap-7">
          {/* Column 1: Brand Identity, Summary & Monochrome Icons */}
          <div className="pr-2">
            <a
              href={h('/')}
              onClick={(e) => handleNav(e, '/')}
              aria-label="RU Procurement & Contract Solutions — Home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
            >
              <BrandLogo className="w-[132px]" />
            </a>
            <p className="mt-2.5 max-w-[235px] text-[11px] leading-[1.52] text-[#525866]">
              {isUK
                ? 'UK procurement, public sector frameworks, and contract governance from brief to award.'
                : 'Strategic procurement, competitive tendering, and watertight contract solutions from brief to execution.'}
            </p>

            <div className="mt-4 flex items-center gap-3.5 text-[#1E2430]">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${CONTACT_PHONE_DISPLAY}`}
                title={`WhatsApp ${CONTACT_PHONE_DISPLAY}`}
                className="transition-colors hover:text-[#1F9D55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
              >
                <MessageCircle className="h-[15px] w-[15px]" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_PHONE_TEL}
                aria-label={`Call ${CONTACT_PHONE_DISPLAY}`}
                title={`Call ${CONTACT_PHONE_DISPLAY}`}
                className="transition-colors hover:text-[#2E5E8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
              >
                <Phone className="h-[15px] w-[15px]" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Procurement%20or%20Tender%20Enquiry`}
                aria-label={`Email ${CONTACT_EMAIL}`}
                title={`Email ${CONTACT_EMAIL}`}
                className="transition-colors hover:text-[#2E5E8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
              >
                <Mail className="h-[15px] w-[15px]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy advisory email address"
                title={copied ? 'Email copied' : `Copy ${CONTACT_EMAIL}`}
                className="transition-colors hover:text-[#2E5E8A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
              >
                {copied ? (
                  <Check className="h-[15px] w-[15px] text-[#2E5E8A]" aria-hidden="true" />
                ) : (
                  <Copy className="h-[15px] w-[15px]" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={onOpenCapabilities}
                aria-label="Open Capability Statement"
                title="Capability Statement"
                className="transition-colors hover:text-[#2E5E8A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
              >
                <FileText className="h-[15px] w-[15px]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Column 2: Direct Pages + Compact Accordions */}
          <div className="flex flex-col gap-2">
            <ul className="space-y-1.5 text-[12px] font-normal text-[#1E2430]">
              <li>
                <a
                  href={h('/')}
                  onClick={(e) => handleNav(e, '/')}
                  className="hover:text-[#2E5E8A] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href={h('/firm')}
                  onClick={(e) => handleNav(e, '/firm')}
                  className="hover:text-[#2E5E8A] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href={h('/results')}
                  onClick={(e) => handleNav(e, '/results')}
                  className="hover:text-[#2E5E8A] transition-colors"
                >
                  Results
                </a>
              </li>
            </ul>

            <div className="mt-0.5 space-y-2">
              <FooterAccordion
                id="recent-wins"
                title="Recent Wins"
                isOpen={Boolean(openPanels['recent-wins'])}
                onToggle={togglePanel}
                links={[
                  {
                    label: 'Approved onto a Scheme',
                    href: h('/results', { focus: 'wins' }),
                    onClick: go('/results', { focus: 'wins' }),
                  },
                  {
                    label: 'Successfully Won a Tender',
                    href: h('/results', { focus: 'wins' }),
                    onClick: go('/results', { focus: 'wins' }),
                  },
                  {
                    label: 'Appointed to a NSW Panel',
                    href: h('/results', { focus: 'wins' }),
                    onClick: go('/results', { focus: 'wins' }),
                  },
                ]}
              />

              <FooterAccordion
                id="engagement-process"
                title="Process"
                isOpen={Boolean(openPanels['engagement-process'])}
                onToggle={togglePanel}
                links={[
                  {
                    label: isUK ? '01. Share Your Tender Pack' : '01. Submit Your Brief',
                    href: h('/advisory', { focus: 'process' }),
                    onClick: go('/advisory', { focus: 'process' }),
                  },
                  {
                    label: isUK ? '02. Drafting & Risk Review' : '02. Strategy & Structuring',
                    href: h('/advisory', { focus: 'process' }),
                    onClick: go('/advisory', { focus: 'process' }),
                  },
                  {
                    label: isUK ? '03. Review, Submit & Mobilise' : '03. Execution & Award',
                    href: h('/advisory', { focus: 'process' }),
                    onClick: go('/advisory', { focus: 'process' }),
                  },
                ]}
              />
            </div>
          </div>

          {/* Column 3: Advisory & Brand Accordions */}
          <div className="space-y-2.5">
            <FooterAccordion
              id="advisory"
              title="Advisory"
              isOpen={Boolean(openPanels['advisory'])}
              onToggle={togglePanel}
              links={[
                {
                  label: 'Practice Overview',
                  href: h('/advisory'),
                  onClick: go('/advisory'),
                },
                ...mandates.map((m) => ({
                  label: m.title,
                  href: h('/advisory', { practice: m.id }),
                  onClick: go('/advisory', { practice: m.id }),
                })),
              ]}
            />

            <FooterAccordion
              id="tender-bid"
              title="Tender & Bid Advisory"
              isOpen={Boolean(openPanels['tender-bid'])}
              onToggle={togglePanel}
              links={[
                {
                  label: isUK ? 'Bid / No-Bid Risk Assessment' : 'Go / No-Go Bid Assessment',
                  href: h('/advisory', { practice: 'tender-bid-advisory' }),
                  onClick: go('/advisory', { practice: 'tender-bid-advisory' }),
                },
                {
                  label: isUK ? 'SQ, DPS & ITT Matrices' : 'RFP Compliance Matrices',
                  href: h('/advisory', { practice: 'tender-bid-advisory' }),
                  onClick: go('/advisory', { practice: 'tender-bid-advisory' }),
                },
                {
                  label: 'Submit Tender Brief ↗',
                  onClick: () => onOpenBrief('Tender Advisory'),
                },
              ]}
            />

            <FooterAccordion
              id="contract-audit"
              title="Contract Drafting & Risk Audit"
              isOpen={Boolean(openPanels['contract-audit'])}
              onToggle={togglePanel}
              links={[
                {
                  label: isUK ? 'JCT & NEC4 Liability Redlines' : 'Indemnity & Liability Redlines',
                  href: h('/advisory', { practice: 'contract-drafting-audit' }),
                  onClick: go('/advisory', { practice: 'contract-drafting-audit' }),
                },
                {
                  label: 'Variation & SLA Terms',
                  href: h('/advisory', { practice: 'contract-drafting-audit' }),
                  onClick: go('/advisory', { practice: 'contract-drafting-audit' }),
                },
                {
                  label: 'Request Contract Review ↗',
                  onClick: () => onOpenBrief('Contract Solutions'),
                },
              ]}
            />

            <FooterAccordion
              id="brands"
              title="Brands"
              isOpen={Boolean(openPanels['brands'])}
              onToggle={togglePanel}
              links={[
                {
                  label: isUK ? 'All UK Partner Brands' : 'All Partner Brands',
                  href: h('/brands'),
                  onClick: go('/brands'),
                },
                ...brands.map((b) => ({
                  label: b.name,
                  href: h('/brands', { sector: b.sectorKey }),
                  onClick: go('/brands', { sector: b.sectorKey }),
                })),
              ]}
            />
          </div>

          {/* Column 4: Sourcing & Governance Accordions */}
          <div className="space-y-2.5">
            <FooterAccordion
              id="strategic-sourcing"
              title="Strategic Sourcing & Vetting"
              isOpen={Boolean(openPanels['strategic-sourcing'])}
              onToggle={togglePanel}
              links={[
                {
                  label: 'Vendor Shortlisting & Due Diligence',
                  href: h('/advisory', { practice: 'strategic-sourcing' }),
                  onClick: go('/advisory', { practice: 'strategic-sourcing' }),
                },
                {
                  label: 'BAFO & Award Transition',
                  href: h('/advisory', { practice: 'strategic-sourcing' }),
                  onClick: go('/advisory', { practice: 'strategic-sourcing' }),
                },
                {
                  label: 'Start Sourcing Brief ↗',
                  onClick: () => onOpenBrief('Procurement Strategy'),
                },
              ]}
            />

            <FooterAccordion
              id="governance"
              title="Governance & Standards"
              isOpen={Boolean(openPanels['governance'])}
              onToggle={togglePanel}
              links={[
                {
                  label: 'Operating Principles',
                  href: h('/firm', { focus: 'principles' }),
                  onClick: go('/firm', { focus: 'principles' }),
                },
                {
                  label: 'Governance & FAQ',
                  href: h('/firm', { focus: 'faq' }),
                  onClick: go('/firm', { focus: 'faq' }),
                },
                {
                  label: 'Capability Statement ↗',
                  onClick: onOpenCapabilities,
                },
              ]}
            />
          </div>

          {/* Column 5: Contact Us & Coverage */}
          <div className="text-[11px]">
            <a
              href={h('/firm', { focus: 'contact' })}
              onClick={(e) => handleNav(e, '/firm', { focus: 'contact' })}
              className="text-[12px] font-medium text-[#1E2430] hover:text-[#2E5E8A] transition-colors"
            >
              Contact us
            </a>

            <div className="mt-2 space-y-2.5 text-[#525866]">
              <div>
                <p className="text-[11px] font-semibold text-[#1E2430]">
                  {isUK ? 'United Kingdom Advisory' : 'Australia Advisory'}
                </p>
                <p className="mt-0.5 leading-[1.45]">
                  {isUK
                    ? 'UK Public Sector Frameworks & Commercial Tenders'
                    : 'New South Wales & National Procurement Advisory'}
                </p>
                <button
                  type="button"
                  onClick={() => setRegion(isUK ? 'au' : 'uk')}
                  className="mt-1 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#2E5E8A] hover:text-[#0A224E] transition-colors cursor-pointer"
                >
                  <span>
                    {isUK ? 'Switch to Australia' : 'Switch to United Kingdom'}
                  </span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              <div>
                <p className="text-[11px] font-semibold text-[#1E2430]">
                  Advisory Team
                </p>
                <div className="mt-0.5 flex flex-col items-start gap-1">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-left text-[11px] font-semibold text-[#15803D] hover:text-[#0A224E] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>WhatsApp {CONTACT_PHONE_DISPLAY}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex items-center gap-1.5 text-left text-[11px] text-[#525866] hover:text-[#0A224E] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                  >
                    <span>{CONTACT_EMAIL}</span>
                    {copied ? (
                      <Check className="h-3 w-3 shrink-0 text-[#2E5E8A]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3 w-3 shrink-0 text-[#525866]/70" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBrief('Tender Advisory')}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A224E] hover:text-[#2E5E8A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                  >
                    <span>Book 15-min call</span>
                    <ArrowUpRight className="h-3 w-3 text-[#2E5E8A]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slim Copyright & Utility Strip — Clear of Floating Scroll-to-Top Button */}
      <div className="border-t border-[#0A224E]/[0.08]">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-2.5 pl-5 pr-5 sm:pl-10 sm:pr-36 pt-3.5 pb-[78px] sm:pb-4 text-[10.5px] text-[#525866]">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} RU Procurement &amp; Contract Solutions{isUK ? ' UK' : ''}. All Rights Reserved.
          </p>
          <nav
            aria-label="Footer legal and utility links"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 pr-10 sm:pr-0"
          >
            <a
              href={h('/privacy')}
              onClick={(e) => handleNav(e, '/privacy')}
              className="hover:text-[#0A224E] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href={h('/terms')}
              onClick={(e) => handleNav(e, '/terms')}
              className="hover:text-[#0A224E] transition-colors"
            >
              Terms
            </a>
            <a
              href={h('/firm', { focus: 'faq' })}
              onClick={(e) => handleNav(e, '/firm', { focus: 'faq' })}
              className="hover:text-[#0A224E] transition-colors"
            >
              FAQ
            </a>
            <a
              href={h('/firm', { focus: 'contact' })}
              onClick={(e) => handleNav(e, '/firm', { focus: 'contact' })}
              className="hover:text-[#0A224E] transition-colors"
            >
              Contact Us
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
