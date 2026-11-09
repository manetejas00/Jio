# JIO Marketing content migration — handoff

Source: https://test2.avinyacarefoundation.org/  
Destination: http://127.0.0.1:4001/  
Project: `jio-nav-fix`  
Verified: 9 November 2026

The user confirmed port 4001 and the existing dark fluid design as the destination. The separate site on port 4000 was not changed.

## Result and design preservation

The source content is integrated into the current website, including all six main pages, concept details and supporting footer/account destinations. Source headlines now occupy the existing hero components; previous headline and supporting copy remain below them. Additional information extends the existing sections vertically.

All **13 existing CSS files are byte-for-byte unchanged** against the captured pre-migration baseline. The official logo, fonts, design tokens, button styles, backgrounds, image aspect-ratio rules, responsive rules, header/footer grid, fluid solver and GSAP loop/pin implementations were retained. No packages, backend, database, external submission method or tracking integration were added.

The reference's green theme, old preloader and skeleton were intentionally excluded. The source “Experience Website” action leads to the destination's existing `/style` interactive experience; its existing start/stop controls work. This preserves the destination without restoring the removed global cursor overlay.

## Pages and migrated sections

| Destination | Source content integrated / verified | Status |
| --- | --- | --- |
| `/` | Hero headline/support; strategy, visibility and growth; retained previous hero copy; company introduction; brand film; six/core, four/stages and one/objective messaging; all six source services and deliverables; existing interactive service index; four concept previews; source three-part process overview beside the existing four steps; final CTA and shared footer | Checked |
| `/about` | Source hero/introduction; source image caption; both perspective paragraphs; three source principles beside current copy; brand identity; existing film/dialog/video; final CTA | Checked |
| `/services` | Source hero/introduction; all six source services, descriptions, 18 deliverables, original media/badges and service enquiry links; existing service content retained in existing cards; flexible-services text; all source and existing FAQs merged into six distinct questions; final CTA | Checked |
| `/work` | Source hero/introduction; four original concept titles/descriptions; current concept names retained as supporting text; five category controls; four working concept links; final CTA | Checked |
| `/process` | Source hero/methodology; four numbered stages, tags, full descriptions, deliverables, images and enquiry CTAs; current stage copy retained; existing eight panels for the four-stage loop; pills, indicator, arrows, keyboard, drag and horizontal scrolling; final CTA | Checked |
| `/contact` | Source introduction and generator/privacy text; existing name/email/business/service/brief controls; source service choices plus existing choices; Comprehensive digital marketing; all three source FAQs with existing answers preserved; validation, preparation, success state and actual local download | Checked |
| `/detail` + `?study=seo`, `?study=advertising`, `?study=social` | Correct original concept title/description; source objective, narrative and framework disclaimer; previous narrative retained; original images and concept-return links | Checked |
| `/style` | Source philosophy, principles and data-optimisation copy; existing interactive demonstration; source/current CTA text | Checked |
| `/shop` | Source resource-library introduction and “in preparation” explanation; existing availability notice retained; Services and brief links | Checked |
| `/account` | Source preview wording and profile explanation alongside the existing no-live-account warning | Checked |
| `/account/address`, `/account/password`, `/account/wishlist` | Existing source-equivalent company, security and saved-resource content; shared source preview/footer information | Checked |
| `/account/orders` | Source demonstration wording, service names and example review/flight labels alongside retained sample records; existing filters/details controls | Checked |
| `/cart` | Existing source-equivalent resource-bag selection and summary; shared source footer/navigation | Checked |
| `/privacy` | Existing source-equivalent brief, optional analytics and preview/privacy information; shared source footer/navigation | Checked |
| Header/mobile menu | Home, About, Services, Our Work, Process, Start a conversation; original logo, glass pill, white CTA, hamburger and close behaviour | Checked |
| Footer | Source company descriptions, Explore/Get started labels, Start a project, Our approach, Marketing resources, Client portal, Resource bag, privacy, copyright, Reduce Motion and source tagline; previous footer content retained | Checked |

## Source-to-destination evidence

- **19 source URLs** checked, covering 16 routes and three additional concept-query variants.
- **672 source heading/content checks**, with **zero missing blocks**. Comparison normalises punctuation and whitespace, includes every source heading and text blocks longer than 15 characters; service/deliverable names, choices, controls and short labels were also checked through data/browser inspection.
- **9 original media assets** (including the logo, film and film poster) match the source byte-for-byte. No source media is missing.
- **54 unique internal links/anchors** returned valid destinations.
- Source document titles are not used to overwrite destination SEO metadata. Animation-generated duplicate panels and old loading UI are excluded from business-copy parity.

