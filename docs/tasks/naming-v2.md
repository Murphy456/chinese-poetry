# 起名v2 · 任务与验收索引

日期：2026-12-11；[PR #25](https://github.com/Murphy456/chinese-poetry/pull/25)已合并到master并上线，Pages部署与公网技术验收通过。候选为AI辅助编辑，人工审定继续保留待办。见[发布记录](../verification/2026-12-11-naming-v2-release.md)。

[规格总任务 #2](https://github.com/Murphy456/chinese-poetry/issues/2) · [v2 spec](../specs/poetry-naming-v2.md) · [仓库规划](../design/naming-v2-repository.md) · [后续任务](naming-backlog.md)

推荐改进v2.1已上线：[v2.1规格与7项任务](naming-v2-1.md) · [发布记录](../verification/2026-12-12-naming-v2-1-release.md)。本表继续记录v2已完成技术项与实际人工待办，不因新版本清空历史。

| Issue | 可验收交付 | 优先级 | 前置任务 | 当前状态 |
| --- | --- | --- | --- | --- |
| [N01 · #3](https://github.com/Murphy456/chinese-poetry/issues/3) | 升级起名数据合同与仓库分层，保持查询和旧收藏可用 | P0 | 无 | 已上线，技术验收完成 |
| [N02 · #4](https://github.com/Murphy456/chinese-poetry/issues/4) | 实现基础与高级表单、辈分字位置和避讳约束 | P0 | [N01](https://github.com/Murphy456/chinese-poetry/issues/3) | 已上线，技术验收完成 |
| [N03 · #5](https://github.com/Murphy456/chinese-poetry/issues/5) | 加入性别倾向、风格和寓意排序及匹配说明 | P0 | [N01](https://github.com/Murphy456/chinese-poetry/issues/3) | 已上线，技术验收完成 |
| [N04 · #6](https://github.com/Murphy456/chinese-poetry/issues/6) | 展示姓名读音，支持姓氏纠音与常见谐音提示 | P0 | [N01](https://github.com/Murphy456/chinese-poetry/issues/3) | 功能已上线；语境读音人工复核待完成 |
| [N05 · #7](https://github.com/Murphy456/chinese-poetry/issues/7) | 接通可查依据的汉字五行与两种筛选模式 | P0 | [N01](https://github.com/Murphy456/chinese-poetry/issues/3) | 已上线，技术验收完成 |
| [N06 · #8](https://github.com/Murphy456/chinese-poetry/issues/8) | 完善结果解释、原句上下文与收藏兼容 | P0 | [N02](https://github.com/Murphy456/chinese-poetry/issues/4)、[N03](https://github.com/Murphy456/chinese-poetry/issues/5)、[N04](https://github.com/Murphy456/chinese-poetry/issues/6)、[N05](https://github.com/Murphy456/chinese-poetry/issues/7) | 已上线，技术验收完成 |
| [N07 · #9](https://github.com/Murphy456/chinese-poetry/issues/9) | 扩充诗经、楚辞候选并逐组复核接入页面 | P1 | [N01](https://github.com/Murphy456/chinese-poetry/issues/3) | 候选已上线，AI辅助编辑；待人工复核 |
| [N08 · #10](https://github.com/Murphy456/chinese-poetry/issues/10) | 扩充唐诗候选并逐组复核接入页面 | P1 | [N01](https://github.com/Murphy456/chinese-poetry/issues/3) | 候选已上线，AI辅助编辑；待人工复核 |
| [N09 · #11](https://github.com/Murphy456/chinese-poetry/issues/11) | 扩充宋诗、宋词候选并补齐总量与覆盖 | P1 | [N01](https://github.com/Murphy456/chinese-poetry/issues/3) | 候选已上线，AI辅助编辑；待人工复核 |
| [N10 · #12](https://github.com/Murphy456/chinese-poetry/issues/12) | 完成起名v2综合验收与发布准备 | P0 | [N02](https://github.com/Murphy456/chinese-poetry/issues/4)、[N03](https://github.com/Murphy456/chinese-poetry/issues/5)、[N04](https://github.com/Murphy456/chinese-poetry/issues/6)、[N05](https://github.com/Murphy456/chinese-poetry/issues/7)、[N06](https://github.com/Murphy456/chinese-poetry/issues/8)、[N07](https://github.com/Murphy456/chinese-poetry/issues/9)、[N08](https://github.com/Murphy456/chinese-poetry/issues/10)、[N09](https://github.com/Murphy456/chinese-poetry/issues/11) | 技术发布验收完成；内容人工审定待完成 |

## 实施顺序

N01先完成兼容合同。之后N02–N05和三批候选可以按真实依赖推进，不人为串行。N06必须等表单、排序、读音和五行贯通；N10等待所有功能及候选批次。

每个issue都包含用户可见交付、验收项和真实阻断issue引用。ready-for-agent表示任务说明已准备好；有前置任务的issue仍须等待，不能把标签理解为所有任务都可立刻同时启动。优先级不改变最终必需验收范围。

## 本版验收口径

- 200–300组不同双字名字，派生单字、简繁和同名多个出处不重复计数；逐组复核出处、语境、释意和适用性，审核记录真实。
- 文字/来源/位置/五行硬条件严格满足，偏好只排序；无结果不偷偷放宽。
- 五行依据可查，争议未知如实显示；姓名读音可纠正，有限谐音提示不冒充全面检测。
- 真实数据与浏览器行为验收覆盖旧收藏、移动端、键盘、子路径和飞花令回归；体积小于850MiB。
- 已按用户“合并上线”指令完成部署和公网验证；实际人工内容审定仍是未完成验收项，不因发布而关闭。

## 本次候选实数

总计228组不同双字名：诗经57、楚辞37、唐诗68、宋诗23、宋词43；较v1新增185。各批次不为凑数强行均分。55个独立批准的单字取用不计入双字数量。古义读音、异文、神话祭仪或离别背景的人工讨论点列于[候选研究](../research/2026-12-11-naming-candidate-review.md)。

## 后续内容不会遗失

生肖、三才五格、八字及其他未纳入方向都已建真实backlog issues，见[后续任务索引](naming-backlog.md)。它们不是v2验收阻断，不因本清单发布而自动启动。

任务进展以GitHub issue为准；完成或变更范围时同步此索引，不保留互相矛盾的状态。
