// Where things are: always the same red ball and the same brown box, so only the place differs. Then numbers and colours.
import * as K from './kit.mjs';
const { F, INK, ci, st, sh, fl, rr, at } = K;
import { barn, armen, blek, nacke, pek, ogon, kinder } from './delar.mjs';

const VIT = '#fff', mark = K.golv(280, 10, 290);
const boll = (x, y, r = 50) => ci(x, y, r, F.rod) + st(`M${x - r * .8} ${y - r * .35} Q${x} ${y + r * .25} ${x + r * .8} ${y - r * .35}`, VIT, r > 90 ? 16 : r > 34 ? 9 : 6);
// The box: a front w × h with its foot at y, the lid seen a little from above, a strip of tape.
const lada = (x, y, w = 156, h = 110, t = 34) => { const v = x - w / 2, u = y - h, a = Math.min(14, w / 9); return sh(`M${v} ${u} L${v + 22} ${u - t} H${v + w - 22} L${v + w} ${u}Z`, F.ljus) + rr(v, u, w, h, 5, F.tra) + fl(`M${x - a} ${u - t + 4} H${x + a} V${u + 34} H${x - a}Z`, F.gradde) + st(`M${v} ${u} H${v + w}`); };
const yta = fl('M10 196 H290 V276 Q290 288 278 288 H22 Q10 288 10 276Z', F.gradde) + st('M10 196 H290', INK, 6); // the floor as a surface, where behind and in front must show

// The house is cut open; outside is the sun. The half the word means is in colour.
const rum = rr(20, 110, 160, 170, 4, F.gradde) + K.fonster(34, 134, 34, 40) + sh('M8 116 L100 22 L192 116Z', F.rod);
const utomhus = K.solen(244, 58, 24);
const inneute = (inne) => (p) => (inne ? blek(utomhus + K.trad(242, 280, .72)) + rum + barn(p, 118, .64, () => ({ face: 'glad' })) : blek(rum) + utomhus + barn(p, 240, .66, (q) => ({ face: 'skrattar', h: [q(272, 206), q(282, 180)] }))) + mark;

// The same child, seen from behind, and the same house: next to it, or at the end of a long road.
const husval = (x, y, s) => K.hus(x, y, s) + (s > .6 ? rr(x - 22, y - 74, 44, 74, 5, F.sjo) + ci(x + 11, y - 34, 4, F.sol, 4) : fl(`M${x - 6} ${y - 22} h12 v20 h-12Z`, F.sjo));
const bakifran = (p, hand, v) => barn(p, 76, .8, () => ({ h: null })) + at(76, 272 - .8 * (272 - (p.kotte ? 150 : 104)), 1, nacke(0, 0, p, .8 * (p.har === 'tofsar' ? .85 : 1))) + armen(p, 76, .8, [98, 198], [122, 196], hand, { handen: v == null }) + (v == null ? '' : pek(p, hand[0], hand[1], v, 34));

// Up on one side of the stairs, down on the other.
const trappa = sh('M8 280 V246 H60 V210 H112 V174 H188 V210 H240 V246 H292 V280Z', F.tra) + st('M60 246 H240 M112 210 H188', INK, 6);
const uppat = (p) => at(0, -62, 1, barn(p, 88, .62, () => ({ inre: ogon(9, -6) + kinder(5) + st('M-6 24 Q8 38 22 24', INK, 6.5), lut: -9, hoft: [146, 220], vb: [[128, 280], [92, 318]], hb: [[186, 218], [184, 262]], tar: [1, 1], v: [[104, 206], [96, 232]], h: [[196, 190], [212, 164]] })));
const nedat = (p) => at(0, -62, 1, barn(p, 212, .62, () => ({ inre: ogon(9, 11) + kinder(5) + st('M-4 33 Q9 43 20 33', INK, 6.5), lut: 9, hoft: [152, 220], vb: [[124, 246], [108, 262]], hb: [[180, 256], [198, 318]], tar: [1, 1], v: [[106, 194], [90, 214]], h: [[196, 200], [216, 220]] })));

