# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

No changes yet.

## [0.17.0] - 2026-12-01

### Added
- **Publish CYCLOS LinkedIn posts 5 (Partner Spotlight #4, Computer Solutions SA) and 6 (From Vision to Action, Training for Inclusion) as English news on every language's news page; every news item now has a graphic, and the homepage Latest News cards show it**
  - Two English posts in `src/content/news/`, text verbatim from the partner's message (saved as `docs/2026-11-30-giannakopoulou-posts-5-and-6.md` in the requester's workspace). As for posts 1 to 4, the first line (emoji kept) is the title and the rest is the body. Post 6's check-mark lines become a list with their semicolons kept, and post 5's hashtags are the last line
  - `en-partner-spotlight-cssa.md`: "🚴 CYCLOS Partner Spotlight #4: Computer Solutions SA (Greece)", dated 2026-10-01
  - `en-training-for-inclusion.md`: "🚴 From Vision to Action: Training for Inclusion", dated 2026-11-01, so it tops every news list
  - An excerpt for each post, taken from its own text (its first sentence after the heading line)
  - Each post's graphic as its list image: re-encoded as JPEG without metadata, at most 1400 px on the long side, in `src/assets/news/<slug>/`, with alt text describing it

## [0.16.0] - 2026-10-07

### Added
- **Each Educational Guide download on the Resources pages is counted in GoatCounter as a click event, one event name per file**
  - `Download` (in `src/utils/downloads.ts`) gains `event` and `eventTitle`, set by `getGuideDownloads`:
  - `event`: `download-educational-guide-<form>-<file language>`, e.g. `download-educational-guide-slides-en`. Built from the file, not from the page, so the same PDF linked from two pages counts under one name. Eight files, eight names
  - `eventTitle`: English whatever the page's language, e.g. `Educational Guide, slides, Greek (PDF download)`, so a dashboard row has one title
  - The guide link in each of the five Resources pages carries `data-goatcounter-click={d.event}` and `data-goatcounter-title={d.eventTitle}`. Nothing else on the link changes: same `href`, `download`, `type` and `hreflang`
  - No script, dependency or setting is added. With JavaScript off or GoatCounter blocked the attributes are inert and the link is the plain download link it is today

## [0.15.0] - 2026-10-02

### Added
- **The Educational Guide is downloadable in French and Romanian, slides and full document, on the French and Romanian Resources pages**
  - Four new PDFs in `public/documents/`, named as the English and Greek ones are: `cyclos-educational-guide-slides-fr.pdf`, `cyclos-educational-guide-document-fr.pdf`, `cyclos-educational-guide-slides-ro.pdf`, `cyclos-educational-guide-document-ro.pdf`
  - Slides exported with PowerPoint, the Romanian document with Word, as for English and Greek
  - The French document is the partner's PDF. It is not regenerated. At 24 MB it is about three times the largest file the site already serves, so its images are recompressed (lossless photos re-encoded as JPEG at the same pixel size); page text and vector content are kept
  - The partner's PDF was printed from Word with the review pane showing: a grey markup band on the right of every page, with three editorial comments on pages 41 and 61. Decided by Stavros Pitoglou on 2026-10-02: crop the pane off. Each page's CropBox ends at 413 pt, just past the CYCLOS header logo, and the strip of pane left inside it is painted white. The pages become 413 × 842 pt instead of A4 and keep their text at the size the partner printed it. The comments are no longer visible but their text stays in the file
  - Any file over 10 MB has its images recompressed, and the report states the final size of each

## [0.14.7] - 2026-09-30

### Fixed
- **Restore the French accents in the news page's empty-state line and "Restez informé" call to action**
  - French values only:
  - `news.checkBackSoon`: "Revenez bientôt pour les mises à jour du projet !"
  - `news.stayUpdated`: "Restez informé"
  - `news.stayUpdatedText`: "Suivez l'avancement du projet CYCLOS et recevez des mises à jour sur nos activités, événements et ressources."
  - I checked the other French strings added or changed this sprint (news UI labels, guide download labels, Resources description, paragraph and heading), and all of them already carry their accents

## [0.14.6] - 2026-09-30

### Fixed
- **Language alternates use absolute URLs and every page names its English version as x-default**
  - `BaseLayout.astro` turns every alternate into an absolute URL on the site (`Astro.site`, `https://cyclos-project.eu`)
  - Every page adds `<link rel="alternate" hreflang="x-default">` pointing at its English version, which is the `en` alternate of the same set
  - The post pages keep 0.12.0's rules: an English post shown in another language's chrome keeps its canonical to the English page and names only the languages it exists in (so only `en`, and `x-default` to the same English page)
  - A page with no English version gets no `x-default`, because it has nothing to point at. No such page exists today; the only one possible is a news post with no English file

## [0.14.5] - 2026-09-30

