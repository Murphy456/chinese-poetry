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

test('a surname outside the short surname table can still be corrected explicitly', () => {
  const dictionary = JSON.parse(fs.readFileSync(path.join(root, 'site/public/data/naming-dictionary.json')));
  const found = queryNames(names, { surname: '庄', surnamePinyin: 'zhuāng', include: '清泉' }, dictionary);
  assert.deepEqual(found.errors, []);
  assert.equal(found.results[0].pronunciation.text, 'zhuāng qīng quán');
  const homophone = queryNames(names, { surname: '吴', length: '1', include: '知' }, dictionary).results[0];
  assert.equal(homophone.pronunciation.homophones[0].association, '无知');
});

test('an actual continuous word is preferred over earlier repeated characters elsewhere in the paragraph', () => {
  const candidate = names.find(n => n.name === '如琢');
  assert.equal(candidate.extraction, '连续取字');
  const [first, second] = candidate.sourceRef.simplePositions;
  assert.equal(second, first + 1);
  assert.equal(Array.from(candidate.quote).slice(first, second + 1).join(''), '如琢');
});

test('the existing filter interface can still read v1 published records and their single-letter choices', () => {
  const legacy = names.slice(0, 3).map((n, i) => ({ id: `name-${i}`, name: n.name, theme: n.theme, quote: n.quote, uid: n.uid, collection: n.collection }));
  assert.equal(filterNames(legacy).length, 3);
  assert.equal(filterNames(legacy, { length: '1', include: '清' })[0].name, '清');
});

test('manual pinyin rejects multiple or misplaced tone marks and never invents a neutral tone', () => {
  const dictionary = JSON.parse(fs.readFileSync(path.join(root, 'site/public/data/naming-dictionary.json')));
  assert.ok(queryNames(names, { surname: '单', surnamePinyin: 'shāń' }, dictionary).errors.length);
  assert.ok(queryNames(names, { surname: '单', surnamePinyin: 'shǎn4' }, dictionary).errors.length);
  assert.ok(queryNames(names, { surname: '单', surnamePinyin: 'xǐan' }, dictionary).errors.length);
  const unspecified = queryNames(names, { surname: '单', surnamePinyin: 'shan', include: '清泉' }, dictionary).results[0];
  assert.equal(unspecified.pronunciation.tones, '?–1–2');
});

test('the release catalog equals the reviewed distinct names across all five collections', () => {
  const approved = JSON.parse(fs.readFileSync(path.join(root, 'site/src/data/naming/candidates.json'))).candidates;
  assert.deepEqual(new Set(names.map(n => n.name)), new Set(approved.map(n => n.name)));
  assert.equal(new Set(names.map(n => n.name)).size, names.length);
  assert.deepEqual(new Set(names.map(n => n.collection)), new Set(['shijing', 'chuci', 'tang', 'song', 'ci']));
});

test('single-name preferences use their own editorial labels and disclose the evidence', () => {
  const fresh = queryNames(names, { length: '1', style: 'fresh' }).results;
  assert.ok(fresh[0].matches.includes('清新自然'));
  const feminine = queryNames(names, { length: '1', gender: 'feminine' }).results;
  assert.ok(feminine[0].matches.includes('女孩风格'));
  assert.ok(feminine.find(n => n.name === '姝').labelEvidence.genders.reason.includes('姝'));
  assert.deepEqual(new Set(fresh.map(n => n.name)), new Set(names.flatMap(n => n.singles.map(s => s.name))));
});

test('recommendations keep complete preferences separate and never pad a small set with partial matches', () => {
  const chosen = names.filter(n => ['静姝', '婉如', '柔惠', '清泉', '长风'].includes(n.name));
  const found = queryNames(chosen, { gender: 'feminine', style: 'elegant', meaning: 'peace' });
  assert.deepEqual(new Set(found.groups.recommended.map(n => n.name)), new Set(['静姝', '婉如', '柔惠']));
  assert.equal(found.batches.recommended.length, 3);
  assert.deepEqual(new Set(found.groups.inspiration.map(n => n.name)), new Set(['清泉', '长风']));
  assert.equal(found.groups.inspiration[0].name, '清泉', 'neutral compatibility precedes another tendency');
  assert.deepEqual(new Set([...found.groups.recommended, ...found.groups.inspiration].map(n => n.name)), new Set(found.results.map(n => n.name)));
  assert.equal(queryNames(chosen).groups.inspiration.length, 0);
});

