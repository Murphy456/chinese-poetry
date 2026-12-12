// Cover script startup and body reads as well as the initial connection.
export async function withTimeout(task, cancel, ms = 12000) {
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error('加载超时，请检查网络后重试。'));
      cancel?.();
    }, ms);
  });
  try { return await Promise.race([task, deadline]); }
  finally { clearTimeout(timer); }
}

let converter;
export async function simplifyChinese(text) {
  if (!converter) {
    const { Converter } = await withTimeout(import('opencc-js/t2cn'));
    converter = Converter({from:'t',to:'cn'});
  }
  return converter(text);
}
