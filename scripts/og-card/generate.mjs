// Renders the social-card PNG(s) under public/og/ from inline SVG.
// Run: node scripts/og-card/generate.mjs
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// sharp is not a direct dependency; borrow the copy linked next to Astro
// in the pnpm store (glob keeps this stable across astro version bumps).
import { globSync } from 'node:fs';
const astroDir = globSync(
  resolve(dirname(fileURLToPath(import.meta.url)), '../../node_modules/.pnpm/astro@*/node_modules/astro/package.json')
)[0];
if (!astroDir) throw new Error('could not locate astro in the pnpm store');
const sharp = createRequire(astroDir)('sharp');

const FONT = 'Helvetica Neue, Helvetica, Arial, sans-serif';

const cards = [
  {
    out: 'public/og/frontend-framework-comparison-2026-11.png',
    titleLines: ['Frontend Framework', 'Performance, Remeasured'],
    sub: '9 frameworks · 8 scenarios · one app · versioned results',
  },
];

const svg = ({ titleLines, sub }) => `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#14171a"/>
  <g opacity="0.55">
    <rect x="986" y="340" width="46" height="170" rx="9" fill="#0b6e4f"/>
    <rect x="1050" y="265" width="46" height="245" rx="9" fill="#149e72"/>
    <rect x="1114" y="190" width="46" height="320" rx="9" fill="#4ecb9a"/>
  </g>
  ${titleLines
    .map(
      (line, i) =>
        `<text x="80" y="${276 + i * 78}" font-family="${FONT}" font-size="59" font-weight="700" fill="#dde2e7">${line}</text>`
    )
    .join('\n  ')}
  <text x="80" y="436" font-family="${FONT}" font-size="30" fill="#96a1ad">${sub}</text>
  <text x="80" y="548" font-family="${FONT}" font-size="30" font-weight="600" fill="#4ecb9a">andrewrobi.dev</text>
</svg>`;

for (const card of cards) {
  await mkdir(dirname(card.out), { recursive: true });
  const png = await sharp(Buffer.from(svg(card)), { density: 144 })
    .resize(1200, 630)
    .png()
    .toBuffer();
  await writeFile(card.out, png);
  console.log(card.out, png.length, 'bytes');
}
