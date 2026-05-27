# AI PM Workspace

AI 产品经理一站式工作平台 —— 从灵感捕捉到需求落地。

融合 AI 驱动的 Prompt 管理、闪念速记与智能文档协作，让产品经理的每一个想法都高效转化为行动。

## 功能模块

| 模块 | 说明 |
|------|------|
| **Agent** | AI 对话助手，基于 DeepSeek 模型，支持 PRD 生成、需求分析、竞品研究等 PM 工作场景 |
| **文档中心** | PRD、会议纪要、技术方案、复盘报告等文档的统一管理，支持 Markdown 编辑与 AI 辅助写作 |
| **灵感速记** | 快速捕获产品灵感，支持分类、搜索、批量发送到 Agent 分析 |
| **Prompt 库** | 内置 PM 工作模板 + 自定义 Prompt，一键发送到 Agent |
| **设计资源中心** | 收藏和管理 UI 设计资源（21st.dev、Bento Grids、v0.dev 等） |

## 技术栈

- **框架**: Next.js 16 (App Router, Turbopack)
- **语言**: TypeScript
- **UI**: Tailwind CSS, shadcn/ui, Framer Motion
- **AI**: DeepSeek API (兼容 OpenAI SDK)
- **数据库**: Supabase (PostgreSQL)
- **状态管理**: Zustand
- **PWA**: @ducanh2912/next-pwa

## 本地开发配置

### 前置要求

- Node.js >= 18
- npm

### 1. 克隆项目

```bash
git clone https://github.com/yourusername/aipm-workspace.git
cd aipm-workspace
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制环境变量模板文件：

```bash
cp .env.example .env.local
```

然后编辑 `.env.local`，填入你自己的 API Key：

| 变量名 | 说明 | 获取方式 |
|--------|------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 项目 URL | Supabase Dashboard → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase 匿名密钥 | Supabase Dashboard → Project Settings → API |
| `DEEPSEEK_API_KEY` | DeepSeek API 密钥 | [platform.deepseek.com](https://platform.deepseek.com) |

### 4. 初始化数据库

在 Supabase Dashboard 的 SQL Editor 中运行 `supabase/migrations/` 目录下的迁移脚本，创建所需的数据表。

### 5. 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)。

### 6. 生产构建

```bash
npm run build
npm start
```

## 项目结构

```
src/
├── app/
│   ├── (dashboard)/    # 主应用布局（导航栏 + 内容区）
│   ├── api/            # API 路由（AI 对话、文档解析等）
│   └── navigation/     # 导航页（入口）
├── components/
│   ├── agent/          # Agent 对话页面
│   ├── docs/           # 文档中心
│   ├── memos/          # 灵感速记
│   ├── prompts/        # Prompt 库
│   └── design/         # 设计资源中心
├── hooks/              # 自定义 React Hooks
├── lib/                # 工具库（Supabase 客户端、常量等）
├── store/              # Zustand 状态管理
└── types/              # TypeScript 类型定义
```

## 安全说明

- 所有 API Key 和敏感凭证通过 `.env.local` 管理，**不会**提交到 Git
- 提交代码前请确认 `.env` 和 `.env.local` 在 `.gitignore` 中
- 如不慎泄露了 API Key，请立即在对应平台（DeepSeek / Supabase）撤销并重新生成

## License

MIT
