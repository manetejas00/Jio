# JIO content migration map

Source: https://test2.avinyacarefoundation.org/
Destination confirmed by user: dark fluid JIO site at http://127.0.0.1:4001/ in `jio-nav-fix`. Port 4000 is a separate site and will not be changed.

## Preservation rules

Keep the current fluid hero layout and animation, typography, colours, CSS, header/footer structure, routes, cards, responsive rules and animation implementations. Add source content with the existing components and classes; extra content extends pages vertically. Keep current copy alongside source additions, moving previous hero copy below the migrated source headlines. Do not restore the source green theme, old skeleton, preloader or supplementary cursor overlay. Do not add backend services, dependencies or fabricated results. Brief generation stays local.

## Mapping before implementation

| Source | Destination | Existing components / adaptation |
| --- | --- | --- |
| Home: original hero messaging, strategy/visibility/growth, introduction and brand film | Homepage hero and overview | FlowHome section/intro patterns, LogoFilm; source headlines occupy existing hero components and previous hero copy stays in the overview |
| Home: six source services, deliverables, structural counts | Homepage expanded services content | ServiceCards and StudioNumbers; keep current interactive service index |
| Home: four illustrative concept previews | Homepage work preview | HorizontalWork and ProjectCard; labelled concepts |
| Home: three-part process overview and CTA | Homepage process/contact area | Existing section/steps styles; preserve current four steps and contact copy |
| /about: introduction, perspective, principles, brand identity/film | /about, corresponding existing sections | MotionHeading, MotionMedia, cards, LogoFilm; append source text |
| /services: six complete services, media, enquiry links | /services existing six-panel showcase | LateralPinServices with source data; preserve existing service content in ServiceCards below |
| /services: introduction, flexible services, FAQs, CTA | /services existing introduction, split and FAQ components | Append source descriptions/FAQs; retain existing content |
| /work: introduction, four original concept titles/descriptions and filters | /work and existing detail routes | WorkGallery/ProjectCard with preserved category filters and prior content |
| /process: introduction, four complete stages and deliverables | /process existing loop panels | ProcessStage data additions; keep infinite loop, controls and cleanup |
| /contact: introduction, brief privacy text, service options, FAQs | /contact existing form and FAQ area | ContactForm with combined service choices; preserve validation/download and no transmission |
| Header destinations | Existing header and mobile menu | Content/links only: Home, About, Services, Our Work, Process; Start a conversation CTA |
| Footer descriptions, Explore/Get started labels and links | Existing footer columns/grid | Content additions only; preserve current styling and Reduce Motion |
| Four concept detail URLs | Existing /detail route and query variants | MotionHeading/MotionMedia/rich-copy; append source narrative |
| /style, /shop, /account, /cart, /privacy and account subpages | Corresponding existing routes | Inspect against source; add missing source copy only |

## Source inspection

All 19 discovered public routes and concept-query variants were fetched, including the six main routes and auxiliary footer/account destinations. Raw content, headings, links, assets and form controls are recorded in `source-inventory.json`. Loading text and animation-generated duplicate process panels are not business content and are excluded from the content parity checklist.

## Verification to perform

Check source text coverage page by page; assets and direct route responses; header/menu and footer links; filters and four concept destinations; process stage arrows/pills/keyboard/gestures; brand-film open/close; local brief validation and download; desktop/tablet/mobile overflow and existing motion behaviour; build, lint and SEO configuration. Record untested checks honestly.
