// Shapes, arrows and lines: one large plain form per picture, in the blue of 22-hogtid when no colour is named.
import * as K from './kit.mjs';
import { blek } from './delar.mjs';
const { F, INK, st, sh, fl, ci, rr, at } = K, VIT = '#fff', FORM = F.sjo;

const runt = (n, r, x = 150, y = 150, v0 = 0, r2 = r) => Array.from({ length: n }, (_, i) => { const v = (v0 + i * 360 / n) * Math.PI / 180, q = i % 2 ? r2 : r; return [+(x + q * Math.cos(v)).toFixed(1), +(y + q * Math.sin(v)).toFixed(1)]; });
const mang = (p, c) => sh('M' + p.map((q) => q.join(' ')).join(' L') + 'Z', c);
const tresida = (c) => sh('M150 30 L282 258 H18Z', c);
const kvadrat = (c) => rr(30, 30, 240, 240, 6, c);
const pilen = (v) => at(150, 150, 1, sh('M-128 -36 H16 V-104 L132 0 L16 104 V36 H-128Z', F.rav), v);   // longer than the arrow of 22-hogtid
const streck = (d, w = 26) => st(d, INK, w + 14) + st(d, FORM, w);
const cirklar = (stor, liten) => stor(ci(110, 134, 98, FORM)) + liten(ci(246, 236, 34, FORM)), hel = (i) => i;

export const B = {
  romb: sh('M150 16 L250 150 L150 284 L50 150Z', FORM),
  attahorning: mang(runt(8, 138, 150, 150, 22.5), FORM),
  ratblock: sh('M14 136 L80 66 H286 L220 136Z', F.is) + sh('M220 136 L286 66 V174 L220 244Z', FORM) + fl('M220 136 L286 66 V174 L220 244Z', F.natt, .35) + st('M220 136 L286 66 V174 L220 244Z') + rr(14, 136, 206, 108, 4, FORM),
  pil_uppat: pilen(-90), pil_nedat: pilen(90), pil_at_hoger: pilen(0), pil_at_vanster: pilen(180),
  sicksacklinje: streck('M22 202 L64 98 L107 202 L150 98 L193 202 L236 98 L278 202', 13),
  diagonal: blek(rr(26, 26, 248, 248, 6, F.is)) + st('M32 268 L268 32', INK, 33) + st('M32 268 L268 32', F.rod, 19),
  gron_triangel: tresida(F.blad), rod_triangel: tresida(F.rod), bla_triangel: tresida(FORM),
  streckad_linje: [0, 1, 2, 3].map((i) => rr(10 + i * 76, 138, 52, 24, 6, FORM, 0)).join(''),
  prickar: [0, 1, 2, 3, 4].map((r) => (r % 2 ? [75, 150, 225] : [38, 112, 188, 262]).map((x) => ci(x, 38 + r * 56, 21, F.rod, 7)).join('')).join(''),
  droppform: sh('M150 16 C172 74 244 128 244 190 A94 94 0 0 1 56 190 C56 128 128 74 150 16Z', F.lila),
  kors: sh('M104 20 H196 V104 H280 V196 H196 V280 H104 V196 H20 V104 H104Z', FORM),
  gul_cirkel: ci(150, 150, 128, F.sol), rod_cirkel: ci(150, 150, 128, F.rod),
  bla_kvadrat: kvadrat(FORM), gron_kvadrat: kvadrat(F.blad),
  tre_fjardedelar: at(162, 138, 1, blek(sh('M0 0 V-124 A124 124 0 0 1 124 0Z', VIT))) + at(144, 156, 1, sh('M0 0 H124 A124 124 0 1 1 0 -124Z', FORM) + st('M0 0 V124 M0 0 H-124')),
  gul_stjarna: mang(runt(10, 142, 150, 162, -90, 62), F.sol),
  rott_hjarta: at(150, 150, 1, sh('M0 124 C-206 -14 -134 -152 -46 -130 Q-10 -118 0 -78 Q10 -118 46 -130 C134 -152 206 -14 0 124Z', F.rod)),   // the heart of 22-hogtid
  stor_cirkel: cirklar(hel, blek), liten_cirkel: cirklar(blek, hel),
};
