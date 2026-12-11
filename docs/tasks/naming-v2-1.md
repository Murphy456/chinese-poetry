# 起名推荐v2.1 · 任务与验收索引

规格日期：2026-12-11；发布验收：2026-12-12。Q1–Q7及7项拆分已确认。[PR #34](https://github.com/Murphy456/chinese-poetry-tools/pull/34)已合并至master，合并后的完整构建、26项Node检查、真实浏览器检查与Pages部署通过；公网manifest和实际交互验收通过。见[发布记录](../verification/2026-12-12-naming-v2-1-release.md)。

[规格总任务 #26](https://github.com/Murphy456/chinese-poetry-tools/issues/26) · [v2.1 spec](../specs/poetry-naming-v2-1.md) · [研究与基线](../research/2026-12-11-naming-recommendation-options.md)

## 本轮7项交付

| Issue | 可验收交付 | 优先级 | Blocked by | 状态 |
| --- | --- | --- | --- | --- |
| [R01 · #27](https://github.com/Murphy456/chinese-poetry-tools/issues/27) | 修正单字标签，让单字偏好查询真正生效 | P0 | 无 | 已上线，技术验收完成 |
| [R02 · #28](https://github.com/Murphy456/chinese-poetry-tools/issues/28) | 复核双字标签，公布实际偏好组合覆盖 | P0 | 无 | 已上线，技术验收完成 |
| [R03 · #29](https://github.com/Murphy456/chinese-poetry-tools/issues/29) | 实现推荐与其他灵感分区，按真实偏好解释结果 | P0 | [R01 · #27](https://github.com/Murphy456/chinese-poetry-tools/issues/27)、[R02 · #28](https://github.com/Murphy456/chinese-poetry-tools/issues/28) | 已上线，技术验收完成 |
| [R04 · #30](https://github.com/Murphy456/chinese-poetry-tools/issues/30) | 加入可开关的姓氏重字与有限谐音排序 | P0 | [R03 · #29](https://github.com/Murphy456/chinese-poetry-tools/issues/29) | 已上线，技术验收完成 |
| [R05 · #31](https://github.com/Murphy456/chinese-poetry-tools/issues/31) | 同档分散展示相似名字，建立可复现的首批推荐 | P1 | [R04 · #30](https://github.com/Murphy456/chinese-poetry-tools/issues/30) | 已上线，技术验收完成 |
| [R06 · #32](https://github.com/Murphy456/chinese-poetry-tools/issues/32) | 实现主动换批、独立已看进度与返回旧批 | P0 | [R05 · #31](https://github.com/Murphy456/chinese-poetry-tools/issues/31) | 已上线，技术验收完成 |
| [R07 · #33](https://github.com/Murphy456/chinese-poetry-tools/issues/33) | 完成推荐改进的综合验收与发布准备 | P0 | [R06 · #32](https://github.com/Murphy456/chinese-poetry-tools/issues/32) | 已上线，技术验收完成 |

两项数据任务可先分别推进；R03需要两类候选的可靠标签与覆盖。R04依赖R03的偏好等级与分区；R05在R04确定的偏好及提醒档内挑选，不能跨档；R06复用R05的种子与选批结果管理历史、已看与耗尽；R07验证贯通后的完整行为。工程文件冲突由集成处理，不增加虚假业务阻断。

各项都包含编辑/查询或状态处理、页面可见行为及必要检查，能独立演示；不按“先写所有数据层、再写所有页面”拆成无法验收的横向任务。

## 已确认规则

- 明确条件严格满足；所有已选软偏好明确命中者进入推荐，部分匹配单列其他灵感。
- 部分匹配时性别倾向优先，再看风格/寓意；中性兼容与未知分开解释。
- 推荐最多8个，不足不凑；两区数量、解释与集合真实。
- 两个姓氏开关默认开启、可分别关闭，只影响同等偏好的先后，不排除候选；未知不冒充检查通过，声调只提示。
- 同档减少重字、同诗、相近意象集中；种子不越过偏好和提醒档。
- 本轮相同有效查询保持当前批；主动换批优先展示本区未看候选，返回旧批不重洗；刷新新轮，只用页面内存。
- 修复现有228组双字与55个唯一单字的标签，不为数量强行扩充；真实缺口清单关联#17。

精确规则以spec为准，本表提供任务导航。每项正文列有验收清单、父任务和真实阻断编号。

## 验收与发布状态

[实现与两路评审记录](../verification/2026-12-11-naming-v2-1-implementation.md) · [标签覆盖与缺口](../research/2026-12-11-naming-preference-coverage.md)。Standards与Spec复核发现的两项问题均已修复，原始语料、许可与稳定身份未改；实际人工审定继续保留。

沿用真实语料构建/查询和浏览器完整操作两类高层检查。覆盖数据来源与审核、单/双字偏好、分区不变量、姓氏开关/纠音、同档多样化、稳定批次/耗尽/返回、360/768/1280、键盘、旧收藏及飞花令。

R07已核对合并提交188150541a4e4bced99cc920f55fad648c11b7c9、合并后CI与Pages部署、公网manifest及真实页面行为。新地址/chinese-poetry-tools/的首页、起名、飞花令和数据说明均返回200；起名分区与换批已实测。证据见[本次发布记录](../verification/2026-12-12-naming-v2-1-release.md)，不复用旧v2发布记录证明新版本。

## 既有未完成事项继续保留

- [#6](https://github.com/Murphy456/chinese-poetry-tools/issues/6)：实际语境读音与家族读法人工复核。
- [#9](https://github.com/Murphy456/chinese-poetry-tools/issues/9)、[#10](https://github.com/Murphy456/chinese-poetry-tools/issues/10)、[#11](https://github.com/Murphy456/chinese-poetry-tools/issues/11)、[#12](https://github.com/Murphy456/chinese-poetry-tools/issues/12)：候选内容与综合人工审定。
- [#13–#24的后续方向](naming-backlog.md)：全部继续保留；其中#17承接更大候选目录评估，#21承接收藏备份/同步评估。
- 本轮不新增用户画像或喜欢/不喜欢学习、不持久保存浏览进度；如后续启动，先另行明确需求。
- [v2任务记录](naming-v2.md)继续保留历史技术验收与实际人工待办，不把旧任务整体标成新版本完成。

本轮不修改或关闭既有父任务#2，也不因发布本规划修改旧人工及backlog issues的状态。
