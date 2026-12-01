# Change: Publish CYCLOS LinkedIn posts 5 and 6 as news, and give every news item a graphic

severity: minor
changelog: Publish CYCLOS LinkedIn posts 5 (Partner Spotlight #4, Computer Solutions SA) and 6 (From Vision to Action, Training for Inclusion) as English news on every language's news page; every news item now has a graphic, and the homepage Latest News cards show it

## Why

On 2026-11-30 Olympia Giannakopoulou (CSSA) asked for posts 5 and 6 of the project's LinkedIn tracker to go on the site news, dated 1 October and 1 November 2026. REQ-CYCL-003 (0.13.0) published posts 1 to 4 and left these two undone. The site's news is evidence of dissemination for the funder, so the posts keep the partner's text exactly as she sent it.

Added to the same request on 2026-12-01 (requirements 6 and 7, Stavros Pitoglou through SAI): every news item must have a graphic, and the homepage «Latest News» cards must show it. Two items have none (`meet-the-coordinator-flvs`, and `project-launch` in all five languages), and the homepage cards in all five languages show the same placeholder icon for every post, even those with an image.

## What Changes

- Two English posts in `src/content/news/`, text verbatim from the partner's message (saved as `docs/2026-11-30-giannakopoulou-posts-5-and-6.md` in the requester's workspace). As for posts 1 to 4, the first line (emoji kept) is the title and the rest is the body. Post 6's check-mark lines become a list with their semicolons kept, and post 5's hashtags are the last line
  - `en-partner-spotlight-cssa.md`: "🚴 CYCLOS Partner Spotlight #4: Computer Solutions SA (Greece)", dated 2026-10-01
  - `en-training-for-inclusion.md`: "🚴 From Vision to Action: Training for Inclusion", dated 2026-11-01, so it tops every news list
- An excerpt for each post, taken from its own text (its first sentence after the heading line)
- Each post's graphic as its list image: re-encoded as JPEG without metadata, at most 1400 px on the long side, in `src/assets/news/<slug>/`, with alt text describing it
- New graphics where none was supplied, in the style of the partner spotlight graphics: white ground with lime and blue brush arcs, the CYCLOS logo, the post title (without its leading emoji), the partner's name and logo, and the EU emblem with "Co-funded by the European Union", as the partner spotlights carry it (decided by Stavros Pitoglou, 2026-12-01, replacing the Erasmus+ logo first used). Never a photo, and nothing implying an event the post does not describe. Rendered from SVG to JPEG, 1400 × 933, in `src/assets/news/<slug>/`
  - `meet-the-coordinator-flvs`: a partner spotlight graphic made on the project side (SAI) and approved by Stavros Pitoglou on 2026-12-01, replacing the one first created here: a generated scene of cyclists crossing the Grand Place of Lille past the Goddess column (a first version showing a belfry square was replaced the same day, so that the scene is recognisably Lille), with the Vivons en Forme logo, FLVS, its full name, France, Saint-André-lez-Lille, the CYCLOS logo and the EU co-funding mark. A generated scene for this graphic only is his decision of 2026-12-01, overriding "never a photo". Re-encoded as JPEG without metadata, 1400 px wide. The post gains `image` and `imageAlt` (English); its text is unchanged
  - `project-launch`: five graphics, one per language version, each carrying that version's existing title and the four partners' names and logos (FLVS, ASSOC, AFIS, CSSA). Each version gains `image` and a short `imageAlt` in its own language, built from its title. Its text is unchanged (decided by Stavros Pitoglou through SAI, 2026-12-01)
- Homepage «Latest News» cards in `src/pages/{en,fr,ro,de,el}/index.astro` show each post's image with its alt text (`astro:assets` `Image`, as `NewsCard` does), keeping the placeholder icon only for a post with no image. Still three posts
- README "News Articles" says every post has an image and how to make one where none was supplied
- Existing post text, other pages, components, styles and i18n strings are not touched

## Impact

- Affected specs: `website` (MODIFIED "Project LinkedIn Posts as News": a date decided by the project takes precedence over the tracker's; MODIFIED "News Section": every news item has a graphic, and the homepage latest-news cards show it)
- Affected code: the Latest News section of the five homepages. Otherwise content, in `src/content/news/` and `src/assets/news/`
- Being English-only, both posts appear on all five news pages and homepages under the REQ-CYCL-001 fallback rule, marked as English

## Request Source

- **Request**: REQ-CYCL-016, raised 2026-09-30 by the implementer of REQ-CYCL-003; asked for by Olympia Giannakopoulou (CSSA) 2026-11-30; dates decided by Stavros Pitoglou 2026-11-30; agreed 2026-12-01, partner text unedited; requirements 6 and 7 added the same day
