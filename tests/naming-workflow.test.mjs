import test from 'node:test';
import assert from 'node:assert/strict';
import { compare } from '../scripts/naming/compare.mjs';
test('coverage improvement counts distinct names and fixed groups after withdrawals', () => {
  const row = (id, names) => ({ id, query: { length: id[0] }, names });
  const old = { combinations: [row('1-a', ['安', '宜']), row('2-a', []), row('1-b', ['和'])] };
  const next = { combinations: [row('1-a', ['平', '竹']), row('2-a', ['清宁', '清安', '清宁']), row('1-b', [])] };
  const r = compare(old, next);
  assert.equal(r.rows[0].net, 0);
  assert.equal(r.rows[1].net, 2);
  assert.equal(r.rows[2].newlyEmpty, true);
  assert.equal(r.summary['2'].targetImproved, 1);
  assert.equal(r.passed, false);
});
import { discoverAt, mergeDiscovery } from '../scripts/naming/discover.mjs';
test('discovery keeps original Unicode positions and never joins punctuation, gaps, titles, or missing letters', () => {
  const item = { title: '清安', paragraphs: ['𠮷清，安清□安清安。'] };
  const rows = discoverAt('清安', 'example.json', 0, 0, item, 'test');
  assert.equal(rows.length, 1);
  assert.deepEqual(rows[0].simplePositions, [7, 8]);
  assert.deepEqual(rows[0].originalPositions, [7, 8]);
  assert.equal(discoverAt('安清', 'example.json', 0, 0, { paragraphs: ['清安。'] }, 'test').length, 0);
  assert.equal(mergeDiscovery(rows, rows).length, 1);
  assert.equal(mergeDiscovery([], rows, [{ sourceId: rows[0].sourceId, decision: 'reject' }]).length, 0);
  assert.equal(mergeDiscovery(rows, rows, [{ sourceId: rows[0].sourceId, decision: 'reject' }]).length, 0);
});
import fs from 'node:fs';
import { validateEditorial } from '../scripts/naming/validate-review.mjs';
const root = new URL('../', import.meta.url).pathname;
const editorial = JSON.parse(fs.readFileSync(new URL('../site/src/data/naming/candidates.json', import.meta.url)));
test('published edits match source evidence and review, including isolated human-pending decisions', () => {
  const report = validateEditorial(root, editorial);
  assert.equal(report.find(r => r.name === '清羽').published, false);
  assert.equal(report.find(r => r.name === '景行').decision, 'human-pending');
  const changed = structuredClone(editorial);
  changed.candidates.find(n => n.name === '清安').note = '未经复核的修改';
  assert.throws(() => validateEditorial(root, changed), /逐条审核不一致/);
  const unreviewed = structuredClone(editorial);
  unreviewed.candidates[0].singles.push({ name: '龘', review: {} });
  assert.throws(() => validateEditorial(root, unreviewed), /逐条审核不一致/);
});
import { rollbackBatch } from '../scripts/naming/rollback.mjs';
test('a content batch can be withdrawn without changing earlier IDs, source data, or input catalog', () => {
  const { records } = JSON.parse(fs.readFileSync(new URL('../docs/verification/naming-v2-2/reviews.json', import.meta.url)));
  const before = JSON.stringify(editorial);
  const result = rollbackBatch(editorial, records, 'target-01');
  assert.ok(!result.candidates.some(n => n.name === '日新' || n.name === '向荣'));
  assert.ok(result.candidates.find(n => n.name === '清安'));
  assert.ok(!result.candidates.find(n => n.name === '初阳').singles.some(s => s.sourceId));
  assert.equal(JSON.stringify(editorial), before);
  validateEditorial(root, result);
});
import { buildNamingDictionary } from '../scripts/naming/dictionary.mjs';
test('an independently reviewed single reading is preserved when its parent reading changes', () => {
  const parent = structuredClone(editorial.candidates.find(n => n.name === '清和'));
  parent.reading = { syllables: ['qīng', 'hè'], note: '仅测试父级变化' };
  buildNamingDictionary(root, [parent], ['清', '和']);
  assert.deepEqual(parent.singles.find(s => s.name === '和').pronunciation.syllables, ['hé']);
});
test('changes to old entries require a review even when their old identity and batch field are kept', () => {
  const changed = structuredClone(editorial);
  changed.candidates.find(n => n.name === '清泉').note = '未审解释';
  assert.throws(() => validateEditorial(root, changed), /逐条审核不一致/);
  const child = structuredClone(editorial);
  child.candidates.find(n => n.name === '清泉').singles[0].note = '未审单字';
  assert.throws(() => validateEditorial(root, child), /逐条审核不一致/);
});
test('withdrawing the old-content batch restores its human-pending entries as well', () => {
  const { records } = JSON.parse(fs.readFileSync(new URL('../docs/verification/naming-v2-2/reviews.json', import.meta.url)));
  const result = rollbackBatch(editorial, records, 'existing-review');
  for (const row of records.filter(r => r.before)) assert.deepEqual(result.candidates.find(n => n.id === row.before.id), row.before);
  validateEditorial(root, result);
});
import os from 'node:os';
import path from 'node:path';
test('recorded human decisions are accepted with source checks, and incomplete evidence is rejected', () => {
  // Synthetic fixture verifies the contract. It is never written into published reviews.
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'naming-human-fixture-'));
  try {
    const dir = path.join(temp, 'docs/verification/naming-v2-2'); fs.mkdirSync(dir, { recursive: true });
    const fixture = JSON.parse(fs.readFileSync(path.join(root, 'docs/verification/naming-v2-2/reviews.json')));
    const row = fixture.records.find(r => r.name === '安');
    row.kind = 'human-editorial'; row.reviewer = 'Synthetic test reviewer';
    row.humanReview = { reviewer: row.reviewer, date: row.date, evidence: 'Synthetic test evidence, not a real review' };
    row.profile.review.kind = row.kind; row.profile.review.reviewer = row.reviewer;
    for (const record of fixture.records) {
      const src = path.join(temp, record.source.path); fs.mkdirSync(path.dirname(src), { recursive: true });
      if (!fs.existsSync(src)) fs.copyFileSync(path.join(root, record.source.path), src);
    }
    fs.copyFileSync(path.join(root, 'docs/verification/naming-v2-2/baseline.json'), path.join(dir, 'baseline.json'));
    const changed = structuredClone(editorial); Object.assign(changed.candidates.find(n => n.name === '安然').singles.find(s => s.name === '安'), row.profile);
    const reviewPath = path.join(dir, 'reviews.json'); fs.writeFileSync(reviewPath, JSON.stringify(fixture));
    assert.equal(validateEditorial(temp, changed).find(r => r.name === '安').published, true);
    row.humanReview.evidence = ''; fs.writeFileSync(reviewPath, JSON.stringify(fixture));
    assert.throws(() => validateEditorial(temp, changed), /人工主体、日期或证据/);
  } finally { fs.rmSync(temp, { recursive: true, force: true }); }
});
