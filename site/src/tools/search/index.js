import { COLLECTIONS } from '../../lib/core.js';
import {positions} from './text.js';

// Five bytes per occurrence. Keys are ordered by work, field, then code-point offset.
export function* matches(lists) {
  if (!lists.length || lists.some(b=>!b.byteLength)) return;
  const cursors=lists.map(()=>0);
  outer: for(let i=0;i<lists[0].byteLength;i+=5){
    const first=lists[0].getUint32(i,true);
    const start=first%4096;
    if(start+lists.length>4096)continue;
    let flags=lists[0].getUint8(i+4), cross=false;
    for(let j=1;j<lists.length;j++){
      const view=lists[j];
      while(cursors[j]<view.byteLength && view.getUint32(cursors[j],true)<first+j)cursors[j]+=5;
      if(cursors[j]>=view.byteLength)return;
      if(view.getUint32(cursors[j],true)!==first+j)continue outer;
      flags=view.getUint8(cursors[j]+4);
      if(flags&1)cross=true;
    }
    yield {id:Math.floor(first/8192),title:!!(first&4096),start,cross,exact:!start && !!(flags&2)};
  }
}
export function query({word,collection,era,author,only,type,page=1,omit},meta,authors,lists){
  const counts=new Map(), names=new Map(), lines=new Map(), titles=new Map();
  const authorId=id=>meta.getUint16(id*4,true);
  const preferred=id=>meta.getUint8(id*4+3);
  const keys=authors.map(a=>JSON.stringify(a));
  const accept=id=>{
    const c=COLLECTIONS[meta.getUint8(id*4+2)];
    return (!collection||collection===c.id)&&(!era||era===c.era)&&(!author||author===keys[authorId(id)]);
  };
  const byName=new Map();
  for(let i=0;i<authors.length;i++){
    const name=positions(authors[i][0]).chars.join('');
    if(word && name.includes(word))byName.set(i,name===word);
  }
  const works=new Set();
  for(let id=0;id<meta.byteLength/4;id++){
    const a=authorId(id);
    if(!byName.has(a)&&!author)continue;
    if(!accept(id))continue;
    if(byName.has(a)){
      counts.set(a,(counts.get(a)||0)+1);
      names.set(a,byName.get(a)?2:1);
    }
    if(!word && author && id!==omit)works.add(id);
  }
  for(const hit of matches(lists)){
    if(!accept(hit.id)||hit.id===omit)continue;
    if(hit.title)titles.set(hit.id,Math.max(titles.get(hit.id)||0,hit.exact?2:1));
    else if(!only||!hit.cross)lines.set(hit.id,Math.max(lines.get(hit.id)||0,hit.cross?1:2));
  }
  if(type==='works'&&word)for(const id of [...lines.keys(),...titles.keys()])works.add(id);
  const sorted=map=>[...map.keys()].sort((a,b)=>map.get(b)-map.get(a)||preferred(b)-preferred(a)||a-b);
  const aggregate=new Map([...works].map(id=>[id,Math.max(lines.get(id)||0,titles.get(id)||0)]));
  const category=(kind,items)=>{
    const total=items.length;
    const n=type==='all'?3:20;
    const current=Math.max(1,Math.min(Math.ceil(total/n),Number(page)||1));
    return {total,current,items:type===kind||type==='all'?items.slice((current-1)*n,current*n):[]};
  };
  const people=[...names.keys()].sort((a,b)=>names.get(b)-names.get(a)||a-b)
    .map(a=>({key:keys[a],count:counts.get(a)}));
  const ids=new Set([...lines.keys(),...titles.keys()]);
  const options=new Set([...names.keys(),...Array.from(ids,authorId)]);
  return {lines:category('lines',sorted(lines)),titles:category('titles',sorted(titles)),
    people:category('people',people),works:category('works',sorted(aggregate)),
    options:Array.from(options,a=>keys[a])};
}
