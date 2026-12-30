// The process that draws PNGs for png.js: one message is one picture, and it ends when the server lets go.
import { readFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { MALLAR } from './src/lib/mallar.js';
import { png8 } from './src/lib/png8.js';
import { remsaSvg } from './pages.js';

const svg = (id) => {
  try { return readFileSync(`dist/bilder/${id}.svg`, 'utf8'); } catch { return readFileSync(`public/bilder/${id}.svg`, 'utf8'); }
};
const rita = (s, bredd) => {
  // Looking up the machine's fonts is most of the time, so only for the pictures with writing in them.
  const r = new Resvg(s, { fitTo: { mode: 'width', value: bredd }, background: '#ffffff', font: { loadSystemFonts: s.includes('<text') } }).render();
  return png8(r.pixels, r.width, r.height);
};

process.on('disconnect', () => process.exit(0));
process.on('message', async ({ sort, id }) => {
  try {
    process.send({ png: sort === 'og' ? rita(await remsaSvg(MALLAR.find((m) => m.id === id), svg), 1200) : rita(svg(id), 600) });
  } catch (e) { process.send({ fel: String(e.message) }); }
  // The drawn surface lies outside JavaScript's own memory, so nothing else tells it to clean up.
  setImmediate(() => globalThis.gc?.());
});
