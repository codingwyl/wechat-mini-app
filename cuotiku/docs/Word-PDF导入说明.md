# Word / PDF 批量导入说明

Tony 后期发 Word/PDF（几百道错题）后，按此流程转成速查卡。原则：融入三层框架重构，不机械抄录题目答案；数学逐条复核；Tony 人工核对后才入库发版。

## 流程
1. Tony 把 Word/PDF 发到聊天，或放入 `import/` 目录。
2. Muse 解析文档：提取每道题的题型、年级章节、错因线索；公式转 Unicode 排版（√ ∠ ≥ ² Δ ½ 等），复杂公式拆成文字步骤保证准确。
3. 每道题熔炉重构为一张卡：识别信号 → 第一层看清（显性/潜台词/目标拆解）→ 第二层选路（依据/误路/第一次断点）→ 第三层质检（步骤骨架/验证/检查清单/迁移边界）→ 今晚小动作。失分机制六类打标；「粗心」必须还原到第一次断点，不作终点诊断。
4. 生成 `import/批次-日期.json`，先跑 `node scripts/import-cards.js import/批次-日期.json --dry` 校验去重。
5. Muse 把新增卡清单（标题+年级+机制）发 Tony 核对，重点核数学准确性与框架味道；Tony 确认后去掉 --dry 正式导入，跑 `node scripts/validate.js`。
6. 更新 CHANGELOG 与 dataVersion，打包交付；Tony 上传审核发布（两下点击）。

## 字段映射
| 文档内容 | 卡片字段 |
|---|---|
| 题型/知识点名 | title |
| 年级、章节 | grade、chapter |
| 错因分析 | mechanism + route.breakpoint |
| 题干关键条件 | signal + see.explicit |
| 隐含条件/潜台词 | see.implicit |
| 解题通法 | route.basis + check.steps |
| 常见错法 | route.wrong |
| 检查方法 | check.verify + checklist |
| 变式失效条件 | check.boundary |

## 批量格式（也可直接给）
- JSON：卡片对象数组，字段同 data/cards.js
- CSV：表头见 scripts/import-cards.js 注释，steps/checklist 用 | 分隔
- Markdown：每卡 `## 标题` + `- 字段: 值` 行
导入命令：`node scripts/import-cards.js <文件> [--dry]`，自动校验字段、年级、机制并按 id/同年级同标题去重。

## 质量门禁
- 数学逐条复核，公式显示准确，零错别字
- 每法必有迁移边界；检查清单可打钩执行，禁写「仔细审题、多练习」
- 不编造案例与提分承诺；身份说法未确认不入卡
- 几百道分批导入（建议每批50道），每批 Tony 核对后再发版
