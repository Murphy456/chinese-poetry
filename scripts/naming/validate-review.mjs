import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { discoverAt, sourceIdentity } from './discover.mjs';

const ownProfile = ({ singles, ...entry }) => entry;
const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])])) : value;
export const editorialDigest = entry => crypto.createHash('sha256').update(JSON.stringify(canonical(ownProfile(entry)))).digest('hex');

export function validateEditorial(root, input) {
  const file = path.join(root, 'docs/verification/naming-v2-2/reviews.json');
  if (!fs.existsSync(file)) {
    if (input.candidates.some(n => n.review?.batch || n.singles.some(s => s.review?.batch))) throw new Error('缺少逐条审核清单');
    return [];
  }
  const records = JSON.parse(fs.readFileSync(file)).records;
  const index = new Map();
  const results = records.map(row => {
    if (index.has(row.sourceId) || sourceIdentity(row) !== row.sourceId) throw new Error('审核身份重复或被改动');
    index.set(row.sourceId, row);
    if (row.decision === 'keep' && row.risk !== 'low') throw new Error('仅低风险审核可自动发布');
    if (!['keep', 'revise', 'human-pending', 'reject'].includes(row.decision) || !row.reason || !row.reviewer || !row.date || !['ai-editorial', 'human-editorial'].includes(row.kind)) throw new Error('审核决定或实际主体不完整');
    if (row.kind === 'ai-editorial' && row.humanReview !== null) throw new Error('AI 记录不能附会人工审定');
    if (row.kind === 'human-editorial' && (!row.humanReview?.reviewer || !row.humanReview.date || !row.humanReview.evidence || row.humanReview.reviewer !== row.reviewer)) throw new Error('缺少真实人工主体、日期或证据');
    const item = JSON.parse(fs.readFileSync(path.join(root, row.source.path)))[row.source.record];
    const actual = discoverAt(row.name, row.source.path, row.source.record, row.source.paragraph, item, row.version).find(r => r.sourceId === row.sourceId);
    if (!actual || !isDeepStrictEqual(actual.context, row.context) || !isDeepStrictEqual(actual.originalPositions, row.originalPositions) || actual.simple !== row.simple) throw new Error('审核出处或字位不一致 ' + row.name);
    return { sourceId: row.sourceId, name: row.name, batch: row.batch, decision: row.decision, sourceVerified: true, published: false };
  });
  const fixture = JSON.parse(fs.readFileSync(path.join(root, 'docs/verification/naming-v2-2/baseline.json')));
  const baseline = fixture.catalog;
  const oldIds = new Set(baseline.map(n => n.id)), oldSingles = new Set(baseline.flatMap(n => n.singles.map(s => n.id + ':' + s.name)));
  function check(entry, parent, required) {
    if (!required && !entry.review?.batch) return;
    const row = index.get(entry.sourceId);
    if (!row || row.kind !== entry.review.kind || row.reviewer !== entry.review.reviewer || row.date !== entry.review.date || row.name !== entry.name || row.batch !== entry.review.batch || !isDeepStrictEqual(ownProfile(entry), ownProfile(row.profile || {}))) throw new Error('发布内容与逐条审核不一致 ' + entry.name);
    if (row.decision !== 'keep' && !(row.batch === 'existing-review' && row.decision === 'human-pending' && oldIds.has(entry.id) && entry.contextNote.includes('人工'))) throw new Error('存疑或否决条目不能新入库 ' + entry.name);
    if (!entry.note || !entry.contextNote || !entry.reading?.note || entry.reading.syllables.length !== Array.from(entry.name).length || entry.reading.syllables.some(s => !s)) throw new Error('缺少独立释意与选读 ' + entry.name);
    const source = parent ? parent.source : entry.source;
    if (!isDeepStrictEqual(source, row.source)) throw new Error('发布来源与审核不一致');
    if (row.simplePositions.some((p, i, ps) => i && p !== ps[i - 1] + 1)) throw new Error('新增或变更取字须连续');
    results.find(r => r.sourceId === row.sourceId).published = true;
  }
  for (const n of input.candidates) {
    check(n, null, !oldIds.has(n.id) || editorialDigest(n) !== fixture.editorialDigests[n.id]);
    for (const s of n.singles) check(s, n, !oldSingles.has(n.id + ':' + s.name) || editorialDigest(s) !== fixture.editorialDigests[n.id + ':single:' + s.name]);
  }
  return results;
}
