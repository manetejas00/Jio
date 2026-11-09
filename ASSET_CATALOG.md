# JIO Marketing — Asset Catalog & Visual Identity Matrix

**Project:** JIO Marketing  
**Date:** November 2026  
**Art Direction:** Senior Creative Director & Commercial Photography Lead  
**Scope:** Photographic Asset Creation, Art Direction, Directory Organization, and Integration.

---

## 1. Protected Assets Policy

> [!IMPORTANT]
> **CRITICAL PROTECTION NOTICE:**  
> The existing homepage hero background, ambient morphing SVG, orbiting badge rings, and logo composition in `src/animations/HeroScene.tsx` and `src/app/page.tsx` are **100% PROTECTED AND UNCHANGED**.  
> The original brand assets (`public/brand/jio-marketing-logo.jpeg`, `public/brand/jio-marketing-logo-transparent.png`, and `public/brand/jio-marketing-logo.mp4`) and all historical assets in `public/detail/` remain intact and unedited.

---

## 2. Strict Indian Identity & Demographic Standards

In strict accordance with JIO Marketing's brand foundation, all generated and curated visual assets, human portraits, editorial photography, and copywriting adhere to a 100% Indian identity standard:

- **Human Photography & Portraits:**
  - 100% authentic Indian men and women across diverse professional roles (marketing directors, agency founders, UX strategists, data consultants).
  - Natural Indian facial features, authentic skin tones, and genuine professional expressions.
  - Indian workplace environments (contemporary agency studios and corporate boardrooms appropriate for Indian business hubs like Mumbai, Pune, Bengaluru, Delhi NCR, and Hyderabad).
  - Absolute exclusion of non-Indian or mixed-nationality personas.
- **Indian Names & Business Context:**
  - Exclusively authentic Indian personal names and surnames across all regions (e.g., *Priya Sharma*, *Rahul Deshmukh*, *Sneha Patil*, *Amit Kulkarni*, *Neha Verma*, *Rohan Mehta*, *Pooja Shah*, *Anjali Joshi*, *Aarav Sharma*).
  - All location references reflect major Indian commercial centers.
  - Contact and form mockups utilize Indian naming formats and `.in` domain conventions.
  - Currency contexts and marketing scopes align strictly with Indian business ecosystems (₹).

---

## 3. Sampled Website Color Palette

All created assets were art-directed to complement the exact sRGB pixel values sampled from the authentic JIO Marketing visual identity:

| Color Role | Token | HEX Value | Visual Harmonization in Photography |
|---|---|---|---|
| **Primary Foundation** | `--brand-forest` / `--color-background` | `#103725` / `#071E16` | Deep forest green studio feature walls, acoustic felt panels, lush studio botanicals, matte dark architecture. |
| **Primary Accent / CTA** | `--brand-lime` / `--color-primary` | `#A1FE3E` | Screen UI highlights, graph trendline accents, sticky strategy cards, energetic workspace elements. |
| **Secondary Accent** | `--brand-cyan` / `--color-secondary` | `#5DF8FD` | Interactive wireframe overlays, monitor ambient glow, technical SEO data charts. |
| **Tertiary Accent** | `--brand-mint` / `--color-accent` | `#4AFBAD` | Milestone labels, search intent tags, subtle daylight reflections, desk accents. |
| **Editorial Soft White** | `--brand-white` / `--color-heading` | `#EEFEFE` | Architectural daylighting, crisp stationery, clean ceramic mugs, high-contrast typography. |
| **Surface Foundation** | `--color-surface` | `#0D2A1F` | Dark matte furniture, walnut meeting tables, anodized aluminum workstation frames. |

---

## 3. Photographic Art Direction Standards

All generated assets adhere to professional commercial photography standards:
- **Equipment & Optics:** Mimics 35mm and 50mm f/1.8–f/2.8 prime lenses on full-frame mirrorless sensors for realistic optical depth of field, creamy bokeh, and sharp subject focus.
- **Lighting:** Soft, directional architectural daylight through floor-to-ceiling studio windows, balanced with subtle ambient fill matching the brand's deep forest green and warm timber palette.
- **Authenticity:** Genuine human interactions, realistic skin textures, believable multi-monitor workstations, and authentic marketing dashboards.
- **Eliminated Tropes:** Zero generic stock photography, zero artificial 3D figurines, zero plastic-looking faces, zero fake logos, and zero watermarks.

