# CYCLOS - Cycling for Inclusion

A static website for the CYCLOS ERASMUS+ KA220-YOU Cooperation Partnership project, promoting social inclusion of disadvantaged young people through cycling.

## About the Project

**CYCLOS** (Cycling for Inclusion) is an EU-funded initiative that:
- Raises environmental awareness and promotes greener mobility
- Helps disadvantaged youth become more autonomous and independent
- Boosts skills, employability, and social inclusion
- Equips professionals with tools to organize inclusive cycling sessions

### Project Details
- **Duration**: 30 months (September 2025 - February 2028)
- **Budget**: €250,000
- **Funded by**: ERASMUS+ Programme (European Union)

### Partner Organizations
| Organization | Country | Role |
|-------------|---------|------|
| FLVS - Fédérons Les Villes pour la Santé | France | Lead Partner |
| ASSOC - Asociatia Profesionala Neguvernamentala de Asistenta Sociala | Romania | Partner |
| AFIS - Austrian Forum for Integration and Sustainability | Austria | Partner |
| Computer Solutions SA | Greece | Partner |

## Brand Identity

### Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Lime Green | `#CEEE08` | Primary accent, highlights, CTAs |
| Blue | `#3E9CFF` | Secondary accent, links, interactive elements |

### Typography
- **Primary Font**: Gotham

### Logo
Project logo files are located in `/logos/`:
- `logo.jpg` - Main CYCLOS logo
- `colors-font.jpg` - Brand color and typography reference

## Tech Stack

