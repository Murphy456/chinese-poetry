import { queryNames } from '../../site/src/tools/naming/query.js';
import { GENDERS, STYLES, MEANINGS } from '../../site/src/tools/naming/catalog.js';

export const scenarios = [
  { id: '1', length: '1', gender: 'masculine', style: 'elegant', meaning: 'peace' },
  { id: '2', length: '1', gender: 'feminine', style: 'elegant', meaning: 'peace' },
  { id: '3a', length: '1', elements: ['metal'] },
  { id: '3b', length: '1', elements: ['earth'] },
  { id: '4', length: '2', gender: 'feminine', style: 'elegant', meaning: 'peace' },
  { id: '5', length: '2', gender: 'feminine', style: 'elegant', meaning: 'peace', include: '清' },
  { id: '6', length: '2', gender: 'feminine', style: 'elegant', meaning: 'peace', collection: 'tang' },
];
export function snapshot(candidates, dictionary) {
  const run = query => {
    const r = queryNames(candidates, query, dictionary);
    if (r.errors.length) throw new Error(r.errors.join(' '));
    return { query, hard: r.results.length, names: r.groups.recommended.map(n => n.name).sort(), inspiration: r.groups.inspiration.length };
  };
  const combinations = [];
  for (const length of ['1', '2']) for (const gender of Object.keys(GENDERS).filter(Boolean)) for (const style of Object.keys(STYLES)) for (const meaning of Object.keys(MEANINGS)) {
    const query = { length, gender, style, meaning };
    combinations.push({ id: [length, gender, style, meaning].join('/'), ...run(query) });
  }
  return { combinations, scenarios: scenarios.map(({ id, ...query }) => ({ id, ...run(query) })) };
}
export function compare(before, after, targetIds = new Set(before.combinations.filter(r => new Set(r.names).size <= 3).map(r => r.id))) {
  const next = new Map(after.combinations.map(row => [row.id, row]));
  if (next.size !== before.combinations.length) throw new Error('对照组合不一致');
  const rows = before.combinations.map(old => {
    const row = next.get(old.id);
    if (!row) throw new Error('缺失组合 ' + old.id);
    const a = new Set(old.names), b = new Set(row.names);
    return { id: old.id, query: old.query, before: [...a], after: [...b], added: [...b].filter(n => !a.has(n)), removed: [...a].filter(n => !b.has(n)), net: b.size - a.size, target: targetIds.has(old.id), stillEmpty: !a.size && !b.size, newlyEmpty: Boolean(a.size && !b.size) };
  });
  const improved = rows.filter(r => r.target && r.net > 0);
  return { rows, summary: Object.fromEntries(['1', '2'].map(length => {
    const set = rows.filter(r => r.query.length === length);
    return [length, { improved: set.filter(r => r.net > 0).length, unchanged: set.filter(r => r.net === 0).length, decreased: set.filter(r => r.net < 0).length, stillEmpty: set.filter(r => r.stillEmpty).length, newlyEmpty: set.filter(r => r.newlyEmpty).length, targetImproved: improved.filter(r => r.query.length === length).length }];
  })), targetCount: rows.filter(r => r.target).length, passed: improved.length >= 10 && ['1', '2'].every(l => improved.some(r => r.query.length === l)) };
}
