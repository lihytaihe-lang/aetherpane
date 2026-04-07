# AetherPane Phase 3 开发规范

**项目名称**: AetherPane Enhancement - Phase 3  
**目标**: 生态系统建设，打造完整平台  
**开发者**: 团队协作（需要前端 + 后端 + 设计）  
**预计工时**: 30-40 小时  
**优先级**: 低（长期愿景）  
**依赖**: Phase 1 和 Phase 2 完成  

---

## 📋 项目背景

### Phase 1 & 2 回顾
- **Phase 1**: 标准化结构 + 设计智能系统
- **Phase 2**: 创新功能（评审、演化、协作、模式）

### Phase 3 目标
从"工具"升级为"平台"，建立完整的生态系统。

### 核心策略
- Google Stitch: 在线工具（Figma 集成）
- AetherPane: 完整生态（Studio + Gallery + CLI + API）

---

## 🎯 Phase 3 核心功能

### 功能 1: AetherPane Studio（可视化编辑器）
**定位**: Web 版的可视化设计工具

**核心价值**:
- 上传现有页面
- AI 分析并建议改进
- 实时预览三套主题
- 导出优化后的代码

**技术栈**:
- 前端: React + Monaco Editor
- 后端: Node.js + Express
- AI: 调用 Claude/GLM API

### 功能 2: Community Theme Gallery（社区主题画廊）
**定位**: 用户分享和发现设计

**核心价值**:
- 用户提交自定义主题
- 分享设计模式
- 投票最佳实践
- 下载和复用

**技术栈**:
- 前端: React + Next.js
- 后端: Node.js + PostgreSQL
- 存储: AWS S3 / Cloudflare R2

### 功能 3: Design System as Code（设计系统即代码）
**定位**: CLI 工具，像 npm 一样管理设计系统

**核心价值**:
- 初始化项目
- 安装组件
- 验证设计
- 导出到 Figma

**技术栈**:
- CLI: Node.js + Commander.js
- 包管理: npm registry

### 功能 4: AetherPane API（开放 API）
**定位**: 让其他工具集成 AetherPane

**核心价值**:
- RESTful API
- Webhook 支持
- 批量处理
- 自定义集成

**技术栈**:
- 后端: Node.js + Fastify
- 认证: JWT
- 限流: Redis

---

## 📁 目标架构

```
aetherpane/
├── [Phase 1 & 2 的所有文件]
├── studio/                           # 新增：可视化编辑器
│   ├── frontend/                     # React 前端
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Editor.jsx        # 代码编辑器
│   │   │   │   ├── Preview.jsx       # 实时预览
│   │   │   │   ├── ThemeSwitcher.jsx # 主题切换
│   │   │   │   └── CritiquePanel.jsx # 评审面板
│   │   │   ├── pages/
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── Editor.jsx
│   │   │   │   └── Gallery.jsx
│   │   │   └── App.jsx
│   │   ├── package.json
│   │   └── vite.config.js
│   └── backend/                      # Node.js 后端
│       ├── src/
│       │   ├── routes/
│       │   │   ├── critique.js       # 评审 API
│       │   │   ├── transform.js      # 转换 API
│       │   │   └── export.js         # 导出 API
│       │   ├── services/
│       │   │   ├── ai-service.js     # AI 调用
│       │   │   └── critique-service.js
│       │   └── server.js
│       └── package.json
├── gallery/                          # 新增：社区画廊
│   ├── frontend/                     # Next.js 前端
│   │   ├── pages/
│   │   │   ├── index.jsx             # 首页
│   │   │   ├── themes/[id].jsx       # 主题详情
│   │   │   ├── submit.jsx            # 提交主题
│   │   │   └── api/                  # API 路由
│   │   ├── components/
│   │   │   ├── ThemeCard.jsx
│   │   │   ├── ThemeGrid.jsx
│   │   │   └── UploadForm.jsx
│   │   └── package.json
│   └── backend/                      # 数据库和 API
│       ├── prisma/
│       │   └── schema.prisma         # 数据模型
│       ├── src/
│       │   ├── routes/
│       │   │   ├── themes.js
│       │   │   ├── users.js
│       │   │   └── votes.js
│       │   └── server.js
│       └── package.json
├── cli/                              # 新增：CLI 工具（增强版）
│   ├── src/
│   │   ├── commands/
│   │   │   ├── init.js               # 初始化项目
│   │   │   ├── add.js                # 添加组件
│   │   │   ├── validate.js           # 验证设计
│   │   │   ├── export.js             # 导出到 Figma
│   │   │   └── publish.js            # 发布到 Gallery
│   │   ├── utils/
│   │   │   ├── config.js
│   │   │   └── api-client.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── api/                              # 新增：开放 API
    ├── src/
    │   ├── routes/
    │   │   ├── v1/
    │   │   │   ├── critique.js       # 评审 API
    │   │   │   ├── transform.js      # 转换 API
    │   │   │   ├── patterns.js       # 模式 API
    │   │   │   └── themes.js         # 主题 API
    │   │   └── webhooks.js           # Webhook
    │   ├── middleware/
    │   │   ├── auth.js               # 认证
    │   │   ├── rate-limit.js         # 限流
    │   │   └── validation.js         # 验证
    │   ├── services/
    │   │   ├── critique-service.js
    │   │   └── transform-service.js
    │   └── server.js
    ├── docs/                         # API 文档
    │   ├── openapi.yaml
    │   └── README.md
    └── package.json
```

