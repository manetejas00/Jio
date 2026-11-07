# Jio Marketing — brand and design system

## Source and identity

The supplied JPEG, `public/brand/jio-marketing-logo.jpeg` (1600 × 893), is the palette reference. The existing transparent PNG (1678 × 937) is used unchanged in the header, footer, and brand composition. Its letterforms, proportions, typography, and colours have not been edited during the redesign. The original JPEG, transparent PNG, and ten-second MP4 remain available in `public/brand/`.

The identity combines a fluid, connected script mark with widely spaced geometric capitals. White, cyan, mint, and lime convey connection and energy against a forest background. The website uses those signals with restrained, structured layouts rather than repeating the gradient everywhere.

### Logo use

- Render the complete asset with its intrinsic aspect ratio. Never crop, recolour, stretch, or apply image filters.
- Use the transparent asset on dark forest surfaces so its white lettering is readable.
- Header image: 174px wide on desktop; 146px on phones. Footer: 174px. Native transparent margins are retained.
- Do not put the white-lettered asset directly on a light surface. Use a forest container if a light theme is introduced.
- The brand film is user-initiated, with native playback controls, a labelled modal, an explicit close action, and pause on close/Escape.
- The favicon uses a copy of the same full transparent artwork; no substitute monogram has been invented.

## Sampled palette

Values are actual sRGB pixel samples from the supplied JPEG, not approximations chosen from inspiration. JPEG compression and the source gradient mean nearby pixels vary. Coordinates use the original 1600 × 893 raster, measured from the top-left.

| Colour | Sample (x, y) | HEX | RGB | HSL | Role |
|---|---|---|---|---|---|
| Forest | 100, 100 | #103725 | 16, 55, 37 | 152°, 55%, 14% | Primary brand foundation; dark text on lime |
| Lime | 1147, 363 | #A1FE3E | 161, 254, 62 | 89°, 99%, 62% | Main CTA; emphasis; active controls |
| Cyan | 726, 447 | #5DF8FD | 93, 248, 253 | 182°, 98%, 68% | Focus rings; validation; secondary highlights |
| Mint | 898, 412 | #4AFBAD | 74, 251, 173 | 154°, 96%, 64% | Eyebrows; positive states; small accents |
| Soft white | 645, 360 | #EEFEFE | 238, 254, 254 | 180°, 89%, 96% | Headings and primary content |

The source logo gradient passes through white → cyan → mint → lime. Preserve it inside the logo. Outside the logo, reserve gradients for the subtle forest halo in the homepage brand composition.

## Central tokens

`src/app/tokens.css` is the source of truth. All active site styles consume semantic variables from it. Original graphics assets naturally retain their own pixels; the optional WebGL study reads accent colours from computed tokens.

| Semantic token | Value / purpose |
|---|---|
| --color-background | #071E16 — deep forest tint |
| --color-surface | #0D2A1F — cards and raised sections |
| --color-raised | #153A2C — secondary surfaces |
| --color-heading | Original soft white |
| --color-text | #B9CDC2 — body copy |
| --color-muted | #94B09F — secondary copy |
| --color-border | #2B4B3B — restrained separators |
| --color-primary | Original lime |
| --color-secondary | Original cyan |
| --color-accent | Original mint |
| --color-on-primary | Original forest |

Do not use lime, mint, or cyan as small text on a pale background. Form errors use a written message and `aria-invalid`, not colour alone. Text and key controls have a strong light/dark contrast; see the QA report for measured ratios.

## Typography

- Body and navigation: the native Arial/Helvetica sans-serif stack. Clear, familiar, and no font download.
- Editorial emphasis: the existing locally hosted Fraunces variable font, italic. Use for a short phrase within a heading; never replace the logo lettering.
- H1: 40–68px fluid sizing, approximately 1.1 line height. Homepage mobile heading: 43–62px. Avoid huge desktop-only display text.
- H2: 32–48px. H3: 21–23px. Body: 15px / 1.65; supporting long copy: 16–17px / 1.8.
- Eyebrow labels: 10–11px, tracked uppercase; never used for essential long-form instructions.
- Only the required local font is loaded. The previous collection of eight decorative font imports is no longer mounted by the layout; the assets remain in the project.

## Buttons and links

