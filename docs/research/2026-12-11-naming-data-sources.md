# 起名 v2：离线读音与汉字属性数据来源核验

日期：2026-12-11。用途：N01/N04/N05 实施依据。本文只记录一手资料与实施建议，没有安装依赖、复制字库或完成候选人工审核。

## 推荐结论

普通话拼音优先采用 **pinyin-pro 3.29.5**，固定 npm 精确版本与 lockfile，并记录上游提交；在构建中生成候选读音草稿，必要的浏览器转换随本站打包。只在起名页按需加载，运行时不请求第三方 CDN。[S1][S2][S3]

姓氏和名字分别处理。独立姓氏字段可使用 `surname: 'head'`；名字采用编辑确定的语境读音。不要把整个姓名交给“所有字按姓氏解释”的模式，否则名字中的字也可能受到姓氏规则影响。多音字选项用于提示和纠错，不等于已确认的姓名读音。[S4][S5][S6]

汉字五行沿用已确认的项目文化分类：部首作为线索，另行核对字义并记录依据、规则版本与真实审核状态。现有诗词语料、拼音库和 Unihan 都不能直接提供本项目所需的“权威五行结论”；不确定的字保留未知或争议状态，不由程序批量升级成已复核。

## 已核验来源

| 来源 | 可用内容 | 许可与固定方式 | 本版适用范围及局限 |
| --- | --- | --- | --- |
| pinyin-pro 核心包 | 普通话转换、逐字声调、多音读音、姓氏模式、自定义读音 | 官方 release 为 3.29.5；该提交核心包声明 MIT，根 LICENSE 署名 zh-lx。建议精确锁版本并保留许可证。[S1][S2][S3] | 支持 Node 和浏览器，不需要在线服务。可作为读音工具和草稿来源，不能证明某个人名必定如此发音。 |
| pinyin-pro 姓氏表 | 有单姓和复姓专用读音；官方测试包含多音姓与复姓 | 与核心仓库相同固定提交；按依赖许可保留声明。[S5] | 是项目维护的姓氏映射，不是所有家庭、地区或少数民族姓名的登记规则。输入不在表内不能据此判定“姓氏无效”。 |
| pinyin-pro 多音与自定义 API | 获取逐字可选读音；维护候选语境修正 | 核心包能力，不必额外引入扩展字典。[S6][S7] | `polyphonic` 不负责选择句中正确读音；自定义数据具有累积效果，不能让一轮用户纠音污染其他候选或下一轮查询。 |
| mozillazg/pinyin-data | 按 Unicode 码点列出一个或多个拼音，含生成脚本和源文件 | 根许可 MIT；本次提交为 `056e333e26926c3f532519264ec32a6c71aafed2`，`pinyin.txt` 头部版本 0.16.1。[S8] | 适合以后做可追溯的离线字级补充；单字读音表无法自行解决诗词语境和姓氏。当前不需要同时引入第二套完整拼音体系。 |
| Unicode Unihan 18.0.0 | 常用普通话读音、其他读音资料、部首笔画、简繁关联等属性 | 固定 18.0.0 发布路径、原始文件及 SHA-256；Unicode License v3 允许复制、修改与分发，须随副本或文档保留版权许可声明。[S9][S10][S11] | 适合后续补充可核对的字形属性。部首、笔画不是五行属性；多种字形和字典归部也可能不同。 |

## pinyin-pro 的具体实施约束

核验基线：官方 main 提交 `0785234b4dc0fa3ea9f244e3d77703b2df6a9db4`；核心包版本 3.29.5，release 发布时间为 2026-10-10。仓库根 `package.json` 是 monorepo 的私有管理包，不能把它的 1.0.0 误当核心 npm 包版本。[S1][S2]

