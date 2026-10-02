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
