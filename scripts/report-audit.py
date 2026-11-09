#!/usr/bin/env python3
"""Build audit documentation and inventories from captured evidence; never fabricate browser results."""
from pathlib import Path
from collections import Counter
import csv,json,subprocess
from audit import Page

ROOT=Path('docs');DATA=ROOT/'audit-data'
before=json.loads((DATA/'before/http-audit.json').read_text())
after=json.loads((DATA/'after/http-audit.json').read_text())
assert not after['issues'], 'Resolve HTTP findings or revise the score before generating a passing implementation report.'
initial=json.loads((DATA/'before/initial-score.json').read_text())
lighthouse=json.loads((DATA/'before/lighthouse-mobile.json').read_text())
final_lighthouse=DATA/'after/lighthouse-mobile.json'
final_responsive=DATA/'after/responsive.jsonl'
perf=round(json.loads(final_lighthouse.read_text())['categories']['performance']['score']*10,2) if final_lighthouse.exists() else 0
responsive=0
if final_responsive.exists():
    records=[json.loads(line) for line in final_responsive.read_text().splitlines() if line]
    for width in [320,375,425,768,1024,1366,1920]:
        pages=[r for r in records if r['width']==width]
        if len({r['path'] for r in pages if not r['overflow']})==15:responsive+=1
# Interactive browser controls earn their 3 points only from a new explicit recorded run.
interaction=DATA/'after/browser-interactions.json'
if interaction.exists():
    browser=json.loads(interaction.read_text())
    responsive+=sum(bool(browser.get(k)) for k in ['mobileNavigation','formLayout','modalScrolling'])
values=[8,responsive,perf,15,10,10,8,5,10,4]
notes=[
 'Existing brand, primary navigation, service information and concept disclosures retained. A verified live contact channel is still absent.',
 'Fresh seven-width route checks and interactive layout checks could not be completed: the browser-control service timed out even for its inventory request. No after-run points were invented.',
 'Before mobile Lighthouse is recorded. Fresh after Lighthouse and field LCP/INP/CLS are unverified; no points are assigned without the requested evidence.',
 '15 production routes, correct clean canonicals, eight-URL sitemap, noindex previews, robots origin, complete social metadata, JSON-LD, redirects, 404 and staging header verified.',
 'Unique titles/descriptions, one H1, logical rendered heading levels, and image alt/dimensions verified in saved HTML. The protected poetic homepage H1 remains unchanged.',
 'Existing service descriptions and process sequence plus eight original, server-rendered questions/answers in a shared data module.',
 'Confirmed brand/domain, honest illustrative-work disclosures, SSR content and linked entity graph. Verified contact details and independent business profiles were not supplied.',
 'Labelled fields, preserved native dialog/reduced-motion implementation, corrected tab semantics and rendered heading hierarchy inspected. This is not WCAG certification.',
 'Zero npm advisories; release headers, safe JSON-LD escaping, source configuration and inputs reviewed; Node 24 build/lint/tests and standalone package verified. Remote infrastructure is not certified.',
 'Routes/assets verified and existing modal/form logic retained with prior recorded interaction evidence. A complete fresh interactive regression run is pending; live enquiries are not available.',
]
remaining=[
 'Owner: supply a verified business contact channel.',
 'Browser service: execute all 105 route/viewport combinations and navigation/form/modal checks.',
 'Browser service: rerun mobile/desktop Lighthouse. Production: collect field LCP, INP and CLS.',
 'Deploy, confirm DNS/TLS and validate ownership/indexing through search consoles.',
 'Optional editorial consolidation of repeated supporting copy; hero wording is intentionally protected.',
 'Review answers when actual service scope changes; no ranking or rich-result promise.',
 'Owner: verified contact, service area/team/social profiles only where true. Search citations remain an external outcome.',
 'Fresh keyboard, composite contrast, zoom and assistive-technology checks are pending.',
 'CSP allows inline hydration/styles for the static Next architecture. A strict nonce/hash policy and host-specific security review remain separate work; SSH/CI execution on the real host was not run.',
 'Owner: a verified enquiry channel or authorized backend. Browser: a fresh full interaction run.',
]
severity=['High: missing operational contact','High: unverified breakpoint coverage','High: unverified post-change performance','High baseline issues resolved locally; live-host checks pending','Medium baseline issues resolved','Medium baseline content gaps resolved','High domain inconsistency resolved; medium owner facts pending','Medium semantics corrected; interaction checks pending','Moderate advisory resolved; host hardening pending','High: live contact unavailable']
score=[]
for row,value,note,left in zip(initial['categories'],values,notes,remaining):
 score.append({'category':row['category'],'maximum':row['maximum'],'before':row['actual'],'after':value,'beforePercent':round(row['actual']/row['maximum']*100,1),'afterPercent':round(value/row['maximum']*100,1),'evidence':note,'remaining':left,'severity':severity[len(score)]})
