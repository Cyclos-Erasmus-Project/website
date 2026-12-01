# website Specification

## Purpose
The public website of the Erasmus+ CYCLOS (Cycling for Inclusion) project: a static, multilingual site that communicates the project's mission and progress, presents its partner organisations, publishes its news and shares its results and educational resources.

## Requirements

### Requirement: Homepage
The website SHALL provide a homepage that communicates the CYCLOS project's purpose and enables navigation to all sections.

#### Scenario: User visits homepage
- **WHEN** a user navigates to the website root
- **THEN** the system displays the CYCLOS logo, project tagline, and key objectives
- **AND** the project tagline reads "Cycling for Inclusion" (not "Youth Cycling for Inclusion")
- **AND** the system displays navigation to all main sections
- **AND** the system displays the EU ERASMUS+ co-funding acknowledgment

#### Scenario: User sees partner overview
- **WHEN** a user views the homepage
- **THEN** the system displays logos of all 4 partner organizations
- **AND** each logo links to the partners page
- **AND** no placeholder initials are shown when logos are available

### Requirement: Navigation

The website SHALL provide consistent navigation across all pages with language switching capability.

#### Scenario: User navigates between pages
- **WHEN** a user is on any page
- **THEN** the system displays a navigation menu with links to Home, About, Partners, News, Resources, and Contact
- **AND** the navigation indicates the current active page

#### Scenario: User switches language
- **WHEN** a user selects a different language from the language switcher
- **THEN** the system navigates to the equivalent page in the selected language
- **AND** the URL reflects the new language code (e.g., `/fr/about`)
- **AND** all UI elements display in the selected language

### Requirement: Multilingual Support

The website SHALL support content in 5 languages: English (EN), French (FR), Romanian (RO), German (DE), and Greek (EL).

#### Scenario: Content available in all languages
- **WHEN** a user selects any supported language
- **THEN** the system displays all navigation, UI elements, and core content in that language
- **AND** all body text, descriptions, and labels are fully translated (no English fallbacks in translated pages)

#### Scenario: Default language
- **WHEN** a user visits the website without a language prefix
- **THEN** the system redirects to the English version by default

#### Scenario: German language completeness
- **WHEN** a user views German pages (/de/)
- **THEN** all page headings, body text, and UI labels display in German
- **AND** country names display in German (e.g., "Rumänien" not "Romania", "Griechenland" not "Greece")
- **AND** partner descriptions, objectives, and activity lists display in German
- **AND** no hardcoded English strings remain in German page templates

#### Scenario: Language-specific diacritics
- **WHEN** a user views translated pages that use a language with diacritics (e.g., Romanian /ro/)
- **THEN** all UI labels and body text display the correct language-specific diacritics (e.g., "Lucrăm împreună în toată Europa", "Domenii de expertiză", French "Restez informé", "mises à jour")
- **AND** no plain-ASCII substitutions of accented characters remain in the translated strings

#### Scenario: News page fixed text from translations
- **WHEN** a news list page shows its empty-state line or its "Stay Updated" call to action
- **THEN** the text comes from `src/i18n/translations.ts` for that language, not from text written into the page

#### Scenario: Language alternates for search engines
- **WHEN** a page is rendered
- **THEN** its `hreflang` alternates are absolute URLs on the site's domain, one per language the page exists in
- **AND** it has an `x-default` alternate pointing at its English version, when one exists

### Requirement: About Page
The website SHALL provide an about page explaining the project's background, objectives, and timeline.

#### Scenario: User views about page
- **WHEN** a user navigates to the about page
- **THEN** the system displays the project background and context
- **AND** the system displays the project objectives
- **AND** the system displays the project timeline (September 2025 - February 2028)
- **AND** the system displays the target audience information

### Requirement: Partners Page
The website SHALL provide a partners page showcasing all partner organizations.

#### Scenario: User views partners page
- **WHEN** a user navigates to the partners page
- **THEN** the system displays a profile for each of the 4 partner organizations
- **AND** each profile includes the organization name, country, logo, description, and website link

