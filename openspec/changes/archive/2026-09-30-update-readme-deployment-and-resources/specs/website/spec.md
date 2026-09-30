## ADDED Requirements
### Requirement: Deployment
The website SHALL be built and published to GitHub Pages by the GitHub Actions workflow `.github/workflows/static.yml` on every push to `main`, serving the custom domain named in `public/CNAME`. Because a push to `main` publishes the public site, a release SHALL be tagged locally and pushed only after it has been checked.

#### Scenario: Push to main publishes
- **WHEN** a commit is pushed to `main`
- **THEN** the workflow runs `npm ci` and `npm run build` and deploys `dist/` to GitHub Pages

#### Scenario: Release pushed after checking
- **WHEN** a release is cut with `scripts/release.py`
- **THEN** its commit and tag stay local until the release has been checked
- **AND** they are then pushed together (`git push origin main X.Y.Z`)
