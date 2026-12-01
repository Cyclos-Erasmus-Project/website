## MODIFIED Requirements
### Requirement: News Section
The website SHALL provide a news section for project updates and announcements, generated at build time from the `news` content collection, with one page per post in every language where the post is shown.

#### Scenario: User views news listing
- **WHEN** a user navigates to the news page
- **THEN** the system displays a list of news articles ordered by date (newest first)
- **AND** each article shows title, date, and excerpt, and its image with alt text when it has one

#### Scenario: Listing comes from the collection
- **WHEN** the site is built
- **THEN** each `/<lang>/news/` page lists the `news` collection entries in that language
- **AND** no news items are hard-coded in page files

#### Scenario: English posts on every language
- **WHEN** an English post has no file in language L
- **THEN** the `/L/news/` list includes it, marked as English
- **AND** it is readable at `/L/news/<slug>/` in English, with a canonical link to `/en/news/<slug>/`

#### Scenario: User views news article
- **WHEN** a user clicks on a news article's title or "Read more"
- **THEN** the system displays the full article content at `/<lang>/news/<slug>/`
- **AND** the page shows the date, the author and tags when present, and a link back to the news list

#### Scenario: Stable language-free slug
- **WHEN** a post exists as `<lang>-<slug>.md` in several languages
- **THEN** it has the path `/<lang>/news/<slug>/` in each of them, with the same `<slug>`

#### Scenario: Language switch on a post
- **WHEN** a user switches language on a post page
- **THEN** they go to the same post in the target language when it has a page there
- **AND** to the target language's news list when it does not

#### Scenario: Post sharing metadata
- **WHEN** a post page is shared or indexed
- **THEN** its page title, meta description and Open Graph title and description come from the post's title and excerpt
- **AND** its Open Graph image is the post's image when it has one

#### Scenario: Latest news on the homepage
- **WHEN** a user views a language's homepage
- **THEN** the "Latest News" block shows the three newest posts of that language's news list, English fallback included
- **AND** each links to its post page
- **AND** each card shows the post's image with its alt text, and a placeholder icon only for a post with no image

#### Scenario: Every news item has a graphic
- **WHEN** a news item is published
- **THEN** it has an image with alt text in its own language
- **AND** where the partner supplied no graphic, the site creates one in the style of the partner spotlight graphics: the project logo and colours, the post title and the partner's name, never a photo unless the project decides otherwise for a graphic (as for the FLVS coordinator graphic, 2026-12-01), and nothing implying an event the post does not describe; created graphics carry the EU emblem with "Co-funded by the European Union"

#### Scenario: Adding a post needs no code
- **WHEN** an author adds a Markdown file `<lang>-<slug>.md` with valid frontmatter to `src/content/news/`
- **THEN** after a build it appears on that language's list and at its own path without any code change


### Requirement: Project LinkedIn Posts as News
The website SHALL publish the project's LinkedIn posts as news posts, in the language they were written in, with their text unchanged and their images, so the site carries the project's dissemination record.

#### Scenario: LinkedIn post published as news
- **WHEN** a LinkedIn post from the project tracker is published on the site
- **THEN** it is a news post whose title is the post's first line and whose body is the rest of its text, unedited
- **AND** its excerpt is taken from its own text

#### Scenario: Post date
- **WHEN** the tracker has no actual posting date for a post
- **THEN** the post takes its planned date, or the first day of its tracker period when it has none

#### Scenario: Post date decided by the project
- **WHEN** the project decides the date a post is published under, as for posts 5 and 6 (2026-10-01 and 2026-11-01)
- **THEN** the post takes that date, and the news lists order it by that date, newest first

#### Scenario: English post on every language
- **WHEN** a published LinkedIn post exists only in English
- **THEN** it appears on every language's news page, marked as English