### Fixed
- **News pages take their empty-state and "Stay Updated" text from translations; the German Resources cards are in German**
  - New keys `news.checkBackSoon`, `news.stayUpdated` and `news.stayUpdatedText` in all five languages, with each language's current text moved verbatim; the five news pages use them. The visible text does not change
  - `src/pages/de/resources.astro`: the card array's category headings, titles and descriptions in German. Written into the page array, as the other four languages already do, because no language uses translation keys for these cards. Badges and buttons were already German through keys
  - No change to the other languages' Resources pages

## [0.14.4] - 2026-09-30

### Fixed
- **Add astro check as an npm script and run it in CI before the build, so a type error stops a deploy**
  - `@astrojs/check` as a dev dependency (`typescript` is already one); a `check` script in `package.json` running `astro check`
  - `.github/workflows/static.yml` runs `npm run check` after `npm ci` and before `npm run build`, so an error fails the job before anything is deployed
  - Fix the error by declaring `NewsPage` as a `type` alias; this changes no emitted code
  - Leave the hint (an unused import in pre-existing code, not an error)
  - README "Available Scripts" lists `npm run check`; "Deployment" names the check step

## [0.14.3] - 2026-09-30

### Fixed
- **Guide PDFs get a title, a neutral author and the right language; the Resources page stops announcing the guide as coming and hides the Project Summary card until its file exists; the unused resources collection is removed**
  - Guide PDFs, metadata only, with page content untouched and streams copied, not re-encoded:
  - a Title in each file's language
  - Author "CYCLOS project" in Info and XMP
  - the personal and tool names removed
  - Greek files get catalog `/Lang` `el`

## [0.14.2] - 2026-09-30

### Fixed
- **Remove the superseded first-meeting announcement and make the ASSOC group photo the cover of the first project meeting post**
  - Delete `src/content/news/{en,fr,ro,de,el}-first-meeting.md`; the `project-launch` placeholder stays; the post has no images to remove
  - `en-first-project-meeting.md`: the cover becomes the group photo outside the ASSOC building (source `…1783598290548`); the "Work Package 2" photo (`…1783598290328`) and then the meeting-table photo (`…1783598290566`) follow in the body; alt texts updated so each describes its own photo

## [0.14.1] - 2026-09-30

### Fixed
- **README describes the real deployment (GitHub Actions on every push to main publishes the site) and how the Resources page actually works**
  - README "Deployment": the workflow, its trigger, the custom domain, and that pushing `main` publishes the public site, so a release is tagged locally and pushed only once checked
  - README "Building for Production": drop the list of hosts the project does not use
  - README "Adding Content > Resources": where downloadable files go, how a card is added or changed in the five pages, how the Educational Guide's downloads and sizes work, and that the `resources` collection is not read
  - `openspec/project.md` Tech Stack "Deployment" line: GitHub Pages via GitHub Actions instead of a list of possible hosts

## [0.14.0] - 2026-09-30

### Added
- **The Educational Guide "Cycling for inclusion" is downloadable on the Resources page as PDF slides and full document, in English and Greek**
  - Four PDFs in `public/documents/`, exported from the partner's source files with PowerPoint and Word: `cyclos-educational-guide-slides-en.pdf`, `cyclos-educational-guide-document-en.pdf`, `cyclos-educational-guide-slides-el.pdf` and `cyclos-educational-guide-document-el.pdf`
  - On every language's Resources page the Educational Guide card stops saying "Coming Soon" and lists its downloads. Each link is labelled by form (presentation slides or full document) and language, and shows the file type and size
  - The Greek page offers the Greek guide first and the English one after it; the other four languages offer the English guide
  - File sizes are read from the files at build time, so the page cannot show a stale size
  - The card's description loses its "(coming in 2026)" parenthetical in each language

## [0.13.0] - 2026-09-30

### Added
- **Publish the first four CYCLOS LinkedIn posts (first project meeting, FLVS, ASSOC and AFIS spotlights) as English news on every language's news page**
  - Four English posts in `src/content/news/`, with text verbatim from the tracker: the first line (emoji kept) is the title, the rest is the body, the check-mark lines are a list, and the hashtags are the last line
  - An excerpt of one or two sentences for each post, taken from its own text
  - Dates as decided: post 1 takes 2026-06-30 (its planned date); posts 2 and 3 take 2026-08-01 and post 4 takes 2026-09-01 (the first day of their tracker period). Post 3 carries a later time on 2026-08-01, so it lists above post 2
  - Images resized and re-encoded for the web, without metadata, in `src/assets/news/<slug>/`, each with alt text: post 1's three meeting photos (the first is its list image, the other two follow in the body), the ASSOC graphic on post 3 and the AFIS graphic on post 4
  - The two placeholder posts stay; no page or component code changes

## [0.12.0] - 2026-09-30

### Added
- **News pages list posts from the news collection, with English posts shown on every language, and every post has its own page**
  - Each `/<lang>/news/` page lists that language's posts from the `news` collection, plus every English post with no version in that language (marked as English), newest first, with date, title, excerpt and image; the hard-coded arrays are removed
  - New static route `src/pages/[lang]/news/[slug].astro` (Astro `getStaticPaths`) renders each post's Markdown with date, author, tags and a link back to the list
  - The slug is the file name without its language prefix (`en-project-launch.md` gives `project-launch`), so a post has the same path in every language
  - An English post with no version in a language is also served at that language's path, in English, inside that language's site chrome, with a canonical link to the English page
  - The language switcher on a post page goes to the same post in the target language when a page exists there, and to that language's news list otherwise

