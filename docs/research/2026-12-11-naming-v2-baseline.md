# 起名v2：现状核对

日期：2026-12-11；基线提交：4725ce8335f6941a185e51531532082eafe36235。仅核对仓库事实，不把规划写成已实现。

| 事实 | 对新版本的影响 | 一手依据 |
| --- | --- | --- |
| 网站Vite＋原生JS，纯静态、多页面，master发布 | 沿用现有构建与Pages，无需新建后端 | [v1规格](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/docs/specs/poetry-toolbox-v1.md) |
| 起名源为43组五元数组候选，有名字/定位短句/诗集/意象/释意 | 需扩展稳定候选与属性合同，不能假定已有字典 | [候选源](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/site/src/data/name-seeds.json) |
| 构建逐候选核验原始出处，产物含稳定诗作UID及源定位 | 可复用，不从头造来源层 | [构建](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/scripts/build-data.mjs) |
| 当前有姓氏/字数/意象/诗集/包含/避开；姓氏主要拼接 | 性别/读音/五行是新增能力，不能只增控件 | [查询](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/site/src/lib/core.js) |
| 现有真实来源、筛选、全量索引与稳定收藏身份测试 | 延续高层行为验收 | [测试](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/tests/core.test.mjs) |
| 原始语料和LICENSE需保留，产物不提交Git | 新属性另存编辑层 | [AGENTS](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/AGENTS.md) |
| 当前构建约437MiB，既有预算小于850MiB | 起名不下载全库，保留容量验收 | [开发合同](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/CONTRIBUTING.md) |
| 旧任务约定Issues关闭；本轮明确要求并确认创建 | 已按授权开启Issues，新任务不再仅存Markdown | [旧任务](https://github.com/Murphy456/chinese-poetry/blob/4725ce8335f6941a185e51531532082eafe36235/docs/tasks/v1.md) |

未发现既有专用汉字五行、拼音/姓氏读音及性别倾向资料。具体数据源、许可与适用性需在N01/N04/N05中核验；本说明不宣称已选定权威字库。200–300组是v2目标，线上现有43组不能改写成已完成扩充。

2026-12-11复核：[GitHub仓库元数据](https://api.github.com/repos/Murphy456/chinese-poetry)当前has_issues为true；设置页已显示Issues勾选，真实任务已创建。旧任务文档仅作为先前关闭状态的证据。
