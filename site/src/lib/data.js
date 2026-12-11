export const base = new URL(document.querySelector('meta[name="app-base"]').content, location.href);
const cache = new Map();
async function get(path, binary = false) {
  if (!cache.has(path)) cache.set(path, fetch(new URL(`data/${path}`, base)).then(async response => {
    if (response.status === 404 && binary) return new ArrayBuffer(4);
    if (!response.ok) throw new Error('诗词数据暂时没有加载成功，请检查网络后重试。');
    return binary ? response.arrayBuffer() : response.json();
  }).catch(error => { cache.delete(path); throw error; }));
  const result = cache.get(path);
  if (cache.size > 60) { const oldest = cache.keys().next().value; if (oldest !== path && oldest !== 'manifest.json' && oldest !== 'names.json') cache.delete(oldest); else { const next = [...cache.keys()].find(k => k !== path && k !== 'manifest.json' && k !== 'names.json'); if (next) cache.delete(next); } }
  return result;
}
export const manifest = () => get('manifest.json');
export const names = () => get('names.json');
export const namingDictionary = () => get('naming-dictionary.json');
export async function poemById(id) {
  const m = await manifest();
  const rows = await get(`poems/${Math.floor(id/m.poemSize)}.json`);
  return rows[id % m.poemSize];
}
export async function linesByIds(ids) {
  const m = await manifest();
  const chunks = [...new Set(ids.map(id => Math.floor(id/m.lineSize)))];
  const byChunk = new Map();
  // Limit parallel requests so a page of dispersed matches does not swamp a mobile connection.
  for (let i = 0; i < chunks.length; i += 6) await Promise.all(chunks.slice(i,i+6).map(async n => byChunk.set(n, await get(`lines/${n}.json`))));
  return ids.map(id => { const [text, poemId] = byChunk.get(Math.floor(id/m.lineSize))[id % m.lineSize]; return { id, text, poemId }; });
}
let worker;
const pending = new Map(); let sequence = 0;
export async function searchCharacter(char, filters) {
  if (!worker) {
    worker = new Worker(new URL('./search-worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => { const promise = pending.get(data.id); if (promise) { pending.delete(data.id); data.error ? promise.reject(new Error(data.error)) : promise.resolve(data.ids); } };
    worker.onerror = () => { for (const promise of pending.values()) promise.reject(new Error('检索暂时未能运行，请刷新后重试。')); pending.clear(); worker.terminate(); worker = null; };
  }
  const id = ++sequence;
  return new Promise((resolve,reject) => { pending.set(id, { resolve,reject }); worker.postMessage({ id, char, filters, base: String(base) }); });
}
