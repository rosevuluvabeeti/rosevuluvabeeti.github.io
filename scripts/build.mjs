import { readFile, writeFile, mkdir, rm, copyFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src');
const output = path.join(root, 'dist');
const site = JSON.parse(await readFile(path.join(root, 'config/site.json'), 'utf8'));
const profile = JSON.parse(await readFile(path.join(root, 'config/profile.json'), 'utf8'));
const escapeMarkup = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const pagePath = site.path || '/';
if (!/^\/(?:[a-z0-9-]+\/)*$/.test(pagePath)) throw new Error('Site path must be a lowercase, slash-delimited directory');
const pageUrl = new URL(pagePath, site.origin).href;
const profileImages = profile.images.map(image => ({
  '@type': 'ImageObject', contentUrl: `${site.origin}/${image.path}`, caption: image.caption,
}));
const profileSchema = {
  '@context': 'https://schema.org', '@type': 'ProfilePage',
  '@id': `${pageUrl}#profile`, url: pageUrl, name: profile.name,
  description: profile.description, dateModified: profile.modified,
  primaryImageOfPage: profileImages[0],
  mainEntity: {
    '@type': 'Person', '@id': `${pageUrl}#person`, name: profile.name,
    url: pageUrl, description: profile.description, jobTitle: profile.jobTitle,
    affiliation: profile.affiliation, sameAs: profile.sameAs, image: profileImages,
  },
};
async function assemble(relative, ancestors = []) {
  if (ancestors.includes(relative)) throw new Error(`Circular HTML include: ${relative}`);
  let html = await readFile(path.join(source, relative), 'utf8');
  for (const match of [...html.matchAll(/\{\{>\s*([^}]+)\}\}/g)]) {
    html = html.replace(match[0], await assemble(match[1].trim(), [...ancestors, relative]));
  }
  return html;
}
async function filesWithin(directory) {
  const files = [];
  for (const item of await readdir(directory, {withFileTypes: true})) {
    const filename = path.join(directory, item.name);
    if (item.isDirectory()) files.push(...await filesWithin(filename));
    else files.push(filename);
  }
  return files;
}
const sourceText = (await Promise.all((await filesWithin(source)).map(file => readFile(file, 'utf8')))).join('\n');
const sourceAssets = new Set([...sourceText.match(/assets\/[\w./-]+\.(?:jpg|jpeg|png|webp|svg)/g), ...profile.images.map(image => image.path)]);
const allResponsive = JSON.parse(await readFile(path.join(root, 'config/responsive-images.json'), 'utf8'));
const responsive = Object.fromEntries(Object.entries(allResponsive).filter(([key]) => sourceAssets.has(key)));
let html = (await assemble('templates/index.html'))
  .replaceAll('{{SITE_ORIGIN}}', site.origin)
  .replaceAll('{{SITE_URL}}', pageUrl)
  .replaceAll('{{GOOGLE_SITE_VERIFICATION}}', escapeMarkup(site.googleSiteVerification || ''))
  .replaceAll('{{PROFILE_DESCRIPTION}}', escapeMarkup(profile.description))
  .replaceAll('{{PROFILE_IMAGE}}', escapeMarkup(profileImages[0].contentUrl))
  .replaceAll('{{PROFILE_IMAGE_ALT}}', escapeMarkup(profileImages[0].caption))
  .replace('{{PROFILE_JSON_LD}}', JSON.stringify(profileSchema).replaceAll('<', '\\u003c'));
// The base URL keeps existing asset URLs stable; section links stay on the named page.
html = html.replaceAll('href="#', `href="${pagePath}#`);
html = html.replace(/<img\b[^>]*>/g, tag => {
  const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
  const portrait = /\/rose(?:\.|-poster-wall)/.test(src || '');
  const additions = [`decoding="async"`];
  if (!/\bloading=/.test(tag)) additions.push(`loading="${portrait ? 'eager' : 'lazy'}"`);
  if (responsive[src]) {
    additions.push(`srcset="${responsive[src]}"`);
    additions.push(`sizes="${portrait ? '330px' : '(max-width: 760px) calc(100vw - 40px), 600px'}"`);
  }
  return tag.replace(/>$/, ' ' + additions.join(' ') + '>');
});
const order = JSON.parse(await readFile(path.join(source, 'styles/order.json'), 'utf8'));
const styles = (await Promise.all(order.map(name => readFile(path.join(source, name), 'utf8')))).join('\n');
const js = await build({
  entryPoints: [path.join(source, 'js/main.js')], bundle: true,
  format: 'iife', target: ['es2020'], write: false, minify: false,
  sourcemap: false, legalComments: 'none',
  plugins: [{ name: 'used-responsive-images', setup(build) {
    build.onLoad({filter: /responsive-images\.json$/}, () => ({ contents: JSON.stringify(responsive), loader: 'json' }));
  }}]
});
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
const publishedAssets = new Set([...sourceAssets, ...(JSON.stringify(responsive).match(/assets\/[\w./-]+\.(?:jpg|jpeg|png|webp|svg)/g) || [])]);
for (const asset of publishedAssets) {
  await mkdir(path.dirname(path.join(output, asset)), {recursive: true});
  await copyFile(path.join(root, 'public', asset), path.join(output, asset));
}
const pageDirectory = path.join(output, pagePath);
await mkdir(pageDirectory, {recursive: true});
await writeFile(path.join(pageDirectory, 'index.html'), html);
if (pagePath !== '/') {
  const redirect = `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rose Vuluvabeeti</title><meta name="google-site-verification" content="${escapeMarkup(site.googleSiteVerification || '')}"><link rel="canonical" href="${escapeMarkup(pageUrl)}"><meta http-equiv="refresh" content="0;url=${pagePath}"><script>location.replace(${JSON.stringify(pagePath)}+location.search+location.hash);</script></head><body><p><a href="${pagePath}">Visit Rose Vuluvabeeti’s portfolio</a></p></body></html>\n`;
  await writeFile(path.join(output, 'index.html'), redirect);
}
await writeFile(path.join(output, 'styles.css'), styles);
await writeFile(path.join(output, 'script.js'), js.outputFiles[0].text);
await writeFile(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`);
const imageEntries = profileImages.map(image => `<image:image><image:loc>${escapeMarkup(image.contentUrl)}</image:loc></image:image>`).join('');
await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"><url><loc>${escapeMarkup(pageUrl)}</loc><lastmod>${profile.modified}</lastmod>${imageEntries}</url></urlset>\n`);
console.log('Built dist/. Source files, originals, and review notes are not included.');
