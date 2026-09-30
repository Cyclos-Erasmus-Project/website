## 1. Layout

- [x] 1.1 Record the alternates before, for home, a static page, the news list, a translated post and an English post in French chrome
- [x] 1.2 `BaseLayout.astro`: absolute alternate URLs from `Astro.site`; `x-default` from the `en` alternate when there is one

## 2. Verification

- [x] 2.1 `openspec validate update-hreflang-alternates --strict` passes
- [x] 2.2 `npm run check` passes (0 errors)
- [x] 2.3 `npm run build` passes; the same five pages show absolute alternates and an `x-default` to their English version; the English post in French chrome keeps its canonical and only `en` plus `x-default`; every BaseLayout page in `dist/` has an `x-default`, and no alternate is relative; only the `<head>` alternates differ from the build before
