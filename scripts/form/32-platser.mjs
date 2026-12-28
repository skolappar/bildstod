// Places 2: a building or a room with the one thing that only is there, large. No letters, no brands.
import * as K from './kit.mjs';
import { barn, armen, van, tofs } from './delar.mjs';
import { B as B8 } from './8-saker.mjs';
import { B as B9 } from './9-fordon-fest.mjs';
const { figur, huvud, F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff';

// ---- helpers
const V = (o) => ({ ...K.VUXEN.mamma, ...o });
const vuxen = (p, cx, s, g = () => ({})) => at(cx - 150 * s, 272 * (1 - s), s, figur(p, g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272])));   // an adult at cx with the scale s; q as in barn
const ax = (p, cx, s, d) => (p.vuxen ? [cx + d * 31 * s, 272 - 126 * s] : [cx + d * 27 * s, 272 - 90 * s]);                          // where the arm begins
const A = (p, cx, s, d, armbage, hand, o) => armen(p, cx, s, ax(p, cx, s, d), armbage, hand, ...(o ? [o] : []));                     // an arm on top, in picture coordinates
const upp = (dy, i) => at(0, -dy, 1, i);                                                                                             // stands higher than y 272
const mini = (i, [ax_, ay], [x, y], s, k = .8) => at(+(x - ax_ * s).toFixed(1), +(y - ay * s).toFixed(1), s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(w * k / s).toFixed(1)}"`)); // a finished drawing made small: ax, ay lands on x, y and the line stays thick
const pahuvud = (i, x = 150, y = 78) => at(x, y, .84, i);
const RAM = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';
const rum = (vagg, golvet, y, i) => sh(RAM, vagg) + sh(`M16 ${y} H284 V264 Q284 284 264 284 H36 Q16 284 16 264Z`, golvet) + i + st(RAM);
const golv = K.golv(278, 14, 286);
const plus = (x, y, r, c = VIT, w = 13) => st(`M${x - r} ${y} H${x + r} M${x} ${y - r} V${y + r}`, c, w);
const stjarna = (x, y, r, c = F.sol, w = 5) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .52 : r; return `${(x + Math.cos(v) * q).toFixed(1)} ${(y + Math.sin(v) * q).toFixed(1)}`; }).join(' L') + 'Z', c, w);
const anga = (x, y, s = 1) => at(x, y, s, st('M0 0 q-9 -9 0 -18 q9 -9 0 -18', INK, 5));
const resvaska = (x, y, s = 1, c = F.rod) => at(x, y, s, st('M-14 -60 V-74 H14 V-60', INK, 7) + rr(-32, -60, 64, 58, 10, c) + st('M-14 -58 V-6 M14 -58 V-6', INK, 5));   // the foot at x, y
const lada = (x, y, w, h, c = F.tra) => rr(x - w / 2, y - h, w, h, 5, c, 7) + fl(`M${x - 6} ${y - h + 4} H${x + 6} V${y - 4} H${x - 6}Z`, F.gradde) + rr(x - w / 2, y - h, w, h, 5, 'none', 7);           // a parcel in brown cardboard with tape
const mynt = (x, y, r = 18) => ci(x, y, r, F.sol, 7) + ci(x, y, r * .5, F.orange, 0);
const sedel = (x, y, r = 0, s = 1) => at(x, y, s, rr(-34, -19, 68, 38, 4, F.blad, 6) + ci(0, 0, 9, F.gradde, 5), r);
const nyckel = (x, y, r = 0, s = 1) => at(x, y, s, st('M0 0 V40 M0 28 H13 M0 40 H13', INK, 17) + ci(0, -12, 15, F.sol, 7) + st('M0 4 V40 M0 28 H13 M0 40 H13', F.sol, 6) + ci(0, -12, 5, INK, 0), r);
const kockhatt = sh('M-50 -50 C-98 -58 -94 -114 -54 -108 C-46 -142 -8 -146 2 -126 C26 -148 62 -132 56 -108 C98 -110 94 -58 50 -50Z', VIT) + rr(-56, -56, 112, 32, 8, VIT);
const polismossa = sh('M-62 -34 C-90 -50 -86 -92 -44 -98 Q0 -108 44 -98 C86 -92 90 -50 62 -34Z', F.natt) + sh('M-62 -38 H62 Q66 -22 54 -18 Q0 -34 -54 -18 Q-66 -22 -62 -38Z', INK, 6) + stjarna(0, -66, 17);
const popp = (x, y, s = 1, r = 0) => at(x, y, s, sh('M-8 22 C-30 30 -38 4 -24 -4 C-32 -26 -6 -34 2 -20 C18 -34 38 -16 26 0 C38 18 14 32 4 20 Q-2 26 -8 22Z', F.gradde, 7) + st('M-8 2 Q0 -8 8 4', F.sol, 7), r);
const popcorn = (x, y, s) => at(x, y, s, popp(-20, -10, .8) + popp(0, -20, .9, 40) + popp(20, -8, .8, 80) + sh('M-30 0 H30 L22 62 H-22Z', VIT) + fl('M-14 4 H-3 L-2 58 H-10Z M8 4 H19 L15 58 H6Z', F.rod) + st('M-30 0 H30 L22 62 H-22Z'));
const markis = (x, y, n, b, h, c) => Array.from({ length: n }, (_, i) => sh(`M${x + i * b} ${y} H${x + (i + 1) * b} V${y + h - b / 2} a${b / 2} ${b / 2} 0 0 1 ${-b} 0Z`, i % 2 ? VIT : c, 7)).join('');
const boll = (x, y, s) => mini(B8.fotboll, [150, 150], [x, y], s, .6);

