// Every screen has an address. One reading of an address, shared by the app and the server.
import { MALLAR } from './mallar.js';
import { ARTIKLAR } from './artiklar.js';
import { KATEGORIER } from './kategorier.js';

const FASTA = { '': 'hem', remsa: 'remsa', kotten: 'kotten', visa: 'visa', prata: 'prata', figur: 'figur', bildschema: 'mallar', bibliotek: 'bibliotek', guide: 'guide', spel: 'spel', ark: 'ark', agenter: 'agenter', om: 'om', testa: 'testa', bedom: 'bedom' };

// path: without the app's base, "/bildschema/morgonrutin". An unknown address is { view: 'saknas' }.
export function vag(path) {
  const [forsta = '', id, ...rest] = path.replace(/^\/|\/$/g, '').split('/');
  if (rest.length) return { view: 'saknas' };
  if (id === undefined) return { view: Object.hasOwn(FASTA, forsta) ? FASTA[forsta] : 'saknas' };
  if (forsta === 'bild' && /^[a-z0-9_]+$/.test(id)) return { view: 'bild', id };
  if (forsta === 'bildschema' && MALLAR.some((m) => m.id === id)) return { view: 'mall', id };
  if (forsta === 'guide' && ARTIKLAR.some((a) => a.id === id)) return { view: 'artikel', id };
  if (forsta === 'bibliotek' && KATEGORIER.some(([k]) => k === id)) return { view: 'bibliotek', kategori: id };
  return { view: 'saknas' };
}
