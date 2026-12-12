const accents = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
const toneMarks = Object.fromEntries(Object.values(accents).flatMap(group => Array.from(group).map((char, index) => [char, index + 1])).concat([['ń', 2], ['ň', 3], ['ǹ', 4], ['ḿ', 2]]));

export function plainPinyin(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u0304\u030c]/g, '').normalize('NFC').replace(/ü/g, 'v').replace(/[1-5]/g, '');
}

function markTone(bare, tone) {
  if (tone === 5) return bare;
  if (bare === 'n') return { 2: 'ń', 3: 'ň', 4: 'ǹ' }[tone] || null;
  if (bare === 'm') return tone === 2 ? 'ḿ' : null;
  const index = bare.includes('a') ? bare.indexOf('a') : bare.includes('e') ? bare.indexOf('e') : bare.includes('ou') ? bare.indexOf('o') : [...bare].findLastIndex(c => Object.hasOwn(accents, c));
  return index < 0 ? null : bare.slice(0, index) + accents[bare[index]][tone - 1] + bare.slice(index + 1);
}

function parseSyllable(value) {
  const text = value.toLowerCase().replace(/u:/g, 'ü').replace(/v/g, 'ü').normalize('NFC');
  if (!/^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹḿ]+[1-5]?$/.test(text)) return null;
  const marks = Array.from(text).filter(c => toneMarks[c]);
  const digit = Number(text.match(/[1-5]$/)?.[0]);
  if (marks.length > 1 || digit && marks.length) return null;
  const bare = plainPinyin(text).replace(/v/g, 'ü'), tone = digit || (marks.length ? toneMarks[marks[0]] : null);
  const syllable = tone ? markTone(bare, tone) : bare;
  if (!syllable || marks.length && syllable !== text) return null;
  return { syllable, tone };
}

export function surnameOverride(query, dictionary) {
  if (!query.surnamePinyin) return { syllables: null, tones: null, error: null };
  const parsed = query.surnamePinyin.trim().split(/\s+/).map(parseSyllable);
  if (parsed.length !== Array.from(query.surname || '').length || parsed.some(s => !s || !dictionary.syllables?.includes(plainPinyin(s.syllable)))) return { syllables: null, tones: null, error: '姓氏纠音请按每个汉字填写一个有效普通话音节，用空格分开；例如 shàn 或 shan4。' };
  return { syllables: parsed.map(s => s.syllable), tones: parsed.map(s => s.tone), error: null };
}

function dictionaryTone(text) {
  if (!text) return '?';
  return String(Array.from(text).map(c => toneMarks[c]).find(Boolean) || 5);
}

export function analysePronunciation(candidate, query, dictionary) {
  const correction = surnameOverride(query, dictionary);
  const surname = correction.syllables || dictionary.surnames?.[query.surname]?.syllables || Array.from(query.surname || '').map(c => dictionary.characters?.[c]?.readings?.[0] || null);
  const given = candidate.pronunciation?.syllables || Array.from(candidate.name).map(() => null);
  const syllables = [...surname, ...given], warnings = [];
  const surnameTones = correction.tones ? correction.tones.map(t => t ? String(t) : '?') : surname.map(dictionaryTone);
  if (correction.tones?.some(t => t === null)) warnings.push('手动拼音未标声调，以“?”表示待确认，不当作轻声。');
  if (query.surname && !correction.syllables && !dictionary.surnames?.[query.surname]) warnings.push('姓氏词表未完整覆盖此姓；逐字建议未必是家族读法，可在高级选项纠正。');
  if (syllables.some(s => !s)) warnings.push('有字的读音待确认。');
  if (candidate.pronunciation?.note) warnings.push(candidate.pronunciation.note);
  const characters = Array.from(query.surname + candidate.name).map((char, i) => ({ char, selected: syllables[i], alternatives: dictionary.characters?.[char]?.readings || [] }));
  const homophones = syllables.every(Boolean) ? (dictionary.homophones || []).filter(rule => rule.syllables.join(' ') === syllables.map(plainPinyin).join(' ')) : [];
  return { source: candidate.pronunciation?.source || 'pinyin-pro@3.29.5', poemSyllables: candidate.pronunciation?.poemSyllables || null, syllables, text: syllables.map(s => s || '〔待确认〕').join(' '), tones: [...surnameTones, ...given.map(dictionaryTone)].join('–'), manual: Boolean(correction.syllables), characters, homophones, warnings, status: correction.syllables ? 'user-corrected' : 'dictionary-suggestion' };
}
