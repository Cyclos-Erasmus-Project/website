# Change: Publish the first four CYCLOS LinkedIn posts as news

severity: minor
changelog: Publish the first four CYCLOS LinkedIn posts (first project meeting, FLVS, ASSOC and AFIS spotlights) as English news on every language's news page

## Why

Olympia Giannakopoulou (CSSA) sent the project's LinkedIn post tracker on 2026-09-30 and asked that the first four posts be published in the site's news section, with three photos on the first. The LinkedIn posts are what the CYCLOS site publishes as news, and they count as dissemination evidence for the funder. The news section driven by the collection (REQ-CYCL-001, 0.12.0) now makes this a content-only change.

## What Changes

- Four English posts in `src/content/news/`, with text verbatim from the tracker: the first line (emoji kept) is the title, the rest is the body, the check-mark lines are a list, and the hashtags are the last line
- An excerpt of one or two sentences for each post, taken from its own text
- Dates as decided: post 1 takes 2026-06-30 (its planned date); posts 2 and 3 take 2026-08-01 and post 4 takes 2026-09-01 (the first day of their tracker period). Post 3 carries a later time on 2026-08-01, so it lists above post 2
- Images resized and re-encoded for the web, without metadata, in `src/assets/news/<slug>/`, each with alt text: post 1's three meeting photos (the first is its list image, the other two follow in the body), the ASSOC graphic on post 3 and the AFIS graphic on post 4
- The two placeholder posts stay; no page or component code changes
- Remove the work packages from the `first-meeting` placeholder in all five languages, because 0.12.0 gives it a public page and work packages were taken off the public site in 0.11.0. EN and FR lose the "Work Package Overview" / "Aperçu des Lots de Travail" section; all five lose the bullet about work-package timelines; the EN and FR excerpts lose their work-package clause (requested by Stavros Pitoglou 2026-09-30, closing follow-up REQ-CYCL-009)

## Impact

- Affected specs: `website` (News Section content: project LinkedIn posts)
- Affected code: none; content in `src/content/news/` and `src/assets/news/`
- Being English-only, the posts appear on all five news pages and homepages under the 001 fallback rule

## Request Source

- **Request**: REQ-CYCL-003 (sprint 2026-S1), raised by Olympia Giannakopoulou 2026-09-30; dates and English-on-every-page decided by Stavros Pitoglou 2026-09-30
