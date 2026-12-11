# 诗词工具合集：数据与静态站基础调研

核验日期：2026-12-11。基线：`Murphy456/chinese-poetry` 的 `master`，提交 `909646524737b70544ee7ae17cb76868a0bc8a55`。以下区分已核验事实与实现建议。

## 仓库现状

该仓库是 `chinese-poetry/chinese-poetry` 的公开 fork；默认分支为 `master`。开始本轮工作时，GitHub API 返回 `has_issues: false`、`has_pages: false`，因此建 issue 和发布 Pages 前还需要开启相应能力。原始内容以各文集目录内的 JSON 数据为主，尚无本站应用。

来源：[仓库元数据](https://api.github.com/repos/Murphy456/chinese-poetry)、[基线提交](https://github.com/Murphy456/chinese-poetry/commit/909646524737b70544ee7ae17cb76868a0bc8a55)。

## 数据清单与字段

下表直接遍历本地基线文件并解析 JSON 得到，条数不是去重后的作品数，也不是全部可用条数；体积为原 JSON 文件字节数总和。不得把上游 README 的近似数量作为构建结果。

| 文集 | 相对路径/匹配规则 | 文件数 | 原始记录数 | 原 JSON 字节数 | 主要字段 |
| --- | --- | ---: | ---: | ---: | --- |
| 唐诗 | `全唐诗/poet.tang.*.json` | 58 | 57,607 | 25,585,610 | `id`, `title`, `author`, `paragraphs` |
| 宋诗 | `全唐诗/poet.song.*.json` | 255 | 254,248 | 109,125,088 | `id`, `title`, `author`, `paragraphs` |
| 宋词 | `宋词/ci.song.*.json` | 23 | 21,053 | 8,861,414 | `rhythmic`, `author`, `paragraphs` |
| 诗经 | `诗经/shijing.json` | 1 | 305 | 156,972 | `title`, `chapter`, `section`, `content` |
| 楚辞 | `楚辞/chuci.json` | 1 | 65 | 141,832 | `title`, `section`, `author`, `content` |

重要细节：

- 唐宋诗数据均有 `id`；宋词没有 `id`，`rhythmic` 是词牌而非独立作品题名。
- 唐诗 4 条、宋诗 23 条的 `paragraphs` 为空。构建应记录跳过原因，不能把空正文送入检索。
- `宋词/ci.song.2019y.json` 有额外记录，仅匹配纯数字文件名会漏掉它。
- 唐宋诗、宋词的部分记录含 `tags`；唐诗少量记录含 `notes`，宋词少量记录含 `prologue`。它们不是每条都有的必填字段。
- 作者元数据、数据库文件、格律和排名属于其他用途，不应因位于同目录就直接并入正文语料。

来源：基线中的[唐诗样例](https://github.com/Murphy456/chinese-poetry/blob/909646524737b70544ee7ae17cb76868a0bc8a55/全唐诗/poet.tang.0.json)、[宋词样例](https://github.com/Murphy456/chinese-poetry/blob/909646524737b70544ee7ae17cb76868a0bc8a55/宋词/ci.song.0.json)、[诗经](https://github.com/Murphy456/chinese-poetry/blob/909646524737b70544ee7ae17cb76868a0bc8a55/诗经/shijing.json)、[楚辞](https://github.com/Murphy456/chinese-poetry/blob/909646524737b70544ee7ae17cb76868a0bc8a55/楚辞/chuci.json)，以及对上述文件集合的本地逐文件统计。

## 原文、简繁与检索

上游明确说明唐宋诗以繁体存储，仍存在错误；宋词以简体分发，但保留部分繁体、异体字。直接做字面检索会让“云”和“雲”等查询表现不同。简繁转换不能代替古籍校勘。

来源：[全唐诗说明](https://github.com/chinese-poetry/chinese-poetry/blob/master/全唐诗/README.md)、[宋词说明](https://github.com/chinese-poetry/chinese-poetry/blob/master/宋词/README.md)。

实现建议：

1. 原始 JSON 保持不动；应用的构建产物另放目录。
2. 统一数据对象包含稳定 ID、文集、题名或词牌、作者、原文行、简体检索行、源路径和记录位置。无作者的诗经不要补造个人作者。
3. 构建时生成简体检索文本；输入查询用同一规则规范化。保留原文用于展示和核对出处。显示“简体阅读”时明确这是转换后的文本。
4. 用 OpenCC 系词库处理转换，不维护少量手写字表冒充完整转换。`opencc-js` 可运行于 Node 与浏览器，便于统一两端规则。锁定版本，并保留实际发布包的许可证和第三方声明。
5. 不假定转换前后字符位置相同：按最终显示文本匹配高亮，或显式维护映射。
6. 区分正文原有句号、逗号等断句边界。飞花令的“第几个字”按去除标点后的单句计算，并在界面说明；不要把两句间标点算作字符。

依据：[OpenCC 一手项目说明](https://github.com/BYVoid/OpenCC)、[opencc-js 官方仓库](https://github.com/nk2028/opencc-js)。这里的结构、断句和打包方式属于本项目设计建议。

## 许可证与出处

仓库根目录的 MIT 许可证署名为 `Copyright (c) 2016 JackeyGao`，允许使用、修改与分发，同时要求在副本或实质部分保留版权及许可声明。网站应链接源仓库，并把 MIT 完整文本带入发布目录。新增依赖分别保留其许可声明。

来源：[基线 LICENSE](https://github.com/Murphy456/chinese-poetry/blob/909646524737b70544ee7ae17cb76868a0bc8a55/LICENSE)。

实现建议：每条查询或起名结果能回到源文件、原始作品和正文；解释性的起名寓意标为本站整理，不能伪装成原文注释。将“真实诗句出处”和“审美推荐”分开表述。

## GitHub Pages 部署

Pages 可以发布 HTML、CSS、JavaScript 及静态数据，不承担本站的服务端搜索。官方当前列明：发布站点最大 1 GB、源仓库建议不超过 1 GB；部署超过 10 分钟会超时；月带宽有 100 GB 软上限。每小时 10 次构建的软上限不适用于自定义 GitHub Actions 工作流。

来源：[GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)。

官方自定义流程采用 `configure-pages`、`upload-pages-artifact`、`deploy-pages`；部署 job 需要 `pages: write`、`id-token: write`，并建立 `github-pages` environment 与构建依赖。

来源：[Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

实现建议：

- 只发布站点构建目录，不把完整仓库、SQLite 文件、原图、测试数据和 Git 历史上传为 Pages artifact。
- 原始语料在构建时规范化、去重、分片；首页只取统计及工具元数据，进入工具后再按需取索引或语料。不要让首屏下载上百 MB JSON。
- 检索放在 Web Worker，显示加载进度与失败重试。只加载首批结果不能等同于只搜索首批数据；语料覆盖范围应明确。
- 资源路径和链接支持项目站点前缀 `/chinese-poetry/`；测试首页、工具页和深层链接刷新。
- 起名候选可用有出处的可维护候选集先上线，但要标明候选范围，不能声称遍历整个数据库或完成姓名学判断。
- 构建输出清单记录源提交、语料计数、过滤数、产物体积与格式版本。新增文集从适配器和清单扩展，不把目录规则散落在页面代码中。

## 首版验证建议

验证真实数据而非只验证页面存在：简繁同义查询、空查询、无结果、字位过滤、作者/文集过滤、翻页与换词竞态；起名结果的字词必须能在标示出处中核实；源路径不可失真。另走查手机、键盘操作、无 JavaScript 提示、静态子路径加载及失败重试。

以上验证范围为项目实施建议，不代表验证已完成；以最终验收报告为准。