const prickar = { 1: [[150, 150]], 2: [[82, 82], [218, 218]], 3: [[62, 62], [150, 150], [238, 238]], 4: [[80, 80], [220, 80], [80, 220], [220, 220]], 5: [[62, 62], [238, 62], [150, 150], [62, 238], [238, 238]], 6: [[88, 54], [212, 54], [88, 150], [212, 150], [88, 246], [212, 246]],
  7: [[60, 56], [240, 56], [60, 150], [150, 150], [240, 150], [60, 244], [240, 244]], 8: [[96, 45], [204, 45], [96, 115], [204, 115], [96, 185], [204, 185], [96, 255], [204, 255]], 9: [[54, 54], [150, 54], [246, 54], [54, 150], [150, 150], [246, 150], [54, 246], [150, 246], [246, 246]], 10: [0, 150].flatMap((y) => [[60, 36 + y], [240, 36 + y], [150, 75 + y], [60, 114 + y], [240, 114 + y]]) }; // as on dice; ten is two fives
const antal = (n, r) => prickar[n].map(([x, y]) => boll(x, y, r)).join('');

// a stroke of paint on a sheet, as the eight colours in 22-hogtid
const farg = (c, ljus) => { const d = 'M70 94 L218 70 L82 154 L220 136 L84 220 L190 212', e = 'M184 192 L246 186 M184 212 L232 208 M184 229 L250 225';
  return rr(14, 14, 272, 272, 26, F.stal) + st(d, INK, 64) + st(e, INK, 27) + st(d, c, 48) + st(e, c, 11) + st('M88 82 L190 65 M124 142 L200 132 M122 210 L186 205', ljus, 7); };

export const B = {
  langt_bort: (p) => fl('M10 150 Q150 108 290 150 V276 Q290 288 278 288 H22 Q10 288 10 276Z', F.blad) + sh('M118 288 C150 250 288 246 262 210 C236 184 150 186 176 160 Q186 148 206 142 H216 Q206 152 202 164 C200 180 288 172 292 212 C294 250 226 256 218 288Z', F.ljus, 6) + st('M10 150 Q150 108 290 150', INK, 7) + husval(212, 140, .34) + bakifran(p, [138, 170], -38),
  nara_ord: (p) => blek(fl('M10 150 Q150 108 290 150 V276 Q290 288 278 288 H22 Q10 288 10 276Z', F.blad) + st('M10 150 Q150 108 290 150', INK, 7) + husval(166, 126, .34)) + husval(218, 272, .8) + bakifran(p, [152, 206]),
  inuti: sh('M66 142 L88 104 H212 L234 142Z', F.brun) + boll(150, 122, 64) + sh('M66 142 L20 122 L42 88 L88 104Z', F.ljus) + sh('M234 142 L280 122 L258 88 L212 104Z', F.ljus) + rr(66, 142, 168, 138, 5, F.tra) + fl('M136 146 H164 V182 H136Z', F.gradde),
  ovanpa: mark + lada(150, 280) + boll(150, 102, 56),
  under: K.golv(284, 10, 290) + boll(150, 216, 62) + K.bord(92, 14, 286),
  bredvid: mark + lada(94, 280) + boll(236, 228, 48),
  bakom: yta + boll(212, 170, 58) + lada(122, 276, 170, 116),
  framfor: yta + lada(150, 236, 180, 124) + boll(150, 230, 52),
  mellan: mark + lada(52, 280, 88, 116, 26) + lada(248, 280, 88, 116, 26) + boll(150, 230, 46),
  ovanfor: mark + lada(150, 280, 156, 96) + boll(150, 64, 50),
  inne: inneute(true), ute: inneute(false),
  upp: (p) => trappa + blek(nedat(p)) + uppat(p), ner: (p) => trappa + blek(uppat(p)) + nedat(p),
  antal_1: antal(1, 100), antal_2: antal(2, 66), antal_3: antal(3, 52), antal_4: antal(4, 60), antal_5: antal(5, 52), antal_6: antal(6, 43), antal_7: antal(7, 41), antal_8: antal(8, 33), antal_9: antal(9, 41), antal_10: antal(10, 26),
  rosa: farg('#f59ab5', '#fbd3df'), brun: farg(F.brun, F.tra), gra: farg(F.gra, F.stal), turkos: farg('#2bb5b0', '#8fdcd8'),
};