// ---- the rooms
const KOCK = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: VIT, har: 'knut' });
const matsal = (p) => { const b = van(p), S = .7, X = [80, 220], q = [p, b];
  const bricka = (x) => sh(`M${x - 44} 212 H${x + 44} L${x + 50} 244 H${x - 50}Z`, F.orange, 7) + el(x - 10, 227, 27, 11, VIT, 6) + el(x - 16, 225, 9, 5, F.bark, 0) + el(x - 1, 228, 9, 5, F.blad, 0) + K.glas(x + 32, 216, F.is, .5);
  return rum(F.gradde, F.ljus, 222, rr(40, 24, 220, 104, 8, F.natt) + [70, 230].map((x) => ror(`M${x} 26 V62`, F.stal, 5) + sh(`M${x - 13} 62 H${x + 13} Q${x + 10} 80 ${x} 80 Q${x - 10} 80 ${x - 13} 62Z`, F.stal, 6)).join('') + sh('M118 134 Q118 104 150 104 Q182 104 182 134Z', VIT) + huvud(150, 84, KOCK, 'glad', { s: .42 }) + at(150, 84, .42, kockhatt.replace(/stroke-width="[\d.]+"/g, 'stroke-width="15"'))
    + rr(28, 122, 244, 16, 6, F.stal, 7))
    + q.map((c, i) => barn(c, X[i], S, () => ({ hs: tofs(c) ? .8 : .94, face: i ? 'skrattar' : 'glad', blick: i ? -7 : 7, vb: null, hb: null, v: null, h: null }))).join('')
    + ror('M40 250 V280 M260 250 V280', F.gra, 8) + sh('M24 202 H276 L290 252 H10Z', F.sjo) + X.map(bricka).join('')
    + q.map((c, i) => A(c, X[i], S, -1, [X[i] - 46, 216], [X[i] - 44, 236]) + st(`M${X[i] + 36} 194 L${X[i] - 4} 222`, INK, 11) + st(`M${X[i] + 36} 194 L${X[i] - 4} 222`, F.stal, 4) + A(c, X[i], S, 1, [X[i] + 48, 216], [X[i] + 30, 206])).join(''); };

const gymnastiksal = rum(F.gradde, F.tra, 206,
  st('M20 254 Q90 214 180 280 M120 210 L60 280', VIT, 6) + ror('M34 42 V222 M82 42 V222 M130 42 V222', F.ljus, 8) + ror([0, 1, 2, 3, 4, 5, 6].map((i) => `M36 ${56 + i * 25} H128`).join(' '), F.ljus, 5)
  + st('M176 20 V108 M230 20 V108', INK, 7) + [176, 230].map((x) => ci(x, 127, 19, 'none', 20) + `<circle cx="${x}" cy="127" r="19" fill="none" stroke="${F.sol}" stroke-width="8"/>`).join('')
  + rr(18, 238, 118, 26, 8, F.sjo) + st('M58 240 V262 M98 240 V262', INK, 5)
  + sh('M170 190 H258 L272 266 H156Z', F.ljus) + st('M165 216 H263 M160 241 H268', INK, 6) + rr(160, 170, 108, 26, 11, F.bark));

const vass = (x, y, h, r = 0) => at(x, y, 1, ror(`M0 0 V${-h}`, F.blad, 4) + rr(-9, -h - 30, 18, 42, 9, F.brun, 7), r);
const sjo = sh(RAM, F.is) + sh('M16 116 Q60 88 120 98 Q200 84 284 108 V264 Q284 284 264 284 H36 Q16 284 16 264Z', F.blad)
  + [[50, 116, .5], [82, 112, .6], [116, 110, .46], [196, 110, .46], [224, 112, .6], [253, 116, .5]].map(([x, y, s]) => mini(K.gran(0, 0), [0, 0], [x, y], s, .8)).join('')
  + sh('M16 140 Q34 122 84 124 Q150 116 220 124 Q268 122 284 138 V214 Q250 244 190 240 Q120 252 70 236 Q34 236 16 218Z', F.sjo) + st('M40 158 q8 -8 16 0 q8 8 16 0 M218 146 q8 -8 16 0 q8 8 16 0 M112 220 q8 -8 16 0 q8 8 16 0', VIT, 6)
  + at(12, -6, 1, st('M104 160 L78 188 M150 160 L176 188', INK, 9) + sh('M76 150 Q128 162 180 150 Q176 188 150 190 H106 Q80 188 76 150Z', F.rod) + st('M80 168 H176', VIT, 6))
  + sh('M202 184 H242 L272 280 H186Z', F.tra) + st('M199 206 H248 M196 230 H255 M192 256 H263', INK, 6)
  + vass(38, 272, 62, -3) + vass(60, 276, 84, 2) + vass(88, 276, 48, 8) + st(RAM);

