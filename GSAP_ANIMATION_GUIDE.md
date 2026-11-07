# Jio Marketing — GSAP animation guide

Updated 7 November 2026.

## 1. Project inspection and setup

The site uses Next.js 16.4.3 App Router, React 19.3.0, TypeScript, CSS modules, and shared CSS tokens. Cache Components is enabled. Contact and project-detail query content uses Suspense; all animation components initialise after their own hydration.

GSAP **3.15.1** was already installed. This upgrade uses that same package. No second animation library, React animation binding, CDN dependency, or new runtime package was added.

No standalone GSAP `SKILL.md` was found in the available local skill folders or project. Implementation therefore used the installed package, its type declarations, the existing project conventions, and official GSAP documentation. It does not claim to have read an unavailable skill.

The supplied logo JPEG, existing transparent logo PNG, original logo film, local Fraunces font, and existing photographs remain the brand assets. Nothing morphs, recolours, stretches, or edits the logo itself. Animated geometry is separate SVG artwork.

## 2. Plugins inspected

| Capability | Installed | Used here |
|---|---|---|
| GSAP core / Timeline / CSSPlugin | Yes | Sequencing, transforms, opacity, responsive orchestration |
| ScrollTrigger | Yes | Reveals, progress, image depth, desktop showcase pin |
| SplitText | Yes | Accessible character/word headings with line masks |
| Flip | Yes | Work-filter layout transitions |
| MorphSVGPlugin | Yes | Slow organic hero background |
| DrawSVGPlugin | Yes | Process-stage progress line |
| MotionPathPlugin | Yes | A small hero orbit marker |
| ScrollToPlugin | Yes | Explicit gallery controls and keyboard steering |
| CustomEase / CustomWiggle | Yes | Existing magnetic-button treatment |
| Observer / Draggable | Yes | Not activated; native touch scrolling is retained |
| ScrollSmoother | Yes | Not activated; the site keeps browser scrolling and history |
| ScrambleTextPlugin | Yes | Not activated; important headings remain readable language |
| Inertia / Physics2D / PhysicsProps and other package modules | Yes | Not needed for this experience |

