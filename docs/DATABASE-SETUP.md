# Hostinger database and enquiries

Hostinger database `u382139760_jio_enquiries` and its dedicated user were created on 9 November 2026 for `test2.avinyacarefoundation.org`. Both schema tables were installed and verified in phpMyAdmin. Connection settings and generated admin credentials are saved privately in `.env.local`; server-side connection settings, password hash and session secret were also applied in Hostinger. The admin login password is stored only locally under `ADMIN_LOGIN_PASSWORD`. Application source was pushed as commit 30c423d and deployed to test2. Public pages and API authentication guards passed live checks. Admin login returned 503 during the first end-to-end check because DB_HOST was set to the remote database hostname.

1. In the correct Hostinger website plan, create a dedicated MySQL database and database user. Record the exact Hostinger-prefixed database/user names and connection host. For a VPS, provision MySQL on the VPS instead. Do not open the database to all public IP addresses.
2. Set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` and `APP_ORIGIN` in the application's private environment. A git-ignored `.env.local` has been prepared with blank credential fields. For production use Hostinger's Node application environment settings or a private runtime environment file. Never place it under public assets. Enable `DB_SSL=true` for endpoints supporting verified TLS.
3. Run `node scripts/setup-admin.mjs` locally to choose an admin password and generate its scrypt hash and session secret in `.env.local`. Copy the hash and secret to the production private environment. This invalidates any prior sessions. Keep the password in your password manager. No default password exists.
4. Run `node scripts/migrate-db.mjs` from the project root with the configured environment. This creates only missing tables and preserves existing records. It uses `@next/env` to load `.env.local`; host-injected variables take precedence.
5. Build and deploy the Next standalone Node server. PHP-only/static hosting cannot run these Next API routes. Pass environment variables at runtime, restart the app, and verify a test submission, admin login, stored enquiry, status update, logout and rejection of unauthenticated admin requests.

Admin URL: `/admin`. New enquiries appear newest first, 25 per page, with New / Contacted / Closed status filters. Enquiry contents are never exposed through public GET endpoints. Admin API responses use no-store. Sessions last eight hours, use HttpOnly/SameSite cookies and Secure in production. No deletion feature is provided.

Requests use bounded JSON, parameterized SQL, origin checks, server validation and database-backed rate limits (10 submissions and 5 login attempts per 15-minute window). Set `TRUST_PROXY=true` only if the hosting proxy strips untrusted incoming forwarded headers and sets a trustworthy client IP. Otherwise limits are deliberately shared across visitors. Configure a trusted proxy before public launch. Request limit keys are hashed and expired rows are cleaned during traffic.

Use a dedicated database account; after migration it only needs SELECT/INSERT/UPDATE on enquiries and SELECT/INSERT/UPDATE/DELETE on request_limits. Configure Hostinger database backups and the owner's retention policy before launch.

Verified locally: production build, TypeScript, lint, 3 JavaScript tests, 4 Python tests and 7 HTTP checks (admin page, unauthenticated data access and origin protection). Verified on Hostinger: dedicated database/user, enquiries and request_limits tables, and environment settings. Still required: application deployment, runtime-to-MySQL connectivity (including a specific trusted runtime IP allowlist if required), and an end-to-end persisted submission. Hostinger Node apps must use DB_HOST=127.0.0.1 for same-server MySQL; srv1667.hstgr.io is only the remote-access endpoint. See https://www.hostinger.com/support/connecting-a-hostinger-mysql-database-to-a-node-js-application/. The local environment has been corrected. Updating the hosted DB_HOST and rerunning the persistence test remain pending because the hosting browser went offline. No wildcard remote access was enabled. Applying hosting environment settings automatically starts a redeployment of the currently configured Git revision; it does not upload these local source changes.


## Admin workspace

The admin workspace now uses its own responsive sidebar, top bar and sign-in design. The public header, footer, animations and analytics are not mounted on admin routes.

- `/admin`: dashboard with all-time status counts, 14-day activity, service demand and recent enquiries.
- `/admin?view=enquiries`: searchable enquiries, status filters, pagination and a full brief dialog.
- `/admin?view=reports`: enquiry activity, service distribution, status breakdown and UTC date-based counts.
- `/admin?view=settings`: workspace/session information, website links and sign-out. Access credentials remain managed privately by the owner; no account creation or credential reset endpoint is added.

`GET /api/admin/overview` returns aggregates only after authentication. `GET /api/admin/export` exports up to 10,000 matching enquiries as CSV, with quoted cells and spreadsheet formula protection. Search and status filters are shared with the enquiry list and remain parameterized. CSV exports are private and uncached. No test counts or illustrative revenue metrics are added to the dashboard.