- Primary: lime surface, forest text, 48px minimum height, 6px radius. Mint on hover with a subtle 2px lift.
- Secondary: transparent surface, white text, forest border; raised forest on hover.
- Text link: white text, simple border underline and directional arrow; lime hover.
- Focus: cyan outline, 2px with a 5px offset. Always visible for keyboard users.
- Disabled controls communicate their state with the native `disabled` attribute; opacity alone is not the state mechanism.
- Buttons change state; links navigate. Arrow graphics are hidden from assistive technology when decorative.

## Cards and imagery

- Cards use surface tokens, a 1px border, 16px radius, and 24–32px padding.
- 24px radius is reserved for larger compositions and CTA panels; small controls use 6–8px.
- Existing monochrome images are reused with consistent 4:3 work-card ratios. They are explicitly labelled studio concepts, not client projects.
- Images use Next Image with responsive sizes, width/height or a sized fill parent, and meaningful alternative text.
- Do not add invented client logos, performance metrics, quotes, or case-study claims. Actual testimonials and results can be added when supplied.

## Spacing and layout

The base spacing scale is 4, 8, 12, 16, 24, 32, 48, 64, and 96px. Standard section spacing is 96px desktop, 72px tablet, and 56px phone. Container width is 1200px, expanding to 1320px on wide screens; gutters reduce from 48px to 24px and then 20px.

- 1600px: wider maximum container.
- 1050 / 1000px: tighter homepage, grid, and inner-page spacing.
- 950px: condensed navigation.
- 760px: mobile menu replaces desktop navigation.
- 700px: content grids stack; full-width forms and CTA compositions.
- 600 / 420px: compact account layouts and footer refinements.

## Components

- `BrandLogo`: unchanged complete transparent asset with responsive intrinsic dimensions.
- `SiteHeader`: shared navigation, active-page indication, keyboard-operable mobile toggle, and contact CTA.
- `SiteFooter`: site map, resources, privacy, and retained preview routes.
- `Studio`: shared Arrow, CTA, service cards, and work cards.
- `LogoFilm`: accessible on-demand video dialog with native media controls.
- `WorkGallery`: category controls with `aria-pressed` and an announced result count.
- `ProcessStage`: four-stage interaction with live detail updates and bounded previous/next controls.
- `ContactForm`: local validation, field messages, focus on the first error, project-brief generation, and honest local-download success state.
- Account/order/cart: retained frontend previews. Demo data is explicitly disclosed. Order filters remain, and formerly inert detail buttons now expand a summary.
- Analytics consent: retains the original opt-in behaviour and saved choice; visual styling uses the brand system.

## Motion

All native site buttons and button-styled links now use the requested GSAP magnetic-and-wiggle treatment, provided by `MagneticButtons` once in the root layout. Rotation uses a subtle CustomWiggle (3 degrees, 1.5 seconds, eight oscillations, with a 2.5-second quiet interval). Pointer pull animates only x/y with `overwrite: "auto"`; the elastic return also uses `"auto"`, so rotation survives. Translation is capped at 12px and uses a stable expanded hit zone.

Use `MagneticButton` for native buttons and `MagneticLink` for button-styled navigation. These components preserve the native element and all existing props and register themselves after their own hydration, avoiding mutations to unhydrated streamed content. The shared controller is `MagneticButtons`. The enhancement includes dynamically mounted buttons. It skips disabled controls and inert content, pauses off-screen loops and hidden-tab animation, and cleans up removed elements. Keyboard-focused buttons stay still. Touch/coarse-pointer devices and reduced-motion visitors use the original static buttons. The prior CSS hover transform was removed to avoid competing transform engines. `[data-magnetic="off"]` can explicitly opt out a future control or region.

Brand films remain user-initiated. The existing cursor study remains optional on `/style`, with a stop control and 180-particle cap. Global reduced-motion CSS still disables automatic CSS motion and smooth scrolling.

## Content and implementation boundaries

All existing routes remain. New routes: `/services`, `/work`, `/contact`, and `/privacy`. The old `/style` route is the creative-approach page, `/shop` is studio resources, and `/detail` supports four concept studies through a query string.

This project was already frontend-only. There is no live account backend, payment flow, admin dashboard, or newsletter endpoint. No fabricated login or registration was added. The contact form prepares a local text document and explicitly says it has not sent an enquiry. Add a real approved destination before presenting it as a submission form. Consent and analytics modules remain intact.

## Advanced motion upgrade

The current animation architecture, responsive behaviour, plugin inventory, reduced-motion control, and verification are documented in `../GSAP_ANIMATION_GUIDE.md`. It supersedes the original motion baseline above. Brand colours and asset-preservation rules are unchanged.
