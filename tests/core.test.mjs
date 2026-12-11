import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { filterNames, packMeta, matchesMeta, validateCharacter, splitClauses, parsePosting, favoriteKey, COLLECTIONS } from '../site/src/lib/core.js';
import * as OpenCC from 'opencc-js/t2cn';
const simplify = OpenCC.Converter({from:'t',to:'cn'});
const root=path.resolve(import.meta.dirname,'..');
const dir=path.join(root,'site/public/data');
const m=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json')));
const names=JSON.parse(fs.readFileSync(path.join(dir,'names.json')));
const readPoem=id=>JSON.parse(fs.readFileSync(path.join(dir,`poems/${Math.floor(id/m.poemSize)}.json`)))[id%m.poemSize];

test('single Han character validation handles whitespace and supplementary characters',()=>{
  for(const v of ['月',' 風 ','𠮷'])assert.equal(validateCharacter(v),true);
  for(const v of ['','明月','a','1','🌸','月a'])assert.equal(validateCharacter(v),false);
});
test('metadata retains every matching position, exact length, and collection',()=>{
  const meta=packMeta('花月花月花','花',2);
  for(const position of ['1','3','5'])assert.equal(matchesMeta(meta,{position,length:'5',collection:'tang'}),true);
  for(const filters of [{position:'2'},{position:'7'},{length:'7'},{collection:'ci'}])assert.equal(matchesMeta(meta,filters),false);
});
test('clauses do not join across punctuation or accept missing-character artifacts',()=>{
  assert.deepEqual(splitClauses('「明月松间照，清泉石上流。」松□不入。'),['明月松间照','清泉石上流']);
});
test('naming filters intersect, single-character names keep provenance',()=>{
  const results=filterNames(names,{surname:'陈',include:'清',exclude:'浅'});
  assert.ok(results.length>0); for(const n of results){assert.ok(n.fullName.startsWith('陈'));assert.ok(n.name.includes('清'));assert.ok(!n.name.includes('浅'));}
  const single=filterNames(names,{length:'1',include:'清'}); assert.equal(single.length,1);assert.equal(single[0].name,'清');assert.ok(single[0].poemId>=0);
  assert.equal(filterNames(names,{include:'龘'}).length,0);
});
test('every naming candidate is verified against the exact unmodified source record',()=>{
  assert.equal(names.length,m.namingCandidates);
  for(const name of names){
    const poem=readPoem(name.poemId), source=JSON.parse(fs.readFileSync(path.join(root,name.path)))[name.record];
    assert.ok((source.paragraphs||source.content).includes(name.original),name.name);
    assert.ok(poem.paragraphs.includes(name.quote),name.name);
    assert.equal(simplify(name.original),name.quote);
    assert.ok(Array.from(name.name).every(c=>name.quote.includes(c)));
    assert.equal(poem.uid,name.uid);assert.equal(poem.author,name.author);assert.equal(poem.collection,name.collection);
  }
});
test('data totals account for every input and include non-numeric Song ci suffix',()=>{
  assert.equal(m.input,m.poems+m.skipped+m.duplicates);assert.equal(m.collections.length,5);
  assert.equal(m.collections.find(c=>c.id==='ci').input,21053);
  assert.ok(m.bytes<850*1024*1024);assert.ok(m.lines>2000000);
});
test('full moon index equals an independent scan of every generated line',()=>{
  const file=fs.readFileSync(path.join(dir,'chars/6708.bin'));
  const {ids,metas}=parsePosting(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength));
  const actual=new Set(ids), expected=new Set();let offset=0;
  const samples=new Map();for(let i=0;i<ids.length;i+=Math.max(1,Math.floor(ids.length/100)))samples.set(ids[i],metas[i]);
  for(let shard=0;offset<m.lines;shard++){
    const lines=JSON.parse(fs.readFileSync(path.join(dir,`lines/${shard}.json`)));
    lines.forEach(([text,poemId],j)=>{
      const id=offset+j;if(text.includes('月'))expected.add(id);
      if(samples.has(id)){
        const meta=samples.get(id),poem=readPoem(poemId);
        assert.equal((meta>>9)&7,COLLECTIONS.find(c=>c.id===poem.collection).source);
        for(let p=1;p<=7;p++)assert.equal(matchesMeta(meta,{position:String(p)}),Array.from(text)[p-1]==='月');
        assert.equal(matchesMeta(meta,{length:'5'}),Array.from(text).length===5);
        assert.equal(matchesMeta(meta,{length:'7'}),Array.from(text).length===7);
      }
    });offset+=lines.length;
  }
  assert.equal(actual.size,ids.length,'one index entry per line, repeated character does not duplicate it');assert.deepEqual(actual,expected);
});
test('invalid binary index is rejected',()=>assert.throws(()=>parsePosting(new ArrayBuffer(5))));

test('favorite identity survives rebuild ordering changes and distinguishes different poems',()=>{
  const before={id:12,uid:'stable-poem'},after={id:99,uid:'stable-poem'},other={id:12,uid:'other-poem'};
  assert.equal(favoriteKey('line',before,'清泉石上流'),favoriteKey('line',after,'清泉石上流'));
  assert.notEqual(favoriteKey('line',before,'清泉石上流'),favoriteKey('line',other,'清泉石上流'));
});
