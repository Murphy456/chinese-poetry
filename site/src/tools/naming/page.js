import { COLLECTIONS, sourceURL } from '../../lib/core.js';
import { escapeHTML as esc } from '../../lib/html.js';
import { queryNames } from './query.js';
import { GENDERS, STYLES, MEANINGS, ELEMENTS } from './catalog.js';

const $ = selector => document.querySelector(selector);
const choices = (items, empty = '不限') => `<option value="">${empty}</option>${Object.entries(items).map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}`;

export function namingView({ intro, icon }) {
  return `<main id="main">${intro('A NAME WITH A STORY', '好名字，值得一句好诗。', '先挑一份合心意的诗意，再核对出处、读音和每一个字。', '')}
  <div class="wrap workspace naming-workspace"><aside class="filter-panel">
    <div class="panel-heading">${icon('leaf')} 找一份合心意的诗意</div>
    <form id="naming-form">
      <label>姓氏 <span class="optional">可留空</span><input name="surname" placeholder="例如：陈" autocomplete="off" aria-describedby="surname-help"></label>
      <p id="surname-help" class="field-help">复姓完整填写；笔名、网名可不填。</p>
      <label>性别倾向<select name="gender">${Object.entries(GENDERS).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
      <fieldset><legend>名字字数</legend><div class="segmented"><label><input type="radio" name="length" value="2" checked><span>两个字</span></label><label><input type="radio" name="length" value="1"><span>一个字</span></label></div></fieldset>
      <details id="naming-advanced"><summary>高级选项 <span>风格、指定字、五行</span></summary><div class="advanced-fields">
        <label>喜欢的风格<select name="style">${choices(STYLES, '都看看')}</select></label>
        <label>期待的寓意<select name="meaning">${choices(MEANINGS, '都看看')}</select></label>
        <p class="field-help">性别、风格和寓意用于优先排序，不会挡住其他符合要求的名字。</p>
        <label>名字的来处<select name="collection"><option value="">全部诗集</option>${COLLECTIONS.map(c => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
        <label>指定字 / 辈分字<input name="include" placeholder="例如：清" autocomplete="off"></label>
        <label>指定字位置<select name="includePosition"><option value="">任意位置</option><option value="1">从第一个字开始</option><option value="2">第二个字</option></select></label>
        <label>名字中避开<input name="exclude" placeholder="例如：雨" autocomplete="off"></label>
        <fieldset class="elements-field"><legend>手动选五行 <span class="optional">可不选</span></legend><div class="element-options">${Object.entries(ELEMENTS).map(([v, label]) => `<label><input type="checkbox" name="elements" value="${v}"><span>${label}</span></label>`).join('')}</div></fieldset>
        <label>五行匹配方式<select name="elementMode"><option value="any">名字至少命中所选任一种</option><option value="all">名字覆盖全部所选元素</option></select></label>
        <p class="field-help">仅计算名字，不含姓氏。按部首和字义作编辑分类；争议、未知不计作命中。这里只表达传统文化偏好。</p>
        <label>姓氏读音纠正<input name="surnamePinyin" placeholder="例如：shàn / shan4" autocomplete="off" aria-describedby="surname-pinyin-help"></label>
        <p id="surname-pinyin-help" class="field-help">复姓按字用空格分开，例如 ōu yáng。空着采用词典建议；可按家族读法纠正。</p>
      </div></details>
      <button class="button dark full" type="submit">寻找名字 ${icon('arrow')}</button><p class="form-error" id="naming-error" role="alert"></p><button class="reset" type="reset">重置条件</button>
    </form><div class="panel-note">${icon('book')}<p>出处由原始记录核验，释意与偏好标签为编辑判断。名字是否合适，还请结合姓氏念一念。</p></div>
  </aside><section class="results-area" aria-label="名字候选"><div class="results-heading"><div><h2>这一份诗意，送给你。</h2><p id="name-summary" role="status">正在翻开诗集…</p></div><span class="small-pill">有诗可循</span></div><p id="name-conditions" class="conditions" aria-live="polite"></p><div id="naming-results" class="name-grid"></div><div id="naming-pagination" class="pagination"></div><p class="results-note" id="name-scope"></p></section></div></main>`;
}

function conditionSummary(q) {
  return [q.surname ? `姓氏 ${q.surname}` : '姓氏留空', `${q.length}字名`, q.gender && `偏好 ${GENDERS[q.gender]}`, q.style && `风格 ${STYLES[q.style]}`, q.meaning && `寓意 ${MEANINGS[q.meaning]}`, q.collection && COLLECTIONS.find(c => c.id === q.collection)?.label, q.include && `指定 ${q.include}${q.includePosition ? `（第${q.includePosition}字起）` : ''}`, q.exclude && `避开 ${q.exclude}`, q.elements?.length && `五行 ${q.elements.map(e => ELEMENTS[e]).join('、')}（${q.elementMode === 'all' ? '全部覆盖' : '任一命中'}）`].filter(Boolean).join(' · ');
}

