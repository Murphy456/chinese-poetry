import fs from 'node:fs';
import path from 'node:path';
import { pinyin, polyphonic } from 'pinyin-pro';
import { plainPinyin } from '../../site/src/tools/naming/pronunciation.js';
import { ELEMENTS } from '../../site/src/tools/naming/catalog.js';

const options = { type: 'array', toneSandhi: false };
const surnameList = '赵 钱 孙 李 周 吴 郑 王 冯 陈 褚 卫 蒋 沈 韩 杨 朱 秦 尤 许 何 吕 施 张 孔 曹 严 华 金 魏 陶 姜 谢 邹 喻 柏 章 云 苏 潘 葛 范 彭 郎 鲁 韦 马 方 任 袁 柳 史 唐 费 薛 贺 倪 汤 殷 罗 毕 郝 安 常 乐 于 傅 齐 康 余 顾 孟 黄 和 萧 尹 姚 邵 汪 毛 戴 宋 庞 熊 舒 屈 项 董 梁 杜 阮 蓝 季 贾 江 颜 郭 林 钟 徐 邱 骆 高 夏 蔡 田 胡 霍 万 管 卢 莫 缪 解 应 丁 邓 单 洪 左 石 崔 吉 龚 程 裴 陆 翁 曲 段 焦 侯 仇 车 谷 宓 曾 查 区 朴 翟 尉 仉 令 长 欧阳 司马 上官 诸葛 东方 独孤 南宫 夏侯 尉迟 皇甫 公孙 慕容 钟离 长孙 宇文 司徒 司空 令狐 百里 呼延 万俟 澹台 鲜于 乐正 拓跋 轩辕 西门'.split(' ');
const overrides = { 思齐: { syllables: ['sī', 'zhāi'], note: '原篇“思齐”有古今异读；此处按原句选读，作为名字也常读 qí，请自行确认。' }, 景行: { syllables: ['jǐng', 'xíng'], note: '“行”有 xíng / háng 等读音，景行也有不同解读；此处按品行联想选读 xíng。' }, 长风: { syllables: ['cháng', 'fēng'] }, 乐康: { syllables: ['lè', 'kāng'] } };

function reading(word) {
  return pinyin(word, options).map((s, i) => /\p{Script=Han}/u.test(s) ? null : s);
}

export function buildNamingDictionary(root, candidates, corpusCharacters) {
  const editorialFile = path.join(root, 'site/src/data/naming/characters.json');
  const editorial = fs.existsSync(editorialFile) ? JSON.parse(fs.readFileSync(editorialFile)) : { characters: {} };
  for (const [char, entry] of Object.entries(editorial.characters)) {
    const e = entry.element;
    if (!/^\p{Script=Han}$/u.test(char) || !['reviewed', 'disputed', 'unknown'].includes(e?.status)) throw new Error(`汉字分类状态无效：${char}`);
    if (e.status === 'reviewed' && (!Object.hasOwn(ELEMENTS, e.value) || !entry.radical || !entry.meaning || !e.review?.evidence)) throw new Error(`汉字分类依据不完整：${char}`);
    if (e.status !== 'reviewed' && e.value !== null) throw new Error(`争议或未知不得提供确定五行：${char}`);
  }
  const surnames = Object.fromEntries(surnameList.map(name => [name, { syllables: pinyin(name, { ...options, surname: 'head' }), source: 'pinyin-pro@3.29.5', status: 'dictionary-suggestion' }]));
  const allCharacters = new Set(Array.from(candidates.map(n => n.name).join('') + surnameList.join('')));
  const characters = Object.fromEntries([...allCharacters].map(char => {
    const readings = polyphonic(char, options)[0].filter(s => !/\p{Script=Han}/u.test(s));
    return [char, { readings, pronunciationSource: 'pinyin-pro@3.29.5', ...(editorial.characters[char] || { element: { value: null, status: 'unknown', reason: '尚无本项目已复核的部首与字义分类。', method: 'radical-semantic-v1' } }) }];
  }));
  for (const n of candidates) {
    const selected = n.reading || overrides[n.name];
    n.pronunciation = { syllables: selected?.syllables || reading(n.name), status: selected ? 'editor-selected' : 'dictionary-suggestion', source: n.reading ? 'project-editorial-v2.2' : 'pinyin-pro@3.29.5', note: selected?.note || '普通话词典建议；姓名和古诗语境可能有特读，请实际朗读确认。' };
    for (const single of n.singles) {
      const own = single.reading;
      single.pronunciation = own ? { ...own, status: 'editor-selected', source: 'project-editorial-v2.2', note: own.note } : { syllables: [n.pronunciation.syllables[Array.from(n.name).indexOf(single.name)]], status: n.pronunciation.status, source: n.pronunciation.source, note: n.pronunciation.note };
    }
  }
  // Validate spelling against readings of the full corpus, not only the small
  // surname table. This does not claim that the family pronunciation is known.
  const syllables = [...new Set(polyphonic([...corpusCharacters].join(''), options).flat().filter(s => !/\p{Script=Han}/u.test(s)).map(plainPinyin))];
  return { schemaVersion: 2, ruleVersion: 'radical-semantic-v1', sources: [{ id: 'pinyin-pro@3.29.5', license: 'MIT', url: 'https://github.com/zh-lx/pinyin-pro', revision: '0785234b4dc0fa3ea9f244e3d77703b2df6a9db4' }], characters, surnames, syllables, homophones: [{ syllables: ['wu', 'zhi'], association: '无知', note: '普通话去声调后的近音联想，请结合实际读法自行判断。' }, { syllables: ['wu', 'li'], association: '无礼', note: '普通话近音联想，不是对姓名的评判。' }, { syllables: ['wu', 'xin'], association: '无心', note: '普通话近音联想，请自行朗读确认。' }], review: { kind: 'ai-editorial', reviewer: 'Codex', date: '2026-12-11', note: '词典建议、编辑分类与真实人工审核分开记录。' } };
}
