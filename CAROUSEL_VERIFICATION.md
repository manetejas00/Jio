# Portfolio carousel fix

Live: https://test2.avinyacarefoundation.org/#portfolio
Commit: c692ca1b81656c4c032b46365523eae2834a3f87
Branch: fix/test2-navigation (the branch already deployed on test2)

## Problem and change

The desktop gallery pinned only its inner viewport and drove arrow navigation by scrolling the entire window. Reproducing the issue moved the gallery and its controls above the viewport into a blank pinned section about 3,726 pixels tall. Overlapping CSS rules also mixed native overflow with a translated, pinned strip.

The gallery now has one contained native scroll track on all breakpoints. Arrows align cards without controlling the window, the counter follows the selected position, and boundary arrows are disabled. Keyboard Left/Right/Home/End, native touch/trackpad scrolling, reduced motion, resize handling, card hover effects, and concept detail links remain available. No background data or business content changed.

## Validation

- Targeted ESLint, TypeScript, and the production Next.js build passed.
- Local production browser checks covered arrows, first/last positions, rapid forward actions, keyboard navigation, mobile width, reduced motion, and the matching concept detail link.
- Hostinger's automatic deployment published the commit; its new gallery markup was verified from the public HTTPS response.
- Live desktop: advancing reached 748 pixels after the first next action and 1,620 pixels at the end; the counter reached 04—04 and the next arrow disabled. The section height was about 666 pixels, without pin spacers or the former blank area.
- Live mobile at a confirmed 390-pixel viewport: the gallery reached its 983-pixel endpoint; the last card sat inside the viewport (approximately x=50 to x=370). Section height was about 428 pixels.
- Home and ArrowRight controls updated the mobile position; reduced-motion first/last navigation worked without animation.
- A card opened `/detail?study=social` with its corresponding concept.
- The navigation menu was checked again and still opened correctly.
- No console errors or warnings were captured during the live checks.

Native touch scrolling is enabled through the browser scroll container; no synthetic touch-swipe gesture was performed in this verification.

Screenshots: verification/carousel-desktop.png and verification/carousel-mobile.png.

The main branch and original local working copy remain unchanged. Future test2 deployments continue from fix/test2-navigation.
