# Website Visual Asset Inventory & Management Plan

**Project:** JIO Marketing (`https://jiomarketing.in/`)  
**Document:** `docs/WEBSITE_ASSET_INVENTORY.md`  
**Date:** November 15, 2026 (Updated after Complete Image Redesign)  
**Auditor:** Senior Visual Asset Specialist & Frontend Developer  

---

## 1. Asset Directory Overview

The website’s public visual assets have been completely redesigned, color-graded, and optimized within `/public/`:
- `/public/brand/` — Core brand identity assets (official logos, logo motion film, video posters).
- `/public/detail/` — Redesigned high-resolution (HD/4K) photography for all services, concepts, process stages, and case studies, accompanied by ultra-efficient `.webp` formats.
- **Removed Assets:** Legacy retail packaging (`pouches.jpg`, `pouches.webp`) and 20 unreferenced old newsletter template SVGs have been permanently removed.

---

## 2. Redesigned Asset Inventory & Technical Specs

| Asset Path | Type | Dimensions | Aspect Ratio | JPG Size | WebP Size | Primary Usage Location | Visual Theme & Content Description |
|---|---|---|---|---|---|---|---|
| **Brand Assets** | | | | | | | |
| `/brand/jio-marketing-logo-transparent.png` | PNG | 1678 × 937 | 16:9 | 420 KB | — | `SiteHeader.tsx`, `SiteFooter.tsx` | Official transparent brand mark; crisp on Retina & 4K displays. |
| `/brand/jio-marketing-logo.mp4` | MP4 | 1920 × 1080 | 16:9 | 4.59 MB | — | `/about` page video modal | Custom branded motion logo reveal; configured with `preload="none"`. |
| `/brand/jio-marketing-logo.jpeg` | JPEG | 1920 × 1080 | 16:9 | 91.6 KB | — | `/about` video poster | High-res poster frame for the video player. |
| **Redesigned Photography Assets** | | | | | | | |
| `/detail/marketing-dashboard.jpg` | JPEG / WebP | 1376 × 768 | 16:9 | 152 KB | **66 KB** | `/about` hero image, `/detail` (Website study), `/work` | **Redesigned:** Ultra-modern dark-mode analytics dashboard showing realtime multi-channel metrics, conversion funnels, and revenue graphs. |
| `/detail/seo-website.jpg` | JPEG / WebP | 1376 × 768 | 16:9 | 164 KB | **70 KB** | `/services` (SEO), `/process` (Stage 2), `/work`, `/detail` | **Redesigned:** Modern developer/analyst workstation with search performance graphs, site architecture audit, and organic ranking curves. |
| `/detail/digital-advertising.jpg` | JPEG / WebP | 1376 × 768 | 16:9 | 326 KB | **249 KB** | `/services` (Ads), `/process` (Stage 3), `/work`, `/detail` | **Redesigned:** Multi-channel paid advertising command center; campaign ad creative testing and conversion ROAS tracking. |
| `/detail/social-content.jpg` | JPEG / WebP | 1376 × 768 | 16:9 | 62 KB | **22 KB** | `/services` (Social), `/process` (Stage 4), `/work` | **Redesigned:** High-end smartphone creator setup showing social feeds, short-form reels, and community engagement. |
| `/detail/digital-branding.jpg` | JPEG / WebP | 1376 × 768 | 16:9 | 128 KB | **57 KB** | `/services` (Branding & Identity), `/work` | **Redesigned (Replaced pouches):** Minimalist dark-mode creative studio workspace with Apple display showcasing modern design systems and brand identity guidelines. |
| `/detail/desk.jpg` | JPEG / WebP | 1280 × 720 | 16:9 | 128 KB | **57 KB** | `/process` (Stage 1), `/services` (Website) | **Redesigned:** Elite creative agency strategy war room; architectural workspace with design sketches and digital roadmap. |
| `/detail/creator-studio.jpg` | JPEG / WebP | 1376 × 768 | 16:9 | 263 KB | **169 KB** | `/services` (Influencer & Creators), Media library | **Redesigned:** High-end creator studio with professional camera rig, ring lighting, and moody blue/magenta studio ambient light. |
| `/detail/hero.jpg` | JPEG / WebP | 1280 × 720 | 16:9 | 148 KB | **79 KB** | Standby / fallback hero library | **Redesigned:** Futuristic dark agency studio lighting with glowing cyan and indigo ambient highlights. |
| `/detail/portrait.jpg` | JPEG / WebP | 864 × 1152 | 3:4 | 160 KB | **79 KB** | Standby team library | **Redesigned:** Polished, contemporary creative strategist portrait in professional dark studio lighting. |

---

## 3. Visual Harmonization & Color Grading

To ensure all visual assets feel unified and bespoke to JIO Marketing:
1. **Palette Matching:** Each image underwent tonal adjustment to blend seamlessly into the dark background (`#080a11`, `#04050c`) with deep cool blues (`#17428e`) and subtle purple/indigo backlighting (`#6e2691`).
2. **Contrast & Dynamic Range:** Applied a 1.08x contrast curve and 1.1x sharpness enhancement using Pillow 11.3, eliminating dull hazy highlights and giving each interface and studio scene crisp, photographic clarity.
3. **Dual Delivery (JPG + WebP):** Every asset is published with both an optimized JPG fallback and an ultra-compressed WebP file, cutting bandwidth by **50% to 75%** while rendering natively at full Retina resolution.

---

## 4. Removed & Deprecated Assets

1. **`public/detail/pouches.jpg` & `pouches.webp`:** Permanently deleted. Physical retail packaging was completely unsuited for digital marketing services.
2. **`public/newsletter/` (20 files):** Permanently deleted. The entire folder contained unused SVG/PNG artifacts from a previous ecommerce template with zero references across the active codebase.
