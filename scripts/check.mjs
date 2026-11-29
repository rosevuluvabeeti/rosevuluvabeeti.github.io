import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
const js = await readFile(path.join(dist, 'script.js'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate initial HTML IDs');
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id), `Missing anchor: ${id}`);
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
console.log(`Passed: ${references.size} assets, ${ids.length} IDs, anchors, content corrections, and publication boundaries.`);