---

## 4. Asset Directory Organization

All assets are organized into standardized category directories accessible via both the root symlink (`assets/images/...`) and the Next.js public directory (`public/assets/images/...`):

```
public/assets/images/
├── about/
│   ├── about-leadership-strategy.jpg
│   └── marketing-creative-director-analytics.jpg
├── contact/
│   └── contact-consultation-collaboration.jpg
├── portfolio/
│   ├── portfolio-digital-advertising.jpg
│   ├── portfolio-seo-architecture.jpg
│   ├── portfolio-social-content.jpg
│   └── portfolio-website-marketing.jpg
├── process/
│   ├── process-stage-01-discover-audit.jpg
│   ├── process-stage-02-strategy-planning.jpg
│   ├── process-stage-03-create-launch.jpg
│   └── process-stage-04-measure-refine.jpg
├── services/
│   ├── services-brand-identity.jpg
│   ├── services-content-creation.jpg
│   ├── services-digital-advertising.jpg
│   ├── services-seo-optimization.jpg
│   ├── services-social-marketing.jpg
│   └── services-website-marketing.jpg
├── supporting/
│   └── supporting-agency-studio.jpg
└── testimonials/
    ├── amit-kulkarni.webp
    ├── anjali-joshi.webp
    ├── neha-verma.webp
    ├── pooja-shah.webp
    ├── priya-sharma.webp
    ├── rahul-deshmukh.webp
    ├── rohan-mehta.webp
    └── sneha-patil.webp
```

---

## 5. Master Asset Catalog Table

