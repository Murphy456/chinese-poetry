# 起名与工具合集 · 后续任务

日期：2026-12-11。用户明确要求：未纳入本版的内容也保留为后续任务。

下表保留起名 v2 时的原始评估方向与优先级。2026-12-12 更新见[路线图](../roadmap.md)和 [V2.3 任务](search-v2-3.md)。#21 和 #23 各有部分范围进入 V2.3 规格，其余仍待评估。

| Issue | 保留方向 | 建议优先级 | 状态 |
| --- | --- | --- | --- |
| [F01 · #13](https://github.com/Murphy456/chinese-poetry/issues/13) | 评估并规划生肖相关起名偏好 | P2 | 待评估、未排期 |
| [F02 · #14](https://github.com/Murphy456/chinese-poetry/issues/14) | 评估康熙笔画与三才五格的规则和呈现 | P2 | 待评估、未排期 |
| [F03 · #15](https://github.com/Murphy456/chinese-poetry/issues/15) | 评估生辰八字、历法与喜用神功能边界 | P2 | 待评估、未排期 |
| [F04 · #16](https://github.com/Murphy456/chinese-poetry/issues/16) | 保留第二套汉字五行口径及规则切换评估 | P2 | 待评估、未排期 |
| [F05 · #17](https://github.com/Murphy456/chinese-poetry/issues/17) | 评估更大候选库、自动提取与全量语料利用 | P2 | 待评估、未排期 |
| [F06 · #18](https://github.com/Murphy456/chinese-poetry/issues/18) | 评估方言、连读变调与姓名发音音频 | P3 | 待评估、未排期 |
| [F07 · #19](https://github.com/Murphy456/chinese-poetry/issues/19) | 规划姓名分享卡片与图片导出 | P3 | 待评估、未排期 |
| [F08 · #20](https://github.com/Murphy456/chinese-poetry/issues/20) | 评估改名、笔名和网名的专用流程 | P3 | 待评估、未排期 |
| [F09 · #21](https://github.com/Murphy456/chinese-poetry-tools/issues/21) | 评估收藏备份、跨设备同步与协作 | P3 | 本地导入导出纳入 V2.3，云同步与协作暂缓 |
| [F10 · #22](https://github.com/Murphy456/chinese-poetry/issues/22) | 规划五代词、元曲等新诗集接入 | P2 | 待评估、未排期 |
| [F11 · #23](https://github.com/Murphy456/chinese-poetry-tools/issues/23) | 保留工具合集扩展：多字检索、主题选句与飞花令玩法 | P3 | 查诗纳入 V2.3，主题选句与玩法后置 |
| [F12 · #24](https://github.com/Murphy456/chinese-poetry/issues/24) | 深化字形、书写便利与生僻字提示 | P3 | 待评估、未排期 |

## 如何启动

1. 先完成issue中的资料核验、方案/原型或独立规格，明确规则依据、限制、许可和验收。
2. 原有“纯静态、无账号、无外部API、原始数据不改”仍有效；涉及改变边界的方案单独决定，不能凭backlog直接扩大架构。
3. 功能范围确认后再拆可实施任务并排期。调研没有虚构的v2阻断；实际集成若依赖前置功能，再写真实依赖。
4. F02的笔画资料可为F04提供输入，但两者不是同一种规则；F03不能简单由手动五行推导。
5. 自动候选发现始终保留出处、语境和适用性复核；未来规模扩大不等于允许未审核运行时结果直接上线。

## 与本版及硬边界的区别

[本版10项任务](naming-v2.md)已经明确交付和验收；本表是后续评估，不计入v2验收数量。

“不得编造出处、数据和审核”“不得给虚假精确评分、登记保证或命运预测”等属于持续质量边界，不是被推迟的功能。拒绝伪造不应转化为将来恢复伪造的任务。