- **Framework**: [Astro](https://astro.build/) v5.0 (Static Site Generator)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v3.4
- **Language**: TypeScript
- **i18n**: 5 languages (English, French, Romanian, German, Greek)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18.14.1 or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd cyclos-web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:4321](http://localhost:4321) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at localhost:4321 |
| `npm run build` | Build production site to `./dist/` |
| `npm run check` | Type-check the `.astro` and TypeScript files (`astro check`); CI runs it before every build |
| `npm run preview` | Preview production build locally |
| `npm run astro` | Run Astro CLI commands |

## Project Structure

```
cyclos-web/
├── public/              # Static assets (copied as-is)
│   └── favicon.svg
├── src/
│   ├── assets/          # Optimized images and fonts
│   ├── components/      # Reusable Astro components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   └── LanguageSwitcher.astro
│   ├── content/         # Content collections (news, resources)
│   │   └── config.ts
│   ├── i18n/            # Translation files
│   │   └── translations.ts
│   ├── layouts/         # Page layouts
│   │   └── BaseLayout.astro
│   ├── pages/           # File-based routing
│   │   ├── index.astro  # Redirect to default locale
│   │   ├── en/          # English pages
│   │   ├── fr/          # French pages
│   │   ├── ro/          # Romanian pages
│   │   ├── de/          # German pages
│   │   └── el/          # Greek pages
│   └── styles/          # Global CSS
├── documents/           # Downloadable project documents
├── logos/               # Project and partner logos
├── astro.config.mjs     # Astro configuration
├── tailwind.config.mjs  # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json
```

## Pages

Each language folder contains the following pages:

| Page | Path | Description |
|------|------|-------------|
| Home | `/[lang]/` | Project overview and highlights |
| About | `/[lang]/about/` | Project background, objectives, timeline |
| Partners | `/[lang]/partners/` | Partner organization profiles |
| News | `/[lang]/news/` | Project updates and announcements |
| Resources | `/[lang]/resources/` | Downloadable materials |
| Contact | `/[lang]/contact/` | Partner contact information |

## Internationalization

The site supports 5 languages with URL-based routing:
- English: `/en/`
- French: `/fr/`
- Romanian: `/ro/`
- German: `/de/`
- Greek: `/el/`

Translations are managed in `src/i18n/translations.ts`. To add or modify translations:

1. Open `src/i18n/translations.ts`
2. Add/update the translation key for each language
3. Use translations in components via the translation helper

## Adding Content

### News Articles

News posts are Markdown files in the `news` content collection (`src/content/news/`). Adding a post needs no code change: the news list of each language and a page per post at `/<lang>/news/<slug>/` are generated at build time.

1. Name the file `<lang>-<slug>.md`, e.g. `en-first-project-meeting.md`. The slug is the file name without the language prefix. Use the **same slug in every language** a post is translated into, so the language switcher can move between versions.
2. Add the frontmatter (schema in `src/content/config.ts`):
   ```markdown
   ---
   title: "Article Title"
   date: 2026-06-30            # newest first; add a time (2026-06-30T12:00:00Z) to order posts of the same day
   excerpt: "One or two sentences shown on the list and used as the page's meta and Open Graph description."
   lang: en                    # en | fr | ro | de | el, matching the file prefix
   image: ../../assets/news/first-project-meeting/photo-1.jpg   # list, homepage and post image; every post has one
   imageAlt: "What the image shows"                               # required when image is set
   author: "Name"              # optional
   tags: ["meeting", "partnership"]   # optional
   ---

   Post body in Markdown...
   ```
3. **Images** for a post go in `src/assets/news/<slug>/`. Reference them from `image` in the frontmatter, or in the body with a relative path, e.g. `![Partners at the meeting](../../assets/news/first-project-meeting/photo-2.jpg)`. Astro resizes them and converts them to WebP at build time, so add them at full size. Every image needs alt text. **Every post has an image** (shown on the news list, the homepage «Latest News» card and the post page). Where the partner supplied no graphic, create one in the style of the partner spotlight graphics: the CYCLOS logo and colours, the post title, the partner's name and the EU emblem with "Co-funded by the European Union", never a photo unless the project decides otherwise, and nothing implying an event the post does not describe. A translated post takes its own image and alt text in its language.
4. **Fewer than five languages:** a post appears on the news list of each language it has a file for. An **English** post also appears on every other language's list, marked as English, and is readable at that language's path in English, with a canonical link to the English page. A post in another language with no English version appears only in its own language. On a post page, the language switcher goes to the same post where it has a page, and otherwise to that language's news list.
5. Run `npm run build`. A frontmatter error, a missing image or a missing `imageAlt` fails the build and names the file.

### Resources

The Resources page is not driven by a content collection. Each language's page, `src/pages/<lang>/resources.astro`, holds its cards in a `resources` array (categories, each with `items`).

- **Downloadable files** go in `public/documents/` and are served at `/documents/<file>`. Use a stable name that states the language, e.g. `cyclos-educational-guide-slides-en.pdf`, and keep the name when replacing a file, so links do not break.
- **Adding or changing a card** means editing the `resources` array in all five pages (`en`, `fr`, `ro`, `de`, `el`), each in its own language. An item has a `title`, `description` and `status` (`"coming"` shows a "Coming Soon" badge and a disabled button; `"available"` with a `file` path shows a single Download button).
- **Several downloads on one card**: give the item a `downloads` list instead of a `file`, as the Educational Guide does. Its list comes from `getGuideDownloads(lang)` in `src/utils/downloads.ts`, which offers the page's own language then English where the guide has been translated (Greek, French, Romanian: `guideTranslations` there) and English elsewhere (German). A new translation means adding its two PDFs (`cyclos-educational-guide-slides-<lang>.pdf`, `cyclos-educational-guide-document-<lang>.pdf`) and the language to `guideTranslations`. Keep each PDF under 10 MB, recompressing images where needed, with a Title in its language, Author "CYCLOS project" and its language declared. Each link shows its label, language, `PDF` and a size read from the file at build time, so sizes never need updating by hand. Link labels live in `src/i18n/translations.ts` (`resources.guideSlides`, `resources.guideDocument`).
- **Guide downloads are counted** as GoatCounter click events ([events](https://www.goatcounter.com/help/events)): each link in a `downloads` list carries `data-goatcounter-click` and `data-goatcounter-title`, taken from the `event` and `eventTitle` that `getGuideDownloads` sets. The name is `download-educational-guide-<form>-<language of the file>` (e.g. `download-educational-guide-slides-el`), so a PDF linked from two pages counts under one name, and the title is in English on every page. A click is counted only when made on the site with JavaScript on and GoatCounter not blocked; a PDF opened from a direct link is not. Another document offered the same way (the White Paper) follows the pattern in `src/utils/downloads.ts`: `download-<document>-<form>-<language>`, with the fields set where its `Download` entries are built. The single Download button of a `file` card is not counted.
- **A card whose `file` does not exist under `public/` is not shown**, and a category left with no card is hidden with it. The build logs `[resources] public/... is missing`. So a card can be prepared before its file arrives, and a typo in a path hides the card instead of publishing a broken link.
- **Project Summary** is such a card: it names `/documents/project-summary.pdf`, which has not been supplied, so the card and its "Project Documents" category are hidden. To bring it back, add the approved PDF as `public/documents/project-summary.pdf` and rebuild. No code change is needed. Do not publish anything from the top-level `documents/` folder without checking what it is.

## Development Guidelines

### Code Style
- Use TypeScript for all scripts
- 2-space indentation
- Single quotes for strings
- No semicolons
- File names: kebab-case (`partner-card.astro`)
- Component names: PascalCase (`PartnerCard`)

### Accessibility Requirements
- WCAG 2.1 AA compliance
- Semantic HTML structure
- Alt text for all images
- Keyboard navigation support
- Sufficient color contrast

### EU Compliance
Every page must include:
- ERASMUS+ logo and EU co-funding statement
- Disclaimer: "Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency (EACEA). Neither the European Union nor EACEA can be held responsible for them."

## Building for Production

```bash
npm run build
```

This generates the static site in the `./dist/` directory. The same command runs in CI before each deployment (see [Deployment](#deployment)).

### Preview Production Build

```bash
npm run preview
```

## Deployment

The site is published to **GitHub Pages** by the GitHub Actions workflow [.github/workflows/static.yml](.github/workflows/static.yml). It serves the custom domain in `public/CNAME` (`https://cyclos-project.eu`).

- **Trigger:** every push to `main` (and a manual run from the Actions tab).
- **Steps:** Node 20, `npm ci`, `npm run check` (a type error fails the job before anything is built or deployed), `npm run build`, then `dist/` is uploaded and deployed to Pages. Runs do not overlap, and a running deploy is never cancelled.
- There is no other host, branch or preview environment.

**Pushing `main` publishes the public site.** Cut a release locally (see [Versioning and Releases](#versioning-and-releases)), check it, and only then push the commit and its tag together:

```bash
git push origin main X.Y.Z
```

## Versioning and Releases

The **git tag is the authoritative version**. `package.json`, `package-lock.json` and `CHANGELOG.md` are derived from it by the release script and are never edited by hand:

```bash
uv run scripts/release.py --dry-run   # preview the next version and CHANGELOG
uv run scripts/release.py --yes       # bump package files, regenerate CHANGELOG, commit and tag
```

The next version comes from the `severity` of the OpenSpec changes archived since the last tag. The script needs a clean working tree, so commit the archived change first. Pushing `main` deploys the site through GitHub Actions. See the Changelog and Release Workflow section of [openspec/AGENTS.md](openspec/AGENTS.md).

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch: `feature/[description]`
2. Follow commit conventions:
   - `feat:` new features
   - `fix:` bug fixes
   - `docs:` documentation changes
   - `style:` formatting changes
   - `refactor:` code refactoring
3. Submit a pull request

## License

This project is developed as part of the CYCLOS ERASMUS+ project. All rights reserved by the project consortium.

## Acknowledgments

This project is co-funded by the European Union through the ERASMUS+ Programme.

---

**CYCLOS - Cycling for Inclusion**  
ERASMUS+ KA220-YOU Cooperation Partnership
