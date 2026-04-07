# AetherPane 完整项目文档

## 目录结构

```text
AetherPane/
  README.md
  AGENTS.md
  CONTRIBUTING.md
  docs/
    product-plan.md
    product-plan-zh.md
    design-language.md
    page-types.md
    media-system.md
    motion-language.md
    output-standard.md
  skills/
    web-ui-polish/
      SKILL.md
      references/
        layout-rules.md
        typography-rules.md
        surface-rules.md
        component-recipes.md
        motion-recipes.md
        media-recipes.md
        repair-heuristics.md
```

---

## README.md

```md
# AetherPane

AetherPane is a web-focused UI system for helping AI coding agents and developers build premium, polished frontend pages.

It is not just a style guide, a glassmorphism preset, or a component dump.  
It is intended to be a practical web UI system that combines:

- Tahoe / Liquid Glass-inspired surface treatment
- Apple.com-inspired module structure
- Apple.com-inspired layout rhythm
- Apple.com-inspired restrained transitions
- strong readability
- maintainable frontend structure

## Current Scope

This version focuses only on web.

Not included in the current scope:
- native app UI
- CLI packaging
- MCP
- A2A
- non-web integrations

## Core Goal

AetherPane should help transform rough or ugly pages into interfaces that feel:

- premium
- calm
- structured
- modern
- readable
- visually cohesive

## Priority Page Types

- landing / marketing pages
- product showcase pages
- dashboard shell / overview pages
- settings / profile / panel pages

## Core Principles

- structure before decoration
- readability before effects
- restraint before spectacle
- selective use of glass surfaces
- intentional use of large images, looping demos, screenshots, and short videos
- consistent spacing, radii, borders, shadows, and transitions

## Design Direction

AetherPane is inspired by premium Apple-like web presentation, but should remain a reusable independent web design system rather than a literal imitation.

## Repository Purpose

This repository is intended to hold:

- the design language
- page and component patterns
- motion rules
- media rules
- repair heuristics
- Codex/agent-friendly project guidance

## Getting Started

Suggested project flow:

1. read `AGENTS.md`
2. read `docs/`
3. use `skills/web-ui-polish/SKILL.md` for page creation or refinement tasks
4. build and validate pages in this order:
   - landing
   - product showcase
   - dashboard shell
   - settings / profile

## Long-Term Direction

AetherPane may later expand into:
- reusable components
- a stronger token system
- richer demos
- future tool integrations

But the current repository should stay focused on web UI quality first.
```

---

## AGENTS.md

```md
# AetherPane Project Guidance

## Scope
- This project currently focuses only on web UI.
- Do not add non-web integrations, native app work, CLI packaging, MCP, or A2A in this repo unless explicitly requested.

## Project identity
- The project name is AetherPane.
- AetherPane is a web-focused UI system for building premium, polished frontend pages.
- The style direction combines:
  - Tahoe / Liquid Glass-inspired surface treatment
  - Apple.com-inspired module structure
  - Apple.com-inspired typography rhythm
  - Apple.com-inspired restrained transitions
  - strong readability and maintainable frontend structure

## Core goals
- Help produce beautiful, premium-looking web interfaces.
- Build a system that is directly usable for real frontend pages, not just static visual experiments.
- Focus on structure, rhythm, spacing, hierarchy, media usage, and restrained motion.

## Core principles
- Fix structure before decoration.
- Prioritize hierarchy, spacing, readability, and layout rhythm before visual effects.
- Avoid cheap glassmorphism.
- Use glass effects only on high-level surfaces such as topbars, sidebars, floating panels, modals, hero foreground panels, and selected premium cards.
- Keep the overall aesthetic restrained, calm, premium, and highly legible.
- Prefer one focal point per section.
- Prefer large visual rhythm, strong spacing, and obvious section hierarchy.
- Media must support storytelling, not distract from it.
- Motion must support clarity and premium feel, not showmanship.

## Priority page types
- landing / marketing pages
- product showcase pages
- dashboard shell / overview pages
- settings / profile / panel pages

## Motion guidance
- Use subtle motion only.
- Prefer fade, slight translate, slight scale, reveal, and gentle hover shifts.
- Avoid flashy 3D, exaggerated motion, bounce-heavy animations, and noisy scroll gimmicks.

## Media guidance
- Use large images, short looping demos, screenshots, and small videos only when they improve clarity or premium feel.
- Do not overload pages with multiple competing media focal points.
- Keep media containers visually consistent.

## Quality bar
- Produce real, maintainable frontend code.
- Pages must be responsive.
- Pages must have complete structure, not just a pretty hero section.
- Favor consistency across spacing, radii, borders, shadows, and transitions.
- Preserve room for future extension and reuse.
```

