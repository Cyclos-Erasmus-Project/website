## 1. Gate

- [x] 1.1 `@astrojs/check` dev dependency; `"check": "astro check"` in `package.json`
- [x] 1.2 `.github/workflows/static.yml`: `npm run check` step between `npm ci` and `npm run build`

## 2. Errors

- [x] 2.1 `src/utils/news.ts`: `NewsPage` becomes a `type` alias (fixes ts(1360) in `[slug].astro`)
- [x] 2.2 `npm run check`: 0 errors; count warnings and hints

## 3. Documentation

- [x] 3.1 README "Available Scripts" and "Deployment" mention the check

## 4. Verification

- [x] 4.1 `openspec validate add-astro-type-check --strict` passes
- [x] 4.2 `npm run build` passes and `dist/` is identical to the build before the change (file list and content hashes)
- [x] 4.3 The check fails the command on an error: a throwaway type error makes `npm run check` exit non-zero; then it is removed
