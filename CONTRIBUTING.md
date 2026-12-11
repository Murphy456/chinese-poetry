# 开发与扩展

需要 Node.js 24。仓库原始数据约 160 MB，构建后的站点数据约 437 MiB；运行站点首页只加载小型统计文件，起名加载候选表，飞花令按字和分页读取分片。不要把整个仓库直接发布到 Pages。

## 本地开发

```sh
npm ci
npm run data:build
npm run dev
```

`npm run check` 重建全部数据和静态页面，再验证真实来源与检索索引。`npm run preview` 预览生产构建。静态页面依赖 fetch 和 Worker，需要 HTTP 服务，不支持双击 file:// 打开。

## 目录

| 路径 | 用途 |
| --- | --- |
| 原有中文目录 | 上游语料，原样保留 |
| site/index.html、naming/、feihua/、about/ | 独立页面入口，直接刷新可用 |
| site/src/lib/core.js | 数据合同与纯筛选函数 |
| site/src/lib/data.js、search-worker.js | 按需读取、二进制索引与后台检索 |
| site/src/data/tools.js | 工具入口注册表 |
| site/src/data/name-seeds.json | 名字、定位原句、诗集、意象、编辑释意 |
| scripts/build-data.mjs | 语料适配、去重、原文保留、简体副本、索引和分片 |
| docs/ | 研究、spec、任务、验收 |

## 数据合同

构建产物在 `site/public/data/`：manifest 描述结构版本、来源摘要和实际统计；names 保存已核验候选；poems 按 256 条分片，包含原文、简体、作者、词牌/题名、源文件与记录序号；lines 按 2048 条分片，记录分句与诗作 ID。

chars 下每个 Unicode 码点一个 `.bin` 文件，文件名为十六进制码点。内容为小端 uint32 数量，后接 N 个 uint32 诗句 ID，再接 N 个 uint16 元信息。元信息第 0–6 位表示命中字在第 1–7 字的出现，第 7–8 位为五言/七言标识，第 9–11 位为诗集编号。重复字的位置全部保留。首版飞花令只接受单个汉字。

分句不跨标点，不把包含缺字、拉丁符号或注记的分句清洗成虚构诗句。原作详情保留未进入索引的正文。简体转换并非校勘，不把「牀前看月光」等原始异文改为常见背诵版本。名字出处必须实际包含候选字与定位短语，构建失败必须修正候选。

## 增加工具或语料

1. 新工具添加独立页面入口、Vite input 与工具注册；复用收藏、来源和详情层。
2. 新语料在 COLLECTIONS 注册，并在构建脚本中添加适配器，避免将作者表、排行、重复选集当诗作。
3. 新候选加入 name-seeds，逐条编写释意；不用批量截取任意两个字冒充精挑名字。
4. 若诗集超过 8 类、索引语义或分片合同变化，升级 manifest version 与二进制格式。

## GitHub Pages 首次启用

当前仓库已启用 Pages，选择 GitHub Actions，并完成首次上线。正常修改 master 的代码或语料会自动发布；下列步骤供新 fork 参考。

仓库是 fork，可能默认未开启 Actions、Issues、Pages；这三项需要仓库设置能力，代码提交本身不会开启。

1. 如 Actions 页面提示工作流停用，选择启用工作流。
2. Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。
3. 合并功能 PR 到 master；或在 Actions → Poetry toolbox → Run workflow 选择 master。
4. 等 build 和 deploy 都成功，使用 deploy 的 page_url；确认首页、naming/、feihua/ 直接访问及刷新可用，才能记录为已上线。
5. 如需 GitHub Issues，Settings → General → Features 勾选 Issues，再把 docs/tasks/v1.md 各项建立为 issue。

部署工作流不需要个人 token、付费服务或额外服务器；首次开启 Pages 不能仅靠 GITHUB_TOKEN 自动完成。后续 master 代码或语料变更会自动构建。
