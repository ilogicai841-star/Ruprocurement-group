import type { NavRoute } from '../data/content';
import { routeToHash } from '../utils/advisory';

export interface BreadcrumbItem {
  label: string;
  route?: NavRoute;
  params?: Record<string, string>;
}

interface SubpageHeaderProps {
  title: string;
  breadcrumbs: readonly BreadcrumbItem[];
  onNavigate?: (route: NavRoute, params?: Record<string, string>) => void;
  bannerImage?: string;
  bannerAlt?: string;
  bannerPosition?: string;
  bannerGrayscale?: boolean;
}

export function SubpageHeader({
  title,
  breadcrumbs,
  onNavigate,
  bannerImage,
  bannerAlt,
  bannerPosition = 'object-center',
  bannerGrayscale = false,
}: SubpageHeaderProps) {
  return (
    <section className="bg-white pt-[98px] sm:pt-[112px] pb-8 sm:pb-12">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="text-center">
          <h1
            className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#111317]"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] font-medium"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#94A0B2]">
                      /
                    </span>
                  )}
                  {!isLast && crumb.route ? (
                    <a
                      href={routeToHash(crumb.route, crumb.params)}
                      onClick={(e) => {
                        if (onNavigate && crumb.route) {
                          e.preventDefault();
                          onNavigate(crumb.route, crumb.params);
                        }
                      }}
                      className="text-[#111317] hover:text-[#0A224E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E8A] rounded"
                    >
                      {crumb.label}
                    </a>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className={isLast ? 'text-[#2E5E8A]' : 'text-[#525866]'}
                    >
                      {crumb.label}
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
        </div>

        {bannerImage && (
          <div className="mt-8 sm:mt-10 overflow-hidden rounded-[18px] bg-[#0A224E]">
            <img
              src={bannerImage}
              alt={bannerAlt ?? title}
              className={`block h-[220px] sm:h-[310px] lg:h-[380px] w-full object-cover ${bannerPosition} ${
                bannerGrayscale ? 'grayscale contrast-[1.04]' : ''
              }`}
            />
          </div>
        )}
      </div>
    </section>
  );
}

interface SectionRuleProps {
  title: string;
  align?: 'center' | 'left';
  className?: string;
}

export function SectionRule({
  title,
  align = 'center',
  className = '',
}: SectionRuleProps) {
  if (align === 'left') {
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        <span
          aria-hidden="true"
          className="block h-[2px] w-10 sm:w-12 shrink-0 bg-[#111317]"
        />
        <h2 className="font-display text-[17px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#111317]">
          {title}
        </h2>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-4 sm:gap-5 ${className}`}>
      <span
        aria-hidden="true"
        className="block h-[2px] w-9 sm:w-12 shrink-0 bg-[#111317]"
      />
      <h2 className="font-display text-[18px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#111317] text-center">
        {title}
      </h2>
      <span
        aria-hidden="true"
        className="block h-[2px] w-9 sm:w-12 shrink-0 bg-[#111317]"
      />
    </div>
  );
}
