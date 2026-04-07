# AetherPane Phase 1 文件模板

本文档包含所有需要创建的文件的完整模板。

---

## Template 1: DESIGN_INTELLIGENCE.md

完整内容请参考之前在对话中提供的 DESIGN_INTELLIGENCE.md 内容。

**关键章节**:
1. Aesthetic Judgment Framework
2. AI Decision Framework  
3. Quality Scoring System
4. Common Design Mistakes & Fixes
5. AI Agent Workflow

**文件位置**: `skills/web-ui-polish/DESIGN_INTELLIGENCE.md`

---

## Template 2: COLLABORATION.md

**文件位置**: `skills/web-ui-polish/COLLABORATION.md`

**核心内容**:

```markdown
---
name: Multi-Agent Collaboration Protocol
version: 1.0.0
description: Standardized protocol for multiple AI agents to collaborate on UI development tasks
---

# Multi-Agent Collaboration Protocol

[完整内容请参考之前对话中提供的 COLLABORATION.md 内容]

## 核心章节

### 1. Collaboration Patterns
- Sequential Pipeline
- Parallel Specialization  
- Iterative Refinement

### 2. Handoff Format
- manifest.json 结构
- 文件命名约定

### 3. Agent Roles
- Structure Agent (Claude Code, Codex)
- Content Agent (GLM, Kimi)
- Polish Agent (Kimi, MiniMax)
- Validation Agent (MiniMax)

### 4. Example Workflows
- Landing Page Creation
- Dashboard Development
- Multi-page Website
```

---

## Template 3: style-guide.json

**文件位置**: `skills/web-ui-polish/resources/style-guide.json`

```json
{
  "version": "0.3.0",
  "last_updated": "2026-04-08",
  "spacing": {
    "section_padding_vertical": {
      "min": 60,
      "optimal": [80, 120],
      "max": 160,
      "unit": "px",
      "description": "Vertical padding for page sections"
    },
    "section_padding_horizontal": {
      "min": 24,
      "optimal": [32, 48],
      "max": 64,
      "unit": "px",
      "description": "Horizontal padding for page sections"
    },
    "card_spacing": {
      "min": 16,
      "optimal": [24, 32],
      "max": 48,
      "unit": "px",
      "description": "Gap between cards in grid/row"
    },
    "paragraph_spacing": {
      "min": 16,
      "optimal": [20, 24],
      "max": 32,
      "unit": "px",
      "description": "Margin between paragraphs"
    }
  },
  "typography": {
    "line_height": {
      "min": 1.5,
      "optimal": [1.6, 1.8],
      "max": 2.0,
      "description": "Line height for body text"
    },
    "hero_title_size": {
      "min": "2.5rem",
      "optimal": "clamp(2.5rem, 5vw, 4rem)",
      "max": "4rem",
      "description": "Hero section title size"
    },
    "body_text_size": {
      "min": "0.875rem",
      "optimal": "1rem",
      "max": "1.125rem",
      "description": "Body text size"
    }
  },
  "glass": {
    "blur": {
      "min": 10,
      "optimal": [24, 32],
      "max": 60,
      "unit": "px",
      "description": "Backdrop blur intensity"
    },
    "opacity": {
      "min": 0.5,
      "optimal": [0.75, 0.8],
      "max": 0.95,
      "description": "Glass surface opacity"
    },
    "border_opacity": {
      "min": 0.1,
      "optimal": [0.15, 0.25],
      "max": 0.3,
      "description": "Glass border opacity"
    }
  },
  "colors": {
    "contrast_ratio_minimum": 4.5,
    "contrast_ratio_optimal": 7.0,
    "description": "WCAG AA requires 4.5:1 for normal text"
  },
  "animation": {
    "duration_fast": "0.2s",
    "duration_normal": "0.3s",
    "duration_slow": "0.5s",
    "easing": "cubic-bezier(0.4, 0, 0.2, 1)",
    "stagger_delay": "90ms"
  }
}
```

