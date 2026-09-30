## MODIFIED Requirements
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
- **WHEN** the resources page is in Greek
- **THEN** the Greek guide is offered first, followed by the English guide
- **AND** on every other language's page the English guide is offered

#### Scenario: Download file location
- **WHEN** a downloadable file is added to the site
- **THEN** it is stored in `public/documents/` under a stable name that states its language
