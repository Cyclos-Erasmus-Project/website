# Change: Absolute hreflang alternates and an x-default on every page

severity: patch
changelog: Language alternates use absolute URLs and every page names its English version as x-default

## Why

`BaseLayout.astro` writes each page's `<link rel="alternate" hreflang>` with a site-relative href (`/fr/about/`), and no page has an `x-default`. Search engines expect absolute alternate URLs, and `x-default` tells them which version to show a reader whose language the site does not serve. The news post pages from 0.12.0 use the same form (REQ-CYCL-011).

## What Changes

- `BaseLayout.astro` turns every alternate into an absolute URL on the site (`Astro.site`, `https://cyclos-project.eu`)
- Every page adds `<link rel="alternate" hreflang="x-default">` pointing at its English version, which is the `en` alternate of the same set
- The post pages keep 0.12.0's rules: an English post shown in another language's chrome keeps its canonical to the English page and names only the languages it exists in (so only `en`, and `x-default` to the same English page)
- A page with no English version gets no `x-default`, because it has nothing to point at. No such page exists today; the only one possible is a news post with no English file

## Impact

- Affected specs: `website` (Multilingual Support)
- Affected files: `src/layouts/BaseLayout.astro`
- The root `/index.html` is Astro's i18n redirect page (noindex, canonical to `/en/`), not a BaseLayout page, and is unchanged

## Request Source

- **Request**: REQ-CYCL-011 (sprint 2026-S1), follow-up from REQ-CYCL-001, decided 2026-09-30
