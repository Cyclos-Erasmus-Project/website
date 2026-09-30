# Change: Tidy the Resources page and the guide PDFs before they go public

severity: patch
changelog: Guide PDFs get a title, a neutral author and the right language; the Resources page stops announcing the guide as coming and hides the Project Summary card until its file exists; the unused resources collection is removed

## Why

Four corrections decided by Stavros Pitoglou on 2026-09-30, to land before 0.12.0 onwards is published:

- The slide PDFs carry the source files' authors in their metadata ("Ana Maria" on EN, "Walnut Exporter" on EL, both in Info `/Author` and XMP `dc:creator`). None of the four PDFs has a Title, and the two Greek PDFs declare their language as `en` (REQ-CYCL-020).
- The lower info section of every Resources page still lists "Educational guide in 5 languages" as expected and "guides" among what will come, under a heading saying resources are coming, while the card above offers the guide for download (REQ-CYCL-019).
- The Project Summary card links `/documents/project-summary.pdf`, which does not exist, and so gives a 404. The top-level `documents/` folder holds an unverified PDF that must not be published (REQ-CYCL-017).
- The `resources` content collection in `src/content/config.ts` is read by no page. The build warns that its folder does not exist, and the README has to explain it away (REQ-CYCL-022).

## What Changes

- Guide PDFs, metadata only, with page content untouched and streams copied, not re-encoded:
  - a Title in each file's language
  - Author "CYCLOS project" in Info and XMP
  - the personal and tool names removed
  - Greek files get catalog `/Lang` `el`
  - `DisplayDocTitle`, so viewers show the title
- Resources info section, all five languages:
  - drop the "Educational guide in 5 languages" item and "guides" from the paragraph's list
  - the heading becomes "More Resources Coming Soon" (or the page language's equivalent)
- Resources cards: a card whose `file` is missing under `public/` is not rendered, with a build warning, and a category left empty is not rendered either. So the Project Summary card, and its "Project Documents" category, stay hidden until `public/documents/project-summary.pdf` is added. Nothing from the top-level `documents/` folder is published
- Remove the `resources` collection from `src/content/config.ts`; README and `openspec/project.md` stop describing it; README says how the Project Summary card comes back
- 022's alternative (moving the pages onto a collection) is not taken. The cards are short per-language arrays and the guide's downloads come from a helper, so a collection would add schema and files without removing real duplication

## Impact

- Affected specs: `website` (Resources Page)
- Affected files: `public/documents/*.pdf` (metadata), `src/pages/{en,fr,ro,de,el}/resources.astro`, `src/utils/downloads.ts`, `src/content/config.ts`, `README.md`, `openspec/project.md`

## Request Source

- **Requests**: REQ-CYCL-017, REQ-CYCL-019, REQ-CYCL-020, REQ-CYCL-022 (sprint 2026-S1), follow-ups from REQ-CYCL-004 and REQ-CYCL-006, decided 2026-09-30
