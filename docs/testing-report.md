# Testing report

Final verification date: 12 December 2026 (Asia/Calcutta)

## Automated verification

- ESLint: passed.
- TypeScript (`tsc --noEmit`): passed.
- Vitest: 2 files, 7 tests passed.
- Playwright: 8 tests passed, 2 intentionally skipped (device-specific navigation cases run only in their relevant project).
- Next.js production build: passed; 43 routes generated.

The enquiry test suite covers payload validation, MongoDB persistence, idempotent retries, durable rate limiting, notification failure after a successful database write and truthful handling of database unavailability.

## Browser and responsive review

The public site was inspected in a real Chromium browser at 1440px desktop and 390px mobile viewports. The review covered the real-photo home hero, transparent vector-derived logo, Services, Industries, Exhibitions and Contact pages, mobile drawer, responsive typography, image-card crops, calls to action, footer contact details, horizontal overflow and browser-console output. No horizontal overflow, broken images or console errors were present. Client-side route navigation reinitialises scroll reveals, with an automated computed-opacity regression check.

Motion uses CSS transforms and opacity with `IntersectionObserver`; it does not add a large animation dependency. The implementation respects `prefers-reduced-motion`, leaves content visible without JavaScript and avoids layout-shifting animation properties.

## Launch-dependent checks

The following cannot be truthfully completed until the production operator supplies live infrastructure and verified business details:

- successful persistence against the production MongoDB database;
- SMTP delivery, if notifications are enabled;
- final production-domain canonical, robots and sitemap checks;
- analytics/Search Console ownership, if the owner chooses to enable them;
- production event feeds or dated exhibition listings, if the business chooses to add them later.

These are documented launch inputs, not application build failures.
