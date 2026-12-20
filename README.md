# Azivor website

https://azivor.github.io/ — one page with a live gradient and links to Azivor sites. No dependencies; Node 20+ builds it.

- `npm run build` writes `dist/`. `npm test` checks it. `npm run dev` serves http://127.0.0.1:4173.
- Links and page text: `src/page.mjs`. Styles: `src/site.css`.
- Background: `src/gradient.js` and the 20 structures in `src/gradient-structures.js`. Change `data-gradient` and `data-palette` in `src/page.mjs`, and replace the still in `src/assets/gradients/`.

Pushing to `main` publishes to GitHub Pages.
