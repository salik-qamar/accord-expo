# Content update guide

## Static pages

Edit typed files in `src/content`. Keep claims evidence-based, avoid dated statistics unless sourced and dated, and run lint, typecheck, tests and build.

## Exhibition records

Prepare a JSON array matching `scripts/import-exhibitions.ts`. Every item requires a stable slug, useful description, ISO datetimes with offset, IANA timezone, venue, industry, organiser, Accord's verified role, official source, verification date, status and publication flag.

```bash
$env:MONGODB_URI='mongodb://127.0.0.1:27017'
$env:MONGODB_DB='accord_expo'
pnpm import:exhibitions -- .\data\verified-exhibitions.json
```

Export/back up the collection before a bulk update. Roll back by re-importing the previous reviewed JSON. Do not import scraped or speculative records.

## Enquiries

There is no dashboard. Authorised staff can export a local CSV with `pnpm export:enquiries`. Store exports in an approved encrypted location and delete local copies after the operational need ends.
