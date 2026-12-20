# Azivor website

https://azivor.github.io/ — one page with a live gradient and links to Azivor sites. No dependencies; Node 20+ builds it.

- `npm run build` writes `dist/`. `npm test` checks it. `npm run dev` serves http://127.0.0.1:4173.
- Links and page text: `src/page.mjs`. Styles: `src/site.css`.
- Background: `SCENES` at the top of `src/gradient.js` sets which designs play, their order and how much each is darkened behind the text. All 20 designs are in `src/gradient-structures.js`. `src/assets/gradients/horizon.webp` is the still shown before the first one.

Pushing to `main` publishes to GitHub Pages.
