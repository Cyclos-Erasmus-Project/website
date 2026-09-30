## 1. News page text (REQ-CYCL-010)

- [x] 1.1 `translations.ts`: `news.checkBackSoon`, `news.stayUpdated`, `news.stayUpdatedText` in all five languages, each language's current page text moved exactly
- [x] 1.2 Five `news.astro` use the keys instead of the written text

## 2. German Resources cards (REQ-CYCL-018)

- [x] 2.1 `src/pages/de/resources.astro`: German category headings, titles and descriptions

## 3. Verification

- [x] 3.1 `openspec validate update-page-text-translations --strict` passes
- [x] 3.2 `npm run check` passes (0 errors)
- [x] 3.3 `npm run build` passes; the built news pages in all five languages render identically to the build before the change (same text once entities are decoded and whitespace collapsed; amended from "byte-identical", because text from an expression is HTML-escaped and inline, so an apostrophe becomes `&#39;` and the paragraph's line breaks become spaces); `dist/de/resources/` has no English card text left; every other file in `dist/` is byte-identical
