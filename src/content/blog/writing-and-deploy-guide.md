---
title: 本站写作与维护指南：用 Markdown 记录长文与随笔
description: 一份可直接对照使用的写作手册：涵盖文章与随笔的目录结构、Frontmatter 字段、排版示例、本地预览与自动部署流程。
pubDate: 2026-12-20T18:00:00+08:00
category: 指南
tags:
  - 站点
  - Markdown
  - Astro
featured: true
---

这个博客采用「源码即仓库」的方式管理：你只需要像记本地笔记一样编写 Markdown 文件，推送到 GitHub 后，GitHub Actions 就会自动完成构建并部署到 GitHub Pages。

## 目录结构一览

日常写作与个性化修改只需要关注下面几个路径：

| 路径 | 用途 |
| :--- | :--- |
| `src/consts.ts` | 修改站点标题、副标题、作者简介、GitHub 链接与导航栏 |
| `src/pages/about.astro` | 替换「关于我」页面的个人介绍 |
| `public/images/avatar.png` | 替换站点头像插画 |
| `src/content/blog/` | 存放长文博客（`.md` / `.mdx`） |
| `src/content/notes/` | 存放随笔时间线动态（`.md` / `.mdx`） |

## 发布一篇长文

在 `src/content/blog/` 下新建一个 `.md` 文件（例如 `2026-12-25-winter-reading.md`），顶部填写如下 Frontmatter：

```markdown
---
title: 冬季书单与阅读札记
description: 一句话概括这篇文章在讲什么，会显示在首页列表与搜索结果里。
pubDate: 2026-12-25T20:00:00+08:00
category: 阅读
tags:
  - 阅读
  - 随想
draft: false
---

这里开始写正文。使用 `##` 与 `###` 标题时，桌面端右侧会自动生成可高亮定位的目录。
```

> 提示：如果某篇文章还在打磨中，可以将 `draft` 设为 `true`，构建时会自动跳过，不会出现在线上列表、RSS 或搜索结果里。

## 记录一条随笔

相比长文，随笔的门槛刻意放得很低。在 `src/content/notes/` 下新建一个文件，只需填写日期和可选标签即可：

```markdown
---
pubDate: 2026-12-25T21:15:00+08:00
mood: 夜读
tags:
  - 摘录
  - 随想
---

一段想留下的话，或者一张命令备忘卡片。不需要标题，也不必长篇大论。
```

### 排版与代码高亮

正文支持完整的 Markdown 语法，包括表格、引用块、列表以及双主题（浅色纸感 / 深色夜读）代码高亮。悬停在代码块右上角即可一键复制：

```ts
export function greetWriter(name: string): string {
  const hour = new Date().getHours();
  const period = hour < 12 ? '早安' : hour < 18 ? '午安' : '夜安';
  return `${period}，${name}。今天也写下一点值得记住的文字吧。`;
}
```

## 本地预览与部署

在项目根目录执行以下命令即可启动热更新预览或验证构建结果：

```bash
# 安装依赖（仅首次需要）
npm install

# 启动本地开发服务器
npm run dev

# 执行生产构建，产物输出到 dist/
npm run build
```

部署工作流已预置在 `.github/workflows/deploy.yml` 中。首次启用时，只需在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中将 Source 切换为 **GitHub Actions**，此后每次向 `master` 或 `main` 分支推送提交都会自动发布。