#### Scenario: Partner profiles displayed
- **WHEN** viewing the partners page
- **THEN** the following organizations are displayed:
  - FLVS - Fédérons Les Villes pour la Santé (France)
  - ASSOC (Romania)
  - AFIS - Austrian Forum for Integration and Sustainability (Austria)
  - Computer Solutions SA (Greece)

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

### Requirement: Resources Page
The website SHALL provide a resources page for downloadable materials.

#### Scenario: User views resources
- **WHEN** a user navigates to the resources page
- **THEN** the system displays available downloadable resources
- **AND** each resource includes a title, description, and download link

#### Scenario: Educational Guide download
- **WHEN** a user views the Educational Guide card on any language's resources page
- **THEN** it offers the guide as PDF downloads of the presentation and of the full document
- **AND** each download is labelled so a reader can tell the slides from the full text, and shows its language, file type and size

#### Scenario: Guide language per page
- **WHEN** the resources page is in a language the guide has been translated into (Greek, French, Romanian)
- **THEN** the guide in that language is offered first, followed by the English guide
- **AND** on every other language's page the English guide is offered

#### Scenario: Download file location
- **WHEN** a downloadable file is added to the site
- **THEN** it is stored in `public/documents/` under a stable name that states its language

#### Scenario: Download size
- **WHEN** a PDF is published in `public/documents/`
- **THEN** it is no larger than 10 MB, its images recompressed where needed to stay under that

#### Scenario: No link to a missing file
- **WHEN** a resource card names a file that does not exist under `public/`
- **THEN** the card is not shown and the build logs a warning naming the file
- **AND** a category with no card left is not shown

#### Scenario: Downloadable document metadata
- **WHEN** a PDF is published in `public/documents/`
- **THEN** it has a Title in its own language, the Author "CYCLOS project", and its language declared
- **AND** it names no individual or export tool as its author

#### Scenario: Upcoming resources
- **WHEN** the resources page lists what is still to come
- **THEN** it does not list a resource that is already downloadable on the page

### Requirement: Contact Page
The website SHALL provide a contact page with partner organization contact information.

#### Scenario: User views contact information
- **WHEN** a user navigates to the contact page
- **THEN** the system displays contact information for the lead partner (FLVS)
- **AND** the system displays a list of all partner organizations with their contact details
- **AND** each partner organization displays their official logo

#### Scenario: Partner logos displayed on contact page
- **WHEN** a user views the contact page
- **THEN** the system displays the official logo for each partner organization
- **AND** no placeholder initials are shown when logos are available

### Requirement: EU Funding Acknowledgment
The website SHALL display the required EU ERASMUS+ co-funding acknowledgment on all pages.

#### Scenario: EU disclaimer displayed
- **WHEN** a user views any page on the website
- **THEN** the footer displays the EU co-funding statement
- **AND** the footer displays the ERASMUS+ logo
- **AND** the footer displays the disclaimer text: "Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency (EACEA). Neither the European Union nor EACEA can be held responsible for them."

### Requirement: Responsive Design
The website SHALL be fully responsive and usable on mobile, tablet, and desktop devices.

#### Scenario: Mobile device access
- **WHEN** a user accesses the website on a mobile device
- **THEN** the layout adapts to the screen size
- **AND** navigation collapses into a mobile menu
- **AND** all content remains readable and accessible

#### Scenario: Tablet device access
- **WHEN** a user accesses the website on a tablet device
- **THEN** the layout adapts appropriately to the screen size
- **AND** all interactive elements are touch-friendly

### Requirement: Accessibility
The website SHALL comply with WCAG 2.1 Level AA accessibility guidelines.

#### Scenario: Screen reader compatibility
- **WHEN** a user navigates the website with a screen reader
- **THEN** all content is announced correctly
- **AND** all images have descriptive alt text
- **AND** the page structure is semantically correct

#### Scenario: Keyboard navigation
- **WHEN** a user navigates using only a keyboard
- **THEN** all interactive elements are reachable via Tab key
- **AND** focus indicators are visible
- **AND** a skip-to-content link is provided

#### Scenario: Color contrast
- **WHEN** viewing any text on the website
- **THEN** the contrast ratio between text and background meets WCAG AA requirements (4.5:1 for normal text, 3:1 for large text)

