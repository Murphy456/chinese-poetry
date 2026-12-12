import {escapeHTML as esc} from '../../lib/html.js';
import {$} from './view.js';
import {normalize} from './text.js';
const key='shijian:search:v1';
function read(){
  try{return JSON.parse(localStorage.getItem(key)||'[]').filter(r=>typeof r.q==='string'&&typeof r.word==='string').slice(0,10)}
  catch{return []}
}
function save(list){
  try{localStorage.setItem(key,JSON.stringify(list.slice(0,10)));renderHistory()}
  catch{$('#recent').textContent='浏览器无法保存历史，仍可查诗。'}
}
export function remember(q,word){
  save([{q,word},...read().filter(r=>r.word!==word)]);
}
export function renderHistory(){
  const box=$('#recent'),items=read();
  if(!box)return;
  box.innerHTML=items.length?'最近查过 '+items.map(({q},i)=>`<span><button data-word="${esc(q)}">${esc(q)}</button><button data-forget="${i}" aria-label="删除记录 ${esc(q)}">×</button></span>`).join('')+'<button data-clear>清空记录</button>':'';
  box.onclick=e=>{
    if(e.target.hasAttribute('data-clear'))save([]);
    if(e.target.hasAttribute('data-forget'))save(items.filter((_,i)=>i!==Number(e.target.dataset.forget)));
  };
}
export function setupLookup(){
  renderHistory();
  window.addEventListener('pageshow',renderHistory);
  document.addEventListener('click',e=>{
    if(e.target.dataset.word){$('#query').value=e.target.dataset.word;$('#lookup').requestSubmit()}
  });
  $('#lookup').onsubmit=e=>{
    try{
      const q=$('#query').value;
      normalize(q);
      sessionStorage.setItem('search-submit',q);
    }catch(error){
      if(error.message.startsWith('请输入')){e.preventDefault();$('#lookup-error').textContent=error.message}
    }
  };
}
