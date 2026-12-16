> Historical design notes. See README.md for the current Tailwind setup.

# Compact redesign — 15 December 2026

## Start and deploy
1. Node 22+, enable pnpm using your usual installation method.
2. Run `pnpm install --frozen-lockfile`. The Tailwind update includes the Framer Motion dependency in the lockfile.
3. Copy `.env.example` to `.env.local`; configure MongoDB, a random enquiry hash secret, and SMTP credentials. Never commit real secrets. `SITE_ENV=production` must be set only for the public deployment before building.
4. Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm exec playwright install chromium`, `pnpm test:e2e`. The pre-existing unconfigured-database E2E test requires a test environment with no DB credentials.
5. Use a Node server or Next.js-capable host, not a static-only export. Deploy with `pnpm start` after build.

## Gmail / Workspace
Use a Google account with 2-step verification and app-password access. Set SMTP_HOST=smtp.gmail.com, SMTP_PORT=465, SMTP_SECURE=true, SMTP_USER to the authenticated mailbox, SMTP_PASS to its app password, SMTP_FROM to the same mailbox or a verified sending alias, and ENQUIRY_NOTIFY_TO to the receiving mailbox. If your business mailbox isn't Google-hosted, use its provider's SMTP settings instead. Configure SPF/DKIM/DMARC with the mail provider. MongoDB is required; enquiries are saved before SMTP notification. SMTP failure does not erase a saved enquiry; notificationStatus records failure. Monitor failed/pending notifications and follow up from the database; no automatic retry worker is included. Submit a real test enquiry and verify mailbox delivery and Reply-To. Do not share your password in chat.

## SEO and domain
Canonical: https://accordexpo.com. Configure the .in and www variants at your host to permanently redirect to the matching .com path and retain query strings. Next.js host redirects are a fallback if those domains reach this deployment. Ensure DNS and TLS for all hostnames. Submit https://accordexpo.com/sitemap.xml in Google Search Console, verify both domain properties, and check canonical/indexing and mobile Lighthouse reports. Existing service/industry/insight pages and JSON-LD retained; Googlebot may now access Next.js resources. No fabricated event listings or rankings. The event JSON remains empty until verified events are supplied.

## Competitor references (public search, 15 Dec 2026)
- https://www.comnetexhibitions.com/ — exhibitor representation, travel and consultancy; prioritize service discovery.
- https://www.thinc.asia/ — international exhibition sales agency; clarify exhibitor and organiser routes.
- https://www.worldexindia.com/ — trade promotion and exhibition services; make sector navigation clear.
- https://interads.in/ — international exhibition portfolio; retain event-focused CTA.
- https://jexointl.org/ — market access and global exhibitions; retain trade-promotion positioning.
These are content/positioning references, not a pixel-level design or backlink audit. No competitor claims or assets copied.

## Scope and verification
Global typography and spacing compacted; home service cards use Lucide SVG icons; industry mosaic compacted; Framer Motion entrance and in-view animation uses reduced-motion preference and cleanup. Existing content, brand imagery, routes, storage and security controls preserved. Live accordexpo.com could not be opened using available web retrieval. Registry DNS inaccessible, so dependencies, build, browser screenshots, performance scores and actual SMTP delivery could not be verified. Historical reports in docs refer to the previous handoff, not this update. Responsive sizing is implemented in code, not browser-certified. Sections with long content remain naturally scrollable rather than clipping content.
