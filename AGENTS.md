# Openclaw 启动器产品官网 — Agent 指南

本文档供 AI 编程助手阅读，帮助其快速理解本项目的架构、技术栈与开发约定。

---

## 项目概述

本项目是 **Openclaw 启动器** 的产品官网，一个面向中国用户的桌面启动器产品宣传页面。核心目标是信息传递与下载转化，让用户在 3–5 秒内理解产品价值（零门槛本地部署、零成本使用大模型），并引导完成下载。

- **项目模板**：基于 GitHub Spark Template (`spark-template`)
- **部署平台**：GitHub Spark Runtime
- **语言**：页面内容全中文，技术文档混合中英文

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建工具 | Vite 7 + `@vitejs/plugin-react-swc` |
| 样式 | Tailwind CSS v4 + PostCSS |
| UI 组件库 | shadcn/ui (New York 风格) + Radix UI Primitives |
| 动画 | Framer Motion |
| 图标 | Phosphor Icons (`@phosphor-icons/react`) |
| 字体 | Noto Sans SC (Google Fonts) |
| 运行时平台 | GitHub Spark (`@github/spark`) |

### 关键依赖说明

- `@github/spark`：Spark 平台运行时与 Vite 插件（`spark-vite-plugin`、`vitePhosphorIconProxyPlugin`），**不可移除**。
- `framer-motion`：所有滚动触发动画与入场动画均使用此库。
- `class-variance-authority` + `tailwind-merge` + `clsx`：shadcn/ui 组件变体管理标准组合。

---

## 项目结构

```
├── src/
│   ├── components/
│   │   ├── landing/          # 页面级模块（首屏各区块）
│   │   │   ├── HeroSection.tsx
│   │   │   ├── StatsBar.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── StepsSection.tsx
│   │   │   ├── ComparisonSection.tsx
│   │   │   ├── TrustSection.tsx
│   │   │   ├── DownloadSection.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/               # 可复用 UI 组件（shadcn/ui 风格）
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       └── ... (40+ 组件)
│   ├── hooks/
│   │   └── use-mobile.ts     # 移动端检测 hook
│   ├── lib/
│   │   └── utils.ts          # cn() 工具函数
│   ├── styles/
│   │   └── theme.css         # Radix UI 色板 + 设计令牌
│   ├── assets/
│   │   └── images/           # 静态图片资源
│   ├── App.tsx               # 根组件，按顺序组合各 landing 区块
│   ├── main.tsx              # 应用入口（挂载 React + ErrorBoundary）
│   ├── ErrorFallback.tsx     # 全局错误边界 fallback UI
│   ├── index.css             # 项目自定义 CSS（OKLCH 变量、hero 背景等）
│   ├── main.css              # Tailwind v4 入口 + 默认主题变量
│   └── vite-end.d.ts         # Vite 客户端类型声明
├── index.html                # HTML 模板（引入 Noto Sans SC）
├── vite.config.ts            # Vite 配置（含 Spark 插件）
├── tailwind.config.js        # Tailwind v4 配置（设计令牌映射）
├── components.json           # shadcn/ui 配置
├── theme.json                # 主题覆盖（当前为空 {}）
├── runtime.config.json       # Spark 运行时配置
├── spark.meta.json           # Spark 元数据（templateVersion: 1, dbType: kv）
└── dist/                     # 构建产物
    ├── proxy.js              # Spark 运行时 Node.js 代理封装（已打包）
    ├── package.json          # 运行时入口配置
    └── index.html            # 构建后的 HTML
```

### 路径别名

- `@/` 映射到 `src/`，在 `vite.config.ts` 与 `tsconfig.json` 中均已配置。

---

## 构建与运行命令

```bash
# 开发服务器
npm run dev

# 生产构建（先 tsc --noCheck，后 vite build）
npm run build

# 预览生产构建
npm run preview

# ESLint 检查
npm run lint

# 预构建依赖优化
npm run optimize
```

### 构建流程

1. `tsc -b --noCheck`：TypeScript 类型检查（不输出文件）。
2. `vite build`：Vite 打包，输出到 `dist/`。
3. `dist/proxy.js` 是 Spark 运行时的预打包代理，用于在 GitHub Runtime 上部署。

---

## 代码风格与开发约定

### 命名规范

- **组件文件**：PascalCase，如 `HeroSection.tsx`、`DownloadSection.tsx`。
- **工具/Hook 文件**：camelCase / kebab-case，如 `use-mobile.ts`、`utils.ts`。
- **UI 组件**：全部小写，如 `button.tsx`、`card.tsx`（shadcn/ui 默认约定）。

### 组件编写规范

- 优先使用 **函数组件** + **TypeScript**。
- UI 组件遵循 shadcn/ui 模式：
  - 使用 `cva` (class-variance-authority) 定义样式变体（`variant`、`size` 等）。
  - 使用 `cn()` 工具合并类名（来自 `@/lib/utils`）。
  - 支持 `asChild` 透传（通过 `@radix-ui/react-slot`）。
- 页面区块组件放在 `src/components/landing/`，无默认导出，使用具名导出。

### 动画约定