### Requirement: Performance
The website SHALL load quickly on standard connections.

#### Scenario: Initial page load
- **WHEN** a user first visits the website
- **THEN** the page becomes interactive within 3 seconds on a standard broadband connection
- **AND** the Lighthouse performance score is 90 or above

### Requirement: Privacy-Preserving Analytics

The website SHALL include privacy-preserving visitor analytics that collect anonymous usage data without requiring user consent.

#### Scenario: Analytics script loading
- **WHEN** a visitor loads any page
- **THEN** the analytics script loads asynchronously without blocking rendering
- **AND** no cookies are set on the visitor's browser
- **AND** no personally identifiable information is collected

#### Scenario: Analytics disabled
- **WHEN** the GOATCOUNTER_SITE environment variable is not configured
- **THEN** no analytics script is loaded
- **AND** the page functions normally without errors

#### Scenario: Geographic tracking for EU reporting
- **WHEN** a visitor accesses the website
- **THEN** their approximate country is recorded (derived from IP, IP not stored)
- **AND** this data is available for EU project reporting requirements

### Requirement: Analytics Configuration

The website SHALL support environment-based analytics configuration to enable provider flexibility.

#### Scenario: GoatCounter configuration
- **WHEN** GOATCOUNTER_SITE environment variable is set
- **THEN** the GoatCounter script loads with the configured site code
- **AND** data is sent to goatcounter.com

#### Scenario: Provider swappability
- **WHEN** a different analytics provider is needed in the future
- **THEN** only the script tag and environment variables need to change
- **AND** no other code modifications are required

### Requirement: Custom Analytics Reporting

The website project SHALL support custom analytics reporting via Python helper scripts for EU stakeholder needs beyond the standard dashboard.

#### Scenario: Data export for EU reporting
- **WHEN** detailed analytics reports are needed for EU stakeholders
- **THEN** a Python script can export data via GoatCounter API
- **AND** generate custom visualizations or reports
- **AND** the script is deleted after use per project conventions

### Requirement: Automated Changelog

The website project SHALL maintain an automated CHANGELOG.md that documents project evolution using OpenSpec archives and git tags.

#### Scenario: Changelog reflects archived changes
- **WHEN** an OpenSpec change is archived
- **THEN** the changelog generation script can extract the change summary
- **AND** group it under the appropriate version or date
- **AND** output a formatted CHANGELOG.md entry

#### Scenario: Version grouping via git tags
- **WHEN** git tags exist (e.g., 0.9.0, 1.0.0)
- **THEN** the changelog groups entries by the tag that follows each archived change
- **AND** a tag cut by the release script (its commit is `chore(release): <tag>`) only takes entries whose archive folder is in its tree, so releases cut on the same day each get their own entries
- **AND** tags cut before the release script tagged its own commit keep date-only matching, so their sections are unchanged
- **AND** entries without a subsequent tag are grouped under "Unreleased"

#### Scenario: Changelog for a release being cut
- **WHEN** the changelog generation script is run with `--release X.Y.Z`
- **THEN** the unreleased entries are written under a `[X.Y.Z]` section dated today instead of "Unreleased"

#### Scenario: Changelog generation
- **WHEN** the changelog generation script is run
- **THEN** it reads all archived changes from `openspec/changes/archive/`
- **AND** extracts the "What Changes" section or optional `changelog` field from each proposal.md
- **AND** generates a CHANGELOG.md in Keep a Changelog format

#### Scenario: Retrospective changelog
- **WHEN** generating the changelog for the first time
- **THEN** the script reconstructs history from existing archives and git commits
- **AND** entries are accurately dated and versioned

### Requirement: Semantic Version Release Workflow

The website project SHALL support automated version bumping and git tagging based on change severity. The git tag SHALL be the authoritative version; `package.json`, `package-lock.json` and `CHANGELOG.md` SHALL be derived from it by the release script so that all of them name the same version at every tag.

#### Scenario: Severity field in proposals
- **WHEN** creating a new change proposal
- **THEN** the author MAY specify a `severity` field (major | minor | patch)
- **AND** if not specified, the default severity is `patch`

