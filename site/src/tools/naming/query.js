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

function preferenceMatches(name, query) {
  const matches = [];
  if (query.gender && name.genders?.includes(query.gender)) matches.push(GENDERS[query.gender]);
  if (query.style && name.styles?.includes(query.style)) matches.push(STYLES[query.style]);
  if (query.meaning && name.meanings?.includes(query.meaning)) matches.push(MEANINGS[query.meaning]);
  return matches;
}

function matchesElements(name, query, dictionary) {
  if (!query.elements?.length) return true;
  const actual = new Set(letters(name.name).map(c => dictionary.characters?.[c]?.element).filter(e => e?.status === 'reviewed' && e.value).map(e => e.value));
  return query.elementMode === 'all' ? query.elements.every(e => actual.has(e)) : query.elements.some(e => actual.has(e));
}

export function queryNames(candidates, input = {}, dictionary = {}) {
  const query = { surname: '', length: '2', collection: '', include: '', exclude: '', ...input };
  const errors = validateNamingQuery(query);
  const pronunciationError = surnameOverride(query, dictionary).error;
  if (pronunciationError) errors.push(pronunciationError);
  if (errors.length) return { results: [], errors, query };
  const expanded = String(query.length) === '1' ? expandSingles(candidates) : candidates;
  const seen = new Set();
  const results = expanded.filter(n => {
    if (seen.has(n.name)) return false;
    if (query.collection && n.collection !== query.collection || query.theme && n.theme !== query.theme) return false;
    if (!containsRequired(n.name, query.include, query.includePosition)) return false;
    if (letters(query.exclude).some(c => n.name.includes(c))) return false;
    if (!matchesElements(n, query, dictionary)) return false;
    seen.add(n.name); return true;
  }).map(n => ({ ...n, fullName: query.surname + n.name, matches: preferenceMatches(n, query), pronunciation: analysePronunciation(n, query, dictionary), characterInfo: letters(n.name).map(char => ({ char, ...(dictionary.characters?.[char] || { element: { value: null, status: 'unknown', reason: '尚未完成分类。' } }) })) }))
    .sort((a, b) => b.matches.length - a.matches.length || a.editorOrder - b.editorOrder || a.candidateId.localeCompare(b.candidateId));
  return { results, errors, query };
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
