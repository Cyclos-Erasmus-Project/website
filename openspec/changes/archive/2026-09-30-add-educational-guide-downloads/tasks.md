## 1. Files

- [x] 1.1 Export the four PDFs (PowerPoint SaveAs PDF for the slides; Word ExportAsFixedFormat for the documents, optimised for screen, with heading bookmarks and structure tags) into `public/documents/` under the stable names
- [x] 1.2 Check each PDF: page count, language of its opening text, size; compress only if a file is very large

## 2. Page

- [x] 2.1 `src/utils/downloads.ts`: build-time file size of a file under `public/`, formatted per language; the guide's downloads for a language (el gives Greek then English, the others English)
- [x] 2.2 `translations.ts`: `resources.guideSlides` and `resources.guideDocument` in all five languages
- [x] 2.3 Each `src/pages/<lang>/resources.astro`: the Educational Guide item becomes available, with its downloads and no "(coming in 2026)"; the card renders one download link per file (label, language, PDF, size); other cards keep their current markup

## 3. Verification

- [x] 3.1 `openspec validate add-educational-guide-downloads --strict` passes
- [x] 3.2 `npm run build` passes; on all five Resources pages the guide card has no "Coming Soon", the links resolve to files in `dist/documents/`, and the sizes shown match the files; el lists Greek then English; the Training Modules card and the rest of the page are unchanged