---

## CONTRIBUTING.md

```md
# Contributing to AetherPane

Thanks for your interest in contributing.

AetherPane is a design-sensitive web UI system.  
This means contributions should preserve consistency, restraint, readability, and the overall visual language.

## Contribution Priorities

Good contribution types:
- documentation improvements
- typo fixes
- small consistency fixes
- responsive bug fixes
- accessibility improvements
- demo polish
- engineering cleanup that does not complicate the system

Contribution types that usually require discussion first:
- new page patterns
- new component families
- large motion changes
- major visual style changes
- dependency additions
- major refactors
- token system redesign

## Before Opening a PR

For anything beyond a small fix, open an issue first and describe:
- what you want to change
- why the current system is insufficient
- what page types are affected
- how the change fits the AetherPane direction

## Design Expectations

Contributions should respect:
- structure before decoration
- readability before effects
- restraint before spectacle
- one focal point per section
- calm, premium, maintainable frontend output

## PR Expectations

Please include:
- a clear summary
- affected files or areas
- screenshots or screen recordings when UI changes are involved
- whether the change affects layout, media, motion, or surface treatment
- whether the change introduces a new reusable pattern

## Things to Avoid

Please avoid:
- cheap glassmorphism
- inconsistent spacing
- noisy motion
- adding visual effects without structural improvement
- page patterns that conflict with the current design language
- large unreviewed abstractions

## Review Philosophy

AetherPane is not trying to accept every possible UI idea.
The project values consistency over breadth.

Small improvements are welcome.
Core design direction remains tightly curated.
```

---

## docs/product-plan.md

```md
# AetherPane Product Plan

## Overview

AetherPane is a web-focused UI system for helping AI coding agents produce premium, polished frontend pages.

It is not just a style guide or a glassmorphism theme. It is intended to be a practical web UI system that combines:
- Tahoe / Liquid Glass-inspired surface treatment
- Apple.com-inspired module structure
- Apple.com-inspired layout rhythm
- Apple.com-inspired restrained transitions
- strong readability
- maintainable frontend structure

## Current Scope

This version focuses only on web.

Do not expand into:
- native app UI
- CLI packaging
- MCP
- A2A
- non-web integrations

unless explicitly requested in a later phase.

## Core Idea

AetherPane should help transform rough or ugly pages into interfaces that feel:
- premium
- calm
- structured
- modern
- readable
- visually cohesive

## Core Capabilities

The system should support:
- design rules
- page structure guidance
- component and section patterns
- restrained motion language
- media usage strategy
- page diagnosis and repair logic
- output quality standards

## Priority Page Types

- landing / marketing pages
- product showcase pages
- dashboard shell / overview pages
- settings / profile / panel pages

## Style Direction

The style should be inspired by premium Apple-like web presentation, but should remain a reusable independent web design system rather than a literal imitation.

## Constraints

- structure before decoration
- readability before effects
- restraint before spectacle
- selective use of glass surfaces
- intentional use of large images, looping demos, screenshots, and short videos
- consistent spacing, radii, borders, shadows, and transitions

## First Version Goals

The first version should prove:
1. the style system works in real web pages
2. the visual language is reusable
3. the media and motion systems improve quality without making pages noisy
4. the output is maintainable and responsive

## Long-Term Possibilities

Potential later directions include:
- stronger componentization
- tokenization
- richer showcase demos
- future automation and integrations

But the current version should stay focused on web UI quality and execution clarity.
```