#### Scenario: Version calculation from severity
- **WHEN** the release script is run
- **THEN** it reads the severity from all unreleased archived changes
- **AND** calculates the next version based on the highest severity:
  - `major` increments X.0.0 (breaking changes)
  - `minor` increments x.Y.0 (new features)
  - `patch` increments x.y.Z (bug fixes, docs)

#### Scenario: Unreleased changes identified by tag contents
- **WHEN** the release script looks for unreleased archived changes
- **THEN** a change is unreleased when its archive folder is not present in the tree of the latest tag
- **AND** a second release cut on the same day as the previous one finds the changes archived since that tag

#### Scenario: Git tag creation
- **WHEN** the release script completes version calculation
- **THEN** it writes the new version into `package.json` and `package-lock.json`
- **AND** regenerates CHANGELOG.md with the new version section
- **AND** commits those files and creates an annotated git tag with the new version number on that commit

#### Scenario: Package, tag and changelog agree
- **WHEN** any release tag cut by the release script is checked out
- **THEN** `package.json` declares the tag's version
- **AND** CHANGELOG.md has a section for that version

#### Scenario: Dry-run mode
- **WHEN** the release script is run with --dry-run flag
- **THEN** it displays the calculated version and changes
- **AND** does not create any git tags or commits, or modify files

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

### Requirement: Deployment
The website SHALL be built and published to GitHub Pages by the GitHub Actions workflow `.github/workflows/static.yml` on every push to `main`, serving the custom domain named in `public/CNAME`. Because a push to `main` publishes the public site, a release SHALL be tagged locally and pushed only after it has been checked.

#### Scenario: Push to main publishes
- **WHEN** a commit is pushed to `main`
- **THEN** the workflow runs `npm ci`, `npm run check` and `npm run build` and deploys `dist/` to GitHub Pages

#### Scenario: Type error stops the deploy
- **WHEN** `npm run check` (`astro check`) reports an error
- **THEN** the workflow fails before the build and nothing is deployed

#### Scenario: Release pushed after checking
- **WHEN** a release is cut with `scripts/release.py`
- **THEN** its commit and tag stay local until the release has been checked
- **AND** they are then pushed together (`git push origin main X.Y.Z`)

### Requirement: Work Packages Not Presented Publicly
The public website SHALL NOT present the project's work packages: no page, section, navigation entry or news text about them, and no image showing them as a news post's cover. A work package that is visible only incidentally in a photograph inside a post's body is allowed.

#### Scenario: News post cover
- **WHEN** a news post's cover image (its list, top and Open Graph image) is chosen
- **THEN** it does not show work-package material

#### Scenario: News post text
- **WHEN** a news post is published or updated
- **THEN** its title, excerpt and body do not describe the work packages

### Requirement: Guide Download Counting

The website SHALL record each click on an Educational Guide download link as an analytics click event, using the analytics script the site already loads and adding no other script or dependency.

#### Scenario: One event name per file
- **WHEN** a visitor clicks an Educational Guide download link on any language's resources page
- **THEN** one click event is sent, named `download-educational-guide-<form>-<language of the file>`, where the form is `slides` or `document`
- **AND** the same file linked from two languages' pages is counted under the same name

#### Scenario: Readable event title
- **WHEN** a click event for a guide download is sent
- **THEN** it carries a title in English that states the document, its form and its language, whatever the language of the page

#### Scenario: Every click counted
- **WHEN** a visitor clicks the same download link again in the same session
- **THEN** another event is sent

#### Scenario: Download unaffected
- **WHEN** JavaScript is disabled or the analytics script is blocked or not loaded
- **THEN** the link downloads the file exactly as it does without the event
- **AND** no error is shown

#### Scenario: Nothing personal added
- **WHEN** a click event is sent
- **THEN** it carries no identifier, query string or other data beyond what the analytics script's own click event sends

#### Scenario: Page views unchanged
- **WHEN** a visitor loads the resources page and clicks a download
- **THEN** the page view is still sent once, and the click adds no page view
