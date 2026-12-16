# Legacy archive audit

Audit date: 10 December 2026. Source: private extracted ASP.NET MVC archive under `../accord/accord`. No DLL or legacy runtime was executed.

## Technology and structure

- Precompiled ASP.NET MVC application with Razor views, jQuery 1.8.2 and Bootstrap assets.
- Active content is under `Views/Home`; duplicated `bk` views are backups and excluded.
- Account views exist in the archive but are explicitly excluded from the new product.
- The extracted archive does not contain active controller source, so server-side form behaviour could not be verified from source.

## Active navigation and content

The shared layout linked Home, About us, What We Do, Sectors and Contact. Commented navigation referenced team, vision, mission and events. Active pages described Accord Expo as a business facilitator and trade-promotion organisation connecting companies with organisers and international markets.

Service themes found in active views: events and exhibitions, trade promotion, business research, marketing and promotion, travel and visa assistance, logistics, booth construction, printing, front desk, stage design, signage, transport and on-site support. Every service has been rewritten with explicit scope limits; visa approval, event affiliation and commercial results are not guaranteed.

Sector views covered textiles, food and beverage, healthcare/pharma, automotive, dental, paper, building/construction, printing/packaging and beauty/wellness. Their historical statistics and forecasts were not migrated because they were dated, often unsourced and sometimes internally inconsistent.

## Event and form findings

`eventsshows.cshtml` displayed “Coming Soon” while old ANUGA examples were commented out. No event record is treated as current. The legacy enquiry form collected broad personal fields; the new form is smaller, labelled, validated and stored only when MongoDB succeeds.

## Branding and assets

The original `LOGONEW.JPG` wordmark uses deep navy and orange and includes “Buzzing with expertise.” It is preserved. The broader design uses the archive's navy/orange identity and the separate legacy tagline “We link the world with you.” Selected exhibition-floor and sector images were copied into the new app; old team images, numeric claims and “10 years” artwork were excluded.

Assets selected: `SL2F.JPG`, `SL3F.JPG`, `events-and-exhibitions.jpg`, `BOOTH.JPG`, sector banners and service imagery. Rights remain an owner launch check. Generic business-man composites and hotel imagery were not used.

## Historical details not republished as current

- 34, Top Floor, Masihgarh, Sukhdev Vihar, New Delhi 110025
- +91-8860844476
- marketing@accordexpo.com
- Facebook, LinkedIn and Instagram links from the old layout
- Claims about team size, years, sectors served, offices, affiliations and event relationships

These must be verified by the owner and configured through environment variables where appropriate.
