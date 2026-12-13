// API helpers + a fallback so the screen works even before the server answers.
// The drawn pictures, bundled so the app works before the server answers (and offline).
import katalog from '../../public/bilder/manifest.json';

const base = import.meta.env.BASE_URL + 'api/';
export const symbolUrl = (id) => import.meta.env.BASE_URL + 'bilder/' + id + '.svg';

async function json(path, opts) {
  const r = await fetch(base + path, opts);
  if (!r.ok) throw new Error('api ' + r.status);
  return r.json();
}

export async function getSymbols() {
  try { return await json('bilder'); } catch { return katalog; }
}
export async function searchSymbols(q) {
  if (!q) return getSymbols();
  try { return await json('sok?q=' + encodeURIComponent(q)); }
  catch {
    const t = q.toLowerCase();
    return katalog.filter((s) => s.namn.toLowerCase().includes(t) || (s.sokord || []).some((w) => w.toLowerCase().includes(t)));
  }
}
export async function chat(meddelande) {
  return json('chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ meddelande }) });
}
export async function saveSchema(titel, data) {
  return json('scheman', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titel, data }) });
}
export async function getSaved() {
  try { return await json('scheman'); } catch { return []; }
}
export async function deleteSaved(id) {
  return json('scheman/' + id, { method: 'DELETE' });
}
export { KATEGORIER, kategoriNamn } from './kategorier.js';

// One picture with its addresses, related pictures and licence. Offline: from the bundled catalogue.
export async function getSymbol(id) {
  try { return await json('bild/' + encodeURIComponent(id)); }
  catch {
    const s = katalog.find((k) => k.id === id);
    if (!s) return null;
    const rel = katalog.filter((k) => k.id !== s.id && k.kategori === s.kategori).slice(0, 8);
    return { ...s, relaterade: rel };
  }
}
