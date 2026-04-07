# AetherPane Phase 1 详细任务

本文档包含所有任务的详细技术规范。

---

## 📝 Task 1: 增强 SKILL.md（添加 YAML Front Matter）

### 优先级
P0 - 必须完成

### 预计时间
15 分钟

### 需求描述
在现有 SKILL.md 文件顶部添加 YAML front matter，使其符合 Agent Skills 标准。

### 技术规范

**文件位置**: `skills/web-ui-polish/SKILL.md`

**操作**: 在文件最顶部插入以下内容（在任何其他内容之前）

```yaml
---
name: web-ui-polish
version: 0.3.0
description: Transform rough web pages into premium, polished interfaces with glassmorphism, Apple-inspired layouts, and three switchable themes
category: design
subcategory: ui-enhancement
author: AetherPane Team
license: MIT
allowed_tools:
  - read
  - write
  - bash
  - grep
  - glob
supported_agents:
  - claude-code
  - codex
  - glm
  - kimi
  - minimax
  - cursor
  - windsurf
themes:
  - classic
  - editorial
  - signal
page_types:
  - landing
  - showcase
  - dashboard
  - settings
output_format: html+css
requires:
  - modern browser
  - ES6+ support
tags:
  - ui
  - design-system
  - glassmorphism
  - apple-inspired
  - premium
  - accessibility
---

```

**注意事项**:
- YAML 块必须在文件最顶部
- 三个短横线 `---` 必须独占一行
- 缩进使用 2 个空格
- 列表项使用 `- ` 开头（短横线 + 空格）

### 验证标准
- [ ] YAML 语法正确（可用在线 YAML 验证器检查）
- [ ] 所有字段都有值
- [ ] 文件仍然可以正常渲染为 Markdown
- [ ] 没有破坏原有内容

### 测试方法
```bash
# 验证 YAML 语法
node -e "const yaml = require('js-yaml'); const fs = require('fs'); yaml.load(fs.readFileSync('skills/web-ui-polish/SKILL.md', 'utf8'));"
```

---

## 📝 Task 2: 创建 DESIGN_INTELLIGENCE.md

### 优先级
P0 - 必须完成

### 预计时间
2 小时

### 需求描述
创建设计智能系统文档，教 AI 如何进行美学判断和设计决策。这是 AetherPane 超越 Google 的核心差异化功能。

### 技术规范

**文件位置**: `skills/web-ui-polish/DESIGN_INTELLIGENCE.md`

**文件内容**: 请参考 `PHASE1_TEMPLATES.md` 中的 "Template 1: DESIGN_INTELLIGENCE.md"

**核心章节**:
1. Aesthetic Judgment Framework（美学判断框架）
   - Visual Hierarchy Score（视觉层次评分）
   - Breathing Space Analysis（呼吸空间分析）
   - Glass Quality Metrics（玻璃质量指标）

2. AI Decision Framework（AI 决策框架）
   - Theme Selection Logic（主题选择逻辑）
   - Page Type Selection Logic（页面类型选择逻辑）
   - Component Selection Logic（组件选择逻辑）

3. Quality Scoring System（质量评分系统）
   - Overall Design Score（整体设计评分）
   - Automated Scoring Script（自动评分脚本）

4. Common Design Mistakes & Fixes（常见设计错误与修复）

5. AI Agent Workflow（AI 代理工作流程）

6. Integration with Existing System（与现有系统集成）

### 关键要求
- 所有评分公式必须可执行
- 所有代码示例必须正确
- 决策树逻辑必须完整
- 前后对比示例必须清晰

### 验证标准
- [ ] 文档结构清晰，章节完整
- [ ] 所有公式可以转换为代码
- [ ] 所有 CSS 示例语法正确
- [ ] 所有决策树逻辑无矛盾
- [ ] Markdown 格式正确

### 参考资料
- `src/styles.css` - 查看实际的 CSS 类名和样式
- `src/tokens.css` - 查看 design tokens
- `skills/web-ui-polish/SKILL.md` - 理解现有规则

---

## 📝 Task 3: 创建 COLLABORATION.md

### 优先级
P0 - 必须完成

### 预计时间
1.5 小时

### 需求描述
创建多代理协作协议文档，定义多个 AI 代理如何协同工作。这是 AetherPane 支持多 AI 的核心机制。

