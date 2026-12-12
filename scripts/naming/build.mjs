import fs from 'node:fs';
import path from 'node:path';
import { validateEditorial } from './validate-review.mjs';
import { GENDERS, STYLES, MEANINGS } from '../../site/src/tools/naming/catalog.js';

const punctuation = /[，。！？；：,.!?;:\n]/u;
const chars = value => Array.from(value);

function validateLabels(entry) {
  if (entry.labelReview?.kind !== 'ai-editorial' && entry.labelReview?.kind !== 'human-editorial') throw new Error(`缺少真实标签审核：${entry.name}`);
  if (!entry.labelReview.reviewer || !entry.labelReview.date || !entry.labelReview.evidence) throw new Error(`标签审核证据不完整：${entry.name}`);
  for (const [key, allowed] of [['genders', GENDERS], ['styles', STYLES], ['meanings', MEANINGS]]) {
    const evidence = entry.labelEvidence?.[key], tags = entry[key];
    if (!Array.isArray(tags) || tags.some(tag => !tag || !Object.hasOwn(allowed, tag)) || new Set(tags).size !== tags.length) throw new Error(`候选标签无效：${entry.name}`);
    if (!evidence?.reason || !['reviewed', 'unknown', 'disputed'].includes(evidence.status) || (evidence.status === 'reviewed') !== Boolean(tags.length)) throw new Error(`标签状态与证据不一致：${entry.name}`);
  }
}

// Coordinates refer to the untouched source paragraph, including punctuation.
// Prefix conversion gives an explicit mapping; ambiguous length changes fail closed.
function locate(seed, poem, simplify) {
  const { paragraph, original } = seed.source;
  if (poem.original[paragraph] !== original) throw new Error(`原文已变化：${seed.name}`);
  const simple = poem.paragraphs[paragraph];
  const text = chars(simple), used = new Set(), positions = [];
  const nameChars = chars(seed.name);
  const continuousStart = text.findIndex((_, i) => text.slice(i, i + nameChars.length).join('') === seed.name);
  let after = 0;
  if (continuousStart >= 0) positions.push(...nameChars.map((_, i) => continuousStart + i));
  else for (const char of nameChars) {
    let index = text.findIndex((c, i) => i >= after && c === char && !used.has(i));
    if (index < 0) index = text.findIndex((c, i) => c === char && !used.has(i));
    if (index < 0) throw new Error(`取字未命中：${seed.name}`);
    positions.push(index); used.add(index); after = index + 1;
  }
  const raw = chars(original), originalPositions = positions.map(position => {
    const index = raw.findIndex((_, i) => chars(simplify(raw.slice(0, i).join(''))).length === position && chars(simplify(raw.slice(0, i + 1).join(''))).length === position + 1);
    if (index < 0) throw new Error(`需明确简繁字位映射：${seed.name}`);
    return index;
  });
  const consecutive = positions.every((p, i) => i === 0 || p === positions[i - 1] + 1);
  const ordered = positions.every((p, i) => i === 0 || p > positions[i - 1]);
  const first = Math.min(...positions), last = Math.max(...positions);
  const relation = consecutive && !punctuation.test(text.slice(first, last + 1).join('')) ? '连续取字' : ordered ? '间隔取字' : '诗意组合';
  return { quote: simple, original, extraction: relation, sourceRef: { paragraph, originalPositions, simplePositions: positions, originalRange: [Math.min(...originalPositions), Math.max(...originalPositions) + 1], simpleRange: [first, last + 1], coordinate: 'unicode-codepoint-0-including-punctuation' } };
}

export function createNamingBuild(root, revision, simplify) {
  const input = JSON.parse(fs.readFileSync(path.join(root, 'site/src/data/naming/candidates.json')));
  if (input.schemaVersion !== 2) throw new Error('不支持的起名编辑合同');
  validateEditorial(root, input);
  const wanted = new Map(), ids = new Set(), names = new Set(), found = new Map();
  const singleProfiles = new Map();
  for (const seed of input.candidates) {
    validateLabels(seed);
    for (const single of seed.singles || []) {
      validateLabels(single);
      const profile = JSON.stringify([single.genders, single.styles, single.meanings, single.labelEvidence]);
      if (singleProfiles.has(single.name) && singleProfiles.get(single.name) !== profile) throw new Error(`同字标签冲突：${single.name}`);
      singleProfiles.set(single.name, profile);
    }
    if (!seed.id || ids.has(seed.id) || names.has(seed.name)) throw new Error(`重复的起名身份：${seed.name}`);
    if (!/^\p{Script=Han}{2}$/u.test(seed.name) || !seed.note || !seed.contextNote) throw new Error(`候选信息不完整：${seed.name}`);
    if (seed.review?.status !== 'reviewed' || !seed.review.kind || !seed.review.reviewer || !seed.review.date || !seed.review.evidence) throw new Error(`候选未完成编辑复核：${seed.name}`);
    for (const [key, allowed] of [['genders', GENDERS], ['styles', STYLES], ['meanings', MEANINGS]]) if (!Array.isArray(seed[key]) || seed[key].some(tag => !Object.hasOwn(allowed, tag))) throw new Error(`候选标签无效：${seed.name}`);
    if (!Number.isInteger(seed.editorOrder)) throw new Error(`缺少编辑排序：${seed.name}`);
    if (!seed.source?.path || !Number.isInteger(seed.source.record) || !Number.isInteger(seed.source.paragraph)) throw new Error(`来源定位不完整：${seed.name}`);
    ids.add(seed.id); names.add(seed.name);
    const key = `${seed.source.path}:${seed.source.record}`;
    if (!wanted.has(key)) wanted.set(key, []);
    wanted.get(key).push(seed);
  }
  return {
    addPoem(poem) {
      for (const seed of wanted.get(`${poem.path}:${poem.record}`) || []) {
        if (seed.collection !== poem.collection) throw new Error(`诗集不匹配：${seed.name}`);
        const location = locate(seed, poem, simplify);
        const singles = (seed.singles || []).map(single => {
          if (!/^\p{Script=Han}$/u.test(single.name) || !seed.name.includes(single.name) || single.review?.status !== 'reviewed' || !single.review.evidence) throw new Error(`单字取用未复核：${seed.name}`);
          return { ...single, ...locate({ ...seed, name: single.name }, poem, simplify) };
        });
        found.set(seed.id, { ...seed, singles, id: seed.id, candidateId: seed.id, length: 2, poemId: poem.id, uid: poem.uid, title: poem.title, author: poem.author, path: poem.path, record: poem.record, revision, ...location });
      }
    },
    finish() {
      const missing = input.candidates.filter(seed => !found.has(seed.id));
      if (missing.length) throw new Error(`起名来源缺失或被去重，请重新定位：${missing.map(s => s.name).join('、')}`);
      const candidates = input.candidates.map(seed => found.get(seed.id));
      return { candidates, stats: { schemaVersion: 2, uniqueNames: candidates.length, byCollection: Object.fromEntries([...new Set(candidates.map(n => n.collection))].map(c => [c, candidates.filter(n => n.collection === c).length])), reviewKinds: [...new Set(candidates.map(n => n.review.kind))] } };
    },
  };
}
