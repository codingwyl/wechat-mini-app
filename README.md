# wechat-mini-app

学数学不的原生微信小程序项目。

## 当前范围

- 只承接精选试卷分析与考情分析考次
- 不做自动诊断、OCR、上传、AI 接口
- 静态数据优先，本地收藏与最近查看

## 打开方式

1. 打开微信开发者工具
2. 导入本目录 `wechat-mini-app`
3. `appid` 首版使用 `touristappid`，后续发布时替换为正式小程序 appid

## 首版页面

- 首页：资料入口与精选考次
- 资料库：按考次筛选浏览
- 考次详情：速览 / 家长版 / 学生版
- 配套资料：讲义、行动卡、服务包
- 我的：本地收藏与最近查看

## 数据说明

- 可维护的真源在 `data/cases.source.json`
- 小程序实际运行数据在 `data/cases.js`
- 每次更新精选考次后运行 `python3 scripts/sync_selected_cases.py`
- 首版采用人工精选 + 结构化重组，不自动全量同步 Markdown 目录

## 更新流程

1. 在 `articles/2026/exam-analysis/` 或 `articles/2026/exam-insights/` 先完成正式产物
2. 把要进入小程序的精选考次整理进 `data/cases.source.json`
3. 运行 `python3 scripts/sync_selected_cases.py`
4. 用微信开发者工具预览验证
5. 确认无误后上传新版本

## 发布说明

- 详细上架与提审步骤见 `docs/publish-guide.md`