total=round(sum(row['after'] for row in score),2)
def rating(n):return 'Excellent' if n>=95 else 'Very Good' if n>=85 else 'Good' if n>=70 else 'Needs Improvement' if n>=50 else 'Critical'
scorecard={'method':'Evidence-weighted release-readiness floor; unexecuted checks receive zero credit, not an assumed pass. This is not a Lighthouse composite, ranking prediction, or WCAG certificate.','before':initial['total'],'afterVerifiedFloor':total,'rating':rating(total),'categories':score,'browserServiceBlocked':not(final_lighthouse.exists() and responsive==10),'fieldCWVVerified':False}
(DATA/'scorecard.json').write_text(json.dumps(scorecard,indent=2))

def write(name,text): (ROOT/name).write_text(text.strip()+'\n')
def table(rows,headers):return '| '+' | '.join(headers)+' |\n| '+' | '.join(['---']*len(headers))+' |\n'+'\n'.join('| '+' | '.join(str(x).replace('|','/') for x in row)+' |' for row in rows)
def csvwrite(name,rows,fields):
 with (ROOT/name).open('w',newline='') as file:
  writer=csv.DictWriter(file,fieldnames=fields,extrasaction='ignore');writer.writeheader();writer.writerows(rows)

score_table=table([(r['category'],r['maximum'],r['before'],r['after'],f"{r['afterPercent']}%") for r in score],['Category','Maximum','Before','After credited','After %'])
category_details='\n\n'.join(f"### {r['category']}\n\nBefore {r['before']}/{r['maximum']} ({r['beforePercent']}%); after credited {r['after']}/{r['maximum']} ({r['afterPercent']}%).\n\nSeverity: {r['severity']}\n\nEvidence and implemented fixes: {r['evidence']}\n\nRemaining: {r['remaining']}" for r in score)

write('PROJECT-AUDIT.md',f'''# JIO Marketing project audit — 9 November 2026

Official origin confirmed by the owner: **https://jiomarketing.in**. The reviewed published reference is https://test2.avinyacarefoundation.org/. The scored baseline is the local production build at task start, which already contains the previous modal implementation. No deployment or push was performed.

## Before and after

Initial score: **{initial['total']}/100 — {initial['rating']}**. Final **verified readiness floor: {total}/100 — {rating(total)}**. The after total withholds all 10 responsive and 15 performance points because fresh browser coverage, fresh Lighthouse and production field data were not available. Zero credited points in these rows means **unverified**, not measured failure or zero-quality performance. Earlier browser and Lighthouse results are baseline evidence only.

{score_table}

Total available: 100. Total before: {initial['total']}. Total after credited: {total}. Do not read this floor as a completed all-device quality certification.

### Scoring rubric, fixed before implementation

- UI/UX: five 2-point checks — brand consistency, primary navigation, clear service offering, honest concept disclosures, verified operational contact. The last remains unmet.
- Responsive: seven requested widths earn 1 point each only when all 15 routes are checked without page overflow; mobile navigation, form layout and modal scrolling earn 1 point each. Before uses prior recorded checks at 320/768/1366 plus the three controls; after requires a fresh run.
- Performance: mobile Lighthouse Performance × 10, plus verified production field LCP (2), INP (2), CLS (1). Before Lighthouse is 72, worth 7.2. No field points were awarded.
- Technical SEO: fifteen 1-point checks — successful routes, legacy redirect, real 404, SSR copy, English declaration, zoomable viewport, official canonicals, distinct page canonicals, canonical sitemap coverage, noindex previews, robots origin, page-specific social URLs, share images, JSON-LD, staging protection. The first six passed before.
- On-page: five 2-point checks — unique titles, unique descriptions, one H1, heading hierarchy, image alt/intrinsic dimensions.
- AEO: five 2-point checks — service explanations, ordered process, relevant FAQs, concise definitions, centralized visible answer content.
- GEO: five 2-point checks — consistent domain/entity, honest claims, linked organization/website/service graph, crawlable business content, verified contact/independent business identity. The last remains unmet.
- Accessibility: five 1-point implementation checks — field labels, native modal/focus implementation, reduced motion, service tab semantics, heading hierarchy. Fresh interaction and assistive-technology certification are not implied.
- Security/code: production advisory cleanliness (2), dev advisory cleanliness (1), no application secrets found in reviewed source (1), existing protective headers (2), bounded-origin CSP (1), coherent build/deploy configuration (1), escaping/input validation (1), build/lint (1).
- Functionality: working routes/links (2), retained modal behavior (1), retained local brief behavior (1), live contact path (1). The two preserved behaviors have earlier recorded browser evidence and unchanged controllers; a fresh end-to-end run remains pending.

Rubric classifications: 95–100 Excellent; 85–94 Very Good; 70–84 Good; 50–69 Needs Improvement; below 50 Critical. No invented ranking, conversion or business-achievement scores enter this rubric.

## Architecture and applicability

Next.js 16.4.3, React 19.3.0, TypeScript 6 and GSAP 3.15.1. Server page components own metadata and JSON-LD. Client components own motion, filters, the single native-dialog host, motion preferences and local forms. CSS modules and existing global tokens supply the established design. Native Next image optimization serves responsive WebP/AVIF where negotiated.

There is no database, backend account system, live authentication, payment service, upload handler or enquiry-submission API. The account/cart/resource screens are labelled previews. SQL injection, authenticated authorization, CSRF for state-changing APIs and upload controls are not falsely claimed as tested systems; they are not applicable to this implementation.

The contact form validates locally and generates a text download. Optional GA4/Clarity providers are consent-gated and require real IDs. No business contact, team, address, location, review, award or outcome was invented.

Deployment previously used the wrong domain, Node 20, a hidden-file-omitting standalone copy, and a smoke check that ignored failures. Templates now target the confirmed identity, Node 24 and the complete standalone artifact. The package actually served all tested routes in local production. Existing remote paths/secrets still require host review.

A static source import inventory is saved in `audit-data/after/source-inventory.json`. Likely dormant modules include the older MarketingExperience, SwarmExperience, HeroScene, NewsletterBanner and font registry; these remain in source because they are not a runtime cost and deleting them is not necessary for this change. The four production dependencies are used directly or as Next/React runtime peers. Legacy single-line page formatting and repeated supporting paragraphs remain documented maintenance debt.

Source and asset integrity checks preserve the entire homepage hero markup, its fluid background code and the original brand assets. The only homepage stylesheet edit relocates the same Onest font import to local font files; other hero styles remain byte-identical. No testimonial component or asset was edited. Dormant components/assets were retained; only verified unused shared GSAP plugin registrations were removed from the active bundle.

## Issue counts

The repeatable baseline HTTP audit found **76 occurrences: 34 high, 42 medium, 0 critical**. The same local-production audit now reports **0 occurrences**. Critical occurrences fixed: 0 (none found); high: 34; medium: 42. These are route-level occurrences, not 76 independent root causes. Manual root causes and external release gates are tracked separately in `ISSUE-TRACKER.csv`; do not add those counts to 76.

{category_details}

## Evidence and scope limits

See `audit-data/before/http-audit.json`, `audit-data/after/http-audit.json`, `audit-data/before/lighthouse-mobile.json`, `audit-data/after/npm-audit.json`, `audit-data/after/release-checks.json`, `audit-data/after/rendered-semantics.json`, `audit-data/after/token-contrast.json`, and `audit-data/after/protected-integrity.json`. The previous modal interaction evidence is in `verification/modals/`.

The browser-control service became unavailable during this audit and timed out for navigation, app selection, and even inventory after a session reset. The attempted full responsive run produced no saved results and is not counted as passed. External Schema.org/Google validator UI checks and fresh after Lighthouse are therefore pending. Production DNS, TLS, search-console ownership, indexing and field metrics require the real host/account and have not been certified locally.
''')

