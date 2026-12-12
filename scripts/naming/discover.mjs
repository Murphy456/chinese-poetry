import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import * as OpenCC from 'opencc-js';
const simplify = OpenCC.Converter({ from: 't', to: 'cn' });
export const sourceIdentity = row => crypto.createHash('sha256').update(JSON.stringify([row.name, row.source.path, row.source.record, row.source.paragraph, row.source.original, row.simplePositions])).digest('hex').slice(0, 24);
export function discoverAt(name, file, record, paragraph, item, version) {
  if (!/^\p{Script=Han}{1,2}$/u.test(name)) throw new Error('候选须为一至两个汉字');
  const context = item.paragraphs || item.content;
  const original = context?.[paragraph];
  if (typeof original !== 'string') throw new Error('缺失正文');
  const simple = simplify(original).normalize('NFC'), text = Array.from(simple), raw = Array.from(original), size = Array.from(name).length;
  const found = [];
  for (let i = 0; i <= text.length - size; i++) {
    if (text.slice(i, i + size).join('') !== name) continue;
    const simplePositions = Array.from({ length: size }, (_, j) => i + j);
    const originalPositions = simplePositions.map(pos => raw.findIndex((_, k) => Array.from(simplify(raw.slice(0, k).join(''))).length === pos && Array.from(simplify(raw.slice(0, k + 1).join(''))).length === pos + 1));
    if (originalPositions.some(p => p < 0)) continue;
    const row = { name, nameId: `${size === 1 ? 'single' : 'given'}:${name}`, source: { path: file, record, paragraph, original }, version, title: item.title || item.rhythmic || '无题', author: item.author || '佚名', context, simple, simplePositions, originalPositions, coordinate: 'unicode-codepoint-0-including-punctuation', decision: 'pending', reviewer: null, date: null, elapsedMinutes: null, reason: null, program: null };
    row.sourceId = sourceIdentity(row); found.push(row);
  }
  return found;
}
export function mergeDiscovery(previous, incoming, decisions = []) {
  const denied = new Set(decisions.filter(d => d.decision === 'reject').map(d => d.sourceId));
  const records = new Map(previous.filter(row => !denied.has(row.sourceId)).map(row => [row.sourceId, row]));
  for (const row of incoming) if (!denied.has(row.sourceId) && !records.has(row.sourceId)) records.set(row.sourceId, row);
  return [...records.values()].sort((a, b) => a.sourceId.localeCompare(b.sourceId));
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const arg = key => process.argv[process.argv.indexOf(key) + 1];
  const out = process.argv.includes('--output') ? arg('--output') : null;
  if (!out) throw new Error('请提供 --output 输出路径');
  const input = JSON.parse(fs.readFileSync('site/src/data/naming/candidates.json'));
  const existing = new Set(input.candidates.flatMap(n => [n.name, ...n.singles.map(s => s.name)]));
  const selected = process.argv.includes('--names') ? arg('--names').split(',') : [...new Set(input.candidates.flatMap(n => Array.from(n.name)))];
  const wanted = selected.filter(n => !process.argv.includes('--new-only') || !existing.has(n));
  const all = process.argv.includes('--all-corpus');
  const version = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const files = all ? ['诗经/shijing.json', '楚辞/chuci.json', ...['全唐诗', '宋词'].flatMap(dir => fs.readdirSync(dir).filter(f => /^(poet\.(tang|song)|ci\.song)\..+\.json$/.test(f)).map(f => `${dir}/${f}`))] : [...new Set(input.candidates.map(n => n.source.path))];
  const collection = process.argv.includes('--collection') ? arg('--collection') : '';
  const selectedFiles = files.filter(p => !collection || (collection === 'shijing' ? p.startsWith('诗经/') : collection === 'chuci' ? p.startsWith('楚辞/') : collection === 'ci' ? p.startsWith('宋词/') : p.includes(`poet.${collection}.`)));
  const incoming = [];
  for (const file of selectedFiles) {
    const records = JSON.parse(fs.readFileSync(file));
    records.forEach((item, record) => (item.paragraphs || item.content || []).forEach((original, paragraph) => {
      if (!all && !input.candidates.some(n => n.source.path === file && n.source.record === record && n.source.paragraph === paragraph)) return;
      const simple = simplify(original);
      for (const name of wanted) if (simple.includes(name)) incoming.push(...discoverAt(name, file, record, paragraph, item, version));
    }));
  }
  const prior = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out)).records : [];
  const decisions = process.argv.includes('--decisions') ? JSON.parse(fs.readFileSync(arg('--decisions'))).records : [];
  const records = mergeDiscovery(prior, incoming, decisions).map(row => ({ ...row, classification: !existing.has(row.name) ? 'new-name' : input.candidates.some(n => n.source.path === row.source.path && n.source.record === row.source.record && n.source.paragraph === row.source.paragraph && (n.name === row.name || n.singles.some(s => s.name === row.name))) ? 'existing-source' : 'new-source' }));
  const report = { version, scope: selectedFiles, names: wanted, query: process.argv.includes('--query') ? JSON.parse(arg('--query')) : null, records };
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report, null, 2) + '\n');
  console.log(`${records.length} 条待审出处，${new Set(records.map(r => r.name)).size} 个名字。未改动正式目录。`);
}
