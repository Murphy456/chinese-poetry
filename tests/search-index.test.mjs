import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {matches} from '../site/src/tools/search/index.js';
const dir='site/public/data/';
const read=name=>JSON.parse(fs.readFileSync(dir+name+'.json'));
const words={'清安':[15,8,15],'松间照':[1,1,1],'明月':[4778,4754,4887],'照清泉':[2,1,2],'明月松间照清泉石上流':[1,0,1],'月':[57038,57038,62528]};
test('full corpus search returns exactly the independent original positions and boundaries',()=>{
  const records=new Map();
  for(const word of Object.keys(words)){
    const lists=Array.from(word,c=>{
      const b=fs.readFileSync(dir+'search/'+c.codePointAt(0).toString(16)+'.bin');
      return new DataView(b.buffer,b.byteOffset,b.byteLength);
    });
    const hits=[...matches(lists)].filter(h=>!h.title);
    assert.deepEqual([new Set(hits.map(h=>h.id)).size,new Set(hits.filter(h=>!h.cross).map(h=>h.id)).size,hits.length],words[word]);
    for(const h of hits)records.set([word,h.id,h.start].join(),h.cross);
  }
  const m=read('manifest');
  const seen=new Set();
  for(let i=0;i*m.poemSize<m.poems;i++){
    for(const p of read('poems/'+i)){
      assert.equal(readUid(p.uid),p.id);
      assert.ok(!seen.has(p.uid));seen.add(p.uid);
      const raw=p.paragraphs.join('\n'),plain=raw.replace(/[，。！？；：,.!?;:\s]/gu,'');
      for(const word of Object.keys(words)){
        for(let j=plain.indexOf(word);j!==-1;j=plain.indexOf(word,j+1)){
          const k=[word,p.id,Array.from(plain.slice(0,j)).length].join();
          const cross=!new RegExp('^(?:[，。！？；：,.!?;:\\s]*[^，。！？；：,.!?;:\\s]){'+Array.from(plain.slice(0,j)).length+'}[，。！？；：,.!?;:\\s]*'+word,'u').test(raw);
          assert.equal(records.get(k),cross,k);
          records.delete(k);
        }
      }
    }
  }
  assert.equal(records.size,0);assert.equal(seen.size,m.poems);
});
import {bucket} from '../site/src/tools/search/text.js';
const maps=[];
function readUid(key){const i=bucket(key);return (maps[i]??=read('search/uid'+i))[key]}
