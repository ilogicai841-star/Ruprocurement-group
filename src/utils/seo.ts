import type { NavRoute } from '../data/content';
import type { SiteRegion } from './advisory';

export const SITE_ORIGIN = 'https://ruprocurementgroup.com';
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.jpg`;

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogLocale: 'en_GB' | 'en_AU';
  htmlLang: 'en-GB' | 'en-AU';
  breadcrumbName: string;
}

export function getPageSeoMeta(
  route: NavRoute,
  region: SiteRegion,
  params?: Record<string, string>
): PageSeoMeta {
  const isUK = region === 'uk';
  const ogLocale = isUK ? 'en_GB' : 'en_AU';
  const htmlLang = isUK ? 'en-GB' : 'en-AU';
  const canonicalUrl = `${SITE_ORIGIN}/`;

  if (route === '/advisory') {
    if (params?.practice === 'contract-drafting-audit') {
      return isUK
        ? {
            title: 'JCT & NEC4 Contract Risk Audit UK | RU Procurement',
            description:
              'Clause-by-clause JCT, NEC4, MSA, and SLA risk reviews protecting UK contractors from uncapped liability, LADs, and hidden variation exposure.',
            canonicalUrl,
            ogLocale,
            htmlLang,
            breadcrumbName: 'Contract Drafting & Risk Audit',
          }
        : {
            title: 'Contract Drafting & Risk Audit NSW | RU Procurement',
            description:
              'Clause-by-clause AS 4000, FIDIC, and subcontract reviews helping NSW construction and trade firms protect operating margin before signing.',
            canonicalUrl,
            ogLocale,
            htmlLang,
            breadcrumbName: 'Contract Drafting & Risk Audit',
          };
    }

    if (params?.practice === 'strategic-sourcing') {
      return isUK
        ? {
            title: 'Strategic Sourcing & Supplier Vetting UK | RU Procurement',
            description:
              'Structured UK RFP/ITT sourcing, SSIP supplier due diligence, and competitive negotiation supporting value-led commercial procurement.',
            canonicalUrl,
            ogLocale,
            htmlLang,
            breadcrumbName: 'Strategic Sourcing & Vetting',
          }
        : {
            title: 'Strategic Sourcing & Vendor Vetting NSW | RU Procurement',
            description:
              'Structured supplier shortlisting, weighted scorecards, and negotiation advisory supporting compliant procurement across NSW and Australia.',
            canonicalUrl,
            ogLocale,
            htmlLang,
            breadcrumbName: 'Strategic Sourcing & Vetting',
          };
    }

    return isUK
      ? {
          title: 'UK Tender & Bid Writing Services | RU Procurement',
          description:
            'Fixed-fee UK tender eligibility checks, SQ/PSQ completion, method statements, and bid writing for cleaning, facilities, grounds maintenance & trades.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'Advisory',
        }
      : {
          title: 'NSW Tender & Panel Advisory Services | RU Procurement',
          description:
            'Tender advisory, capability statements, SWMS checklists, and buy.nsw panel application support for NSW construction, remedial & trade businesses.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'Advisory',
        };
  }

  if (route === '/brands') {
    return isUK
      ? {
          title: '9 UK Partner Brands Supported | RU Procurement UK',
          description:
            'Explore nine UK businesses across construction, glazing, flooring, plumbing, property, cleaning, and site services supported with tender packs.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'UK Partner Brands',
        }
      : {
          title: 'Partner Brands & Sectors Supported | RU Procurement',
          description:
            'See construction, remedial, roofing, and specialist trade businesses supported across NSW tenders, panel applications, and compliance packs.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'Partner Brands',
        };
  }

  if (route === '/results') {
    return isUK
      ? {
          title: '18 UK Tender Sample PDFs & Results | RU Procurement UK',
          description:
            'Inspect 18 real UK company profiles, business plans, RAMS, method statements, and H&S policies alongside our international group track record.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'Results & Sample Library',
        }
      : {
          title: 'NSW Approvals & 25 Sample PDFs | RU Procurement',
          description:
            'View verified NSW Dept. of Education and buy.nsw approval notices plus 25 real client capability statements, WHS manuals, and SWMS PDFs.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'Results & Sample Library',
        };
  }

  if (route === '/firm') {
    if (params?.focus === 'contact') {
      return isUK
        ? {
            title: 'Book a 15-Minute UK Tender Call | RU Procurement UK',
            description:
              'Message WhatsApp +44 7366 984374 or email ru@ruprocurementgroup.com to check if you qualify for a UK public-sector tender or framework bid.',
            canonicalUrl,
            ogLocale,
            htmlLang,
            breadcrumbName: 'Contact Us',
          }
        : {
            title: 'Book a 15-Minute NSW Tender Call | RU Procurement',
            description:
              'Message WhatsApp +44 7366 984374 or email ru@ruprocurementgroup.com to check eligibility for NSW tenders, schemes, and panel applications.',
            canonicalUrl,
            ogLocale,
            htmlLang,
            breadcrumbName: 'Contact Us',
          };
    }

    return isUK
      ? {
          title: 'About RU Procurement UK | Fixed-Fee Bid Advisory',
          description:
            'Learn how RU Procurement UK supports directors and trade firms with honest eligibility checks, fixed fees in writing, and contract exclusivity.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'About',
        }
      : {
          title: 'About RU Procurement | NSW Tender & Contract Team',
          description:
            'Learn how RU Procurement supports NSW contractors and specialist trades with fixed-fee eligibility checks, compliance packs, and panel bids.',
          canonicalUrl,
          ogLocale,
          htmlLang,
          breadcrumbName: 'About',
        };
  }

  if (route === '/privacy') {
    return {
      title: isUK
        ? 'Privacy Policy | RU Procurement & Contract Solutions UK'
        : 'Privacy Policy | RU Procurement & Contract Solutions',
      description:
        'How RU Procurement & Contract Solutions collects, protects, and handles personal and confidential tender records across the UK and Australia.',
      canonicalUrl,
      ogLocale,
      htmlLang,
      breadcrumbName: 'Privacy Policy',
    };
  }

  if (route === '/terms') {
    return {
      title: isUK
        ? 'Terms of Service | RU Procurement & Contract Solutions UK'
        : 'Terms of Service | RU Procurement & Contract Solutions',
      description:
        'Fixed-fee payment terms, 50% deposit policy, contract exclusivity, and honest outcome commitment for RU Procurement & Contract Solutions clients.',
      canonicalUrl,
      ogLocale,
      htmlLang,
      breadcrumbName: 'Terms of Service',
    };
  }

  // Home route
  return isUK
    ? {
        title: 'UK Tender & Bid Support | Fixed Fees from £149 | RU',
        description:
          'Win UK public-sector contracts without guessing if you qualify. Fixed-fee bid support for cleaning, facilities, grounds maintenance & construction.',
        canonicalUrl,
        ogLocale,
        htmlLang,
        breadcrumbName: 'Home',
      }
    : {
        title: 'NSW Tender & Panel Support | From A$299 | RU Procurement',
        description:
          'Get panel-ready and tender-ready in NSW. Fixed-fee eligibility checks, buy.nsw panel packs, and full submission support for specialist trades.',
        canonicalUrl,
        ogLocale,
        htmlLang,
        breadcrumbName: 'Home',
      };
}

function setMetaTag(selector: string, attribute: string, value: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export function applySeoMetadata(
  route: NavRoute,
  region: SiteRegion,
  params?: Record<string, string>
): PageSeoMeta {
  const meta = getPageSeoMeta(route, region, params);

  if (typeof document !== 'undefined') {
    document.title = meta.title;
    document.documentElement.lang = meta.htmlLang;

    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:locale"]', 'content', meta.ogLocale);
    setMetaTag('meta[property="og:image"]', 'content', OG_IMAGE_URL);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'content', OG_IMAGE_URL);
    setMetaTag('link[rel="canonical"]', 'href', meta.canonicalUrl);
    setMetaTag('meta[property="og:url"]', 'content', meta.canonicalUrl);

    // Dynamic BreadcrumbList JSON-LD for active view
    const scriptId = 'ru-breadcrumb-schema';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const homeUrl = region === 'uk' ? `${SITE_ORIGIN}/#/uk` : `${SITE_ORIGIN}/`;
    const items = [
      {
        '@type': 'ListItem',
        position: 1,
        name: region === 'uk' ? 'RU Procurement UK' : 'RU Procurement Australia',
        item: homeUrl,
      },
    ];

    if (route !== '/') {
      const routePath =
        region === 'uk' ? `${SITE_ORIGIN}/#/uk${route}` : `${SITE_ORIGIN}/#${route}`;
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: meta.breadcrumbName,
        item: routePath,
      });
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  return meta;
}