metadata=[]
for page in after['pages']:
 m=page['meta'];metadata.append({'route':page['route'],'title':page['title'],'description':m.get('description'),'canonical':page['canonical'],'robots':m.get('robots'),'ogTitle':m.get('og:title'),'ogDescription':m.get('og:description'),'ogUrl':m.get('og:url'),'ogImage':m.get('og:image'),'twitterCard':m.get('twitter:card'),'twitterTitle':m.get('twitter:title'),'twitterDescription':m.get('twitter:description'),'twitterImage':m.get('twitter:image'),'h1':' / '.join(h['text'] for h in page['headings'] if h['level']==1)})
csvwrite('SEO-METADATA-INVENTORY.csv',metadata,list(metadata[0]))
keywords={
 '/':('digital marketing agency',['digital marketing strategy','SEO','social media management','paid advertising'],'Commercial investigation','About, Services, Work, Process and the project brief','What services does JIO Marketing provide?'),
 '/about':('JIO Marketing digital marketing partner',['marketing approach','audience research','content and campaign planning'],'Branded / trust research','Services, Process and marketing approach','How does JIO Marketing approach a project?'),
 '/services':('digital marketing services',['SEO services','social media marketing','Meta Ads','content marketing','branding and digital identity','website optimization','conversion rate optimization'],'Service comparison','Service details, Process and contextual brief','How does SEO help a business? / What is social media marketing? / How does paid advertising work? / What is conversion rate optimization?'),
 '/work':('digital marketing strategy examples',['SEO planning examples','social media content framework','paid campaign strategy','website marketing concepts'],'Informational / capability evaluation','Concept dialogs, Services and project brief','Are these client case studies?'),
 '/process':('digital marketing process',['digital marketing strategy','campaign planning','campaign measurement'],'Informational / service evaluation','Services, process details and brief','What happens during discovery, planning, launch and review?'),
 '/contact':('digital marketing project brief',['marketing goals','campaign brief','plan digital marketing services'],'Task completion; local downloadable brief','Services, Concepts and Privacy','Does this form send an enquiry? / What happens to my information?'),
 '/privacy':('JIO Marketing privacy policy',['optional analytics','local marketing brief privacy'],'Navigational / privacy','Project brief and site analytics controls','Is my brief sent to an external server?'),
 '/style':('digital marketing strategy approach',['brand content strategy','coordinated channels','campaign optimization'],'Informational / business approach','Marketing concepts and Services','Why should marketing channels support a shared goal?'),
}
strategy=[]
for route,(primary,secondary,intent,links,faqs) in keywords.items():
 page=next(p for p in after['pages'] if p['route']==route);meta=next(p for p in metadata if p['route']==route)
 types=sorted({node['@type'] for graph in page['schema'] for node in graph.get('@graph',[])})
 strategy.append({'route':route,'primaryKeyword':primary,'secondaryKeywords':secondary,'intent':intent,'seoTitle':page['title'],'metaDescription':meta['description'],'h1':meta['h1'],'h2Structure':[h['text'] for h in page['headings'] if h['level']==2],'internalLinks':links,'faqOpportunities':faqs,'schema':types})