---

## docs/product-plan-zh.md

```md
# AetherPane 产品方案

## 1. 项目定位

AetherPane 是一个面向 Web 的 UI 系统，用来帮助 AI coding agents 与开发者产出更高级、更统一、更易维护的前端页面。

它不是单纯的毛玻璃样式集合，不是随意堆叠视觉特效的组件库，也不是一份空泛的设计规范。  
它的目标是形成一套真正能落地的 Web UI 能力系统，融合：

- Tahoe / Liquid Glass 风格的表层材质表达
- Apple 官网式的模块结构
- Apple 官网式的排版节奏
- Apple 官网式克制的过渡动画
- 强调可读性与真实项目可维护性

## 2. 当前边界

当前版本只针对 Web。

当前不纳入范围：
- 原生 App UI
- CLI 打包
- MCP
- A2A
- 非 Web 集成方式

后续如果要扩展，可以另开 skill 或另立子项目。

## 3. 核心目标

AetherPane 应帮助把粗糙、普通、难看的页面，改造成具有以下特征的界面：

- 高级
- 克制
- 有秩序
- 现代
- 易读
- 视觉一致

## 4. 它不只是规范

AetherPane 不应被理解为一份单纯的设计规范，而应被理解为一个可执行的 Web UI 系统。

它应至少包含：
- 审美规则
- 页面骨架
- 模块配方
- 动效语言
- 媒体系统
- 页面诊断与修复逻辑
- 输出质量标准

也就是说，它不仅定义“什么叫好看”，还要能指导 AI 和开发者“怎样真正把页面做好看”。

## 5. 优先页面类型

第一阶段优先覆盖：

- landing / marketing 页面
- product showcase 页面
- dashboard shell / overview 页面
- settings / profile / panel 页面

这些页面最能体现 AetherPane 的完整价值。

## 6. 风格来源

AetherPane 的风格来源主要有两条：

### 6.1 Tahoe / Liquid Glass
负责：
- 表层材质
- 通透层次
- 面板、导航、浮层、弹窗的高级质感

### 6.2 Apple 官网式 Web 表达
负责：
- 模块组织
- 页面节奏
- 排版结构
- 媒体使用
- 过渡动画逻辑

AetherPane 不是要机械复刻 Apple，而是吸收其成熟的页面表达方式，沉淀为一套独立可复用的 Web UI 语言。

## 7. 设计原则

AetherPane 必须坚持：

- 先结构，后装饰
- 先层级，后材质
- 先可读，再特效
- 先统一，再变化
- 克制优先于炫技

## 8. 表层材质原则

Glass surface 只能用于高层级表面，例如：
- topbar
- sidebar
- modal
- floating panel
- hero 前景面板
- 少量 premium cards

不应默认用于：
- 大段正文区域
- 数据表格主体
- 长列表主体
- 普通设置表单整块区域

目标是增强层级与空间感，而不是制造廉价毛玻璃感。

## 9. 页面结构原则

很多页面之所以丑，不是 CSS 不够复杂，而是结构本身没有节奏。

因此系统必须强调：
- 单屏单焦点
- 模块职责单一
- 页面节奏有变化
- 信息层级受控
- 对齐和留白优先

## 10. 媒体系统原则

媒体不是装饰，而是页面语言的一部分。

应明确：
- 什么时候适合大图
- 什么时候适合短循环演示
- 什么时候只适合截图
- 媒体容器如何统一
- 媒体与文案如何协同
- 媒体如何避免喧宾夺主

## 11. 动效原则

动效应服务于：
- 层级
- 连续性
- 聚焦
- 高级感

适合的动效：
- fade
- slight translate
- slight scale
- reveal
- gentle hover
- calm modal transition

应避免：
- 夸张 3D
- heavy bounce
- noisy scroll gimmicks
- 过度动画

## 12. 第一版的验证目标

第一版不是追求做大，而是追求验证闭环。

需要证明：
1. AetherPane 能用于真实 Web 页面
2. 这套风格不是截图玩具
3. 模块、媒体、动效可以形成一致系统
4. 结果可维护、可扩展、可继续开发

## 13. 当前结论

AetherPane 真正要提供的，不是几段 blur 样式，而是：

- 审美约束
- 页面层级
- 模块配方
- 动效语言
- 媒体策略
- 诊断修复逻辑

它是一个帮助 AI 和开发者稳定做出更高级 Web 页面的方法系统。
```

