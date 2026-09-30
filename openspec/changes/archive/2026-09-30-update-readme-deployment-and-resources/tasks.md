## 1. Deployment (REQ-CYCL-005)

- [x] 1.1 Rewrite README "Deployment" from `.github/workflows/static.yml` and `public/CNAME`: trigger, steps, domain, and "pushing `main` publishes the public site"
- [x] 1.2 README "Building for Production": remove the Netlify and Vercel list
- [x] 1.3 `openspec/project.md` Tech Stack: Deployment is GitHub Pages via GitHub Actions
- [x] 1.4 grep README for gh-pages, Netlify and Vercel: none remain

## 2. Resources (REQ-CYCL-006)

- [x] 2.1 Rewrite README "Adding Content > Resources" as the page is at 0.14.0: `public/documents/` with stable language-tagged names, the card arrays in the five `resources.astro` pages, the guide's `getGuideDownloads` and build-time sizes, and the unused `resources` collection

## 3. Verification

- [x] 3.1 Check each statement against the files it describes (workflow, CNAME, pages, `src/utils/downloads.ts`, `src/content/config.ts`)
- [x] 3.2 `npm run build` still passes (README is not built; this is a guard only)
