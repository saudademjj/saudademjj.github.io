<div align="center">

# saudademjj.github.io

**Source repository for [saudade.me](https://saudade.me/).**

**English** · [简体中文](README.zh-CN.md)

</div>

A plain static HTML, CSS, and JavaScript site hosted on GitHub Pages with no build step. Pushing to `main` deploys directly to [saudade.me](https://saudade.me/).

## What is on the page

- Showcases `Islet`, `Factorio AI Commander (Rust / Space Age)`, `message`, and `endless-puzzle-maze`, along with a link to merged upstream open-source PRs.
- Supports switching between English and Simplified Chinese, plus light and dark themes (screenshots for Islet update to match the selected language and theme).

## Files

```text
saudademjj.github.io/
├── index.html      # Page markup
├── styles.css      # Light/dark styles and responsive layout
├── app.js          # Language toggle, theme toggle, and section interactions
├── assets/         # Screenshots and media for featured projects
├── CNAME           # Custom domain (saudade.me)
├── LICENSE         # MIT license
├── README.md       # English README
└── README.zh-CN.md # Chinese README
```

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## License

[MIT](LICENSE)