const station = (p) => rr(14, 18, 272, 30, 8, F.rod) + ror('M34 52 V240 M266 52 V240', F.gra, 9) + st('M112 48 V60', INK, 9) + K.klocka(112, 84, 25)
  + mini(B9.tag.replace(ci(246, 64, 11, '#fff') + K.moln(204, 44, .8), ''), [150, 250], [156, 246], .86, .82) + rr(12, 238, 276, 46, 8, F.stal) + fl('M18 246 H282 V255 H18Z', F.sol)
  + upp(4, barn(p, 72, .62, () => ({ blick: 8, face: 'skrattar', h: null }))) + resvaska(118, 272, .82, F.sjo) + upp(4, A(p, 72, .62, 1, [106, 214], [112, 216]));

const flygplats = sh('M14 236 H286 V284 H14Z', F.gra) + st('M36 262 H78 M112 262 H154 M188 262 H230 M262 262 H268', VIT, 8)
  + rr(100, 186, 180, 50, 6, F.gradde) + [118, 158, 198, 238].map((x) => rr(x, 200, 26, 20, 4, F.is, 6)).join('')
  + sh('M44 236 L52 100 H84 L92 236Z', VIT) + st('M50 140 H86 M48 180 H89', INK, 6) + st('M68 26 V44', INK, 7) + ci(68, 20, 7, F.rod, 6) + rr(40, 40, 56, 16, 6, F.rod) + sh('M22 56 H114 L100 102 H36Z', F.is) + st('M54 58 L58 100 M82 58 L78 100', INK, 6)
  + mini(B9.flygplan, [156, 156], [210, 108], .64, .86);

const kaffekopp = (x, y, s = 1) => anga(x - 8, y - 30, s) + anga(x + 10, y - 30, s) + at(x, y, s, st('M24 -8 q20 0 16 14 q-4 10 -18 8', INK, 7) + sh('M-26 -20 H26 Q26 20 8 20 H-8 Q-26 20 -26 -20Z', VIT, 7) + el(0, 22, 36, 6, VIT, 6));
const cafe = golv + rr(26, 44, 248, 232, 6, F.ljus) + rr(36, 104, 58, 172, 6, F.tall) + rr(47, 118, 36, 74, 4, F.is, 6) + rr(106, 104, 156, 88, 6, F.is) + markis(18, 26, 6, 44, 70, F.tall)
  + ror('M54 190 V274 M54 238 H96 M94 240 V274', F.rod, 6)
  + ror('M266 190 V274 M266 238 H224 M226 240 V274', F.rod, 6) + ror('M160 212 V270 M136 274 H184', F.gra, 8) + el(160, 208, 82, 14, VIT)
  + kaffekopp(122, 180, .95) + kaffekopp(202, 180, .95) + el(160, 206, 22, 5, F.is, 5) + ci(160, 188, 17, F.ljus, 7) + st('M160 188 q-8 -2 -4 -8 q8 -4 11 5 q0 11 -11 10', F.bark, 5);

const biograf = (p) => golv + rr(20, 62, 260, 214, 6, F.lila) + rr(36, 116, 150, 160, 5, F.natt) + rr(56, 130, 110, 84, 5, F.is, 7) + fl('M60 184 Q88 158 110 178 Q136 156 162 180 V210 H60Z', F.blad) + st('M60 184 Q88 158 110 178 Q136 156 162 180', INK, 5) + ci(82, 150, 9, F.sol, 5)
  + [64, 100, 136].map((x) => rr(x - 2, 222, 26, 30, 8, F.rod, 6)).join('') + [46, 86, 126].map((x) => rr(x, 246, 34, 34, 9, F.rod, 6)).join('')
  + sh('M34 114 H66 Q70 190 50 232 V274 H34Z', F.rod) + sh('M188 114 H156 Q152 190 172 232 V274 H188Z', F.rod)
  + rr(10, 22, 280, 84, 12, F.rod) + rr(38, 44, 224, 40, 6, VIT, 6) + [24, 50, 76, 102, 128, 154, 180, 206, 232, 258, 276].map((x) => ci(x, 33, 5.5, F.sol, 0) + ci(x, 95, 5.5, F.sol, 0)).join('')
  + stjarna(150, 64, 17) + stjarna(100, 64, 14) + stjarna(200, 64, 14)
  + barn(p, 226, .7, () => ({ hs: tofs(p) ? .8 : 1, face: 'skrattar', blick: -7, v: null, h: null })) + popcorn(225, 220, .54) + A(p, 226, .7, -1, [190, 220], [207, 236]) + A(p, 226, .7, 1, [262, 222], [241, 238]);

