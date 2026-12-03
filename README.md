<div align="center">
  <a href="./README_en.md">English</a> | 简体中文
</div>

# saudademjj.github.io

[saudade.me](https://saudade.me/) 的源码仓库，独立开源产品与工程项目索引站点。

## 特性

- **零构建依赖**：纯静态 HTML + CSS + 原生 JavaScript，推送到 `main` 分支即通过 GitHub Pages 自动部署。
- **极简实色与克制动效**：全局使用 Geist 与 Noto Sans SC（仅 400 / 700 两档字重、4 级字号、2 色 3 阶纯色），无边框、无分隔线、无半透明填充，搭配卷轴进度条、滚动错峰显影与下划线微交互，并尊重 `prefers-reduced-motion`。
- **中英文双语切换**：前端轻量切换，状态保存在本地 `localStorage`，无任何第三方埋点或统计脚本。
- **产品导向目录**：聚合主打开源产品（`Islet`、`luopan`、`drizzle-migration-guard`、`factorio-ai-commander`）、更多项目与上游开源 PR 贡献。

## 文件结构

```text
saudademjj.github.io/
├── index.html   # 主页结构（中英双语文案）
├── styles.css   # 极简纯色双主题样式与响应式布局
├── app.js       # 主题切换、语言切换与导航高亮
├── CNAME        # 自定义域名（saudade.me）
├── LICENSE      # MIT 许可证
└── README.md    # 中文说明文档
```

## 本地预览

```bash
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080` 即可预览。

## 许可证

MIT License
