import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const site = JSON.parse(await readFile(path.join(root, 'config/site.json'), 'utf8'));
const pagePath = site.path || '/';
const html = await readFile(path.join(dist, pagePath, 'index.html'), 'utf8');
const js = await readFile(path.join(dist, 'script.js'), 'utf8');
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
assert(!html.includes('{{'), 'Unresolved build placeholder');
assert(html.includes('<base href="/">'), 'Root asset base is missing');
if (pagePath !== '/') {
  const redirect = await readFile(path.join(dist, 'index.html'), 'utf8');
  assert(redirect.includes(`location.replace(${JSON.stringify(pagePath)}+location.search+location.hash)`), 'Root redirect must preserve query and section links');
  assert(redirect.includes(`content="0;url=${pagePath}"`), 'No-JavaScript redirect is missing');
}
const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
const profile = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1] || 'null');
assert.equal(profile?.['@type'], 'ProfilePage', 'Missing profile structured data');
assert.equal(profile.mainEntity?.name, 'Rose Vuluvabeeti', 'Incorrect public profile name');
assert.equal(profile.mainEntity?.['@type'], 'Person', 'Missing person entity');
assert.equal(profile.url, canonical, 'Profile URL and canonical disagree');
assert(sitemap.includes(`<loc>${canonical}</loc>`), 'Sitemap and canonical disagree');
assert(robots.includes(new URL('/sitemap.xml', canonical).href), 'Robots sitemap URL mismatch');
assert(!robots.includes('Disallow: /'), 'Search crawling blocked');
for (const image of profile.mainEntity.image) {
  const imageUrl = new URL(image.contentUrl);
  assert.equal(imageUrl.origin, new URL(canonical).origin, 'Profile image has the wrong origin');
  assert((await stat(path.join(dist, imageUrl.pathname))).isFile(), 'Profile image is missing');
  assert(sitemap.includes(`<image:loc>${image.contentUrl}</image:loc>`), 'Profile image absent from sitemap');
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate initial HTML IDs');
for (const [, href] of html.matchAll(/href="([^"]*#[^"]+)"/g)) {
  const link = new URL(href, canonical);
  if (link.origin === site.origin) {
    assert.equal(link.pathname, pagePath, 'Section link leaves the canonical page');
    assert(ids.includes(link.hash.slice(1)), `Missing anchor: ${link.hash}`);
  }
}
const references = new Set((html + js).match(/assets\/[\w./-]+\.(?:jpg|jpeg|png|webp|svg)/g));
for (const reference of references) assert((await stat(path.join(dist, reference))).isFile(), `Missing asset: ${reference}`);
for (const forbidden of ['figma.com', 'sourceMappingURL']) {
  assert(!(html + js).includes(forbidden), `Unexpected published content: ${forbidden}`);
}
assert(!html.includes('noindex'), 'Public page is still marked noindex');
assert(!html.includes('A working draft, just between us.'), 'Preview banner remains');
assert(!html.includes('Aug 2025–May 2026'), 'Old DRONES end date remains');
assert(html.includes('Formerly Product Academy'), 'Profilr correction missing');
assert(!/[\u2014]/.test(html + js), 'Authored em dash found');
for (const forbidden of ['src', '.git', 'source-assets', 'review', 'node_modules', '.env']) {
  assert(!(await readdir(dist)).includes(forbidden), `Private source directory in dist: ${forbidden}`);
}
console.log(`Passed: ${references.size} assets, ${ids.length} IDs, anchors, profile metadata, image sitemap, content corrections, and publication boundaries.`);