### 技术规范

**文件位置**: `skills/web-ui-polish/COLLABORATION.md`

**文件内容**: 请参考 `PHASE1_TEMPLATES.md` 中的 "Template 2: COLLABORATION.md"

**核心章节**:
1. Collaboration Patterns（协作模式）
   - Sequential Pipeline（顺序管道）
   - Parallel Specialization（并行专业化）
   - Iterative Refinement（迭代优化）

2. Handoff Format（交接格式）
   - Manifest File Structure（清单文件结构）
   - File Naming Convention（文件命名约定）

3. Agent Roles & Responsibilities（代理角色与职责）
   - Structure Agent（结构代理）
   - Content Agent（内容代理）
   - Polish Agent（美化代理）
   - Validation Agent（验证代理）

4. Communication Protocol（通信协议）

5. Error Handling（错误处理）

6. Example Workflows（示例工作流）

### 关键要求
- manifest.json 格式必须完整且可解析
- 所有代理角色定义清晰
- 工作流程图清晰易懂
- 示例真实可执行

### 验证标准
- [ ] manifest.json 示例格式正确
- [ ] 所有代理角色有明确职责
- [ ] 工作流程逻辑完整
- [ ] 文件命名约定一致
- [ ] Markdown 格式正确

---

## 📝 Task 4: 重命名 references/ 为 resources/

### 优先级
P0 - 必须完成

### 预计时间
5 分钟

### 需求描述
将 `skills/web-ui-polish/references/` 目录重命名为 `resources/`，以符合 Google Stitch-Skills 的标准命名。

### 技术规范

**操作步骤**:
1. 重命名目录
2. 更新所有引用该目录的文档

**需要更新的文件**:
- `skills/web-ui-polish/SKILL.md` - 如果有引用 references/ 的地方
- `README.md` - 如果有提到目录结构
- `docs/` 下的任何文档

### 命令
```bash
# 在项目根目录执行
mv skills/web-ui-polish/references skills/web-ui-polish/resources
```

### 验证标准
- [ ] 目录重命名成功
- [ ] 所有文件都在新目录中
- [ ] 所有引用已更新
- [ ] 没有断链

---

## 📝 Task 5: 创建 scripts/ 目录和验证脚本

### 优先级
P0 - 必须完成

### 预计时间
3 小时

### 需求描述
创建验证脚本目录，包含 4 个自动化验证脚本。这些脚本用于自动检查生成的 HTML 质量。

### 技术规范

**目录位置**: `skills/web-ui-polish/scripts/`

**需要创建的脚本**:
1. `validate-html.js` - HTML 结构验证
2. `validate-a11y.js` - 无障碍性验证
3. `validate-tokens.js` - Design tokens 使用验证
4. `design-critique.js` - 设计质量评分

### 详细规范

#### 5.1 validate-html.js

**功能**: 验证 HTML 结构是否符合 AetherPane 规范

**输入**: HTML 文件路径

**输出**: 验证报告（JSON 格式）

**检查项**:
- DOCTYPE 声明
- 语义化标签使用
- 必需的 meta 标签
- AetherPane 类名使用
- data-theme 属性

