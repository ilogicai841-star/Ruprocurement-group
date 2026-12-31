import type { ServiceOption } from '../data/content';

export interface BriefFormValues {
  name: string;
  organization: string;
  email: string;
  service: ServiceOption;
  timeline: string;
  projectBrief: string;
}

export type BriefFormErrors = Partial<Record<keyof BriefFormValues, string>>;

export interface SubmittedBriefRecord extends BriefFormValues {
  referenceId: string;
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBriefForm(values: BriefFormValues): BriefFormErrors {
  const errors: BriefFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!values.organization.trim() || values.organization.trim().length < 2) {
    errors.organization = 'Please enter your organisation name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your work email.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!values.service) {
    errors.service = 'Please select an advisory service.';
  }

  if (!values.projectBrief.trim() || values.projectBrief.trim().length < 15) {
    errors.projectBrief =
      'Please summarize your scope, tender deadline, or contract goals (at least 15 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: BriefFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function createBriefReference(seed?: number): string {
  const now = new Date();
  const year = now.getUTCFullYear().toString().slice(-2);
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const numericCode =
    typeof seed === 'number'
      ? Math.abs(Math.floor(seed)) % 10000
      : Math.floor(1000 + Math.random() * 9000);
  return `RU-${year}${month}-${String(numericCode).padStart(4, '0')}`;
}

export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return ((current + delta) % length + length) % length;
}

export function formatSeconds(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function findActiveChapterIndex(
  elapsedSec: number,
  starts: number[]
): number {
  if (starts.length === 0) return 0;
  let active = 0;
  for (let i = 0; i < starts.length; i += 1) {
    if (elapsedSec >= starts[i]) {
      active = i;
    }
  }
  return active;
}

export type SiteRegion = 'au' | 'uk';

export type AppRoute =
  | '/'
  | '/advisory'
  | '/brands'
  | '/results'
  | '/firm'
  | '/privacy'
  | '/terms';

const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/advisory',
  '/brands',
  '/results',
  '/firm',
  '/privacy',
  '/terms',
];

export interface ParsedRouteState {
  region: SiteRegion;
  route: AppRoute;
  params: Record<string, string>;
}

export function parseRegion(hash: string): SiteRegion {
  const path = hash.replace(/^#/, '').split('?')[0].replace(/\/+$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/uk' || normalized.startsWith('/uk/')) {
    return 'uk';
  }
  return 'au';
}

export function parseRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').split('?')[0].replace(/\/+$/, '');
  const withSlash =
    cleaned === '' ? '/' : cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const withoutRegion =
    withSlash === '/uk'
      ? '/'
      : withSlash.startsWith('/uk/')
        ? withSlash.slice(3)
        : withSlash;
  if ((VALID_ROUTES as readonly string[]).includes(withoutRegion)) {
    return withoutRegion as AppRoute;
  }
  return '/';
}

export function parseLocationState(hash: string): ParsedRouteState {
  const raw = hash.replace(/^#/, '');
  const [, queryString = ''] = raw.split('?');
  const params: Record<string, string> = {};
  if (queryString) {
    const sp = new URLSearchParams(queryString);
    sp.forEach((value, key) => {
      params[key] = value;
    });
  }
  return {
    region: parseRegion(hash),
    route: parseRoute(hash),
    params,
  };
}

export function routeToHash(
  route: AppRoute,
  params?: Record<string, string>,
  region: SiteRegion = 'au'
): string {
  const prefix = region === 'uk' ? '/uk' : '';
  const basePath =
    route === '/' ? (prefix ? prefix : '/') : `${prefix}${route}`;
  const base = `#${basePath}`;
  if (!params || Object.keys(params).length === 0) return base;
  const sp = new URLSearchParams(params);
  return `${base}?${sp.toString()}`;
}

export function filterBySector<T extends { sectorKey: string }>(
  items: readonly T[],
  sectorKey: string
): T[] {
  if (sectorKey === 'all') return [...items];
  return items.filter((item) => item.sectorKey === sectorKey);
}

