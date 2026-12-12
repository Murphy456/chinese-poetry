import fs from 'node:fs';
import path from 'node:path';
import { popular, pageSize } from '../site/src/lib/feihua.js';

// Use the same sorted postings and credits as the full search. Keep poem bodies on demand.
export function firstPages(dir) {
  const cache = new Map();
  const read = file => {
    if (!cache.has(file)) cache.set(file, JSON.parse(fs.readFileSync(path.join(dir,file),'utf8')));
    return cache.get(file);
  };
  const { lineSize, poemSize, revision } = read('manifest.json');
  const pages = {};
  for (const char of popular) {
    const index = fs.readFileSync(path.join(dir,'chars',char.codePointAt(0).toString(16)+'.bin'));
    const total = index.readUInt32LE();
    const lines = [];
    for (let i=0; i<Math.min(pageSize,total); i++) {
      const id = index.readUInt32LE(4+i*4);
      const [text,poemId] = read(`lines/${Math.floor(id/lineSize)}.json`)[id%lineSize];
      const { uid, title, author, collection, path: file } = read(`poems/${Math.floor(poemId/poemSize)}.json`)[poemId%poemSize];
      lines.push({ text, poemId, poem: { uid, title, author, collection, path:file } });
    }
    pages[char] = { total, lines };
  }
  return { revision, pages };
}
