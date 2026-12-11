import './style.css';
import { COLLECTIONS, THEMES, HAN, validateCharacter, filterNames, sourceURL, favoriteKey } from './lib/core.js';
import { base, manifest, names, poemById, linesByIds, searchCharacter } from './lib/data.js';
import { loadFavorites, saveFavorites } from './lib/storage.js';
import { tools } from './data/tools.js';
const $ = (s, root = document) => root.querySelector(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const href = path => new URL(path, base).href;
const icon = (name, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const page = document.body.dataset.page;
let favorites = loadFavorites(), restoreFocus, currentPoem;
const icons = `<svg class="sprite" aria-hidden="true"><defs>
<symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 17C3 7 13 3 21 3c0 8-4 18-14 16M3 22 16 9"/></symbol>
<symbol id="i-flower" viewBox="0 0 24 24"><path d="M12 9c-7-13-13 2-4 3-13 4-2 15 2 5-1 13 14 7 7-1 12 5 11-11 2-8 5-12-11-12-7 1Z"/><circle cx="12" cy="12" r="2"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></symbol>
<symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9Z"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M12 5C8 2 4 3 2 4v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-3-1-7-2-10 1Zm0 0v15"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
<symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M3 5h3c5 0 7 14 12 14h3m-4-4 4 4-4 4M3 19h3c2 0 4-4 5-7m3-5c1-1 2-2 4-2h3m-4-4 4 4-4 4"/></symbol>
</defs></svg>`;
function nav() { return `<header class="header"><div class="nav wrap"><a class="brand" href="${href('')}"><span class="brand-mark">${icon('leaf')}</span>诗间<span class="brand-en">SHIJIAN</span></a><nav aria-label="主导航"><a ${page==='naming'?'aria-current="page"':''} href="${href('naming/')}">诗词起名</a><a ${page==='feihua'?'aria-current="page"':''} href="${href('feihua/')}">飞花令</a><a ${page==='about'?'aria-current="page"':''} href="${href('about/')}">数据与来处</a></nav><button class="favorite-nav" id="open-favorites">${icon('star')}<span>收藏</span><span class="favorite-count">${favorites.length}</span></button></div></header>`; }
function footer() { return `<footer class="footer wrap"><div><a class="brand small" href="${href('')}">诗间<span class="brand-en">SHIJIAN</span></a><p>让诗词走进日常，也让好句子有处可寻。</p></div><div class="footer-links"><a href="${href('about/')}">数据与开源</a><a href="https://github.com/Murphy456/chinese-poetry">GitHub ${icon('arrow')}</a><span>免费使用 · 无需登录</span></div></footer>`; }
function toolCards() { return tools.map(t => `<a class="tool-card ${t.color}" href="${href(t.id+'/')}"><div class="tool-top"><span class="tool-icon">${icon(t.icon)}</span><span class="micro">${t.index} / ${t.tag}</span></div><h3>${t.title}</h3><p>${t.description}</p><span class="tool-action">${t.action}${icon('arrow')}</span></a>`).join(''); }
function home() { return `<main id="main"><section class="hero grid-bg"><div class="wrap hero-inner"><div class="eyebrow"><span class="status-dot"></span>两件小工具，几千年的好句子</div><h1>从一首诗，<br>找到日常的<span class="accent">灵感<span class="accent-stroke"></span></span><span class="hero-spark">✳</span></h1><p class="hero-copy">给名字一个来处，为飞花令接上下一句。<br>把藏在古诗词里的美好，带到今天。</p><div class="hero-buttons"><a class="button dark" href="${href('naming/')}">从起个名字开始 ${icon('arrow')}</a><a class="button plain" href="${href('feihua/')}">去玩飞花令 ${icon('flower')}</a></div><div class="hero-note">不必注册，不必付费。每一句，都有出处。</div><div class="poem-orbit" aria-hidden="true"><div class="orbit-ring r1"></div><div class="orbit-ring r2"></div><span class="orbit-dot"></span><span class="vertical-poem"><span><i>明</i><i>月</i><i>松</i><i>间</i><i>照</i></span><span><i>清</i><i>泉</i><i>石</i><i>上</i><i>流</i></span></span><span class="orbit-stamp">诗<br>间</span><span class="orbit-caption">王维 · 山居秋暝</span></div></div></section><section class="wrap tools-section"><div class="section-heading"><div><span class="kicker">THE TOOLBOX</span><h2>诗词的用处，不止于背诵。</h2></div><p>挑一件小工具，把诗意用起来。</p></div><div class="tool-grid">${toolCards()}</div></section><section class="wrap source-band"><div class="source-title">${icon('book')}<div><h2>好用，也要有据可查。</h2><p>数据来自 chinese-poetry 开源诗词库，原句与出处一起保留。</p></div></div><div class="data-stats" id="home-stats"><span>诗经</span><span>楚辞</span><span>唐诗</span><span>宋诗</span><span>宋词</span></div><a class="text-link" href="${href('about/')}">看看这些诗从哪里来 ${icon('arrow')}</a></section><section class="wrap quiet-quote"><span class="quote-symbol">“</span><blockquote>诗意，原来就在日常之间。</blockquote><p>从一个字、一句诗，开始就好。</p></section></main>`; }
const options = () => `<option value="">全部诗集</option>${COLLECTIONS.map(c => `<option value="${c.id}">${c.label}</option>`).join('')}`;
function pageTitle(kicker, title, desc, color) { return `<div class="page-intro wrap"><a class="breadcrumb" href="${href('')}">首页 <span>/</span> 工具箱</a><span class="kicker ${color}">${kicker}</span><h1>${title}</h1><p>${desc}</p></div>`; }
function naming() { return `<main id="main">${pageTitle('A NAME WITH A STORY','好名字，值得一句好诗。','从喜欢的意象里挑名字，也看看它最初出现的地方。','')}<div class="wrap workspace naming-workspace"><aside class="filter-panel"><div class="panel-heading">${icon('leaf')} 找一份合心意的诗意</div><form id="naming-form"><label>姓氏 <span class="optional">可留空</span><input name="surname" placeholder="例如：陈" maxlength="4" autocomplete="off"></label><fieldset><legend>名字字数</legend><div class="segmented"><label><input type="radio" name="length" value="2" checked><span>两个字</span></label><label><input type="radio" name="length" value="1"><span>一个字</span></label></div></fieldset><label>喜欢的意象<select name="theme"><option value="">都看看</option>${Object.entries(THEMES).map(([id,label]) => `<option value="${id}">${label}</option>`).join('')}</select></label><label>名字的来处<select name="collection">${options()}</select></label><div class="two-fields"><label>包含字<input name="include" placeholder="例如：清" maxlength="2"></label><label>避开字<input name="exclude" placeholder="例如：雨" maxlength="10"></label></div><button class="button dark full" type="submit">寻找名字 ${icon('arrow')}</button><p class="form-error" id="naming-error" role="alert"></p><button class="reset" type="reset">重置条件</button></form><div class="panel-note">${icon('book')}<p>每个候选都经过出处核验。意象说明为编辑释意，供取名灵感参考。</p></div></aside><section class="results-area" aria-label="名字候选"><div class="results-heading"><div><h2>这一份诗意，送给你。</h2><p id="name-summary" role="status">正在翻开诗集…</p></div><span class="small-pill">有诗可循</span></div><div id="naming-results" class="name-grid"></div><div id="naming-pagination" class="pagination"></div><p class="results-note" id="name-scope"></p></section></div></main>`; }
function feihua() { return `<main id="main">${pageTitle('ONE CHARACTER, A THOUSAND LINES','拈一个字，接一场飞花令。','一时想不起下一句？从一个字出发，让诗句来找你。','lilac-text')}<div class="wrap"><section class="search-panel"><form id="feihua-form"><div class="search-line"><label class="search-label" for="char-input">这次，飞哪个字？</label><div class="search-input">${icon('search')}<input id="char-input" name="char" value="月" placeholder="输入一个汉字" maxlength="2" autocomplete="off" aria-describedby="char-help"><button class="button dark" type="submit">以字寻诗 ${icon('arrow')}</button></div></div><div class="popular"><span id="char-help">试试这些字</span>${['花','月','春','风','山','水','云','雨','酒'].map(c=>`<button type="button" data-char="${c}">${c}</button>`).join('')}<span class="simple-note">简体、繁体都可以</span></div><div class="feihua-filters"><label>诗集<select name="collection">${options()}</select></label><label>句子长度<select name="length"><option value="">不限字数</option><option value="5">五言 · 5字</option><option value="7">七言 · 7字</option></select></label><label>字的位置<select name="position"><option value="">不限位置</option>${Array.from({length:7},(_,i)=>`<option value="${i+1}">第 ${i+1} 个字</option>`).join('')}</select></label><button type="reset" class="reset">重置筛选</button></div><p id="feihua-error" class="form-error" role="alert"></p></form></section><section class="line-results-section" aria-label="诗句结果"><div class="results-heading"><div><h2 id="feihua-title">诗里的一轮明月。</h2><p id="feihua-summary" role="status">正在寻找诗句…</p></div><button class="button light small-button" id="random-page" type="button">${icon('shuffle')} 随机一页</button></div><div id="line-results" class="line-list"></div><div id="feihua-pagination" class="pagination"></div><p class="results-note">按句中出现的字检索，不跨标点拼接。常见作者的诗句优先展示，也收录更多值得发现的作品。</p></section></div></main>`; }
function about() { return `<main id="main">${pageTitle('WORDS HAVE ROOTS','每一句诗，都有来处。','先把数据用扎实，再慢慢长出更多好用的小工具。','')}<div class="wrap about-layout"><section class="about-card"><h2>诗词从哪里来</h2><p>诗间基于 <a href="https://github.com/Murphy456/chinese-poetry">Murphy456/chinese-poetry</a> 构建，原始数据库由 <a href="https://github.com/chinese-poetry/chinese-poetry">chinese-poetry 社区</a>整理。本版接入诗经、楚辞、唐诗、宋诗与宋词。</p><p>诗句展示和查询默认使用 OpenCC 转换后的简体文本。打开「查看原作」可以对照仓库原文；原始数据保留原样。宋词以词牌标识作品，未补写不存在的独立题名。</p><div id="about-stats"><p>正在读取本版数据统计…</p></div><p class="results-note">跳过空正文，按诗集、作者、题名和规范化正文去重；句内含缺字符号或非汉字注记的分句暂不进入飞花令索引，详情仍保留。异体、通假与版本差异可能造成常见写法查不到。</p></section><section class="about-card"><h2>起名，如何选出候选</h2><p>从真实诗句中选取适合作为名字灵感的字词，再按意象组织。当前是有限的编辑候选表，所有出处都在构建时重新核验。姓名组合和条件筛选在浏览器完成。</p><p>名字旁的说明是编辑释意；单字名沿用同一原句。请结合姓氏读一读，再判断是否合适。这里不做五行、命理、运势或重名率评分。</p><h2>输入与收藏</h2><p>无需注册。姓氏和筛选条件在本机处理；加载诗句时会向本站请求对应数据文件。收藏保存在当前浏览器，清除浏览器数据后会消失，不会跨设备同步。</p><h2>一起把诗词用起来</h2><p>新诗集可接入统一数据层，新工具可加入工具目录。你可以在 <a href="https://github.com/Murphy456/chinese-poetry">GitHub 仓库</a>查看源码、规范和后续计划。</p><a class="license-link" href="${href('LICENSE.txt')}">查看 MIT 开源许可 ${icon('arrow')}</a><p class="results-note">简繁转换：<a href="https://github.com/nk2028/opencc-js">opencc-js</a> · <a href="${href('licenses/opencc-js.txt')}">组件许可</a> · <a href="${href('licenses/opencc-third-party.md')}">词库声明</a> · <a href="${href('licenses/Apache-2.0.txt')}">Apache 2.0</a></p></section></div></main>`; }
$('#app').innerHTML = icons + nav() + ({ home, naming, feihua, about }[page] || home)() + footer() + `<div class="toast" id="toast" role="status" hidden></div><dialog id="detail-dialog"><div class="dialog-heading"><span class="kicker">诗与来处</span><button class="icon-button" data-close aria-label="关闭弹窗">${icon('close')}</button></div><div id="dialog-content"></div></dialog>`;
let toastTimer;
function toast(text) { clearTimeout(toastTimer); $('#toast').textContent = text; $('#toast').hidden = false; toastTimer = setTimeout(()=>$('#toast').hidden=true,3500); }
const dialog = $('#detail-dialog');
dialog.addEventListener('close', () => restoreFocus?.focus());
$('[data-close]').onclick = () => dialog.close();
dialog.addEventListener('click', e => { if (e.target === dialog && (e.clientX < dialog.getBoundingClientRect().left || e.clientX > dialog.getBoundingClientRect().right || e.clientY < dialog.getBoundingClientRect().top || e.clientY > dialog.getBoundingClientRect().bottom)) dialog.close(); });
function showDialog(html) { if (!dialog.open) restoreFocus = document.activeElement; $('#dialog-content').innerHTML = html; if (!dialog.open) dialog.showModal(); }
function updateFavoriteButtons() {
  $('.favorite-count').textContent = favorites.length;
  document.querySelectorAll('[data-save]').forEach(button => { const saved = favorites.some(f => f.key === button.dataset.save); button.classList.toggle('is-saved', saved); button.setAttribute('aria-pressed', String(saved)); button.setAttribute('aria-label', saved ? '取消收藏' : '收藏'); });
}
function toggleFavorite(item) {
  const saved = favorites.some(f => f.key === item.key);
  if (!saved && favorites.length >= 200) { toast('已收藏 200 项，请先整理收藏。'); return; }
  const next = saved ? favorites.filter(f=>f.key!==item.key) : [...favorites,item];
  if (!saveFavorites(next)) { toast('浏览器暂时无法保存收藏，查询仍可正常使用。'); return; }
  favorites = next; updateFavoriteButtons(); toast(saved ? '已取消收藏' : '已收入这台设备的收藏');
}
function showFavorites() {
  showDialog(`<h2>收藏的诗意 <span class="count-text">${favorites.length}</span></h2><p class="muted">保存在当前浏览器，换设备不会同步。</p><div class="saved-list">${favorites.length ? favorites.map(f=>`<article class="saved-item"><div><h3>${esc(f.label)}</h3><p>${esc(f.context)}</p></div><div class="card-actions"><a class="text-action" href="${esc(/^https:\/\/github\.com\/Murphy456\/chinese-poetry\/blob\//.test(f.source||'') ? f.source : 'https://github.com/Murphy456/chinese-poetry')}" target="_blank" rel="noopener">保存时的出处</a><button class="text-action" data-remove="${esc(f.key)}">移除</button></div></article>`).join('') : `<div class="empty-state">${icon('star')}<h3>还没有收藏</h3><p>看到喜欢的名字或诗句，点一下星星就能留在这里。</p></div>`}</div>${favorites.length?'<button class="button light" id="clear-favorites">清空收藏</button>':''}`);
  $('#clear-favorites')?.addEventListener('click', e => { if (e.target.dataset.confirm !== 'yes') { e.target.dataset.confirm='yes'; e.target.textContent='再点一次，确认清空'; return; } if (saveFavorites([])) { favorites=[]; updateFavoriteButtons(); showFavorites(); } else toast('浏览器暂时无法保存变更。'); });
}
$('#open-favorites').onclick = showFavorites;
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('已复制'); } catch { showDialog(`<h2>复制这份诗意</h2><p>浏览器未允许自动复制，可选中下面的文字手动复制。</p><textarea class="copy-text" readonly aria-label="待复制文本">${esc(text)}</textarea>`); $('.copy-text').select(); }
}
let detailTicket = 0;
async function showPoem(id) {
  const ticket = ++detailTicket;
  showDialog('<p class="loading">正在翻开这首诗…</p>');
  try {
    const poem = await poemById(id); if (ticket!==detailTicket || !dialog.open) return;
    currentPoem=poem;
    $('#dialog-content').innerHTML=`<h2>${esc(poem.title)}</h2><p class="muted">${esc(poem.era)} · ${esc(poem.author)} · ${COLLECTIONS.find(c=>c.id===poem.collection).label}</p><div class="poem-text">${poem.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</div><details class="original"><summary>对照仓库原文</summary><h3>${esc(poem.originalTitle)}</h3><p>${esc(poem.originalAuthor)}</p>${poem.prologue?`<p>${esc(poem.prologue)}</p>`:''}${poem.original.map(p=>`<p>${esc(p)}</p>`).join('')}</details><a class="text-link" href="${sourceURL(poem)}" target="_blank" rel="noopener">打开源文件 ${icon('arrow')}</a><p class="results-note">${esc(poem.path)} · 第 ${poem.record+1} 条记录<br>简体转换可能与其他版本有异体或通假字差异。</p>`;
  } catch(error) { if(ticket!==detailTicket) return; $('#dialog-content').innerHTML=`<p role="alert">${esc(error.message)}</p><button class="button light" id="retry-detail">重试</button>`; $('#retry-detail').onclick=()=>showPoem(id); }
}
const savedData = new Map(), copyData = new Map();
document.addEventListener('click', e => {
  const save=e.target.closest('[data-save]'), copyButton=e.target.closest('[data-copy]'), detail=e.target.closest('[data-poem]'), remove=e.target.closest('[data-remove]'), savedPoem=e.target.closest('[data-saved-poem]');
  if(save) toggleFavorite(savedData.get(save.dataset.save));
  if(copyButton) copy(copyData.get(copyButton.dataset.copy));
  if(detail) showPoem(Number(detail.dataset.poem));
  if(savedPoem) showPoem(Number(savedPoem.dataset.savedPoem));
  if(remove) { const next=favorites.filter(f=>f.key!==remove.dataset.remove); if(saveFavorites(next)) { favorites=next; updateFavoriteButtons(); showFavorites(); } else toast('浏览器暂时无法保存变更。'); }
});
function actions(key, poemId) { return `<div class="card-actions"><button class="text-action" data-poem="${poemId}">查看原作 ${icon('arrow')}</button><div class="action-icons"><button class="icon-button" data-copy="${esc(key)}" aria-label="复制">${icon('copy')}</button><button class="icon-button" data-save="${esc(key)}" aria-label="收藏" aria-pressed="false">${icon('star')}</button></div></div>`; }
function pagination(target,pageIndex,total,size,go) {
  const count=Math.ceil(total/size), el=$(target);
  el.innerHTML=count>1?`<button class="button light small-button" data-prev ${pageIndex===0?'disabled':''}>← 上一页</button><span>第 ${pageIndex+1} / ${count.toLocaleString()} 页</span><button class="button light small-button" data-next ${pageIndex>=count-1?'disabled':''}>下一页 →</button>`:'';
  $('[data-prev]',el)?.addEventListener('click',()=>go(pageIndex-1)); $('[data-next]',el)?.addEventListener('click',()=>go(pageIndex+1));
}
function empty(title,desc) { return `<div class="empty-state">${icon('search')}<h3>${title}</h3><p>${desc}</p></div>`; }
async function initNaming() {
  const form=$('#naming-form'); let data, results=[], nameTicket=0;
  const paint = (index=0) => {
    savedData.clear(); copyData.clear();
    $('#name-summary').textContent=`找到 ${results.length} 个候选 · 每个名字都有真实原句`;
    $('#naming-results').innerHTML=results.length ? results.slice(index*8,index*8+8).map(n=>{
      const key=favoriteKey('name',n,n.fullName); const context=`${n.author}《${n.title}》`;
      savedData.set(key,{key,label:n.fullName,context,poemId:n.poemId,source:sourceURL(n)}); copyData.set(key,`${n.fullName}\n「${n.quote}」\n${context}\n取字：${n.name}。${n.single?'单字由原句中选取。':n.extraction+'。'}\n编辑释意：${n.single ? `从原候选「${n.name}」的出处中选字。` : n.note}`);
      return `<article class="name-card"><div class="name-card-top"><span class="theme-tag">${THEMES[n.theme]}</span><span class="collection-label">${COLLECTIONS.find(c=>c.id===n.collection).label}</span></div><h3>${n.fullName.length>n.name.length?`<span class="surname">${esc(n.fullName.slice(0,-n.name.length))}</span>`:''}${esc(n.name)}</h3><p class="name-quote">${esc(n.quote)}</p><p class="extraction">取字：${Array.from(n.name).map(esc).join(' · ')} <span>${n.single?'单字取用':n.extraction}</span></p><p class="poem-credit">${esc(n.author)} · ${esc(n.title)}</p><p class="name-note"><span>编辑释意</span>${esc(n.single?'从原句选取这个字，意象可结合上下文理解。':n.note)}</p>${actions(key,n.poemId)}</article>`;
    }).join(''):empty('暂时没有这样的组合','试着减少包含字、移除避开字，或换一种意象。');
    pagination('#naming-pagination',index,results.length,8,paint); updateFavoriteButtons();
  };
  const search=async()=>{
    const request=++nameTicket;
    const f=Object.fromEntries(new FormData(form)); for(const k of ['surname','include','exclude']) f[k]=f[k].trim();
    if ((f.surname&&!HAN.test(f.surname)) || [f.include,f.exclude].some(x=>x&&!HAN.test(x))) { $('#naming-error').textContent='姓氏、包含字和避开字请填写汉字。'; return; }
    $('#naming-error').textContent=''; if(!data) return;
    try {
      const { Converter }=await import('opencc-js/t2cn'); const convert=Converter({from:'t',to:'cn'});
      if(request!==nameTicket)return;
      f.surname=convert(f.surname); f.include=convert(f.include); f.exclude=convert(f.exclude);
      results=filterNames(data,f); paint();
    } catch(error) {
      if(request!==nameTicket)return;
      $('#name-summary').textContent='这次筛选还未完成';
      $('#naming-results').innerHTML=empty('转换组件暂时未能加载','请检查网络后重新加载页面，再试一次。')+'<button class="button light" id="retry-converter">重新加载页面</button>';
      $('#naming-pagination').innerHTML=''; $('#retry-converter').onclick=()=>location.reload();
    }
  };
  form.onsubmit=e=>{e.preventDefault();search();}; form.onreset=()=>setTimeout(search);
  try { data=await names(); $('#name-scope').textContent=`当前基于 ${data.length} 组已核验的双字候选，单字候选从相同原句取字。更多名字会随编辑补充逐步加入。`; search(); }
  catch(error) { $('#naming-results').innerHTML=empty('诗集还没有打开',esc(error.message))+'<button class="button light" id="retry-names">重新加载</button>'; $('#retry-names').onclick=initNaming; }
}
async function initFeihua() {
  const form=$('#feihua-form'); let ids=[], char='月', ticket=0, currentFilters={}; const size=20;
  const paint=async(index=0, request=ticket)=>{
    $('#line-results').innerHTML='<div class="loading">正在翻到这一页…</div>';
    $('#feihua-pagination').innerHTML='';
    try {
      const lines=await linesByIds(ids.slice(index*size,index*size+size));
      const poems=await Promise.all(lines.map(l=>poemById(l.poemId)));
      if(request!==ticket) return; savedData.clear(); copyData.clear();
      $('#line-results').innerHTML=lines.length?lines.map((l,i)=>{
        const p=poems[i], key=favoriteKey('line',p,l.text),context=`${p.author}《${p.title}》`;
        savedData.set(key,{key,label:l.text,context,poemId:l.poemId,source:sourceURL(p)});copyData.set(key,`${l.text}\n${context}`);
        const highlighted=Array.from(l.text).map(c=>c===char?`<mark>${esc(c)}</mark>`:esc(c)).join('');
        return `<article class="line-card"><span class="line-number">${String(index*size+i+1).padStart(2,'0')}</span><div class="line-content"><h3>${highlighted}</h3><p class="poem-credit">${esc(p.author)} · ${esc(p.title)}<span class="collection-label">${COLLECTIONS.find(c=>c.id===p.collection).label}</span></p></div>${actions(key,l.poemId)}</article>`;
      }).join(''):empty('这一次，还没有找到','换一个字，或放宽诗集、字数和位置条件再试试。');
      pagination('#feihua-pagination',index,ids.length,size,n=>paint(n,++ticket)); updateFavoriteButtons();
      $('#feihua-summary').textContent=`找到 ${ids.length.toLocaleString()} 条诗句${ids.length?` · 正在看 ${index*size+1}–${Math.min((index+1)*size,ids.length)} 条`:''}`;
    } catch(error) { if(request!==ticket) return; $('#line-results').innerHTML=empty('诗句暂时没有加载出来',esc(error.message))+'<button class="button light" id="retry-lines">重新加载</button>'; $('#retry-lines').onclick=()=>paint(index,++ticket); }
  };
  const search=async()=>{
    const f=Object.fromEntries(new FormData(form)), value=f.char.trim();
    if(!validateCharacter(value)) { $('#feihua-error').textContent='请输入一个汉字，例如「月」。'; return; }
    $('#feihua-error').textContent=''; const request=++ticket; $('#feihua-summary').textContent='正在从诗集中寻找…'; $('#line-results').innerHTML='<div class="loading">正在寻找诗句…</div>'; $('#feihua-pagination').innerHTML=''; $('#random-page').disabled=true;
    try {
      const { Converter }=await import('opencc-js/t2cn'); const convert=Converter({from:'t',to:'cn'}); const normalized=convert(value);
      const matches=await searchCharacter(normalized,f); if(request!==ticket) return; char=normalized; ids=matches; currentFilters=f;
      $('#feihua-title').textContent=`在诗句里，遇见「${char}」。`;
      const url=new URL(location.href); url.search=''; for(const [key,value] of Object.entries({...f,char})) if(value)url.searchParams.set(key,value); history.replaceState(null,'',url);
      $('#random-page').disabled=!ids.length; await paint(0,request);
    } catch(error) { if(request!==ticket)return; $('#feihua-summary').textContent='未能完成这次查询'; $('#line-results').innerHTML=empty('暂时查不到数据',esc(error.message))+'<button class="button light" id="retry-search">重试查询</button>'; $('#retry-search').onclick=search; }
  };
  const query=new URLSearchParams(location.search); for(const key of ['char','collection','length','position']) if(query.has(key)) { const input=form.elements.namedItem(key); if(input.tagName==='INPUT'||[...input.options].some(o=>o.value===query.get(key)))input.value=query.get(key); }
  form.onsubmit=e=>{e.preventDefault();search();}; form.onreset=()=>setTimeout(search);
  form.querySelectorAll('select').forEach(s=>s.onchange=search);
  document.querySelectorAll('[data-char]').forEach(button=>button.onclick=()=>{form.elements.char.value=button.dataset.char;search();});
  $('#random-page').onclick=()=>{if(ids.length)paint(Math.floor(Math.random()*Math.ceil(ids.length/size)),++ticket);}; search();
}
async function initStats() {
  try {
    const m=await manifest();
    if(page==='home') $('#home-stats').innerHTML=`<div><strong>${(m.poems/10000).toFixed(1)}<small>万</small></strong><span>首诗词</span></div><div><strong>${m.collections.length}</strong><span>类诗集</span></div><div><strong>2</strong><span>件小工具</span></div>`;
    if(page==='about') $('#about-stats').innerHTML=`<table><caption>当前构建接入范围</caption><thead><tr><th>诗集</th><th>有效诗作</th><th>可查分句</th></tr></thead><tbody>${m.collections.map(c=>`<tr><td>${c.label}</td><td>${c.poems.toLocaleString()}</td><td>${c.lines.toLocaleString()}</td></tr>`).join('')}</tbody></table><div class="build-facts"><span>源文件 ${m.sourceFiles} 份</span><span>跳过空正文 ${m.skipped} 条</span><span>去重诗作 ${m.duplicates} 条</span><span>索引 ${m.characters.toLocaleString()} 个字</span></div><p class="results-note">构建数据约 ${(m.bytes/1024/1024).toFixed(1)} MiB，按需读取，不在首屏下载全库。输入摘要：<code>${m.sourceDigest.slice(0,16)}</code></p>`;
  } catch { if(page==='about') $('#about-stats').innerHTML='<p>统计暂时不可用，请刷新重试；上方来源链接仍可访问。</p>'; }
}
if(page==='naming')initNaming();
if(page==='feihua')initFeihua();
if(page==='home'||page==='about')initStats();
