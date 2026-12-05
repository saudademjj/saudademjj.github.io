<div align="center">
  <a href="./README_en.md">English</a> | 简体中文
</div>

# saudademjj.github.io

[saudade.me](https://saudade.me/) 的源码仓库。

## 特性

- **零构建静态架构**：纯静态 HTML + CSS + 原生 JavaScript，推送到 `main` 分支即通过 GitHub Pages 自动部署。
- **苹果极简产品展厅风格**：Geist / Geist Mono / Noto Sans SC 排版体系、4px 间距栅格、90/10 中性色与强调色比例、Reicon 图标与白 / 浅灰 / 深黑三段式展台节奏。
- **双语与昼夜实机同步**：支持中英文瞬切与圆形 View Transition 昼夜波纹切换，`Islet (草岛)` 实机截图会随语言与主题自动同步。
- **聚焦核心作品**：展示 `Islet (草岛)`、`Factorio AI Commander (Rust / Space Age)`、`message` 与 `endless-puzzle-maze`，并附简洁上游贡献入口。

## 文件结构

```text
saudademjj.github.io/
├── index.html     # 主页语义结构
├── styles.css     # 极简展厅双主题样式与响应式布局
├── app.js         # 产品展台交互、语言/昼夜切换与导航联动
├── assets/        # Islet 与 Factorio AI Commander 实机截图与素材
├── CNAME          # 自定义域名（saudade.me）
├── LICENSE        # MIT 许可证
└── README.md      # 中文说明文档
```

## 本地预览

```bash
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080` 即可预览。

## 许可证

MIT License
