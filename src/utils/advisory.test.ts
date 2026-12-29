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
import { UK_BRAND_PARTNERS, UK_CLIENT_SAMPLES } from '../data/ukContent';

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
