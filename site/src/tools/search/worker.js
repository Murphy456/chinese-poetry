import {query} from './index.js';
const cache=new Map();
async function load(url,hash,signal){
  if(cache.has(hash))return cache.get(hash);
  const res=await fetch(url,{signal});
  if(!res.ok)throw Error('检索数据暂时不可用');
  const bytes=await res.arrayBuffer();
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  if(Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')!==hash)throw Error('索引已更新，请刷新');
  const value=url.pathname.endsWith('.bin')?new DataView(bytes):JSON.parse(new TextDecoder().decode(bytes));
  if(cache.size>65)cache.delete(cache.keys().next().value);
  cache.set(hash,value);
  return value;
}
self.onmessage=async ({data:{base,params,id,manifest}})=>{
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),8500);
  try{
    const read=(name,hash)=>load(new URL('data/search/'+name+'?v='+manifest.revision,base),hash,controller.signal);
    const {meta:m,authors:a,counts:c}=manifest.search;
    const [meta,authors,counts]=await Promise.all([read('meta.bin',m),read('authors.json',a),read('counts.json',c)]);
    if(meta.byteLength!==manifest.poems*4)throw Error('作品目录不完整');
    const chars=Array.from(params.word,c=>c.codePointAt(0).toString(16));
    const views=new Map();
    let error='';
    try{
      if(chars.every(c=>counts[c]))await Promise.all([...new Set(chars)].map(async c=>{
        const [rows,hash]=counts[c];
        const v=await read(c+'.bin',hash);
        if(v.byteLength!==rows*5)throw Error('检索文件不完整');
        views.set(c,v);
      }));
    }catch(e){error=e.message;controller.abort()}
    const lists=views.size&&!error?chars.map(c=>views.get(c)):[];
    self.postMessage({id,result:query(params,meta,authors,lists),error});
  }catch(e){self.postMessage({id,error:e.message})}
  finally{clearTimeout(timer)}
};
