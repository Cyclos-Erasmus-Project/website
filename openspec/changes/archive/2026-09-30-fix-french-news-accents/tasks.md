## 1. Accents

- [x] 1.1 `translations.ts` (fr): accents in `news.checkBackSoon`, `news.stayUpdated`, `news.stayUpdatedText`, rest of each sentence unchanged
- [x] 1.2 Review every other French string added or changed since `126c747` for plain-ASCII substitutions

## 2. Verification

- [x] 2.1 `openspec validate fix-french-news-accents --strict` passes
- [x] 2.2 `npm run check` passes (0 errors)
- [x] 2.3 `npm run build` passes; only `dist/fr/news/index.html` differs from the build before, and it shows the accented text
