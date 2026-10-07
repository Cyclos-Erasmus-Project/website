# Change: Count Educational Guide downloads as GoatCounter click events

severity: minor
changelog: Each Educational Guide download on the Resources pages is counted in GoatCounter as a click event, one event name per file

## Why

Nobody can say how many times the Educational Guide has been downloaded. GoatCounter counts page views, and a click on a PDF link is not one: the export of 2026-10-07 holds no events and no PDF paths. The dissemination plan lists document downloads as an indicator reported quarterly, so the number will be asked for. This is the stopgap on the tracker the site already loads; a counter of our own is a separate, undecided question.

## Analysis

- `src/layouts/BaseLayout.astro` loads `https://gc.zgo.at/count.js` on every page with the site code `cyclos-project` written in the tag. No `GOATCOUNTER_SITE` variable is read anywhere in the code, although the spec (Privacy-Preserving Analytics, Analytics Configuration) and the request describe one. That drift is not corrected here; it is reported as a follow-up.
- `count.js` already binds click events on load: every element with `data-goatcounter-click` gets a `click` and an `auxclick` listener that sends one event (`navigator.sendBeacon`, image request as fallback) with the attribute's value as the path and `data-goatcounter-title` as the title. The listener does not touch the navigation, and there is no de-duplication in the script, so each click sends one request.
- The eight guide links are rendered by identical markup in the five `src/pages/<lang>/resources.astro` pages from the list `getGuideDownloads(lang)` returns (`src/utils/downloads.ts`). The file's form and language are known only there, so that is where the event name belongs.

## What Changes

- `Download` (in `src/utils/downloads.ts`) gains `event` and `eventTitle`, set by `getGuideDownloads`:
  - `event`: `download-educational-guide-<form>-<file language>`, e.g. `download-educational-guide-slides-en`. Built from the file, not from the page, so the same PDF linked from two pages counts under one name. Eight files, eight names
  - `eventTitle`: English whatever the page's language, e.g. `Educational Guide, slides, Greek (PDF download)`, so a dashboard row has one title
- The guide link in each of the five Resources pages carries `data-goatcounter-click={d.event}` and `data-goatcounter-title={d.eventTitle}`. Nothing else on the link changes: same `href`, `download`, `type` and `hreflang`
- No script, dependency or setting is added. With JavaScript off or GoatCounter blocked the attributes are inert and the link is the plain download link it is today
- Every click is sent, a repeat in the same session included
- README: the events, the naming pattern and where a later document (the White Paper) follows it

Not changed: the Project Summary card's single `file` link, page view counting, the analytics script tag, where the PDFs live.

## Impact

- Affected specs: `website` (new requirement Guide Download Counting)
- Affected code: `src/utils/downloads.ts`, `src/pages/{en,fr,ro,de,el}/resources.astro`, `README.md`

## Request Source

- **Request**: REQ-CYCL-028, raised and agreed 2026-10-07
