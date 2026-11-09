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

The contact form submits to `/api/enquiries` and stores briefs in MySQL. `/admin` provides authenticated enquiry review and status management. Database provisioning and production credentials must be configured before enquiries can be accepted; see `docs/DATABASE-SETUP.md`. Account, cart, and order screens remain clearly labelled UI previews. Existing images are shown as concept studies, not commissioned client work.

Optional analytics are off until consent is granted and properties are configured in `.env.example`. No analytics IDs are invented.

- Brand tokens: `src/app/tokens.css`
- Brand analysis and component guide: `docs/design-system.md`
- Testing and limitations: `docs/quality-audit.md`
- Motion architecture and verification: `GSAP_ANIMATION_GUIDE.md`

Original logo image, transparent asset, and MP4 are retained in `public/brand/`. The complete logo is rendered without cropping, filtering, recolouring, or stretching.

## Search configuration and repeatable audit

The owner-confirmed domain, route metadata, canonical URLs, and indexability live in `src/lib/site.ts`. Build with `SITE_INDEXABLE=false` for staging. Preview account, cart, and resource-library routes are always noindex and excluded from the sitemap.

```sh
npm test
npm run typecheck
python3 scripts/audit.py --base-url http://127.0.0.1:4101 --stage after --assert-clean
```

Run the audit against an already running **production** build. It checks rendered HTML for all fifteen pages, linked internal paths, image and script assets, metadata, sitemap membership, structured data, sensitive-path responses, and the social image. It is not a Lighthouse, field Core Web Vitals, screen-reader, or external schema-validator replacement.

See `docs/PROJECT-AUDIT.md` and `docs/IMPLEMENTATION-REPORT.md` for evidence, score calculations, limitations, and remaining work. Deployment instructions are in `HOSTINGER_DEPLOYMENT.md`. No changes have been pushed or deployed by this audit.