---

## docs/design-language.md

```md
# AetherPane Design Language

## Purpose

This document defines the visual and structural language of AetherPane.

It focuses on:
- premium feel
- calm hierarchy
- readability
- restraint
- page rhythm
- maintainability

## Foundational Character

AetherPane should feel:
- premium
- calm
- spacious
- intentional
- softly layered
- clear rather than noisy

## What It Is Not

AetherPane is not:
- generic SaaS boilerplate
- loud cyber UI
- flashy glassmorphism
- animation-heavy landing page theater
- maximalist gradient branding

## Structural Priorities

Always prioritize:
1. layout rhythm
2. hierarchy
3. spacing
4. readability
5. consistency
6. restrained surface treatment
7. restrained motion

## One Focal Point Per Section

Each section should have a dominant focal point.

Avoid sections where:
- headline
- buttons
- cards
- media
- metrics
- and decorative effects

all compete equally for attention.

## Spacing and Rhythm

AetherPane relies heavily on rhythm.

Guidelines:
- generous section spacing
- strong internal spacing
- obvious separation between layers of information
- visual breathing room
- density differences across page types

## Typography Character

Typography should feel:
- strong at the headline level
- calm at the body level
- concise at the support level

Avoid:
- overusing emphasis
- long dense text blocks
- weak hierarchy
- visually noisy caption systems

## Surface Logic

Surface treatment should be layered.

Preferred approach:
- solid or softly tinted content areas
- selective glass surfaces for elevated layers
- consistent border and shadow language
- clear edge definition
- soft rather than loud depth

## Glass Use Philosophy

Use glass only where it improves hierarchy or premium feel.

Good candidates:
- top bars
- sidebars
- floating shells
- modal panels
- selected hero foreground panels
- special premium cards

## Media Philosophy

Media is part of the page language.

Media should:
- strengthen storytelling
- increase understanding
- contribute to rhythm
- remain visually integrated

## Motion Philosophy

Motion should:
- reinforce hierarchy
- preserve continuity
- improve perceived quality
- remain restrained

AetherPane motion should never become the main spectacle.

## Consistency Rule

The system should feel like one family across:
- landing
- showcase
- dashboard
- settings
- profile

Consistency should be visible in:
- spacing
- radii
- borders
- shadows
- motion
- media framing
- typography hierarchy
```

---

## docs/page-types.md

```md
# AetherPane Page Types

## Purpose

This document explains how AetherPane should approach different web page types.

## 1. Landing / Marketing

### Goal
Create a strong first impression with clear rhythm, premium storytelling, and controlled visual emphasis.

### Priorities
- strong hero
- clear section rhythm
- concise copy
- one main message per section
- strong CTA ending

### Media
- large hero media allowed
- selective premium visuals allowed
- short looping demos allowed

### Motion
- subtle hero sequencing
- section reveal
- restrained hover

### Avoid
- too many competing focal points
- over-animation
- excessive glass treatment

## 2. Product Showcase

### Goal
Present product value through display, rhythm, and visual demonstration.

### Priorities
- media-led storytelling
- large visual sections
- concise explanatory copy
- premium pacing

### Media
- large media sections encouraged
- device / product framing encouraged
- short demo loops encouraged

### Motion
- reveal transitions
- section-to-section continuity
- restrained media transitions

### Avoid
- cinematic excess
- unnecessarily long explanatory blocks
- competing showcases in one section

## 3. Dashboard / Overview

### Goal
Create a calm, structured, readable shell for product work.

### Priorities
- order
- density control
- navigation clarity
- panel hierarchy
- calm surfaces

### Media
- media should be light and functional
- screenshots or small previews only where useful

### Motion
- subtle hover
- calm shell transitions
- clear but minimal interactive feedback

### Avoid
- decorative noise
- cinematic media
- overusing glass

## 4. Settings / Profile / Panel

### Goal
Create clarity, grouping, and usability while preserving premium feel.

### Priorities
- grouping
- readability
- straightforward interaction
- clean panel hierarchy

### Media
- little to no large media
- small support visuals only when helpful

### Motion
- minimal and clean
- transitions should support clarity, not style performance

### Avoid
- decorative overreach
- unnecessary animation
- heavy visual treatment

## System-Level Rule

All page types should still feel like part of one AetherPane family.
The page type changes the emphasis, not the design language itself.
```

