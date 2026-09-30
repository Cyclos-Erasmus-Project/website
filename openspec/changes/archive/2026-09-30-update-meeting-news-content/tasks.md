## 1. Retire the placeholder (REQ-CYCL-014)

- [x] 1.1 Delete `src/content/news/{en,fr,ro,de,el}-first-meeting.md`; confirm nothing else references `first-meeting` and that it had no images

## 2. Post 1 cover (REQ-CYCL-015)

- [x] 2.1 `en-first-project-meeting.md`: `image`/`imageAlt` become the ASSOC building photo; the body shows the "Work Package 2" photo and then the meeting-table photo, each with alt text describing it

## 3. Verification

- [x] 3.1 `openspec validate update-meeting-news-content --strict` passes
- [x] 3.2 `npm run build` passes; no `first-meeting` page is generated and the news lists hold five posts; the cover of `first-project-meeting` (list card, post top, og:image) is the ASSOC building photo; the body holds the other two in that order
