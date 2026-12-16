# Legacy route mapping

Permanent redirects are implemented in `next.config.ts`. Relevant legacy URLs map to a semantically equivalent page: `Index` to `/`, `aboutus` to `/about`, `whatwedo` to `/services`, individual services and sectors to their new slugs, event routes to `/exhibitions`, `Contact` to `/contact`, and `enquiry` to `/enquiry`. Both root and `/Home/` variants are covered.

Legacy account routes, login/registration, hotel content and backup `bk` paths are intentionally not redirected to the homepage. They return a real 404 so there is no soft-404 or accidental implication that removed functionality still exists.
