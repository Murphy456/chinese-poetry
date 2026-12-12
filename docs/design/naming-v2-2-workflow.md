# 候选发现、审核与批次对照

先运行 `npm ci` 和 `npm run build`。原始语料只读。以下离线命令在仓库根目录执行。查询目标指导查找，实际标签要逐条编辑。

## 查找材料

从既有双字原句中找单字时，默认扫描所有候选引用的正文段落。用 `--new-only` 可跳过已入库名字。

```sh
node scripts/naming/discover.mjs --names 安,和,宜,平,竹,岚,芷,辰,晖,昭,铃,城 --output /tmp/singles.json
node scripts/naming/discover.mjs --new-only --output /tmp/missing-singles.json
```

查双字时可扫描五类正文，或用 `--collection tang` 限定范围。扫描不会使用标题、作者和注释。

```sh
node scripts/naming/discover.mjs --names 清安,清宁,清婉,清妍,清朗,清越,清羽 --all-corpus --output /tmp/doubles.json --decisions docs/verification/naming-v2-2/reviews.json
node scripts/naming/discover.mjs --names 日新,向荣 --all-corpus --output /tmp/target.json --query '{"length":"2","gender":"neutral","style":"simple","meaning":"aspiration"}'
```

输出含扫描路径、源码版本、目标查询、完整上下文、原文及简体字位、名字身份与出处身份。同一命令对同一输出重复执行不增加记录。`--decisions` 跳过无新证据的已否决出处，其他出处照常发现。分类区分新名字、已有出处和新增出处。已否决的来源保留在审核表，同一命令会将它们排除出待审输出。取字连贯不代表语义成立，“清羽”仍要编辑否决。

## 逐条编辑与发布

在 `docs/verification/naming-v2-2/reviews.json` 为每个出处保存处理决定、原文上下文、两套字位、独立释意和选读、标签依据、实际主体、日期、风险与批次。`keep`、`revise`、`human-pending`、`reject` 分别对应保留、修改后复审、待人工决定、剔除。未发生的人工意见和未记录耗时保持空值。收到真实人工决定时使用 `human-editorial`，在 `humanReview` 中注明实际 reviewer、date、evidence，并与条目审核主体对应，仍须通过程序核验。

只有 `keep` 且 `risk=low` 的新增内容可写入候选目录。双字写入 `candidates`，单字写入经核验的双字来源的 `singles`，两者分别记录 `sourceId` 和 `reading`。每项的独立内容须与审核表 `profile` 一致，子级单字由自己的审核记录控制。修改内容后同步更新审核依据。

构建会再次读取原始文件，检查完整上下文、身份、字位、连续取字、审核状态、标签和已发布内容的一致性。同字多出处不能提供互相冲突的标签。新单字有自己的读音，不继承父级的未来改动。存疑内容留在审核表，网站只发布构建通过的目录。

旧“景行”保留原身份和明确的待人工读音提示，新出处“宁”因标签冲突暂不发布。页面和复制显示编辑方式与程序核验，历史收藏仍保留保存时的出处、拼音及解释。

## 复测与撤回

固定基线 `baseline.json` 包含 V2.1 历史测试目录、字典、150 组名单和七次场景。它是有意提交的测试资料，不参与网站构建。生成基线时使用 `--baseline`，现有基线不会被覆盖。

```sh
npm run build
node scripts/naming/report.mjs
npm test
npm run test:browser
```

`comparison.json` 报告全部组合的名单与差异，固定原有 100 组目标，列出仍为空、新增为空、减少和各自原因需要结合逐条审核表核对。`previousBatch` 与试审批次比较。`program` 列出每项来源核验与实际发布状态，测量数据注明环境和口径。

```sh
node scripts/naming/rollback.mjs --batch target-01 --output /tmp/catalog-before-target.json
```

撤回命令只输出可检查的目录。核对后替换候选文件，再运行构建和对照，保留原审核记录。先撤后续批次，再撤其依赖批次，现有原始语料与历史收藏无需更改。