1. **固定输入。** 依赖使用 `3.29.5`，不使用 `latest`、`^` 或未固定的 CDN 地址；提交实际 lockfile。来源记录保存包版本、上游提交、许可证标识和实际生成文件摘要。npm 包的 `integrity` 与上游源码 SHA 分开记录，不伪造两者对应校验结果。
2. **显式关闭变调。** 本版展示字典声调，调用时指定 `toneSandhi: false`。所核版本默认值为 `true`，会启用“一”“不”的变调；新版还提供连续三声选项，不能直接使用默认输出声称是字典本调。[S4]
3. **只转换独立姓氏。** 使用现代选项 `surname: 'head'`，而非已废弃的 `mode: 'surname'`。优先处理已完整输入的复姓；不能只截取第一个字。全名展示使用姓氏读音结果与候选读音的显式拼接。[S4][S5]
4. **读音与审核分层。** 机器默认、编辑确定、用户覆盖、待确认分别记录。词语转换可辅助编辑；古诗语境、古今异读和姓名特读仍需逐候选判断。字级选项无法覆盖真实家族读法时，保留明确标识的手动纠音，不能谎称它已存在于字典。[S6][S7]
5. **未知不伪装成拼音。** 检查 API 的汉字识别状态与返回内容；未收录字可能保留原字符，不能把原字符当作读音发布。对多音候选保留备选及所选依据，不能把拼音列表第一项自动标为“人工确认”。[S6]
6. **避免全局改字典。** 用户的一次纠音最好只更新查询结果快照；若使用 `customPinyin`，必须控制作用范围并清理。官方文档明确自定义记录可累积，也支持追加或覆盖多音列表。[S7]

以下是推荐调用形态，属于设计建议，尚未执行验证：

```js
// surname 为独立姓氏字段；不是完整姓名。
const options = { type: 'array', surname: 'head', toneSandhi: false };
const suggestedSurname = pinyin(surname, options);
// 结果仍要检查覆盖状态，并与用户覆盖/候选已定读音分别管理。
```

## 许可与离线发布边界

pinyin-pro 官方根许可允许分发，并要求保留版权和许可。实际安装时还应检查 npm 包中的许可证，构建发布时把完整声明复制到本站 `licenses/`，数据说明给出组件、版本和来源。许可文件复制到站点并不代表上游对姓名正确性提供担保。[S3]

本版先使用核心包及项目自行维护的候选修正，不额外加载 `@pinyin-pro/data`。该扩展包虽声明 MIT，但其 README 区分现代词典、jieba 完备词典、生僻字等不同来源；本次仅核验其说明和许可，没有逐个审查数据生产链，也没有证明本项目需要这些扩展。[S12]

pinyin-data 也不能将仓库中的全部文本笼统视为同一份纯 Unicode 数据：README 列有 Unihan、手工修正、汉典、CC-CEDICT 等来源。**本次查看的 `merge_unihan.py` 并未将 `cc_cedict.txt` 或 `zdic.txt` 直接纳入 `pinyin.txt` 的生成流程**，不应反过来宣称现有合并文件一定含它们。若以后选用 CC-CEDICT 派生文件，应另核对其来源和许可；CC-CEDICT 官网标明 CC BY-SA 4.0。不能用外层 MIT 标签代替逐文件的来源记录。[S8][S13]

如直接使用 Unihan，固定 `https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip`，而非 `latest`；下载后记录真实摘要并保留 Unicode 许可。本次已核对 18.0.0 的正式发布说明和属性文档，没有下载 ZIP 或生成其摘要。[S9][S11]

## 五行分类为何需要独立编辑数据

仓库现有诗词记录的核心是作者、题名、正文和来源；候选编辑表提供名字、定位短句、诗集、意象和释意，未包含汉字五行字段。[S14] 从诗句命中字词，只能核验出处，不能据此推导五行。

Unihan 的 `kMandarin` 是常用普通话读音属性；`kRSUnicode` 是部首笔画索引。官方列出的属性没有本项目的金、木、水、火、土分类。部首存在归部与字形差异，因此“取到某个部首”也不足以证明某一姓名学属性。[S9]

据此，本项目的五行结果应当是**有依据的编辑判断**，不是 Unicode 属性、科学测量或通用权威结论。推荐执行方式：

