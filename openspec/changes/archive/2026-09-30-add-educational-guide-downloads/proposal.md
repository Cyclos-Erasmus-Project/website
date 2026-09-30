# Change: Offer the Educational Guide as PDF downloads on the Resources page

severity: minor
changelog: The Educational Guide "Cycling for inclusion" is downloadable on the Resources page as PDF slides and full document, in English and Greek

## Why

Olympia Giannakopoulou (CSSA) asked on 2026-09-30 for the CYCLOS guide "Cycling for inclusion" to be published in English and Greek on the Educational Guide card of the Resources page. The card is an entry in a hard-coded `resources` array in each `src/pages/<lang>/resources.astro`, with `status: "coming"`, and today it shows "Coming Soon". The guide is a WP2 result and a dissemination deliverable.

## What Changes

- Four PDFs in `public/documents/`, exported from the partner's source files with PowerPoint and Word: `cyclos-educational-guide-slides-en.pdf`, `cyclos-educational-guide-document-en.pdf`, `cyclos-educational-guide-slides-el.pdf` and `cyclos-educational-guide-document-el.pdf`
- On every language's Resources page the Educational Guide card stops saying "Coming Soon" and lists its downloads. Each link is labelled by form (presentation slides or full document) and language, and shows the file type and size
- The Greek page offers the Greek guide first and the English one after it; the other four languages offer the English guide
- File sizes are read from the files at build time, so the page cannot show a stale size
- The card's description loses its "(coming in 2026)" parenthetical in each language
- New translation keys `resources.guideSlides` and `resources.guideDocument` in all five languages
- The Training Modules card and the rest of the page are unchanged

## Impact

- Affected specs: `website` (Resources Page)
- Affected code: `src/pages/{en,fr,ro,de,el}/resources.astro`, new `src/utils/downloads.ts`, `src/i18n/translations.ts`, new `public/documents/`
- Size: about 22 MB of PDFs added to the repository and the deployed site

## Request Source

- **Request**: REQ-CYCL-004 (sprint 2026-S1), raised by Olympia Giannakopoulou 2026-09-30; "both sources, as PDF, in English and Greek" decided by Stavros Pitoglou 2026-09-30
