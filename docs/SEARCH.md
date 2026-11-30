# Search and sharing

The preferred URL is `https://rosevuluvabeeti.github.io/`. Rose approved the full-name GitHub username on November 30, 2026. The account and portfolio repository now use that name. The earlier full-name-path proposal was never published. GitHub does not redirect old Pages URLs after account renames.

## Configuration

- `config/site.json` owns the origin, page path, and public Google Search Console HTML verification token. Keep the verification tag in place to retain ownership verification. This token is intended to appear in the public HTML; it is not an API credential.
- `config/profile.json` owns the public name, summary, affiliation, profile links, portraits, and modification date. Use the accurate public name Rose Vuluvabeeti consistently.
- `src/partials/head.html` contains search, social sharing, and large-image-preview declarations.
- `scripts/build.mjs` generates the ProfilePage/Person structured data, canonical URL, robots.txt, and image sitemap.

## Indexing

On November 30, 2026, Google verified ownership through the HTML meta tag and accepted the sitemap submission. URL Inspection initially reported the new homepage as unknown to Google. The indexing request then succeeded and added the URL to Google's priority crawl queue. This is a crawl request, not confirmation that the page is already indexed.

The Search Console URL-prefix property `https://rosevuluvabeeti.github.io/` covers the portfolio. After verifying ownership, submit `https://rosevuluvabeeti.github.io/sitemap.xml` and inspect the canonical page URL to request indexing. Search Console is the place to check Google's actual indexing state.

The public HTML gives Google a full name, descriptive portrait text, crawlable image URLs, and consistent profile links. These signals support discovery; they do not guarantee a particular position, a knowledge panel, or a photo next to a search result. Google may take days to weeks to crawl a changed page. A full-name address helps visitors recognize the site but is not by itself an indexing or ranking guarantee.

Official references: [Google image guidance](https://developers.google.com/search/docs/appearance/google-images), [ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page), and [requesting a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
