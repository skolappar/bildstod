// Opposites. Both sides are always there, in the same place; the one the word means is in colour, the other washed out.
import * as K from './kit.mjs';
const { figur, arm, F, INK, ci, el, st, sh, fl, rr, ror, at } = K;
import { MUN, ogon, oro, kinder, barn, armen, pek, blek } from './delar.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as DJUR2 } from './30-djur2.mjs';

const VIT = '#fff', golv = K.golv(280, 10, 290);
const par = (a, b) => [blek(b) + a, blek(a) + b];                                             // [a is meant, b is meant]
const barnpar = (a, b) => [(p) => golv + blek(b(p)) + a(p), (p) => golv + blek(a(p)) + b(p)]; // the same with children, on one floor
const linje = (k, i) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`); // a drawing made small keeps its line

// ---- things
const badboll = (x, y, r) => ci(x, y, r, F.rod) + st(`M${x - r * .8} ${y - r * .35} Q${x} ${y + r * .25} ${x + r * .8} ${y - r * .35}`, VIT, r > 50 ? 16 : 7);
const penna = (y, x2, c) => sh(`M14 ${y} L72 ${y - 30} V${y + 30}Z`, F.ljus) + sh(`M14 ${y} L36 ${y - 11} Q42 ${y} 36 ${y + 11}Z`, INK, 6) + rr(72, y - 30, x2 - 110, 60, 4, c) + st(`M72 ${y - 10} H${x2 - 38} M72 ${y + 10} H${x2 - 38}`, INK, 5) + rr(x2 - 38, y - 30, 16, 60, 2, F.stal) + sh(`M${x2 - 22} ${y - 28} H${x2 - 8} Q${x2 + 8} ${y - 28} ${x2 + 8} ${y} Q${x2 + 8} ${y + 28} ${x2 - 8} ${y + 28} H${x2 - 22}Z`, F.ros);
const torn = (x, farger, w = 108, h = 51) => farger.map((c, i) => rr(x - w / 2, 278 - h * (i + 1), w, h, 9, c)).join('');
const stearin = (x, w) => st(`M${x} 110 V92`, INK, 7) + sh(`M${x} 22 Q${x - 30} 62 ${x - 20} 82 Q${x} 100 ${x + 20} 82 Q${x + 30} 62 ${x} 22Z`, F.sol) + rr(x - w / 2, 110, w, 166, Math.min(14, w / 3), F.rod) + (w > 60 ? st(`M${x - w / 2 + 24} 138 V214`, F.ros, 11) : '');
const dricka = (x, full) => at(x, 150, 1, sh('M-60 -124 L-46 112 Q-44 126 -32 126 H32 Q44 126 46 112 L60 -124Z', VIT) + (full ? fl('M-56 -92 L-43 110 Q-42 122 -32 122 H32 Q42 122 43 110 L56 -92Z', F.orange) + st('M-57 -92 H57', INK, 6) + st('M-36 -66 L-29 40', '#fbc088', 9) : st('M-36 -88 L-28 34', F.is, 10)) + st('M-60 -124 L-46 112 Q-44 126 -32 126 H32 Q44 126 46 112 L60 -124Z'));
const stenen = (x, y, s = 1) => at(x, y, s, sh('M-60 0 C-70 -30 -54 -58 -30 -70 C-6 -84 34 -76 48 -50 C62 -30 66 -14 58 0Z', F.gra) + st('M-38 -36 Q-30 -52 -14 -56', F.stal, 9) + st('M22 -44 L32 -32 L26 -18', INK, 5));
const fjader = (x, y, r, s = 1) => at(x, y, s, st('M0 14 V-8', INK, 7) + sh('M0 0 C-16 -4 -24 -22 -23 -38 L-13 -36 L-23 -48 C-20 -72 -4 -88 20 -92 C30 -74 30 -56 25 -42 L14 -42 L22 -32 C18 -14 10 -4 0 0Z', F.sjo, 7) + st('M0 -6 Q0 -44 11 -70', VIT, 5), r);
const trojan = (x, y, s, pa = '') => at(x, y, s, linje(1 / s, ror('M-56 -70 L-86 -8', VIT, 34) + ror('M56 -70 L86 -8', VIT, 34) + el(0, -102, 38, 13, MUN, 6) + sh('M-40 -100 Q-70 -94 -76 -68 L-72 106 Q-72 118 -60 118 H60 Q72 118 72 106 L76 -68 Q70 -94 40 -100 Q0 -58 -40 -100Z', VIT)) + pa);
const lera = 'M-34 -34 C-14 -56 8 -40 14 -26 C38 -34 44 -6 26 4 C34 26 4 36 -8 20 C-30 34 -48 10 -34 -4 C-52 -10 -48 -32 -34 -34Z';
const blank = (x, y, s = 1) => at(x, y, s, sh('M0 -24 Q4 -4 24 0 Q4 4 0 24 Q-4 4 -24 0 Q-4 -4 0 -24Z', F.sol, 6)); // it shines
const mugg = (x, trasig) => at(x, 156, 1, (trasig ? st('M50 -30 L66 -36 M48 36 L62 42', INK, 24) + st('M50 -30 L66 -36 M48 36 L62 42', F.rav, 11) : ror('M46 -32 H58 Q84 -32 84 2 Q84 38 46 38', F.rav, 13))
  + (trasig ? sh('M-56 -74 L-26 -74 L-14 -44 L8 -58 L20 -30 L34 -52 L56 -44 V52 Q56 78 32 78 H-32 Q-56 78 -56 52Z', F.rav) + st('M-14 -44 L-22 -12 L-4 8 L-14 36 M20 -30 L30 2 L18 20', INK, 6) : rr(-56, -74, 112, 152, 26, F.rav) + el(0, -70, 56, 17, VIT) + st('M-34 -34 V24', '#fbc088', 9)));
const sko = (c, sula, bak = '', pa = '') => bak + sh('M-72 38 V-42 Q-72 -56 -58 -54 Q-32 -46 -10 -56 Q0 -58 4 -46 Q16 -18 48 -10 Q78 -2 78 38Z', c) + sula + pa;

// ---- the pairs
const [stor, liten] = par(badboll(108, 172, 98), badboll(252, 242, 30));
const [lang, kort] = par(penna(84, 280, F.sol), at(0, 0, 1, penna(214, 146, F.sol)));
const [hog, lag] = par(torn(80, [F.sjo, F.sol, F.rod, F.blad, F.lila]), torn(220, [F.sjo]));
const [tjock, smal] = par(stearin(104, 132), stearin(244, 32));
const [full, tom] = par(dricka(80, true), dricka(220, false));
const [snabb, langsam] = par(at(106, -2, .61, linje(1.35, DJUR2.hare)) + K.fart('M20 62 H100 M10 92 H84 M20 122 H100'), at(8, 148, .56, linje(1.45, DJUR.snigel)));
const [trasig, hel] = par(mugg(66, true) + at(50, 256, 1, sh('M-30 14 L-14 -10 L14 12Z', F.rav, 7)) + ror('M94 256 Q122 238 120 268', F.rav, 9), mugg(196, false));
const [smutsig, ren] = par(trojan(87, 168, .7, linje(1, at(-26, -14, 1, fl(lera, F.brun)) + at(22, 56, 1.05, fl(lera, F.brun), 100) + at(38, 2, .5, fl(lera, F.brun)) + ci(36, -30, 9, F.brun, 0) + ci(-42, 78, 9, F.brun, 0))), trojan(213, 168, .7) + blank(264, 44) + blank(196, 38, .8));

const barnTung = (p) => barn(p, 78, .8, (q) => ({ hals: q(78, 198), hoft: q(78, 232), hs: .92, inre: st('M-39 -5 L-17 4 L-39 13 M39 -5 L17 4 L39 13', INK, 6.5) + oro() + rr(-17, 22, 34, 18, 7, VIT, 6) + st('M-14 31 H14', INK, 4), v: null, h: null, vb: [q(36, 240), q(44, 270)], hb: [q(120, 240), q(112, 270)] }))
  + stenen(78, 276, .98) + armen(p, 78, .8, [56, 210], [18, 228], [20, 254]) + armen(p, 78, .8, [100, 210], [138, 228], [136, 254]) + K.droppe(22, 92, .9) + K.droppe(134, 92, .9);
const barnLatt = (p) => barn(p, 212, .74, () => ({ face: 'skrattar', blick: 5, hs: .92, h: null })) + `<g transform="translate(272 108) scale(-1 1)">${fjader(0, 0, 8, .98)}</g>` + armen(p, 212, .74, [232, 206], [280, 188], [272, 128]);
const [tung, latt] = barnpar(barnTung, barnLatt);

const barnVat = (p) => el(78, 274, 70, 13, F.is, 6) + barn(p, 78, .8, (q) => ({ face: 'ledsen', v: [q(36, 222), q(26, 240)], h: [q(120, 222), q(130, 240)] })) + [[22, 70], [134, 70], [78, 34], [16, 118], [140, 120], [24, 258], [132, 258]].map(([x, y]) => K.droppe(x, y, .95)).join('');
const barnTorr = (p) => barn(p, 224, .8, () => ({ face: 'glad' }));
const [vat, torr] = barnpar(barnVat, barnTorr);

// The same hand on a stone and on a pillow: the stone stays as it is, the pillow gives way.
const handen = (p, x, y) => ror(`M${x} -20 V${y - 76}`, p.shirt, 30) + at(x, y, 1, sh('M-20 -66 C-34 -50 -34 -22 -30 -8 Q-24 2 -16 -6 Q-8 4 0 -4 Q8 4 16 -6 Q24 2 30 -8 L30 -24 Q44 -20 46 -34 Q44 -48 28 -52 L20 -66Z', p.skin) + st('M-15 -8 V-26 M0 -6 V-26 M15 -8 V-26', INK, 5));
const harda = (p) => stenen(76, 276, 1.08) + handen(p, 78, 194) + K.fart('M22 172 L32 184 M136 170 L126 182');
const mjuka = (p) => sh('M158 214 Q152 196 168 192 Q190 184 196 206 Q206 236 222 236 Q240 236 248 206 Q254 184 276 192 Q292 196 286 214 Q292 240 284 262 Q286 282 266 278 Q222 270 178 278 Q156 282 160 262 Q152 240 158 214Z', F.rosa) + handen(p, 222, 236);
const [hard, mjuk] = barnpar(harda, mjuka);

const nySko = sko(F.rod, sh('M44 38 Q44 2 58 -7 Q78 2 78 38Z', VIT) + rr(-80, 34, 164, 22, 10, VIT) + st('M-2 -30 L18 -42 M10 -12 L30 -26', INK, 16) + st('M-2 -30 L18 -42 M10 -12 L30 -26', VIT, 6) + st('M-52 -30 V6', F.ros, 9));
const gammalSko = sko(F.tra, sh('M48 38 Q40 10 56 -5 Q76 4 78 30Z', F.sjo, 7) + ci(62, 17, 6, INK, 0) + sh('M-80 34 H40 L84 52 L74 62 L30 56 H-70 Q-80 56 -80 46Z', F.gra) + st('M-2 -30 L18 -42 Q34 -58 40 -40 M10 -12 L26 -22', INK, 7) + rr(-54, -20, 34, 32, 4, F.ljus, 6) + st('M-60 -10 H-50 M-60 4 H-50 M-24 -10 H-14 M-24 4 H-14 M-44 -26 V-16 M-30 -26 V-16', INK, 4));
const [ny, gammal] = par(at(156, 80, 1.12, nySko) + blank(270, 40, 1) + blank(34, 58, .8), at(150, 220, 1.12, gammalSko));

export const B = {
  stor, liten, lang, kort_langd: kort, hog, lag, tjock, smal, full, tom, tung, latt, snabb, langsam, hard, mjuk, vat, torr, ren, smutsig, trasig, hel, ny, gammal,
  hal_golv: (p) => el(150, 262, 140, 30, F.is) + st('M40 262 H86 M214 270 H262', VIT, 8) + figur(p, { hals: [112, 146], hoft: [146, 198], huvud: [92, 88], hs: .9, lut: -16, face: 'radd', v: [[62, 172], [28, 146]], h: [[160, 128], [186, 92]], vb: [[186, 216], [216, 254]], hb: [[196, 182], [238, 158]], tar: [1, 1] }) + K.fart('M250 116 Q270 124 274 146 M156 246 H188'),
};