test('surname reminders reorder only equal preferences and can each be disabled', () => {
  const dictionary = JSON.parse(fs.readFileSync(path.join(root, 'site/public/data/naming-dictionary.json')));
  const chosen = names.filter(n => ['清扬', '清泉', '长风'].includes(n.name));
  const enabled = queryNames(chosen, { surname: '清' }, dictionary);
  assert.equal(enabled.results[0].name, '长风');
  assert.equal(enabled.results.find(n => n.name === '清泉').surnameReminder.repeated[0], '清');
  assert.equal(queryNames(chosen, { surname: '清', avoidRepeated: false }, dictionary).results[0].name, '清扬');
  assert.deepEqual(new Set(enabled.results.map(n => n.name)), new Set(chosen.map(n => n.name)));
  const preferred = queryNames(chosen, { surname: '清', style: 'elegant' }, dictionary);
  assert.equal(preferred.groups.recommended[0].name, '清扬', 'surname rule never promotes a partial preference over a full match');
  const risky = queryNames(names, { surname: '吴', length: '1' }, dictionary).results.find(n => n.name === '知');
  assert.equal(risky.surnameReminder.homophone, 'identified');
  const pending = queryNames(chosen, { surname: '𪚥' }, dictionary).results[0];
  assert.equal(pending.surnameReminder.homophone, 'pending');
  assert.equal(pending.rank.at(-1), -1, 'unknown readings never gain the no-reminder tier');
});

test('seeded batches reduce repeated letters within a tier and only draw unseen candidates', () => {
  const chosen = names.filter(n => ['清扬', '清泉', '清浅', '清欢', '清和', '采薇', '景行', '嘉树', '长风', '悠然', '归鸿', '霁月'].includes(n.name));
  const first = queryNames(chosen, {}, {}, { seed: 'first-round' }).batches.recommended;
  assert.equal(first.length, 8);
  assert.ok(first.filter(n => n.name.includes('清')).length <= 1, 'available different letters come before repeated 清');
  assert.deepEqual(queryNames([...chosen].reverse(), {}, {}, { seed: 'first-round' }).batches.recommended.map(n => n.name), first.map(n => n.name));
  const seen = first.map(n => n.logicalId);
  const second = queryNames(chosen, {}, {}, { seed: 'first-round', seen: { recommended: seen } }).batches.recommended;
  assert.equal(second.length, 4);
  assert.ok(second.every(n => !seen.includes(n.logicalId)));
  assert.equal(queryNames(chosen, {}, {}, { seed: 'first-round', seen: { recommended: [...seen, ...second.map(n => n.logicalId)] } }).batches.recommended.length, 0);
  assert.notDeepEqual(queryNames(chosen, {}, {}, { seed: 'another-round' }).batches.recommended.map(n => n.name), first.map(n => n.name));
});

test('unknown preferences stay explicit and equivalent valid inputs share the round key', () => {
  const dictionary = JSON.parse(fs.readFileSync(path.join(root, 'site/public/data/naming-dictionary.json')));
  const first = queryNames(names, { surname: ' 单 ', surnamePinyin: 'shan4', elements: ['wood', 'water', 'wood'] }, dictionary);
  const equivalent = queryNames(names, { surname: '单', surnamePinyin: 'shàn', elements: ['water', 'wood'] }, dictionary);
  assert.equal(first.queryKey, equivalent.queryKey);
  const pending = queryNames(names, { length: '1', include: '行', meaning: 'aspiration' }, dictionary);
  assert.equal(pending.groups.recommended.length, 0);
  assert.equal(pending.groups.inspiration[0].preferences[0].status, 'unknown');
  const all = queryNames(names, { elements: ['water'] }, dictionary);
  const changed = queryNames(names, { elements: ['water'], gender: 'masculine', style: 'fresh', avoidRepeated: false, avoidHomophones: false }, dictionary, { seed: 'test' });
  assert.deepEqual(new Set(changed.results.map(n => n.name)), new Set(all.results.map(n => n.name)));
});

test('published coverage describes the actual single and double preference combinations', () => {
  const report = JSON.parse(fs.readFileSync(path.join(root, 'site/public/data/naming-coverage.json')));
  const expectedSingles = new Set(names.flatMap(n => n.singles.map(s => s.name))).size;
  assert.equal(report.labels.single.total, expectedSingles);
  assert.equal(report.labels.double.total, names.length);
  assert.equal(report.combinations.length, 150);
  assert.ok(report.labels.single.dimensions.genders.tags.feminine > 0);
  assert.ok(report.labels.single.dimensions.meanings.states.unknown > 0);
  for (const row of report.combinations) assert.equal(row.recommended + row.inspiration, row.length === '1' ? expectedSingles : names.length);
});

test('single-name diversity never inherits an unrelated parent-name theme', () => {
  const original = queryNames(names, { length: '1' }, {}, { seed: 'single-own-meaning' }).batches.recommended;
  const changedParents = names.map((n, i) => ({ ...n, theme: `parent-only-${i}` }));
  assert.deepEqual(queryNames(changedParents, { length: '1' }, {}, { seed: 'single-own-meaning' }).batches.recommended.map(n => n.name), original.map(n => n.name));
});
