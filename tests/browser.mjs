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
  if(!url.pathname.startsWith('/chinese-poetry/')){res.writeHead(404).end();return;}
  let file=path.resolve(root,'.'+decodeURIComponent(url.pathname.slice('/chinese-poetry'.length)));
  if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403).end();return;}
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}/chinese-poetry/`;
let browser, activePage;
try{
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:1280,height:900},permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage(); activePage=page;const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);await page.locator('#home-stats strong').first().waitFor();
  const requests=await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>r.name));assert.equal(requests.filter(p=>p.includes('/data/')).length,1,'home only loads manifest');
  await page.screenshot({path:path.join(output,'home-1280.png'),fullPage:true});
  await page.goto(base+'naming/');await page.locator('.name-card').first().waitFor();
  await page.getByPlaceholder('例如：陈').fill('陈');await page.locator('input[name=include]').fill('清');await page.getByRole('button',{name:'寻找名字'}).click();
  await page.waitForFunction(()=>document.querySelector('.name-card h3')?.textContent.startsWith('陈')&&document.querySelector('.name-card h3')?.textContent.includes('清'));
  await page.getByRole('button',{name:'复制',exact:true}).first().click();assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).includes('陈清'));
  await page.getByRole('button',{name:'收藏',exact:true}).first().click();assert.equal(await page.locator('.favorite-count').innerText(),'1');
  await page.reload();await page.locator('.name-card').first().waitFor();assert.equal(await page.locator('.favorite-count').innerText(),'1');
  assert.ok((await page.locator('.extraction').first().innerText()).includes('取字'));
  await page.getByRole('button',{name:/查看原作/}).first().click();await page.locator('.poem-text').waitFor();
  await page.getByText('对照仓库原文',{exact:true}).click();assert.ok((await page.locator('.original p').allTextContents()).length>0);await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog').isVisible(),false);
  await page.locator('#open-favorites').click();await page.getByRole('button',{name:'移除',exact:true}).first().click();await page.keyboard.press('Escape');assert.equal(await page.locator('#open-favorites').evaluate(e=>e===document.activeElement),true,'favorite refresh restores focus to its opener');
  await page.locator('input[name=include]').fill('清');await page.locator('input[name=exclude]').fill('清');await page.getByRole('button',{name:'寻找名字'}).click();await page.getByText('暂时没有这样的组合').waitFor();
  await page.getByRole('button',{name:'重置条件'}).click();await page.locator('.name-card').first().waitFor();
  await page.goto(base+'feihua/');await page.locator('.line-card').first().waitFor();assert.equal(await page.locator('.line-card').count(),20);
  assert.ok((await page.locator('.line-content h3').allTextContents()).every(s=>s.includes('月')));
  await page.locator('select[name=collection]').selectOption('tang');await page.locator('select[name=length]').selectOption('5');await page.locator('select[name=position]').selectOption('1');
  await page.waitForFunction(()=>document.querySelectorAll('.line-card').length>0&&[...document.querySelectorAll('.line-content h3')].every(e=>Array.from(e.textContent).length===5&&e.textContent.startsWith('月')));
  await page.getByRole('button',{name:'下一页 →'}).click();await page.getByText('第 2 /',{exact:false}).waitFor();assert.ok((await page.locator('.line-content h3').allTextContents()).every(s=>s.startsWith('月')&&Array.from(s).length===5));
  await page.locator('#char-input').fill('明月');await page.getByRole('button',{name:'以字寻诗'}).click();await page.getByText('请输入一个汉字，例如「月」。').waitFor();
  await page.goto(base+'feihua/?char=風&collection=tang&length=7');await page.locator('.line-card').first().waitFor();assert.ok((await page.locator('.line-content h3').allTextContents()).every(s=>s.includes('风')&&Array.from(s).length===7));
  // A cold uncached character request fails once, then the visible retry recovers.
  let failed=false;await context.route('**/chars/9152.bin',route=>{if(!failed){failed=true;return route.fulfill({status:503,body:'unavailable'});}return route.continue();});
  await page.getByRole('button',{name:'酒',exact:true}).click();await page.getByRole('button',{name:'重试查询'}).waitFor();await page.getByRole('button',{name:'重试查询'}).click();await page.locator('.line-card').first().waitFor();await context.unroute('**/chars/9152.bin');
  for(const width of [360,768,1280]){
    await page.setViewportSize({width,height:900});
    for(const route of ['','naming/','feihua/','about/']){
      await page.goto(base+route);
      if(route==='naming/')await page.locator('.name-card').first().waitFor();if(route==='feihua/')await page.locator('.line-card').first().waitFor();
      const metrics=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));assert.ok(metrics.scroll<=metrics.width,`${route} overflows at ${width}: ${metrics.scroll}`);
      await page.screenshot({path:path.join(output,`${route.replace('/','')||'home'}-${width}.png`),fullPage:true});
    }
  }
  assert.deepEqual(errors,[]);console.log('Passed: subpath routes, source detail, naming filters, favorites, full search filters, pagination, traditional query, network retry, and 360/768/1280 layouts.');
}catch(error){if(activePage){await activePage.screenshot({path:path.join(output,'failure.png'),fullPage:true}).catch(()=>{});fs.writeFileSync(path.join(output,'failure.txt'),String(error)+'\n'+await activePage.locator('body').innerText().catch(()=>''));}throw error;}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
