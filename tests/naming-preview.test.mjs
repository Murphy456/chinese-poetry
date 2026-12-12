import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { previewNamingChanges } from '../site/src/tools/naming/query.js';
const baseline = JSON.parse(fs.readFileSync(new URL('../docs/verification/naming-v2-2/baseline.json', import.meta.url)));
const { catalog, dictionary } = baseline;
const query = { length: '1', gender: 'masculine', style: 'elegant', meaning: 'peace' };
test('empty recommendations preview one preference using fixed V2.1 data without mutation', () => {
  const before = JSON.stringify({ catalog, dictionary, query });
  const r = previewNamingChanges(catalog, query, dictionary);
  assert.deepEqual(r.map(s => [s.key, s.total, s.increase]), [['gender', 7, 7]]);
  assert.equal(r[0].query.style, 'elegant');
  assert.equal(JSON.stringify({ catalog, dictionary, query }), before);
});
test('positive preference advice precedes collection advice and keeps specified letters', () => {
  const r = previewNamingChanges(catalog, { length: '2', gender: 'feminine', style: 'elegant', meaning: 'peace', collection: 'tang', include: '清' }, dictionary);
  assert.deepEqual(r.map(s => [s.key, s.total]), [['gender', 1]]);
  assert.equal(r[0].query.collection, 'tang');
  assert.equal(r[0].query.include, '清');
});
test('whole five-element constraint can be suspended while required letter stays in force', () => {
  const r = previewNamingChanges(catalog, { length: '1', include: '清', elements: ['earth'] }, dictionary);
  assert.deepEqual(r.map(s => [s.key, s.total]), [['elements', 1]]);
  assert.deepEqual(r[0].query.elements, []);
  assert.equal(r[0].query.include, '清');
});
test('invalid, positive, and impossible queries never suggest protected conditions', () => {
  for (const q of [{ include: '清', exclude: '清' }, { include: '清泉' }, { length: '1', include: '龘' }, { length: '1', include: '清', exclude: '清', style: 'elegant' }]) assert.deepEqual(previewNamingChanges(catalog, q, dictionary), []);
  const unknown = [{ ...catalog[0], genders: [], labelEvidence: { ...catalog[0].labelEvidence, genders: { status: 'unknown', reason: '未定' } } }];
  assert.equal(previewNamingChanges(unknown, { gender: 'feminine' }, dictionary)[0].key, 'gender');
});
import { snapshot } from '../scripts/naming/compare.mjs';
test('the frozen V2.1 catalog reproduces all 150 lists and seven independent scenario totals', () => {
  const result = snapshot(catalog, dictionary);
  assert.deepEqual(result.combinations, baseline.combinations);
  assert.deepEqual(result.scenarios.map(r => [r.hard, r.names.length, r.inspiration]), [[55,0,55],[55,2,53],[0,0,0],[0,0,0],[228,13,215],[19,1,18],[68,3,65]]);
  assert.deepEqual([0,1,2,3].map(i => result.combinations.filter(r => (r.names.length === 0 ? 0 : r.names.length <= 3 ? 1 : r.names.length <= 8 ? 2 : 3) === i).length), [61,39,21,29]);
});