---

## docs/media-system.md

```md
# AetherPane Media System

## Purpose

Media is part of the page language, not decoration.
Use media to support storytelling, product understanding, premium feel, and rhythm.

## Supported Media

- large images
- product images
- screenshots
- short looping demos
- small videos
- feature-level visual previews

## Global Rules

- Media must support the section focus
- Do not overload a page with too many competing media focal points
- Use large media mainly in landing and showcase contexts
- Use screenshots and smaller demos in dashboard and settings contexts
- Prefer short looping demos over long videos when possible
- Keep media containers visually consistent across the page
- Media should not overpower key copy or CTA

## Page Guidance

### Landing / Marketing
- Large hero image allowed
- Ambient visual support allowed
- Short looping product demo allowed

### Product Showcase
- Larger visual sections allowed
- Device or product display allowed
- Scroll-linked reveal patterns allowed, but kept restrained

### Dashboard / Overview
- Prefer screenshots, small previews, and targeted demos
- Avoid oversized cinematic media

### Settings / Profile / Panel
- Use little to no large media
- Only use small support visuals when they improve understanding

## Container Guidance

- Treat image and video containers as part of the design system
- Keep radius, borders, shadows, spacing, and captions consistent
- Media framing should match the surrounding interface language

## Performance Guidance

- Keep media lightweight
- Be careful with autoplay
- Reduce media density on mobile
- Do not let media harm responsiveness or readability

## Media Transition Guidance

Preferred transitions:
- soft fade
- slight reveal
- gentle staged entry
- restrained content/media sequencing

Avoid:
- flashy transitions
- aggressive zooms
- 3D flips
- cinematic over-staging
```

---

## docs/motion-language.md

```md
# AetherPane Motion Language

## Principle

Motion should reinforce hierarchy, continuity, focus, and premium feel.
Do not use motion for spectacle.

## Preferred Motion Types

- fade in / fade out
- slight translate
- slight scale
- reveal transitions
- gentle hover changes
- subtle section entrance
- calm modal and drawer transitions

## Avoid

- flashy 3D motion
- bounce-heavy animation
- exaggerated spring effects
- noisy scroll gimmicks
- over-animated interfaces

## Section Motion

- Use reveal motion for sections entering the viewport
- Stagger lightly when needed
- Keep timing calm and consistent

## Hero Motion

- Let headline, supporting copy, CTA, and media enter with subtle sequence
- Do not make hero motion too dramatic

## Hover Motion

- Prefer slight lift, slight border emphasis, or slight brightness change
- Keep hover motion minimal

## Modal / Drawer Motion

- Use simple fade + slight scale or fade + slight slide
- Keep entry and exit consistent

## State Transitions

- Tabs, filters, segmented controls, accordions, and content switching should transition softly and quickly

## Consistency

- Motion timing and style should feel like one system across the page
```

---

## docs/output-standard.md

