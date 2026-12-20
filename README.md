# Azivor website

https://azivor.github.io/ — a static site with no dependencies. Node 20+ builds it.

- `npm run build` writes the site to `dist/`.
- `npm test` checks the built pages, the menu and analytics. Run the build first.
- `npm run dev` builds and serves http://127.0.0.1:4173.

Pushing to `main` publishes to GitHub Pages.

| Path | What it holds |
| --- | --- |
| `src/pages/` | Home, the example template and About |
| `src/makes.mjs` | Each example’s request, follow-ups and gradient |
| `src/makes/` | The results, exactly as AI made them |
| `src/hero.mjs` | Page openings |
| `src/ui.mjs` | The pieces pages are built from |
| `src/shell.mjs` | Document head, header, footer and redirects |
| `src/styles/` | Tokens, base and components, joined into `site.css` |
| `src/gradient.js`, `src/gradient-structures.js` | The live backgrounds |
| `scripts/build.mjs` | Page list, redirects and file versions |

To add an example, put the result in `src/makes/<slug>.html` and describe it in `src/makes.mjs`. The page, menu row and starter button are made from that.

`DESIGN.md` has the visual and writing rules.
