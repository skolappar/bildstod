// School maths: adding and sharing, tens and ones, measures, shapes, money and the grids on the wall.
import * as K from './kit.mjs';
import { barn, armen, van, tofs, blek, apple, hand, pek, nh, kupa, vrid, ogon, kinder, mamma } from './delar.mjs';
import { tal } from './117-siffror2.mjs';
const { huvud, F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff', golv = K.golv(280, 10, 290);

// ---- helpers
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);   // another size, the line as wide as everywhere else
const ap = (x, y, s = 1.3) => stor(x, y, s, apple(0, 0));
const klipp = (n, d, i) => `<clipPath id="m2${n}"><path d="${d}"/></clipPath><g clip-path="url(#m2${n})">${i}</g>`;
const kex = (x, y, r) => ci(x, y, r, F.ljus, 7) + [[-.45, -.4], [.3, -.5], [-.1, .02], [.5, .15], [-.5, .4], [.1, .55]].map(([a, b]) => ci(x + a * r, y + b * r, r * .15, F.brun, 0)).join('');   // 65-verb3
const bubblamoln = (x, y, s = 1) => at(x, y, s, sh('M-58 34 C-90 34 -92 -8 -62 -12 C-66 -46 -26 -58 -8 -42 C12 -62 54 -50 52 -20 C84 -18 86 30 56 34 C38 46 -40 46 -58 34Z', VIT));   // 12-prata
const mynt = (x, y, r = 18) => ci(x, y, r, F.sol, 7) + ci(x, y, r * .5, F.orange, 0);
const rakna = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
const streck = (n, f, w = 6, c = INK) => st([...Array(n)].map((_, i) => f(i)).join(' '), c, w);
const prick = (d, c = F.rod, w = 8, a = '15 17') => st(d, c, w).replace('/>', ` stroke-dasharray="${a}"/>`);
const mjolk = (x, y, s) => stor(x, y, s, rr(-46, -150, 92, 28, 8, F.sjo) + sh('M-64 -72 L-42 -124 H42 L64 -72Z', F.sjo) + rr(-64, -74, 128, 148, 10, VIT) + fl('M-60 -44 Q-28 -50 -26 -22 Q-28 6 -60 2Z M60 -70 V-30 Q28 -26 26 -52 Q26 -64 34 -70Z M-22 70 Q-26 34 4 32 Q34 36 30 70Z', INK));   // the carton of 6-mat
const ax = (x, y, s = 1) => at(x, y, s, st('M0 62 V-20', F.bark, 7) + [30, 12, -6].map((b) => [-1, 1].map((d) => el(d * 12, b, 8, 13, F.sol, 5, d * 30)).join('')).join('') + el(0, -26, 8, 14, F.sol, 5));   // 52-mat2
const mjolpase = (x, y, s) => stor(x, y, s, sh('M-78 -86 L-66 -118 Q-50 -106 -34 -120 Q-18 -106 0 -120 Q18 -106 36 -118 Q52 -108 66 -118 L78 -86 V110 Q78 124 64 124 H-64 Q-78 124 -78 110Z', F.gradde) + st('M-78 -84 H78', INK, 6) + rr(-60, -60, 120, 124, 12, F.sjo, 7) + ax(0, -4, 1.12));
const nalle = (x, y, s = 1) => stor(x, y, s, ror('M-14 30 L-32 40 M14 30 L30 42', F.tra, 13) + sh('M-18 20 Q-28 52 0 54 Q28 52 18 20Z', F.tra) + ror('M-9 52 L-14 68 M9 52 L14 68', F.tra, 13) + ci(-20, -22, 9, F.tra, 7) + ci(20, -22, 9, F.tra, 7) + el(0, 0, 29, 27, F.tra) + el(0, 9, 13, 10, F.gradde, 0) + ci(-11, -5, 4.5, INK, 0) + ci(11, -5, 4.5, INK, 0) + el(0, 5, 5, 3.5, INK, 0));   // 13-vardag

