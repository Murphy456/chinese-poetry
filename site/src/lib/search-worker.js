import { parsePosting, matchesMeta } from './core.js';
let cachedChar, cachedPosting;
self.onmessage = async ({ data: { id, char, filters, base } }) => {
  try {
    if (char !== cachedChar) {
      const response = await fetch(new URL(`data/chars/${char.codePointAt(0).toString(16)}.bin`, base));
      if (!response.ok && response.status !== 404) throw new Error('索引暂时没有加载成功，请检查网络后重试。');
      cachedPosting = parsePosting(response.status === 404 ? new ArrayBuffer(4) : await response.arrayBuffer()); cachedChar = char;
    }
    const ids = [];
    for (let i = 0; i < cachedPosting.ids.length; i++) if (matchesMeta(cachedPosting.metas[i], filters)) ids.push(cachedPosting.ids[i]);
    self.postMessage({ id, ids });
  } catch(error) { self.postMessage({ id, error: error.message }); }
};
