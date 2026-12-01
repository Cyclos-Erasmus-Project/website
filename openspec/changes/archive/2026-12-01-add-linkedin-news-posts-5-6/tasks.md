## 1. Images

- [x] 1.1 Re-encode the two graphics as JPEG without metadata, at most 1400 px on the long side: the CSSA spotlight graphic into `src/assets/news/partner-spotlight-cssa/cssa-spotlight.jpg` and the training graphic into `src/assets/news/training-for-inclusion/training-for-inclusion.jpg`

## 2. Posts

- [x] 2.1 `en-partner-spotlight-cssa.md` (2026-10-01, CSSA graphic, hashtags as the last line)
- [x] 2.2 `en-training-for-inclusion.md` (2026-11-01, training graphic, check-mark lines as a list)
- [x] 2.3 Check each body line by line against the source file: text unchanged, emoji kept, excerpt taken from the post's own text

## 3. Graphics for items without one (requirement 6, added 2026-12-01)

- [x] 3.1 Create the FLVS graphic in `src/assets/news/meet-the-coordinator-flvs/flvs-coordinator.jpg` and the five project-launch graphics in `src/assets/news/project-launch/project-launch-<lang>.jpg`; look at each one: no photo, no event, title and partner names correct
- [x] 3.2 `en-meet-the-coordinator-flvs.md` gains `image` and `imageAlt`; each `<lang>-project-launch.md` gains its own `image` and an `imageAlt` in its language, built from its title; no other line of these files changes
- [x] 3.3 Replace the FLVS graphic with the approved partner spotlight graphic (2026-12-01), re-encoded as JPEG without metadata at most 1400 px, and set its `imageAlt` to the alt text supplied with it
- [x] 3.4 Project-launch graphics: replace the Erasmus+ logo with the EU emblem (cropped from `public/images/flag-erasmus.png`) and "Co-funded by" / "the European Union" in two lines; nothing else changes

## 4. Homepage cards (requirement 7, added 2026-12-01)

- [x] 4.1 In each of `src/pages/{en,fr,ro,de,el}/index.astro`, the Latest News card shows `item.data.image` with `item.data.imageAlt` through `astro:assets` `Image`, and the placeholder icon only when there is no image; still three posts

## 5. Verification

- [x] 5.1 `openspec validate add-linkedin-news-posts-5-6 --strict` passes
- [x] 5.2 `npm run check` and `npm run build` pass
- [x] 5.3 In the build, all five news pages list six LinkedIn posts plus the launch placeholder, post 6 first and post 5 second; `/<lang>/news/partner-spotlight-cssa/` and `/<lang>/news/training-for-inclusion/` exist for all five languages; the existing posts keep their text: their only change is the added `image` and `imageAlt` lines (`git diff` of `src/content/news/` shows insertions only); every homepage card shows its post image, with no placeholder left
- [x] 5.4 README "News Articles": `image` is no longer described as optional; every post has one, and a missing graphic is created in the spotlight style