(ROOT/'KEYWORD-MAPPING.json').write_text(json.dumps(strategy,indent=2))
write('SEO-AUDIT.md',f'''# Technical and on-page SEO

The central identity/metadata registry is `src/lib/site.ts`; all 15 route pages use it. The eight indexable pages have unique absolute titles/descriptions, clean owner-confirmed canonicals, page-specific Open Graph/Twitter copy, a real 1200×630 share image, English language and a zoomable viewport. Search-verification tags are emitted only when real environment tokens are supplied. No placeholder token appears in public HTML.

The sitemap now contains exactly Home, About, Services, Work, Process, Contact/Brief, Privacy and Approach. Shop, cart, all account previews, redirects and modal-only fragments are excluded. Account/cart/resource previews have noindex/follow metadata. They remain crawlable so crawlers can read noindex. Robots identifies the official sitemap; the staging build flag disables indexing, and the known review host has an independently tested response noindex header.

`/detail?study=seo` returns 308 to `/work?study=seo`; canonicals always name `/work`. Existing `/detail/*.jpg` images are preserved. A random missing route returns a real 404. The generated social-image URL redirects to its static cacheable PNG. No sitemap index is needed for eight URLs. A web-app manifest was intentionally not added: this is not an installable/offline application. The existing favicon route is now a 192×192, 12 KB square derived from the complete original logo, with no cropping/stretching; original logo files remain unchanged.

All 15 saved pages have one H1 and a logical heading sequence. The homepage's original hero H1 is protected. The Approach card heading skip was corrected without increasing its displayed size. Rendered images have descriptive alt attributes and intrinsic dimensions; existing aspect-ratio frames, responsive sources and lazy behavior are retained. Hero/background and testimonial assets were not replaced.

Inventories: `SEO-METADATA-INVENTORY.csv`, `KEYWORD-MAPPING.json`, `INTERNAL-LINK-AUDIT.csv`, `BROKEN-LINK-REPORT.md`, `IMAGE-OPTIMIZATION.csv`, and `STRUCTURED-DATA-INVENTORY.json`.

## Search-intent strategy

The keyword map uses actual offerings and qualitative search intent, informed by Google's people-first/search-term guidance. It is not a paid keyword-volume, competitor or ranking study. No volumes, difficulty scores or geographic reach were fabricated. No city or India service-area modifier is inferred from a .in domain or the owner's timezone. Google Ads management is a conditional research term, not a new verified service promise: confirm actual platform-specific scope before publishing that claim. Existing paid search/display planning remains described as supplied.

The existing resources route has no actual downloads, so it remains a noindex preview rather than becoming a thin blog. Useful future original articles: preparing an SEO/site-content checklist; choosing social channels from audience needs; planning objectives, creative approvals and measurement for a first paid campaign. Publish only once useful original material and an honest author/reviewer identity are available.

## Verification

Final HTTP findings: {len(after['issues'])}. The audit inspected {len(after['pages'])} routes, {len(after['internalLinks'])} linked paths and {len(after['assets'])} unique assets. HTTP metadata/schema/link checks are not equivalent to search-engine indexing or external rich-result approval. Search Console, Bing ownership, canonical selection on the live domain and external validator checks remain pending.

References: [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [robots.txt guidance](https://developers.google.com/search/docs/crawling-indexing/robots/intro).
''')
write('AEO-AUDIT.md','''# Answer-engine optimization

Implemented `src/lib/answers.ts` and the reusable server-rendered `MarketingAnswers` section. Home now answers what JIO Marketing provides, what digital marketing means, and how a business can improve visibility. Services adds concise explanations of SEO, social media marketing, paid advertising, conversion rate optimization and the purpose of strategy. Each explanation links to a relevant service detail or the process page.

The answers are original explanatory copy based on the existing offerings. They do not promise rankings, conversion improvements, campaign returns or AI citations. Email is mentioned only as a general digital-marketing channel; it is not added to JIO Marketing's offered service list. Platform-specific service claims beyond supplied scope were not invented.

The native details/summary accordions expose their answer text in server HTML, work without a new dependency and retain native keyboard behavior. Existing service FAQs, process descriptions and form validation remain in place. The homepage hero was not modified to insert keywords.

FAQPage markup was not added solely to pursue rich results. Structured data describes the actual organization, website, pages and services. Useful visible answers do not require an invented rich-result eligibility claim.

Verified: answers appear in rendered production HTML; their links resolve to retained parent pages. Pending: fresh browser interaction/accessibility review and observing how independent answer engines crawl, select or cite the deployed content.

Reference: [Google's AI features and website guidance](https://developers.google.com/search/docs/appearance/ai-features). General crawlability and useful visible content matter; no special AI citation outcome is guaranteed.
''')
write('GEO-AUDIT.md','''# Generative-engine optimization

The owner confirmed the business domain as https://jiomarketing.in. This identity is now consistent across canonical URLs, social metadata, sitemap, robots, Organization/WebSite/WebPage graphs and deployment templates. Services connect to the same Organization identifier and use descriptions visibly present on the Services page.

The graph contains Organization, WebSite, WebPage/AboutPage/ContactPage, BreadcrumbList and Service types. No LocalBusiness, address, telephone, ContactPoint, sameAs profiles, reviews, ratings, awards, founding date, fake authors or client results were fabricated. Concept studies remain explicitly illustrative.

A concise `/llms.txt` directory identifies real public pages, offered services and availability limits. It clearly distinguishes the local brief generator and preview screens from live enquiry, commerce and account services. It is an experimental convenience, not a recognized guarantee of AI indexing or citations, and it earns no automatic score bonus.

The existing general crawler policy is preserved on production. No training-specific or AI-search-specific crawler rule was invented on the owner's behalf. Staging is intentionally noindex. Real CDN/firewall treatment of crawlers is not verified by local robots tests; the host may still affect access. A future training-use preference should be an explicit business decision, distinct from search visibility.

Remaining: verified contact/team/service-area/social facts, real host crawlability and ownership, external validators, and actual search/citation observations. Do not infer business geography from a domain suffix.

References: [Google AI features](https://developers.google.com/search/docs/appearance/ai-features), [Organization guidance](https://developers.google.com/search/docs/appearance/structured-data/organization), [Schema.org Service](https://schema.org/Service), [llms.txt proposal](https://llmstxt.org/).
''')

