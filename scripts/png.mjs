// Every picture as a PNG and every ready-made strip as a share image, made once at the build
// (dist/bilder/png, dist/og): drawing them when asked took memory a small server does not have.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { setImmediate as nasta } from 'node:timers/promises';
import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { isMainThread, Worker, workerData } from 'node:worker_threads';
import { Resvg } from '@resvg/resvg-js';
import { MALLAR } from '../src/lib/mallar.js';
import { remsaSvg } from '../pages.js';
import { png8 } from './png8.mjs';

const svg = (id) => readFileSync(`public/bilder/${id}.svg`, 'utf8');
// Looking up the machine's fonts is most of the time, so only for the pictures with writing in them.
const png = (s, bredd) => {
  const r = new Resvg(s, { fitTo: { mode: 'width', value: bredd }, background: '#ffffff', font: { loadSystemFonts: s.includes('<text') } }).render();
  return png8(r.pixels, r.width, r.height);
};

// The drawn surfaces lie outside JavaScript's own memory, so nothing tells it to clean up: all 1,170 (then) were kept
// until the end (2 GB), more than the build has. Cleaning after every twentieth keeps it low.
setFlagsFromString('--expose-gc');
const stada = runInNewContext('gc');
let ritade = 0;
const spara = async (fil, data) => { writeFileSync(fil, data); if (++ritade % 20 === 0) { stada(); await nasta(); } };

const bilder = JSON.parse(readFileSync('public/bilder/manifest.json', 'utf8'));
if (isMainThread) {
  mkdirSync('dist/bilder/png', { recursive: true });
  mkdirSync('dist/og', { recursive: true });
  const antal = Math.min(4, availableParallelism()); // each holds about 200 MB
  await Promise.all(Array.from({ length: antal }, (_, nr) => new Promise((klar, fel) => {
    new Worker(new URL(import.meta.url), { workerData: { nr, antal } })
      .on('error', fel).on('exit', (kod) => (kod ? fel(new Error(`a drawing thread ended with ${kod}`)) : klar()));
  })));
  for (const m of MALLAR) await spara(`dist/og/${m.id}.png`, png(await remsaSvg(m, svg), 1200));
  console.log(`${bilder.length} PNG pictures and ${MALLAR.length} share images`);
} else {
  const { nr, antal } = workerData;
  for (let i = nr; i < bilder.length; i += antal) await spara(`dist/bilder/png/${bilder[i].id}.png`, png(svg(bilder[i].id), 600));
}
