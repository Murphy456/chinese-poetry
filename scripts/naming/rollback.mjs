import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
export function rollbackBatch(input, records, batch) {
  const result = structuredClone(input);
  const entries = records.filter(r => r.batch === batch && (r.decision === 'keep' || r.before));
  for (const row of [...entries].reverse()) {
    if (row.parentName) {
      const parent = result.candidates.find(n => n.name === row.parentName);
      if (parent) parent.singles = parent.singles.filter(s => s.sourceId !== row.sourceId);
    } else if (row.before) {
      const i = result.candidates.findIndex(n => n.id === row.before.id);
      if (i >= 0) result.candidates[i] = structuredClone(row.before);
    } else result.candidates = result.candidates.filter(n => n.sourceId !== row.sourceId);
  }
  return result;
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => v.startsWith('--') ? [...a, [v.slice(2), all[i + 1]]] : a, []));
  if (!args.batch || !args.output) throw new Error('请提供 --batch 和 --output');
  const input = JSON.parse(fs.readFileSync('site/src/data/naming/candidates.json'));
  const { records } = JSON.parse(fs.readFileSync('docs/verification/naming-v2-2/reviews.json'));
  if (!records.some(r => r.batch === args.batch)) throw new Error('未知批次');
  fs.writeFileSync(args.output, JSON.stringify(rollbackBatch(input, records, args.batch), null, 2) + '\n');
  console.log('已输出撤回后的目录，请检查后按正常审核和构建流程使用。');
}
