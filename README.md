# Junming Zeng · Personal Site

曾俊铭（Junming Zeng）的个人网站 — Astro + GitHub Pages + GitHub Actions。

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 构建到 dist/
npm run preview    # 预览构建产物
```

## 目录结构

```
src/
├── content/
│   ├── projects/       # 作品集（Markdown）
│   ├── publications/   # 论文卡片（Markdown + PDF 放 public/files/）
│   └── blog/           # 博客文章（Markdown）
├── components/         # Layout / Nav / Footer / 卡片
├── layouts/            # （可选）布局
├── pages/              # 页面（首页 / 作品 / 论文 / 博客 / 简历 / 404）
├── scripts/            # GSAP 动画
└── styles/             # 设计系统（主题变量 / 全局样式）
```

## 内容更新方式

- **作品**：`src/content/projects/` 新建 `.md`，frontmatter 含 `title / description / pubDate / stack / tags / featured`
- **论文**：`src/content/publications/` 新建卡片，PDF 放入 `public/files/`
- **博客**：`src/content/blog/` 新建 `.md`，文件名形如 `2026-08-26-slug.md`
- **个人信息**：`src/pages/index.astro`（主页）、`src/pages/resume.astro`（简历）、`src/components/Footer.astro`

改完推送 `main` 分支，GitHub Actions 自动构建部署。

## 部署

- Pages 来源需设置为 **GitHub Actions**（Settings → Pages → Build and deployment）
- 域名：https://LeYu-awa.github.io
