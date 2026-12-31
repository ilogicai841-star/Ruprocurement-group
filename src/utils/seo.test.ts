import test from 'node:test';
import assert from 'node:assert/strict';
import { getPageSeoMeta, SITE_ORIGIN } from './seo';
import type { NavRoute } from '../data/content';

const ROUTES: readonly NavRoute[] = [
  '/',
  '/advisory',
  '/brands',
  '/results',
  '/firm',
  '/privacy',
  '/terms',
];

test('every AU and UK route produces length-compliant SEO titles and descriptions', () => {
  for (const region of ['au', 'uk'] as const) {
    for (const route of ROUTES) {
      const meta = getPageSeoMeta(route, region);
      assert.ok(
        meta.title.length >= 30 && meta.title.length <= 65,
        `Title length out of range (${meta.title.length}) for ${region} ${route}: "${meta.title}"`
      );
      assert.ok(
        meta.description.length >= 115 && meta.description.length <= 165,
        `Description length out of range (${meta.description.length}) for ${region} ${route}: "${meta.description}"`
      );
      assert.equal(meta.canonicalUrl, `${SITE_ORIGIN}/`);
      assert.equal(meta.htmlLang, region === 'uk' ? 'en-GB' : 'en-AU');
      assert.equal(meta.ogLocale, region === 'uk' ? 'en_GB' : 'en_AU');
    }
  }
});

test('UK and AU home SEO metadata target distinct market terms and currencies', () => {
  const ukHome = getPageSeoMeta('/', 'uk');
  const auHome = getPageSeoMeta('/', 'au');

  assert.match(ukHome.title, /£149/);
  assert.match(ukHome.description, /grounds maintenance/i);
  assert.equal(ukHome.title.includes('A$'), false);

  assert.match(auHome.title, /A\$299/);
  assert.match(auHome.description, /buy\.nsw/i);
  assert.equal(auHome.title.includes('£'), false);
});
