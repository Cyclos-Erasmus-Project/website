# Change: Move the news pages' fixed text into translations and translate the German Resources cards

severity: patch
changelog: News pages take their empty-state and "Stay Updated" text from translations; the German Resources cards are in German

## Why

- Each `src/pages/<lang>/news.astro` still writes three strings into the page: the empty-state line, the "Stay Updated" heading and its paragraph. Every other string on those pages comes from `src/i18n/translations.ts`, so these are the only ones a translator cannot find there (REQ-CYCL-010).
- The German Resources page shows its cards in English: category headings, titles and descriptions. Only its badges and buttons, which come from translation keys, and its lower info section are German (REQ-CYCL-018).

## What Changes

- New keys `news.checkBackSoon`, `news.stayUpdated` and `news.stayUpdatedText` in all five languages, with each language's current text moved verbatim; the five news pages use them. The visible text does not change
- `src/pages/de/resources.astro`: the card array's category headings, titles and descriptions in German. Written into the page array, as the other four languages already do, because no language uses translation keys for these cards. Badges and buttons were already German through keys
- No change to the other languages' Resources pages

## Impact

- Affected specs: `website` (Multilingual Support)
- Affected files: `src/i18n/translations.ts`, `src/pages/{en,fr,ro,de,el}/news.astro`, `src/pages/de/resources.astro`

## Request Source

- **Requests**: REQ-CYCL-010 and REQ-CYCL-018 (sprint 2026-S1), follow-ups from REQ-CYCL-001 and REQ-CYCL-004, decided 2026-09-30
