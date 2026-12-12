import { GENDERS, STYLES, MEANINGS, ELEMENTS } from './catalog.js';
import { analysePronunciation, surnameOverride } from './pronunciation.js';
const han = /^\p{Script=Han}+$/u;
const letters = text => Array.from(text || '');

export function validateNamingQuery(query) {
  const errors = [];
  for (const key of ['surname', 'include', 'exclude']) if (query[key] && !han.test(query[key])) errors.push('姓氏、指定字和避讳字请填写汉字。');
  if (letters(query.surname).length > 4) errors.push('姓氏最多四个汉字，复姓可以完整填写。');
  const length = Number(query.length || 2), required = letters(query.include);
  if (![1, 2].includes(length)) errors.push('名字请选择一个字或两个字。');
  if (required.length > length) errors.push('指定字的数量超过了名字字数。');
  if (query.includePosition && !['1', '2'].includes(String(query.includePosition))) errors.push('指定位置只能是第一个字或第二个字。');
  if (query.includePosition && Number(query.includePosition) + required.length - 1 > length) errors.push('指定字和位置超过了名字范围，请调整字数或位置。');
  if (required.some(c => letters(query.exclude).includes(c))) errors.push('指定字也出现在避讳字中，请先调整冲突条件。');
  for (const [key, choices] of [['gender', GENDERS], ['style', STYLES], ['meaning', MEANINGS]]) if (query[key] && !Object.hasOwn(choices, query[key])) errors.push('所选偏好无效，请重新选择。');
  if ((query.elements || []).some(e => !Object.hasOwn(ELEMENTS, e))) errors.push('五行只能选择金、木、水、火、土。');
  if (query.elementMode && !['any', 'all'].includes(query.elementMode)) errors.push('请选择有效的五行匹配方式。');
  if (query.elementMode === 'all' && new Set(query.elements || []).size > length) errors.push('所选五行多于名字字数，当前单字分类无法全部覆盖，请减少元素或改用任一命中。');
  return [...new Set(errors)];
}

function containsRequired(name, required, position) {
  const text = letters(name), chars = letters(required);
  if (position && chars.length) return text.slice(Number(position) - 1, Number(position) - 1 + chars.length).join('') === required;
  const available = [...text];
  return chars.every(char => { const index = available.indexOf(char); if (index < 0) return false; available.splice(index, 1); return true; });
}

function expandSingles(candidates) {
  return candidates.flatMap(n => (n.singles || []).map(single => ({ ...n, ...single, parentName: n.name, single: true, length: 1, candidateId: `${n.candidateId}:single:${single.name}`, id: `${n.id}:single:${single.name}` })));
}

function preferenceAnalysis(name, query) {
  return [['gender', 'genders', GENDERS], ['style', 'styles', STYLES], ['meaning', 'meanings', MEANINGS]]
    .filter(([key]) => query[key]).map(([key, field, labels]) => {
      const evidence = name.labelEvidence?.[field];
      const known = evidence ? evidence.status === 'reviewed' : Boolean(name[field]?.length);
      const status = !known ? 'unknown' : name[field]?.includes(query[key]) ? 'matched' : key === 'gender' && query.gender !== 'neutral' && name.genders?.includes('neutral') ? 'compatible' : 'unmatched';
      return { key, label: labels[query[key]], status, reason: evidence?.reason || '历史编辑标签；未提供独立标签证据。' };
    });
}

function matchesElements(name, query, dictionary) {
  if (!query.elements?.length) return true;
  const actual = new Set(letters(name.name).map(c => dictionary.characters?.[c]?.element).filter(e => e?.status === 'reviewed' && e.value).map(e => e.value));
  return query.elementMode === 'all' ? query.elements.every(e => actual.has(e)) : query.elements.some(e => actual.has(e));
}

function surnameReminder(name, query, pronunciation) {
  const repeated = [...new Set(letters(query.surname).filter(c => name.name.includes(c)))];
  const homophone = !query.surname ? 'inactive' : pronunciation.syllables.some(s => !s) || pronunciation.tones.includes('?') ? 'pending' : pronunciation.homophones.length ? 'identified' : 'no-rule-hit';
  const attention = Boolean(query.surname && (query.avoidRepeated && repeated.length || query.avoidHomophones && ['pending', 'identified'].includes(homophone)));
  return { repeated, homophone, attention };
}

function seededOrder(seed, identity) {
  let hash = 2166136261;
  for (const char of `${seed}:${identity}`) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return hash >>> 0;
}

function pickBatch(group, seed, seen) {
  const excluded = new Set(seen || []), selected = [];
  const remaining = group.filter(n => !excluded.has(n.logicalId));
  const imagery = n => [...(n.single ? [] : [n.theme]), ...(n.meanings || [])].filter(Boolean);
  const novelty = n => [
    selected.reduce((count, s) => count + letters(n.name).filter(c => s.name.includes(c)).length, 0),
    selected.filter(s => s.uid === n.uid).length,
    selected.reduce((count, s) => count + imagery(n).filter(t => imagery(s).includes(t)).length, 0),
  ];
  while (selected.length < 8 && remaining.length) {
    remaining.sort((a, b) => compareRank(a.rank, b.rank) || compareRank(novelty(b), novelty(a)) || seededOrder(seed, a.logicalId) - seededOrder(seed, b.logicalId) || a.logicalId.localeCompare(b.logicalId));
    selected.push(remaining.shift());
  }
  return selected;
}

