import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import * as fontkit from 'fontkit';

function textPaths(font, text, { x, baseline, size, fill, align = 'left' }) {
  const run = font.layout(text);
  const scale = size / font.unitsPerEm;
  const width = run.advanceWidth * scale;
  const startX = align === 'center' ? x - width / 2 : x;
  let advance = 0;
  const paths = run.glyphs.map((glyph, i) => {
    const position = run.positions[i];
    const path = glyph.path.toSVG();
    const element = `<path d="${path}" transform="translate(${advance + position.xOffset},${-position.yOffset})"/>`;
    advance += position.xAdvance;
    return element;
  }).join('');
  return `<g fill="${fill}" transform="translate(${startX},${baseline}) scale(${scale},-${scale})">${paths}</g>`;
}

const jakarta = fontkit.create(await fs.readFile(new URL('../public/fonts/jakarta-latin.woff2', import.meta.url))).getVariation({ wght: 700 });
const inter = fontkit.create(await fs.readFile(new URL('../public/fonts/inter-latin.woff2', import.meta.url))).getVariation({ wght: 700 });

const logo = await fs.readFile(new URL('../public/brand/png/byterings-stacked-dark.png', import.meta.url));
const logoFit = await sharp(logo).resize(420, 290, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const tagline = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${textPaths(jakarta, 'Build. Experiment. Share.', { x: 600, baseline: 490, size: 42, fill: '#F3F0FA', align: 'center' })}</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0D0A17' } })
  .composite([{ input: logoFit, left: 390, top: 115 }, { input: tagline, left: 0, top: 0 }])
  .png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL('../public/og-image.png', import.meta.url)));

const preview = await fs.readFile(new URL('../public/img/bgit-desktop-preview.webp', import.meta.url));
const panel = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="460" height="230"><rect width="460" height="230" rx="14" fill="#161224" stroke="#2A2440"/>${textPaths(inter, 'BYTE RINGS PROJECT', { x: 34, baseline: 70, size: 20, fill: '#A78BFA' })}${textPaths(inter, 'bgit', { x: 34, baseline: 133, size: 54, fill: '#F3F0FA' })}${textPaths(inter, 'Git identity manager · CLI + Desktop', { x: 34, baseline: 179, size: 20, fill: '#A29DB8' })}</svg>`);
const previewFit = await sharp(preview).resize(540, 340, { fit: 'cover' }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0D0A17' } })
  .composite([{ input: previewFit, left: 590, top: 145 }, { input: panel, left: 70, top: 200 }])
  .png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL('../public/og-bgit.png', import.meta.url)));
