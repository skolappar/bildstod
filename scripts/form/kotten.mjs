// node scripts/form/kotten.mjs – Kotten as the one who talks and listens (public/kotten/*.svg), for "Prata med Kotten".
import { mkdirSync, writeFileSync } from 'node:fs';
import { ci, figur, INK, KOTTEN as K, kort, st, svg } from './kit.mjs';
const hals = [150, 168], hoft = [150, 226], ben = { vb: [[136, 248], [134, 268]], hb: [[164, 248], [166, 268]] };
const k = (o) => figur(K, { hals, hoft, ...ben, ...o });
export const KOTTAR = {
  hej: k({ face: 'glad', h: [[238, 150], [250, 104]] }) + st('M268 62 Q282 76 282 96 M226 58 Q218 66 216 78', INK, 6),
  lyssnar: k({ face: 'lugn', lut: 6, bakom: 'v', h: [[254, 164], [226, 118]] }) + st('M262 74 Q276 92 266 114 M280 60 Q300 90 286 126', INK, 6),
  tanker: k({ face: 'lugn', blick: 7, bakom: 'v', h: [[228, 214], [178, 196]] }) + ci(236, 72, 7, INK, 0) + ci(260, 72, 7, INK, 0) + ci(284, 72, 7, INK, 0),
  pratar: k({ face: 'skrattar', v: [[62, 168], [44, 136]], h: [[238, 168], [256, 136]] }),
  lugn: k({ face: 'lugn', bakom: '', v: [[72, 214], [122, 204]], h: [[228, 214], [178, 204]] }),
  klar: k({ face: 'glad', v: [[62, 130], [52, 84]], h: [[238, 130], [248, 84]] }),
};
if (import.meta.url === `file://${process.argv[1]}`) {
  const mapp = new URL('../../public/kotten/', import.meta.url).pathname;
  mkdirSync(mapp, { recursive: true });
  for (const [n, i] of Object.entries(KOTTAR)) writeFileSync(`${mapp}${n}.svg`, kort(svg(i)));
}