- 使用 **Framer Motion** 的 `motion` 组件。
- 滚动触发动画统一使用 `whileInView` + `viewport={{ once: true }}`，确保只播放一次。
- 入场动画参数参考：
  - 时长：`duration: 0.5–0.6`
  - 位移：`y: 20 → 0`
  - 列表 stagger：`staggerChildren: 0.1`
- Hover 反馈：卡片使用 `hover:shadow-lg hover:-translate-y-1 transition-all duration-300`。

### 图标使用

- 统一使用 **Phosphor Icons** (`@phosphor-icons/react`)。
- 常用 weight：`duotone`（装饰性图标）、`fill`（状态图标）、`bold`（按钮内图标）、`light`（引导箭头）。

### 响应式断点

- 移动端优先，使用 Tailwind 默认断点：`sm:`、`md:`、`lg:`。
- 关键断点行为：
  - 卡片网格：`grid-cols-1 md:grid-cols-2` 或 `grid-cols-1 md:grid-cols-3`
  - Hero 标题：`text-4xl sm:text-5xl lg:text-6xl`
  - CTA 按钮：移动端 `w-full`，桌面端自动宽度。

### 样式令牌

- 颜色变量定义在 `src/index.css`（OKLCH 格式）与 `src/styles/theme.css`（Radix UI 色板映射）。
- 核心颜色：
  - `primary`：科技蓝 `oklch(0.65 0.20 250)`
  - `accent`：清新绿 `oklch(0.65 0.20 145)`（用于 CTA）
  - `background`：深色底色 `oklch(21% 0.006 285.885)`
- 圆角：`--radius: 0.75rem`
- 字体：`font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

---

## 页面模块说明

`App.tsx` 按以下顺序组合各区块：

1. **StatsBar** — 顶部状态/通知栏
2. **HeroSection** — 首屏价值主张（产品名 + 一句话价值 + CTA）
3. **FeaturesSection** — 4 个核心优势卡片（一键部署、本地模型、国内平台、开源生态）
4. **StepsSection** — 三步使用流程
5. **ComparisonSection** — 传统方式 vs Openclaw 启动器对比
6. **TrustSection** — 技术可信度说明（开源、本地运行、数据安全）
7. **DownloadSection** — 下载转化区（平台说明、特性标签、下载按钮）
8. **Footer** — 页脚

---

## 测试策略

**当前项目未配置测试框架**，无单元测试、集成测试或 E2E 测试。

如需添加测试，建议：
- 单元测试：Vitest（与 Vite 生态一致）
- 组件测试：React Testing Library
- E2E：Playwright

---

## 部署流程

本项目面向 **GitHub Spark Runtime** 部署：

1. 执行 `npm run build` 生成 `dist/` 目录。
2. `dist/` 包含：
   - 静态资源（`assets/`、构建后的 `index.html`）
   - `proxy.js`：Node.js 运行时代理（已打包的 Express 风格服务器）
   - `package.json`：运行时入口指向 `proxy.js`
3. `runtime.config.json` 中的 `app` 字段标识 Spark 应用 ID。
4. 依赖自动更新：`.github/dependabot.yml` 配置了 npm 与 devcontainers 的每日/每周依赖检查。

---

## 安全注意事项

- **ErrorBoundary**：`src/ErrorFallback.tsx` 提供全局运行时错误捕获。在开发模式 (`import.meta.env.DEV`) 下会重新抛出错误，由父级 UI 展示更详细的调试信息；生产模式则展示用户友好的错误页面。
- **无敏感配置**：项目中无 `.env` 文件或硬编码的 API Key、密钥。
- **KV 存储**：`spark.meta.json` 声明 `dbType: kv`，如未来使用 KV 存储，需注意数据访问权限与输入校验。
- **构建产物 `dist/proxy.js`** 为预打包的第三方依赖聚合文件，如需升级代理逻辑，应通过更新上游 Spark 模板或依赖实现，不建议直接修改此文件。

---

## 常见修改场景

| 场景 | 位置 |
|------|------|
| 修改首屏文案/CTA | `src/components/landing/HeroSection.tsx` |
| 修改核心优势卡片 | `src/components/landing/FeaturesSection.tsx` |
| 修改下载按钮行为 | `src/components/landing/DownloadSection.tsx` |
| 调整主题色 | `src/index.css`（OKLCH 变量）|
| 添加新 UI 组件 | `src/components/ui/`（遵循 shadcn/ui 模式）|
| 调整动画参数 | 各 landing 组件中的 `motion` 组件 props |
| 添加页面区块 | 新建 `src/components/landing/XxxSection.tsx`，在 `App.tsx` 中引入 |

---

## 注意事项

- **Spark 插件不可移除**：`vite.config.ts` 中的 `sparkPlugin()` 与 `createIconImportProxy()` 是 Spark 平台运行所必需。
- **Phosphor Icons 代理**：`createIconImportProxy` 会拦截 Phosphor 图标导入，开发时应继续按常规方式 `import { IconName } from '@phosphor-icons/react'` 使用。
- **Tailwind v4 语法**：使用 `@import 'tailwindcss'` 与 `@theme` 指令，不再使用 v3 的 `@tailwind` 指令。
- **无服务器端渲染 (SSR)**：纯客户端 React SPA，所有内容在浏览器端渲染。
