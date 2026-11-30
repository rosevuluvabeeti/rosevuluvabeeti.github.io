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

## Profile connections and latest check

On November 30, 2026:

- Confirmed the GitHub display name is **Rose Vuluvabeeti**, and updated its bio to match the research focus. The profile website and LinkedIn fields use the current addresses.
- Renamed the already-public profile README repository from `Saroja-4050` to `rosevuluvabeeti` so its name matches the current account. The README is now visible on the profile, with Rose's full name, research introduction, and direct portfolio and LinkedIn links.
- Added the portfolio URL and GitHub profile URL to LinkedIn's contact information and verified the saved destinations.
- Added direct profile links to this repository's README and replaced the outdated React description in the repository's About metadata.
- A Google search for `Rose Vuluvabeeti` explicitly marked **Results are not personalized** showed LinkedIn first. The new portfolio was not among the first-page results observed. This is a point-in-time observation, not a ranking guarantee.
- Homepage URL Inspection still reported **URL is not on Google**. The prior indexing request remains submitted; no duplicate request was made.
- The sitemap report showed **Couldn't fetch / Sitemap could not be read**. The public sitemap returned HTTP 200 with `application/xml`, and Google's live inspection at 1:05 AM America/New_York reported **Crawl allowed: Yes**, **Page fetch: Successful**, and **Indexing allowed: Yes** for the sitemap URL. The report's earlier failure is therefore not evidence of a current access block. Google still needs to process the sitemap and homepage. Check the report again later rather than repeatedly submitting the same URL.

Search Console verification applies to `rosevuluvabeeti.github.io`, which Rose controls. It does not grant control over Google's indexing of `github.com/rosevuluvabeeti` or LinkedIn's pages.

Official references: [Google image guidance](https://developers.google.com/search/docs/appearance/google-images), [ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page), and [requesting a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
