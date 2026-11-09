import { site } from "@/lib/site";

export function GET() {
  return new Response(`# JIO Marketing

> Digital marketing strategy, content, and campaigns for businesses.

Official website: ${site.url}

JIO Marketing provides SEO and website marketing, social media strategy and management, content creation and branding, Meta Ads, creator collaborations, and performance marketing. Service scope, budget, and measures are agreed for each project; results are not guaranteed.

## Public pages
- [Home](${site.url}/): business and services overview.
- [About](${site.url}/about): approach and principles.
- [Services](${site.url}/services): service descriptions and deliverables.
- [Marketing concepts](${site.url}/work): illustrative planning frameworks, not commissioned client case studies or verified results.
- [Process](${site.url}/process): discovery, strategy, creation and launch, measurement and refinement.
- [Marketing approach](${site.url}/style): strategy, creative content, and review.
- [Project brief](${site.url}/contact): project enquiry form with an optional downloadable copy.
- [Privacy](${site.url}/privacy): project enquiry handling and optional analytics.

## Availability and limitations
Verified business email, phone, address, service area, team profiles, and social profiles have not been supplied for publication. The resources library, cart, and client portal are demonstration previews; no live checkout, account database, or resource delivery operates on this site. No reviews, ratings, awards, or client outcomes should be inferred from illustrative concepts.
`, {headers: {"Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600", "X-Robots-Tag": "noindex"}});
}