export function queryNames(candidates, input = {}, dictionary = {}, options = {}) {
  const query = { surname: '', length: '2', collection: '', include: '', exclude: '', gender: '', style: '', meaning: '', elements: [], elementMode: 'any', surnamePinyin: '', avoidRepeated: true, avoidHomophones: true, ...input };
  for (const key of ['surname', 'include', 'exclude', 'surnamePinyin']) query[key] = String(query[key] || '').trim();
  query.length = String(query.length);
  query.elements = [...new Set(query.elements)].sort();
  query.includePosition = query.include ? String(query.includePosition || '') : '';
  const errors = validateNamingQuery(query);
  const override = surnameOverride(query, dictionary), pronunciationError = override.error;
  if (pronunciationError) errors.push(pronunciationError);
  if (errors.length) return { results: [], groups: { recommended: [], inspiration: [] }, batches: { recommended: [], inspiration: [] }, errors, query, queryKey: null };
  const queryKey = JSON.stringify([query.surname, query.length, query.gender, query.style, query.meaning, query.collection, query.theme || '', query.includePosition ? query.include : letters(query.include).sort().join(''), query.includePosition, [...new Set(letters(query.exclude))].sort().join(''), query.elements, query.elements.length ? query.elementMode : '', override.syllables ? [override.syllables, override.tones] : '', query.avoidRepeated, query.avoidHomophones]);
  const expanded = String(query.length) === '1' ? expandSingles(candidates) : candidates;
  const seen = new Set();
  const results = [...expanded].sort((a, b) => a.editorOrder - b.editorOrder || a.candidateId.localeCompare(b.candidateId)).filter(n => {
    if (seen.has(n.name)) return false;
    if (query.collection && n.collection !== query.collection || query.theme && n.theme !== query.theme) return false;
    if (!containsRequired(n.name, query.include, query.includePosition)) return false;
    if (letters(query.exclude).some(c => n.name.includes(c))) return false;
    if (!matchesElements(n, query, dictionary)) return false;
    seen.add(n.name); return true;
  }).map(n => {
    const preferences = preferenceAnalysis(n, query);
    const complete = preferences.every(p => p.status === 'matched');
    const gender = preferences.find(p => p.key === 'gender');
    const pronunciation = analysePronunciation(n, query, dictionary), reminder = surnameReminder(n, query, pronunciation);
    const rank = [Number(complete), gender?.status === 'matched' ? 2 : gender?.status === 'compatible' ? 1 : 0, preferences.filter(p => p.key !== 'gender' && p.status === 'matched').length, -Number(reminder.attention)];
    return { ...n, logicalId: n.single ? `single:${n.name}` : n.candidateId, fullName: query.surname + n.name, complete, preferences, rank, surnameReminder: reminder, matches: preferences.filter(p => p.status === 'matched').map(p => p.label), pronunciation, characterInfo: letters(n.name).map(char => ({ char, ...(dictionary.characters?.[char] || { element: { value: null, status: 'unknown', reason: '尚未完成分类。' } }) })) };
  }).sort((a, b) => compareRank(a.rank, b.rank) || a.editorOrder - b.editorOrder || a.candidateId.localeCompare(b.candidateId));
  const groups = { recommended: results.filter(n => n.complete), inspiration: results.filter(n => !n.complete) };
  return { results, groups, batches: Object.fromEntries(Object.entries(groups).map(([key, group]) => [key, pickBatch(group, options.seed ?? 'catalog', options.seen?.[key])])), errors, query, queryKey, ruleVersion: 'preference-ranking-v2.1' };
}

function compareRank(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return b[i] - a[i];
  return 0;
}

// The old public filter boundary remains usable by existing callers.
export function filterNames(candidates, input = {}, dictionary = {}) {
  const adapted = candidates.map((n, index) => n.candidateId ? n : {
    ...n,
    candidateId: n.id || `legacy:${n.uid || 'unknown'}:${n.name}`,
    editorOrder: index,
    // Only v1 callers keep their already published single-letter behavior.
    // New v2 data must provide explicitly reviewed singles in the build input.
    singles: [...new Set(letters(n.name))].map(name => ({ name, legacy: true })),
  });
  return queryNames(adapted, input, dictionary).results;
}

// Each preview starts at the same successful query and consumes no round state.
export function previewNamingChanges(candidates, input, dictionary = {}) {
  const current = queryNames(candidates, input, dictionary);
  if (current.errors.length || current.groups.recommended.length) return [];
  const { query } = current;
  const trial = (key, label) => {
    if (!query[key]?.length) return null;
    const changed = { ...query, [key]: key === 'elements' ? [] : '' };
    const result = queryNames(candidates, changed, dictionary);
    const total = result.groups.recommended.length;
    return !result.errors.length && total > 0 ? { key, label, query: changed, total, increase: total } : null;
  };
  const preferences = [['gender', '性别倾向改为不限'], ['style', '风格改为不限'], ['meaning', '寓意改为不限']].map(([k, l]) => trial(k, l)).filter(Boolean);
  return preferences.length ? preferences : [['collection', '不限诗集'], ['elements', '暂不限制五行（取消全部已选元素）']].map(([k, l]) => trial(k, l)).filter(Boolean);
}
