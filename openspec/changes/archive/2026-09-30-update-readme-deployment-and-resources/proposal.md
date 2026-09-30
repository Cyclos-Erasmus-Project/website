# Change: Correct the README on deployment and on adding resources

severity: patch
changelog: README describes the real deployment (GitHub Actions on every push to main publishes the site) and how the Resources page actually works

## Why

Two README sections describe a site that does not exist:

- **Deployment** offers a `gh-pages` branch, Netlify or Vercel. The site is actually built and published to GitHub Pages by `.github/workflows/static.yml` on every push to `main`, on the custom domain in `public/CNAME`. The README never says that pushing `main` publishes the public site, and that is the fact a release depends on (REQ-CYCL-005).
- **Adding Content > Resources** says resources "follow the same pattern in `src/content/resources/[lang]/`". That folder does not exist, and the `resources` collection in `src/content/config.ts` is read by no page. The cards are arrays in each `src/pages/<lang>/resources.astro`, and since 0.14.0 the files are in `public/documents/` (REQ-CYCL-006).

This is documentation only and does not change what the site does. The spec gains one requirement, Deployment, which records the existing behaviour, so the "push `main` publishes" rule has a home beyond the README. The change also carries the release, because the release workflow cuts releases from archived changes.

## What Changes

- README "Deployment": the workflow, its trigger, the custom domain, and that pushing `main` publishes the public site, so a release is tagged locally and pushed only once checked
- README "Building for Production": drop the list of hosts the project does not use
- README "Adding Content > Resources": where downloadable files go, how a card is added or changed in the five pages, how the Educational Guide's downloads and sizes work, and that the `resources` collection is not read
- `openspec/project.md` Tech Stack "Deployment" line: GitHub Pages via GitHub Actions instead of a list of possible hosts

## Impact

- Affected specs: `website` (ADDED Deployment, describing existing behaviour)
- Affected files: `README.md`, `openspec/project.md`

## Request Source

- **Requests**: REQ-CYCL-005 and REQ-CYCL-006 (sprint 2026-S1), both follow-ups from REQ-CYCL-002, agreed 2026-09-30