# Quantitative resource inventory from response headers, not a simulated transfer claim.
def home_js(report):
 assets={item['url'].split(report['baseUrl'])[-1]:item for item in report['assets']}
 return sum(int(assets.get(path,{}).get('headers',{}).get('content-length','0')) for path in report['pages'][0]['scriptSources'])
def home_css(report):
 parser=Page();parser.feed((DATA/report['stage']/'html/index.html').read_text())
 assets={item['url'].split(report['baseUrl'])[-1]:item for item in report['assets']}
 paths={link['href'] for link in parser.links if link.get('rel')=='stylesheet'}
 return sum(int(assets.get(path,{}).get('headers',{}).get('content-length','0')) for path in paths)
old_css,new_css=home_css(before),home_css(after)
old_js,new_js=home_js(before),home_js(after)
metrics={key:lighthouse['audits'][key]['numericValue'] for key in ['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index']}
resource={'beforeHomeInitialJavaScriptUncompressedBytes':old_js,'afterHomeInitialJavaScriptUncompressedBytes':new_js,'reductionBytes':old_js-new_js,'reductionPercent':round((old_js-new_js)/old_js*100,2),'basis':'Content-Length of script URLs in server HTML; excludes lazy/interactive chunks and is not compressed network transfer','beforeHomeCssUncompressedBytes':old_css,'afterHomeCssUncompressedBytes':new_css,'beforeLabMetrics':metrics,'afterLabMetrics':None,'fieldMetrics':None}
(DATA/'resource-comparison.json').write_text(json.dumps(resource,indent=2))
write('PERFORMANCE-AUDIT.md',f'''# Performance evidence and limitations

## Baseline actually executed

Chrome Incognito, Lighthouse {lighthouse['lighthouseVersion']}, emulated Moto G Power, slow 4G, a single initial-navigation run against the local production homepage. No extension-interference warning is present in the saved accepted baseline. An earlier extension-affected diagnostic was discarded.

- Performance: 72/100.
- FCP: {metrics['first-contentful-paint']/1000:.2f} s.
- LCP: {metrics['largest-contentful-paint']/1000:.2f} s.
- Total Blocking Time: {metrics['total-blocking-time']:.0f} ms.
- CLS: {metrics['cumulative-layout-shift']}.
- Speed Index: {metrics['speed-index']/1000:.2f} s.
- Automated homepage Accessibility, Best Practices and basic SEO: 100 each. These do not establish whole-site conformance or deep canonical correctness.

This is local lab evidence, not representative production field performance. TBT is not INP. A single lab run has variability and cannot establish real-user Core Web Vitals.

## Implemented resource improvements

Initial linked homepage JavaScript, measured as uncompressed Content-Length totals: **{old_js:,} → {new_js:,} bytes**, a reduction of **{old_js-new_js:,} bytes ({resource['reductionPercent']}%)**. This excludes additional lazy/interactive chunks and does not claim a matching LCP improvement. Linked homepage CSS changed from {old_css:,} to {new_css:,} uncompressed bytes; the small increase contains local font declarations and the native tab style. Core GSAP, ScrollTrigger, SplitText, Flip and Observer remain; unused shared registrations were removed while the dormant scene retains its required plugins locally.

The same Onest fonts are now hosted locally as WOFF2; their combined packaging shrank from 180,840 to 68,632 bytes. Fraunces shrank from 357,632 to 194,264 bytes and is no longer unnecessarily preloaded on every homepage visit. All source glyphs were retained. The active Onest face is preloaded locally, and the render-blocking Google Fonts import was removed without changing other hero CSS.

The 1200×630 share image is now a 53 KB static PNG with one-day caching and stale revalidation, rather than a dynamically rendered endpoint. The intermediate dynamic render took about 4.7 seconds; the recorded final static fetch took {after['files']['socialImage']['elapsedMs']} ms locally. These are resource-response observations, not page-load or field-CWV measurements.

Existing responsive image optimization, format negotiation, below-fold lazy loading, reserved frames, compression and immutable Next static assets remain. Added image dimensions preserve existing frame/motion behavior. Optional analytics remain consent-gated. No new runtime dependency or external API was added. Build workers are limited to two to reduce local build pressure.

## Not verified after implementation

Fresh Lighthouse, LCP, FCP, Speed Index, TBT, browser CLS and interaction INP could not be captured after the browser-control service stopped responding. **No after CWV improvement or good-threshold pass is claimed.** Production field LCP/INP/CLS, hosting response times and CDN behavior require deployment and real-user evidence. The performance score row therefore receives no after points in the conservative scorecard.

Release targets remain LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at the 75th percentile of real-user visits. Run repeated comparable lab measurements after browser recovery, then review field data after sufficient production traffic. Do not equate raw asset reduction or lab TBT with a verified INP result.

Evidence: `audit-data/before/lighthouse-mobile.json`, `audit-data/resource-comparison.json`, `audit-data/after/font-optimization.json`, and final HTTP asset headers. Reference: [Web Vitals](https://web.dev/articles/vitals).
''')
write('SECURITY-AUDIT.md','''# Security and code-quality audit

## Executed and inspected

- npm audit before: eight moderate development-tree findings, zero high/critical. The root advisory is minimatch pattern amplification (GHSA-g3hv-75wg-m249). A scoped override uses the patched 11.0.1-or-newer major in the TypeScript ESLint subtree; the final npm audit reports zero vulnerabilities. Build and ESLint compatibility were verified. The lockfile is updated.
- Node 24.22.2 was used through a temporary runtime; the user's installed Node 20 was not globally changed. `.nvmrc`, package engines, CI and deployment checks now agree on Node 24.
- Existing HSTS, frame, MIME, referrer and permission headers remain; a bounded-origin production CSP now blocks objects, limits base/form destinations and restricts external script/connect/image sources. Production has no unsafe-eval. Inline hydration/style allowance remains a documented tradeoff with static Next output, not a claim of a strict nonce/hash CSP.
- JSON-LD is encoded with less-than escaping. Contact brief inputs retain required/email/minimum/maximum validation and are not sent to a backend. Sensitive brief fields remain masked for optional Clarity. No application credential or private key was found in the reviewed frontend/configuration source; example secrets/database settings that are unused by this app were removed.
- Production requests to `/.env` and `/.git/config` return 404. This does not substitute for real host access controls. The Nginx template denies dot-file paths, and the app template binds to loopback behind its proxy.
- CI uses least-privilege repository read access, complete standalone copies including hidden server files, and excludes `.env*` from uploaded artifacts. Failed smoke checks are no longer ignored. CI SSH trust uses independently verified known-host keys rather than a live unauthenticated scan.
- All 15 routes and assets were served from the actual local standalone package. Workflow YAML and every deployment shell script parsed successfully; remote GitHub/Hostinger execution was not run.

## Applicability and remaining risk

No database, SQL queries, live login, authorization, checkout, upload endpoint or state-changing backend API exists. Those systems are not certified or made secure by adding superficial placeholders. Preview pages remain explicitly labelled and noindex. A real backend would require a separate design and test pass for authentication, CSRF, authorization, uploads, rate limiting and private-data handling.

No real analytics property IDs, deployment credentials, business phone/address or verification tokens were invented. Analytics source remains consent-gated; fresh browser verification after the header changes is pending. Real TLS, DNS, SSH access, reverse proxy, cache and filesystem permissions require review on the actual host. A strict nonce/hash CSP and penetration testing are outside the executed local checks. A Search Console-capable integration (Windsor.ai) was discovered but is not installed or connected; no live account data was accessed.

Evidence: before/after npm audit JSON, release checks, production HTTP headers, lint/unit/build results, and `HOSTINGER_DEPLOYMENT.md`. Advisory: https://github.com/advisories/GHSA-g3hv-75wg-m249 .
''')
write('ACCESSIBILITY-AUDIT.md','''# Accessibility and responsive audit

## Verified source and rendered HTML

All 15 saved production pages have one H1 and no skipped heading levels. The Approach card headings were corrected while retaining their displayed size. Every rendered form field has an explicit matching label. All rendered service/home tabs are native buttons with resolvable control/panel identifiers; the Services index now handles ArrowUp, ArrowDown, Home and End. Selection updates synchronously with activation.

The existing single native dialog supplies inert background behavior and focus containment. Its implementation retains Escape, close button, suitable backdrop dismissal, scroll restoration, original-trigger focus return and a 44 px close target. Contact backdrop dismissal remains disabled to protect brief entries. Existing visible focus styles, reduced-motion preferences and local-form error handling are preserved. Previous browser interaction evidence is in `verification/modals/`; a fresh run after this audit was not completed.

The five tested solid palette pairs meet 4.5:1 normal-text contrast. This is a token calculation, not an audit of all composited/translucent states or the moving hero background. Homepage Lighthouse Accessibility was 100 in the baseline only, not a new whole-site pass.

## Required responsive matrix — fresh run pending

320, 375, 425, 768, 1024, 1366 and 1920 px, each across all 15 routes. Check navigation, service index, work filters/carousel, process controls, all six modal types, form fields/errors/download, footer, touch targets, zoom, content clipping and horizontal overflow. Previous modal checks include 320, 390, 768, 1366 and 1440 px; those are baseline evidence and do not cover this requested fresh 105-combination matrix.

The browser-control service timed out even on app/browser inventory after reset. The attempted matrix did not produce saved results and is not labelled passed. Therefore the after Responsive score is uncredited rather than assumed successful. Fresh keyboard loops, mobile scrolling, 200%/400% zoom, screen-reader behavior, complete composite contrast and physical-device behavior remain pending. No WCAG 2.2 AA certification is claimed.

Evidence: `audit-data/after/rendered-semantics.json`, `audit-data/after/token-contrast.json`, the saved baseline Lighthouse and previous modal verification artifacts.
''')

