# GitHub Pages deployment

Current site: **https://rosevuluvabeeti.github.io/**. Rose explicitly approved the full-name username on November 30, 2026. Earlier entries below preserve the deployment history.

Rose explicitly approved making `rose-4050/rose-4050.github.io` public and using free GitHub Pages on November 29, 2026. This supersedes the earlier private-repository requirement and deployment hold. No domain or paid plan is needed.

## Configuration

- Repository: `rosevuluvabeeti/rosevuluvabeeti.github.io`.
- Branch: `main`.
- Public URL: `https://rosevuluvabeeti.github.io/`.
- Pages publishing source: GitHub Actions.
- Workflow: `.github/workflows/deploy-pages.yml`, named **Publish portfolio**.
- Node: `.nvmrc`, currently 22.
- Build: `npm ci`, `npm run build`, `npm run check`.
- Published artifact: `dist/` only.
- Website changes on `main` trigger deployment. Documentation-only changes do not.
- Manual runs are available through `workflow_dispatch`.

## Release checks

1. Build and check locally.
2. Review desktop and mobile layouts and changed project dialogs.
3. Commit source and production assets. Do not add ignored local notes, originals, screenshots, or historical self-contained previews.
4. Push to `main` and wait for both build and deploy jobs.
5. Verify HTTPS, canonical metadata, assets, project dialogs, and links from a signed-out browser.

The public repository exposes source and history. The website serves only compiled browser files and approved assets. The retained historical `.env` contains EmailJS client-side service/template identifiers and a public key; it has no private API key and is not used by the replacement site. A targeted check of 218 historical blobs found no private-key/token patterns. Original image files and private research notes were not committed in this replacement.

Deployment succeeded on November 29, 2026. Source commit: `015b8ccb1a01a6c90100957f12d6b2cd6bf35ef7`. [Successful deployment run](https://github.com/rose-4050/rose-4050.github.io/actions/runs/46312382774).

All 49 hosted files returned HTTP 200 using unauthenticated requests with normal TLS verification. Hosted HTML, CSS, JavaScript, robots.txt, and sitemap.xml match the local production build byte-for-byte. The public page opened without a sign-in. Portrait flipping, VISTA and Quizzer dialogs, reading tabs, mail/social destinations, and a 390px mobile layout were checked. No browser console errors or horizontal overflow were observed.

GitHub emitted a non-blocking upstream Node 20 runtime deprecation annotation for its Pages actions; it ran those actions on Node 24 successfully. The site build itself uses Node 22. Both build and deploy jobs passed.

## Previous hosting

GitHub first rejected Pages while the repository was private because the account plan did not support it. The repository had no Actions workflows or runs at the audit. The old Sites preview was hosted at `https://rose-vuluvabeeti.sandy-elm-3049.chatgpt.site`; it is not the canonical website and does not receive GitHub Pages updates. `.openai/hosting.json` is retained as a record of that preview.

References: [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [custom deployment workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Photo and note update

The photo and illustrated-note update deployed successfully from `70dc2083ab627b352cc056ef662777b3211e7fd3`: [deployment run](https://github.com/rose-4050/rose-4050.github.io/actions/runs/46313799919). The public browser shows the poster-wall portrait first, the classroom screenshot, the separate team view, and matching italic notes.

GitHub confirmed the account rename to `rose-4050` on November 29, 2026. The portfolio repository was renamed to `rose-4050.github.io`, its local remote now uses the new owner and name, and the configured public origin is `https://rose-4050.github.io`. GitHub profile and project links in the website use the new owner. GitHub does not redirect old profile or Pages URLs after an account rename, so share the new root URL from now on.

The identity update deployed successfully from `6db76e2d739ddfc799f8a3d99c3c363a0639ae66`: [successful run](https://github.com/rose-4050/rose-4050.github.io/actions/runs/46314853683). All five main output files match the reviewed local build byte-for-byte, and all 44 assets respond successfully over HTTPS without authentication. Public-browser checks confirm the Rose canonical URL, no old GitHub-owner links in the page, working cat captions, and a 390px layout without overflow or console errors.

The GitHub public profile now links to `https://rose-4050.github.io/` and the existing Rose LinkedIn URL. Profile name remains Rose Vuluvabeeti. No credentials, paid services, or account privileges were changed.

## Full-name identity, November 30, 2026

GitHub confirmed `rosevuluvabeeti` on the same account ID. The portfolio repository is now `rosevuluvabeeti/rosevuluvabeeti.github.io`, and the local Git remote, repository homepage, GitHub profile website, portfolio GitHub links, canonical URL, sitemap, and social metadata use the new address. Memberships remain active: owner in `droneslab` and member in `UB-A2IL-Lab`. Other project configurations were left alone as requested.

The approved introduction, research summary, story, project taglines, and contact invitation were published with the ProfilePage/Person metadata and portrait image sitemap. The existing design and photographs were retained. Source commit `d25d36a01a7efe7d5afa6d95c7d3d05e10b045d6` passed [Publish portfolio run 46361147184](https://github.com/rosevuluvabeeti/rosevuluvabeeti.github.io/actions/runs/46361147184). All 51 published files matched the local build byte-for-byte over unauthenticated HTTPS.

Google Search Console ownership was verified with the HTML tag, and the sitemap submission was accepted. The earlier `/rose-vuluvabeeti/` path proposal was not deployed. GitHub does not redirect former Pages URLs after an account rename; share the new root URL.

URL Inspection accepted the indexing request and confirmed that the new homepage was added to a priority crawl queue. Search inclusion and image presentation remain controlled by Google.
