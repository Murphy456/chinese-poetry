import {base,poemById,manifest} from '../../lib/data.js';
import {simplifyChinese,withTimeout} from '../../lib/loading.js';
import {bucket, normalize} from './text.js';
let worker, sequence=0;
const pending=new Map();
function reset(){
  worker?.terminate();worker=null;
  for(const request of pending.values()) request.reject(Error('检索中断，请重试。'));
  pending.clear();
}
function ask(params,version,ms){
  if(!worker){
    worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
    worker.onmessage=({data})=>{
      const entry=pending.get(data.id);
      pending.delete(data.id);
      if(!entry)return;
      if(!data.result)entry.reject(Error(data.error));
      else entry.resolve({...data.result,error:data.error});
    };
    worker.onerror=worker.onmessageerror=reset;
  }
  const id=++sequence;
  const request=new Promise((resolve,reject)=>{
    pending.set(id,{resolve,reject});
    worker.postMessage({id,params,base:String(base),manifest:version});
  });
  return withTimeout(request,()=>{
    pending.delete(id);
    if(!pending.size)reset();
  },ms);
}
export async function byUid(uid){
  const m=await manifest();
  const res=await fetch(new URL('data/search/uid'+bucket(uid)+'.json?v='+m.revision,base));
  if(!res.ok)throw Error('作品目录暂时不可用');
  const id=(await res.json())[uid];
  if(Number.isInteger(id)){
    const poem=await poemById(id);
    if(poem?.uid===uid)return poem;
  }
  throw Error('此作品链接已失效，请重新查找。');
}
export function search(params){
  const start=performance.now();
  const remaining=()=>Math.max(1,11000-(performance.now()-start));
  const run=async()=>{
    const [word,version]=await Promise.all([params.q?simplifyChinese(normalize(params.q)):'',manifest()]);
    if(version.search?.version!==1||remaining()<=1)throw Error('请刷新后重试');
    if(!word && !params.author)throw Error('请输入诗句、作者或作品名。');
    const result=await ask({...params,word},version,remaining());
    await Promise.all(['lines','titles','works'].map(async kind=>{
      const group=result[kind];
      if(result.error){group.error=result.error;return}
      try{
        group.items=await withTimeout(Promise.all(group.items.map(poemById)),undefined,remaining());
      }catch{group.error='诗作暂时没有加载成功。'}
    }));
    return {...result,word};
  };
  return withTimeout(run(),undefined,11600);
}