schema=[]
for page in after['pages']:
 for data in page['schema']:
  for node in data.get('@graph',[]):schema.append({'route':page['route'],'type':node.get('@type'),'id':node.get('@id'),'name':node.get('name'),'url':node.get('url')})
(ROOT/'STRUCTURED-DATA-INVENTORY.json').write_text(json.dumps(schema,indent=2))
csvwrite('INTERNAL-LINK-AUDIT.csv',after['internalLinks'],['route','status','url','elapsedMs'])
images=[]
for page in after['pages']:
 for image in page['images']:images.append({'route':page['route'],**image})
csvwrite('IMAGE-OPTIMIZATION.csv',images,['route','src','alt','width','height','sizes','srcset','loading','fetchpriority'])
write('BROKEN-LINK-REPORT.md',f'''# Link and asset validation

Final production audit: {len(after['internalLinks'])} distinct linked internal paths and {len(after['assets'])} distinct rendered asset URLs checked. All returned successful responses. No broken route/asset findings remain in the automated audit. Incoming `/detail?study=seo` and `/opengraph-image` URLs additionally return the expected permanent redirects.

This is HTTP validation, not proof that every client-side CTA opens or closes the correct UI. Modal fragment maps retain their existing known IDs. Fresh browser CTA, modal, form and carousel verification is pending because the browser service became unavailable. External destinations, DNS ownership and search indexing are not inferred from local responses.
''')
issues=[
 ('SEO-01','high','Wrong/multiple homepage canonicals','fixed','Central metadata on the confirmed domain; rendered checks pass'),
 ('SEO-02','high','Preview indexability and sitemap membership','fixed','Seven noindex preview routes; canonical sitemap has eight URLs'),
 ('SEO-03','medium','Missing social images and duplicated social identity','fixed','Page-specific copy and cacheable static 1200×630 brand card'),
 ('SEO-04','medium','No structured entity relationships','fixed','Organization, website, pages, breadcrumbs and visible service descriptions; external validators pending'),
 ('AEO-01','medium','Missing concise service definitions and shared answers','fixed','Eight original visible Q&A entries, linked to services/process'),
 ('A11Y-01','medium','Approach heading skip and service tab semantics','fixed-source','Rendered hierarchy/control targets pass; fresh keyboard run pending'),
 ('MEDIA-01','medium','Missing intrinsic dimensions in motion frames','fixed','Original reserved layout retained, width/height attributes added'),
 ('MEDIA-02','medium','Oversized rectangular favicon','fixed','192×192 square, 12 KB, complete original logo preserved'),
 ('PERF-01','medium','Blocking remote fonts and unused shared plugins','fixed-source','Same locally hosted fonts and smaller linked JS; no fresh CWV claim'),
 ('PERF-02','medium','Intermediate dynamic share-image generation','fixed','Static 53 KB PNG, one-day caching; final local fetch recorded'),
 ('SEC-01','medium','Development minimatch advisory','fixed','Scoped patched override; npm audit now zero'),
 ('SEC-02','medium','Missing bounded-origin CSP','fixed','Production header verified; strict nonce/hash policy remains a separate hardening option'),
 ('DEPLOY-01','high','Standalone copy omitted hidden server files','fixed','Complete package copied and served locally'),
 ('DEPLOY-02','high','Wrong domain/runtime and ignored smoke failures','fixed-source','Confirmed identity, Node 24 and failure propagation; real CI/host execution pending'),
 ('CONTACT-01','high','No verified live contact channel','owner-required','No email/phone or enquiry backend was supplied; local brief behavior remains explicit'),
 ('VERIFY-01','high','Fresh full responsive/interaction/Lighthouse checks','blocked-browser-service','Control service timed out even after reset; zero fresh browser results claimed'),
 ('VERIFY-02','high','Production field LCP, INP and CLS','external-required','Requires deployed real-user measurements'),
 ('VERIFY-03','medium','External schema validators/search-console ownership','external-required','Validate on live host or via code tool after browser recovery'),
 ('TRUST-01','medium','Verified location, team, service-area and social facts','owner-required','Do not fabricate; optional fields remain omitted'),
 ('CONTENT-01','low','Repeated supporting paragraphs and poetic protected H1','retained','Original important copy and hero retained; future editorial consolidation can be reviewed'),
]
csvwrite('ISSUE-TRACKER.csv',[dict(zip(['id','severity','issue','status','evidenceOrRemaining'],row)) for row in issues],['id','severity','issue','status','evidenceOrRemaining'])
changed=subprocess.check_output(['git','status','--short'],text=True)
write('IMPLEMENTATION-REPORT.md',f'''# Implementation and verification report

## Outcome

Implemented local SEO/AEO/GEO, semantic, resource and configuration improvements for the owner-confirmed JIO Marketing domain. Baseline weighted score {initial['total']}/100; final verified readiness floor {total}/100. Browser/performance rows remain uncredited, so this is not a claim of finished all-device or CWV certification. No commit, push, DNS change or deployment was performed.

The final HTTP audit has zero findings, resolving all 76 baseline occurrences (34 high, 42 medium, no critical). Separately, the manual issue tracker contains 20 root causes/release items: several fixed in source or local production and several requiring browser recovery, owner facts or real hosting. These counts overlap; they are not summed.

## Changes

- Centralized all 15 pages' official identity, clean canonicals, unique metadata and indexability; eight canonical indexable sitemap entries.
- Added safely encoded real entity/service JSON-LD, linked visible service descriptions, question-based answers and accurate llms.txt.
- Preserved hero/brand assets, local brief validation, consent logic, primary routes and modal architecture. Fixed service-tab semantics and heading hierarchy.
- Hosted the same fonts locally, compressed them without dropping glyphs, removed unused shared animation registrations, retained responsive images and intrinsic layout dimensions, and made the social image static/cacheable.
- Patched the advisory subtree, added focused regression/parser tests and reusable HTTP/semantic/release/report scripts, and repaired deployment packaging/runtime/security templates.

## Executed checks

- Production build, including Next's TypeScript check, with Node 24.22.2: passed.
- Separate TypeScript check: passed.
- ESLint: passed with no final warnings.
- Three Node SEO/staging regression tests: passed.
- Four HTML-audit parser tests: passed.
- HTTP audit: 15 routes, {len(after['internalLinks'])} linked paths, {len(after['assets'])} assets; zero findings.
- Saved rendered semantics: 15 routes; explicit labels, tab/panel targets and heading order passed.
- Five shared solid-color contrast checks: passed, with the documented composite-state limit.
- Redirect/staging tests: expected 308 destinations and review-host noindex header passed.
- Sensitive-path probes: configuration/source-control paths returned 404.
- Dependency audit: zero reported vulnerabilities.
- Every deployment shell script and workflow YAML parsed; standalone package served the audited routes.
- Seven protected source/brand integrity checks passed. Only the old font import moved; other hero CSS and full hero markup/background logic remain unchanged.

## Not executed or not established

Fresh after Lighthouse, the full 105 route/viewport matrix, fresh complete modal/form/CTA/carousel interactions, physical-device/assistive-technology tests, external schema validators, live-host TLS/DNS/CDN behavior, remote CI/deployment, search-console ownership/indexing and production field CWV. The browser-control service timed out repeatedly, including inventory after reset; the incomplete attempts were not recorded as passing. No guaranteed rankings or AI citations are claimed.

The unchanged modal/form controllers retain earlier interaction evidence in `verification/modals/`; that is explicitly baseline evidence, not a fresh post-audit run.

## Repeat the checks

Use Node 24 as declared by `.nvmrc`:

```sh
npm ci
npm run lint
npm test
npm run build
npm run typecheck
```

Package and run the standalone server per `HOSTINGER_DEPLOYMENT.md`, then:

```sh
python3 scripts/audit.py --base-url http://127.0.0.1:4101 --stage after --assert-clean
python3 scripts/verify-rendered.py
python3 scripts/check-release.py --base-url http://127.0.0.1:4101
python3 scripts/report-audit.py
```

Generate the share image with `npm run social:image` before rebuilding if branding text changes. Font compression is optional build-time tooling: `scripts/prepare-fonts.py` requires fonttools[woff] in a temporary developer environment, not a website dependency. Original font sources and licenses remain present.

`report-audit.py` awards fresh performance/viewport credit only when the corresponding real evidence files exist. Do not seed these files with hypothetical results. The manual/source-backed score assessments are dated to this review; future content or implementation changes require reassessing those criteria rather than treating this generator as a fresh human audit. The source and current working tree include the earlier modal changes; preserve those when applying this audit.

## Current file inventory

The following working-tree inventory includes preserved pre-existing modal work as well as this audit's changes:

```text
{changed.rstrip()}
```

Deployment and owner actions: supply verified business contact information, review real hosting paths/SSH host keys, build production versus staging deliberately, validate structured data with the external tools, verify search-console ownership, and collect real-user CWV. See the category reports and `ISSUE-TRACKER.csv` for detail.
''')
print(json.dumps({'before':initial['total'],'afterVerifiedFloor':total,'rating':rating(total),'httpFindings':len(after['issues']),'schemaNodesAcrossPages':len(schema),'linkedHomeJsBefore':old_js,'linkedHomeJsAfter':new_js,'reportsWritten':8},indent=2))
