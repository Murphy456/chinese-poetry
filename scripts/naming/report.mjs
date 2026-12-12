import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { validateEditorial, editorialDigest } from './validate-review.mjs';
import { queryNames } from '../../site/src/tools/naming/query.js';
import { performance } from 'node:perf_hooks';
import os from 'node:os';
import { snapshot, compare } from './compare.mjs';
const dir = 'docs/verification/naming-v2-2';
const names = JSON.parse(fs.readFileSync('site/public/data/names.json'));
const dictionary = JSON.parse(fs.readFileSync('site/public/data/naming-dictionary.json'));
const baselinePath = `${dir}/baseline.json`;
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const versions = { revision, catalogDigest: hash('site/src/data/naming/candidates.json'), dictionaryDigest: hash('site/src/data/naming/characters.json'), queryDigest: hash('site/src/tools/naming/query.js'), ruleVersion: 'preference-ranking-v2.1' };
const current = { versions, ...snapshot(names, dictionary) };
fs.mkdirSync(dir, { recursive: true });
if (process.argv.includes('--baseline')) {
  if (fs.existsSync(baselinePath)) throw new Error('基线已存在，请保留固定对照');
  if (names.length !== 228 || current.combinations.filter(r => r.names.length <= 3).length !== 100) throw new Error('并非 V2.1 固定基线');
  // The compact historical catalog is an intentional test fixture, never loaded by the site.
  const fields = ['id', 'candidateId', 'name', 'collection', 'editorOrder', 'genders', 'styles', 'meanings', 'labelEvidence', 'singles', 'pronunciation', 'uid'];
  current.catalog = names.map(n => Object.fromEntries(fields.map(k => [k, n[k]])));
  current.dictionary = dictionary;
  const input = JSON.parse(fs.readFileSync('site/src/data/naming/candidates.json'));
  current.editorialDigests = Object.fromEntries(input.candidates.flatMap(n => [[n.id, editorialDigest(n)], ...n.singles.map(s => [n.id + ':single:' + s.name, editorialDigest(s)])]));
  fs.writeFileSync(baselinePath, JSON.stringify(current, null, 2) + '\n');
  console.log('Fixed baseline', current.combinations.length, 'groups');
} else {
  const baseline = JSON.parse(fs.readFileSync(baselinePath));
  const pilotPath = `${dir}/pilot-comparison.json`;
  const pilot = fs.existsSync(pilotPath) ? JSON.parse(fs.readFileSync(pilotPath)) : null;
  const measure = (catalog, dictionary) => {
    for (let i = 0; i < 10; i++) queryNames(catalog, { length: '1', gender: 'feminine', style: 'elegant', meaning: 'peace' }, dictionary);
    const start = performance.now();
    for (let i = 0; i < 100; i++) queryNames(catalog, { length: '1', gender: 'feminine', style: 'elegant', meaning: 'peace' }, dictionary);
    return (performance.now() - start) / 100;
  };
  const manifest = JSON.parse(fs.readFileSync('site/public/data/manifest.json'));
  const result = { versions, baseline: baseline.versions, ...compare(baseline, current), scenarios: current.scenarios,
    previousBatch: pilot ? compare({ combinations: pilot.rows.map(r => ({ id: r.id, query: r.query, names: r.after })) }, current, new Set(baseline.combinations.filter(r => r.names.length <= 3).map(r => r.id))) : null,
    program: validateEditorial('.', JSON.parse(fs.readFileSync('site/src/data/naming/candidates.json'))),
    measurements: { environment: { node: process.version, platform: os.platform(), arch: os.arch(), cpu: os.cpus()[0]?.model }, query: '单字、女孩风格、清雅含蓄、安宁从容。热身10次、测量100次，平均毫秒，仅查询，不含加载。', baselineMs: measure(baseline.catalog, baseline.dictionary), currentMs: measure(names, dictionary), catalogBytes: fs.statSync('site/public/data/names.json').size, generatedBytes: manifest.bytes, byCollection: manifest.naming.byCollection, uniqueSingles: manifest.naming.uniqueSingles, characterStates: manifest.naming.characters } };
  const reviews = JSON.parse(fs.readFileSync(`${dir}/reviews.json`)).records;
  for (const row of result.rows) row.reasons = row.added.map(name => ({ name, batches: [...new Set(reviews.filter(r => r.name === name && r.decision === 'keep').map(r => r.batch))], type: 'new-name', evidence: reviews.filter(r => r.name === name && r.decision === 'keep').map(r => r.sourceId) }));
  fs.writeFileSync(`${dir}/comparison.json`, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({ passed: result.passed, targets: result.targetCount, summary: result.summary }));
}