const ben_ = (d, w = 7) => ror(d, F.gradde, w);
const dino = ben_('M96 126 Q86 156 98 176 L92 214 M124 128 Q138 156 124 178 L132 214', 8) + ben_('M172 124 Q182 160 172 180 L176 214 M194 116 Q212 150 200 180 L208 214', 8)
  + ben_('M20 176 Q30 116 90 112 Q140 92 184 108 Q220 112 226 62', 9)
  + st('M110 112 Q100 134 112 148 M130 108 Q122 134 134 150 M152 108 Q148 134 158 150 M172 110 Q170 132 180 146', INK, 16) + st('M110 112 Q100 134 112 148 M130 108 Q122 134 134 150 M152 108 Q148 134 158 150 M172 110 Q170 132 180 146', F.gradde, 5)
  + sh('M206 54 Q208 24 238 24 L274 40 Q284 50 274 58 L240 60 L268 70 Q266 80 250 78 L218 74 Q206 70 206 54Z', F.gradde, 7) + ci(234, 44, 6.5, INK, 0) + st('M256 58 V64 M264 57 V62', INK, 4);
const museum = rum(F.ros, F.ljus, 236, rr(32, 32, 116, 62, 4, F.sol) + rr(46, 45, 88, 36, 2, F.is, 6) + fl('M49 70 Q76 52 96 66 Q114 54 131 68 V78 H49Z', F.tall) + ci(66, 58, 5, F.sol, 0)
  + rr(46, 214, 208, 30, 6, F.stal) + at(14, 16, .92, dino))
  + ror('M36 226 V272 M150 226 V272 M264 226 V272', F.sol, 7) + st('M36 232 Q93 268 150 232 Q207 268 264 232', INK, 16) + st('M36 232 Q93 268 150 232 Q207 268 264 232', F.rod, 6) + [36, 150, 264].map((x) => ci(x, 222, 9, F.sol, 6) + st(`M${x - 13} 276 H${x + 13}`, INK, 8)).join('');

const halvmane = (x, y, s) => at(x, y, s, sh('M8 -16 a17 17 0 1 0 0 32 a14 14 0 1 1 0 -32Z', F.sol, 6));
const minaret = (x) => rr(x - 15, 116, 30, 160, 3, F.gradde) + rr(x - 23, 104, 46, 16, 5, F.tall, 7) + rr(x - 13, 70, 26, 34, 3, F.gradde, 7) + sh(`M${x - 20} 72 Q${x - 18} 44 ${x} 32 Q${x + 18} 44 ${x + 20} 72Z`, F.tall, 7) + st(`M${x - 0} 32 V26`, INK, 6) + sh(`M${x - 5} 166 V152 a5 5 0 0 1 10 0 V166Z`, INK, 4);
const lok = (x, y, w, h, c) => sh(`M${x - w / 2} ${y} V${y - h * .55} Q${x - w / 2} ${y - h * .8} ${x} ${y - h} Q${x + w / 2} ${y - h * .8} ${x + w / 2} ${y - h * .55} V${y}Z`, c, 7);
const moske = golv + minaret(38) + minaret(262) + st('M150 66 V50', INK, 7) + halvmane(152, 32, 1.05) + sh('M84 162 C62 118 108 96 150 66 C192 96 238 118 216 162Z', F.tall) + rr(76, 158, 148, 24, 4, F.gradde) + rr(60, 180, 180, 96, 4, F.gradde)
  + lok(150, 276, 56, 80, F.sjo) + st('M150 198 V276', INK, 5) + lok(90, 250, 28, 48, F.is) + lok(210, 250, 28, 48, F.is);

