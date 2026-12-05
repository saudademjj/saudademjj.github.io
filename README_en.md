<div align="center">
  English | <a href="./README.md">简体中文</a>
</div>

# saudademjj.github.io

Source repository for [saudade.me](https://saudade.me/).

## Highlights

- **Zero build step**: Static HTML, CSS, and vanilla JavaScript deployed directly via GitHub Pages on push to `main`.
- **Minimal gallery craft**: Geist, Geist Mono, and Noto Sans SC typography on a 4px grid, 90/10 neutral-to-accent color ratio, Reicon glyphs, and alternating white / light-surface / obsidian showcase bands.
- **Synced bilingual & theme views**: Instant ZH/EN switch and circular View Transition dark/light toggle persisted in `localStorage`, automatically swapping Islet screenshots across language and color scheme.
- **Focused lineup**: Highlights `Islet`, `Factorio AI Commander (Rust / Space Age)`, `message`, and `endless-puzzle-maze`, alongside a brief upstream contributions link.

## Structure

```text
saudademjj.github.io/
├── index.html     # Semantic page structure
├── styles.css     # Minimal gallery dual-theme stylesheet
├── app.js         # Flagship switchers, theme/lang toggle & nav tracking
├── assets/        # Real product screenshots and visuals
├── CNAME          # Custom domain (saudade.me)
├── LICENSE        # MIT License
└── README_en.md   # English documentation
```

## Local Preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## License

MIT License
