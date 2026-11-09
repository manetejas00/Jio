# JIO Marketing redesign

Implemented in the existing Next.js project, preserving existing routes, official logo, SEO metadata and analytics consent and providers. No deployment or publication was performed.

The homepage now contains the full-height fluid hero, accessible service tabs (accordion on phones), four-step campaign process, contact section and concise footer. Hero copy and section copy follow the supplied JIO brief. The supplied fluid solver retains its attribution, opening burst, orbit and desktop tuning, with lower mobile resolution, lifecycle disposal and offscreen/hidden-tab pausing. Reduced motion and unavailable WebGL use a static CSS ink composition. The old green preloader and its styles have been removed. The shared layout no longer mounts the supplementary cursor experience. Global backgrounds, shared loading states and existing route accents now use the dark blue/violet palette. The new footer is shared by every route. Other pages remain reachable.

No genuine client projects or approved testimonials were found. The homepage therefore omits Selected work. The existing illustrative Marketing Concepts remain clearly labelled and reachable through the footer.

## Contact integration still needed

The existing contact page is a local brief generator, not an enquiry submission form. No verified business email, phone, WhatsApp link or form endpoint exists in the current content. All primary homepage CTAs lead to this one existing contact page. Validation and brief preparation are preserved, and copy explicitly states that nothing is sent. A verified destination is needed before direct enquiries can go live. No contact information or successful transmission was invented.

## Verification

- Production build and ESLint pass.
- Browser checked at 360, 390, 768 and desktop widths (1280 and 1440).
- No horizontal overflow observed at the checked widths.
- Tested service selection, keyboard arrow navigation, mobile accordion, menu open and Escape close, section navigation and heading clearance.
- Observed animated ink and pointer interaction; confirmed rendering stops offscreen.
- Tested the existing manual reduced-motion control: canvas disposed, static background retained, content animations disabled.
- Tested the contact route, invalid form feedback and valid local brief preparation. The browser download-event inspection was unavailable; actual file download was not verified in this session.
- Hidden-tab handling, WebGL-unavailable fallback and GPU disposal were reviewed in source. System-level reduced-motion emulation was not available; it uses the same preference path as the tested manual control.

Preview: http://127.0.0.1:4001 (existing local development server).
