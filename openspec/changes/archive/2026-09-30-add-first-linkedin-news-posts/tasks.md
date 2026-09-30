## 1. Images

- [x] 1.1 Resize and re-encode, stripping metadata: three post 1 photos (JPEG, at most 1600 px on the long side) and the ASSOC and AFIS graphics (JPEG, 1402 px wide), into `src/assets/news/<slug>/`

## 2. Posts

- [x] 2.1 `en-first-project-meeting.md` (2026-06-30, photo 1 as list image, photos 2 and 3 in the body)
- [x] 2.2 `en-meet-the-coordinator-flvs.md` (2026-08-01, no image)
- [x] 2.3 `en-partner-spotlight-assoc.md` (2026-08-01T12:00:00Z so it lists above post 2, ASSOC graphic)
- [x] 2.4 `en-partner-spotlight-afis.md` (2026-09-01, AFIS graphic)
- [x] 2.5 Check each body line by line against the source file: text unchanged, emoji kept, check-mark lines as a list, hashtags last

## 3. Work packages out of the placeholder post (added 2026-09-30, REQ-CYCL-009)

- [x] 3.1 `en-first-meeting.md`: remove the "Work Package Overview" section (heading, sentence, WP1 to WP5 list) and the timelines bullet; drop "and establish work package timelines" from the excerpt
- [x] 3.2 `fr-first-meeting.md`: remove the "Aperçu des Lots de Travail" section and the timelines bullet; drop the work-package clause from the excerpt
- [x] 3.3 `ro`, `de`, `el` `first-meeting.md`: remove the timelines bullet
- [x] 3.4 Grep every news file for WP, LT, work package, lot(s) de travail, Arbeitspaket, pachet de lucru, πακέτο εργασ: none remain

## 4. Verification

- [x] 4.1 `openspec validate add-first-linkedin-news-posts --strict` passes
- [x] 4.2 `npm run build` passes; each post is on all five news lists (AFIS, ASSOC, FLVS, meeting, then the two placeholders) and at `/<lang>/news/<slug>/` in all five languages; images have alt text; the placeholder posts are still there
