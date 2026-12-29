// API helpers + a fallback so the screen works even before the server answers.
import { egenBild } from './figur.js';
import { katalog } from './katalog.js';

// An address in the app, wherever it is served from.
export const till = (stig = '') => import.meta.env.BASE_URL + stig;
const base = till('api/');
// f: the form the pictures are drawn in. Raised when many are redrawn at once, so that nobody sees old and new mixed.
export const bankUrl = (id) => import.meta.env.BASE_URL + 'bilder/' + id + '.svg?f=15';
// The picture to show: with the child's own figure in it when there is one (src/lib/figur.js).
export const symbolUrl = (id) => egenBild(id) || bankUrl(id);

export async function json(path, opts) {
  const r = await fetch(base + path, opts);
  if (!r.ok) throw Object.assign(new Error('api ' + r.status), { status: r.status, svar: (await r.json().catch(() => null))?.error });
  return r.json();
}

export const skicka = (path, body, headers) => json(path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });

export async function getSymbols() {
  try { return await json('bilder'); } catch { return katalog; }
}
// nu: the strip on the screen, when the text is a change to it.
export async function chat(meddelande, nu) {
  return json('chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ meddelande, nu }) });
}
export { KATEGORIER, kategoriNamn } from './kategorier.js';
