# Contextual modals

Implemented locally on 9 November 2026. No hosting deployment is part of this change.

## Route decisions

| Destination | Decision |
| --- | --- |
| Home, About, Services, Work, Process | Keep primary business and navigation pages. |
| `/detail` and `/detail?study=…` | Remove the standalone page, relocate its full study copy and images into concept dialogs, and redirect permanently to `/work`. The existing `study` query passes through and opens the matching concept; closing removes the query. |
| `/contact` | Keep the complete public page and its FAQs. Contextual CTAs elsewhere open the same validated project-brief form in a dialog. Keep the hero and its direct Contact link unchanged. |
| `/privacy` | Keep an indexable public policy. The footer offers the same policy in a dialog. The consultation dialog uses an inline policy disclosure so reading it does not discard a brief. |
| `/style` | Keep the marketing approach page and interactive demonstration. |
| Resources, cart, and account previews | Preserve existing functionality and routes. |

No primary page, testimonial, brand color, typeface, or asset was removed. A source comparison confirms the entire homepage hero markup is unchanged. The sitemap excludes `/detail`; its assets remain because they are reused throughout the site.

## Shared implementation

`ModalProvider` owns a single native dialog. It extends the existing brand-film dialog approach and replaces that separate instance. `BaseModal` supplies the shared presentation, GSAP entry and exit, reduced-motion behavior, Escape, inert background, focus containment, scroll locking and restoration, and an always-visible 44 px close control. Focus returns to the original control; a collapsed mobile menu returns focus to its menu button.

`ModalLink` preserves real parent URLs, modified clicks, new-tab behavior, existing click handlers, and ordinary page navigation. Modal-only content is loaded on demand. Images use the existing assets and default lazy loading, with reserved dimensions. The two service catalogues retain their distinct names and descriptions. Shared process and concept copy lives outside UI components.

Examples of addressable details:

- `/services#service=seo` — reference catalogue
- `/services#service=seo&catalogue=studio` — additional marketing support
- `/work#concept=seo`
- `/process#process=01`

Normal card clicks keep the visitor on the current page. Directly opening a detail URL opens its parent page with the matching dialog. The consultation handoff replaces the current dialog rather than stacking another one. Contact dialogs ignore backdrop clicks to protect entered details, while explicit close and Escape remain available.

The form still generates a local download; it does not submit an enquiry. No new contact details, integrations, analytics events, or dependencies were invented.

## Verification

- Production build and TypeScript: passed.
- ESLint and whitespace checks: passed.
- Browser: all six reference services, six additional services, four concepts, and four process steps opened the matching content.
- Form: empty validation, service selection handoff, valid brief preparation, and actual text-file download passed.
- Interaction: close button, Escape, backdrop dismissal, contact backdrop protection, single-dialog handoff, focus return, mobile menu focus return, scroll restoration, policy disclosure draft preservation, and shared brand film passed.
- Old study URL: redirect, refresh, and close-to-parent passed.
- Existing process carousel: advancing after closing a modal passed.
- Responsive browser viewports: 320×740, 390×844, 768×1024, 1366×768, and 1440×900. No modal horizontal overflow; long content scrolls below an accessible close control.
- No browser errors or warnings were captured in the tested interactions.

Evidence: `verification/modals/browser-verification.json` and screenshots in the same directory. These are responsive browser checks, not physical-device or assistive-technology certification.