Evidence files: `source-inventory.json`, `content-coverage.json`, `asset-verification.json`, `link-verification.json`, `design-baseline.json`, `responsive-verification.json`, `auxiliary-mobile-verification.json`, `interaction-verification.json` and `browser-errors.json`.

## Reused components

`FlowHome` and its existing CSS module; `SiteHeader`; `SiteFooter` and `FlowFooter.module.css`; `MotionHeading`; `MotionMedia`; `Reveal`; `ServiceCards`; `StudioNumbers`; `HorizontalWork`; `ProjectCard`; `WorkGallery` and its FLIP filtering; `LateralPinServices`; `ProcessStage` and `horizontalLoop`; `LogoFilm`; `ContactForm`; `CTA`; `MagneticControl`; `MotionStudy`; `MotionPreferenceControl`; and the existing analytics components/providers.

## New components / content

- `MigratedHomeContent.tsx`: four small content-only sections (`HomeOverview`, `HomeServiceCatalogue`, `HomeConcepts`, `HomeMethodology`) using the current section, intro, step and card styles.
- `referenceContent.ts`: verified source services, concepts, process stages, principles, FAQs, CTA and demonstration labels.
- `PageMotion.tsx`: a display-contents client boundary for the existing section reveals. It creates no layout box.

Browser testing found the old shared reveal scanner sometimes mutated streamed markup before hydration. The existing reveals now initialise inside each page's hydrated boundary; the shared scanner skips those sections to prevent duplicate setup. Existing offsets, durations, easing, scroll triggers, route transition, service pinning and process looping remain. This resolved the observed hydration warnings; all 19 URLs were then revisited without new browser errors.

## Functionality and animation verification

- All four portfolio categories show the expected concept; All concepts restores four. Every concept card opens its correct detail URL.
- All six Services panels select correctly and display three source deliverables each. The Website Marketing enquiry link selects Website Marketing, rather than the previous SEO alias.
- Six Services FAQs and three Contact FAQs expand correctly.
- Process next/previous, all-stage pills, keyboard arrows, drag and horizontal wheel navigation work. Four stages still use eight loop panels. No nested/duplicate service pin instance was observed after repeated navigation.
- Brand film opens, loads playable media (`readyState` 4), and closes normally.
- The existing `/style` motion demonstration starts and stops.
- Mobile navigation exposes all requested destinations, supports Escape and closes after selecting a route. The existing homepage accordion and normal vertical scrolling work.
- Invalid briefs show field errors and focus the first invalid field. Valid briefs prepare successfully. An actual downloaded text file was read back and verified for the entered name, email, business, service, project brief and no-transmission statement. Dummy preview data was used; a test copy is in `verification/migration/brief-download-test.txt`.
- The homepage manual reduced-motion control stops the canvas and disables word animations. The hero pauses offscreen; the header switches to its dark scrolled state.
- Client-portal sample filters and detail toggles continue to work. These remain clearly labelled demonstrations.

## Responsive verification

All six main pages were checked at **1440, 1024, 768, 390 and 360 pixels** (30 viewport/page cases). There was one H1 per page, no horizontal overflow, no out-of-bounds H1 and no broken loaded image. Ten auxiliary pages were also checked at 390 pixels without overflow. Content extends vertically within current styles. Browser screenshots are in `verification/migration/`; `home-final.png` shows the completed homepage at the browser’s normal size.

Viewport checks are browser emulation, not a physical-device or cross-browser laboratory run. System-level reduced-motion emulation was unavailable; the shared preference path was exercised with the existing manual control. Hidden-tab pausing and forced download-error conditions were not separately induced in this run; their existing handling remains in source.

## Build, SEO and integrations

- Production build: passed, including TypeScript and 21 generated pages.
- ESLint: passed without warnings.
- Diff whitespace check: passed.
- Existing main/auxiliary page titles and descriptions were preserved. Root metadata, robots and sitemap files match the captured baseline.
- `/robots.txt` and `/sitemap.xml` return 200; an unknown route returns 404.
- Analytics consent, providers and masking remain unchanged. No form submission endpoint, API, database or external brief storage was introduced.

## Remaining production details / boundaries

- Direct enquiries are not submitted: both the reference and destination use a local brief generator. A verified business contact destination would be needed for a future enquiry integration; none was invented.
- Client portal, campaign records and resource library remain the source/destination's labelled previews, not live accounts or downloadable products.
- The existing canonical/Open Graph base remains `https://thenaturalbites.com`, as required by the instruction to preserve SEO configuration. Confirm the intended production JIO domain before publishing; it was not guessed or silently changed.
- No deployment, commit or push was performed. The website is available locally on port 4001.
