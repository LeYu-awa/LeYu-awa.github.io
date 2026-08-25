---
title: '花笺 Floral Notepaper'
description: '跨平台 AI 笔记应用：React 19 + Tauri 2 桌面端，内置 TipTap 富文本编辑器、Live2D 角色陪伴与 Yjs 实时协同。'
pubDate: 2026-08-20
stack: ['React', 'TypeScript', 'Tauri', 'PixiJS', 'Yjs']
tags: ['桌面应用', 'AI', '协同编辑']
featured: true
---

## 项目简介

「花笺 Floral Notepaper」是一款跨平台的 AI 笔记应用，主打「富文本写作 + 角色陪伴 + 实时协同」。

## 技术亮点

- **桌面端**：React 19 + Tauri 2，原生性能与 Web 生态兼顾
- **编辑器**：TipTap（ProseMirror）富文本引擎，支持表格、任务列表、数学公式（KaTeX）与 Markdown
- **协同**：Yjs + IndexedDB 存储，多人实时协作编辑，冲突自动合并
- **角色陪伴**：PixiJS + Live2D 渲染，桌面端集成 live2dcubismcore
- **AI 能力**：soullink-emotion 自研 SDK（分类器、对话规划、角色档案生成），接 OpenAI 规划器
- **数据同步**：Supabase 后端，浏览器端图片压缩

## 工程实践

- TypeScript 严格模式 + oxlint / oxfmt 统一代码规范
- Vitest + Testing Library 单元测试
- Husky + lint-staged 提交前检查
- Vite 构建 + Tauri 打包
