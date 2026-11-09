# Full-width JIO navbar

Commit: 0651e64
Deployment branch: fix/test2-navigation
Target: https://test2.avinyacarefoundation.org

## Changes

The small floating island and narrow modal menu have been replaced by a full-width sticky site header. The existing transparent JIO Marketing logo is always visible and links home. Desktop displays Home, About, Services, Our Work, Process, and the contact call to action across the header. The current page is highlighted.

At 900 pixels and below, the logo remains visible and the menu button opens a dropdown spanning the viewport width. The dropdown closes after a link is selected, on Escape, when clicking outside the header, or when returning to a desktop breakpoint. It has a bounded scrollable height for short screens. This is standard non-modal navigation; it does not darken or lock the page. Reduced-motion users receive no transition animation.

## Local validation

- Targeted ESLint, TypeScript, and the full Next.js production build passed.
- All six desktop destinations and the logo home link worked, with correct active-page indicators.
- Desktop header width matched the viewport; the actual JIO logo loaded successfully.
- A 390-pixel mobile dropdown occupied the full 390-pixel viewport width and closed on navigation and Escape.
- Switching to 1024 pixels closed the mobile dropdown and displayed the desktop links.
- At 320 pixels the page and viewport widths both measured 320, with all six mobile links available.
- No captured console warnings or errors.

The main branch and original /Users/tejasmane/Documents/jio working copy are preserved. The tested code is in this isolated checkout and the test2 deployment branch. Existing portfolio carousel, content, forms, and business behavior were not changed.

## Live verification

Revision `0651e649c192a4cebcce393f63285999efa81925` is published at test2. The HTTPS Work page exposes the full-width header marker. The desktop header measured 1440 pixels wide, and the JIO image loaded successfully. Live Services navigation, logo-to-home navigation, and returning to Our Work passed.

At a confirmed 390-pixel mobile viewport, both the header and expanded dropdown measured 390 pixels. Selecting Services closed the dropdown, and Escape also closed it. No warnings or errors were captured. Screenshots are `verification/full-navbar-desktop.png` and `verification/full-navbar-mobile.png`.
