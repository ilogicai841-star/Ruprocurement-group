import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createBriefReference,
  filterBySector,
  findActiveChapterIndex,
  formatSeconds,
  hasValidationErrors,
  parseLocationState,
  parseRegion,
  parseRoute,
  routeToHash,
  validateBriefForm,
  wrapIndex,
} from './advisory';
import {
  UK_BRAND_PARTNERS,
  UK_CLIENT_SAMPLES,
  UK_HERO_COPY,
  UK_RESULTS_COPY,
} from '../data/ukContent';
import {
  AU_PACKAGES,
  UK_PACKAGES,
  WHATSAPP_URL,
  buildWhatsAppUrl,
} from '../data/packages';

test('validateBriefForm rejects missing and invalid inputs', () => {
  const errors = validateBriefForm({
    name: '',
    organization: 'A',
    email: 'not-an-email',
    service: 'Tender Advisory',
    timeline: 'Short-Term (2–4 weeks)',
    projectBrief: 'Too short',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.organization);
  assert.ok(errors.email);
  assert.ok(errors.projectBrief);
});

test('validateBriefForm accepts a complete valid executive brief', () => {
  const errors = validateBriefForm({
    name: 'Elena Vance',
    organization: 'Vantage Civil Partners',
    email: 'elena.vance@vantagecivil.com',
    service: 'Contract Solutions',
    timeline: 'Immediate (Under 2 weeks)',
    projectBrief:
      'Redline and risk audit for a $6.2M FIDIC Yellow Book subcontract ahead of board sign-off.',
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('createBriefReference produces deterministic formatted codes with seed', () => {
  const ref = createBriefReference(42);
  assert.match(ref, /^RU-\d{4}-0042$/);
});

test('wrapIndex cycles forward and backward cleanly', () => {
  assert.equal(wrapIndex(0, -1, 3), 2);
  assert.equal(wrapIndex(2, 1, 3), 0);
  assert.equal(wrapIndex(1, 1, 3), 2);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

test('formatSeconds and findActiveChapterIndex track playback accurately', () => {
  assert.equal(formatSeconds(0), '00:00');
  assert.equal(formatSeconds(65), '01:05');
  assert.equal(formatSeconds(-4), '00:00');

  const starts = [0, 46, 92];
  assert.equal(findActiveChapterIndex(10, starts), 0);
  assert.equal(findActiveChapterIndex(46, starts), 1);
  assert.equal(findActiveChapterIndex(120, starts), 2);
});

test('parseRoute, parseLocationState, and routeToHash normalize multi-page routes safely', () => {
  assert.equal(parseRoute(''), '/');
  assert.equal(parseRoute('#/'), '/');
  assert.equal(parseRoute('#/brands/'), '/brands');
  assert.equal(parseRoute('#/advisory?practice=contract-drafting-audit'), '/advisory');
  assert.equal(parseRoute('#/results'), '/results');
  assert.equal(parseRoute('#/firm'), '/firm');
  assert.equal(parseRoute('#/unknown'), '/');
  assert.equal(routeToHash('/'), '#/');
  assert.equal(routeToHash('/brands'), '#/brands');
  assert.equal(
    routeToHash('/brands', { sector: 'remedial' }),
    '#/brands?sector=remedial'
  );
  const state = parseLocationState('#/advisory?practice=strategic-sourcing');
  assert.equal(state.route, '/advisory');
  assert.equal(state.params.practice, 'strategic-sourcing');
});

test('parseRegion and UK hashes route cleanly without leaking into AU', () => {
  assert.equal(parseRegion('#/'), 'au');
  assert.equal(parseRegion('#/brands'), 'au');
  assert.equal(parseRegion('#/uk'), 'uk');
  assert.equal(parseRegion('#/uk/brands?sector=fm'), 'uk');
  assert.equal(parseRoute('#/uk'), '/');
  assert.equal(parseRoute('#/uk/brands?sector=fm'), '/brands');
  const ukState = parseLocationState('#/uk/brands?sector=fm');
  assert.equal(ukState.region, 'uk');
  assert.equal(ukState.route, '/brands');
  assert.equal(ukState.params.sector, 'fm');
  assert.equal(routeToHash('/', undefined, 'uk'), '#/uk');
  assert.equal(
    routeToHash('/results', { focus: 'samples' }, 'uk'),
    '#/uk/results?focus=samples'
  );
});

test('filterBySector returns all items or narrows to matching sector', () => {
  const sample = [
    { id: '1', sectorKey: 'construction' },
    { id: '2', sectorKey: 'remedial' },
    { id: '3', sectorKey: 'construction' },
  ];
  assert.equal(filterBySector(sample, 'all').length, 3);
  assert.equal(filterBySector(sample, 'construction').length, 2);
  assert.equal(filterBySector(sample, 'remedial')[0].id, '2');
  assert.equal(filterBySector(sample, 'trades').length, 0);

  assert.equal(UK_BRAND_PARTNERS.length, 9);
  assert.equal(filterBySector(UK_BRAND_PARTNERS, 'construction').length, 3);
  assert.equal(filterBySector(UK_BRAND_PARTNERS, 'property').length, 3);
  assert.equal(filterBySector(UK_BRAND_PARTNERS, 'fm').length, 3);
});

test('UK_CLIENT_SAMPLES contains 18 unique deliverables mapped to UK brands', () => {
  assert.equal(UK_CLIENT_SAMPLES.length, 18);
  const ids = new Set(UK_CLIENT_SAMPLES.map((d) => d.id));
  const pdfUrls = new Set(UK_CLIENT_SAMPLES.map((d) => d.pdfUrl));
  const brandIds = new Set<string>(UK_BRAND_PARTNERS.map((b) => b.id));
  assert.equal(ids.size, 18);
  assert.equal(pdfUrls.size, 18);
  for (const doc of UK_CLIENT_SAMPLES) {
    assert.ok(brandIds.has(doc.clientId), `Unknown UK brand id: ${doc.clientId}`);
    assert.ok(doc.pages > 0, `Invalid page count for ${doc.id}`);
    assert.ok(doc.pdfUrl.startsWith('/assets/aistudio/'), `Bad pdfUrl: ${doc.pdfUrl}`);
    assert.ok(doc.thumbnail.startsWith('/assets/samples/uk-'), `Bad thumbnail: ${doc.thumbnail}`);
  }
});

test('legal routes /privacy and /terms parse cleanly for both AU and UK', () => {
  assert.equal(parseRoute('#/privacy'), '/privacy');
  assert.equal(parseRoute('#/terms'), '/terms');
  assert.equal(parseRoute('#/uk/privacy'), '/privacy');
  assert.equal(parseRoute('#/uk/terms'), '/terms');
  assert.equal(parseRegion('#/uk/privacy'), 'uk');
  assert.equal(routeToHash('/privacy', undefined, 'au'), '#/privacy');
  assert.equal(routeToHash('/terms', undefined, 'uk'), '#/uk/terms');
});

test('AU and UK paid packages are strictly separated by currency and match exact prices', () => {
  assert.equal(UK_PACKAGES.length, 3);
  assert.deepEqual(
    UK_PACKAGES.map((p) => p.price),
    ['£149', '£495', '£1,495']
  );
  for (const pkg of UK_PACKAGES) {
    assert.equal(pkg.price.includes('A$'), false);
    assert.equal(pkg.whatsAppMessage.includes('A$'), false);
  }

  assert.equal(AU_PACKAGES.length, 3);
  assert.deepEqual(
    AU_PACKAGES.map((p) => p.price),
    ['A$299', 'A$995', 'A$2,995']
  );
  for (const pkg of AU_PACKAGES) {
    assert.equal(pkg.price.includes('£'), false);
    assert.equal(pkg.whatsAppMessage.includes('£'), false);
  }
});

test('WhatsApp links use the verified UK number and UK copy includes grounds maintenance', () => {
  assert.ok(WHATSAPP_URL.startsWith('https://wa.me/447366984374?text='));
  assert.ok(
    buildWhatsAppUrl('Hello £149 check').startsWith(
      'https://wa.me/447366984374?text=Hello'
    )
  );
  assert.match(UK_HERO_COPY.subline, /grounds maintenance/i);
  assert.match(UK_RESULTS_COPY.secondMetricBody, /grounds maintenance/i);
  assert.equal(UK_RESULTS_COPY.subBody.includes('eight active partner'), false);
  assert.match(UK_RESULTS_COPY.subBody, /nine active UK partner brands/i);
});
