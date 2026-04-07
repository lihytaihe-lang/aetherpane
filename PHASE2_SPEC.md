# AetherPane Phase 2 开发规范

**项目名称**: AetherPane Enhancement - Phase 2  
**目标**: 创新功能，建立竞争壁垒  
**开发者**: 待定（可能是 GLM-5, Kimi, 或其他）  
**预计工时**: 15-20 小时  
**优先级**: 中  
**依赖**: Phase 1 必须完成  

---

## 📋 项目背景

### Phase 1 回顾
Phase 1 建立了标准化结构和设计智能系统，使 AetherPane 在**设计深度**上超越 Google。

### Phase 2 目标
在 Phase 1 的基础上，增加**创新功能**，建立难以复制的竞争壁垒。

### 核心策略
- Google: 工具化（代码生成）
- AetherPane: 智能化（设计评审 + 演化追踪 + 协作优化）

---

## 🎯 Phase 2 核心功能

### 功能 1: AI Design Critique（AI 设计评审）
**定位**: 不只是生成，还能评审和改进

**核心价值**:
- 自动分析生成的 HTML
- 给出设计评分和具体改进建议
- 提供可视化的问题标注

**技术实现**:
- 扩展 `design-critique.js` 为完整的评审系统
- 增加可视化报告生成
- 支持批量评审

### 功能 2: Design Evolution Tracker（设计演化追踪）
**定位**: 记录设计改进过程，AI 可以学习演化路径

**核心价值**:
- 追踪从初版到最终版的演化过程
- 分析每次改进的效果
- 建立"改进模式库"

**技术实现**:
- 版本管理系统
- 差异分析工具
- 演化报告生成

### 功能 3: Multi-Agent Collaboration Optimizer（多代理协作优化器）
**定位**: 优化多 AI 协作流程，提高效率

**核心价值**:
- 自动分配任务给最合适的 AI
- 优化交接流程
- 减少重复工作

**技术实现**:
- 代理能力评估系统
- 任务分配算法
- 协作流程优化

### 功能 4: Design Pattern Library（设计模式库）
**定位**: 可复用的设计模式，加速开发

**核心价值**:
- 预定义的高质量设计模式
- 可组合的模块化组件
- 快速原型生成

**技术实现**:
- 模式定义系统
- 模式组合引擎
- 代码生成器

---

## 📁 目标目录结构

```
skills/web-ui-polish/
├── [Phase 1 的所有文件]
├── critique/                         # 新增：设计评审系统
│   ├── README.md
│   ├── critique-engine.js            # 评审引擎
│   ├── report-generator.js           # 报告生成器
│   ├── visualizer.js                 # 可视化工具
│   └── templates/                    # 报告模板
│       ├── html-report.html
│       └── markdown-report.md
├── evolution/                        # 新增：演化追踪系统
│   ├── README.md
│   ├── tracker.js                    # 版本追踪器
│   ├── diff-analyzer.js              # 差异分析器
│   ├── pattern-extractor.js          # 模式提取器
│   └── reports/                      # 演化报告存储
│       └── .gitkeep
├── collaboration/                    # 新增：协作优化器
│   ├── README.md
│   ├── agent-profiler.js             # 代理能力评估
│   ├── task-allocator.js             # 任务分配器
│   ├── workflow-optimizer.js         # 流程优化器
│   └── agent-profiles.json           # 代理能力档案
├── patterns/                         # 新增：设计模式库
│   ├── README.md
│   ├── pattern-registry.json         # 模式注册表
│   ├── hero-patterns/                # Hero 区域模式
│   │   ├── centered-cta.json
│   │   ├── split-content.json
│   │   └── video-background.json
│   ├── card-patterns/                # 卡片模式
│   │   ├── feature-grid.json
│   │   ├── testimonial-carousel.json
│   │   └── pricing-table.json
│   └── layout-patterns/              # 布局模式
│       ├── sidebar-content.json
│       ├── masonry-grid.json
│       └── bento-box.json
└── tools/                            # 新增：开发工具
    ├── cli.js                        # 命令行工具
    ├── server.js                     # 本地开发服务器
    └── playground/                   # 交互式 playground
        ├── index.html
        ├── app.js
        └── styles.css
```