**代码模板**:
```javascript
#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * AetherPane HTML Validator
 * Validates HTML structure against AetherPane standards
 */

function validateHTML(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  const results = {
    valid: true,
    errors: [],
    warnings: [],
    info: []
  };

  // Check 1: DOCTYPE
  if (!html.includes('<!DOCTYPE html>')) {
    results.errors.push('Missing DOCTYPE declaration');
    results.valid = false;
  }

  // Check 2: Semantic tags
  const semanticTags = ['main', 'section', 'article', 'header', 'footer', 'nav'];
  const hasSemanticTags = semanticTags.some(tag => html.includes(`<${tag}`));
  if (!hasSemanticTags) {
    results.warnings.push('No semantic HTML5 tags found');
  }

  // Check 3: Meta viewport
  if (!html.includes('name="viewport"')) {
    results.errors.push('Missing viewport meta tag');
    results.valid = false;
  }

  // Check 4: Theme attribute
  if (!html.includes('data-theme=')) {
    results.warnings.push('Missing data-theme attribute');
  }

  // Check 5: AetherPane classes
  const aetherPaneClasses = [
    'page-hero', 'hero-grid', 'hero-panel', 'glass',
    'card-row', 'card-grid', 'stacked-cards'
  ];
  const usedClasses = aetherPaneClasses.filter(cls => html.includes(cls));
  if (usedClasses.length === 0) {
    results.warnings.push('No AetherPane component classes found');
  } else {
    results.info.push(`Using ${usedClasses.length} AetherPane components: ${usedClasses.join(', ')}`);
  }

  return results;
}

// CLI interface
if (require.main === module) {
  const filePath = process.argv[2];
  
  if (!filePath) {
    console.error('Usage: node validate-html.js <file.html>');
    process.exit(1);
  }

  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const results = validateHTML(filePath);
  
  console.log('\n=== HTML Validation Report ===\n');
  console.log(`File: ${filePath}`);
  console.log(`Valid: ${results.valid ? '✓' : '✗'}\n`);

  if (results.errors.length > 0) {
    console.log('Errors:');
    results.errors.forEach(err => console.log(`  ✗ ${err}`));
    console.log('');
  }

  if (results.warnings.length > 0) {
    console.log('Warnings:');
    results.warnings.forEach(warn => console.log(`  ⚠ ${warn}`));
    console.log('');
  }

  if (results.info.length > 0) {
    console.log('Info:');
    results.info.forEach(info => console.log(`  ℹ ${info}`));
    console.log('');
  }

  process.exit(results.valid ? 0 : 1);
}

module.exports = { validateHTML };
```

#### 5.2 validate-a11y.js

**功能**: 验证无障碍性

**检查项**:
- img 标签的 alt 属性
- 按钮的 aria-label
- 表单的 label
- 颜色对比度（基础检查）
- 键盘导航支持

**代码模板**: 请参考 `PHASE1_TEMPLATES.md`

#### 5.3 validate-tokens.js

**功能**: 验证是否正确使用 design tokens

**检查项**:
- 是否使用 CSS 变量
- 是否有硬编码的颜色值
- 是否有硬编码的间距值
- tokens.css 是否被引用

**代码模板**: 请参考 `PHASE1_TEMPLATES.md`

#### 5.4 design-critique.js

**功能**: 设计质量评分（实现 DESIGN_INTELLIGENCE.md 中的评分系统）

**输出**: 设计质量报告

**评分维度**:
- Visual Hierarchy: 0-10
- Breathing Space: 0-10
- Glass Quality: 0-10
- Typography: 0-10
- Overall Score: 0-10

**代码模板**: 请参考 `PHASE1_TEMPLATES.md`

### 验证标准
- [ ] 所有脚本可执行
- [ ] 所有脚本有正确的 shebang
- [ ] 所有脚本有错误处理
- [ ] 所有脚本输出格式一致
- [ ] 所有脚本有使用说明

### 测试方法
```bash
# 测试每个脚本
node scripts/validate-html.js examples/landing-classic.html
node scripts/validate-a11y.js examples/landing-classic.html
node scripts/validate-tokens.js examples/landing-classic.html
node scripts/design-critique.js examples/landing-classic.html
```

---

## 📝 Task 6: 创建机器可读配置文件

### 优先级
P0 - 必须完成

### 预计时间
2 小时

### 需求描述
创建 4 个 JSON 配置文件，使设计规则可以被程序读取和验证。

### 技术规范

**目录位置**: `skills/web-ui-polish/resources/`

**需要创建的文件**:
1. `style-guide.json` - 设计规则的结构化版本
2. `tokens.json` - Design tokens 的 JSON 版本
3. `theme-personalities.json` - 主题个性档案
4. `checklist.json` - 结构化检查清单

### 详细规范

#### 6.1 style-guide.json

**内容**: 请参考 `PHASE1_TEMPLATES.md` 中的完整模板

**核心结构**:
```json
{
  "version": "0.3.0",
  "spacing": {
    "section_padding_vertical": { "min": 60, "optimal": [80, 120], "max": 160, "unit": "px" },
    "section_padding_horizontal": { "min": 24, "optimal": [32, 48], "max": 64, "unit": "px" }
  },
  "typography": {
    "line_height": { "min": 1.5, "optimal": [1.6, 1.8], "max": 2.0 }
  },
  "glass": {
    "blur": { "min": 10, "optimal": [24, 32], "max": 60, "unit": "px" },
    "opacity": { "min": 0.5, "optimal": [0.75, 0.8], "max": 0.95 }
  }
}
```

