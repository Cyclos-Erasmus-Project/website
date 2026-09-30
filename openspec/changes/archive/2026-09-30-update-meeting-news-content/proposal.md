# Change: Retire the first-meeting placeholder and change the meeting post's cover

severity: patch
changelog: Remove the superseded first-meeting announcement and make the ASSOC group photo the cover of the first project meeting post

## Why

Two content decisions by Stavros Pitoglou, 2026-09-30, taken before 0.12.0 to 0.14.0 are published:

- The `first-meeting` placeholder announces a first meeting "in France later this autumn" (2025). The actual first meeting was in Romania in May 2026, and it has its own post (`first-project-meeting`). Since 0.12.0 each post has a public page, so the placeholder would contradict the real post side by side (REQ-CYCL-014).
- The cover (list and top) image of `first-project-meeting` shows a "Work Package 2" slide on the meeting-room screen. Work packages were taken off the public site in 0.11.0. The photo may stay in the post body but must not be its cover (REQ-CYCL-015).

## What Changes

- Delete `src/content/news/{en,fr,ro,de,el}-first-meeting.md`; the `project-launch` placeholder stays; the post has no images to remove
- `en-first-project-meeting.md`: the cover becomes the group photo outside the ASSOC building (source `…1783598290548`); the "Work Package 2" photo (`…1783598290328`) and then the meeting-table photo (`…1783598290566`) follow in the body; alt texts updated so each describes its own photo

## Impact

- Affected specs: `website` (ADDED "Work Packages Not Presented Publicly", recording the 0.11.0 decision and this one)
- Affected content: `src/content/news/`; no code change
- Paths `/<lang>/news/first-meeting/` stop existing. They were never deployed, because 0.12.0 introduced them and has not been published

## Request Source

- **Requests**: REQ-CYCL-014 and REQ-CYCL-015 (sprint 2026-S1), follow-ups from REQ-CYCL-003, decided 2026-09-30