---

## Template 4: tokens.json

**文件位置**: `skills/web-ui-polish/resources/tokens.json`

**说明**: 从 `src/tokens.css` 提取所有 CSS 变量

```json
{
  "version": "0.3.0",
  "colors": {
    "surface": {
      "glass_start": "rgba(255, 255, 255, 0.12)",
      "glass_mid": "rgba(255, 255, 255, 0.06)",
      "glass_end": "rgba(255, 255, 255, 0.03)",
      "glass_border": "rgba(255, 255, 255, 0.18)"
    },
    "text": {
      "primary": "rgba(255, 255, 255, 0.95)",
      "secondary": "rgba(255, 255, 255, 0.7)",
      "tertiary": "rgba(255, 255, 255, 0.5)"
    },
    "accent": {
      "primary": "#3b82f6",
      "hover": "#2563eb"
    }
  },
  "spacing": {
    "section": "80px",
    "card": "24px",
    "element": "16px",
    "tight": "8px"
  },
  "typography": {
    "hero_title": "clamp(2.5rem, 5vw, 4rem)",
    "section_title": "clamp(1.75rem, 3vw, 2.25rem)",
    "body": "1rem",
    "small": "0.875rem"
  },
  "effects": {
    "blur_glass": "28px",
    "blur_subtle": "12px",
    "shadow_elevated": "0 8px 32px rgba(0, 0, 0, 0.12)",
    "shadow_soft": "0 2px 8px rgba(0, 0, 0, 0.08)"
  },
  "animation": {
    "duration_fast": "0.2s",
    "duration_normal": "0.3s",
    "duration_slow": "0.5s",
    "easing": "cubic-bezier(0.4, 0, 0.2, 1)",
    "delay_stagger": "90ms"
  }
}
```

---

## Template 5: theme-personalities.json

**文件位置**: `skills/web-ui-polish/resources/theme-personalities.json`

```json
{
  "version": "0.3.0",
  "themes": {
    "classic": {
      "personality": "refined, timeless, trustworthy",
      "voice": "professional but warm",
      "pacing": "measured, deliberate",
      "visual_weight": "balanced, harmonious",
      "color_palette": "subtle, sophisticated",
      "typography_style": "clean, readable",
      "use_cases": [
        "SaaS landing pages",
        "Professional portfolios",
        "Corporate websites",
        "Premium product pages",
        "B2B platforms"
      ],
      "avoid_when": [
        "Playful brand personality",
        "Youth-focused market",
        "Experimental/avant-garde",
        "Heavy data visualization"
      ],
      "key_characteristics": {
        "glass_intensity": "medium",
        "spacing_generosity": "high",
        "animation_subtlety": "high",
        "visual_complexity": "low-medium"
      },
      "example_brands": [
        "Apple",
        "Stripe",
        "Linear",
        "Notion"
      ]
    },
    "editorial": {
      "personality": "bold, expressive, magazine-like",
      "voice": "confident, opinionated",
      "pacing": "dynamic, varied",
      "visual_weight": "heavy typography, strong contrast",
      "color_palette": "bold, high-contrast",
      "typography_style": "expressive, hierarchical",
      "use_cases": [
        "Blog platforms",
        "Case study pages",
        "Storytelling sites",
        "Content-heavy pages",
        "Portfolio showcases"
      ],
      "avoid_when": [
        "Data-heavy dashboards",
        "Utility-first tools",
        "Minimal aesthetic required",
        "Conservative brands"
      ],
      "key_characteristics": {
        "glass_intensity": "medium-high",
        "spacing_generosity": "varied",
        "animation_subtlety": "medium",
        "visual_complexity": "high"
      },
      "example_brands": [
        "Medium",
        "The Verge",
        "Awwwards",
        "Behance"
      ]
    },
    "signal": {
      "personality": "minimal, functional, data-focused",
      "voice": "direct, efficient",
      "pacing": "consistent, predictable",
      "visual_weight": "light, spacious",
      "color_palette": "neutral, functional",
      "typography_style": "utilitarian, clear",
      "use_cases": [
        "Dashboards",
        "Admin panels",
        "Data visualization tools",
        "Settings pages",
        "Developer tools"
      ],
      "avoid_when": [
        "Marketing/conversion focus",
        "Emotional appeal needed",
        "Brand-heavy content",
        "Storytelling required"
      ],
      "key_characteristics": {
        "glass_intensity": "low-medium",
        "spacing_generosity": "high",
        "animation_subtlety": "very high",
        "visual_complexity": "very low"
      },
      "example_brands": [
        "GitHub",
        "Vercel",
        "Railway",
        "Supabase"
      ]
    }
  },
  "selection_guide": {
    "by_goal": {
      "conversion": ["classic", "editorial"],
      "data_display": ["signal"],
      "storytelling": ["editorial"],
      "utility": ["signal"]
    },
    "by_audience": {
      "professionals": ["classic"],
      "creatives": ["editorial"],
      "developers": ["signal"],
      "general": ["classic"]
    },
    "by_content_density": {
      "low": ["classic", "editorial"],
      "medium": ["classic"],
      "high": ["signal"]
    }
  }
}
```

