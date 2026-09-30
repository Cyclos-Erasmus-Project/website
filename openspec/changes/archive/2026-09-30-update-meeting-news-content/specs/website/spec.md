## ADDED Requirements
### Requirement: Work Packages Not Presented Publicly
The public website SHALL NOT present the project's work packages: no page, section, navigation entry or news text about them, and no image showing them as a news post's cover. A work package that is visible only incidentally in a photograph inside a post's body is allowed.

#### Scenario: News post cover
- **WHEN** a news post's cover image (its list, top and Open Graph image) is chosen
- **THEN** it does not show work-package material

#### Scenario: News post text
- **WHEN** a news post is published or updated
- **THEN** its title, excerpt and body do not describe the work packages
