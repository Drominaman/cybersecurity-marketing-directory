// Turn an agency's own logo into the site's square logo file.
//
//   node scripts/add-logo.mjs <source image> <agency id> [--trim]
//
// Takes a PNG, JPG, WebP or SVG (ideally the agency's own square icon, such
// as its apple-touch-icon), fits it into a 160 x 160 square and writes
// public/logos/<agency id>.webp. SVGs are rasterised, so no third-party SVG
// code is served from this site. --trim removes a plain white margin first;
// leave it off for logos drawn on a solid square, or the square is cut away.
// Then set "logo": "/logos/<agency id>.webp"
// on the agency in data/agencies.json.
//
// Keep downloaded originals in data/logo-candidates/ (ignored by git).
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [src, id, flag] = process.argv.slice(2);
if (!src || !id || !/^[a-z0-9-]+$/.test(id)) {
  console.error('Usage: node scripts/add-logo.mjs <source image> <agency id> [--trim]');
  process.exit(1);
}

const SIZE = 160;
const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'logos');
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${id}.webp`);

let img = sharp(src, { density: 400 });
if (flag === '--trim') img = img.trim({ background: '#ffffff', threshold: 10 });
await img
  .resize(SIZE - 16, SIZE - 16, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .extend({ top: 8, bottom: 8, left: 8, right: 8, background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .webp({ quality: 90 })
  .toFile(out);

console.log(`${out}\n"logo": "/logos/${id}.webp"`);
