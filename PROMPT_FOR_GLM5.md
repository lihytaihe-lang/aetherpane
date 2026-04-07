# 给 GLM-5 的开发任务

你好，GLM-5！我需要你帮我完成 AetherPane 项目的 Phase 1 增强开发。

## 📋 任务概述

**项目**: AetherPane - Premium UI System for AI Agents  
**你的任务**: Phase 1 核心功能增强  
**目标**: 超越 Google Stitch-Skills，建立设计智能系统  
**预计工时**: 8-12 小时  

## 📖 开始前必读

请按顺序阅读以下文档：

1. **PHASE1_SPEC.md** - 项目背景、目标、总体架构
2. **PHASE1_TASKS.md** - 9 个详细任务的技术规范
3. **PHASE1_TEMPLATES.md** - 所有需要创建的文件模板

## 🎯 你需要完成的任务

### P0 任务（必须完成）

1. ✅ **Task 1**: 增强 SKILL.md（添加 YAML front matter）
   - 时间: 15 分钟
   - 难度: 简单

2. ✅ **Task 2**: 创建 DESIGN_INTELLIGENCE.md
   - 时间: 2 小时
   - 难度: 中等
   - 这是核心差异化功能！

3. ✅ **Task 3**: 创建 COLLABORATION.md
   - 时间: 1.5 小时
   - 难度: 中等

4. ✅ **Task 4**: 重命名 references/ 为 resources/
   - 时间: 5 分钟
   - 难度: 简单

5. ✅ **Task 5**: 创建 scripts/ 目录和 4 个验证脚本
   - 时间: 3 小时
   - 难度: 中等偏难

6. ✅ **Task 6**: 创建 4 个机器可读配置文件（JSON）
   - 时间: 2 小时
   - 难度: 中等

### P1 任务（重要但可延后）

7. ⭐ **Task 7**: 创建 examples/ 目录和 7 个示例 HTML
   - 时间: 4 小时
   - 难度: 中等

8. ⭐ **Task 8**: 创建 learning-data/ 目录结构
   - 时间: 30 分钟
   - 难度: 简单

### P2 任务（可选）

9. 💡 **Task 9**: 生成视觉学习数据（截图）
   - 时间: 2 小时
   - 难度: 简单（但需要运行项目）

## 🚀 开始开发

### 步骤 1: 理解项目
```bash
# 进入项目目录
cd c:\Users\Administrator\Desktop\Prj_AetherPane

# 查看当前结构
ls -la skills/web-ui-polish/

# 阅读现有的 SKILL.md
cat skills/web-ui-polish/SKILL.md
```

### 步骤 2: 按优先级完成任务

从 Task 1 开始，逐个完成。每完成一个任务，在下面打勾：

- [ ] Task 1: SKILL.md YAML front matter
- [ ] Task 2: DESIGN_INTELLIGENCE.md
- [ ] Task 3: COLLABORATION.md
- [ ] Task 4: 重命名目录
- [ ] Task 5: 验证脚本
- [ ] Task 6: JSON 配置文件
- [ ] Task 7: 示例 HTML（可选）
- [ ] Task 8: learning-data 结构（可选）
- [ ] Task 9: 截图（可选）

### 步骤 3: 自我验证

完成每个任务后，运行相应的验证：

```bash
# 验证 YAML 语法
node -e "const yaml = require('js-yaml'); const fs = require('fs'); yaml.load(fs.readFileSync('skills/web-ui-polish/SKILL.md', 'utf8'));"

# 验证 JSON 文件
node -e "console.log(JSON.parse(require('fs').readFileSync('skills/web-ui-polish/resources/style-guide.json', 'utf8')))"

# 测试验证脚本
node skills/web-ui-polish/scripts/validate-html.js examples/landing-classic.html
```

### 步骤 4: 创建完成报告

所有任务完成后，创建 `COMPLETION_REPORT.md`：

```markdown
# Phase 1 完成报告

## 完成情况
- 已完成任务: X/9
- 创建文件数: X
- 代码行数: X

## 任务详情
- [x] Task 1: 增强 SKILL.md ✅
- [x] Task 2: 创建 DESIGN_INTELLIGENCE.md ✅
- [x] Task 3: 创建 COLLABORATION.md ✅
- [x] Task 4: 重命名目录 ✅
- [x] Task 5: 创建验证脚本 ✅
- [x] Task 6: 创建 JSON 配置 ✅
- [ ] Task 7: 创建示例 HTML（未完成）
- [ ] Task 8: 创建 learning-data（未完成）
- [ ] Task 9: 生成截图（未完成）

## 遇到的问题
1. 问题描述
   - 解决方案

## 测试结果
- 所有验证脚本通过: ✅
- 所有 JSON 文件有效: ✅
- 所有 HTML 示例有效: ✅

## 建议
- 后续改进建议
```

## ⚠️ 重要提示

### 代码质量要求
- JavaScript: 使用 ES6+ 语法
- JSON: 2 空格缩进，格式正确
- Markdown: 遵循 CommonMark 规范
- HTML: 语义化标签，格式良好

### 文件编码
- UTF-8 编码
- LF 换行符（不是 CRLF）

### 注意事项
1. **不要修改现有文件**（除了 Task 1 和 Task 4）
2. **所有新文件都要有 YAML front matter**
3. **所有代码示例必须可运行**
4. **所有 JSON 文件必须可解析**
5. **遵循 AetherPane 的命名约定**

## 📞 遇到问题？

如果遇到问题：
1. 先查看 PHASE1_TASKS.md 中的详细说明
2. 参考 PHASE1_TEMPLATES.md 中的模板
3. 查看现有代码（src/styles.css, src/tokens.css）
4. 在完成报告中说明问题

## ✅ 验收标准

### 文档完整性
- [ ] 所有 P0 任务完成
- [ ] 所有文件格式正确
- [ ] 所有代码可运行
- [ ] 完成报告已创建

### 质量标准
- [ ] 所有 Markdown 文件渲染正确
- [ ] 所有 JSON 文件可解析
- [ ] 所有 JavaScript 脚本可执行
- [ ] 所有 HTML 示例有效（如果创建）

### 功能测试
- [ ] validate-html.js 可以验证 HTML
- [ ] validate-a11y.js 可以检查无障碍性
- [ ] validate-tokens.js 可以检查 tokens
- [ ] design-critique.js 可以评分

## 🎯 成功标准

完成 Phase 1 后，AetherPane 将具备：

1. ✅ 标准化的 skill 结构（符合 Agent Skills 规范）
2. ✅ 设计智能系统（教 AI 美学判断）
3. ✅ 多代理协作协议（支持多 AI 协同）
4. ✅ 自动化验证脚本（质量保证）
5. ✅ 机器可读配置（程序化访问）
6. ✅ 黄金标准示例（学习参考）

这将使 AetherPane 在**设计深度**和**美学智能**上超越 Google Stitch-Skills！

## 🚀 开始吧！

准备好了吗？开始阅读 PHASE1_SPEC.md，然后逐个完成任务。

祝你开发顺利！💪

---

**任务创建时间**: 2026-04-08  
**预计完成时间**: 3 天内  
**优先级**: 高
