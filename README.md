# Accord Expo public website

Production-oriented rebuild of the Accord Expo public website using Next.js App Router, strict TypeScript, Tailwind CSS and MongoDB. It contains no admin panel, CMS, authentication, customer accounts, CRM, payments or hotel booking.

## Quick start

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. Configure `MONGODB_URI`, `MONGODB_DB` and `ENQUIRY_HASH_SECRET` to enable saved enquiries. With no database, the form deliberately reports that it could not save the enquiry.

## Verification

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
```

## Content and operations

- Static company, service, industry and insight content is version controlled in `src/content`.
- Verified exhibition data is imported with `pnpm import:exhibitions -- path/to/verified.json`.
- Restricted enquiry export is CLI-only: `pnpm export:enquiries`.
- Do not put the legacy ASP.NET archive under `public` or deploy it.

Read `docs/content-update-guide.md`, `docs/deployment.md` and `docs/launch-checklist.md` before launch.

## Tailwind styling

Use Node 24 and the pnpm version in package.json to reproduce this build. The updated lockfile includes Framer Motion.

Page and component markup contains Tailwind v4 utilities. Shared utility strings live in `src/components/styles.ts`. The Tailwind entry point in `src/app/tailwind.css` contains theme tokens, responsive variants, base typography and accessibility defaults. Keep animation markers in sync with `src/components/scroll-effects.tsx`.

The legacy industry banners have estimated display corrections in `src/components/industry-photo.tsx`. Remove the matching adjustment when replacing a banner with an original, naturally proportioned photograph. The source files are unchanged.
