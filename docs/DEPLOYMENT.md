# Deployment notes

The source repository is `Saroja-4050/SarojaVuluvabeeti-` and must remain private. The site is public, as requested by Rose on November 29, 2026. The preview-only banner was explicitly approved for removal.

Before publishing an update:

1. Run `npm ci` if the lockfile changed.
2. Run `npm run build` and `npm run check`.
3. Review the affected sections with the local preview. Check mobile width for layout changes.
4. Commit the source and ready-to-use assets. Do not commit local originals, `review/`, the bundled historical preview, or credentials.
5. Sync source through the Sites workflow and deploy its exact build artifact. The stable project identity is in `.openai/hosting.json`.
6. Verify the returned deployment URL and public audience. Keep GitHub repository visibility private.

Only `dist/` is served. Source `.html` partials, native ES modules, documentation, Git metadata, and image originals remain outside it. The generated JavaScript is client-side code and can be inspected by visitors, as on any static website.

No custom domain has been purchased or configured. Change `config/site.json` and rebuild if a custom domain is added later.
