import { queryNames } from '../../site/src/tools/naming/query.js';
import { GENDERS, STYLES, MEANINGS } from '../../site/src/tools/naming/catalog.js';

export function namingCoverage(candidates, dictionary) {
  const sets = { double: candidates, single: [...new Map(candidates.flatMap(n => n.singles).map(n => [n.name, n])).values()] };
  const dimensions = { genders: GENDERS, styles: STYLES, meanings: MEANINGS };
  const labels = Object.fromEntries(Object.entries(sets).map(([kind, rows]) => [kind, {
    total: rows.length,
    dimensions: Object.fromEntries(Object.entries(dimensions).map(([field, choices]) => [field, {
      tags: Object.fromEntries(Object.keys(choices).filter(Boolean).map(tag => [tag, rows.filter(n => n[field].includes(tag)).length])),
      states: Object.fromEntries(['reviewed', 'unknown', 'disputed'].map(status => [status, rows.filter(n => n.labelEvidence[field].status === status).length])),
    }])),
  }]));
  const combinations = [];
  for (const length of ['1', '2']) for (const gender of Object.keys(GENDERS).filter(Boolean)) for (const style of Object.keys(STYLES)) for (const meaning of Object.keys(MEANINGS)) {
    const found = queryNames(candidates, { length, gender, style, meaning }, dictionary);
    combinations.push({ length, gender, style, meaning, recommended: found.groups.recommended.length, inspiration: found.groups.inspiration.length });
  }
  return { version: 'preference-labels-v2.2', reviewKind: 'ai-editorial', labels, combinations };
}