function pronunciationView(n) {
  const p = n.pronunciation;
  const alternatives = p.characters.filter(c => c.alternatives.length > 1);
  return `<p class="name-pinyin">${esc(p.text)}</p><p class="field-help">字典声调 ${esc(p.tones)}${p.manual ? ' · 姓氏读音已手动纠正' : ' · 普通话建议读音'}</p>
    ${p.homophones.map(h => `<p class="name-warning">近音联想「${esc(h.association)}」：${esc(h.note)}</p>`).join('')}
    <details class="pronunciation-detail"><summary>读音依据与多音字</summary><p>${p.warnings.map(esc).join('<br>')}</p>${alternatives.map(c => `<p>「${esc(c.char)}」采用 ${esc(c.selected || '待确认')}；备选 ${c.alternatives.map(esc).join(' / ')}</p>`).join('')}<p class="field-help">pinyin-pro 3.29.5 词典建议；字典声调中的5表示轻声，不等于实际连读。谐音只检查少量常见普通话词，未提示不等于没有其他联想。</p></details>`;
}

function quoteView(n) {
  const positions = new Set(n.sourceRef.simplePositions);
  return Array.from(n.quote).map((c, i) => positions.has(i) ? `<mark>${esc(c)}</mark>` : esc(c)).join('');
}

function elementView(n, active) {
  return `${active ? `<div class="element-summary">${n.characterInfo.map(c => `<span>${esc(c.char)} · ${c.element.status === 'reviewed' ? ELEMENTS[c.element.value] : c.element.status === 'disputed' ? '有争议' : '未知'}</span>`).join('')}</div>` : ''}<details class="element-detail"><summary>看看汉字五行的分类依据</summary>${n.characterInfo.map(c => `<p><strong>${esc(c.char)}</strong>：${esc(c.element.reason)}${c.radical ? `（部首 ${esc(c.radical)}）` : ''}</p>`).join('')}<p class="field-help">本项目按部首和字义作编辑分类，不是统一权威归属；争议与未知不计作命中。</p></details>`;
}

