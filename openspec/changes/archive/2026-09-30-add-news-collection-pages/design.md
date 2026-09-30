## Context

The site is a static Astro 5 build with one folder of pages per language (`src/pages/<lang>/`), `trailingSlash: "always"` and a `BASE_URL` prefix on every link. The `news` collection is a legacy `type: 'content'` collection whose entries are named `<lang>-<slug>.md`. The first posts beyond the two placeholders will be English-only (REQ-CYCL-003).

## Goals / Non-Goals

- Goals: one Markdown file per language per post is the whole authoring step; stable language-free paths; English posts reach every language's readers; per-post sharing metadata
- Non-Goals: pagination, feeds, search, comments, moving other pages onto collections

## Decisions

- **One dynamic route for posts.** `src/pages/[lang]/news/[slug].astro` generates every `/<lang>/news/<slug>/` page. It sits alongside the static `src/pages/<lang>/news.astro` list pages without a route conflict, because they produce different paths.
- **Slug from the file name.** Strip the `<lang>-` prefix from the entry's slug. No `slug` frontmatter field, because two sources of truth would drift.
- **English fallback served under the reader's language.** For language L, the list is L's posts plus English posts with no L file. Each such English post also gets a page at `/L/news/<slug>/`: English body (`lang="en"` on the article, with a short notice), L's header and footer, and `<link rel="canonical">` to `/en/news/<slug>/` so search engines index one copy. The reader stays in their own language's navigation. Alternative considered: link fallback cards straight to `/en/news/<slug>/`. It is simpler, but it drops a French reader into English site chrome, and the switcher then leaves them on the English site.
- **Language switcher rule.** A post page passes a map of language to path for every language where that post has a page (its own translation or the English fallback). The switcher uses that path and falls back to `/<target>/news/`. `hreflang` alternates list only real translations.
- **Images through `astro:assets`.** The schema uses Astro's `image()` helper, so a frontmatter `image` is a path relative to the Markdown file, validated at build time and turned into resized WebP. Images for a post live in `src/assets/news/<slug>/`. `imageAlt` is required whenever `image` is set. Body images use ordinary Markdown image syntax with relative paths, which Astro also optimises.
- **Shared card component.** `NewsCard.astro` is used by all five list pages, so the card markup exists once. The list pages keep their own localised hero and CTA text.
- **Dates formatted in UTC.** Frontmatter dates are UTC midnight. Formatting in the build machine's time zone could show the previous day on a machine west of UTC.

## Risks / Trade-offs

- An English fallback page duplicates content under several paths. The canonical link mitigates this.
- New UI strings (back link, "English" badge, fallback notice) are written for FR/RO/DE/EL here without partner review. They are short, and partners can correct them in `translations.ts`.

## Migration Plan

Existing Markdown files keep their names and frontmatter. Their `image` field is unused today, so changing its type breaks nothing. Rollback is a revert of the change.