---

## Template 6: checklist.json

**文件位置**: `skills/web-ui-polish/resources/checklist.json`

```json
{
  "version": "0.3.0",
  "categories": {
    "html_structure": {
      "name": "HTML Structure",
      "items": [
        {
          "id": "doctype",
          "description": "Has DOCTYPE html declaration",
          "required": true,
          "check": "html.includes('<!DOCTYPE html>')"
        },
        {
          "id": "viewport",
          "description": "Has viewport meta tag",
          "required": true,
          "check": "html.includes('name=\"viewport\"')"
        },
        {
          "id": "semantic_tags",
          "description": "Uses semantic HTML5 tags (main, section, article)",
          "required": true,
          "check": "html.includes('<main') || html.includes('<section')"
        },
        {
          "id": "theme_attribute",
          "description": "Has data-theme attribute on body or html",
          "required": true,
          "check": "html.includes('data-theme=')"
        }
      ]
    },
    "accessibility": {
      "name": "Accessibility",
      "items": [
        {
          "id": "alt_text",
          "description": "All images have alt attributes",
          "required": true,
          "check": "!html.match(/<img(?![^>]*alt=)/)"
        },
        {
          "id": "button_labels",
          "description": "All buttons have text or aria-label",
          "required": true,
          "check": "custom_function"
        },
        {
          "id": "form_labels",
          "description": "All form inputs have associated labels",
          "required": true,
          "check": "custom_function"
        },
        {
          "id": "heading_hierarchy",
          "description": "Heading levels are sequential (h1, h2, h3)",
          "required": false,
          "check": "custom_function"
        }
      ]
    },
    "design_quality": {
      "name": "Design Quality",
      "items": [
        {
          "id": "visual_hierarchy",
          "description": "Clear visual hierarchy (score >= 7)",
          "required": true,
          "check": "design_critique.visual_hierarchy >= 7"
        },
        {
          "id": "breathing_space",
          "description": "Adequate breathing space (score >= 7)",
          "required": true,
          "check": "design_critique.breathing_space >= 7"
        },
        {
          "id": "glass_quality",
          "description": "Good glass effect quality (score >= 6)",
          "required": false,
          "check": "design_critique.glass_quality >= 6"
        },
        {
          "id": "component_usage",
          "description": "Uses AetherPane components correctly",
          "required": true,
          "check": "html.includes('page-hero') || html.includes('card-row')"
        }
      ]
    },
    "tokens_usage": {
      "name": "Design Tokens Usage",
      "items": [
        {
          "id": "css_variables",
          "description": "Uses CSS variables (--var-name)",
          "required": true,
          "check": "html.includes('var(--')"
        },
        {
          "id": "no_hardcoded_colors",
          "description": "No hardcoded color values (#hex or rgb)",
          "required": false,
          "check": "!html.match(/(#[0-9a-f]{3,6}|rgb\\()/i)"
        },
        {
          "id": "tokens_css_linked",
          "description": "tokens.css is linked in head",
          "required": true,
          "check": "html.includes('tokens.css')"
        }
      ]
    },
    "performance": {
      "name": "Performance",
      "items": [
        {
          "id": "minimal_inline_styles",
          "description": "Minimal use of inline styles",
          "required": false,
          "check": "html.split('style=').length < 10"
        },
        {
          "id": "optimized_images",
          "description": "Images have width/height attributes",
          "required": false,
          "check": "custom_function"
        }
      ]
    }
  }
}
```

