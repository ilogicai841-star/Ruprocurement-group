import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useRegion } from '../context/RegionContext';
import { NAV_LINKS, type NavRoute } from '../data/content';
import {
  BOOK_CALL_SHORT_LABEL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  WHATSAPP_URL,
} from '../data/packages';
import { UK_NAV_LINKS } from '../data/ukContent';
import { routeToHash } from '../utils/advisory';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeRoute: NavRoute;
  activeParams?: Record<string, string>;
  onNavigate: (route: NavRoute, params?: Record<string, string>) => void;
  onOpenBrief: () => void;
  onOpenCapabilities: () => void;
}

export function Navbar({
  activeRoute,
  activeParams,
  onNavigate,
  onOpenBrief,
  onOpenCapabilities,
}: NavbarProps) {
  const { region, isUK, setRegion } = useRegion();
  const navLinks = isUK ? UK_NAV_LINKS : NAV_LINKS;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [mobileRegionOpen, setMobileRegionOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 64);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeRoute]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMobileRegionOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const megaOpen = openDropdown !== null && openDropdown !== '__region__';
  const regionOpen = openDropdown === '__region__';
  const [renderedMegaLabel, setRenderedMegaLabel] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (megaOpen && openDropdown) {
      setRenderedMegaLabel(openDropdown);
    }
  }, [megaOpen, openDropdown]);

  const activeMegaGroup = navLinks.find(
    (link) =>
      link.label === (megaOpen ? openDropdown : renderedMegaLabel) &&
      link.items &&
      link.items.length > 0
  );

  const isSubpage = activeRoute !== '/';
  const overHero = activeRoute === '/' && !scrolled && !mobileOpen && !megaOpen;
  const darkHeader = overHero || megaOpen || scrolled || isSubpage || mobileOpen;

  const scheduleClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: NavRoute,
    params?: Record<string, string>
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setMobileRegionOpen(false);
    setOpenDropdown(null);
    onNavigate(route, params);
  };

  const isNavItemActive = (
    label: string,
    route: NavRoute,
    params?: Record<string, string>
  ) => {
    if (label === 'Process') {
      return activeRoute === '/advisory' && activeParams?.focus === 'process';
    }
    if (label === 'Contact Us') {
      return activeRoute === '/firm' && activeParams?.focus === 'contact';
    }
    if (label === 'Advisory') {
      return activeRoute === '/advisory' && activeParams?.focus !== 'process';
    }
    if (label === 'About') {
      return activeRoute === '/firm' && activeParams?.focus !== 'contact';
    }
    if (params?.focus) {
      return activeRoute === route && activeParams?.focus === params.focus;
    }
    return activeRoute === route;
  };

  return (
    <>
      {/* Full-screen blurred backdrop beneath the floating mobile sheet */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => {
            setMobileOpen(false);
            setMobileRegionOpen(false);
          }}
          className="fixed inset-0 z-30 bg-[#061329]/20 backdrop-blur-[7px] lg:hidden animate-fade-in"
        />
      )}

      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          mobileOpen
            ? 'ru-mobile-menu-glass lg:ru-header-glass rounded-b-[20px] lg:rounded-b-none border-b border-white/[0.12] shadow-[0_24px_56px_-18px_rgba(4,14,34,0.62)]'
            : megaOpen
              ? 'ru-header-glass border-b border-white/[0.1] rounded-b-[14px] shadow-[0_24px_48px_-20px_rgba(4,14,34,0.48)]'
              : overHero
                ? 'bg-transparent border-b border-transparent'
                : 'ru-header-glass border-b border-white/[0.08] shadow-[0_8px_28px_-18px_rgba(4,14,34,0.4)]'
        }`}
      >
        <div
          className={`mx-auto flex h-14 sm:h-[58px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-9 ${
            mobileOpen
              ? 'bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent border-b border-white/[0.08] lg:bg-none lg:border-b-0'
              : ''
          }`}
        >
        {/* Zone 1: Slim Brand Logo */}
        <a
          href={routeToHash('/', undefined, region)}
          onClick={(e) => handleLinkClick(e, '/')}
          onMouseEnter={() => {
            cancelClose();
            setOpenDropdown(null);
          }}
          aria-label="RU Procurement & Contract Solutions — Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] focus-visible:ring-offset-2 rounded"
        >
          <BrandLogo
            tone={darkHeader ? 'light' : 'dark'}
            className="w-[132px] sm:w-[146px]"
          />
        </a>

        {/* Zone 2: Sharp, Small, Sentence-Case Executive Menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {navLinks.map((link) => {
            const hasDropdown = Boolean(link.items && link.items.length > 0);
            const isActive = isNavItemActive(
              link.label,
              link.route,
              link.params
            );
            const isOpen = openDropdown === link.label;

            return (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenDropdown(hasDropdown ? link.label : null);
                }}
              >
                <a
                  href={routeToHash(link.route, link.params, region)}
                  onClick={(e) => handleLinkClick(e, link.route, link.params)}
                  onFocus={() => {
                    if (hasDropdown) {
                      cancelClose();
                      setOpenDropdown(link.label);
                    }
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  aria-expanded={hasDropdown ? isOpen : undefined}
                  className={`group relative inline-flex items-center gap-1.5 py-2 text-[12px] font-normal tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded ${
                    darkHeader
                      ? isActive || isOpen
                        ? 'text-white font-medium'
                        : 'text-white/82 hover:text-white'
                      : isActive || isOpen
                        ? 'text-[#0A224E] font-medium'
                        : 'text-[#525866] hover:text-[#0A224E]'
                  }`}
                >
                  <span>{link.label}</span>
                  {hasDropdown && (
                    <span
                      aria-hidden="true"
                      className={`inline-block text-[8px] leading-none transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      } ${darkHeader ? 'text-white/80' : 'text-[#0A224E]/60'}`}
                    >
                      ▾
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0.5 h-[1.5px] origin-left transition-transform duration-200 ease-out ${
                      isActive || isOpen
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    } ${darkHeader ? 'bg-[#7EA8CC]' : 'bg-[#2E5E8A]'}`}
                  />
                </a>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Minimal Region / Action Utility */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => {
              cancelClose();
              setOpenDropdown('__region__');
            }}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(regionOpen ? null : '__region__')
              }
              aria-expanded={regionOpen}
              className={`inline-flex items-center gap-2 py-2 text-[12px] font-normal tracking-[0.01em] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded ${
                darkHeader
                  ? 'text-white/90 hover:text-white'
                  : 'text-[#0A224E] hover:text-[#2E5E8A]'
              }`}
            >
              <span>{isUK ? 'United Kingdom' : 'Australia'}</span>
              <span
                aria-hidden="true"
                className={`text-[8px] leading-none transition-transform duration-300 ${
                  regionOpen ? 'rotate-180' : ''
                } ${darkHeader ? 'text-white/80' : 'text-[#0A224E]/60'}`}
              >
                ▾
              </span>
            </button>

            <div
              data-open={regionOpen ? 'true' : 'false'}
              aria-hidden={!regionOpen}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className="ru-utility-panel absolute right-0 top-full pt-2 w-[240px] z-50"
            >
              <div className="rounded-lg border border-white/[0.12] ru-mega-glass shadow-[0_20px_44px_-16px_rgba(4,14,34,0.45)] overflow-hidden py-1">
                <div className="border-b border-white/[0.1] px-4 py-2">
                  <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#7EA8CC]">
                    Region Portfolio
                  </p>
                  <div className="mt-1.5 space-y-1">
                    <button
                      type="button"
                      tabIndex={regionOpen ? 0 : -1}
                      onClick={() => {
                        setOpenDropdown(null);
                        setRegion('au');
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        !isUK
                          ? 'bg-white/[0.12] text-white'
                          : 'text-white/75 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      <span>
                        <span className="block text-[12px] font-semibold leading-tight">
                          Australia
                        </span>
                        <span className="block text-[10.5px] text-white/65 leading-tight mt-0.5">
                          NSW &amp; National Advisory
                        </span>
                      </span>
                      {!isUK && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#7EA8CC]" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      tabIndex={regionOpen ? 0 : -1}
                      onClick={() => {
                        setOpenDropdown(null);
                        setRegion('uk');
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        isUK
                          ? 'bg-white/[0.12] text-white'
                          : 'text-white/75 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      <span>
                        <span className="block text-[12px] font-semibold leading-tight">
                          United Kingdom
                        </span>
                        <span className="block text-[10.5px] text-white/65 leading-tight mt-0.5">
                          UK Tenders &amp; Frameworks
                        </span>
                      </span>
                      {isUK && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#7EA8CC]" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  tabIndex={regionOpen ? 0 : -1}
                  onClick={() => {
                    setOpenDropdown(null);
                    onOpenBrief();
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-[12px] font-semibold text-white hover:bg-white/[0.08] hover:text-[#7EA8CC] transition-colors cursor-pointer"
                >
                  <span>{BOOK_CALL_SHORT_LABEL}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={regionOpen ? 0 : -1}
                  onClick={() => setOpenDropdown(null)}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-[12px] font-normal text-white/90 hover:bg-white/[0.08] hover:text-[#7EE2A8] transition-colors"
                >
                  <span>WhatsApp us</span>
                  <MessageCircle className="h-3.5 w-3.5 text-[#7EE2A8]" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_PHONE_TEL}
                  tabIndex={regionOpen ? 0 : -1}
                  onClick={() => setOpenDropdown(null)}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-[12px] font-normal text-white/85 hover:bg-white/[0.08] hover:text-white transition-colors tabular-nums"
                >
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                  <Phone className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  tabIndex={regionOpen ? 0 : -1}
                  onClick={() => {
                    setOpenDropdown(null);
                    onOpenCapabilities();
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-[12px] font-normal text-white/85 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Capability Statement</span>
                  <FileText className="h-3.5 w-3.5 text-[#7EA8CC]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => {
                if (prev) setMobileRegionOpen(false);
                return !prev;
              });
            }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex lg:hidden items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC] ${
              mobileOpen
                ? 'h-10 w-10 -mr-2 rounded-full border border-transparent bg-transparent text-white/95 hover:bg-white/10 hover:text-white'
                : darkHeader
                  ? 'h-9 w-9 rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm'
                  : 'h-9 w-9 rounded-full border hairline-border bg-white text-[#0A224E] hover:border-[#2E5E8A]/60'
            }`}
          >
            {mobileOpen ? (
              <X className="h-[21px] w-[21px]" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Width Slim Horizontal Glass Mega-Bar — Ecologiq-matched 0fr -> 1fr Curtain */}
      <div
        data-open={megaOpen && activeMegaGroup ? 'true' : 'false'}
        data-testid="mega-menu-bar"
        aria-hidden={!(megaOpen && activeMegaGroup)}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        className="ru-mega-panel hidden lg:grid w-full"
      >
        <div className="ru-mega-panel-inner">
          <div className="border-t border-white/[0.09]">
            <ul
              role="menu"
              aria-label={activeMegaGroup ? `${activeMegaGroup.label} submenu` : undefined}
              className={`ru-mega-list mx-auto flex max-w-[1440px] items-center px-6 sm:px-10 pt-[20px] pb-[18px] ${
                (activeMegaGroup?.items?.length ?? 0) >= 4
                  ? 'justify-between gap-8'
                  : 'justify-evenly gap-10'
              }`}
            >
              {activeMegaGroup?.items?.map((item) => (
                <li key={item.label} role="none" className="shrink-0">
                  <a
                    role="menuitem"
                    tabIndex={megaOpen ? 0 : -1}
                    href={routeToHash(item.route, item.params, region)}
                    onClick={(e) => handleLinkClick(e, item.route, item.params)}
                    title={item.description}
                    className="group inline-flex items-center gap-2 py-0.5 text-[12.5px] font-normal tracking-[0.005em] text-white/88 hover:text-[#7EA8CC] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC] rounded"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className="h-3 w-3 shrink-0 text-white/55 transition-all duration-200 group-hover:translate-y-0.5 group-hover:text-[#7EA8CC]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel — frosted top-half sheet matching reference layout */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100svh-3.5rem)] overflow-y-auto px-5 sm:px-9 pt-3.5 pb-7 animate-fade-in">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col"
          >
            {navLinks.map((link, index) => {
              const hasDropdown = Boolean(link.items && link.items.length > 0);
              const isExpanded = mobileExpanded === link.label;
              const isActive = isNavItemActive(
                link.label,
                link.route,
                link.params
              );

              if (index === 0) {
                return (
                  <div
                    key={link.label}
                    className="relative flex items-center gap-6 mb-2"
                  >
                    <a
                      href={routeToHash(link.route, link.params, region)}
                      onClick={(e) => handleLinkClick(e, link.route, link.params)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex-1 py-2.5 text-[15.5px] font-normal tracking-[0.005em] transition-colors border-b ${
                        isActive
                          ? 'text-white border-[#7EA8CC]/75'
                          : 'text-white/90 hover:text-white border-white/15'
                      }`}
                    >
                      {link.label}
                    </a>

                    <div className="relative shrink-0">
                      <button
                        type="button"
                        aria-expanded={mobileRegionOpen}
                        onClick={() => setMobileRegionOpen((prev) => !prev)}
                        className="inline-flex items-center gap-2.5 py-2.5 text-[13.5px] font-normal tracking-[0.01em] text-white/92 hover:text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA8CC] rounded"
                      >
                        <span>{isUK ? 'United Kingdom' : 'Australia'}</span>
                        <span
                          aria-hidden="true"
                          className={`inline-block text-[8px] leading-none text-white/85 transition-transform duration-200 ${
                            mobileRegionOpen ? 'rotate-180' : ''
                          }`}
                        >
                          ▾
                        </span>
                      </button>

                      {mobileRegionOpen && (
                        <div className="absolute right-0 top-full mt-1.5 w-[216px] rounded-xl border border-white/[0.16] bg-[#071A3C]/95 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(2,10,24,0.75)] p-1.5 z-50 animate-fade-in">
                          <button
                            type="button"
                            onClick={() => {
                              setMobileRegionOpen(false);
                              setMobileOpen(false);
                              setRegion('au');
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                              !isUK
                                ? 'bg-white/[0.12] text-white'
                                : 'text-white/75 hover:bg-white/[0.08] hover:text-white'
                            }`}
                          >
                            <span>
                              <span className="block text-[12.5px] font-medium leading-tight">
                                Australia
                              </span>
                              <span className="block text-[10.5px] text-white/60 leading-tight mt-0.5">
                                NSW &amp; National Advisory
                              </span>
                            </span>
                            {!isUK && (
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#7EA8CC]" aria-hidden="true" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setMobileRegionOpen(false);
                              setMobileOpen(false);
                              setRegion('uk');
                            }}
                            className={`mt-0.5 flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                              isUK
                                ? 'bg-white/[0.12] text-white'
                                : 'text-white/75 hover:bg-white/[0.08] hover:text-white'
                            }`}
                          >
                            <span>
                              <span className="block text-[12.5px] font-medium leading-tight">
                                United Kingdom
                              </span>
                              <span className="block text-[10.5px] text-white/60 leading-tight mt-0.5">
                                UK Tenders &amp; Frameworks
                              </span>
                            </span>
                            {isUK && (
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#7EA8CC]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              if (!hasDropdown) {
                return (
                  <a
                    key={link.label}
                    href={routeToHash(link.route, link.params, region)}
                    onClick={(e) => handleLinkClick(e, link.route, link.params)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[46px] items-center text-[15.5px] font-normal tracking-[0.005em] transition-colors ${
                      isActive ? 'text-white' : 'text-white/92 hover:text-white'
                    }`}
                  >
                    <span
                      className={
                        isActive ? 'border-b border-[#7EA8CC]/80 pb-1' : ''
                      }
                    >
                      {link.label}
                    </span>
                  </a>
                );
              }

              return (
                <div key={link.label}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => {
                      setMobileRegionOpen(false);
                      setMobileExpanded(isExpanded ? null : link.label);
                    }}
                    className={`flex min-h-[46px] w-full items-center justify-between text-[15.5px] font-normal tracking-[0.005em] transition-colors cursor-pointer ${
                      isActive || isExpanded
                        ? 'text-white'
                        : 'text-white/92 hover:text-white'
                    }`}
                  >
                    <span
                      className={
                        isActive ? 'border-b border-[#7EA8CC]/80 pb-1' : ''
                      }
                    >
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-block text-[8px] leading-none text-white/85 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      ▾
                    </span>
                  </button>

                  {isExpanded && link.items && (
                    <ul className="pl-4 pt-0.5 pb-2.5 space-y-0.5 animate-fade-in">
                      {link.items.map((item) => (
                        <li key={item.label}>
                          <a
                            href={routeToHash(item.route, item.params, region)}
                            onClick={(e) =>
                              handleLinkClick(e, item.route, item.params)
                            }
                            className="block py-1.5 text-[13.5px] font-normal text-white/75 hover:text-white transition-colors"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-white/15 flex flex-col gap-2.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-5 text-[13px] font-semibold text-white hover:bg-[#1A8849] transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp &middot; {CONTACT_PHONE_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBrief();
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-[13px] font-semibold text-[#0A224E] hover:bg-[#F2F4F8] transition-colors cursor-pointer"
            >
              <span>{BOOK_CALL_SHORT_LABEL}</span>
              <ArrowUpRight className="h-4 w-4 text-[#2E5E8A]" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