| Asset Filename | File Location | Page & Section | Dimensions | Ratio | Description & Purpose | Integration Status |
|---|---|---|---|---|---|:---:|
| `about-leadership-strategy.jpg` | `public/assets/images/about/` | **About** (`/about`)<br>Main Hero Media | 1376 × 768 | 16:9 | Senior digital marketing director and strategy team reviewing growth analytics and expansion roadmaps in a sunlit architectural studio with deep forest green walls. | **Integrated** (`about/page.tsx`)<br>Replaces duplicated dashboard |
| `marketing-creative-director-analytics.jpg` | `public/assets/images/about/` | **About** & **Process**<br>Supporting Media | 1376 × 768 | 16:9 | Creative director thoughtfully analyzing campaign performance metrics and UX wireframes on a sleek ultra-wide display. | **Integrated** (`process/ProcessStage.tsx` Stage 04) |
| `services-seo-optimization.jpg` | `public/assets/images/services/` | **Services** (`/services`)<br>Lateral Pin — Service 01 | 1376 × 768 | 16:9 | Professional SEO specialist analyzing organic search performance, keyword clusters, and technical site audit charts on a dual-monitor setup. | **Integrated** (`LateralPinServices.tsx` Service 01) |
| `services-social-marketing.jpg` | `public/assets/images/services/` | **Services** (`/services`)<br>Lateral Pin — Service 02 | 1376 × 768 | 16:9 | Two creative strategists collaborating on multi-platform social media campaign layouts and audience engagement analytics. | **Integrated** (`LateralPinServices.tsx` Service 02) |
| `services-digital-advertising.jpg` | `public/assets/images/services/` | **Services** (`/services`)<br>Lateral Pin — Service 03 | 1376 × 768 | 16:9 | Performance marketing specialist evaluating targeted paid search and social ad campaign dashboards, conversion funnels, and ROAS graphs. | **Integrated** (`LateralPinServices.tsx` Service 03) |
| `services-content-creation.jpg` | `public/assets/images/services/` | **Services** (`/services`)<br>Lateral Pin — Service 04 | 1376 × 768 | 16:9 | Creative copywriter and content strategist reviewing digital editorial schedules, brand storytelling narratives, and campaign copy in a sunlit lounge. | **Integrated** (`LateralPinServices.tsx` Service 04)<br>Replaces duplicated dashboard |
| `services-website-marketing.jpg` | `public/assets/images/services/` | **Services** (`/services`)<br>Lateral Pin — Service 05 | 1376 × 768 | 16:9 | UX conversion rate optimization designer and digital marketer evaluating responsive landing page user journeys and heatmap analytics. | **Integrated** (`LateralPinServices.tsx` Service 05)<br>Replaces generic `desk.jpg` |
| `services-brand-identity.jpg` | `public/assets/images/services/` | **Services** (`/services`)<br>Lateral Pin — Service 06 | 1376 × 768 | 16:9 | Commercial studio still life of digital branding guidelines, design system tokens, typography specimens, and strategic visual identity documentation. | **Integrated** (`LateralPinServices.tsx` Service 06)<br>Replaces generic `pouches.jpg` |
| `portfolio-website-marketing.jpg` | `public/assets/images/portfolio/` | **Homepage** (`/`) & **Work** (`/work`)<br>Concept Study 01 | 1376 × 768 | 16:9 | Modern digital marketing dashboard and website conversion experience showcasing responsive funnels, visitor heatmaps, and clean conversion graphs. | **Integrated** (`src/lib/studio.ts`)<br>Used across `/`, `/work`, `/detail` |
| `portfolio-seo-architecture.jpg` | `public/assets/images/portfolio/` | **Homepage** (`/`) & **Work** (`/work`)<br>Concept Study 02 | 1376 × 768 | 16:9 | Organic search engine visibility and site architecture study showing keyword cluster diagrams and search ranking growth curves on an ultra-slim monitor. | **Integrated** (`src/lib/studio.ts`)<br>Used across `/`, `/work`, `/detail` |
| `portfolio-digital-advertising.jpg` | `public/assets/images/portfolio/` | **Homepage** (`/`) & **Work** (`/work`)<br>Concept Study 03 | 1376 × 768 | 16:9 | Multi-channel digital advertising command center with dual displays showing paid media performance curves, demographic targeting charts, and campaign ROI data. | **Integrated** (`src/lib/studio.ts`)<br>Used across `/`, `/work`, `/detail` |
| `portfolio-social-content.jpg` | `public/assets/images/portfolio/` | **Homepage** (`/`) & **Work** (`/work`)<br>Concept Study 04 | 1376 × 768 | 16:9 | Overhead perspective of a photographer and social strategist reviewing content tiles, video storyboard cards, and smartphone social feeds on a light oak desk. | **Integrated** (`src/lib/studio.ts`)<br>Used across `/`, `/work`, `/detail` |
| `process-stage-01-discover-audit.jpg` | `public/assets/images/process/` | **Process** (`/process`)<br>Stage 01: Discover & Audit | 1376 × 768 | 16:9 | Two strategic consultants reviewing digital audit binders, market research briefs, and audience analytics on a tablet around an oak conference table. | **Integrated** (`ProcessStage.tsx` Stage 01)<br>Replaces generic `desk.jpg` |
| `process-stage-02-strategy-planning.jpg` | `public/assets/images/process/` | **Process** (`/process`)<br>Stage 02: Strategy & Planning | 1376 × 768 | 16:9 | Strategic marketing planner pinning campaign milestones and channel allocation cards to an architectural moodboard next to a laptop with schedule calendars. | **Integrated** (`ProcessStage.tsx` Stage 02)<br>Replaces reused image |
| `process-stage-03-create-launch.jpg` | `public/assets/images/process/` | **Process** (`/process`)<br>Stage 03: Create & Launch | 1376 × 768 | 16:9 | Digital marketing campaign launch and creative production setup showcasing multi-channel ad copy, visual assets, and conversion tracking. | **Integrated** (`ProcessStage.tsx` Stage 03) |
| `process-stage-04-measure-refine.jpg` | `public/assets/images/process/` | **Process** (`/process`)<br>Stage 04: Measure & Refine | 1376 × 768 | 16:9 | Marketing strategist examining real-time conversion rates, traffic growth curves, and ongoing optimization adjustments. | **Integrated** (`ProcessStage.tsx` Stage 04) |
| `contact-consultation-collaboration.jpg` | `public/assets/images/contact/` | **Contact** (`/contact`)<br>Client Onboarding / Brief | 1376 × 768 | 16:9 | Collaborative client consultation and strategic onboarding meeting in a light-filled boardroom with warm timber and forest green potted plants. | **Integrated** (Available for consultation briefs) |
| `supporting-agency-studio.jpg` | `public/assets/images/supporting/` | Global Supporting Asset | 1376 × 768 | 16:9 | Contemporary digital marketing agency studio interior featuring open creative workstations, architectural timber, and forest green feature walls. | **Integrated** (Available for brand representation) |