The package identifies the [GSAP standard license](https://gsap.com/standard-license). The official license covers website use and confirms that plugins including SplitText and MorphSVG are available for commercial projects without an additional plugin fee. No legacy members-only CDN or unverified plugin download is used.

## 3. Architecture

```text
src/animations/
  gsap.ts               registration, timing constants, registry
  useMotion.ts          scoped lifecycle and matchMedia integration
  MotionPreference.tsx  system preference + visitor control
  MotionHeading.tsx     SplitText typography
  MotionMedia.tsx       image masks and independent inner parallax
  Reveal.tsx            general reveals with keyboard-focus support
  HeroScene.tsx         hero entrance, depth, SVG morph and orbit
  StudioNumbers.tsx     truthful studio counters
  ProjectCard.tsx       photo reveal, tilt and pointer label
  HorizontalWork.tsx    responsive horizontal showcase
  RouteMotion.tsx       route entrances/exits and reading progress

src/components/
  MagneticControl.tsx   native button/link boundary and safe registration
  MagneticButtons.tsx   shared button controller
  WorkGallery.tsx       React-owned filtering + Flip
  SiteHeader.tsx        navigation entrance, indicator, mobile menu
  SiteFooter.tsx        footer reveal and background transition
  LogoFilm.tsx          user-initiated cinematic video dialog
```

`gsap.ts` exports the shared GSAP instance and registers only the plugins used by this system. `motionRegistry` describes the animation families. Constants define a 1024px desktop boundary, fine-pointer detection, reduced-motion queries, durations, and shared easing.

`useMotion(ref, setup, resetKey?)` is the common lifecycle boundary. It runs in a layout effect after that component hydrates, creates a GSAP context and `gsap.matchMedia`, and gives setup the component element and `desktop` / `fine` conditions. It reverts both contexts on unmount, media changes, reset-key changes, and motion-preference changes.

Late content must use its own component boundary. Do not scan streamed server HTML and modify it before its client components hydrate. The magnetic controls explicitly register after their own mount for the same reason.

## 4. Animation registry and distribution

| Family | Actual integration |
|---|---|
| Cinematic typography | H1 character entrances; H2/H3 word entrances; responsive line masks throughout the existing routes |
| Scroll storytelling | Coordinated reveals and progress; desktop-only pinned horizontal studio section |
| Image masks | Circular About image; curtain project-detail images; diagonal portfolio images |
| Parallax depth | Independent inner photo layers and a subtle hero foreground plane |
| Magnetic interactions | Existing shared controls; property-specific `overwrite: "auto"` preserves independent rotation |
| Footer | Staggered columns, uniform logo entrance, forest background transition |
| Cinematic video | Hero brand-film action opens a wide masked/scaled dialog; native controls and pause on close |
| 3D cards | Small perspective tilt on project imagery, separate from the image-mask/parallax layer |
| SVG morph | Organic background behind the hero; the logo is never the morph target |
| Counters | Three disciplines, four stages, one direction — real site structure, not invented client results |
| Cursor details | A project-preview label follows the pointer on supported desktops; native cursor remains |
| Horizontal gallery | Four existing concept studies, scroll-driven on desktop and natively scrollable on smaller/touch screens |
| Navigation | Header entrance, active indicator, direction-aware hiding, animated mobile links, focus-safe visibility |
| Page transitions | Short exit and entrance fades, including direct-route and browser-history support |
| Process timeline | DrawSVG progress and coordinated step-description entrances |
| Ambient motion | Slow hero path movement, paused out of view or in a hidden tab |
| Flip | Portfolio filtering and rearrangement with a matching container-height transition |

Not every possible effect is applied to every section. There is no fabricated testimonial carousel, no invented campaign counter, and no forced cross-route shared-image transition. The actual portfolio grid and browser navigation remain the source of truth.

## 5. Typography

`MotionHeading` keeps a real H1, H2, or H3. SplitText uses responsive line masks and re-splits when fonts or widths change. Animations are created in `onSplit` and returned so SplitText can manage their lifecycle. The aria label is normalised to readable text, and decorative split fragments are hidden from assistive technology.

A changed heading gets a new native keyed node. This prevents React from reconciling new text inside DOM wrappers created for an old process step or form state. The old split is reverted during cleanup.

The server output is ordinary readable text. Text is never shipped as blank character placeholders. Entrances are short and stagger amounts are capped.

## 6. Scroll, pinning, and galleries

Only the dedicated homepage studio showcase pins, and only at 1024px or wider with a fine hover pointer and motion enabled. The work page itself remains a standard filterable grid.

The desktop travel distance is computed from the track’s scroll width minus its viewport width. End distance, transforms, and measurements refresh on resize. Previous/Next controls move to thirds of the four-project sequence. Keyboard focus on a project also moves the showcase to that project. The active scroll tween is killed when the showcase unmounts or motion is disabled.

At smaller widths, on coarse pointers, or with reduced motion, the same projects use native overflow scrolling and scroll snapping. The navigation controls still work. “Explore the studio” provides a direct route to the ordinary grid.

Global CSS scroll smoothing is intentionally off. GSAP owns only explicit gallery scroll requests; leaving CSS smoothing on at the same time caused the ScrollTo auto-kill logic to cancel the control tween. Native wheel/touch scrolling is not replaced.

A small fixed reading-progress line uses a transform. It is hidden when reduced motion is active.

## 7. Imagery, pointer effects, and performance

Photo animations use separate layers:

1. Outer media frame: mask reveal.
2. Inner media-depth layer: small scroll translation and uniform scale.
3. Image: existing responsive Next Image and hover zoom.
4. Project visual parent: desktop tilt.

This prevents multiple animations from fighting over one transform. `object-fit` preserves photo proportions. Logos do not use these photo components.

Project tilt and pointer position use `gsap.quickTo` to reuse tweens rather than allocating new tweens for every pointer event. Enter/leave opacity tweens remove themselves on completion or interruption. All listeners and remaining tweens are removed on cleanup. Pointer labels are clipped to their card and are disabled on phones, tablets, touch/coarse pointers, and reduced motion.

The hero’s SVG uses only a small number of paths. Its ambient timeline pauses when out of view or when the document is hidden. The existing optional WebGL cursor study stays opt-in on the creative-approach page.

The supplied MP4 is not an autoplay background. It uses `preload="none"` and starts after a visitor activates the brand-film control. The dialog’s entrance and exit tweens are tracked; leaving the page kills them and pauses the captured video element.

## 8. Navigation and React state

The existing `MagneticLink` still renders Next Link. Internal client navigation uses its `onNavigate` event for a short exit before routing. Modified clicks, external destinations, downloads, hash links, and caller-provided navigation handling keep their normal semantics. A fallback restores opacity if a transition does not complete promptly.

Route entrance lives on one owned wrapper and does not split or scan its streamed children. It avoids a transformed ancestor around fixed pins. Direct URLs, back/forward history, active navigation, and native focus remain functional.

The header stays visible while focus is inside it. The mobile menu uses a short entrance and link stagger; Escape closes it and returns focus to its toggle.

Flip captures the old card state before React updates the filter. The new grid remains React-owned. The gallery’s height transitions alongside the cards so content below does not collapse under absolutely positioned Flip items. New cards get their own mask/heading lifecycle boundaries.

Form validation, local brief generation, order filters, account/cart previews, and analytics consent are not replaced by animation state.

## 9. Responsive and reduced-motion behaviour

- Desktop + fine pointer: full masks, controlled parallax, pinning, tilt, magnetic controls, pointer labels.
- Tablet: smaller reveals and parallax; no forced pinning or pointer label.
- Phone: native gallery scrolling, no 3D tilt or magnetic pull, smaller entrances.
- Reduced motion: no split-text animation, image movement, ambient loops, pins, tilt, magnetic movement, or CSS transitions. Values and content remain final and readable.

The footer’s Reduce motion control changes the current visit’s preference across client navigation and browser back/forward. It returns to the system preference on a full reload. If the operating system requests reduced motion, the control reports that state and does not override it.

The system media query is handled through GSAP matchMedia and the shared preference provider. The visitor control uses the same component cleanup path and also switches off CSS motion. Native controls, gallery navigation, forms, and videos remain usable.

## 10. Cleanup checklist

- Create setup animations in `useMotion` or an explicitly owned GSAP context.
- Return cleanup for non-GSAP observers/listeners.
- Revert SplitText and Flip contexts.
- Track event-created tweens, including video and window-scroll tweens.
- Kill quickTo tweens and interrupted hover tweens.
- Remove pin spacers on route exit and preference changes.
- Do not use `ScrollTrigger.killAll()` for a local component.
- Do not animate a logo’s shape or colours.
- Do not create a second library instance or add a blanket mutation scan over unhydrated content.

## 11. Adding an animation

```tsx
"use client";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useMotion } from "@/animations/useMotion";

export function Feature({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useMotion(scope, (element, { desktop }) => {
    gsap.from(element, {
      y: desktop ? 24 : 12,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 92%", once: true },
    });
  });
  return <div ref={scope}>{children}</div>;
}
```

Use opacity rather than visibility to keep interactive descendants keyboard reachable, and reveal focused controls promptly. Keep distances modest. For state-dependent content, pass a stable reset key and use native keyed nodes where a splitting plugin changes children.

## 12. Verification

The optimized build, TypeScript, lint, and whitespace checks pass. The final clean production audit passed all nineteen route views across 320, 390, 768, 1024, and 1440px: 95 combinations, with one H1 per view, no document overflow, no broken loaded images, and no new browser errors or warnings. An earlier audit found a narrow About image overflow; the media-width constraint was corrected before this final pass. Phone/tablet homepage pin count was zero; desktop pin count was one.

Verified interactions include Flip filters (2 branding / 1 digital / 1 content / 4 total), stable settled gallery spacing, process heading changes and a 50% drawn line at stage two, native form validation and valid readiness state, browser history, preference continuity, desktop horizontal travel, route cleanup, and film playback/close. A gallery control reached progress 1/3 and approximately -588px travel in the 1440px viewport after the scroll-smoothing conflict was removed.

Reduced-motion verification restored ordinary text, zero pin spacers, zero magnetic-ready controls, and final values 03 / 04 / 01. Browser back/forward retained the visitor preference. Phone gallery navigation reached a native scroll position of 338px without a pin or pointer label. Desktop project hover produced a 3D matrix and visible preview label while retaining the native pointer. The OS query guard is implemented; no operating-system setting was changed for testing.

These are local browser and viewport checks, not physical-device GPU measurements, a deployed Core Web Vitals benchmark, or an accessibility certification. No live backend, authentication, payment, or enquiry service exists in this frontend project; none is falsely reported as tested.

## Official references

- [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia())
- [GSAP context](https://gsap.com/docs/v3/GSAP/gsap.context())
- [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/)
- [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Flip](https://gsap.com/docs/v3/Plugins/Flip/)
- [MorphSVG](https://gsap.com/docs/v3/Plugins/MorphSVGPlugin/)
- [DrawSVG](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/)
- [MotionPath](https://gsap.com/docs/v3/Plugins/MotionPathPlugin/)
- [Standard license](https://gsap.com/standard-license)
