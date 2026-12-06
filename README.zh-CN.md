<div align="center">

# saudademjj.github.io

**[saudade.me](https://saudade.me/) 的源码仓库。**

[English](README.md) · **简体中文**

</div>

纯静态 HTML、CSS 和原生 JavaScript 写的个人主页，不需要打包构建，推到 `main` 就会通过 GitHub Pages 自动部署到 [saudade.me](https://saudade.me/)。

## 页面内容

- 展示 `Islet (草岛)`、`Factorio AI Commander (Rust / Space Age)`、`message` 和 `endless-puzzle-maze`，底部带已合并的上游开源 PR 入口。
- 支持中英文切换和浅色/深色主题切换，`Islet (草岛)` 的实机截图会跟着当前语言和主题同步切换。

## 文件结构

```text
saudademjj.github.io/
├── index.html      # 页面结构
├── styles.css      # 浅色/深色主题样式与响应式布局
├── app.js          # 语言切换、主题切换与页面交互
├── assets/         # 项目截图与素材
├── CNAME           # 自定义域名（saudade.me）
├── LICENSE         # MIT 许可证
├── README.md       # 英文说明
└── README.zh-CN.md # 中文说明
```

## 本地预览

```bash
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080` 就能看。

## 许可证

[MIT](LICENSE)