#### 6.2 tokens.json

**内容**: 从 `src/tokens.css` 提取所有 CSS 变量，转换为 JSON 格式

**结构**:
```json
{
  "colors": {
    "surface": {
      "glass_start": "rgba(255, 255, 255, 0.12)",
      "glass_mid": "rgba(255, 255, 255, 0.06)",
      "glass_end": "rgba(255, 255, 255, 0.03)"
    }
  },
  "spacing": {
    "section": "80px",
    "card": "24px"
  },
  "typography": {
    "hero_title": "clamp(2.5rem, 5vw, 4rem)"
  }
}
```

#### 6.3 theme-personalities.json

**内容**: 请参考 `PHASE1_TEMPLATES.md`

**结构**:
```json
{
  "classic": {
    "personality": "refined, timeless, trustworthy",
    "voice": "professional but warm",
    "pacing": "measured, deliberate",
    "visual_weight": "balanced, harmonious",
    "use_cases": ["SaaS landing", "portfolio", "corporate"],
    "avoid_when": ["playful brand", "youth market", "experimental"]
  }
}
```

#### 6.4 checklist.json

**内容**: 结构化的检查清单

**结构**:
```json
{
  "html_structure": [
    { "id": "doctype", "description": "Has DOCTYPE declaration", "required": true },
    { "id": "viewport", "description": "Has viewport meta tag", "required": true }
  ],
  "accessibility": [
    { "id": "alt_text", "description": "All images have alt text", "required": true }
  ],
  "design_quality": [
    { "id": "visual_hierarchy", "description": "Clear visual hierarchy", "required": true }
  ]
}
```

### 验证标准
- [ ] 所有 JSON 文件格式正确
- [ ] 所有必需字段存在
- [ ] 所有值类型正确
- [ ] 可以被 Node.js 解析

### 测试方法
```bash
# 验证 JSON 格式
node -e "console.log(JSON.parse(require('fs').readFileSync('skills/web-ui-polish/resources/style-guide.json', 'utf8')))"
```

---

## 📝 Task 7: 创建 examples/ 目录和示例文件

### 优先级
P1 - 重要但可延后

### 预计时间
4 小时

### 需求描述
创建 7 个完整的 HTML 示例文件，展示不同主题和页面类型的组合。这些是"黄金标准"示例，AI 代理可以从中学习。

### 技术规范

**目录位置**: `skills/web-ui-polish/examples/`

**需要创建的文件**:
1. `landing-classic.html` - Classic 主题的落地页
2. `landing-editorial.html` - Editorial 主题的落地页
3. `landing-signal.html` - Signal 主题的落地页
4. `dashboard-classic.html` - Classic 主题的仪表板
5. `dashboard-signal.html` - Signal 主题的仪表板
6. `showcase-editorial.html` - Editorial 主题的展示页
7. `settings-signal.html` - Signal 主题的设置页

### 示例要求
- 完整的 HTML 文档（包含 head 和 body）
- 引用正确的 CSS 文件
- 使用正确的 AetherPane 类名
- 包含真实的内容（不是 Lorem Ipsum）
- 代码格式良好，有注释
- 通过所有验证脚本

### 示例模板

请参考 `PHASE1_TEMPLATES.md` 中的 "Template 3: Example HTML Files"

### 验证标准
- [ ] 所有 HTML 文件格式正确
- [ ] 所有文件通过 validate-html.js
- [ ] 所有文件通过 validate-a11y.js
- [ ] 所有文件通过 validate-tokens.js
- [ ] 所有文件设计评分 >= 8.0

---

## 📝 Task 8: 创建 learning-data/ 目录结构

### 优先级
P1 - 重要但可延后

### 预计时间
30 分钟

### 需求描述
创建视觉学习数据目录结构，用于存放截图示例。

### 技术规范

**目录结构**:
```
skills/web-ui-polish/learning-data/
├── good-examples/
│   ├── .gitkeep
│   └── README.md
├── bad-examples/
│   ├── .gitkeep
│   └── README.md
└── comparison-pairs/
    ├── .gitkeep
    └── README.md
```

**README.md 内容**:

