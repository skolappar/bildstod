// Opposites: how food is and tastes, how things and animals are. The one the word means is large and in colour, its opposite small and pale.
import * as K from './kit.mjs';
import { nar, nh, barn, armen, tofs, blek, inte, blund, ogon, kinder, MUN } from './delar.mjs';
import { stor } from './42-verb1.mjs';
import { B as MAT } from './6-mat.mjs';
import { B as DJUR } from './7-djur.mjs';
const { figur, F, INK, BARN, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

const golv = K.golv(280, 10, 290);
const prick = (l, c = INK, w = 7) => st(l.map(([x, y]) => `M${x} ${y} h.1`).join(' '), c, w);
const anga = (x, y) => st(`M${x} ${y} q-12 -12 0 -24 q12 -12 0 -24`, INK, 7);
const glimt = (x, y, s = 1, c = F.sol) => at(x, y, s, sh('M0 -24 Q4 -4 24 0 Q4 4 0 24 Q-4 4 -24 0 Q-4 -4 0 -24Z', c, 6));   // it shines, as in 40-motsats
const duo = (a, b, A = [0, 48, .84], B = [156, 0, .46]) => blek(stor(B[0], B[1], B[2], b)) + stor(A[0], A[1], A[2], a);             // the meant one large in front, the other pale behind it, both drawn on 300 × 300
const par = (a, b) => [blek(b) + a, blek(a) + b];                                             // [a is meant, b is meant]
const barnpar = (a, b) => [(p) => golv + blek(b(p)) + a(p), (p) => golv + blek(a(p)) + b(p)];
const eld = (x, y, s, r = 0) => stor(x, y, s, sh('M0 0 C-40 0 -46 -36 -26 -58 C-22 -48 -16 -46 -12 -48 C-18 -74 -2 -92 12 -100 C10 -76 40 -62 38 -30 C38 -10 24 0 0 0Z', F.rav) + sh('M2 -4 C-18 -4 -20 -24 -4 -44 C2 -32 20 -30 18 -16 C17 -8 12 -4 2 -4Z', F.sol, 6), r);
const flinga = (x, y, r = 14, c = VIT) => st([0, 60, 120].map((v) => { const a = v * Math.PI / 180 + Math.PI / 6, q = Math.cos(a) * r, s = Math.sin(a) * r; return `M${(x - q).toFixed(1)} ${(y - s).toFixed(1)} L${(x + q).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(' '), c, 6);

const W0 = 8, stj0 = (x, y, r, o) => fl(`M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0Z`, F.sol, o);   // a halo

// ---- food
const flackar = prick([[84, 150], [112, 192], [156, 222], [198, 236]], F.bark, 8) + prick([[104, 160], [140, 200]], F.bark, 6);
const gul = MAT.banan + flackar, gron = MAT.banan.replaceAll(F.sol, F.blad).replaceAll(F.tra, F.tall).replaceAll(F.brun, F.tall);
const KOTT = 'M44 176 C32 132 66 92 116 92 C150 74 206 76 232 112 C262 142 254 196 218 212 C184 236 142 218 112 230 C74 238 46 214 44 176Z', KOTT2 = 'M60 172 C52 140 78 110 118 108 C152 92 198 94 218 124 C240 148 234 182 206 196 C178 214 140 200 110 212 C84 218 62 202 60 172Z';   // the steak of 70-mat4
const raKott = rr(8, 46, 284, 214, 26, F.tra) + ci(266, 74, 9, F.gradde, 6) + sh(KOTT, F.gradde) + sh(KOTT2, F.rod, 5) + st('M84 150 Q104 134 120 146 M112 190 Q132 172 150 184 M150 122 Q166 142 188 132 M182 176 Q196 158 212 160 M132 156 h10', F.rosa, 8);
const stekt = ror('M232 226 L290 284', F.brun, 24) + ci(150, 154, 136, F.natt) + ci(150, 154, 112, F.gra, 6) + sh(KOTT, F.brun) + sh(KOTT2, F.bark, 0) + st('M84 130 L150 208 M118 108 L192 196 M160 98 L222 170 M206 108 L112 206 M158 100 L70 184', F.brun, 9) + [[78, 76], [230, 84], [118, 252], [196, 246]].map(([x, y]) => ci(x, y, 7, F.sol, 5)).join('');

const jordgubbe = (x, y, s = 1) => stor(x, y, s, sh('M0 78 C-34 68 -72 14 -64 -26 C-58 -56 -20 -60 0 -46 C20 -60 58 -56 64 -26 C72 14 34 68 0 78Z', F.rod) + [[-38, -8], [0, -2], [38, -8], [-22, 22], [22, 22], [0, 48]].map(([a, b]) => el(a, b, 4.5, 7, F.sol, 0)).join('') + sh('M0 -50 Q-22 -72 -50 -56 Q-44 -34 -22 -36 Q-14 -20 0 -18 Q14 -20 22 -36 Q44 -34 50 -56 Q22 -72 0 -50Z', F.blad, 7));

// ---- a mouth that tastes: the face with its tongue out at what it tastes. inre is in the head's own coordinates
const smak = (p, inre, pa, o = {}) => { const s = tofs(p) ? .78 : .92; return at(...(tofs(p) ? [-4, 58] : [-26, 6]), s, nar(p, 'ingen', inre, o)) + pa; };
const TUNG = (x, y, l = 34, r = 0) => at(x, y, 1, sh(`M-13 0 H13 V${l - 12} Q13 ${l} 0 ${l} Q-13 ${l} -13 ${l - 12}Z`, F.ros, 5.5) + st(`M0 4 V${l - 14}`, MUN, 4), r);
const KNIP = st('M-39 -7 L-17 3 L-39 12 M39 -7 L17 3 L39 12', INK, 6.5);                       // eyes pressed shut
const socker = (x, y, s = 1, r = 0) => at(x, y, s, sh('M0 -30 L30 -16 L0 -2 L-30 -16Z', VIT, 7) + sh('M-30 -16 L0 -2 V32 L-30 16Z', VIT, 7) + sh('M30 -16 L0 -2 V32 L30 16Z', F.stal, 7), r);   // the lump of 52-mat2
const klubban = (x, y, r = 46) => ror(`M${x} ${y + r} V330`, VIT, 5) + ci(x, y, r, F.rosa) + st('M' + Array.from({ length: 50 }, (_, i) => { const v = i / 49 * 2.4 * 2 * Math.PI, q = 3 + (r - 13) * i / 49; return `${(x + q * Math.cos(v)).toFixed(1)} ${(y + q * Math.sin(v)).toFixed(1)}`; }).join(' L'), F.rod, 8);

const klyfta = (x, y, s, r) => at(x, y, s, ci(0, 0, 50, F.sol) + ci(0, 0, 39, F.gradde, 0) + [0, 1, 2, 3, 4, 5].map((i) => at(0, 0, 1, fl('M0 -5 L-14 -29 Q0 -39 14 -29Z', F.sol), i * 60)).join(''), r);
const KNUT = 'M36 44 C22 14 -4 6 -10 -26 C-16 -62 -66 -58 -66 -12 C-66 28 -32 54 0 54 C32 54 66 28 66 -12 C66 -58 16 -62 10 -26 C4 6 -22 14 -36 44', kringla = (x, y, s = 1, r = 0) => at(x, y, s, st(KNUT, INK, 26) + st(KNUT, F.bark, 13) + [[-58, -34], [58, -34], [-34, -52], [34, -52], [-64, 4], [64, 6], [-46, 34], [48, 34], [-12, 54], [16, 53], [-20, 20], [22, 18], [0, -2]].map(([a, b], i) => at(a, b, 1, rr(-5, -5, 10, 10, 2, VIT, 4), i * 37)).join(''), r);   // a pretzel with coarse salt
const salt = (l) => l.map(([x, y]) => at(x, y, 1, rr(-5.5, -5.5, 11, 11, 2.5, VIT, 5), (x * 7 + y * 3) % 90)).join('');
const saltkar = (x, y, s, r) => at(x, y, s, sh('M-38 -16 H38 L48 82 Q48 98 32 98 H-32 Q-48 98 -48 82Z', F.is) + fl('M-37 10 H37 L43 80 Q43 93 31 93 H-31 Q-43 93 -43 80Z', VIT) + st('M-39 10 H39', INK, 5) + sh('M-40 -16 Q-42 -64 0 -64 Q42 -64 40 -16Z', F.stal) + prick([[-20, -36], [0, -48], [20, -36], [0, -30]], INK, 10), r);   // as in 52-mat2

// ---- a T-shirt, smooth or creased
const slat = sh('M104 44 Q150 78 196 44 L276 86 L248 144 L218 130 V262 Q218 274 206 274 H94 Q82 274 82 262 V130 L52 144 L24 86Z', F.sjo) + st('M104 44 Q150 78 196 44', INK, 20) + st('M106 45 Q150 78 194 45', F.natt, 7);
const veckad = sh('M104 44 Q150 78 196 44 Q214 64 238 58 Q258 78 282 90 Q264 104 264 118 Q250 126 248 146 Q234 130 216 134 Q226 152 217 170 Q208 186 219 204 Q228 222 216 238 Q214 256 222 272 Q204 280 190 270 Q170 284 150 272 Q132 266 116 278 Q98 268 78 274 Q86 256 80 238 Q72 220 82 202 Q92 186 82 168 Q74 152 84 134 Q66 130 52 146 Q50 126 36 118 Q36 104 20 92 Q38 74 64 62 Q84 60 104 44Z', F.sjo) + st('M104 44 Q150 78 196 44', INK, 20) + st('M106 45 Q150 78 194 45', F.natt, 7)
  + st('M104 92 Q126 104 128 132 M128 132 Q104 128 88 150 M128 132 Q146 142 160 126 M212 98 Q190 104 186 122 M186 122 Q168 116 160 126 M186 122 Q194 140 212 146 M84 184 Q108 182 120 204 M120 204 Q100 210 90 230 M120 204 Q146 196 160 214 M160 214 Q180 196 212 200 M160 214 Q158 236 176 252 M120 204 Q122 232 138 250 M210 226 Q196 232 194 248 M52 88 Q64 98 62 118 M250 88 Q236 98 240 118', INK, 6) + st('M108 156 Q124 150 138 160 M170 158 Q188 160 194 174 M144 226 L148 240 M104 240 L108 256', F.natt, 6) + st('M100 114 L110 118 M196 146 L184 142 M134 186 Q146 180 156 186 M186 218 L198 214', VIT, 6);

// ---- the same bear with its price: a tag full of coins or with one
const nalle = (x, y, s = 1) => stor(x, y, s, ror('M-13 24 L-20 52 M13 24 L20 52', F.tra, 11) + ror('M-18 14 L-34 28 M18 14 L34 28', F.tra, 9) + el(0, 20, 21, 24, F.tra, 7) + ci(-18, -36, 9, F.tra, 7) + ci(18, -36, 9, F.tra, 7) + el(0, -18, 26, 23, F.tra, 7) + el(0, -11, 11, 9, F.gradde, 0) + ci(-10, -22, 4, INK, 0) + ci(10, -22, 4, INK, 0) + el(0, -14, 4.5, 3.2, INK, 0));   // as in 97-rutiner2
const hog = (x, y, n) => Array.from({ length: n }, (_, i) => rr(x - 19, y - 13 * (i + 1), 38, 13, 6, F.sol, 6)).join('');
const mynt = (x, y, r = 22) => ci(x, y, r, F.sol, 7) + ci(x, y, r * .5, F.orange, 0);
const [dyr, billig] = par(nalle(76, 66, 1.24) + hog(30, 284, 8) + hog(76, 284, 9) + hog(122, 284, 7), nalle(226, 66, 1.24) + mynt(226, 252, 30));

// ---- the same barbell, high up or stuck to the floor
const stang = (x, y, w = 62) => ror(`M${x - w} ${y} H${x + w}`, F.stal, 5) + [-1, 1].map((d) => rr(x + d * (w - 8) - 9, y - 27, 18, 54, 7, F.natt, 7) + rr(x + d * (w - 25) - 7, y - 20, 14, 40, 6, F.gra, 6)).join('');
const lyfter = (p) => barn(p, 78, .74, () => ({ face: 'skrattar', v: null, h: null, hs: tofs(p) ? .78 : 1 })) + stang(78, 48, 62) + [-1, 1].map((d) => armen(p, 78, .74, [78 + d * 20, 202], [78 + d * 52, 142], [78 + d * 32, 52])).join('');
const orkar = (p) => barn(p, 222, .74, () => ({ huvud: [150, 118], hals: [150, 180], hoft: [150, 224], v: null, h: null, vb: [[120, 246], [118, 262]], hb: [[180, 246], [182, 262]], hs: tofs(p) ? .78 : 1, inre: KNIP + st('M-38 -14 L-15 -22 M38 -14 L15 -22', INK, 6.5) + sh('M-20 22 H20 V38 H-20Z', VIT, 6) + st('M-7 23 V37 M7 23 V37', INK, 4) })) + stang(222, 252, 62) + [-1, 1].map((d) => armen(p, 222, .74, [222 + d * 20, 212], [222 + d * 30, 232], [222 + d * 20, 252])).join('') + K.droppe(166, 110, .9) + K.droppe(280, 110, .9);
const [stark, svag] = barnpar(lyfter, orkar);

// ---- a horse at full gallop (the head and the colours of 7-djur) and the same horse in a halter
const huvudet = (man) => sh('M206 44 L198 16 Q218 18 226 42Z M178 50 L166 20 Q186 20 200 40Z', F.bark) + sh('M170 78 C164 44 194 32 222 42 C250 54 282 84 284 108 C286 132 262 142 244 130 C228 120 214 120 200 118 C182 116 172 100 170 78Z', F.bark) + fl('M250 70 C268 84 281 98 280 110 C280 126 264 134 247 126 C238 110 238 86 250 70Z', F.ljus) + st('M250 70 C238 86 238 110 246 126', INK, 6) + ci(266, 98, 5.5, INK, 0) + el(214, 74, 11.5, 14.5, INK, 0) + ci(210.4, 68.6, 4.4, VIT, 0) + man;
const BEN = ['M80 176 L44 196 L18 236', 'M100 186 L78 216 L42 246', 'M178 178 L220 190 L244 226', 'M190 164 L242 166 L272 194'], KROPP = 'M42 156 C44 124 80 116 116 124 C146 128 152 100 166 76 L214 96 C208 122 222 146 212 172 C200 204 164 206 124 206 C74 206 40 196 42 156Z';
const galopp = sh('M52 142 C30 116 26 92 2 84 C-2 104 6 112 -4 122 C10 130 12 144 -2 156 C24 164 40 168 56 160Z', F.brun) + BEN.map((d) => st(d, INK, 40)).join('') + `<path d="${KROPP}" fill="${INK}" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/>` + BEN.map((d) => st(d, F.bark, 24)).join('') + fl(KROPP, F.bark)
  + st('M28 220 L18 236 M58 234 L42 246 M236 212 L244 226 M260 184 L272 194', INK, 26)
  + huvudet(sh('M212 34 C196 16 176 24 168 14 C162 26 146 24 134 20 C138 36 122 40 104 40 C116 54 108 64 90 70 C108 80 104 92 92 104 C116 106 132 112 146 124 C160 112 160 92 172 78 C176 62 190 54 212 56Z', F.brun))
  + st('M252 116 Q262 124 272 116', INK, 6);

// ---- a party shoe
const dansko = (c) => sh('M22 110 Q34 98 50 112 C74 170 128 176 166 158 C206 142 274 172 280 214 Q282 236 258 236 H124 C88 236 82 214 62 214 L58 236 H28 C24 190 10 150 22 110Z', c) + sh('M50 112 C74 170 128 176 166 158 Q140 134 96 126 Q66 122 50 112Z', F.natt, 7) + sh('M184 150 L160 124 Q150 146 160 172Z M184 150 L216 132 Q220 156 206 176Z', c, 7) + ci(184, 151, 10, c, 7);
const GNISTOR = [[44, 146, .5], [76, 186, .5], [120, 200, .56], [160, 186, .5], [206, 196, .56], [250, 200, .5], [46, 200, .4], [184, 220, .36], [98, 172, .34], [228, 176, .36]].map(([x, y, k]) => fl(`M${x} ${y - 24 * k} Q${x + 4 * k} ${y - 4 * k} ${x + 24 * k} ${y} Q${x + 4 * k} ${y + 4 * k} ${x} ${y + 24 * k} Q${x - 4 * k} ${y + 4 * k} ${x - 24 * k} ${y} Q${x - 4 * k} ${y - 4 * k} ${x} ${y - 24 * k}Z`, VIT)).join('') + [[62, 164, 1], [58, 220, 2], [96, 208, 3], [138, 220, 1], [142, 182, 2], [182, 188, 1], [212, 222, 2], [228, 212, 3], [266, 222, 1], [246, 178, 3], [30, 168, 3], [34, 124, 1], [40, 222, 1], [100, 188, 1], [160, 208, 3], [200, 172, 3]].map(([x, y, i]) => ci(x, y, 5, [VIT, F.sol, F.rosa, F.is][i], 0)).join('');

// ---- a pair of shoes from above, one lace loose and one pulled tight
const lace = (d, w = 11) => st(d, INK, w + 14) + st(d, VIT, w);
const skoupp = sh('M38 60 Q36 190 20 270 Q6 392 107 392 Q208 392 194 270 Q178 190 176 60 Q150 24 107 24 Q64 24 38 60Z', F.rod, 11) + sh('M66 28 Q107 0 148 28 V262 H66Z', F.gradde, 10) + sh('M23 316 Q107 252 191 316 Q202 390 107 390 Q12 390 23 316Z', VIT, 11);
const losa = skoupp + lace('M58 262 Q104 300 154 254') + lace('M56 208 Q112 250 158 204') + lace('M107 116 C76 84 10 112 2 184 C-4 240 42 246 56 204 C66 172 82 140 107 116') + lace('M107 116 C136 80 200 96 212 158 C220 212 180 226 164 192 C152 164 134 138 107 116') + lace('M98 124 C104 190 76 232 50 262 C22 294 34 324 4 352') + lace('M116 124 C120 200 142 226 164 256 C192 290 176 326 206 356') + el(107, 116, 40, 30, VIT, 10) + el(107, 116, 19, 12, F.gradde, 8);
const hart = skoupp + lace('M58 246 L156 222 M156 246 L58 222') + lace('M58 202 L156 178 M156 202 L58 178') + lace('M56 156 L107 122 L158 156') + lace('M107 104 C80 52 32 48 34 84 C36 116 84 118 107 104 C130 118 178 116 180 84 C182 48 134 52 107 104') + lace('M107 110 L66 136 M107 110 L148 136') + rr(78, 78, 58, 54, 18, VIT, 11) + st('M82 98 L132 88 M82 120 L132 110', INK, 8);
const [los_knut, hart_knuten] = par(at(148, 16, .66, losa), at(6, 16, .66, hart));

// ---- the same wall with the lamp on and in the dark
const stjarna = (x, y, r, f, w = W0) => sh([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const v = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .5 : r; return `${i ? 'L' : 'M'}${(x + Math.cos(v) * q).toFixed(1)} ${(y + Math.sin(v) * q).toFixed(1)}`; }).join(' ') + 'Z', f, w);
const STJ = [[172, 72, 44], [256, 38, 18], [256, 102, 18]], rum = (y, ljus) => rr(8, y, 284, 138, 16, ljus ? F.is : F.natt) + (ljus ? fl(`M38 ${y + 56} H82 L112 ${y + 134} H24 Q12 ${y + 134} 12 ${y + 122}Z`, F.sol, .55) : '') + st(`M60 ${y + 4} V${y + 26}`, INK, 7) + ci(60, y + 58, 13, ljus ? F.sol : F.gra, 6) + sh(`M44 ${y + 24} H76 L96 ${y + 58} H24Z`, F.rav)
  + STJ.map(([a, b, r]) => (ljus ? '' : stj0(a, y + b, r > 30 ? 63 : r * 1.7, .25) + stj0(a, y + b, r > 30 ? 53 : r * 1.35, .4)) + stjarna(a, y + b, r, ljus ? VIT : F.sol, r > 30 ? 8 : 6)).join('');

// ---- a duck on the water, a stone on its way down: two tanks
const tank = (x, i) => rr(x, 10, 136, 280, 18, VIT, 0) + sh(`M${x} 128 q17 -14 34 0 t34 0 t34 0 t34 0 V272 Q${x + 136} 290 ${x + 118} 290 H${x + 18} Q${x} 290 ${x} 272Z`, F.sjo) + i + rr(x, 10, 136, 280, 18, 'none');
const badanka = (x, y, s) => stor(x, y, s, sh('M-60 -4 C-62 -26 -50 -30 -40 -20 Q-26 -14 -10 -20 C-26 -44 -16 -76 14 -78 C44 -78 56 -50 42 -28 C62 -8 58 32 20 36 H-20 C-46 36 -58 20 -60 -4Z', F.sol) + sh('M44 -58 Q66 -60 70 -48 Q64 -36 44 -40Z', F.rav, 7) + ci(22, -54, 6.5, INK, 0) + ci(20, -57, 2.5, VIT, 0) + st('M-28 2 Q-10 22 12 4', INK, 7));
const [flyta, sjunka] = par(tank(8, badanka(74, 112, .92) + st('M12 132 q17 -14 34 0 t34 0 t34 0 t26 -4', INK, 7).replace(/^/, fl('M12 136 q17 -14 34 0 t34 0 t34 0 t26 -4 V168 H12Z', F.sjo))),
  tank(156, st('M196 52 V84 M224 40 V84 M252 52 V84', INK, 6) + sh('M178 236 C172 206 192 186 220 184 C250 182 274 204 270 234 C268 258 246 266 222 264 C196 266 180 258 178 236Z', F.gra) + st('M196 226 Q200 206 218 202', F.stal, 8) + st('M244 214 L252 228 L244 242', INK, 5) + [[202, 160, 9], [236, 148, 11], [214, 118 + 24, 6], [256, 172, 7]].map(([x, y, r]) => ci(x, y, r, F.is, 5)).join('')));

export const B = {
  mogen: duo(gul, gron, [-22, 52, .9], [122, -10, .61]),
  omogen: duo(gron, gul, [-22, 52, .9], [122, -10, .61]),
  rutten: sh('M150 108 C122 80 66 82 44 126 C22 178 58 256 104 276 Q132 284 152 270 Q172 284 192 276 C240 258 270 182 252 130 C234 84 178 82 150 108Z', F.bark) + fl('M58 150 C70 118 112 124 110 156 C112 188 78 200 62 184 C52 174 52 164 58 150Z M182 224 C200 200 236 206 226 232 C216 256 180 256 182 224Z M196 118 C214 110 236 122 230 140 C216 150 190 138 196 118Z', F.brun) + st('M122 112 Q150 128 176 112', INK, 7) + ror('M150 116 Q146 84 166 62', F.brun, 6) + st('M94 226 q10 -8 20 0 M130 250 q10 -8 20 0 M210 172 q10 -8 20 0', INK, 6)
    + prick([[72, 150], [88, 142], [86, 164], [74, 172], [202, 226], [212, 236]], F.blad, 11) + el(158, 184, 30, 27, INK, 0) + ror('M158 190 C164 160 184 178 190 154 Q194 134 212 138', F.blad, 15) + ci(213, 136, 3.500, INK, 0) + st('M176 168 l8 8', F.tall, 5)
    + [[62, 52, -16], [232, 50, 14], [262, 98, 24]].map(([x, y, r]) => at(x, y, 1, el(-11, -11, 12, 7, F.is, 5, 40) + el(11, -11, 12, 7, F.is, 5, -40) + el(0, 0, 9, 13, INK, 0), r)).join('') + st('M104 60 q-10 -10 0 -20 q10 -10 0 -20', F.tall, 7),
  ra: duo(raKott, stekt, [1, 56, .82], [146, 2, .46]),
  stekt: duo(stekt, raKott, [0, 46, .8], [156, -12, .46]) + anga(52, 60) + anga(96, 56),
  fryst: rr(8, 8, 284, 284, 24, F.natt) + sh('M38 100 L74 66 H264 L230 100Z', VIT) + sh('M230 100 L264 66 V228 L230 266Z', F.sjo) + rr(38, 100, 192, 166, 14, F.is) + jordgubbe(134, 182, .98) + st('M56 128 V152 M56 172 h.1 M190 246 L212 226', VIT, 9) + st('M64 252 L82 236 M206 120 L186 134', VIT, 7) + [[44, 40, 16], [262, 36, 14], [150, 38, 13]].map((q) => flinga(...q)).join(''),
  sot_smak: (p) => smak(p, st('M-38 8 Q-25 -10 -12 8 M12 8 Q25 -10 38 8', INK, 6.5) + kinder() + sh('M-18 19 H20 Q19 42 2 42 Q-16 42 -18 19Z', MUN, 6) + TUNG(9, 27, 34, -28), klubban(212, 196, 48) + nh(p, 212, 282, 0, 1) + socker(42, 230, 1) + socker(92, 256, 1) + socker(48, 186 + 78, 1)),
  sur_smak: (p) => smak(p, KNIP + st('M-40 -16 L-14 -10 M40 -16 L14 -10', INK, 6.5) + st('M-46 20 Q-36 28 -40 40 M46 20 Q36 28 40 40', INK, 5) + ci(2, 30, 9, MUN, 6) + TUNG(6, 32, 24, -24), klyfta(204, 208, 1.05, 10) + ror('M268 340 L258 268', p.shirt, 32) + nh(p, 252, 246, -30, -1) + K.fart(tofs(p) ? 'M30 92 L18 80 M44 68 L36 54' : 'M22 80 L10 68 M38 52 L30 38')),
  salt_smak: (p) => smak(p, ogon(5, 2) + kinder() + sh('M-16 21 H18 Q17 42 2 42 Q-14 42 -16 21Z', MUN, 6) + TUNG(8, 28, 30, -30), kringla(208, 212, 1.08, 6) + ror('M264 340 L256 282', p.shirt, 32) + nh(p, 250, 262, -30, -1) + salt([[216, 122], [234, 126], [200, 130], [226, 138]]) + saltkar(238, 73, .62, 202)),
  besk: (p) => smak(p, KNIP.replace('M39 -7 L17 3 L39 12', 'M14 6 H38') + st('M-40 -14 L-14 -20 M12 -10 L38 -22', INK, 6.5) + sh('M-24 32 Q-12 16 0 24 Q12 16 24 32 Q12 42 0 38 Q-12 42 -24 32Z', MUN, 6) + TUNG(-2, 32, 38, 8), sh('M172 190 H262 L254 262 Q252 276 238 276 H196 Q182 276 180 262Z', VIT) + el(217, 190, 45, 14, F.brun, 7) + ror('M268 340 L264 270', p.shirt, 32) + nh(p, 256, 246, -40, -1), { lut: -7 }),
  stark_mat: (p) => { const q = { ...p, skin: F.ros }, m = p.kotte ? [118, 202] : tofs(p) ? [122, 186] : [118, 164]; return smak(q, KNIP + st('M-38 -20 L-14 -12 M38 -20 L14 -12', INK, 6.5) + sh('M-20 20 H20 Q22 48 0 48 Q-22 48 -20 20Z', MUN, 6), at(m[0], m[1], 1.1, sh('M-6 -6 C34 -12 40 -48 84 -58 C76 -40 88 -32 122 -38 C104 -22 112 -8 146 -2 C116 6 110 18 124 38 C98 26 82 30 84 52 C50 42 34 12 -6 10Z', F.rav) + sh('M10 0 C38 -4 48 -24 68 -26 C64 -12 74 -8 96 -4 C74 2 66 8 70 20 C46 16 36 4 10 4Z', F.sol, 6))
    + K.droppe(26, 62) + sh('M232 240 C246 254 240 276 220 278 C186 282 156 268 138 240 C166 252 204 246 214 238 Q224 232 232 240Z', F.rod) + st('M176 258 Q194 262 210 258', VIT, 6) + ror('M232 246 Q240 232 254 234', F.blad, 7) + ror('M268 340 L260 284', p.shirt, 32) + nh(p, 244, 264, -50, -1)); },
  krispig: (p) => K.fart('M150 74 V44 M118 80 L102 54 M182 80 L198 54') + [-1, 1].map((d) => at(150 + d * 68, 142, 1, sh(d < 0 ? 'M-62 -62 H48 L62 -42 L42 -22 L64 2 L44 26 L60 46 L48 62 H-62Z' : 'M62 -62 H-40 L-26 -42 L-46 -22 L-24 2 L-44 26 L-28 46 L-40 62 H62Z', F.tra) + prick([[-36, -38], [-6, -38], [24, -38], [-36, -4], [-6, -4], [24, -4], [-36, 30], [-6, 30], [24, 30]].map(([x, y]) => [d < 0 ? x : -x + 6, y]), F.bark, 11), d * 13)).join('')
    + [[146, 214, 8], [122, 240, 10], [168, 246, 9], [192, 224, 7], [146, 268, 8], [106, 268, 6], [198, 270, 7]].map(([x, y, r], i) => at(x, y, 1, sh(`M${-r} ${r * .5} L${-r * .3} ${-r} L${r} ${-r * .2} L${r * .5} ${r}Z`, F.tra, 5), i * 50)).join('')
    + [-1, 1].map((d) => ror(`M${150 + d * 118} 340 L${150 + d * 114} 212`, p.shirt, 32) + at(150 + d * 112, 184, 1.2, nh(p, 0, 0, -d * 24, -d))).join(''),
  skrynklig: duo(veckad, slat, [-8, 52, .86], [164, 4, .46]),
  dyr, billig, stark, svag,
  vild: K.moln(56, 262, .62, F.gradde) + K.moln(112, 274, .5, F.gradde) + at(18, 6, .95, galopp + st('M200 52 L228 62', INK, 7)) + st('M176 284 l-6 -20 M186 284 V258 M196 284 l8 -18 M258 284 l-6 -18 M268 284 V260 M278 284 l6 -16', F.tall, 8),
  tam: (p) => { const c = tofs(p) ? .68 : .92, a = 254; return golv + at(-2, 62, .8, DJUR.hast + ror('M252 62 Q236 92 246 132', F.rod, 5) + ror('M240 104 Q212 112 186 104 Q178 78 190 50', F.rod, 5)) + st('M190 150 C178 214 206 252 276 238', INK, 15) + st('M190 150 C178 214 206 252 276 238', F.rod, 5)
    + barn(p, a, .58, () => ({ face: 'glad', blick: -8, hs: c, v: null, h: [[196, 200], [188, 214]] })) + armen(p, a, .58, [240, 216], [212, 204], [208, 170]); },
  glittrig: duo(dansko(F.lila) + GNISTOR, dansko(F.lila), [-4, 40, 1.02], [160, -34, .46]) + glimt(44, 84, 1.1) + glimt(120, 104, .8) + glimt(262, 146, 1.1) + glimt(204, 130, .66) + glimt(96, 44, .7),
  sjalvlysande: rum(8, true) + rum(154, false),
  los_knut, hart_knuten,
  flyta, sjunka,
};
