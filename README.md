# AetherPane

<div align="center">

**A premium web UI system for AI coding agents**

Transform rough pages into polished interfaces with glassmorphism, Apple-inspired layouts, and three switchable themes.

[English](#english) | [中文](#中文)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-0.3.0-green.svg)](https://github.com/lihytaihe-lang/aetherpane/releases)

</div>

---

## English

### 🎨 What is AetherPane?

AetherPane is an **AI-first web UI system** that helps coding agents (Claude Code, Codex, GLM, Kimi, MiniMax, etc.) generate premium, polished frontend pages. It's not just a component library—it's a complete design system with:

- **AI Skill System**: Executable instructions for AI agents
- **Interactive Playground**: Live code editor with real-time preview
- **Three Premium Themes**: Classic, Editorial, and Signal
- **Complete Components**: Tabs, Dropdown, Tooltip, Modal, Drawer, Toast, and more
- **Design Tokens**: Visualized colors, spacing, fonts, and animations

### ✨ Features

- 🤖 **AI-First Design**: Complete skill system for Claude Code, Codex, GLM, Kimi, MiniMax, and other agents
- 🎨 **Three Themes**: Switchable Classic, Editorial, and Signal styles
- 🎮 **Interactive Playground**: Edit HTML and see live preview
- 📦 **Essential Components**: Tabs, Dropdown, Tooltip, Modal, Drawer, Toast
- 📄 **Four Page Types**: Landing, Showcase, Dashboard, Settings with templates
- 🎬 **Animation Library**: Comprehensive motion effects showcase
- 🎯 **Design Tokens**: All design variables visualized and copyable
- ♿ **Accessible**: WCAG AA compliant with keyboard navigation
- ✅ **Tested**: Full test coverage with visual regression
- ⚡ **Optimized**: 57.65 kB gzipped bundle size

### 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open http://localhost:5173
```

Visit these pages:
- `/landing` - Landing page demo
- `/playground` - Interactive code editor
- `/components` - Component gallery
- `/tokens` - Design tokens
- `/animations` - Animation library

### 📚 Documentation

- [Getting Started](./docs/index.md)
- [Component Catalog](./docs/component-catalog.md)
- [Design Language](./docs/design-language.md)
- [For AI Agents](./AGENTS.md)
- [Quick Reference](./docs/quick-reference.md)

### 🎯 Use Cases

**For Developers**
- Use the skill to beautify web pages with AI assistance
- Copy components and templates for your projects
- Learn glassmorphism and Apple-inspired design

**For Designers**
- Reference the design system and patterns
- Explore three different theme styles
- Study motion and layout principles

**For AI Agents**
- Execute the skill to generate premium UI code
- Follow design rules and component recipes
- Apply repair heuristics to improve existing pages

### 🏗️ Project Structure

```
aetherpane/
├── skills/web-ui-polish/     # AI skill for coding agents
│   ├── SKILL.md              # Main skill instructions
│   └── references/           # Design rules and recipes
├── src/                      # React demo application
│   ├── pages/                # Demo pages
│   ├── components.jsx        # Layout components
│   ├── ui.jsx                # UI components
│   └── styles.css            # Design system styles
├── docs/                     # Documentation
└── tests/                    # Test suite
```

### 🧩 Components

**Layout & Structure**
- Hero sections, CTA bands, Card grids
- Dashboard shells, Settings panels

**Actions & Controls**
- Buttons (primary, secondary)
- Toggle switches, Tabs, Dropdown/Select

**Feedback & Overlays**
- Modal dialogs, Drawer panels
- Toast notifications, Tooltip

**Display**
- Metric cards, Status badges
- Code blocks, Empty states

### 🎨 Design Philosophy

AetherPane combines:
- **Tahoe / Liquid Glass** surface treatment
- **Apple.com-inspired** module structure and layout rhythm
- **Restrained transitions** and motion
- **Strong readability** and maintainability

It's not:
- ❌ Generic SaaS boilerplate
- ❌ Flashy glassmorphism effects
- ❌ Animation-heavy theater
- ❌ A complete component library (use with shadcn/ui or Radix UI for complex components)

### 🧪 Testing

```bash
# Run all tests
npm run test:run

# Build for production
npm run build

# Run accessibility checks
npm run test:a11y:browser

# Run visual regression tests
npm run test:visual

# Full quality gate
npm run qa:release
```

### 📄 License

MIT License - see [LICENSE](./LICENSE) for details.

### 🙏 Acknowledgments

Built with React, Vite, and inspired by Apple's design language and Tahoe/Liquid Glass aesthetics.

---

## 中文

### 🎨 什么是 AetherPane？

AetherPane 是一个 **AI 优先的 Web UI 系统**，帮助 AI 编码代理（Claude Code、Codex、GLM、Kimi、MiniMax 等）生成高质量、精美的前端页面。它不仅仅是一个组件库，而是一个完整的设计系统：

- **AI Skill 系统**：可执行的 AI 代理指令
- **交互式 Playground**：实时代码编辑和预览
- **三套高级主题**：Classic、Editorial 和 Signal
- **完整组件库**：Tabs、Dropdown、Tooltip、Modal、Drawer、Toast 等
- **设计 Tokens**：可视化的颜色、间距、字体和动画

### ✨ 特性

- 🤖 **AI 优先设计**：为 Claude Code、Codex、GLM、Kimi、MiniMax 等 AI 代理提供完整的 skill 系统
- 🎨 **三套主题**：可切换的 Classic、Editorial、Signal 风格
- 🎮 **交互式 Playground**：编辑 HTML 并实时预览效果
- 📦 **基础组件**：Tabs、Dropdown、Tooltip、Modal、Drawer、Toast
- 📄 **四种页面类型**：Landing、Showcase、Dashboard、Settings 及模板
- 🎬 **动画库**：完整的动效展示
- 🎯 **设计 Tokens**：所有设计变量可视化并可复制
- ♿ **无障碍**：符合 WCAG AA 标准，支持键盘导航
- ✅ **完整测试**：包含视觉回归测试
- ⚡ **性能优化**：gzip 后仅 57.65 kB

### 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开 http://localhost:5173
```

访问这些页面：
- `/landing` - 落地页演示
- `/playground` - 交互式代码编辑器
- `/components` - 组件画廊
- `/tokens` - 设计 Tokens
- `/animations` - 动画库

### 📚 文档

- [快速开始](./docs/index.md)
- [组件目录](./docs/component-catalog.md)
- [设计语言](./docs/design-language.md)
- [AI 代理指南](./AGENTS.md)
- [快速参考](./docs/quick-reference.md)

### 🎯 使用场景

**开发者**
- 使用 skill 让 AI 帮你美化网页
- 复制组件和模板到你的项目
- 学习玻璃态和 Apple 风格设计

**设计师**
- 参考设计系统和模式
- 探索三种不同的主题风格
- 学习动效和布局原则

**AI 代理**
- 执行 skill 生成高质量 UI 代码
- 遵循设计规则和组件配方
- 应用修复启发式改进现有页面

### 🏗️ 项目结构

```
aetherpane/
├── skills/web-ui-polish/     # AI 代理的 skill
│   ├── SKILL.md              # 主要 skill 指令
│   └── references/           # 设计规则和配方
├── src/                      # React 演示应用
│   ├── pages/                # 演示页面
│   ├── components.jsx        # 布局组件
│   ├── ui.jsx                # UI 组件
│   └── styles.css            # 设计系统样式
├── docs/                     # 文档
└── tests/                    # 测试套件
```

### 🧩 组件

**布局与结构**
- Hero 区域、CTA 横幅、卡片网格
- Dashboard 外壳、Settings 面板

**操作与控制**
- 按钮（主要、次要）
- 开关、Tabs、下拉选择

**反馈与浮层**
- Modal 对话框、Drawer 抽屉
- Toast 通知、Tooltip 提示

**展示**
- 指标卡片、状态徽章
- 代码块、空状态

### 🎨 设计理念

AetherPane 结合了：
- **Tahoe / Liquid Glass** 表面处理
- **Apple.com 风格**的模块结构和布局节奏
- **克制的过渡**和动效
- **强可读性**和可维护性

它不是：
- ❌ 通用的 SaaS 模板
- ❌ 浮夸的玻璃态特效
- ❌ 动画过度的展示
- ❌ 完整的组件库（复杂组件建议配合 shadcn/ui 或 Radix UI 使用）

### 🧪 测试

```bash
# 运行所有测试
npm run test:run

# 生产构建
npm run build

# 无障碍检查
npm run test:a11y:browser

# 视觉回归测试
npm run test:visual

# 完整质量检查
npm run qa:release
```

### 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE)

### 🙏 致谢

使用 React、Vite 构建，灵感来自 Apple 设计语言和 Tahoe/Liquid Glass 美学。

---

<div align="center">

**[⭐ Star this repo](https://github.com/lihytaihe-lang/aetherpane)** if you find it helpful!

Made with ❤️ by the AetherPane community

</div>
