const accents = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
export function plainPinyin(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u0304\u030c]/g, '').normalize('NFC').replace(/ü/g, 'v').replace(/[1-5]/g, '');
}

function symbolPinyin(value) {
  const text = value.toLowerCase().replace(/u:/g, 'ü').replace(/v/g, 'ü').normalize('NFC');
  if (!/^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹḿ]+[1-5]?$/.test(text)) return null;
  const digit = Number(text.match(/[1-5]$/)?.[0]);
  if (!digit) return text;
  const bare = text.slice(0, -1);
  if (/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(bare)) return null;
  if (digit === 5) return bare;
  const index = bare.includes('a') ? bare.indexOf('a') : bare.includes('e') ? bare.indexOf('e') : bare.includes('ou') ? bare.indexOf('o') : [...bare].findLastIndex(c => Object.hasOwn(accents, c));
  if (index < 0) return null;
  return bare.slice(0, index) + accents[bare[index]][digit - 1] + bare.slice(index + 1);
}

export function surnameOverride(query, dictionary) {
  if (!query.surnamePinyin) return { syllables: null, error: null };
  const input = query.surnamePinyin.trim().split(/\s+/), syllables = input.map(symbolPinyin);
  if (input.length !== Array.from(query.surname || '').length || syllables.some(s => !s || !dictionary.syllables?.includes(plainPinyin(s)))) return { syllables: null, error: '姓氏纠音请按每个汉字填写一个有效普通话音节，用空格分开；例如 shàn 或 shan4。' };
  return { syllables, error: null };
}

function tone(text) {
  if (!text) return '?';
  for (const group of Object.values(accents)) for (let i = 0; i < 4; i++) if (text.includes(group[i])) return String(i + 1);
  return '5';
}

export function analysePronunciation(candidate, query, dictionary) {
  const correction = surnameOverride(query, dictionary);
  const surname = correction.syllables || dictionary.surnames?.[query.surname]?.syllables || Array.from(query.surname || '').map(c => dictionary.characters?.[c]?.readings?.[0] || null);
  const given = candidate.pronunciation?.syllables || Array.from(candidate.name).map(() => null);
  const syllables = [...surname, ...given], warnings = [];
  if (query.surname && !correction.syllables && !dictionary.surnames?.[query.surname]) warnings.push('姓氏词表未完整覆盖此姓；逐字建议未必是家族读法，可在高级选项纠正。');
  if (syllables.some(s => !s)) warnings.push('有字的读音待确认。');
  if (candidate.pronunciation?.note) warnings.push(candidate.pronunciation.note);
  const characters = Array.from(query.surname + candidate.name).map((char, i) => ({ char, selected: syllables[i], alternatives: dictionary.characters?.[char]?.readings || [] }));
  const homophones = syllables.every(Boolean) ? (dictionary.homophones || []).filter(rule => rule.syllables.join(' ') === syllables.map(plainPinyin).join(' ')) : [];
  return { syllables, text: syllables.map(s => s || '〔待确认〕').join(' '), tones: syllables.map(tone).join('–'), manual: Boolean(correction.syllables), characters, homophones, warnings, status: correction.syllables ? 'user-corrected' : 'dictionary-suggestion' };
}
