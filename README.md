# Rose Vuluvabeeti’s research portfolio

A static portfolio for human–AI interaction, AI in education, and interactive systems for learning and everyday life.

**[Visit Rose Vuluvabeeti’s research portfolio](https://rosevuluvabeeti.github.io/)** · [GitHub profile](https://github.com/rosevuluvabeeti) · [LinkedIn](https://www.linkedin.com/in/rose-vuluvabeeti/)

This is the replacement for the previous React portfolio. Rose approved a public GitHub repository on November 29, 2026 so the portfolio can use free GitHub Pages. Only the generated `dist/` website is hosted at the portfolio URL. The source and Git history are separately visible in the public repository. Local originals, private research notes, and review files remain ignored.

## Run locally

Use Node.js 22 or newer. Dependencies are pinned in `package-lock.json`.

```sh
npm ci
npm run build
npm run check
npm run preview
```

Open the local address printed by the preview command. It binds only to `127.0.0.1`. Stop it with Ctrl+C. `npm run dev` builds and starts that same preview.

## Find the thing you want to change

| What you want to edit | Where it lives |
| --- | --- |
| Name, introduction, advisors | `src/partials/hero.html` |
| VISTA project | `src/partials/research-vista.html` |
| Master’s and bachelor’s cards | `src/partials/research-masters.html`, `research-bachelors.html` |
| Education and leadership | `src/partials/story-learning.html` |
| Jobs, labs, dates, people | `src/partials/story-practice.html` |
| Workspace photo placement | `src/partials/story-workspaces.html` |
| Expanded project descriptions | `src/js/content/projects.js` |
| Papers, courses, and talks | `src/js/content/readings.js` |
| Coffee, music, skies, fall text | `src/js/content/interests.js` |
| Album links and interest layout | `src/partials/music-favorites.html`, `interests.html` |
| Email and social links | `src/partials/contact.html`, `footer.html` |
| Colors and font families | `src/styles/00-tokens.css` |
| Italic maple accents on research phrases | `src/styles/25-research-emphasis.css`; mark phrases with `em.hci-term` in content |
| Surface, spacing, and motion refinements | `src/styles/17-production-polish.css` |
| Warm olive palette, Polaroid frames, wavy dividers, footer | `src/styles/18-olive-refinements.css` |
| Bird flight, butterflies, chapter curves and book placement | `src/styles/19-flight-and-chapters.css` |
| Muted maple palette and centered footer | `src/styles/20-maple-preview.css` |
| Short bird trails and landing animation styles | `src/styles/21-bird-refinement.css` |
| Subtle bird landing on entry, hover, and focus | `src/js/features/research-flight.js` |
| Matching section notes and paper/course/talk doodles | `src/styles/22-section-notes.css`, `src/partials/reading-shelf.html` |
| Portrait order, classroom front, and team image layout | `src/partials/hero.html`, `src/partials/research-vista.html`, `src/styles/23-photo-views.css` |
| Cat captions, hobbies, and thank-you butterfly | `src/js/features/cat.js`, `src/js/content/interests.js`, `src/partials/footer.html`, `src/styles/24-personal-details.css` |
| Fonts, layout, all other styles | `src/styles/` in the order listed in `order.json` |
| Interactive behavior | `src/js/features/` |
| Photos, project pictures, music artwork | `public/assets/photos/`, `projects/`, `music/` |
| Small vector drawings | `public/assets/illustrations/` |
| Site URL for search and sharing metadata | `config/site.json` |
| Name, profile images, affiliation, and search description | `config/profile.json` |

## How the files fit together

`src/templates/index.html` assembles named HTML partials. `src/js/main.js` initializes independent interaction modules. Content collections are separate from the code that displays them. CSS files are concatenated in an explicit order to preserve the design’s cascade.

`npm run build` creates the portfolio at `dist/index.html`, plus `styles.css`, `script.js`, `robots.txt`, `sitemap.xml`, and the image assets used by the website. Do not edit `dist/` directly; the next build replaces it. The build does not publish source maps, source directories, originals, review artifacts, or credentials.

## Images

The existing layout, crops, and colors are controlled by CSS. Large photographs have resized WebP copies and responsive sizes. WebP encoding is lossless after resizing. Small original screenshots, diagrams, and album artwork remain unchanged. Enlarged workspace photographs retain higher-resolution versions.

Original images remain in the local `source-assets/originals/` folder and are ignored by Git. Production images are committed so another checkout can build without those originals. To regenerate existing optimized photos, restore the originals to that local folder and run `npm run optimize:images`, then build and check. To add a new ready-to-use image, place it in the appropriate `public/assets/` folder and reference that path in the relevant partial or content file.

The bachelor’s project images are labeled interface reconstructions. The original ID Card Scanner and Code Tutor screenshots remain available through “See the original interface” inside their project dialogs. Editable mockups are in `design/id-scanner-concept.html`, `design/code-tutor-concept.html`, and `design/quizzer-concept.html`, with shared styles in `design/project-concepts.css`. The design source files are not deployed.

## Publish updates

Website: [Rose’s portfolio](https://rosevuluvabeeti.github.io/).

Push website changes to `main` in `rosevuluvabeeti/rosevuluvabeeti.github.io`. The **Publish portfolio** GitHub Actions workflow installs pinned dependencies, builds the website, checks assets and content boundaries, and deploys `dist/` to GitHub Pages. Documentation-only changes do not trigger a new deployment. You can also run the workflow manually from the repository’s Actions tab.

Run `npm run build` and `npm run check` locally and review the preview before pushing. The workflow is in `.github/workflows/deploy-pages.yml`. The canonical URL is built from `origin` and `path` in `config/site.json`. The portfolio uses the root address. GitHub does not redirect former Pages addresses after an account rename, so share the current URL. A root `<base>` keeps assets working, and the build resolves section anchors against the configured page path.

Search and social metadata are generated from `config/profile.json`. Update its `modified` date when the profile content changes. The build connects the public name, portraits, affiliation, GitHub, and LinkedIn using ProfilePage/Person structured data and lists the portraits in the image sitemap. See `docs/SEARCH.md` for indexing notes.

No domain purchase, API keys, runtime services, or paid AI calls are needed. The source repository is public by Rose’s explicit choice. Old portfolio history is retained for rollback. `.openai/hosting.json` identifies the earlier Sites preview and is not used by GitHub Pages. See `docs/DEPLOYMENT.md` for the deployment record.

## Local review material

`review/`, `preview.html`, research notes, audit files, and original image folders are local-only and ignored by Git. They do not belong in a hosting upload. The older `preview.html` preserves the previous draft; use `npm run preview` or the deployed URL for the current production design.


## Current design

The muted maple theme, centered footer, short bird traces, and latest content corrections are ready for local review. This version is live on GitHub Pages. Run `npm run dev` to review it. Palette and footer rules live in `src/styles/20-maple-preview.css`; the subtle bird treatment is in `21-bird-refinement.css` and `src/js/features/research-flight.js`.

GitHub Pages required a public repository on the current account plan. Rose explicitly chose that route. See `docs/DEPLOYMENT.md` for deployment status.
