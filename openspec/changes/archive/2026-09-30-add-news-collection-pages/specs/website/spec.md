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

#### Scenario: Adding a post needs no code
- **WHEN** an author adds a Markdown file `<lang>-<slug>.md` with valid frontmatter to `src/content/news/`
- **THEN** after a build it appears on that language's list and at its own path without any code change