---

## 📝 详细任务清单

### Task 1: AI Design Critique System（AI 设计评审系统）

**优先级**: P0  
**预计时间**: 6 小时  

#### 1.1 增强 design-critique.js

**当前功能**:
- 基础评分（Visual Hierarchy, Breathing Space, Glass Quality）

**新增功能**:
- 详细的问题定位（具体到行号和元素）
- 改进建议生成（具体的代码修改建议）
- 评分趋势分析（对比历史评分）
- 可视化报告生成

**输出示例**:
```json
{
  "overall_score": 7.5,
  "timestamp": "2026-04-08T10:30:00Z",
  "breakdown": {
    "visual_hierarchy": {
      "score": 8,
      "issues": [
        {
          "severity": "warning",
          "location": "line 45, .hero-title",
          "problem": "Hero title font size is 2rem, recommended 2.5-4rem",
          "suggestion": "Increase font-size to clamp(2.5rem, 5vw, 4rem)",
          "code_fix": ".hero-title { font-size: clamp(2.5rem, 5vw, 4rem); }"
        }
      ]
    },
    "breathing_space": {
      "score": 7,
      "issues": [
        {
          "severity": "error",
          "location": "line 60, .section",
          "problem": "Section padding is 40px, below minimum 60px",
          "suggestion": "Increase padding to 80-120px",
          "code_fix": ".section { padding: 80px 32px; }"
        }
      ]
    }
  },
  "recommendations": [
    "Increase hero section height by 20vh",
    "Add more spacing between feature cards",
    "Strengthen glass effect blur from 20px to 28px"
  ],
  "comparison": {
    "previous_score": 7.2,
    "improvement": 0.3,
    "trend": "improving"
  }
}
```

#### 1.2 创建 report-generator.js

**功能**: 生成人类可读的评审报告

**输出格式**:
- HTML 报告（带可视化图表）
- Markdown 报告（便于分享）
- JSON 报告（机器可读）

**HTML 报告示例**:
```html
<!DOCTYPE html>
<html>
<head>
  <title>Design Critique Report</title>
  <style>
    /* 精美的报告样式 */
  </style>
</head>
<body>
  <h1>Design Quality Report</h1>
  <div class="score-card">
    <div class="overall-score">7.5/10</div>
    <div class="grade">B+</div>
  </div>
  
  <section class="breakdown">
    <h2>Score Breakdown</h2>
    <div class="metric">
      <h3>Visual Hierarchy: 8/10 ✓</h3>
      <div class="progress-bar" style="width: 80%"></div>
      <ul class="issues">
        <li class="warning">Hero title could be larger</li>
      </ul>
    </div>
  </section>
  
  <section class="recommendations">
    <h2>Recommendations</h2>
    <ol>
      <li>Increase hero section height by 20vh</li>
      <li>Add more spacing between feature cards</li>
    </ol>
  </section>
</body>
</html>
```

#### 1.3 创建 visualizer.js

**功能**: 在 HTML 上标注问题位置

**实现方式**:
- 注入 JavaScript 到页面
- 高亮问题元素
- 显示悬浮提示

**使用方式**:
```bash
node critique/visualizer.js input.html output.html
# 生成带标注的 HTML，打开后可以看到问题高亮
```

---

### Task 2: Design Evolution Tracker（设计演化追踪）

**优先级**: P0  
**预计时间**: 5 小时  

#### 2.1 创建 tracker.js

**功能**: 追踪设计版本演化

**核心功能**:
- 保存每个版本的 HTML
- 记录每次修改的原因
- 追踪评分变化

**使用方式**:
```bash
# 初始化追踪
node evolution/tracker.js init landing-page

# 保存版本
node evolution/tracker.js save landing-page v1 "Initial version"
node evolution/tracker.js save landing-page v2 "Increased hero height"
node evolution/tracker.js save landing-page v3 "Improved glass effect"

# 查看演化历史
node evolution/tracker.js history landing-page

# 生成演化报告
node evolution/tracker.js report landing-page
```

