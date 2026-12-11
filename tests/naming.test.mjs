import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { filterNames } from '../site/src/lib/core.js';
import { queryNames } from '../site/src/tools/naming/query.js';

const root = path.resolve(import.meta.dirname, '..');
const names = JSON.parse(fs.readFileSync(path.join(root, 'site/public/data/names.json')));

test('published names retain stable identity and exact original source coordinates', () => {
  const ids = new Set();
  for (const name of names) {
    assert.ok(name.candidateId, `stable identity missing: ${name.name}`);
    assert.ok(!ids.has(name.candidateId)); ids.add(name.candidateId);
    const source = JSON.parse(fs.readFileSync(path.join(root, name.path)))[name.record];
    const original = (source.paragraphs || source.content)[name.sourceRef.paragraph];
    assert.equal(original, name.original);
    assert.equal(name.sourceRef.originalPositions.length, Array.from(name.name).length);
    assert.ok(name.review.reviewer && name.review.kind && name.review.evidence);
  }
});

test('required letters respect multiplicity and position instead of merely occurring somewhere', () => {
  assert.equal(filterNames(names, { include: '清清' }).length, 0);
  const first = filterNames(names, { include: '清', includePosition: '1' });
  assert.ok(first.length > 0);
  assert.ok(first.every(n => Array.from(n.name)[0] === '清'));
  const second = filterNames(names, { include: '清', includePosition: '2' });
  assert.ok(second.every(n => Array.from(n.name)[1] === '清'));
});

test('preferences reorder names without silently excluding other valid candidates', () => {
  const all = queryNames(names).results;
  const selected = queryNames(names, { gender: 'masculine', style: 'bold' }).results;
  assert.deepEqual(new Set(selected.map(n => n.candidateId)), new Set(all.map(n => n.candidateId)));
  assert.ok(selected[0].matches.includes('男孩风格'));
  assert.ok(selected[0].matches.includes('开阔舒展'));
});

test('compound surnames and local corrections change the full pronunciation without changing the candidate', () => {
  const file = path.join(root, 'site/public/data/naming-dictionary.json');
  const dictionary = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {};
  const first = queryNames(names, { surname: '欧阳', include: '清泉' }, dictionary).results[0];
  assert.equal(first.pronunciation.text, 'ōu yáng qīng quán');
  const corrected = queryNames(names, { surname: '单', surnamePinyin: 'shàn', include: '清泉' }, dictionary).results[0];
  assert.equal(corrected.pronunciation.text, 'shàn qīng quán');
  assert.ok(corrected.pronunciation.manual);
  assert.equal(corrected.candidateId, first.candidateId);
  assert.equal(queryNames(names, { surname: '欧阳', surnamePinyin: 'ōu' }, dictionary).results.length, 0);
});

test('five-element constraints use reviewed given-name letters, with explicit any and all modes', () => {
  const dictionary = JSON.parse(fs.readFileSync(path.join(root, 'site/public/data/naming-dictionary.json')));
  assert.equal(queryNames(names, { include: '清泉', elements: ['water'], elementMode: 'all' }, dictionary).results.length, 1);
  assert.equal(queryNames(names, { include: '清泉', elements: ['water', 'earth'], elementMode: 'all' }, dictionary).results.length, 0);
  assert.equal(queryNames(names, { include: '清泉', elements: ['water', 'earth'], elementMode: 'any' }, dictionary).results.length, 1);
  assert.equal(queryNames(names, { surname: '金', include: '清泉', elements: ['metal'] }, dictionary).results.length, 0);
  assert.equal(queryNames(names, { include: '清扬', elements: ['water'] }, dictionary).results.length, 1);
  assert.equal(queryNames(names, { include: '明月', elements: ['fire'] }, dictionary).results.length, 0);
});
