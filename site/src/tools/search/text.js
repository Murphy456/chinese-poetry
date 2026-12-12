const skip = /[，。！？；：,.!?;:\s]/u;
export const han = /^\p{Script=Han}$/u;
export function normalize(text) {
  const chars = Array.from(text.normalize('NFC')).filter(c=>!skip.test(c));
  if (!chars.length || chars.length>50 || !chars.every(c=>han.test(c)))
    throw Error('请输入 1 至 50 个汉字，可保留常用标点和换行。');
  return chars.join('');
}
export function positions(text) {
  const chars=[], offsets=[];
  Array.from(text).forEach((c,i)=>{if(!skip.test(c)){chars.push(c); offsets.push(i)}});
  return {chars,offsets};
}
export function locate(text,word) {
  const {chars,offsets}=positions(text), key=Array.from(word), hits=[];
  if (!key.length) return hits;
  for(let i=0;i<=chars.length-key.length;i++){
    if(!key.every((c,j)=>chars[i+j]===c)) continue;
    const start=offsets[i], end=offsets[i+key.length-1]+1;
    hits.push({start,end,cross:end-start!==key.length});
  }
  return hits;
}
export function bucket(value) {
  let n=0;
  for(const c of value) n=(n*31+c.codePointAt(0))>>>0;
  return n%1024;
}