---

## 📝 详细任务清单

### Task 1: AetherPane Studio（可视化编辑器）

**优先级**: P0  
**预计时间**: 15 小时  

#### 1.1 前端开发

**核心组件**:

1. **Editor 组件**（代码编辑器）
```jsx
import { Editor as MonacoEditor } from '@monaco-editor/react';

function Editor({ value, onChange, theme }) {
  return (
    <MonacoEditor
      height="100vh"
      language="html"
      theme={theme}
      value={value}
      onChange={onChange}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        lineNumbers: 'on',
        formatOnPaste: true
      }}
    />
  );
}
```

2. **Preview 组件**（实时预览）
```jsx
function Preview({ html, theme }) {
  const iframeRef = useRef(null);
  
  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html data-theme="${theme}">
        <head>
          <link rel="stylesheet" href="/tokens.css">
          <link rel="stylesheet" href="/styles.css">
        </head>
        <body>${html}</body>
        </html>
      `);
      doc.close();
    }
  }, [html, theme]);
  
  return <iframe ref={iframeRef} style={{ width: '100%', height: '100vh' }} />;
}
```

3. **ThemeSwitcher 组件**（主题切换）
```jsx
function ThemeSwitcher({ currentTheme, onThemeChange }) {
  const themes = ['classic', 'editorial', 'signal'];
  
  return (
    <div className="theme-switcher">
      {themes.map(theme => (
        <button
          key={theme}
          className={currentTheme === theme ? 'active' : ''}
          onClick={() => onThemeChange(theme)}
        >
          {theme}
        </button>
      ))}
    </div>
  );
}
```

4. **CritiquePanel 组件**（评审面板）
```jsx
function CritiquePanel({ html }) {
  const [critique, setCritique] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const runCritique = async () => {
    setLoading(true);
    const response = await fetch('/api/critique', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ html })
    });
    const data = await response.json();
    setCritique(data);
    setLoading(false);
  };
  
  return (
    <div className="critique-panel">
      <button onClick={runCritique} disabled={loading}>
        {loading ? 'Analyzing...' : 'Run Critique'}
      </button>
      
      {critique && (
        <div className="critique-results">
          <div className="score">
            Overall Score: {critique.overall_score}/10
          </div>
          
          <div className="breakdown">
            {Object.entries(critique.breakdown).map(([key, value]) => (
              <div key={key} className="metric">
                <h4>{key}: {value.score}/10</h4>
                <ul>
                  {value.issues.map((issue, i) => (
                    <li key={i} className={issue.severity}>
                      {issue.problem}
                      <code>{issue.code_fix}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

#### 1.2 后端开发

**API 端点**:

1. **POST /api/critique** - 评审 HTML
```javascript
app.post('/api/critique', async (req, res) => {
  const { html } = req.body;
  
  // 运行 design-critique.js
  const critique = await runCritique(html);
  
  res.json(critique);
});
```

2. **POST /api/transform** - 应用主题
```javascript
app.post('/api/transform', async (req, res) => {
  const { html, theme } = req.body;
  
  // 应用主题转换
  const transformed = await applyTheme(html, theme);
  
  res.json({ html: transformed });
});
```

3. **POST /api/export** - 导出代码
```javascript
app.post('/api/export', async (req, res) => {
  const { html, format } = req.body;
  
  if (format === 'figma') {
    // 转换为 Figma 格式
    const figmaData = await convertToFigma(html);
    res.json(figmaData);
  } else {
    // 直接返回 HTML
    res.json({ html });
  }
});
```

#### 1.3 部署

**部署方案**:
- 前端: Vercel / Netlify
- 后端: Railway / Render
- 域名: studio.aetherpane.com

---

### Task 2: Community Theme Gallery（社区画廊）

**优先级**: P1  
**预计时间**: 12 小时  

#### 2.1 数据模型

**Prisma Schema**:
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  themes    Theme[]
  votes     Vote[]
  createdAt DateTime @default(now())
}

model Theme {
  id          String   @id @default(cuid())
  name        String
  description String
  category    String   // hero, card, layout
  theme       String   // classic, editorial, signal
  html        String   @db.Text
  css         String?  @db.Text
  preview     String   // URL to screenshot
  author      User     @relation(fields: [authorId], references: [id])
  authorId    String
  votes       Vote[]
  downloads   Int      @default(0)
  featured    Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Vote {
  id        String   @id @default(cuid())
  user      User     @relation(fields: [userId], references: [id])
  userId    String
  theme     Theme    @relation(fields: [themeId], references: [id])
  themeId   String
  createdAt DateTime @default(now())
  
  @@unique([userId, themeId])
}
```

#### 2.2 前端页面

1. **首页** - 展示热门主题
2. **主题详情页** - 查看和下载主题
3. **提交页** - 上传新主题
4. **用户页** - 查看用户的主题

#### 2.3 API 端点

- `GET /api/themes` - 获取主题列表
- `GET /api/themes/:id` - 获取主题详情
- `POST /api/themes` - 提交新主题
- `POST /api/themes/:id/vote` - 投票
- `GET /api/users/:id/themes` - 获取用户主题

---

### Task 3: Design System as Code（CLI 工具增强版）

**优先级**: P1  
**预计时间**: 8 小时  

#### 3.1 核心命令

**1. aetherpane init**
```bash
aetherpane init my-project --theme classic

# 生成项目结构
my-project/
├── index.html
├── styles.css
├── tokens.css
├── aetherpane.config.json
└── README.md
```

**2. aetherpane add**
```bash
aetherpane add component hero-centered-cta
aetherpane add pattern feature-grid-3col
aetherpane add theme editorial
```

**3. aetherpane validate**
```bash
aetherpane validate index.html

# 输出
✓ HTML structure valid
✓ Accessibility checks passed
⚠ Glass quality could be improved
Overall score: 8.2/10
```

**4. aetherpane export**
```bash
aetherpane export figma index.html
aetherpane export code index.html --format react
```

**5. aetherpane publish**
```bash
aetherpane publish --name "My Theme" --category hero
```

#### 3.2 配置文件

**aetherpane.config.json**:
```json
{
  "version": "0.3.0",
  "theme": "classic",
  "components": [
    "hero-centered-cta",
    "feature-grid-3col",
    "cta-band-glass"
  ],
  "tokens": {
    "colors": {
      "primary": "#3b82f6"
    }
  },
  "validation": {
    "min_score": 8.0,
    "strict_a11y": true
  }
}
```

---

### Task 4: AetherPane API（开放 API）

**优先级**: P2  
**预计时间**: 10 小时  

#### 4.1 API 端点

**评审 API**:
```
POST /v1/critique
Content-Type: application/json
Authorization: Bearer <token>

{
  "html": "<html>...</html>",
  "options": {
    "detailed": true,
    "include_fixes": true
  }
}

Response:
{
  "overall_score": 8.2,
  "breakdown": { ... },
  "recommendations": [ ... ]
}
```

**转换 API**:
```
POST /v1/transform
Content-Type: application/json
Authorization: Bearer <token>

{
  "html": "<html>...</html>",
  "theme": "classic",
  "options": {
    "optimize": true
  }
}

Response:
{
  "html": "<html>...</html>",
  "changes": [ ... ]
}
```

**模式 API**:
```
GET /v1/patterns
GET /v1/patterns/:id
POST /v1/patterns/compose
```

**主题 API**:
```
GET /v1/themes
GET /v1/themes/:id
POST /v1/themes
```

#### 4.2 认证和限流

**认证**:
- JWT token
- API key

**限流**:
- 免费: 100 requests/day
- Pro: 1000 requests/day
- Enterprise: unlimited

#### 4.3 Webhook

**支持的事件**:
- `critique.completed` - 评审完成
- `transform.completed` - 转换完成
- `theme.published` - 主题发布

**Webhook 格式**:
```json
{
  "event": "critique.completed",
  "timestamp": "2026-04-08T10:30:00Z",
  "data": {
    "id": "critique_123",
    "score": 8.2,
    "url": "https://api.aetherpane.com/v1/critiques/123"
  }
}
```

---

## 🌐 部署架构

### 生产环境

```
┌─────────────────────────────────────────────────────────┐
│                     Cloudflare CDN                       │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼────────┐  ┌──────▼──────┐  ┌────────▼────────┐
│  Studio (Web)  │  │   Gallery   │  │   API Server    │
│   Vercel       │  │   Vercel    │  │    Railway      │
└────────────────┘  └─────────────┘  └─────────────────┘
                            │
                    ┌───────▼────────┐
                    │   PostgreSQL   │
                    │   Supabase     │
                    └────────────────┘
```

### 域名规划

- `aetherpane.com` - 主站（文档）
- `studio.aetherpane.com` - Studio
- `gallery.aetherpane.com` - Gallery
- `api.aetherpane.com` - API

---

## 💰 商业化策略

### 免费版
- Studio 基础功能
- Gallery 浏览和下载
- CLI 工具
- API: 100 requests/day

### Pro 版 ($19/月)
- Studio 高级功能（AI 建议）
- Gallery 无限上传
- API: 1000 requests/day
- 优先支持

### Enterprise 版（定制）
- 私有部署
- 无限 API 调用
- 定制开发
- SLA 保证

---

## ✅ Phase 3 完成标准

### 功能完整性
- [ ] Studio 可用（编辑、预览、评审）
- [ ] Gallery 可用（浏览、上传、投票）
- [ ] CLI 工具完整（所有命令）
- [ ] API 稳定（所有端点）

### 质量标准
- [ ] 前端性能良好（Lighthouse > 90）
- [ ] 后端稳定（99% uptime）
- [ ] API 文档完整
- [ ] 安全审计通过

### 用户体验
- [ ] UI 美观易用
- [ ] 响应速度快
- [ ] 错误提示清晰
- [ ] 文档完善

---

## 🎯 Phase 3 成功指标

完成 Phase 3 后，AetherPane 将成为：

1. **完整平台** - 不只是工具，是生态系统
2. **社区驱动** - 用户贡献和分享
3. **开放集成** - API 让其他工具集成
4. **商业可持续** - 有清晰的商业模式

这将使 AetherPane 成为 **"The Premium UI Design Platform"**！

---

## 📊 长期愿景

### 1 年目标
- 1000+ 活跃用户
- 500+ 社区主题
- 10+ 企业客户

### 3 年目标
- 成为 AI UI 设计的标准
- 被主流 AI 代理集成
- 建立可持续的商业模式

### 5 年目标
- 超越 Google Stitch
- 成为设计系统领域的 GitHub
- 影响整个行业的设计标准

---

**文档版本**: 1.0.0  
**创建日期**: 2026-04-08  
**依赖**: Phase 1 和 Phase 2 完成  
**状态**: 长期愿景