// ---- tens and ones: 23 as two rods and three cubes
const kub = (x, y, c, s = 30) => rr(x, y, s, s, 5, c, 7);
const stav = (x, c) => rr(x, 118, 32, 168, 5, c, 7) + streck(9, (i) => `M${x} ${134.8 + i * 16.8} H${x + 32}`, 5);
const tvatre = (tio) => { const v = (i, pa) => (pa ? i : blek(i)); return v(tal(2, 88, 60, 98, F.rod), tio) + v(tal(3, 208, 60, 98, F.sjo), !tio) + v(stav(46, F.rod) + stav(96, F.rod), tio) + v(kub(188, 144, F.sjo, 40) + kub(188, 194, F.sjo, 40) + kub(188, 244, F.sjo, 40), !tio); };

// ---- the same figure for the edge and the inside
const EL = 'M30 30 H150 V150 H270 V270 H30Z', rut4 = (c) => sh(EL, c, 6) + st('M90 30 V270 M150 150 V270 M210 150 V270 M30 90 H150 M30 150 H150 M30 210 H270', INK, 5);

// ---- a strawberry cake from above and a third of it
const TARTA = ci(0, 0, 132, F.ljus) + ci(0, 0, 112, VIT, 6) + rakna(9, (i) => { const v = (i * 40 - 70) * Math.PI / 180; return stor(Math.cos(v) * 76, Math.sin(v) * 76, 1.4, sh('M0 -17 C-16 -20 -20 -4 0 20 C20 -4 16 -20 0 -17Z', F.rod, 6) + fl('M-9 -18 H9 L0 -9Z', F.tall), i * 40 + 200); });
const P = (v, r = 132) => `${(Math.cos(v * Math.PI / 180) * r).toFixed(1)} ${(Math.sin(v * Math.PI / 180) * r).toFixed(1)}`;
const TREDJE = `M0 0 L${P(-90)} A132 132 0 0 1 ${P(30)}Z`, RESTEN = `M0 0 L${P(30)} A132 132 0 1 1 ${P(-90)}Z`;

