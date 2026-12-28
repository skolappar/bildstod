// What this person has made and chosen, kept in their own browser and nowhere else: saved strips
// (they can hold a child's day) and the pictures they swapped to, so the same word gets the same
// picture next time.
const las = (k, tom) => { try { return JSON.parse(localStorage.getItem(k)) ?? tom; } catch { return tom; } };
const skriv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

const SPARADE = 'bildstod:sparade';
export const getSaved = () => { const l = las(SPARADE, []); return Array.isArray(l) ? l : []; };
export function saveSchema(titel, data) {
  const id = Date.now();
  if (!skriv(SPARADE, [{ id, titel: String(titel || 'Schema').slice(0, 120), data }, ...getSaved()].slice(0, 100))) throw new Error('kunde inte spara');
  return id;
}
export const deleteSaved = (id) => skriv(SPARADE, getSaved().filter((s) => s.id !== id));

// Pratkartan: how many pictures a page shows, and the words the grown-up has added.
const PRAT = 'bildstod:prat';
export const lasPrat = () => { const p = las(PRAT, {}); return { liten: Boolean(p?.liten), egna: Array.isArray(p?.egna) ? p.egna.filter((e) => e?.b && e?.t).slice(0, 24) : [] }; };
export const sparaPrat = (p) => skriv(PRAT, p);

const VAL = 'bildstod:val';
const nyckel = (text) => String(text || '').trim().toLowerCase();
export function minnsVal(text, id) {
  if (!nyckel(text)) return;
  const val = las(VAL, {});
  delete val[nyckel(text)];
  val[nyckel(text)] = id;
  skriv(VAL, Object.fromEntries(Object.entries(val).slice(-500)));
}
// Put the person's own choices into a new strip; the picture that was suggested stays one press away.
export function medEgnaVal(schema) {
  const val = las(VAL, {});
  return {
    ...schema,
    dagar: schema.dagar.map((d) => ({ ...d, poster: d.poster.map((p) => bytBild(p, val[nyckel(p.text)])) })),
  };
}
export function bytBild(p, id) {
  if (!id || id === p.id) return p;
  return { ...p, id, alternativ: [p.id, ...(p.alternativ || [])].filter((x) => x && x !== id).slice(0, 6) };
}
