// node scripts/form/kanter.mjs [file …] – finds what goes outside the picture, with every child in every picture.
// Close-ups run off the lower edge on purpose; the other three edges must be free.
import { readFileSync } from 'node:fs'; import { Resvg } from '@resvg/resvg-js'; import * as K from './kit.mjs';
const delning = JSON.parse(readFileSync(new URL('./delning.json', import.meta.url))), filer = process.argv.slice(2);
const matt = (inre) => {
  const r = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 420 420">${inre}</svg>`, { fitTo: { mode: 'width', value: 420 } }).render(), p = r.pixels, w = r.width;
  let a = 999, b = 999, c = -999, d = -999;
  for (let y = 0; y < r.height; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 40) { a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); }
  return [a - 60, b - 60, c - 60, d - 60];
};
let fel = 0;
for (const f of filer) if (!Object.keys(delning).some((del) => f.startsWith(del))) { fel++; console.log(f, 'is no module: write its whole name, such as 01-behov'); }
for (const del of Object.keys(delning)) {
  if (filer.length && !filer.some((f) => f.startsWith(del))) continue;
  let B; try { ({ B } = await import(`./${del}.mjs`)); } catch { console.log(del, 'is not there yet'); continue; }
  for (const id of delning[del].split(' ')) for (const [namn, p] of Object.entries(typeof B[id] === 'function' ? (B[id].p ? { fast: B[id].p } : K.BARN) : { '-': null })) {
    const [v, u, h, n] = matt(p ? B[id](p) : B[id]);
    if (v < 3 || u < 3 || h > 297) { fel++; console.log(del, id, namn, 'left', v, 'top', u, 'right', h, 'bottom', n); }
  }
}
console.log(fel ? `${fel} go outside` : 'everything is inside'); process.exitCode = fel ? 1 : 0;
