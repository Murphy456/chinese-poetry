import test from 'node:test';
import assert from 'node:assert/strict';
import { normalize, locate } from '../site/src/tools/search/text.js';
test('find continuous text with boundaries, overlaps and Unicode positions',()=>{
  assert.equal(normalize(' 明月松间照，清泉石上流。 '),'明月松间照清泉石上流');
  for(const s of ['','。','明□月','月'.repeat(51)]) assert.throws(()=>normalize(s));
  assert.equal(normalize('𠮷'.repeat(50)).length,100);
  assert.deepEqual(locate('𠮷清。\n安清安','清安'),[{start:1,end:5,cross:true},{start:5,end:7,cross:false}]);
  assert.equal(locate('明[月]','明月').length,0);
  assert.equal(locate('山山山','山山').length,2);
});
import {query} from '../site/src/tools/search/index.js';
test('author identity, dynasty and collection filters intersect and pagination stays in scope',()=>{
 const meta=new DataView(new ArrayBuffer(4*25));
 for(let i=0;i<25;i++){
  meta.setUint16(4*i,Number(i===24),true);meta.setUint8(4*i+2,i===24?3:2);
 }
 const authors=[['同名','唐'],['同名','宋']];
 const find=params=>query({word:'同名',type:'people',...params},meta,authors,[]);
 assert.equal(find({}).people.total,2);
 assert.equal(find({era:'唐'}).people.items[0].count,24);
 assert.equal(find({era:'唐',collection:'song'}).people.total,0);
 const more=find({type:'works',author:JSON.stringify(authors[0]),word:'',page:2});
 assert.deepEqual(more.works.items,[20,21,22,23]);
});