const fritids = (p) => { const b = van(p), S = .7, X = [74, 226];
  return rum(F.gradde, F.ljus, 230, K.klocka(150, 58, 26, [.5, 0], [0, -.62]) + ror('M32 34 H104 M196 34 H268', F.tra, 7) + K.vaska(68, 76, .7, F.rod) + K.vaska(232, 76, .7, F.sjo))
    + [p, b].map((c, i) => barn(c, X[i], S, () => ({ hs: tofs(c) ? .8 : .94, face: i ? 'glad' : 'skrattar', blick: i ? -7 : 7, vb: null, hb: null, v: null, h: null }))).join('')
    + ror('M40 250 V280 M260 250 V280', F.tra, 8) + sh('M28 200 H272 L290 254 H10Z', F.tra)
    + sh('M98 208 H190 L200 246 H88Z', F.tall, 7) + [[108, 238, F.rod], [128, 238, F.gradde], [148, 238, F.gradde], [168, 238, F.gradde], [186, 238, F.sol], [184, 226, F.gradde], [170, 216, F.gradde], [150, 216, F.sjo], [130, 216, F.gradde], [112, 216, F.gradde], [106, 227, F.gradde]].map(([x, y, c]) => el(x, y, 7, 4.5, c, 0)).join('')
    + [[128, 226, F.rod], [162, 222, F.sjo]].map(([x, y, c]) => sh(`M${x - 9} ${y + 10} L${x - 4} ${y - 8} H${x + 4} L${x + 9} ${y + 10}Z`, c, 6) + ci(x, y - 12, 8, c, 6)).join('') + at(222, 236, 1, rr(-10, -10, 20, 20, 4, VIT, 6) + ci(0, 0, 3.4, INK, 0), 12)
    + A(p, X[0], S, 1, [120, 212], [126, 206].map((v, i) => v + [-6, 4][i])) + A(p, X[0], S, -1, [36, 218], [54, 232]) + A(b, X[1], S, 1, [264, 218], [250, 232]) + A(b, X[1], S, -1, [186, 212], [178, 208]); };

const STEN = { skin: F.stal, hair: F.gra, shirt: F.stal, pants: F.stal, har: 'lugg', vuxen: true };
const torg = at(3, 3, .98, (() => { const h = (x, w, y, c, t) => rr(x, y, w, 176 - y, 3, c, 7) + sh(`M${x - 4} ${y + 2} L${x + w / 2} ${y - 34} L${x + w + 4} ${y + 2}Z`, t, 7) + rr(x + w / 2 - 11, y + 18, 22, 26, 3, F.is, 6);
  return h(20, 62, 74, F.sol, F.rod) + h(84, 62, 58, F.ros, F.brun) + h(148, 62, 70, F.is, F.rod) + h(212, 66, 58, F.gradde, F.brun)
    + sh('M36 172 H264 L292 270 Q292 284 280 284 H20 Q8 284 8 270Z', F.stal) + st('M30 196 H270 M22 224 H278 M14 254 H286 M82 174 L64 282 M128 174 L122 282 M174 174 L180 282 M220 174 L238 282', F.gra, 5) + st('M36 172 H264 L292 270 Q292 284 280 284 H20 Q8 284 8 270Z')
    + rr(62, 212, 76, 40, 5, F.gra) + rr(50, 244, 100, 20, 6, F.gra) + at(100 - 150 * .56, 214 - 276 * .56, .56, figur(STEN, { face: 'lugn', sko: F.stal, h: [[212, 138], [222, 92]], v: [[92, 176], [110, 206]] }).replaceAll(F.ros, F.stal))
    + at(-38, -34, 1.13, ror('M196 172 V262 M276 172 V262', F.tra, 7) + rr(188, 216, 96, 44, 5, F.tra) + ci(206, 208, 10, F.rod, 6) + ci(226, 208, 10, F.orange, 6) + ci(246, 208, 10, F.rod, 6) + ci(266, 208, 10, F.orange, 6) + rr(186, 212, 100, 12, 4, F.ljus, 6) + markis(180, 146, 4, 28, 40, F.rod)); })());

const hjalm = sh('M-70 -26 C-76 -72 -42 -98 0 -98 C42 -98 76 -72 70 -26Z', F.rod) + st('M0 -96 V-76', INK, 6) + rr(-82, -36, 164, 20, 10, F.rod) + sh('M-17 -70 H17 V-52 Q17 -38 0 -32 Q-17 -38 -17 -52Z', F.sol, 6);
const brandstation = golv + rr(26, 14, 66, 90, 4, F.ros) + rr(42, 30, 34, 34, 4, F.is, 7) + sh('M18 276 V84 H282 V276Z', F.ros) + rr(10, 76, 280, 18, 6, F.gradde) + rr(30, 122, 240, 154, 4, F.natt) + rr(30, 116, 240, 18, 4, F.stal, 7)
  + ci(196, 58, 42, F.gradde) + at(196, 97, .48, hjalm.replace(/stroke-width="[\d.]+"/g, 'stroke-width="12"')) + mini(B9.brandbil, [150, 253], [152, 274], .84, .84);

