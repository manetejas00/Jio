# Jio Marketing frontend

A responsive Next.js 16 / React 19 website using the supplied Jio Marketing logo and its sampled forest, lime, cyan, mint, and soft-white palette.

## Run

Use Node.js 24 or newer (see `.nvmrc`).

```sh
npm ci
npm run dev
```

Open http://localhost:4000.

```sh
npm run lint
npm run build
npm start -- --port 4000
```

No API service or database is needed. The contact form validates and prepares a downloadable project brief locally; it does not send an enquiry. Account, cart, and order screens remain clearly labelled UI previews. Existing images are shown as concept studies, not commissioned client work.

Optional analytics are off until consent is granted and properties are configured in `.env.example`. No analytics IDs are invented.

- Brand tokens: `src/app/tokens.css`
- Brand analysis and component guide: `docs/design-system.md`
- Testing and limitations: `docs/quality-audit.md`
- Motion architecture and verification: `GSAP_ANIMATION_GUIDE.md`

Original logo image, transparent asset, and MP4 are retained in `public/brand/`. The complete logo is rendered without cropping, filtering, recolouring, or stretching.
