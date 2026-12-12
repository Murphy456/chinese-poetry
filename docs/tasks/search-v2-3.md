# 诗间 V2.3 · 实施任务与依赖

[总任务 #46](https://github.com/Murphy456/chinese-poetry-tools/issues/46) · [正式规格](../specs/poetry-search-v2-3.md) · [路线图](../roadmap.md)

四轮需求已确认。已按负责人确认启动开发，分支结果见[验收记录](../verification/search-v2-3/README.md)。表中前置只列直接依赖，按 GitHub 各项验收记录判断进度。

| 任务 | 交付结果 | 前置 | 规格 |
| --- | --- | --- | --- |
| [S01 · #47](https://github.com/Murphy456/chinese-poetry-tools/issues/47) | 用全库验证静态检索的速度、容量和准确性 | 无 | §1、§3、§7–8 |
| [S02 · #48](https://github.com/Murphy456/chinese-poetry-tools/issues/48) | 凭半句诗找到原作，按作品合并并标出跨句 | #47 | §2、§3、§8 |
| [S03 · #49](https://github.com/Murphy456/chinese-poetry-tools/issues/49) | 综合查诗句、作者和作品，组合筛选与分页 | #48 | §2–3 |
| [S04 · #50](https://github.com/Murphy456/chinese-poetry-tools/issues/50) | 从首页直接查诗，管理最近 10 条记录 | #49 | §1–2、§7 |
| [S05 · #51](https://github.com/Murphy456/chinese-poetry-tools/issues/51) | 从命中位置读全文，复制并分享稳定作品链接 | #48 | §3–4 |
| [S06 · #52](https://github.com/Murphy456/chinese-poetry-tools/issues/52) | 打开作者页，在该作者的作品内继续查找 | #49、#51 | §3–4 |
| [S07 · #53](https://github.com/Murphy456/chinese-poetry-tools/issues/53) | 在作品页按作者和关键词继续阅读 | #52 | §4 |
| [S08 · #54](https://github.com/Murphy456/chinese-poetry-tools/issues/54) | 在查诗与起名之间带字跳转，区分灵感和审核出处 | #49、#51 | §3、§5 |
| [S09 · #55](https://github.com/Murphy456/chinese-poetry-tools/issues/55) | 分类查找收藏，安全备份并恢复到本机 | #49、#51 | §5–6 |
| [S10 · #56](https://github.com/Murphy456/chinese-poetry-tools/issues/56) | 统一全站阅读、表单与加载反馈，复测窄屏和键盘 | #50、#53、#54、#55 | §2–7 |
| [S11 · #57](https://github.com/Murphy456/chinese-poetry-tools/issues/57) | 完成全库对照、性能复测和跨工具验收，提交发布建议 | #56 | §7–9 |

## 如何安排

1. **先查证。** S01 用全量语料核对结果、首批等待时间与站点体积。达不到静态方案目标时先给出差距及复测结果，另行决定技术方向。
2. **做出第一条可用路径。** S02 让「松间照」查到原句。S03 与 S05 可并行，随后从首页和作者页贯通到全文。
3. **做深阅读和复用。** S04、S06、S08、S09 按各自依赖推进。作者页就绪后做 S07。已有工具不得因新入口改变原规则。
4. **统一体验并复测。** 开发各功能时即覆盖 §7 交互要求，S10 汇总走查，S11 对照固定基线决定是否具备发布条件。发布需另行确认。

## 回溯四轮选择

| 决策 | 任务 |
| --- | --- |
| Q1–Q5 工具定位与首页 | S01–S04 |
| Q6–Q9 查询、展示和筛选 | S02、S03 |
| Q10–Q11 详情与互通 | S05、S08 |
| Q12–Q15 首页、命中和阅读规则 | S02、S04、S05、S07 |
| Q16–Q18 收藏、性能、历史 | S09、S01、S11、S04 |
| Q19–Q23 作者、输入、相关作品、选字和样式 | S06、S02、S07、S08、S10 |
| Q24–Q25 范围和交付 | 路线图与总任务，已确认开工，发布单独确认 |

验收记录应附构建版本、语料摘要、操作步骤、预期和实际结果。修复后重放原场景。未验证项目保留未完成状态。
