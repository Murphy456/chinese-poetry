export const COLLECTIONS = [
  { id: 'shijing', label: '诗经', era: '先秦', source: 0 },
  { id: 'chuci', label: '楚辞', era: '先秦', source: 1 },
  { id: 'tang', label: '唐诗', era: '唐', source: 2 },
  { id: 'song', label: '宋诗', era: '宋', source: 3 },
  { id: 'ci', label: '宋词', era: '宋', source: 4 },
];
export const THEMES = { nature: '山水自然', bright: '光明开阔', gentle: '温润雅致', calm: '从容安宁', character: '志向品格' };
export const HAN = /^\p{Script=Han}+$/u;
export function validateCharacter(value) {
  return Array.from(value.trim()).length === 1 && HAN.test(value.trim());
}
export function packMeta(text, char, source) {
  const chars = Array.from(text);
  let positions = 0;
  chars.slice(0, 7).forEach((c, i) => { if (c === char) positions |= 1 << i; });
  return positions | ((chars.length === 5 ? 1 : chars.length === 7 ? 2 : 0) << 7) | (source << 9);
}
export function matchesMeta(meta, { collection = '', length = '', position = '' } = {}) {
  if (collection && ((meta >> 9) & 7) !== COLLECTIONS.find(c => c.id === collection)?.source) return false;
  if (length && ((meta >> 7) & 3) !== (String(length) === '5' ? 1 : 2)) return false;
  if (position && !(meta & (1 << (Number(position) - 1)))) return false;
  return true;
}
export function filterNames(candidates, { surname = '', length = '2', theme = '', collection = '', include = '', exclude = '' } = {}) {
  const expanded = length === '1' ? candidates.flatMap(n => [...new Set(Array.from(n.name))].map(name => ({ ...n, name, id: `${n.id}-${name}`, single: true }))) : candidates;
  const seen = new Set();
  return expanded.filter(n => {
    if (seen.has(n.name)) return false;
    if (theme && n.theme !== theme || collection && n.collection !== collection) return false;
    if (include && !Array.from(include).every(c => n.name.includes(c))) return false;
    if (exclude && Array.from(exclude).some(c => n.name.includes(c))) return false;
    seen.add(n.name); return true;
  }).map(n => ({ ...n, fullName: surname + n.name }));
}
export function splitClauses(text) {
  return text.split(/[，。！？；：,.!?;:\n]/u).map(s => s.trim().replace(/^[「『“”」』\s]+|[「『“”」』\s]+$/gu, '')).filter(s => HAN.test(s) && Array.from(s).length >= 2);
}
export function parsePosting(buffer) {
  const view = new DataView(buffer);
  if (buffer.byteLength < 4) throw new Error('索引文件不完整');
  const count = view.getUint32(0, true);
  if (buffer.byteLength !== 4 + count * 6) throw new Error('索引文件不完整');
  const ids = new Uint32Array(count), metas = new Uint16Array(count);
  for (let i = 0; i < count; i++) { ids[i] = view.getUint32(4 + i * 4, true); metas[i] = view.getUint16(4 + count * 4 + i * 2, true); }
  return { ids, metas };
}
export function sourceURL(poem) {
  return `https://github.com/Murphy456/chinese-poetry/blob/${poem.revision || 'master'}/${poem.path.split('/').map(encodeURIComponent).join('/')}`;
}

export function favoriteKey(kind, poem, text) {
  return `${kind}:${poem.uid}:${text}`;
}