## [0.11.3] - 2026-09-30

### Fixed
- **Align package.json, git tags and CHANGELOG, tag the missing 0.11.2 release, and make the release script keep all three in step**
  - Add the missing annotated tag `0.11.2` on `ccb2be8` (the commit that shipped the Romanian diacritics fix), dated 2026-05-28 so the CHANGELOG keeps that date; no existing tag is moved or removed
  - `scripts/release.py` writes the new version into `package.json` and `package-lock.json`, regenerates the CHANGELOG with the new version section, commits those files as `chore(release): X.Y.Z`, then creates the annotated tag on that commit, so tag, package and CHANGELOG agree at every tag
  - `scripts/release.py` treats an archived change as unreleased when its folder is not in the latest tag's tree, so several releases on one day work; it gains a `--yes` flag for non-interactive runs
  - `scripts/generate_changelog.py` only files a change under a script-cut tag when that tag's tree contains its archive, orders sections by full tag time, and gains `--release X.Y.Z` to title unreleased changes with the version being cut; history before this change maps exactly as before
  - Document in `openspec/AGENTS.md` and `README.md` that the git tag is the authoritative version, and that `package.json` and `CHANGELOG.md` are derived from it by the release script and are never edited by hand

## [0.11.2] - 2026-05-28

### Fixed
- **Restore Romanian diacritics in the Partners section text (partner review by ASSOC)**
  - Restore Romanian diacritics in the Partners-section strings in `src/i18n/translations.ts`:
  - `partners.workingTogether`: "Lucram impreuna in toata Europa" → "Lucrăm împreună în toată Europa"
  - `partners.workingTogetherDesc`: full sentence corrected to "Parteneriatul nostru divers reunește expertiză în promovarea sănătății, servicii sociale, educație și tehnologie pentru a crea un impact semnificativ pentru tinerii defavorizați."
  - `partners.areasOfExpertise`: "Domenii de expertiza" → "Domenii de expertiză" (same missing-diacritics issue found in the adjacent label)

## [0.11.1] - 2026-05-26

### Fixed
- **Update project tagline from "Youth Cycling for Inclusion" to "Cycling for Inclusion" across the site and project metadata**
  - Update the public-facing tagline/expansion of CYCLOS from "Youth Cycling for Inclusion" to "Cycling for Inclusion" across:
  - The homepage hero title (all 5 languages)
  - About-page intro paragraphs (all 5 languages) and project-launch news items
  - The English parenthetical expansion "(Youth Cycling for Inclusion)" used inside translated pages
  - Header logo `alt` text and `BaseLayout` default meta description

## [0.11.0] - 2026-05-14

### Added
- **Remove the Work Packages page, homepage section, and navigation links from the public website**
  - `src/pages/en/work-packages.astro`
  - `src/pages/fr/work-packages.astro`
  - `src/pages/ro/work-packages.astro`
  - `src/pages/de/work-packages.astro`
  - `src/pages/el/work-packages.astro`

## [0.10.2] - 2026-02-04

### Fixed
- **French website content corrections from FLVS partner review**

## [0.10.1] - 2026-02-02

### Fixed
- **Complete translations for all 5 languages (DE, FR, RO, EL, EN) across all pages**
  - Country names now use translation keys (`t('countries.france')`, etc.) for proper localization

## [0.10.0] - 2025-12-22

### Added
- **Add Privacy-Preserving Analytics**
  - Integrate GoatCounter (free, privacy-first analytics by EU developer)
  - Add analytics script to BaseLayout with environment-based configuration
  - No cookies, no personal data, no consent banner required
  - Document Python script pattern for custom reporting/data export
  - Provider-agnostic design allows future swapping if needed

### Fixed
- **Add Automated Changelog Generation**
  - Add `changelog` field to proposal.md template (optional short summary for changelog)
  - Add `severity` field to proposal.md template (major | minor | patch)
  - Create Python script to generate CHANGELOG.md from archived changes
  - Create release workflow script to bump version and create git tags
  - Group entries by git tag/version when available, otherwise by date
- **Fix Partner Logos Consistency**
  - Ensure all 4 partner logos (FLVS/VIF, ASSOC, AFIS, Computer Solutions SA) are consistently used across all pages
  - Replace placeholder initials with actual partner logos on contact pages
  - Fix the Romanian index page where FLVS logo is set to `null` instead of the actual logo
  - Standardize partner data structure across all language versions

## [0.9.0] - 2025-12-19

### Changed
- **Create CYCLOS Static Website**
  - Initialize Astro project with TypeScript and Tailwind CSS
  - Create responsive, accessible homepage with project overview
  - Build partner organizations showcase page
  - Implement multilingual support (EN, FR, RO, DE, EL)
  - Create about/objectives page explaining project goals
