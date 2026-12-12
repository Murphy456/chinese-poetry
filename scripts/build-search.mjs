// Build separately from the in-memory Feihua postings to keep peak memory bounded.
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {positions,han,bucket} from '../site/src/tools/search/text.js';
const data=path.resolve('site/public/data'), out=path.join(data,'search');
const manifest=JSON.parse(fs.readFileSync(path.join(data,'manifest.json')));
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out);
const write=(name,obj)=>fs.writeFileSync(path.join(out,name),Buffer.isBuffer(obj)?obj:JSON.stringify(obj));
const authors=[], byAuthor=new Map(), keys=Array.from({length:1024},()=>({}));
const postings=new Map(), meta=Buffer.alloc(manifest.poems*4);
function index(text,id,title) {
  const {chars,offsets}=positions(text);
  if(chars.length>=4096 || id>=524288) throw Error('Search format capacity exceeded');
  for(let i=0;i<chars.length;i++){
    const c=chars[i]; if(!han.test(c))continue;
    if(!postings.has(c))postings.set(c,[]);
    const code=id*8192+(title?4096:0)+i;
    const flags=(i && offsets[i]!==offsets[i-1]+1?1:0) | (i===chars.length-1?2:0);
    postings.get(c).push(code*4+flags);
  }
}
for(let n=0;n*manifest.poemSize<manifest.poems;n++){
  const poems=JSON.parse(fs.readFileSync(path.join(data,'poems',n+'.json')));
  for(const p of poems){
    const {id,uid,author,era,collection}=p;
    const key=JSON.stringify([author,author==='佚名'?collection:era]);
    if(!byAuthor.has(key)){byAuthor.set(key,authors.length);authors.push(JSON.parse(key))}
    const authorId=byAuthor.get(key);
    if(authorId>=65536)throw Error('Too many authors');
    meta.writeUInt16LE(authorId,id*4);
    meta[id*4+2]=manifest.collections.findIndex(c=>c.id===collection);
    meta[id*4+3]=+!!p.preferred;
    if(keys[bucket(uid)][uid]!=null)throw Error('Duplicate UID');
    keys[bucket(uid)][uid]=id;
    index(p.paragraphs.join('\n'),id,false);
    if(!p.untitled) index(p.title,id,true);
  }
}
write('authors.json',authors);write('meta.bin',meta);
keys.forEach((map,i)=>write('uid'+i+'.json',map));
const digest=b=>createHash('sha256').update(b).digest('hex');
const counts={};
for(const [char,rows] of postings) {
  const bin=Buffer.alloc(rows.length*5);
  rows.forEach((v,i)=>{bin.writeUInt32LE(Math.floor(v/4),5*i);bin[5*i+4]=v%4});
  const hex=char.codePointAt(0).toString(16);
  counts[hex]=[rows.length,digest(bin)];
  write(hex+'.bin',bin);
}
write('counts.json',counts);
manifest.version=2;
manifest.search={version:1,meta:digest(meta),authors:digest(JSON.stringify(authors)),counts:digest(JSON.stringify(counts))};
let bytes=0,files=0;
for(const item of fs.readdirSync(data,{recursive:true,withFileTypes:true})){
  if(item.isFile()){files++; bytes+=fs.statSync(path.join(item.parentPath,item.name)).size}
}
fs.writeFileSync(path.join(data,'manifest.json'),JSON.stringify({...manifest,bytes,files}));
if(bytes>850*1024*1024)throw Error('Data exceeds static budget');
console.log({bytes,files,authors:authors.length,peakKiB:process.resourceUsage().maxRSS});
