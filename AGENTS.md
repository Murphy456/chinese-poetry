# 诗词小工具 / 诗间

保留上游原始诗词 JSON 和 LICENSE。网站源码在 site/，脚本在 scripts/，规范与任务在 docs/。

- 修改前查看 docs/specs/poetry-toolbox-v1.md；起名v2另看 docs/specs/poetry-naming-v2.md 与 docs/design/naming-v2-repository.md。
- 本版任务在 docs/tasks/naming-v2.md，对应真实GitHub Issues；未纳入内容在 docs/tasks/naming-backlog.md，不能自动扩进v2。
- 修改推荐分层、姓氏排序、多样化或换批时，读取 docs/specs/poetry-naming-v2-1.md 和 docs/tasks/naming-v2-1.md；v2.1目前为已确认规划，不视为已实施。
- 数据产物 site/public/data/ 和 dist/ 不提交 Git，从原始文件构建。
- 新工具注册在 site/src/data/tools.js，复用数据、收藏和原作详情。
- 新诗集先写数据适配，保留源路径/记录序号/原文。不要把释意当作古籍原注。
- 构建 npm run build 后运行 npm test；多页面路径须兼容 GitHub Pages 子路径。
- 默认分支是 master，部署由 .github/workflows/pages.yml 执行。
