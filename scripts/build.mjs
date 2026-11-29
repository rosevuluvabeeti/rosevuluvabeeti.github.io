import { readFile, writeFile, mkdir, rm, copyFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src');
const output = path.join(root, 'dist');
const site = JSON.parse(await readFile(path.join(root, 'config/site.json'), 'utf8'));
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
const sourceAssets = new Set(sourceText.match(/assets\/[\w./-]+\.(?:jpg|jpeg|png|webp|svg)/g));
const allResponsive = JSON.parse(await readFile(path.join(root, 'config/responsive-images.json'), 'utf8'));
const responsive = Object.fromEntries(Object.entries(allResponsive).filter(([key]) => sourceAssets.has(key)));
let html = (await assemble('templates/index.html')).replaceAll('{{SITE_ORIGIN}}', site.origin);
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
await writeFile(path.join(output, 'index.html'), html);
await writeFile(path.join(output, 'styles.css'), styles);
await writeFile(path.join(output, 'script.js'), js.outputFiles[0].text);
await writeFile(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`);
await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site.origin}/</loc></url></urlset>\n`);
console.log('Built dist/. Source files, originals, and review notes are not included.');