const POLIS = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.sjo, pants: F.natt, har: 'page' });
const polisstation = golv + sh('M122 40 V28 Q122 14 136 14 H164 Q178 14 178 28 V40Z', F.sjo) + st('M106 22 L96 14 M194 22 L204 14', INK, 6) + rr(24, 54, 252, 222, 6, F.is) + rr(14, 40, 272, 22, 6, F.natt)
  + K.fonster(212, 80, 44, 44, VIT)
  + sh('M150 72 L188 84 V108 Q186 134 150 146 Q114 134 112 108 V84Z', F.natt) + stjarna(150, 108, 25)
  + rr(38, 146, 62, 130, 5, F.natt) + vuxen(POLIS, 68, .66, () => ({ blick: 5, sko: INK, h: [[204, 176], [182, 206]], v: [[96, 176], [118, 206]], pa: sh('M132 122 L150 140 L168 122Z', VIT, 5) + sh('M144 138 H156 L160 172 L150 182 L140 172Z', F.natt, 5) + st('M112 204 H188', INK, 13) + rr(141, 196, 18, 16, 3, F.sol, 5), framfor: pahuvud(polismossa) }))
  + mini(B9.polisbil, [150, 250], [198, 274], .66, .74);

const flaska = (x, y, c, s = 1) => at(x, y, s, rr(-7, -48, 14, 12, 3, VIT, 6) + sh('M-7 -36 H7 Q18 -30 18 -20 V-4 Q18 0 13 0 H-13 Q-18 0 -18 -4 V-20 Q-18 -30 -7 -36Z', c, 6));
const burk = (x, y, c, s = 1) => at(x, y, s, rr(-15, -34, 30, 34, 5, c, 6) + rr(-18, -44, 36, 12, 4, VIT, 6));
const APOT = V({ skin: '#efc396', hair: '#1f1a1c', shirt: VIT, har: 'knut' });
const FLASKA = rr(74, 60, 82, 60, 6, F.orange) + sh('M74 104 C74 122 30 122 30 160 V256 Q30 282 56 282 H174 Q200 282 200 256 V160 C200 122 156 122 156 104Z', F.orange) + rr(60, 18, 110, 54, 12, VIT) + rr(30, 158, 170, 88, 0, VIT)
  + at(115, 202, 1, rr(-46, -20, 92, 40, 20, F.rod, 7) + sh('M0 -20 H26 Q46 -20 46 0 Q46 20 26 20 H0Z', VIT, 7), -24);                 // the bottle of `medicin`
const apotek = rum(F.gradde, F.ljus, 240, rr(26, 26, 248, 168, 6, F.is) + ror('M28 88 H272 M28 150 H272', F.tra, 7)
  + flaska(52, 82, F.orange) + burk(92, 82, F.sjo) + burk(210, 82, F.rosa) + flaska(248, 82, F.blad) + burk(52, 144, F.blad) + flaska(90, 144, F.rosa) + flaska(212, 144, F.sjo) + burk(250, 144, F.orange))
  + vuxen(APOT, 150, .92, () => ({ face: 'skrattar', v: null, h: null, vb: null, hb: null, pa: sh('M130 122 L150 160 L170 122Z', F.sjo, 6) + st('M150 160 V230', INK, 6) }))
  + rr(24, 214, 252, 66, 6, VIT) + rr(120, 224, 60, 50, 8, F.tall, 7) + plus(150, 249, 14) + rr(14, 200, 272, 18, 8, F.tall)
  + mini(FLASKA, [105, 282], [222, 198], .42, .8) + A(APOT, 150, .92, -1, [98, 184], [112, 196]) + A(APOT, 150, .92, 1, [212, 190], [186, 178]) + at(60, 178, 1, rr(-34, -16, 68, 34, 5, F.stal, 6) + [-20, 0, 20].map((x) => ci(x, -6, 5, F.rod, 0) + ci(x, 8, 5, F.rod, 0)).join(''));

const BANK = V({ skin: '#f4c9a0', hair: '#c4622d', shirt: F.natt, har: 'lugg' });
const hog = (x, y, n) => Array.from({ length: n }, (_, i) => rr(x - 18, y - 10 - i * 10, 36, 11, 5, F.sol, 6)).join('');
const bank = rum(F.is, F.ljus, 240, rr(170, 44, 104, 130, 8, F.gra) + rr(184, 58, 76, 102, 5, F.stal, 7) + ci(222, 108, 22, F.sol, 7) + st('M222 82 V134 M196 108 H248', INK, 6) + ci(222, 108, 7, INK, 0))
  + vuxen(BANK, 98, .94, () => ({ face: 'skrattar', blick: 5, v: null, h: null, vb: null, hb: null, pa: sh('M128 122 L150 178 L172 122 L162 116 H138Z', VIT, 6) + sh('M143 130 H157 L162 162 L150 176 L138 162Z', F.rod, 5) }))
  + rr(24, 214, 252, 66, 6, F.tra) + mynt(150, 249, 20) + rr(14, 200, 272, 18, 8, F.brun) + hog(208, 198, 3) + hog(250, 198, 5) + A(BANK, 98, .94, -1, [44, 184], [56, 194]) + sedel(166, 174, -8) + sedel(160, 180, 6) + A(BANK, 98, .94, 1, [146, 192], [136, 184]);

