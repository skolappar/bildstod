// The words of the ready-made strips are recorded as whole phrases ("Gå på toaletten"), so the
// strip is read as it is written. The file's name is made from the phrase itself.
import { MALLAR } from './mallar.js';

export const frasNamn = (text) => String(text || '').trim().toLowerCase()
  .replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/é/g, 'e').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = (t) => String(t || '').trim().toLowerCase();
export const FRASER = new Map(MALLAR.flatMap((m) => m.s.map(([, text]) => [norm(text), text])));
export const harFras = (text) => FRASER.has(norm(text));
