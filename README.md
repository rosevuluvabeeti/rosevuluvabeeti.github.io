# Rose Vuluvabeeti’s research portfolio

A static portfolio for human–AI interaction, AI in education, and interactive systems for learning and everyday life.

This is the replacement for the previous React portfolio. The GitHub repository is private. Only the generated `dist/` website is deployed. Browser-delivered HTML, CSS, JavaScript, and images are necessarily visible to website visitors; the repository, source organization, notes, and Git history are not served.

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
| Album links and interest layout | `src/partials/interests.html` |
| Email and social links | `src/partials/contact.html`, `footer.html` |
| Colors and font families | `src/styles/00-tokens.css` |
| Surface, spacing, and motion refinements | `src/styles/17-production-polish.css` |
| Warm olive palette, Polaroid frames, wavy dividers, footer | `src/styles/18-olive-refinements.css` |
| Bird flight, butterflies, chapter curves and book placement | `src/styles/19-flight-and-chapters.css` |
| Fonts, layout, all other styles | `src/styles/` in the order listed in `order.json` |
| Interactive behavior | `src/js/features/` |
| Photos, project pictures, music artwork | `public/assets/photos/`, `projects/`, `music/` |
| Small vector drawings | `public/assets/illustrations/` |
| Site URL for search and sharing metadata | `config/site.json` |

## How the files fit together

`src/templates/index.html` assembles named HTML partials. `src/js/main.js` initializes independent interaction modules. Content collections are separate from the code that displays them. CSS files are concatenated in an explicit order to preserve the design’s cascade.

`npm run build` creates `dist/index.html`, `styles.css`, `script.js`, `robots.txt`, `sitemap.xml`, and only the image assets used by the website. Do not edit `dist/` directly; the next build replaces it. The build does not publish source maps, source directories, originals, review artifacts, or credentials.

## Images

The existing layout, crops, and colors are controlled by CSS. Large photographs have resized WebP copies and responsive sizes. WebP encoding is lossless after resizing. Small original screenshots, diagrams, and album artwork remain unchanged. Enlarged workspace photographs retain higher-resolution versions.

Original images remain in the local `source-assets/originals/` folder and are ignored by Git. Production images are committed so another checkout can build without those originals. To regenerate existing optimized photos, restore the originals to that local folder and run `npm run optimize:images`, then build and check. To add a new ready-to-use image, place it in the appropriate `public/assets/` folder and reference that path in the relevant partial or content file.

The bachelor’s project images are labeled interface reconstructions. The original ID Card Scanner and Code Tutor screenshots remain available through “See the original interface” inside their project dialogs. Editable mockups are in `design/id-scanner-concept.html`, `design/code-tutor-concept.html`, and `design/quizzer-concept.html`, with shared styles in `design/project-concepts.css`. The design source files are not deployed.

## Publish updates

The connected Sites project is identified by `.openai/hosting.json`. Its hosting output is `dist/`. Ask Codex to build, check, sync the exact source revision, and deploy that version. A GitHub push alone does not automatically publish through Sites. No runtime secrets or paid AI APIs are needed by this static site.

Keep this GitHub repository private. A public site and a private repository are separate settings. GitHub Pages remains disabled. Old portfolio history is retained for rollback; the replacement is a normal commit, not a history rewrite.

## Local review material

`review/`, `preview.html`, research notes, audit files, and original image folders are local-only and ignored by Git. They do not belong in a hosting upload. The older `preview.html` preserves the previous draft; use `npm run preview` or the deployed URL for the current production design.
