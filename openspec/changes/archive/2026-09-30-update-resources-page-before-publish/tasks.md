## 1. Guide PDF metadata (REQ-CYCL-020)

- [x] 1.1 Record before metadata (Info, XMP, `/Lang`) and page counts of the four PDFs
- [x] 1.2 With pikepdf, set Title, Author "CYCLOS project" (Info and XMP `dc:creator`), `dc:title`, `/Lang` (`el` on Greek files) and `DisplayDocTitle`; save without recompressing streams
- [x] 1.3 Record after metadata; confirm no "Ana Maria" or "Walnut Exporter" anywhere in the files; confirm page count and the content streams and images are byte-identical to before

## 2. Resources page (REQ-CYCL-017, REQ-CYCL-019)

- [x] 2.1 `src/utils/downloads.ts`: `publicFileExists(path)`, warning in the build log when a card's file is missing
- [x] 2.2 Five `resources.astro`: render only cards whose `file` exists (or that have none), and only categories with a card left
- [x] 2.3 Five `resources.astro` info sections: remove the guide item and "guides" from the paragraph; heading "More Resources Coming Soon" in each language

## 3. Unused collection (REQ-CYCL-022)

- [x] 3.1 Remove `resourcesCollection` from `src/content/config.ts`
- [x] 3.2 README "Adding Content > Resources": drop the collection text; say how the Project Summary card returns; `openspec/project.md` lists news as the only collection

## 4. Verification

- [x] 4.1 `openspec validate update-resources-page-before-publish --strict` passes
- [x] 4.2 `npm run build` passes without the resources glob-loader warning and with the missing-file warning for project-summary.pdf; no Resources page links project-summary.pdf or shows "Project Documents"; the guide card and the Training Modules and Learning Platform cards are unchanged; the info section no longer lists the guide
- [x] 4.3 Nothing under the top-level `documents/` folder appears in `dist/`