export const B = {
  // ---- adding and sharing
  rakna_ihop: (p) => tal(5, 150, 58, 100, F.sjo) + [[84, 162], [98, 224]].map(([x, y]) => ap(x, y).replace(F.rod, F.blad)).join('') + ap(170, 158) + ap(222, 164) + ap(192, 220) + ror('M50 330 L38 262', p.shirt, 34) + ror('M250 330 L262 262', p.shirt, 34) + kupa(p, 42, 252, 1.2, 8) + kupa(p, 258, 252, 1.2, -8, -1) + st('M12 156 H34 M12 180 H26 M288 156 H266 M288 180 H274', INK, 6),
  dela_lika: (p) => { const q = van(p), s = .86, fat = (x) => el(x, 232, 64, 27, VIT, 7), o = (d) => () => ({ vb: null, hb: null, v: null, h: null, blick: d * 5 });   // two on each plate, and the hand lays the third
    return barn(p, 78, s, o(1)) + barn(q, 222, s, o(-1)) + rr(8, 196, 284, 88, 14, F.tra) + fat(78) + fat(222) + [42, 78, 114, 222, 258].map((x) => kex(x, 226, 19)).join('') + armen(p, 78, s, [101, 198], [136, 208], [172, 206], { handen: false }) + kex(186, 220, 19) + ci(170, 206, 11, p.skin, 7); },
  tiokompisar: tal(7, 76, 70, 116, F.rod) + tal(3, 224, 70, 116, F.sjo) + st('M150 46 V94 M126 70 H174', INK, 13) + rr(14, 154, 272, 116, 14, VIT) + rakna(10, (i) => ci(46 + 52 * (i % 5), 186 + 52 * (i / 5 | 0), 20, i < 7 ? F.rod : F.sjo, 7)) + st('M72 158 V266 M124 158 V266 M176 158 V266 M228 158 V266 M18 212 H282', INK, 4),
  rakna_pa_fingrarna: (p) => at(tofs(p) ? -4 : -28, 28, tofs(p) ? .76 : .82, K.nara(p, 'ingen', { blick: 9 }) + at(150, 128, 1.37, ogon(9, 2) + kinder(4) + sh('M-8 24 H20 Q18 42 6 42 Q-6 42 -8 24Z', '#8c2f2a', 6))) + ror('M224 330 V250', p.shirt, 34) + hand(p, 224, 262, 1.05, 4) + ror('M96 330 L120 270', p.shirt, 34) + pek(p, 132, 236, -34, 48),
  uppskatta: (p) => at(4, 8, .97, golv + barn(p, 80, .7, () => ({ blick: 8, face: 'lugn', h: [[196, 214], [178, 170]] })) + ci(138, 106, 6, VIT, 5) + ci(134, 88, 9, VIT, 6) + at(88, 50, .86, bubblamoln(0, 0)) + tal(30, 87, 49, 44, F.lila, 9, 0, 9) + rr(172, 66, 108, 28, 8, F.sjo) + sh('M180 94 H272 Q288 106 288 124 V262 Q288 280 270 280 H182 Q164 280 164 262 V124 Q164 106 180 94Z', F.is) + rakna(30, (i) => { const r = i / 5 | 0, k = i % 5; return ci(178 + k * 23.5 + (r % 2 ? 3 : -1), 266 - r * 23, 11.5, [F.rod, F.sol, F.blad, F.sjo, F.lila][(i * 3 + r) % 5], 5); })),

  // ---- tens, ones, a hundred
  tiotal: tvatre(true), ental: tvatre(false),
  hundrarutan: rr(14, 14, 272, 272, 4, VIT) + fl('M14 122.8 H286 V150 H14Z', F.sol) + fl('M177.2 122.8 h27.2 v27.2 h-27.2Z', F.rod) + streck(9, (i) => `M14 ${41.2 + i * 27.2} H286 M${41.2 + i * 27.2} 14 V286`, 4) + rr(14, 14, 272, 272, 4, 'none')
    + rakna(9, (i) => tal(i + 1, 27.6 + i * 27.2, 27.6, 15, INK, 3, 0)) + rakna(9, (i) => tal(i * 10 + 11, 27.6, 54.8 + i * 27.2, 13, INK, 2.6, 0, 1.5)) + tal(10, 272.4, 27.6, 13, INK, 2.6, 0, 1.5),
  kulram: at(7, 6, .95, ror('M34 284 V22 M266 284 V22', F.tra, 14) + rakna(5, (i) => { const y = 58 + i * 46, n = [3, 7, 5, 2, 6][i], c = [F.rod, F.sol, F.blad, F.sjo, F.lila][i]; return st(`M42 ${y} H258`, INK, 6) + rakna(8, (k) => ci(k < n ? 60 + k * 21 : 240 - (7 - k) * 21, y, 12, c, 6)); }) + ror('M22 22 H278', F.tra, 14) + ror('M14 280 H54 M246 280 H286', F.tra, 14)),

  // ---- shapes and measures
  symmetri: (() => { const v = sh('M146 120 C110 24 14 20 18 96 C20 150 80 164 142 156Z', F.rav) + sh('M142 156 C70 158 30 200 54 246 C82 290 140 240 146 184Z', F.sol) + ci(72, 92, 22, F.sol, 7) + ci(88, 216, 17, F.rod, 7); return v + K.spegla(v) + st('M144 92 Q136 50 112 34 M156 92 Q164 50 188 34', INK, 7) + rr(136, 88, 28, 138, 14, F.brun) + st('M150 18 V282', VIT, 18) + prick('M150 14 V286', F.sjo, 10); })(),
  mata_med_linjal: (p) => at(16, 106, 1, sh('M0 0 L34 -20 V20Z', F.ljus, 7) + fl('M-1 0 L15 -9 V9Z', INK) + rr(34, -20, 150, 40, 4, F.rod) + rr(178, -20, 16, 40, 2, F.stal, 6) + rr(194, -20, 26, 40, 9, F.ros)) + rr(14, 142, 272, 66, 8, F.sol) + streck(13, (i) => `M${i ? 16 + i * 22 : 20} 146 V${i % 5 ? 160 : 174}`) + st('M16 72 V136 M236 72 V136', F.sjo, 7) + ror('M196 330 L190 256', p.shirt, 34) + nh(p, 186, 218, 0, -1),
  meter: (p) => golv + barn(p, 150, .98, () => ({ v: null, h: null })) + rr(8, 182, 284, 46, 5, F.sol) + streck(21, (i) => `M${20 + i * 13} 186 V${i % 10 ? i % 2 ? 194 : 199 : 206}`, 5) + tal(0, 22, 216, 17, INK, 4, 0) + tal(50, 150, 216, 17, INK, 4, 0, 4) + tal(100, 266, 216, 17, INK, 4, 0, 4) + armen(p, 150, .98, [124, 180], [94, 170], [74, 196]) + armen(p, 150, .98, [176, 180], [206, 170], [226, 196]),
  centimeter: at(0, 14, 1, sh('M294 116 H22 Q14 116 14 124 V246 Q14 254 22 254 H294', F.sol) + fl('M36 120 H126 V196 H36Z', F.rod) + streck(29, (i) => `M${36 + i * 9} 118 V${i % 10 ? i % 5 ? 140 : 154 : 180}`, 4) + tal(0, 36, 224, 46, INK, 8, 0) + tal(1, 126, 224, 50, F.rod, 11, 0) + tal(2, 216, 224, 46, INK, 8, 0) + st('M36 40 V96 M126 40 V96 M36 68 H126', INK, 24) + st('M36 40 V96 M126 40 V96 M36 68 H126', F.rod, 11)),
  kilo: ror('M150 270 V60', F.sjo, 13) + sh('M96 284 Q98 256 128 256 H172 Q202 256 204 284Z', F.sjo) + ror('M66 60 H234', F.sjo, 11) + ci(150, 60, 14, F.rod) + st('M66 66 L20 204 M66 66 L112 204 M234 66 L188 204 M234 66 L280 204', INK, 5) + mjolpase(66, 146, .46) + rr(200, 134, 68, 66, 10, F.gra) + rr(222, 112, 24, 22, 6, F.gra, 7) + tal(1, 232, 168, 46, VIT, 9, 0) + sh('M10 202 H122 Q116 232 86 232 H46 Q16 232 10 202Z', F.stal) + sh('M178 202 H290 Q284 232 254 232 H214 Q184 232 178 202Z', F.stal),
  liter: at(-2, -8, .97, mjolk(76, 196, 1) + st('M252 120 Q290 118 290 152 V196 Q290 230 250 226', INK, 22) + st('M252 120 Q290 118 290 152 V196 Q290 230 250 226', F.is, 8) + sh('M164 74 L150 60 H262 L254 260 Q254 270 244 270 H180 Q170 270 170 260Z', F.is) + fl('M170 112 H252 L249 258 Q249 266 242 266 H182 Q174 266 174 258Z', VIT) + st('M168 112 H254', F.rod, 8) + tal(1, 210, 176, 74, F.rod, 13, 0)),
  vinkel: (() => { const x = 34, y = 252, r = 134, c = Math.cos(-.94), d = Math.sin(-.94), a = (q) => `${(x + c * q).toFixed(1)} ${(y + d * q).toFixed(1)}`; return fl(`M${x} ${y} H${x + r} A${r} ${r} 0 0 0 ${a(r)}Z`, F.rosa) + st(`M${x + r} ${y} A${r} ${r} 0 0 0 ${a(r)}`, INK, 26).replaceAll('stroke-linecap="round"', 'stroke-linecap="butt"') + st(`M${x + r} ${y} A${r} ${r} 0 0 0 ${a(r)}`, F.rod, 13).replaceAll('stroke-linecap="round"', 'stroke-linecap="butt"') + st(`M280 ${y} H${x} L${a(272)}`, INK, 21) + st(`M280 ${y} H${x} L${a(272)}`, F.sjo, 9); })(),
  omkrets: (p) => at(24, -5, .84, blek(rut4(F.is)) + st(EL, INK, 32) + st(EL, F.rod, 17)) + ror('M214 344 L204 292', p.shirt, 30) + pek(p, 200, 271, -100, 46),
  area: rut4(F.sjo),
  koordinater: rr(56, 14, 230, 230, 2, VIT, 5) + streck(4, (i) => `M${102 + i * 46} 14 V244 M56 ${60 + i * 46} H286`, 4, F.stal) + st('M56 10 V244 H290', INK, 11) + prick('M194 238 V112', F.rod, 8, '10 16') + prick('M62 106 H188', F.rod, 8, '10 16') + ci(194, 106, 17, F.rod) + [1, 2, 3, 4].map((i) => tal(i, 56 + i * 46, 272, 32, i === 3 ? F.rod : F.gra, 7, 0) + tal(i, 26, 244 - i * 46, 32, i === 3 ? F.rod : F.gra, 7, 0)).join(''),
  tabell: (p) => { const q = van(p); return rr(12, 12, 276, 276, 12, VIT) + fl('M16 16 H284 V96 H16Z M16 16 H96 V284 H16Z', F.is) + ap(144, 56, 1.2) + K.boll(240, 56, 26, F.sjo) + huvud(54, 146, p, 'glad', { s: tofs(p) ? .34 : .42 }) + huvud(54, 240, q, 'glad', { s: .42 }) + st('M96 14 V286 M192 14 V286 M14 96 H286 M14 192 H286', INK, 7) + rr(12, 12, 276, 276, 12, 'none') + [[144, 144, 2], [240, 144, 1], [144, 240, 1], [240, 240, 3]].map(([x, y, n]) => rakna(n, (i) => st(`M${x + (i - (n - 1) / 2) * 20} ${y - 24} v48`, F.rod, 9))).join(''); },
  tredjedel: at(144, 160, .98, blek(klipp('t1', RESTEN, TARTA) + st(RESTEN) + st(`M0 0 L${P(150)}`))) + at(158, 146, .98, klipp('t2', TREDJE, TARTA) + st(TREDJE)),

  // ---- money
  ett_mynt: ci(150, 150, 132, F.sol) + ci(150, 150, 108, F.sol, 6) + streck(28, (i) => `M${(150 + Math.cos(i * Math.PI / 14) * 117).toFixed(1)} ${(150 + Math.sin(i * Math.PI / 14) * 117).toFixed(1)} L${(150 + Math.cos(i * Math.PI / 14) * 125).toFixed(1)} ${(150 + Math.sin(i * Math.PI / 14) * 125).toFixed(1)}`, 5) + tal(1, 148, 150, 132, F.orange, 26),
  sedel: at(6, 6, .96, vrid(-6, 150, 150, rr(-138, -78, 276, 156, 8, F.blad) + rr(-122, -62, 244, 124, 6, 'none', 5) + ci(68, 0, 44, F.gradde, 7) + K.gran(68, 34, .4) + tal(100, -50, 0, 54, VIT, 9, 10, 4))),
  pris: (p) => at(-12, 4, 1, nalle(92, 88, 1.55)) + st('M96 146 Q150 120 176 158', INK, 6) + vrid(8, 194, 206, sh('M-96 0 L-60 -58 H84 Q94 -58 94 -48 V48 Q94 58 84 58 H-60Z', F.sol) + ci(-62, 0, 9, VIT, 6) + tal(20, 20, 0, 74, F.rod, 14, 0, 12)),
  vaxel: (p) => rr(196, 96, 92, 34, 7, F.is, 7) + rr(186, 126, 106, 98, 8, F.natt) + rakna(9, (i) => rr(202 + (i % 3) * 27, 140 + (i / 3 | 0) * 24, 18, 14, 4, i === 8 ? F.blad : VIT, 4)) + mjolk(52, 170, .7) + rr(8, 220, 284, 66, 8, F.tra)
    + ror('M52 336 L70 240', p.shirt, 34) + stor(96, 206, 1, sh('M-36 34 C-44 8 -28 -4 -8 4 Q16 12 44 0 Q62 -8 66 4 Q64 26 40 38 Q8 52 -20 50Z', p.skin) + st('M-22 24 Q-2 12 16 26', INK, 6)) + mynt(100, 188, 19) + mynt(134, 184, 19) + mynt(152, 130, 20) + ror('M318 30 L232 66', F.rod, 34) + nh(mamma, 196, 82, -112, -1),
};