const PORT = V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.rod, har: 'knut' });
const GAST = { skin: '#f8d3b0', hair: '#e5a93c', shirt: F.sjo, har: 'lugg' };                                                    // light hair against the night
const hotell = (p) => rr(22, 16, 256, 262, 8, F.gradde) + fl('M26 20 H274 V136 H26Z', F.natt) + K.mane(196, 50, .55) + golv
  + rr(32, 44, 14, 92, 6, F.tra, 7) + rr(46, 48, 88, 70, 18, VIT, 7) + huvud(90, 83, GAST, 'sover', { lut: -14, s: .44 }).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${w * 1.6}"`) + sh('M112 122 Q110 88 136 86 H206 Q226 88 226 122Z', F.rod, 7) + rr(224, 78, 14, 58, 6, F.tra, 7) + rr(36, 116, 200, 16, 6, F.tra, 7) + rr(12, 134, 276, 16, 4, F.rod)
  + rr(108, 160, 92, 44, 4, F.tra, 7) + [124, 144, 164, 184].map((x) => nyckel(x, 178, 0, .45)).join('') + vuxen(PORT, 76, .56, () => ({ v: null, h: null, blick: 7 })) + rr(34, 234, 104, 42, 5, F.sol) + sh('M50 232 a13 13 0 0 1 26 0Z', F.stal, 6) + ci(63, 216, 3, INK, 0)
  + barn(p, 232, .54, () => ({ v: null, blick: -7, face: 'skrattar' })) + resvaska(180, 274, .7, F.sjo) + A(p, 232, .54, -1, [204, 238], [182, 222]) + nyckel(142, 206, 0, .62) + A(PORT, 76, .56, 1, [116, 222], [138, 204]);

const POST = V({ skin: '#f8d3b0', hair: '#7a4322', shirt: F.natt, har: 'lugg', skagg: true });
const postombud = (p) => golv + rr(18, 20, 264, 150, 6, F.gradde) + ror('M20 84 H280 M20 148 H280', F.tra, 7) + lada(50, 78, 44, 40) + lada(248, 78, 50, 44, F.ljus) + lada(204, 78, 32, 28) + lada(50, 142, 46, 34, F.ljus) + lada(222, 142, 34, 36) + lada(258, 142, 32, 26, F.ljus)
  + vuxen(POST, 104, .86, () => ({ blick: 8, v: null, h: null, vb: null, hb: null }))
  + rr(26, 218, 160, 58, 6, F.sol) + rr(76, 230, 60, 38, 5, VIT, 7) + st('M80 234 L106 252 L132 234', INK, 6) + rr(16, 206, 184, 16, 7, F.tra)
  + barn(p, 239, .72, () => ({ hs: tofs(p) ? .68 : .94, face: 'skrattar', blick: -8, v: null })) + lada(160, 206, 68, 54) + A(POST, 104, .86, -1, [56, 184], [68, 200]) + A(POST, 104, .86, 1, [136, 186], [130, 176]) + A(p, 239, .72, -1, [212, 222], [194, 194]);

const bensinstation = golv + ror('M40 60 V272', F.stal, 12) + ror('M266 60 V272', F.stal, 12) + rr(12, 20, 276, 44, 10, F.rod) + fl('M18 38 H282 V48 H18Z', VIT) + rr(12, 20, 276, 44, 10, 'none')
  + st('M108 128 Q134 112 134 160 V178 Q134 190 126 200 Q120 214 134 220', INK, 9) + rr(20, 262, 104, 16, 5, F.gra, 7) + rr(30, 94, 78, 170, 12, F.sol) + rr(42, 108, 54, 38, 5, F.is, 7) + sh('M69 160 Q51 186 57 196 Q69 210 81 196 Q87 186 69 160Z', F.natt, 6)
  + mini(B9.bil, [150, 250], [208, 274], .6, .74) + ror('M134 220 L150 228', F.rod, 8);

const flagga = (x, y, d) => st(`M${x} ${y} V${y - 42}`, INK, 7) + sh(`M${x} ${y - 44} L${x + d * 26} ${y - 34} L${x} ${y - 24}Z`, F.rod, 6);
const fotbollsplan = sh('M62 98 H238 L290 284 H10Z', F.blad) + st('M104 106 L98 130 H202 L196 106 M96 280 L104 246 H196 L204 280 M42 180 H258', VIT, 7) + `<ellipse cx="150" cy="182" rx="46" ry="30" fill="none" stroke="#fff" stroke-width="7"/>` + st('M72 108 H228 L276 274 H24Z', VIT, 7)
  + fl('M100 30 H200 V104 H100Z', VIT) + st('M118 32 V102 M136 32 V102 M154 32 V102 M172 32 V102 M190 32 V102 M102 50 H198 M102 68 H198 M102 86 H198', F.gra, 4) + ror('M98 106 V28 H202 V106', VIT, 9) + flagga(60, 102, -1) + flagga(240, 102, 1) + boll(150, 182, .24);