export async function mountNaming({ loadNames, loadDictionary = async () => ({}), actions, registerResult, resetResults, onResultsRendered }) {
  const form = $('#naming-form');
  let data, dictionary, results = [], query = {}, ticket = 0, pageIndex = 0;
  function paint(index = 0) {
    pageIndex = index;
    resetResults();
    $('#name-summary').textContent = `找到 ${results.length} 个候选${results.length ? ` · 第 ${index + 1} / ${Math.ceil(results.length / 8)} 页 · 正在看 ${index * 8 + 1}–${Math.min((index + 1) * 8, results.length)}` : ""}`;
    $('#name-conditions').textContent = conditionSummary(query);
    $('#naming-results').innerHTML = results.length ? results.slice(index * 8, index * 8 + 8).map(n => {
      const context = `${n.author}《${n.title}》`;
      const note = n.single ? n.note || `由「${n.parentName}」的原句选取单字。` : n.note;
      const text = `${n.fullName}\n${n.pronunciation.text}（字典声调 ${n.pronunciation.tones}${n.pronunciation.manual ? '；姓氏手动纠音' : ''}）\n${n.pronunciation.warnings.join(' ')}\n${n.pronunciation.homophones.map(h => '近音联想：' + h.association).join(' ')}\n「${n.quote}」\n${context}\n取字：${n.name}（${n.single ? '单字取用' : n.extraction}）\n编辑释意：${note}\n语境提醒：${n.contextNote}\n偏好匹配：${n.matches.length ? n.matches.join('、') : '未特别匹配；仍符合全部明确条件'}\n五行编辑分类：${n.characterInfo.map(c => c.char + '：' + (c.element.status === 'reviewed' ? ELEMENTS[c.element.value] : c.element.status === 'disputed' ? '有争议' : '未知')).join('、')}`;
      const key = registerResult(n, text);
      return `<article class="name-card"><div class="name-card-top"><span class="theme-tag">诗词取名</span><span class="collection-label">${COLLECTIONS.find(c => c.id === n.collection).label}</span></div><h3>${query.surname ? `<span class="surname">${esc(query.surname)}</span>` : ''}${esc(n.name)}</h3>${pronunciationView(n)}${elementView(n, query.elements?.length)}${query.gender || query.style || query.meaning ? `<p class="match-note">${n.matches.length ? '偏好接近：' + n.matches.map(esc).join(' · ') : '符合明确条件，可作为另一种风格参考'}</p>` : ''}<p class="name-quote">${quoteView(n)}</p><p class="extraction">取字：${Array.from(n.name).map(esc).join(' · ')} <span>${n.single ? '单字取用' : n.extraction}</span></p><p class="poem-credit">${esc(context)}</p><p class="name-note"><span>编辑释意</span>${esc(note)}</p><details class="name-detail"><summary>看看取字与上下文</summary><p>${esc(n.contextNote)}</p><p class="field-help">原文：${esc(n.original)}</p><a href="${esc(sourceURL(n))}" target="_blank" rel="noopener">核对源文件</a></details>${actions(key, n.poemId)}</article>`;
    }).join('') : `<div class="empty-state"><h3>暂时没有这样的组合</h3><p>所有明确条件都已保留。可由你决定放宽哪一项，不会自动拼出新名字。</p><div class="relax-actions">${[['include', '取消指定字'], ['exclude', '取消避讳字'], ['collection', '不限诗集'], ['elements', '暂不限制五行']].filter(([key]) => query[key]?.length).map(([key, label]) => `<button type="button" class="button light small-button" data-relax="${key}">${label}</button>`).join('')}</div></div>`;
    const pages = Math.ceil(results.length / 8);
    $('#naming-pagination').innerHTML = pages > 1 ? `<button class="button light small-button" data-page="${index - 1}" ${index === 0 ? 'disabled' : ''}>← 上一页</button><span>第 ${index + 1} / ${pages} 页</span><button class="button light small-button" data-page="${index + 1}" ${index + 1 === pages ? 'disabled' : ''}>下一页 →</button>` : '';
    onResultsRendered();
  }
  async function search() {
    const request = ++ticket;
    const input = Object.fromEntries(new FormData(form));
    input.elements = new FormData(form).getAll('elements');
    for (const key of ['surname', 'include', 'exclude', 'surnamePinyin']) input[key] = input[key].trim();
    try {
      const { Converter } = await import('opencc-js/t2cn');
      const simplify = Converter({ from: 't', to: 'cn' });
      for (const key of ['surname', 'include', 'exclude']) input[key] = simplify(input[key]);
      if (request !== ticket || !data) return;
      const found = queryNames(data, input, dictionary);
      query = found.query; results = found.results;
      $('#naming-error').textContent = found.errors.join(' ');
      paint();
    } catch {
      if (request !== ticket) return;
      $('#name-summary').textContent = '这次筛选还未完成';
      $('#naming-results').innerHTML = '<div class="empty-state"><h3>筛选暂时未能完成</h3><p>请保留条件，重新尝试。</p><button class="button light" data-retry-search>重试筛选</button></div>';
      $('#naming-pagination').innerHTML = '';
    }
  }
  form.onsubmit = event => { event.preventDefault(); search(); };
  form.onreset = () => setTimeout(search);
  $('#naming-pagination').onclick = event => {
    const button = event.target.closest('[data-page]');
    if (!button) return;
    const target = Number(button.dataset.page), direction = target > pageIndex ? 1 : -1;
    paint(target);
    const replacement = $('#naming-pagination').querySelector(`[data-page="${target + direction}"]:not(:disabled)`) || $('#naming-pagination').querySelector('button:not(:disabled)');
    replacement?.focus();
  };
  $('#naming-results').onclick = event => {
    if (event.target.closest('[data-retry-search]')) search();
    const button = event.target.closest('[data-relax]');
    if (!button) return;
    if (button.dataset.relax === 'elements') form.querySelectorAll('[name=elements]').forEach(el => { el.checked = false; });
    else form.elements.namedItem(button.dataset.relax).value = '';
    search();
  };
  try {
    [data, dictionary] = await Promise.all([loadNames(), loadDictionary()]);
    const chars = [...new Set(data.flatMap(n => Array.from(n.name)))];
    const covered = chars.filter(c => dictionary.characters[c].element.status === 'reviewed').length;
    const disputed = chars.filter(c => dictionary.characters[c].element.status === 'disputed').length;
    $('#name-scope').textContent = `候选用字 ${chars.length} 个：五行已分类 ${covered} 个，有争议 ${disputed} 个，未知 ${chars.length - covered - disputed} 个。未选五行时不受这些状态限制。当前 ${data.length} 组不同双字候选；单字仅显示另经编辑复核的取用。释意和标签为AI辅助编辑，尚非人工审定结论。`;
    await search();
  } catch (error) {
    $('#name-summary').textContent = '诗集暂时没有打开';
    $('#naming-results').innerHTML = `<div class="empty-state"><p>${esc(error.message)}</p><button class="button light" id="retry-names">重新加载</button></div>`;
    $('#retry-names').onclick = () => mountNaming({ loadNames, loadDictionary, actions, registerResult, resetResults, onResultsRendered });
  }
}
