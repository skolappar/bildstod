// Every picture as a PNG (/bilder/png/<id>.png) and every ready-made strip as a share image
// (/og/<id>.png), for search engines, link cards and other people's apps. They are drawn when somebody
// asks: drawing all of them at the build took nine of the fifteen minutes a build may take (7,560 pictures).
// The drawing is a process of its own (png-ritare.js), one picture at a time, gone after a few quiet
// seconds: what it holds (some 80 MB) is only held while it is needed.
import { fork } from 'node:child_process';
import { createRequire } from 'node:module';

const VILA = 5_000, KO = 60, SPARA = 80, LANGST = 15_000;
export const kanRita = (() => { try { createRequire(import.meta.url).resolve('@resvg/resvg-js'); return true; } catch { return false; } })();

let barn = null, pagar = null, vila = null;
const ko = [], sparade = new Map(), vantar = new Map();

function nasta() {
  if (pagar || !ko.length) return;
  clearTimeout(vila);
  pagar = ko.shift();
  if (!barn) {
    const nytt = fork(new URL('./png-ritare.js', import.meta.url), { execArgv: ['--expose-gc', '--max-semi-space-size=2'], serialization: 'advanced', env: { PATH: process.env.PATH } });
    barn = nytt;
    nytt.on('message', (m) => svara(m.fel ? new Error(m.fel) : null, m.png && Buffer.from(m.png)));
    nytt.on('error', () => {});
    nytt.on('exit', () => { if (barn === nytt) { barn = null; if (pagar) svara(new Error('the drawing process ended')); } });
  }
  const mitt = barn;
  pagar.tid = setTimeout(() => mitt.kill('SIGKILL'), LANGST); // its exit answers
  mitt.send({ sort: pagar.sort, id: pagar.id }, (e) => { if (e) mitt.kill('SIGKILL'); });
}

function svara(fel, png) {
  const p = pagar;
  if (!p) return;
  pagar = null;
  clearTimeout(p.tid);
  if (fel) p.nej(fel);
  else {
    if (sparade.size >= SPARA) sparade.delete(sparade.keys().next().value);
    sparade.set(p.nyckel, png);
    p.ja(png);
  }
  if (ko.length) return nasta();
  vila = setTimeout(() => barn?.disconnect(), VILA);
  vila.unref();
}

/** The PNG of a picture (`bild`) or a ready-made strip (`og`). The caller has checked that the id exists. */
export function ritaPng(sort, id) {
  const nyckel = `${sort}/${id}`;
  if (sparade.has(nyckel)) return Promise.resolve(sparade.get(nyckel));
  if (vantar.has(nyckel)) return vantar.get(nyckel);
  if (ko.length >= KO) return Promise.reject(Object.assign(new Error('too many pictures asked for at once'), { status: 503 }));
  const lofte = new Promise((ja, nej) => { ko.push({ nyckel, sort, id, ja, nej }); nasta(); }).finally(() => vantar.delete(nyckel));
  vantar.set(nyckel, lofte);
  return lofte;
}
