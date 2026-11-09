# Deploy JIO Marketing

The owner-confirmed canonical origin is `https://jiomarketing.in`. This change does not configure DNS, certificates, hosting accounts, analytics properties, or search-console ownership.

## Build and verify

Use Node 24 or newer, matching `.nvmrc`, and a clean checkout containing the complete current changes.

```sh
npm ci
npm run lint
npm test
SITE_INDEXABLE=true npm run build
npm run typecheck
```

Copy `.env.production.example` to the host's environment configuration and add only verified search-console and analytics identifiers. Configure the server-only MySQL and admin environment variables and run the schema migration before enabling enquiries. See `docs/DATABASE-SETUP.md`. Never publish environment files or dummy credentials.

## Package the standalone server

The leading dot in `.next/standalone/.` is important: `.next/server` is required. The previous `*` copy omitted hidden server files.

```sh
mkdir -p release/.next/static release/public
cp -R .next/standalone/. release/
cp -R .next/static/. release/.next/static/
cp -R public/. release/public/
```

Run `server.js` from the packaged directory using Node 24, with `PORT=3000` and `HOSTNAME=127.0.0.1` behind a proxy, or use `deployment/ecosystem.config.cjs` after verifying its target path. For CI transfers, supply independently verified SSH host keys in the `HOSTINGER_KNOWN_HOSTS` secret; the workflow no longer trusts a live unauthenticated key scan. Never publish source `.env` files or credentials as CI artifacts. CI includes the required hidden `.next` directory and excludes `.env*`.

The deployment files now use `jiomarketing` paths and process names. Review those template paths against the actual host before a first deployment; an existing process may have a different name. No remote deployment has been executed by this audit.

## Proxy and domain

Use `deployment/nginx.conf` as a template after verifying DNS and obtaining a valid certificate for `jiomarketing.in` and any `www` alias. It redirects HTTP and the `www` alias to the confirmed HTTPS origin. Configure firewall access, the exact application directory, logs and backup policy for the host. Do not apply a certificate path until the certificate exists.

## Staging

Build staging separately with `SITE_INDEXABLE=false`. This sets noindex metadata, blocks general crawling in robots.txt, and returns an empty sitemap. The known review host `test2.avinyacarefoundation.org` additionally receives an `X-Robots-Tag: noindex, nofollow` header even if a production build is served there. Canonicals always identify the official domain.

For other preview hostnames, use the staging build flag and a host-level noindex header. Do not serve a production artifact on an unconfigured public preview domain.

## Verify after release

```sh
python3 scripts/audit.py --base-url https://jiomarketing.in --stage deployed --assert-clean
./deployment/post-deploy-check.sh https://jiomarketing.in
```

Verify a 308 from `/detail?study=seo` to `/work?study=seo`, clean page canonicals, the eight-URL sitemap, noindex previews, the social image, TLS and proxy headers, and every modal/form interaction. Check the structured-data graph with Schema.org Validator and Google's Rich Results Test. Then verify ownership in Google Search Console and Bing Webmaster Tools and submit the canonical sitemap.

Use real-user measurements or CrUX/Search Console data to assess field LCP, INP and CLS; a local Lighthouse run does not establish field performance or indexing.
