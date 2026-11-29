import { readdir, mkdir, copyFile, writeFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const originals = path.join(root, 'source-assets/originals');
const output = path.join(root, 'public/assets');
const imageMap = {};
const responsiveImages = {};
const report = [];

function category(name) {
  if (name.startsWith('album-') || name.startsWith('spotify-')) return 'music';
  if (/^(rose|coffee|fall|golden|institute-desk|lab-desk|vista-demo|vista-live)/.test(name) && !name.endsWith('.svg')) return 'photos';
  if (name.endsWith('.svg')) return 'illustrations';
  return 'projects';
}

for (const name of (await readdir(originals)).sort()) {
  const source = path.join(originals, name);
  const before = (await stat(source)).size;
  const raster = /\.(png|jpe?g|webp)$/i.test(name);
  // Small images and diagrams stay byte-for-byte unchanged. Larger photographs
  // use lossless WebP after resizing. No generative editing, crops, or retouching.
  const optimize = raster && before > 1_500_000;
  const targetName = optimize ? name.replace(/\.[^.]+$/, '.webp') : name;
  const relative = `assets/${category(name)}/${targetName}`;
  const target = path.join(root, 'public', relative);
  await mkdir(path.dirname(target), { recursive: true });
  let dimensions = null;
  if (optimize) {
    const maxEdge = /desk/.test(name) ? 3200 : 2560;
    await sharp(source).rotate().keepIccProfile()
      .resize({ width: maxEdge, height: maxEdge, fit: 'inside', withoutEnlargement: true })
      .webp({ lossless: true, effort: 6 }).toFile(target);
    const meta = await sharp(target).metadata();
    dimensions = [meta.width, meta.height];
    const candidates = [];
    for (const width of [960, 1600]) {
      if (width >= meta.width) continue;
      const variantRelative = relative.replace('.webp', `-${width}.webp`);
      await sharp(source).rotate().keepIccProfile()
        .resize({ width, withoutEnlargement: true })
        .webp({ lossless: true, effort: 6 })
        .toFile(path.join(root, 'public', variantRelative));
      candidates.push(`${variantRelative} ${width}w`);
    }
    candidates.push(`${relative} ${meta.width}w`);
    responsiveImages[relative] = candidates.join(', ');
  } else {
    await copyFile(source, target);
  }
  const after = (await stat(target)).size;
  imageMap[`assets/${name}`] = relative;
  report.push({ source: name, output: relative, originalBytes: before, productionBytes: after, dimensions, mode: optimize ? 'lossless WebP after resize' : 'original bytes' });
  console.log(`${name}: ${(before / 1048576).toFixed(2)} → ${(after / 1048576).toFixed(2)} MB`);
}
await mkdir(path.join(root, 'config'), { recursive: true });
await writeFile(path.join(root, 'config/asset-map.json'), JSON.stringify(imageMap, null, 2) + '\n');
await writeFile(path.join(root, 'config/responsive-images.json'), JSON.stringify(responsiveImages, null, 2) + '\n');
await mkdir(path.join(root, 'review'), { recursive: true });
await writeFile(path.join(root, 'review/image-optimization.json'), JSON.stringify(report, null, 2) + '\n');
const sum = key => report.reduce((total, row) => total + row[key], 0);
console.log(`Total: ${(sum('originalBytes') / 1048576).toFixed(2)} → ${(sum('productionBytes') / 1048576).toFixed(2)} MB`);
