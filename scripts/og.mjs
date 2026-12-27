// The share image: what you write, and the strip you get. node scripts/og.mjs -> public/og.svg
// (letters are kept small enough for the wider font of the build machine; the build turns it into og.png).
import { readFileSync, writeFileSync } from 'node:fs';

const steg = [['buss', 'Åka buss'], ['tandlakare', 'Tandläkaren'], ['tand', 'Räkna tänder'], ['glass', 'Äta glass']];
const bild = (id) => 'data:image/svg+xml;base64,' + readFileSync(`public/bilder/${id}.svg`).toString('base64');
const kort = steg.map(([id, text], i) => {
  const x = 70 + i * 270;
  return `<rect x="${x}" y="272" width="250" height="296" rx="22" fill="#fff" stroke="#3a2418" stroke-width="6"/>
  <image x="${x + 22}" y="288" width="206" height="206" href="${bild(id)}"/>
  <text x="${x + 125}" y="542" text-anchor="middle" font-size="26" font-weight="bold" fill="#3a2418">${text}</text>`;
}).join('\n  ');
writeFileSync('public/og.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" font-family="sans-serif">
  <rect width="1200" height="630" fill="#ffc53d"/>
  <text x="70" y="118" font-size="56" font-weight="bold" fill="#3a2418">Skriv. Få ett bildschema.</text>
  <text x="70" y="180" font-size="34" fill="#3a2418">Gratis bildstöd för hem, förskola och skola</text>
  <text x="70" y="236" font-size="28" font-style="italic" fill="#3a2418">”Vi åker buss till tandläkaren och sen äter vi glass.”</text>
  ${kort}
</svg>
`);