`good-examples/README.md`:
```markdown
# Good Examples

This directory contains screenshots of high-quality UI implementations that follow AetherPane design principles.

## Naming Convention
`[page-type]-[theme]-[aspect].png`

Examples:
- `landing-classic-hero.png`
- `dashboard-signal-metrics.png`
- `showcase-editorial-grid.png`

## Quality Criteria
- Visual Hierarchy Score: 8+
- Breathing Space Score: 8+
- Glass Quality Score: 8+
- Overall Design Score: 8+

## How to Add
1. Generate or find a high-quality example
2. Take a screenshot (1920x1080 recommended)
3. Name it according to convention
4. Place it in this directory
```

类似的 README 也要为 `bad-examples/` 和 `comparison-pairs/` 创建。

### 验证标准
- [ ] 目录结构正确
- [ ] 所有 README.md 文件存在
- [ ] .gitkeep 文件存在（确保空目录被 git 追踪）

---

## 📝 Task 9: 生成视觉学习数据（截图）

### 优先级
P2 - 可选

### 预计时间
2 小时

### 需求描述
为 learning-data/ 目录生成实际的截图文件。

### 技术规范

**方法 1: 使用 Playwright 自动截图**

创建 `scripts/generate-screenshots.js`:
```javascript
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function generateScreenshots() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  // Good examples
  await page.goto('http://localhost:5173/#/landing');
  await page.screenshot({ path: 'skills/web-ui-polish/learning-data/good-examples/landing-classic.png' });

  await page.goto('http://localhost:5173/#/dashboard');
  await page.screenshot({ path: 'skills/web-ui-polish/learning-data/good-examples/dashboard-signal.png' });

  // ... more screenshots

  await browser.close();
}

generateScreenshots();
```

**方法 2: 手动截图**

1. 运行 `npm run dev`
2. 访问各个页面
3. 使用浏览器截图工具
4. 保存到对应目录

### 需要的截图

**Good Examples** (至少 3 张):
- `landing-classic.png`
- `dashboard-signal.png`
- `showcase-editorial.png`

**Bad Examples** (至少 3 张):
- `too-busy.png` - 元素过多，视觉混乱
- `poor-hierarchy.png` - 没有清晰的视觉层次
- `weak-glass.png` - 玻璃效果太弱

**Comparison Pairs** (至少 3 组):
- `before-after-landing.png` - 落地页改进前后对比
- `before-after-dashboard.png` - 仪表板改进前后对比
- `before-after-showcase.png` - 展示页改进前后对比

### 验证标准
- [ ] 所有截图分辨率一致（1920x1080 推荐）
- [ ] 所有截图文件名符合约定
- [ ] 所有截图清晰可见
- [ ] Good examples 确实是高质量的
- [ ] Bad examples 确实展示了问题

---

## ✅ 完成检查清单

完成所有任务后，请检查：

### 文件创建
- [ ] SKILL.md 已增强（YAML front matter）
- [ ] DESIGN_INTELLIGENCE.md 已创建
- [ ] COLLABORATION.md 已创建
- [ ] references/ 已重命名为 resources/
- [ ] scripts/ 目录已创建，包含 4 个脚本
- [ ] resources/ 目录包含 4 个 JSON 文件
- [ ] examples/ 目录已创建（如果完成 P1）
- [ ] learning-data/ 目录结构已创建（如果完成 P1）

### 质量检查
- [ ] 所有 Markdown 文件格式正确
- [ ] 所有 JSON 文件可解析
- [ ] 所有 JavaScript 脚本可执行
- [ ] 所有 HTML 示例有效（如果创建）
- [ ] 所有链接有效

### 功能测试
- [ ] validate-html.js 可以验证 HTML
- [ ] validate-a11y.js 可以检查无障碍性
- [ ] validate-tokens.js 可以检查 tokens 使用
- [ ] design-critique.js 可以评分

### 文档完整性
- [ ] 所有文档有 YAML front matter
- [ ] 所有文档有清晰的章节结构
- [ ] 所有代码示例正确
- [ ] 所有公式可执行

---

## 🚀 提交

完成所有任务后：

1. 创建 `COMPLETION_REPORT.md`
2. 列出所有完成的任务
3. 说明遇到的问题和解决方案
4. 提供测试结果
5. 给出后续建议

---

**文档版本**: 1.0.0  
**创建日期**: 2026-04-08