const tegel = (x, y, w, rader) => { let u = ''; for (let r = 0; r < rader.length; r++) { const h = 20, yy = y - (r + 1) * h; for (let k = rader[r][0]; k < rader[r][1]; k++) u += rr(x + k * 34 - (r % 2 ? 17 : 0), yy, 34, h, 3, F.rav, 6); } return u; };
const BYGG = V({ skin: '#c98a5c', hair: '#4a2a18', shirt: F.orange, pants: F.natt, har: 'lugg', skagg: true });
const bygghjalm = sh('M-68 -24 C-72 -72 -40 -98 0 -98 C40 -98 72 -72 68 -24Z', F.sol) + st('M-20 -92 V-62 M20 -92 V-62', INK, 6) + rr(-80, -36, 160, 20, 10, F.sol);
const bom = (x, y, w) => ror(`M${x + 16} ${y} V276 M${x + w - 16} ${y} V276`, F.gra, 6) + rr(x, y - 14, w, 28, 5, VIT) + [0, 1, 2].map((i) => fl(`M${x + 8 + i * (w / 3)} ${y + 10} L${x + 22 + i * (w / 3)} ${y - 10} H${x + 40 + i * (w / 3)} L${x + 26 + i * (w / 3)} ${y + 10}Z`, F.rod)).join('');
const byggarbetsplats = golv + ror('M28 276 V46 M62 276 V46', F.sol, 5) + st('M32 254 L58 224 L32 194 L58 164 L32 134 L58 104 L32 74', INK, 5) + ror('M20 40 H282', F.sol, 13) + st('M45 14 V34 M20 34 L45 14 L200 34', INK, 6) + st('M212 48 V76 M212 76 L184 98 M212 76 L240 98', INK, 6) + rr(166, 98, 92, 15, 4, F.tra, 7)
  + tegel(146, 276, 0, [[0, 4], [1, 4], [0, 4], [1, 4], [0, 4], [3, 4], [3, 4]]) + rr(188, 176, 46, 44, 4, F.is) + st('M211 176 V220', INK, 6)
  + vuxen(BYGG, 98, .68, () => ({ blick: 7, v: [[96, 176], [108, 208]], h: null, pa: st('M128 124 V206 M172 124 V206 M108 180 H192', F.sol, 9), framfor: pahuvud(bygghjalm) })) + A(BYGG, 98, .68, 1, [140, 206], [152, 186]) + bom(168, 244, 118);

const fyr = (x, y) => at(x, y, 1, sh('M-22 0 L-15 -96 H15 L22 0Z', VIT, 7) + fl('M-18.5 -30 H18.5 L17 -54 H-17Z M-15.5 -74 H15.5 L14.5 -92 H-14.5Z', F.rod) + st('M-22 0 L-15 -96 H15 L22 0Z', INK, 7) + rr(-13, -124, 26, 26, 3, F.sol, 7) + sh('M-20 -124 L0 -146 L20 -124Z', F.rod, 7) + st('M-21 -97 H21', INK, 8));
const stuga = (x, c) => rr(x, 112, 50, 66, 3, c, 7) + sh(`M${x - 6} 114 L${x + 25} 82 L${x + 56} 114Z`, F.natt, 7) + rr(x + 14, 138, 22, 40, 3, VIT, 6);
const segel = B9.bat.slice(0, B9.bat.indexOf('<path d="M14 246')), pollare = (x) => rr(x - 9, 226, 18, 26, 5, F.gra, 7) + rr(x - 16, 216, 32, 15, 7, F.gra, 7);
const vag_ = (x, y) => st(`M${x} ${y} q8 -8 16 0 q8 8 16 0`, VIT, 6);
const hamn = sh('M14 166 H286 V268 Q286 284 270 284 H30 Q14 284 14 268Z', F.sjo) + stuga(20, F.rod) + rr(14, 174, 76, 16, 4, F.gra, 7) + sh('M206 184 Q210 164 242 162 Q276 162 286 168 V184Z', F.gra) + fyr(248, 164)
  + mini(segel, [150, 270], [132, 236], .56, .84) + rr(216, 164, 40, 34, 5, VIT, 7) + rr(225, 172, 22, 14, 3, F.is, 5) + sh('M196 194 H288 Q284 234 262 234 H222 Q200 232 196 194Z', F.tall) + st('M203 207 H280', VIT, 6) + vag_(24, 214)
  + rr(12, 250, 276, 36, 6, F.tra) + st('M58 254 V282 M104 254 V282 M150 254 V282 M196 254 V282 M242 254 V282', INK, 5) + st('M68 202 Q48 206 42 226 M198 206 Q186 212 184 226', INK, 6) + at(0, 6, 1, pollare(42) + pollare(184));

export const B = { matsal, gymnastiksal, sjo, station, flygplats, cafe, biograf, museum, moske, fritids, torg, brandstation, polisstation, apotek, bank, hotell, postombud, bensinstation, fotbollsplan, byggarbetsplats, hamn };
