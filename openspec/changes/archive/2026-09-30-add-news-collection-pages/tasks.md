## 1. Content model

- [x] 1.1 `src/content/config.ts`: `image` via Astro's `image()` helper, new `imageAlt`, required when `image` is set
- [x] 1.2 `src/utils/news.ts`: language-free slug from the entry, posts for a language (own plus English fallback, newest first, fallback flagged), the pages each post has per language, UTC date formatting
- [x] 1.3 Add `sharp` as a direct dependency (amended: the first build with a real image failed with `MissingSharp`, because the lock nests sharp under `astro/node_modules`, where the built image service in `dist/chunks` cannot resolve it; Markdown body images always need it)

## 2. Pages and components

- [x] 2.1 `src/components/NewsCard.astro`: image (with alt) or the existing placeholder, date, title and "Read more" linking to the post, "English" badge on fallback posts
- [x] 2.2 Replace the hard-coded arrays in the five `src/pages/<lang>/news.astro` with the helper and `NewsCard`
- [x] 2.3 `src/pages/[lang]/news/[slug].astro` with `getStaticPaths`: hero image when present, date, author, tags, rendered body, back link, English notice on fallback pages
- [x] 2.4 `BaseLayout.astro`: optional `ogType`, `image`, `canonical` and `alternates` props, with meta description and OG tags from the page; `Header`/`LanguageSwitcher` accept `alternates` and fall back to the news list for a post with no page in the target language
- [x] 2.5 `translations.ts`: `news.backToNews`, `news.englishBadge`, `news.englishNotice`, `news.author` in all five languages
- [x] 2.6 Homepages `src/pages/<lang>/index.astro`: "Latest News" takes the latest 3 from the same helper and links each card to its post page, with the same markup (scope extension approved 2026-09-30)

## 3. Documentation

- [x] 3.1 README "Adding Content > News Articles": file naming, frontmatter, images in `src/assets/news/<slug>/`, fewer than five languages

## 4. Verification

- [x] 4.1 `openspec validate add-news-collection-pages --strict` passes
- [x] 4.2 `npm run build` produces `/<lang>/news/` and `/<lang>/news/{project-launch,first-meeting}/` in all five languages, with dates 2025-09-01 and 2025-09-15 as in the files
- [x] 4.3 A throwaway sixth Markdown file for one language appears on that language's list and at its own path with no code change; then it is removed
- [x] 4.4 No hard-coded news arrays remain in `src/pages` (grep)
- [x] 4.5 Post page `<title>`, meta description and `og:*` come from the post; the switcher on a post page points at the right targets
