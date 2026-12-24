import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import sharp from 'sharp';

const DISPLAY_WIDTH = 128;
const PIXEL_RATIO = 3;

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');

const letters = [
  ...read('src/design-system/components/logo/logo-paths.ts').matchAll(/ink: '([^']+)'/g),
].map(([, ink]) => ink);
const [dot] = [
  ...read('src/design-system/components/logo/logo-paths.ts').matchAll(
    /LOGO_DOT = \{ x: (\d+), y: (\d+), size: (\d+) \}/g,
  ),
].map(([, x, y, size]) => ({ x: Number(x), y: Number(y), size: Number(size) }));
const colours = [
  ...read('server/booking/email-colours.ts').matchAll(
    /(\w+): \{ ground: '([^']+)', ink: '([^']+)'/g,
  ),
];

mkdirSync(path.join(root, 'public/email'), { recursive: true });

// Email apps cannot show SVG, and some swap colours in dark mode, so each logo is a PNG that
// carries its own background.
for (const [, occasion, ground, ink] of colours) {
  const paths = letters.map((d) => `<path d="${d}" fill-rule="evenodd"/>`).join('');
  const circle = `<circle cx="${dot.x + dot.size / 2}" cy="${dot.y + dot.size / 2}" r="${dot.size / 2}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1002 582"><rect width="1002" height="582" fill="${ground}"/><g fill="${ink}">${paths}${circle}</g></svg>`;
  await sharp(Buffer.from(svg), { density: 144 })
    .resize({ width: DISPLAY_WIDTH * PIXEL_RATIO })
    .png({ palette: true })
    .toFile(path.join(root, `public/email/logo-${occasion}.png`));
}
