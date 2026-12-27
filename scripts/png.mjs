// Every picture as a PNG and every ready-made strip as a share image, made once at the build
// (dist/bilder/png, dist/og): drawing them when asked took memory a small server does not have.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { MALLAR } from '../src/lib/mallar.js';
import { remsaSvg } from '../pages.js';

const svg = (id) => readFileSync(`public/bilder/${id}.svg`, 'utf8');
// Looking up the machine's fonts is most of the time, so only for the pictures with writing in them.
const png = (s, bredd) => new Resvg(s, { fitTo: { mode: 'width', value: bredd }, background: '#ffffff', font: { loadSystemFonts: s.includes('<text') } }).render().asPng();

mkdirSync('dist/bilder/png', { recursive: true });
mkdirSync('dist/og', { recursive: true });
const bilder = JSON.parse(readFileSync('public/bilder/manifest.json', 'utf8'));
for (const { id } of bilder) writeFileSync(`dist/bilder/png/${id}.png`, png(svg(id), 600));
for (const m of MALLAR) writeFileSync(`dist/og/${m.id}.png`, png(await remsaSvg(m, svg), 1200));
console.log(`${bilder.length} PNG pictures and ${MALLAR.length} share images`);