| 记录 | 建议字段与规则 |
| --- | --- |
| 字形事实 | 字符/码点、使用字形、部首、事实来源及版本；缺失保留空值，不从字形外观硬猜 |
| 分类判断 | 元素或空值、规则版本、部首线索、字义说明、适用字形、参考来源、状态 |
| 复核 | 主体、日期、具体检查项和证据；程序校验、AI 辅助编辑、实际人工复核分别记录 |
| 争议/未知 | 不贡献筛选元素；在结果中解释原因，不自动归入“土”等兜底分类 |
| 发布 | 只让符合已确认审核门槛的判定参与命中；字典来源证明部首/字义，不冒充它也支持本站五行结论 |

这部分不引入八字、喜用神或数理推算；不为了提高五行筛选覆盖率而批量补成“已复核”。首批属性可以只覆盖已上线候选所需汉字，其余保留未知，并公布实际覆盖和争议量。

## 实施验收建议

- 在依赖实际安装后核对版本、lockfile、随包许可和离线构建；本记录不替代这些检查。
- 用常见姓、多音姓、复姓和未覆盖汉字检查默认读音、备选、用户覆盖与未知提示；复姓不能按首字截断。
- 候选读音不受姓氏模式污染；显式关闭变调；纠音后重算全名提示且不污染下一次查询。
- 五行属性有真实依据和审核状态；未知/争议字不贡献元素；只有另一个已复核字满足时才按已有规则通过。
- 浏览器网络走查确认无第三方字典请求，来源与许可进入静态发布目录。

## 一手资料索引

- [S1：pinyin-pro 3.29.5 release](https://github.com/zh-lx/pinyin-pro/releases/tag/3.29.5)。
- [S2：固定提交的核心 package.json](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/pinyin-pro/package.json)；[仓库管理包](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/package.json)。
- [S3：pinyin-pro MIT LICENSE](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/LICENSE)。
- [S4：pinyin API](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/docs/zh/docs/use/pinyin.md)；[默认参数源码](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/pinyin-pro/lib/core/pinyin/index.ts)；[参数表](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/docs/zh/.vitepress/theme/components/basic-params-table.vue)。
- [S5：姓氏表](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/pinyin-pro/lib/data/surname.ts)；[姓氏测试](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/pinyin-pro/test/surname.test.js)。
- [S6：polyphonic 官方文档](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/docs/zh/docs/use/polyphonic.md)；[识别与未知回退源码](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/pinyin-pro/lib/core/polyphonic/index.ts)。
- [S7：自定义拼音官方文档](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/docs/zh/docs/use/customPinyin.md)。
- [S8：pinyin-data README](https://github.com/mozillazg/pinyin-data/blob/056e333e26926c3f532519264ec32a6c71aafed2/README.md)；[MIT LICENSE](https://github.com/mozillazg/pinyin-data/blob/056e333e26926c3f532519264ec32a6c71aafed2/LICENSE)；[合并脚本](https://github.com/mozillazg/pinyin-data/blob/056e333e26926c3f532519264ec32a6c71aafed2/merge_unihan.py)；[数据版本头](https://github.com/mozillazg/pinyin-data/blob/056e333e26926c3f532519264ec32a6c71aafed2/pinyin.txt#L1-L18)。
- [S9：Unicode 18.0.0 / UAX #38 revision 41](https://www.unicode.org/reports/tr38/tr38-41.html)，重点 `kMandarin`、`kRSUnicode` 与属性列表。
- [S10：Unicode License v3](https://www.unicode.org/license.txt)。
- [S11：Unicode 18.0.0 正式 UCD 说明](https://www.unicode.org/Public/18.0.0/ucd/ReadMe.txt)。
- [S12：官方扩展字典说明](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/data/README.md)；[扩展字典 LICENSE](https://github.com/zh-lx/pinyin-pro/blob/0785234b4dc0fa3ea9f244e3d77703b2df6a9db4/packages/data/LICENSE)。
- [S13：CC-CEDICT 官方许可说明](https://cc-cedict.org/wiki/)。
- [S14：本仓库候选源基线](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/site/src/data/name-seeds.json)；[规范数据构建](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/scripts/build-data.mjs)。
