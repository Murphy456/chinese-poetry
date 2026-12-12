import { gzipSync } from 'node:zlib';import os from 'node:os';let ready=0,bytes=0,requests=0;
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'../dist');
const output=path.resolve(import.meta.dirname,'../test-results');fs.mkdirSync(output,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.bin':'application/octet-stream','.txt':'text/plain'};
const server=createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(!url.pathname.startsWith('/chinese-poetry-tools/')){res.writeHead(404).end();return;}
  let file=path.resolve(root,'.'+decodeURIComponent(url.pathname.slice('/chinese-poetry-tools'.length)));
  if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403).end();return;}
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');const body=gzipSync(fs.readFileSync(file));res.setHeader('Content-Encoding','gzip');bytes+=body.length;requests++;const now=performance.now();ready=Math.max(ready,now+100+req.url.length/250)+body.length/1250;setTimeout(()=>res.end(body),ready-now);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}/chinese-poetry-tools/`;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
const report={browser:browser.version(),cpu:os.cpus()[0]?.model,mem:os.totalmem(),runs:{}};
try {
for(const [word,group] of Object.entries({'月':'lines','明月':'lines','清安':'lines','松间照':'lines','李白':'people','山居秋暝':'titles'})){
 const runs=report.runs[word]=[];
 for(let i=0;i<5;i++){
  const context=await browser.newContext();
  const p=await context.newPage();p.on('pageerror',e=>console.log(e.message));
  await p.goto(base+'search/');
  await p.fill('#lookup [name=q]',word);
  for(const state of ['cold','warm']){
    requests=bytes=0;
    const ms=await p.evaluate(async group=>{
      const start=performance.now();
      document.querySelector('#lookup').requestSubmit();
      while(!document.querySelector('[data-group="'+group+'"] a')?.textContent.trim()){
        if(performance.now()-start>12500)return null;
        await new Promise(requestAnimationFrame);
      }
      await new Promise(requestAnimationFrame);
      return Math.ceil(performance.now()-start);
    },group);
    runs.push({state,ms,requests,bytes});
    if(ms===null)console.log((await p.innerText('body')).slice(-260));
  }
  await context.close();
 }
 console.log(word,runs.map(r=>r.ms),runs[0]);
 fs.writeFileSync(path.join(output,'search-perf.json'),JSON.stringify(report,null,2));
}
for(const runs of Object.values(report.runs))for(const [state,max] of [['cold',3000],['warm',1000]]){
 const values=runs.filter(r=>r.state===state).map(r=>r.ms);
 assert.ok(!values.includes(null)&&values.sort((a,b)=>a-b)[2]<=max);
}
}finally{await browser.close();server.close()}
