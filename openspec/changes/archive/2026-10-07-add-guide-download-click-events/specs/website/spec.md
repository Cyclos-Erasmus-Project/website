## ADDED Requirements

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
