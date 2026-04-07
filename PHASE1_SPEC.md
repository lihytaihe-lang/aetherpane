# AetherPane Phase 1 开发规范

**项目名称**: AetherPane Enhancement - Phase 1  
**目标**: 强化核心优势，超越 Google Stitch-Skills  
**开发者**: GLM-5  
**预计工时**: 8-12 小时  
**优先级**: 高  
**截止日期**: 建议 3 天内完成  

---

## 📋 项目背景

### 当前状态
AetherPane 是一个为 AI 代理设计的高级 Web UI 系统，专注于将粗糙页面转化为精美界面。

### 竞争对手
Google 刚发布了 stitch-skills 仓库，采用标准化的 skill 结构。

### 我们的策略
不是模仿 Google，而是在设计深度和美学智能上超越他们。

### 核心差异化
- Google: 广度（多个通用技能）
- AetherPane: 深度（Premium UI 美化做到极致）

---

## 🎯 Phase 1 目标

### 主要目标
1. 标准化 skill 结构（符合 Agent Skills 规范）
2. 增加设计智能系统（教 AI 美学判断）
3. 提供视觉学习数据（截图示例）
4. 创建机器可读配置（JSON 格式）
5. 建立多代理协作协议

### 成功标准
- 所有文件创建完成且格式正确
- 验证脚本可以正常运行
- 示例文件完整且高质量
- 文档清晰易懂

---

## 📁 目标目录结构

```
skills/web-ui-polish/
├── SKILL.md                          # 增强：添加 YAML front matter
├── DESIGN_INTELLIGENCE.md            # 新增：设计智能系统
├── COLLABORATION.md                  # 新增：多代理协作协议
├── scripts/                          # 新增：验证脚本目录
│   ├── validate-html.js
│   ├── validate-a11y.js
│   ├── validate-tokens.js
│   └── design-critique.js
├── resources/                        # 重命名：从 references/
│   ├── component-recipes.md
│   ├── layout-rules.md
│   ├── media-recipes.md
│   ├── motion-recipes.md
│   ├── repair-heuristics.md
│   ├── surface-rules.md
│   ├── typography-rules.md
│   ├── style-guide.json              # 新增：机器可读配置
│   ├── tokens.json                   # 新增：design tokens JSON
│   ├── theme-personalities.json      # 新增：主题个性档案
│   └── checklist.json                # 新增：结构化检查清单
├── examples/                         # 新增：黄金标准示例
│   ├── landing-classic.html
│   ├── landing-editorial.html
│   ├── landing-signal.html
│   ├── dashboard-classic.html
│   ├── dashboard-signal.html
│   ├── showcase-editorial.html
│   └── settings-signal.html
└── learning-data/                    # 新增：视觉学习数据
    ├── good-examples/
    │   ├── landing-classic.png
    │   ├── dashboard-signal.png
    │   └── showcase-editorial.png
    ├── bad-examples/
    │   ├── too-busy.png
    │   ├── poor-hierarchy.png
    │   └── weak-glass.png
    └── comparison-pairs/
        ├── before-after-landing.png
        ├── before-after-dashboard.png
        └── before-after-showcase.png
```

---

## 📝 任务清单

### ✅ 任务优先级

**P0 (必须完成)**:
- Task 1: 增强 SKILL.md
- Task 2: 创建 DESIGN_INTELLIGENCE.md
- Task 3: 创建 COLLABORATION.md
- Task 4: 重命名 references/ 为 resources/
- Task 5: 创建 scripts/ 目录和验证脚本
- Task 6: 创建机器可读配置文件

**P1 (重要但可延后)**:
- Task 7: 创建 examples/ 目录和示例文件
- Task 8: 创建 learning-data/ 目录结构

**P2 (可选)**:
- Task 9: 生成视觉学习数据（截图）

---

## 📖 详细任务规范

请阅读以下文件获取每个任务的详细规范：

### 核心文档
- `PHASE1_TASKS.md` - 所有任务的详细说明
- `PHASE1_TEMPLATES.md` - 所有需要创建的文件模板

### 参考文档
- `README.md` - 项目概述
- `skills/web-ui-polish/SKILL.md` - 当前 skill 定义
- `src/styles.css` - 设计系统 CSS
- `src/tokens.css` - Design tokens

---

## 🔧 技术要求

### 开发环境
- Node.js 18+
- 支持 ES6+ 语法
- 可以运行 bash 脚本

### 代码规范
- JavaScript: ESLint standard
- JSON: 2 空格缩进
- Markdown: 遵循 CommonMark
- HTML: 语义化标签

### 文件编码
- UTF-8
- LF 换行符（不是 CRLF）

---

## ✅ 验证标准

### 文档验证
- [ ] 所有 Markdown 文件语法正确
- [ ] 所有 YAML front matter 格式正确
- [ ] 所有链接有效
- [ ] 代码示例可运行

### 脚本验证
- [ ] 所有 .js 文件可执行
- [ ] 所有脚本有正确的错误处理
- [ ] 所有脚本输出格式一致

### JSON 验证
- [ ] 所有 JSON 文件格式正确
- [ ] 所有必需字段存在
- [ ] 所有值类型正确

### HTML 验证
- [ ] 所有 HTML 文件通过 W3C 验证
- [ ] 所有示例使用正确的 AetherPane 类名
- [ ] 所有示例包含完整的 CSS 引用

---

## 📦 交付物

### 必须交付
1. 所有 P0 任务完成
2. 所有文件创建且格式正确
3. 验证脚本可运行
4. 一份完成报告（COMPLETION_REPORT.md）

### 完成报告格式
```markdown
# Phase 1 完成报告

## 完成情况
- 已完成任务: X/9
- 创建文件数: X
- 代码行数: X

## 任务详情
- [x] Task 1: 增强 SKILL.md
- [x] Task 2: 创建 DESIGN_INTELLIGENCE.md
- ...

## 遇到的问题
1. 问题描述
   - 解决方案

## 测试结果
- 所有验证脚本通过: ✅/❌
- 所有 JSON 文件有效: ✅/❌
- 所有 HTML 示例有效: ✅/❌

## 建议
- 后续改进建议
```

---

## 🚀 开始开发

### 步骤 1: 阅读所有规范文档
```bash
# 阅读顺序
1. PHASE1_SPEC.md (本文件)
2. PHASE1_TASKS.md (详细任务)
3. PHASE1_TEMPLATES.md (文件模板)
```

### 步骤 2: 设置开发环境
```bash
cd c:\Users\Administrator\Desktop\Prj_AetherPane
npm install
```

### 步骤 3: 按优先级完成任务
从 P0 任务开始，逐个完成。

### 步骤 4: 自我验证
完成每个任务后，运行相应的验证。

### 步骤 5: 提交完成报告
所有任务完成后，创建 COMPLETION_REPORT.md。

---

## 📞 联系方式

如有疑问，请在完成报告中说明。

---

**文档版本**: 1.0.0  
**创建日期**: 2026-04-08  
**最后更新**: 2026-04-08