---

## Template 7: Example HTML - landing-classic.html

**文件位置**: `skills/web-ui-polish/examples/landing-classic.html`

```html
<!DOCTYPE html>
<html lang="zh-CN" data-theme="classic">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AetherPane - Premium UI System for AI Agents</title>
  <link rel="stylesheet" href="../../src/tokens.css">
  <link rel="stylesheet" href="../../src/styles.css">
</head>
<body>
  <!-- Hero Section -->
  <main class="page-hero">
    <div class="hero-grid">
      <div class="hero-panel glass" style="animation: fadeInUp 0.8s ease-out">
        <h1 class="hero-title" style="animation: fadeInUp 0.8s ease-out 90ms">
          为 AI 代理打造的<br>高级 UI 系统
        </h1>
        <p class="hero-subtitle" style="animation: fadeInUp 0.8s ease-out 180ms">
          将粗糙的页面转化为精美的界面，支持玻璃态效果、Apple 风格布局和三套可切换主题
        </p>
        <div class="hero-actions" style="animation: fadeInUp 0.8s ease-out 270ms">
          <button class="btn-primary">立即开始</button>
          <a href="#features" class="btn-secondary">了解更多</a>
        </div>
      </div>
    </div>
  </main>

  <!-- Features Section -->
  <section class="card-row" id="features">
    <div class="feature-card glass">
      <div class="feature-icon">🎨</div>
      <h3 class="feature-title">三套高级主题</h3>
      <p class="feature-description">
        Classic、Editorial 和 Signal 三种风格，适应不同场景和品牌调性
      </p>
    </div>

    <div class="feature-card glass">
      <div class="feature-icon">🤖</div>
      <h3 class="feature-title">AI 优先设计</h3>
      <p class="feature-description">
        为 Claude Code、GLM、Kimi 等 AI 代理优化，提供完整的 skill 系统
      </p>
    </div>

    <div class="feature-card glass">
      <div class="feature-icon">✨</div>
      <h3 class="feature-title">玻璃态美学</h3>
      <p class="feature-description">
        Tahoe/Liquid Glass 风格的表面处理，打造高级质感的视觉体验
      </p>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-band glass">
    <h2 class="cta-title">准备好开始了吗？</h2>
    <p class="cta-subtitle">立即使用 AetherPane 提升你的 UI 质量</p>
    <button class="btn-primary btn-large">开始使用</button>
  </section>

  <style>
    /* Page-specific styles */
    .feature-card {
      padding: 32px;
      border-radius: 16px;
      text-align: center;
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 16px;
    }

    .feature-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 12px;
      color: var(--color-text-primary, rgba(255, 255, 255, 0.95));
    }

    .feature-description {
      font-size: 0.9375rem;
      line-height: 1.6;
      color: var(--color-text-secondary, rgba(255, 255, 255, 0.7));
    }

    .cta-band {
      padding: 80px 32px;
      text-align: center;
      border-radius: 24px;
      margin: 80px auto;
      max-width: 800px;
    }

    .cta-title {
      font-size: 2rem;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .cta-subtitle {
      font-size: 1.125rem;
      margin-bottom: 32px;
      color: var(--color-text-secondary, rgba(255, 255, 255, 0.7));
    }

    .btn-large {
      padding: 16px 48px;
      font-size: 1.125rem;
    }
  </style>
</body>
</html>
```