**数据结构**:
```json
{
  "project": "landing-page",
  "versions": [
    {
      "version": "v1",
      "timestamp": "2026-04-08T10:00:00Z",
      "file": "evolution/reports/landing-page/v1.html",
      "description": "Initial version",
      "score": 6.5,
      "changes": []
    },
    {
      "version": "v2",
      "timestamp": "2026-04-08T10:30:00Z",
      "file": "evolution/reports/landing-page/v2.html",
      "description": "Increased hero height",
      "score": 7.2,
      "changes": [
        {
          "type": "improvement",
          "area": "visual_hierarchy",
          "before": 6,
          "after": 8,
          "delta": 2
        }
      ]
    }
  ],
  "insights": {
    "total_improvements": 5,
    "score_improvement": 0.7,
    "most_improved_area": "visual_hierarchy",
    "common_patterns": [
      "Increasing spacing improves breathing_space score",
      "Stronger glass effects improve glass_quality score"
    ]
  }
}
```

#### 2.2 创建 diff-analyzer.js

**功能**: 分析版本之间的差异

**输出**:
- HTML 差异对比
- CSS 变化分析
- 评分变化归因

#### 2.3 创建 pattern-extractor.js

**功能**: 从演化历史中提取改进模式

**输出**:
```json
{
  "patterns": [
    {
      "name": "hero-height-increase",
      "description": "Increasing hero section height improves visual hierarchy",
      "frequency": 8,
      "avg_score_improvement": 1.2,
      "example": {
        "before": ".page-hero { min-height: 40vh; }",
        "after": ".page-hero { min-height: 60vh; }",
        "result": "Visual hierarchy score: 6 → 8"
      }
    }
  ]
}
```

---

### Task 3: Multi-Agent Collaboration Optimizer（协作优化器）

**优先级**: P1  
**预计时间**: 4 小时  

#### 3.1 创建 agent-profiler.js

**功能**: 评估每个 AI 代理的能力

**代理能力档案**:
```json
{
  "agents": {
    "claude-code": {
      "strengths": [
        "semantic_html",
        "accessibility",
        "complex_layouts",
        "component_composition"
      ],
      "weaknesses": [
        "chinese_content",
        "cultural_context"
      ],
      "speed": "medium",
      "quality": "high",
      "best_for": ["structure", "layout", "accessibility"]
    },
    "glm": {
      "strengths": [
        "chinese_content",
        "localization",
        "cultural_fit",
        "copywriting"
      ],
      "weaknesses": [
        "complex_css",
        "advanced_animations"
      ],
      "speed": "fast",
      "quality": "medium-high",
      "best_for": ["content", "localization"]
    },
    "kimi": {
      "strengths": [
        "visual_polish",
        "glass_effects",
        "animation_timing",
        "theme_application"
      ],
      "weaknesses": [
        "semantic_html",
        "accessibility"
      ],
      "speed": "medium",
      "quality": "high",
      "best_for": ["polish", "visual_refinement"]
    }
  }
}
```

#### 3.2 创建 task-allocator.js

**功能**: 自动分配任务给最合适的 AI

**算法**:
```javascript
function allocateTask(task, agents) {
  const scores = {};
  
  for (const [name, profile] of Object.entries(agents)) {
    let score = 0;
    
    // 匹配强项
    for (const strength of profile.strengths) {
      if (task.requirements.includes(strength)) {
        score += 2;
      }
    }
    
    // 避免弱项
    for (const weakness of profile.weaknesses) {
      if (task.requirements.includes(weakness)) {
        score -= 1;
      }
    }
    
    // 考虑速度和质量
    score += profile.speed === 'fast' ? 1 : 0;
    score += profile.quality === 'high' ? 1 : 0;
    
    scores[name] = score;
  }
  
  return Object.keys(scores).reduce((a, b) => 
    scores[a] > scores[b] ? a : b
  );
}
```

