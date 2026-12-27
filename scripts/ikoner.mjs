// The app's icons for the home screen, made from public/favicon.svg:
//   icon-192.png, icon-512.png       – the favicon as it is (purpose "any")
//   maskable-512.png                 – full bleed, the motif inside the safe zone (Android's masks)
//   apple-touch-icon.png (180)       – full bleed, no transparent corners (iOS rounds them itself)
//   node scripts/ikoner.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

const svg = readFileSync('public/favicon.svg', 'utf8');
const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<rect width="300" height="300" rx="66"[^>]*\/>/, '');
// Full bleed: the colour edge to edge, Kotten scaled into the middle.
const bleed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#ffc53d"/><g transform="translate(150 150) scale(0.82) translate(-150 -150)">${inner}</g></svg>`;
const png = (src, size) => new Resvg(src, { fitTo: { mode: 'width', value: size } }).render().asPng();

mkdirSync('public/icons', { recursive: true });
writeFileSync('public/icons/icon-192.png', png(svg, 192));
writeFileSync('public/icons/icon-512.png', png(svg, 512));
writeFileSync('public/icons/maskable-512.png', png(bleed, 512));
writeFileSync('public/icons/apple-touch-icon.png', png(bleed, 180));
console.log('public/icons: icon-192, icon-512, maskable-512, apple-touch-icon');