---

## Template 8: validate-a11y.js

**文件位置**: `skills/web-ui-polish/scripts/validate-a11y.js`

```javascript
#!/usr/bin/env node

const fs = require('fs');

/**
 * AetherPane Accessibility Validator
 * Checks for common accessibility issues
 */

function validateA11y(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  const results = {
    valid: true,
    errors: [],
    warnings: [],
    info: []
  };

  // Check 1: Images have alt text
  const imgTags = html.match(/<img[^>]*>/g) || [];
  imgTags.forEach((img, index) => {
    if (!img.includes('alt=')) {
      results.errors.push(`Image ${index + 1} missing alt attribute`);
      results.valid = false;
    }
  });

  // Check 2: Buttons have accessible text
  const buttonTags = html.match(/<button[^>]*>[\s\S]*?<\/button>/g) || [];
  buttonTags.forEach((button, index) => {
    const hasText = button.match(/>([^<]+)</);
    const hasAriaLabel = button.includes('aria-label=');
    if (!hasText && !hasAriaLabel) {
      results.errors.push(`Button ${index + 1} has no accessible text`);
      results.valid = false;
    }
  });

  // Check 3: Form inputs have labels
  const inputTags = html.match(/<input[^>]*>/g) || [];
  inputTags.forEach((input, index) => {
    const hasId = input.match(/id="([^"]+)"/);
    if (hasId) {
      const id = hasId[1];
      const hasLabel = html.includes(`for="${id}"`);
      const hasAriaLabel = input.includes('aria-label=');
      if (!hasLabel && !hasAriaLabel) {
        results.warnings.push(`Input #${id} has no associated label`);
      }
    }
  });

  // Check 4: Heading hierarchy
  const headings = [];
  for (let i = 1; i <= 6; i++) {
    const matches = html.match(new RegExp(`<h${i}[^>]*>`, 'g')) || [];
    matches.forEach(() => headings.push(i));
  }
  
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] - headings[i-1] > 1) {
      results.warnings.push(`Heading hierarchy skip: h${headings[i-1]} to h${headings[i]}`);
    }
  }

  // Check 5: Lang attribute
  if (!html.includes('lang=')) {
    results.warnings.push('Missing lang attribute on html tag');
  }

  // Check 6: ARIA landmarks
  const hasMain = html.includes('<main');
  const hasNav = html.includes('<nav');
  if (!hasMain) {
    results.warnings.push('No <main> landmark found');
  }

  results.info.push(`Found ${imgTags.length} images`);
  results.info.push(`Found ${buttonTags.length} buttons`);
  results.info.push(`Found ${inputTags.length} inputs`);
  results.info.push(`Found ${headings.length} headings`);

  return results;
}

// CLI interface
if (require.main === module) {
  const filePath = process.argv[2];
  
  if (!filePath) {
    console.error('Usage: node validate-a11y.js <file.html>');
    process.exit(1);
  }

  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const results = validateA11y(filePath);
  
  console.log('\n=== Accessibility Validation Report ===\n');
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

module.exports = { validateA11y };
```

---

## 更多模板

其他脚本和文件的完整模板请参考：
- `validate-tokens.js` - 类似 validate-a11y.js 的结构
- `design-critique.js` - 实现 DESIGN_INTELLIGENCE.md 中的评分系统
- 其他 example HTML 文件 - 参考 landing-classic.html 的结构

---

**文档版本**: 1.0.0  
**创建日期**: 2026-04-08
