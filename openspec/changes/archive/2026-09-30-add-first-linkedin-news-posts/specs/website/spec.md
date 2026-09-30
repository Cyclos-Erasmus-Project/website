## ADDED Requirements
### Requirement: Project LinkedIn Posts as News
The website SHALL publish the project's LinkedIn posts as news posts, in the language they were written in, with their text unchanged and their images, so the site carries the project's dissemination record.

#### Scenario: LinkedIn post published as news
- **WHEN** a LinkedIn post from the project tracker is published on the site
- **THEN** it is a news post whose title is the post's first line and whose body is the rest of its text, unedited
- **AND** its excerpt is taken from its own text

#### Scenario: Post date
- **WHEN** the tracker has no actual posting date for a post
- **THEN** the post takes its planned date, or the first day of its tracker period when it has none

#### Scenario: English post on every language
- **WHEN** a published LinkedIn post exists only in English
- **THEN** it appears on every language's news page, marked as English
