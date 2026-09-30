# Change: Type-check the site in CI before it deploys

severity: patch
changelog: Add astro check as an npm script and run it in CI before the build, so a type error stops a deploy

## Why

Nothing type-checks the `.astro` files: `astro build` does not, and `@astrojs/check` is not installed. A type error surfaces only if it happens to break the build. Running `astro check` today (with `@astrojs/check` 0.9.10) reports 1 error, 0 warnings and 1 hint:

- error ts(1360) in `src/pages/[lang]/news/[slug].astro`: the `getStaticPaths` result does not satisfy `GetStaticPaths`, because `NewsPage` in `src/utils/news.ts` is an `interface`, and an interface lacks the index signature Astro's `Props` type requires. It builds and renders correctly, but it is a real type error in 0.12.0 code
- hint ts(6133) in `src/components/Header.astro`: `languages` is imported and unused (pre-existing)

## What Changes

- `@astrojs/check` as a dev dependency (`typescript` is already one); a `check` script in `package.json` running `astro check`
- `.github/workflows/static.yml` runs `npm run check` after `npm ci` and before `npm run build`, so an error fails the job before anything is deployed
- Fix the error by declaring `NewsPage` as a `type` alias; this changes no emitted code
- Leave the hint (an unused import in pre-existing code, not an error)
- README "Available Scripts" lists `npm run check`; "Deployment" names the check step

## Impact

- Affected specs: `website` (Deployment gains the check step)
- Affected files: `package.json`, `package-lock.json`, `.github/workflows/static.yml`, `src/utils/news.ts`, `README.md`
- No change to the built site

## Request Source

- **Request**: REQ-CYCL-012 (sprint 2026-S1), follow-up from REQ-CYCL-001, decided 2026-09-30