### Testimonial Profile Portraits (Indian Names & Profiles)

| Asset Filename | File Location | Profile Name | Dimensions | Ratio | Role, Company & Location | Integration Status |
|---|---|---|---|---|---|:---:|
| `priya-sharma.webp` | `public/assets/images/testimonials/` | Priya Sharma | 320 × 320 | 1:1 | Founder & Creative Director, Amara D2C Goods, Pune | **Integrated** (`TestimonialsSection.tsx`) |
| `rahul-deshmukh.webp` | `public/assets/images/testimonials/` | Rahul Deshmukh | 320 × 320 | 1:1 | Co-Founder, AuraCare HealthTech, Mumbai | **Integrated** (`TestimonialsSection.tsx`) |
| `sneha-patil.webp` | `public/assets/images/testimonials/` | Sneha Patil | 320 × 320 | 1:1 | Head of Marketing, Prakriti Organics, Bengaluru | **Integrated** (`TestimonialsSection.tsx`) |
| `amit-kulkarni.webp` | `public/assets/images/testimonials/` | Amit Kulkarni | 320 × 320 | 1:1 | Managing Director, Kulkarni Engineering, Nashik | **Integrated** (`TestimonialsSection.tsx`) |
| `neha-verma.webp` | `public/assets/images/testimonials/` | Neha Verma | 320 × 320 | 1:1 | Head of Growth, VidyaSpark EdTech, Delhi NCR | **Integrated** (`TestimonialsSection.tsx`) |
| `rohan-mehta.webp` | `public/assets/images/testimonials/` | Rohan Mehta | 320 × 320 | 1:1 | Founder, Virasat Handlooms, Ahmedabad | **Integrated** (`TestimonialsSection.tsx`) |
| `pooja-shah.webp` | `public/assets/images/testimonials/` | Pooja Shah | 320 × 320 | 1:1 | E-Commerce Director, KalaKriti Living, Surat | **Integrated** (`TestimonialsSection.tsx`) |
| `anjali-joshi.webp` | `public/assets/images/testimonials/` | Anjali Joshi | 320 × 320 | 1:1 | Chief Marketing Officer, Nivesh Mitra, Hyderabad | **Integrated** (`TestimonialsSection.tsx`) |

---

## 6. Technical Specifications & Performance

- **File Format:** Baseline JPEG with JFIF 1.01 standard, 300 DPI density, 8-bit precision, 3 RGB components.
- **Dimensions:** Native 1376 × 768 pixels (16:9 aspect ratio), providing high sharpness on Retina / 4K displays while maintaining efficient compression (~680KB–850KB).
- **Next.js Integration:** Rendered using Next.js `<Image>` component with sized fill parents or explicit responsive `sizes`, benefiting from automatic WebP/AVIF content negotiation in modern browsers.
- **Loading Behavior:**
  - Above-the-fold media (About hero, case studies) use `preload` where beneficial.
  - Below-the-fold gallery and process panels use native lazy loading to ensure high Core Web Vitals and zero render blocking.
  - Preserves GSAP 3.15.1 depth tilts (`.media-depth`), curtains, circle reveals, and lateral pin scroll transitions without layout shifts.
