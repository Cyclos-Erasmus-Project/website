# Change: Offer the Educational Guide in French and Romanian

severity: minor
changelog: The Educational Guide is downloadable in French and Romanian, slides and full document, on the French and Romanian Resources pages

## Why

On 2026-10-02 the partners sent the French and Romanian translations of the guide "Cycling for inclusion" (through Olympia Giannakopoulou, Teams). Today the French and Romanian Resources pages offer only the English guide, as add-educational-guide-downloads planned until translations existed. The guide is a dissemination deliverable and its downloads count toward the website KPI.

Sources: French slides (PPTX, 88 MB, 79 slides), French full document (PDF made by the partner, 24 MB, 79 A4 pages, untagged, no Title or Author), Romanian slides (PPTX, 59 MB, 78 slides), Romanian full document (DOCX, 15 MB).

## What Changes

- Four new PDFs in `public/documents/`, named as the English and Greek ones are: `cyclos-educational-guide-slides-fr.pdf`, `cyclos-educational-guide-document-fr.pdf`, `cyclos-educational-guide-slides-ro.pdf`, `cyclos-educational-guide-document-ro.pdf`
  - Slides exported with PowerPoint, the Romanian document with Word, as for English and Greek
  - The French document is the partner's PDF. It is not regenerated. At 24 MB it is about three times the largest file the site already serves, so its images are recompressed (lossless photos re-encoded as JPEG at the same pixel size); page text and vector content are kept
  - The partner's PDF was printed from Word with the review pane showing: a grey markup band on the right of every page, with three editorial comments on pages 41 and 61. Decided by Stavros Pitoglou on 2026-10-02: crop the pane off. Each page's CropBox ends at 413 pt, just past the CYCLOS header logo, and the strip of pane left inside it is painted white. The pages become 413 × 842 pt instead of A4 and keep their text at the size the partner printed it. The comments are no longer visible but their text stays in the file
  - Any file over 10 MB has its images recompressed, and the report states the final size of each
  - Metadata per the existing spec: Title in the file's language, Author "CYCLOS project", `/Lang` declared, no personal or tool author names
- `getGuideDownloads(lang)`: a page whose language has a translation offers it first and English after it, the pattern the Greek page already follows. So French and Romanian follow Greek; German and English are unchanged
- README describes the new languages

## Impact

- Affected specs: `website` (Resources Page, scenario "Guide language per page")
- Affected code: `src/utils/downloads.ts`, `README.md`, new files in `public/documents/`
- English, Greek and German entries and files unchanged

## Request Source

- **Request**: REQ-CYCL-021, raised 2026-09-30 as a follow-up of REQ-CYCL-004, rewritten and agreed 2026-10-02 on the translations arriving
