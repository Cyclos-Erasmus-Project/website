## 1. Events

- [x] 1.1 `src/utils/downloads.ts`: `Download` gains `event` and `eventTitle`; `getGuideDownloads` sets them from the file's form and language, the title in English
- [x] 1.2 The guide link in the five `src/pages/<lang>/resources.astro` pages carries `data-goatcounter-click` and `data-goatcounter-title`
- [x] 1.3 README: the click events, the naming pattern, and how a later document follows it

## 2. Verification

- [x] 2.1 `openspec validate add-guide-download-click-events --strict` passes
- [x] 2.2 `npm run check` and `npm run build` pass; the built Resources pages carry eight distinct event names over the five pages, each matching its link's file, and the links are otherwise unchanged
- [x] 2.3 In a browser on the served build, a click on a guide link on each language's Resources page sends one GoatCounter event under the link's name and title, a second click sends a second, the page view is sent once, and the download still starts; with scripts disabled the link still downloads
