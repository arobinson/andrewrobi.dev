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

const BARS = `<g opacity="0.55">
    <rect x="986" y="340" width="46" height="170" rx="9" fill="#0b6e4f"/>
    <rect x="1050" y="265" width="46" height="245" rx="9" fill="#149e72"/>
    <rect x="1114" y="190" width="46" height="320" rx="9" fill="#4ecb9a"/>
  </g>`;

// Lines of code with one highlighted: the recorded reason.
const CODE_LINES = `<g opacity="0.55">
    <rect x="860" y="190" width="220" height="26" rx="9" fill="#3a434c"/>
    <rect x="900" y="248" width="260" height="26" rx="9" fill="#4ecb9a"/>
    <rect x="900" y="306" width="180" height="26" rx="9" fill="#3a434c"/>
    <rect x="940" y="364" width="200" height="26" rx="9" fill="#3a434c"/>
    <rect x="900" y="422" width="130" height="26" rx="9" fill="#3a434c"/>
    <rect x="860" y="480" width="90" height="26" rx="9" fill="#3a434c"/>
  </g>`;

const cards = [
  {
    out: 'public/og/frontend-framework-comparison-2026-11.png',
    titleLines: ['Frontend Framework', 'Performance, Remeasured'],
    sub: '9 frameworks · 8 scenarios · one app · versioned results',
    art: BARS,
  },
  {
    out: 'public/og/the-code-was-never-the-asset.png',
    titleLines: ['The Code Was', 'Never the Asset'],
    sub: 'Requirements, reasons, and what AI changes',
    art: CODE_LINES,
  },
];

const svg = ({ titleLines, sub, art }) => `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#14171a"/>
  ${art}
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
