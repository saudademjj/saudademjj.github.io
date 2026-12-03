<div align="center">
  English | <a href="./README.md">简体中文</a>
</div>

# saudademjj.github.io

Source repository for [saudade.me](https://saudade.me/), an index of independent open-source products and engineering projects by `saudademjj`.

## Highlights

- **Zero build step**: Static HTML, CSS, and vanilla JavaScript deployed directly via GitHub Pages on push to `main`.
- **Minimal solid-color design & motion**: Uses Geist and Noto Sans SC with 2 font weights (400 / 700), 4 font sizes, 2 colors and 3 neutral shades, no borders, no dividers, and no translucent fills, paired with scroll progress, staggered reveal motion, hover micro-interactions, and `prefers-reduced-motion` support.
- **Chinese & English toggle**: Instant client-side language switch persisted in `localStorage`, with zero third-party analytics or trackers.
- **Product-first index**: Highlights flagship open-source products (`Islet`, `luopan`, `drizzle-migration-guard`, `factorio-ai-commander`), additional projects, and merged upstream PRs.

## Structure

```text
saudademjj.github.io/
├── index.html    # Bilingual page markup
├── styles.css    # Minimal solid-color dual-theme stylesheet
├── app.js        # Theme toggle, language toggle, active section tracking
├── CNAME         # Custom domain (saudade.me)
├── LICENSE       # MIT License
└── README_en.md  # English documentation
```

## Local Preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## License

MIT License