```md
# AetherPane Output Standard

## Purpose

This document defines the minimum bar for pages built under the AetherPane system.

## Structural Standard

Pages should:
- have complete structure
- have clear section rhythm
- have obvious hierarchy
- avoid visually repetitive section chains
- maintain one main focus per section

## Visual Standard

Pages should:
- feel premium and calm
- avoid cheap glassmorphism
- use spacing intentionally
- maintain consistency in radii, borders, shadows, and surface treatment
- preserve readability

## Motion Standard

Motion should:
- remain restrained
- feel system-wide rather than page-specific
- support focus, continuity, and quality
- avoid becoming the main attraction

## Media Standard

Media should:
- support storytelling or comprehension
- remain visually integrated
- avoid overcrowding the page
- remain performance-aware

## Engineering Standard

Output should be:
- responsive
- maintainable
- reusable where appropriate
- understandable for future contributors
- suitable for continued iteration

## Completion Standard

A page is not complete if it is only:
- a hero section
- a visual mockup
- a partial shell without real rhythm
- a collection of effects without structural coherence
```

---

## skills/web-ui-polish/SKILL.md

```md
---
name: aetherpane-web-ui
description: Use this skill when the task is to design, redesign, beautify, polish, or refactor a web frontend page so it looks premium, modern, well-structured, and production-ready. Especially use it for landing pages, product showcase pages, dashboard shells, and settings pages.
---

# Goal
Turn rough or ugly web pages into polished, premium interfaces with strong structure, spacing, typography, restrained motion, thoughtful media usage, and selective use of glass surfaces.

# Use when
- The user wants a page to look better, more premium, more polished, more modern, more Apple-inspired, or more structured
- The task involves landing pages, showcase pages, dashboard shells, or settings pages
- The task is web-only

# Do not use when
- The task is backend-only
- The task is unrelated to presentation or page quality
- The task is for native apps or non-web UI

# Workflow
1. Inspect the current page or requested page type
2. Fix structure first: section order, hierarchy, spacing, density, and focus
3. Apply an appropriate page pattern based on page type
4. Add surface treatment only where it improves hierarchy
5. Add media only where it improves storytelling or comprehension
6. Add restrained motion only after structure and readability are solid
7. Ensure responsive behavior and maintainable code structure
8. Review consistency across spacing, radii, borders, shadows, and transitions

# Design rules
- Avoid cheap glassmorphism
- Favor premium spacing and calm typography
- Use Apple-inspired module rhythm, not imitation for its own sake
- Keep content readable
- Prefer one focal point per section
- Keep visual systems consistent across the page
- Use large media sparingly and intentionally
- Treat media containers as part of the design system
- Use motion to reinforce hierarchy and continuity

# Page-type guidance

## Landing / Marketing
- Strong hero
- Clear section rhythm
- High visual clarity
- Selective premium media
- Strong CTA ending

## Product Showcase
- Focus on display and product storytelling
- Use larger media sections
- Support scroll rhythm and reveal transitions
- Keep copy concise

## Dashboard / Overview
- Prioritize order, density control, readability, and calm surfaces
- Use media lightly
- Emphasize hierarchy through layout more than decoration

## Settings / Profile / Panel
- Prioritize clarity, grouping, and usability
- Use very little large media
- Keep transitions minimal and clean

# Output expectations
- Return production-usable frontend code
- Keep code maintainable
- Preserve business logic unless explicitly asked to change it
- Complete the whole page structure, not just a hero block
- Make the result responsive and coherent
```

---

## skills/web-ui-polish/references/layout-rules.md

```md
# Layout Rules

## Section Structure
- One focal point per section
- One main job per section
- Avoid repetitive section clones across the page

## Rhythm
- Alternate density and pacing where appropriate
- Let larger sections breathe
- Use whitespace to create structure, not emptiness

## Containers
- Keep content widths intentional
- Do not let copy stretch too wide
- Use consistent section padding logic

## Hierarchy
- Layout must communicate priority before visual effects do
- Major sections should be easy to distinguish at a glance
```

---

## skills/web-ui-polish/references/typography-rules.md

```md
# Typography Rules

## Hierarchy
- Headlines should feel clearly different from section titles
- Section titles should feel clearly different from body text
- Support text should remain calm and secondary

## Copy Length
- Keep copy concise
- Avoid dense explanatory paragraphs in premium layouts
- Prefer short, controlled explanatory blocks

## Tone
- Calm
- Direct
- Premium
- Clear

## Avoid
- weak hierarchy
- over-emphasized copy
- too many text sizes without purpose
```

