# Change: Drive the news pages from the news collection and give every post its own page

severity: minor
changelog: News pages list posts from the news collection, with English posts shown on every language, and every post has its own page

## Why

The five `src/pages/<lang>/news.astro` pages list two posts from an array hard-coded in each page, under the comment "Placeholder news items - these would typically come from a content collection". The same two posts already exist as Markdown in `src/content/news/` in all five languages, and `src/content/config.ts` defines the `news` collection, but the news pages never read it. There is no page for a single post: the title and "Read more" link back to the list. Adding a post today means editing five `.astro` files and still leaves nothing to read it on. The project's LinkedIn posts, which are dissemination evidence for the funder, are about to be published here (REQ-CYCL-003).

## What Changes

- Each `/<lang>/news/` page lists that language's posts from the `news` collection, plus every English post with no version in that language (marked as English), newest first, with date, title, excerpt and image; the hard-coded arrays are removed
- New static route `src/pages/[lang]/news/[slug].astro` (Astro `getStaticPaths`) renders each post's Markdown with date, author, tags and a link back to the list
- The slug is the file name without its language prefix (`en-project-launch.md` gives `project-launch`), so a post has the same path in every language
- An English post with no version in a language is also served at that language's path, in English, inside that language's site chrome, with a canonical link to the English page
- The language switcher on a post page goes to the same post in the target language when a page exists there, and to that language's news list otherwise
- Post pages take their title, meta description, Open Graph title, description, type and image from the post
- Post images live in `src/assets/news/<slug>/`, are referenced from frontmatter (`image`, with required `imageAlt`) or from the Markdown body, and are optimised by Astro at build time
- The homepage "Latest News" block in all five languages uses the same list (own language plus English fallback), shows the latest 3, and links each card to its post page, with no layout change (scope extension approved by Stavros Pitoglou, 2026-09-30)
- README documents how to add a post: file naming, frontmatter, images, and what happens with fewer than five languages

## Impact

- Affected specs: `website` (News Section)
- Affected code: `src/content/config.ts`, `src/pages/{en,fr,ro,de,el}/news.astro`, new `src/pages/[lang]/news/[slug].astro`, new `src/components/NewsCard.astro`, new `src/utils/news.ts`, `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/LanguageSwitcher.astro`, `src/i18n/translations.ts`, `src/pages/{en,fr,ro,de,el}/index.astro` ("Latest News" block only), `README.md`
- Not changed: the design system, navigation, other homepage sections
- Still a static build: no server, CMS or client-side fetching

## Request Source

- **Request**: REQ-CYCL-001 (sprint 2026-S1), raised by Stavros Pitoglou 2026-09-30; decision of 2026-09-30 that English posts appear on every language's news page
