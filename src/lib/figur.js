// The child's own figure: skin, hair, shirt and aids, so that the child itself is in the pictures.
// It is drawn in the browser and kept there. Nothing about it is ever sent to the server; in a
// shared strip it is in the part of the address after #, like the strip itself.
import { useSyncExternalStore } from 'react';

const SKJORTOR = [['#f2703f', '#2c6e8f', 'orange'], ['#ffc53d', '#2f8f6b', 'gul'], ['#2f8f6b', '#33507f', 'grön'], ['#4aa3df', '#7a4a2a', 'blå'], ['#8b6cc9', '#33507f', 'lila']];
export const VAL = {
  hud: [['#f8d3b0', 'ljusast'], ['#f4c9a0', 'ljus'], ['#efc396', 'gyllene'], ['#c98a5c', 'ljusbrun'], ['#9a5f3a', 'brun'], ['#7d4a2c', 'mörkbrun']],
  har: [['lugg', 'kort'], ['krull', 'krulligt'], ['page', 'halvlångt'], ['lang', 'långt'], ['tofsar', 'tofsar'], ['knut', 'knut'], ['sjal', 'sjal'], ['inget', 'inget hår']],
  farg: [['#2a1a14', 'svart'], ['#4a2a18', 'mörkbrunt'], ['#8a4f24', 'brunt'], ['#c4622d', 'rött'], ['#e5a93c', 'blont']],
  sjal: [['#8b6cc9', 'lila'], ['#33507f', 'mörkblå'], ['#e0453a', 'röd'], ['#f28c8c', 'rosa'], ['#2f8f6b', 'grön']],
  troja: SKJORTOR.map(([c, , namn]) => [c, namn]),
};
export const HJALP = [['glasogon', 'Glasögon'], ['horapparat', 'Hörapparat'], ['rullstol', 'Rullstol']];
const DELAR = ['hud', 'har', 'farg', 'troja'];

// A figure is five digits: skin, hair, colour, shirt, aids (1 glasses + 2 hearing aid + 4 wheelchair).
export const START = '10200';
export const tillKod = (v) => DELAR.map((d) => v[d]).join('') + HJALP.reduce((n, [h], i) => n + (v[h] ? 2 ** i : 0), 0);
export function franKod(kod) {
  if (!/^\d{5}$/.test(kod || '')) return null;
  const n = [...kod].map(Number);
  if (DELAR.some((d, i) => n[i] >= VAL[d].length) || n[4] > 7) return null;
  return { ...Object.fromEntries(DELAR.map((d, i) => [d, n[i]])), ...Object.fromEntries(HJALP.map(([h], i) => [h, Boolean(n[4] & (2 ** i))])) };
}
export const slumpad = (v, r = Math.random) => ({ ...v, ...Object.fromEntries(DELAR.map((d) => [d, Math.floor(r() * VAL[d].length)])) });
// What the drawings are asked for.
export const barnet = (v) => ({
  skin: VAL.hud[v.hud][0], har: VAL.har[v.har][0], hair: VAL[VAL.har[v.har][0] === 'sjal' ? 'sjal' : 'farg'][v.farg][0],
  shirt: SKJORTOR[v.troja][0], pants: SKJORTOR[v.troja][1], glasogon: v.glasogon, horapparat: v.horapparat, rullstol: v.rullstol,
});
export const figurKod = (hash) => { const k = /(?:^#|&)f=(\d{5})(?:&|$)/.exec(hash || '')?.[1]; return franKod(k) ? k : null; };

// ---- the figure in use: the one that came with a shared strip, otherwise the device's own
const NYCKEL = 'bildstod:figur', TOM = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"/>');
let egen = null, lanad = null, version = 0, ritning = null, hamtar = null, fel = false, klara = new Map();
const lyssnare = new Set();
const sag = () => { version += 1; lyssnare.forEach((l) => l()); };
const iBruk = () => lanad || egen;
if (typeof window !== 'undefined') {
  const las = () => { try { const k = localStorage.getItem(NYCKEL); return franKod(k) ? k : null; } catch { return null; } };
  egen = las();
  window.addEventListener('storage', (e) => { if (e.key === NYCKEL || e.key === null) { egen = las(); byt(); } });
}
function byt() { klara = new Map(); if (iBruk()) laddaRitning().catch(() => {}); sag(); }

export function laddaRitning() {
  fel = false;
  hamtar ||= import('./ritning.js').then((m) => { ritning = m; sag(); return m; }, (e) => { hamtar = null; fel = true; sag(); throw e; });
  return hamtar;
}
export const lasEgen = () => egen;
export const arLanad = () => Boolean(lanad);
export const kodIBruk = iBruk;
export function sparaEgen(kod) {
  egen = kod; lanad = null;
  try { if (kod) localStorage.setItem(NYCKEL, kod); else localStorage.removeItem(NYCKEL); } catch { /* private mode: it lasts until the page is closed */ }
  byt();
}
// A strip was opened from a link: its figure is used until the page is loaded anew. Without one, the device's own.
export function lana(kod) { if (kod !== lanad) { lanad = kod; byt(); } }

const somAdress = (svg) => 'data:image/svg+xml,' + encodeURIComponent(svg);
export const ritad = (id, v) => { const s = ritning?.rita(id, barnet(v)); return s ? somAdress(s) : null; };
export const huvudet = (v) => (ritning ? somAdress(ritning.ansikte(barnet(v))) : TOM);

// The address of the picture with the child in it. null: use the bank's own (no figure, or no child in the picture).
export function egenBild(id) {
  const kod = iBruk();
  if (!kod || fel) return null;
  if (!ritning) { laddaRitning().catch(() => {}); return TOM; } // never another child first and then this one
  if (!klara.has(id)) klara.set(id, ritad(id, franKod(kod)));
  return klara.get(id);
}
export const useFigur = () => useSyncExternalStore((l) => { lyssnare.add(l); return () => lyssnare.delete(l); }, () => version, () => 0);