---

## skills/web-ui-polish/references/surface-rules.md

```md
# Surface Rules

## Use Glass Selectively
Appropriate uses:
- topbar
- sidebar
- floating shell
- hero foreground panel
- modal
- selected premium card

## Avoid Glass Everywhere
Avoid using glass by default for:
- body content areas
- dense data areas
- long forms
- table-heavy regions

## Surface Character
Glass surfaces should feel:
- restrained
- layered
- softly defined
- readable

## Supporting Surface Language
Use:
- clear borders
- soft shadows
- controlled radii
- subtle highlights
- calm depth
```

---

## skills/web-ui-polish/references/component-recipes.md

```md
# Component and Section Recipes

## Landing Recipes
- Hero with strong media and concise text
- Feature grid with controlled density
- Showcase strip with one main point
- CTA ending section

## Product Showcase Recipes
- Large media-led section
- Device or product frame section
- Focused explanation + media pairing
- Premium stacked storytelling sequence

## Dashboard Recipes
- Calm top bar
- Structured navigation shell
- Summary card row
- Reusable content panel shell

## Settings / Profile Recipes
- Clear grouped settings sections
- Profile/account overview shell
- Structured preference panels
- Security or billing grouping pattern

## Shared Rules
- Reuse spacing language
- Reuse surface logic
- Reuse motion language
- Reuse media framing
```

---

## skills/web-ui-polish/references/motion-recipes.md

```md
# Motion Recipes

## Reveal
- section reveal
- card reveal
- media reveal
- text group reveal

## Hover
- slight lift
- slight border emphasis
- slight brightness shift

## Modal / Drawer
- fade + slight scale
- fade + slight slide

## Hero
- soft sequence:
  1. headline
  2. support copy
  3. CTA
  4. media

## Rule
Motion should feel like one family, not many unrelated animations.
```

---

## skills/web-ui-polish/references/media-recipes.md

```md
# Media Recipes

## Large Media
Use for:
- landing hero
- showcase highlight section

## Screenshot Media
Use for:
- dashboard panels
- settings explanations
- smaller product demonstrations

## Looping Demo Media
Use for:
- interaction explanation
- feature transitions
- controlled product behavior illustration

## Rules
- Media must support the section goal
- Keep framing consistent
- Avoid multiple equal media focal points in one page
- Prefer shorter, cleaner demonstrations over long video assets
```

---

## skills/web-ui-polish/references/repair-heuristics.md

```md
# Repair Heuristics

## Diagnose in This Order

### 1. Structural Problems
- weak hierarchy
- repetitive sections
- poor pacing
- too many competing focal points

### 2. Visual Problems
- inconsistent spacing
- weak typography
- cheap-looking surfaces
- noisy effects

### 3. Media Problems
- too much media
- media overpowering copy
- inconsistent containers
- wrong media type for page context

### 4. Motion Problems
- too much animation
- inconsistent motion
- distracting transitions
- motion without purpose

## Repair Order
1. fix structure
2. fix hierarchy
3. fix spacing and typography
4. fix surfaces
5. fix media
6. refine motion
```

---

## 本地启动建议

```bash
mkdir AetherPane
cd AetherPane
mkdir -p docs
mkdir -p skills/web-ui-polish/references
```

然后按上面的路径创建文件。

## 给本地 Codex / 其他 agent 的第一条任务

```text
Read AGENTS.md, README.md, docs/, and skills/web-ui-polish/ first.

Then help me build the first usable version of AetherPane as a web-only UI system.

Scope:
- landing / marketing pages
- product showcase pages
- dashboard shell / overview pages
- settings / profile / panel pages

Important constraints:
- structure before decoration
- avoid cheap glassmorphism
- keep motion restrained
- use media intentionally
- keep output responsive and maintainable

Before coding, give me a concise implementation plan.
```
