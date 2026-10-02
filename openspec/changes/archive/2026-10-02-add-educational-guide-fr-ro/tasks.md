## 1. Files

- [x] 1.1 Export the French and Romanian slides with PowerPoint (SaveAs PDF) and the Romanian document with Word (ExportAsFixedFormat, optimised for screen, bookmarks and structure tags) into `public/documents/` under the stable names
- [x] 1.2 Copy the partner's French PDF as `cyclos-educational-guide-document-fr.pdf`, not regenerated
- [x] 1.3 Crop the Word markup pane off the French document: CropBox right edge 413 pt, the pane strip inside it painted white (decided 2026-10-02 after the pane was found)
- [x] 1.4 Recompress images in any of the four files over 10 MB, keeping text and vector content; check page counts and opening text against the sources
- [x] 1.5 Metadata on the four files: Title in the file's language, Author "CYCLOS project" in Info and XMP, no personal or tool author names, `/Lang` `fr` or `ro`, `DisplayDocTitle`

## 2. Page

- [x] 2.1 `src/utils/downloads.ts`: pages in a translated language (el, fr, ro) offer that language then English; the others English
- [x] 2.2 README: the guide languages per page

## 3. Verification

- [x] 3.1 `openspec validate add-educational-guide-fr-ro --strict` passes
- [x] 3.2 `npm run check` and `npm run build` pass; fr lists French then English, ro Romanian then English, el unchanged, de and en English only; links resolve in `dist/documents/` and the sizes shown match the files; English and Greek PDFs byte-identical to before
