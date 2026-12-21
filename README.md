# Mike9Yang 个人博客

基于 **Astro v7** 与原生 CSS 构建的极简人文阅读风个人博客，包含**长文文章（`/blog`）**与**碎片随笔时间线（`/notes`）**两条内容线，支持本地全文搜索（`⌘K` / `Ctrl+K`）、标签聚合、深浅色纸感模式切换、RSS 订阅与 GitHub Actions 自动部署。

## 目录结构

```text
├── .github/workflows/deploy.yml  # GitHub Pages 自动构建部署工作流
├── public/
│   ├── favicon.svg               # 站点图标
│   └── images/avatar.png         # 个人头像（可直接替换）
├── src/
│   ├── components/               # 页头、页脚、搜索弹窗、目录、随笔卡片
│   ├── content/
│   │   ├── blog/                 # 长文博客 Markdown 源文件
│   │   └── notes/                # 随笔时间线 Markdown 源文件
│   ├── layouts/                  # 基础布局与文章详情布局
│   ├── pages/                    # 首页、文章、随笔、标签、关于、404、RSS、搜索索引
│   ├── styles/global.css         # 原生 CSS 温润纸感深浅双主题样式系统
│   ├── utils/content.ts          # 字数统计、摘要提取、日期格式化工具
│   ├── consts.ts                 # 站点名称、简介、社交链接配置
│   └── content.config.ts         # Astro 内容集合 Schema 定义
├── astro.config.mjs              # Astro 配置与 Shiki 代码高亮主题
└── package.json
```

## 快速个性化

1. **站点信息与社交链接**：修改 [src/consts.ts](src/consts.ts)。
2. **「关于我」正文**：修改 [src/pages/about.astro](src/pages/about.astro)。
3. **头像**：替换 `public/images/avatar.png`。

## 写作方式

### 新增文章

在 `src/content/blog/` 新建 `.md` 文件：

```markdown
---
title: 文章标题
description: 列表与搜索结果中显示的简介
pubDate: 2026-12-25T20:00:00+08:00
category: 技术
tags:
  - Astro
draft: false
---

正文内容……
```

### 新增随笔

在 `src/content/notes/` 新建 `.md` 文件：

```markdown
---
pubDate: 2026-12-25T21:15:00+08:00
mood: 夜读
tags:
  - 摘录
---

一段随手记录的话……
```

## 本地命令

```bash
npm install      # 安装依赖
npm run dev      # 启动本地开发服务器
npm run build    # 构建静态站点至 dist/
npm run preview  # 预览构建结果
```

## 启用 GitHub Pages 自动部署

本仓库已内置 `.github/workflows/deploy.yml`。合并到 `master`（或 `main`）分支后，只需在 GitHub 仓库中执行一次设置：

1. 打开 **Settings → Pages → Build and deployment**。
2. 将 **Source** 从 `Deploy from a branch` 切换为 **GitHub Actions**。

此后每次推送代码到默认分支，站点都会自动重新构建并发布。