#### 3.3 创建 workflow-optimizer.js

**功能**: 优化协作流程

**优化策略**:
- 并行化独立任务
- 减少交接次数
- 缓存中间结果

---

### Task 4: Design Pattern Library（设计模式库）

**优先级**: P1  
**预计时间**: 6 小时  

#### 4.1 定义模式格式

**模式定义示例**:
```json
{
  "id": "hero-centered-cta",
  "name": "Centered CTA Hero",
  "category": "hero",
  "description": "A hero section with centered content and prominent CTA",
  "themes": ["classic", "editorial"],
  "preview": "patterns/hero-patterns/centered-cta.png",
  "structure": {
    "html": "<main class=\"page-hero\">\n  <div class=\"hero-grid\">\n    <div class=\"hero-panel glass\">\n      <h1 class=\"hero-title\">{{title}}</h1>\n      <p class=\"hero-subtitle\">{{subtitle}}</p>\n      <button class=\"btn-primary\">{{cta}}</button>\n    </div>\n  </div>\n</main>",
    "variables": {
      "title": { "type": "string", "default": "Your Headline Here" },
      "subtitle": { "type": "string", "default": "Your subtitle here" },
      "cta": { "type": "string", "default": "Get Started" }
    }
  },
  "variants": [
    {
      "name": "with-secondary-cta",
      "description": "Adds a secondary CTA button",
      "modifications": [
        {
          "action": "add_after",
          "target": ".btn-primary",
          "content": "<button class=\"btn-secondary\">{{secondary_cta}}</button>"
        }
      ]
    }
  ],
  "usage": {
    "best_for": ["landing pages", "product pages"],
    "avoid_when": ["data-heavy pages", "dashboards"]
  },
  "quality_score": 9.2,
  "usage_count": 45
}
```

#### 4.2 创建模式组合引擎

**功能**: 组合多个模式生成完整页面

**使用方式**:
```bash
node patterns/compose.js \
  --hero hero-centered-cta \
  --features feature-grid-3col \
  --cta cta-band-glass \
  --theme classic \
  --output landing-page.html
```

---

### Task 5: CLI Tool（命令行工具）

**优先级**: P2  
**预计时间**: 4 小时  

#### 5.1 创建 cli.js

**功能**: 统一的命令行接口

**命令**:
```bash
# 评审设计
aetherpane critique input.html

# 追踪演化
aetherpane track init my-project
aetherpane track save my-project v1 "Initial version"
aetherpane track report my-project

# 生成页面
aetherpane generate landing --theme classic --pattern hero-centered-cta

# 协作
aetherpane collab allocate task.json
aetherpane collab optimize workflow.json

# 模式管理
aetherpane pattern list
aetherpane pattern add my-pattern.json
aetherpane pattern compose hero-centered-cta feature-grid-3col
```

---

## ✅ Phase 2 完成标准

### 功能完整性
- [ ] AI Design Critique 系统可用
- [ ] Design Evolution Tracker 可用
- [ ] Multi-Agent Collaboration Optimizer 可用
- [ ] Design Pattern Library 包含至少 10 个模式
- [ ] CLI Tool 所有命令可用

### 质量标准
- [ ] 所有脚本可执行
- [ ] 所有 JSON 配置有效
- [ ] 所有功能有文档
- [ ] 所有功能有测试

### 用户体验
- [ ] CLI 工具易用
- [ ] 报告清晰易懂
- [ ] 错误提示友好
- [ ] 性能可接受

---

## 🎯 Phase 2 成功指标

完成 Phase 2 后，AetherPane 将具备：

1. **智能评审** - 不只生成，还能评审和改进
2. **演化学习** - 从历史中学习改进模式
3. **协作优化** - 多 AI 高效协同
4. **模式复用** - 快速生成高质量页面
5. **开发工具** - 完整的 CLI 工具链

这将使 AetherPane 成为 **"The Intelligent UI Design System"**！

---

**文档版本**: 1.0.0  
**创建日期**: 2026-04-08  
**依赖**: Phase 1 完成
