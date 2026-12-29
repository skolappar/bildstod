// Cooking and baking, step by step: close to, one or two hands and the thing, very large, in the middle of the step.
// The same blue bowl, the same white table and the same glass all the way, so that the pictures can stand in a row.
import * as K from './kit.mjs';
import { ogon, oro, kinder, pek, inte, van, tofs, nar, narm, mamma, MUN } from './delar.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff';

// ---- hands and small parts (arma, grepp, nyp, skiva, anga: as in 17-hander; jordgubbe: 6-mat; virvel: 91-koksverb)
export const arma = (p, d, w = 40) => ror(d, p.shirt, w);
export const grepp = (p, x, y, r = 0, s = 1.12) => at(x, y, s, sh('M12 -25 H-12 Q-31 -25 -29 -12 Q-37 -6 -31 2 Q-37 9 -30 15 Q-31 27 -14 27 H12 Q30 26 30 0 Q30 -25 12 -25Z', p.skin, 7) + st('M-27 -11 H-6 M-29 2 H-8 M-28 14 H-8', INK, 5), r); // a fist, the fingers to the left
export const greppv = (p, x, y, r = 0, s = 1.12) => at(x, y, 1, K.spegla(grepp(p, 0, 0, 0, s), 0), r);
// Thumb and first finger that pinch: the tips at x, y, the hand to the right of them, turned by r.
export const nyp = (p, x, y, r = 0, d = 1) => { const t = 'M4 7 Q20 17 44 14', i = 'M2 -7 Q20 -20 46 -12'; return at(x, y, 1, `<g transform="scale(1 ${d})">` + ci(52, 3, 28, INK, 0) + st(t, INK, 28) + st(t, p.skin, 14) + st(i, INK, 29) + st(i, p.skin, 15) + ci(52, 3, 21, p.skin, 0) + el(38, 1, 23, 7.5, p.skin, 0) + st('M12 2 Q26 4 38 2', INK, 5) + '</g>', r); };
// A flat hand from the side: the wrist at 0,0, the fingers to the right, the palm up (d -1: down).
export const flat = (p, x, y, r = 0, d = 1, sp = 1) => at(x, y, 1, `<g transform="scale(${sp} ${d})">` + sh('M-16 -17 H18 Q24 -40 40 -38 Q52 -34 46 -12 H104 Q120 -10 118 2 Q116 12 100 13 L40 22 Q10 26 -16 18Z', p.skin, 7) + st('M60 2 H94', INK, 5) + '</g>', r);
export const anga = (x, y, c = INK) => st(`M${x} ${y} q-12 -12 0 -24 q12 -12 0 -24`, c, 7);
const skiva = (y = 256) => rr(10, y, 280, 28, 11, F.tra);
const rad = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const prick = (l, c = INK, r = 4) => l.map(([x, y, q]) => ci(x, y, q || r, c, 0)).join('');
const jordgubbe = (x, y, s = 1, r = 0) => at(x, y, s, sh('M0 78 C-34 68 -72 14 -64 -26 C-58 -56 -20 -60 0 -46 C20 -60 58 -56 64 -26 C72 14 34 68 0 78Z', F.rod, 12) + [[-34, 0], [0, 6], [34, 0], [-16, 36], [18, 36]].map(([a, b]) => el(a, b, 6, 9, F.sol, 0)).join('') + sh('M0 -50 Q-22 -72 -50 -56 Q-44 -34 -22 -36 Q-14 -20 0 -18 Q14 -20 22 -36 Q44 -34 50 -56 Q22 -72 0 -50Z', F.blad, 11), r);
const stjarna = (x, y, r, c, w = 7) => sh(Array.from({ length: 10 }, (_, i) => { const v = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .54 : r; return [+(x + Math.cos(v) * q).toFixed(1), +(y + Math.sin(v) * q).toFixed(1)]; }), c, w).replace(/"\s+fill=/, 'Z" fill=');
const bunke = (x, y, inne, b = 116) => el(x, y, b, 28, F.is) + inne + sh(`M${x - b} ${y} Q${x} ${y + 56} ${x + b} ${y} C${x + b - 4} ${y + 50} ${x + 74} ${y + 76} ${x + 34} ${y + 76} H${x - 34} C${x - 74} ${y + 76} ${x - b + 4} ${y + 50} ${x - b} ${y}Z`, F.sjo) + st(`M${x - b + 24} ${y + 34} Q${x - b + 34} ${y + 52} ${x - b + 54} ${y + 60}`, VIT, 8);
// a carton of milk on its side, the spout to the right at 78,0
const mjolk = (x, y, r, s = 1.15, sp = 1) => at(x, y, s, `<g transform="scale(${sp} 1)">` + sh('M-96 -34 H26 V36 H-96Z', VIT) + fl('M-56 -30 Q-16 -30 -22 -8 Q-40 6 -56 -8Z M-24 32 Q-20 12 2 14 Q18 18 18 32Z M-92 8 Q-74 6 -72 32 H-92Z', INK) + sh('M26 -34 L62 -16 V18 L26 36Z', F.sjo) + rr(56, -20, 18, 40, 5, F.sjo, 7) + '</g>', r);
// a glass on the table and what is poured into it
const GLAS = 'M50 136 H158 L144 276 H64Z', bordet = rr(8, 274, 284, 18, 8, F.tra);
const iglas = (c, strale) => bordet + sh(GLAS, VIT) + fl('M58 190 Q82 182 104 190 T150 190 L141 272 H67Z', c) + strale + st('M56 190 Q82 182 104 190 T152 190', INK, 5) + sh(GLAS, 'none');
const morot = (blast = true) => (blast ? sh('M-6 -76 C-40 -92 -50 -126 -34 -144 C-18 -132 -6 -108 -2 -80Z M6 -76 C40 -92 50 -126 34 -144 C18 -132 6 -108 2 -80Z', F.tall) + sh('M0 -72 C-20 -98 -18 -132 0 -150 C18 -132 20 -98 0 -72Z', F.blad) : '') + sh('M0 -84 C36 -90 58 -72 52 -40 C44 20 26 104 10 146 Q0 162 -10 146 C-26 104 -44 20 -52 -40 C-58 -72 -36 -90 0 -84Z', F.orange);
const gurkskiva = (x, y, a, b, r = 0) => el(x, y, a, b, F.tall, 7, r) + el(x, y, a - 6, b - 7, F.gradde, 0, r) + el(x, y, a * .42, b * .5, F.blad, 0, r);
const kott = (x, y, r) => ci(x, y, r, F.bark, r > 30 ? 8 : 7) + prick([[x - r * .35, y - r * .3], [x + r * .3, y - r * .1], [x - r * .05, y + r * .4]], F.brun, r > 30 ? 6 : 3.5) + (r > 30 ? st(`M${x - r * .6} ${y - r * .3} Q${x - r * .5} ${y - r * .6} ${x - r * .2} ${y - r * .7}`, F.ljus, 7) : '');
const form = (x, y, rx, c, h = rx * 1.1) => { const n = 7, u = rx * .72, X = (i, b) => (x - b + 2 * b * i / n).toFixed(1); return sh(`M${x - rx} ${y} L${x - u} ${y + h} Q${x} ${y + h + rx * .24} ${x + u} ${y + h} L${x + rx} ${y}Z`, c, 7) + st([1, 2, 3, 4, 5, 6].map((i) => `M${X(i, rx)} ${y + rx * .3} L${X(i, u)} ${y + h}`).join(' '), INK, 5) + el(x, y, rx, rx * .32, VIT, 7); };
const klockan = (x, y, m, t) => K.klocka(x, y, 32, t, m) + rad(4, (i) => { const v = i * Math.PI / 2; return ci(x + Math.cos(v) * 24, y + Math.sin(v) * 24, 2.6, INK, 0); });

export const B = {
  // a measure drawn through the bag, the heap struck off with a knife
  mata_mjol: (p) => sh('M52 184 C70 160 96 168 124 158 C152 166 182 160 200 184Z', VIT) + sh('M36 188 L54 174 L72 188 L90 174 L108 188 L126 174 L144 188 L162 174 L180 188 L198 174 L214 188 V292 H36Z', F.gradde) + rr(84, 212, 84, 76, 8, F.sjo, 7) + ror('M126 282 V238', F.sol, 5) + [[-1, 266], [1, 266], [-1, 249], [1, 249]].map(([d, y]) => el(126 + d * 12, y, 7, 10, F.sol, 5, d * 30)).join('') + el(126, 231, 7, 10, F.sol, 5)
    + ror('M66 82 H30', F.rod, 16) + sh('M60 74 C66 48 84 34 102 40 C116 34 134 46 144 70Z', VIT) + sh('M56 70 H176 L164 142 Q162 152 150 152 H82 Q70 152 68 142Z', F.rod) + st('M78 100 H104 M80 122 H98', VIT, 6) + [[196, 106, 6], [190, 134, 5], [212, 128, 4.5], [204, 152, 5]].map(([x, y, r]) => ci(x, y, r, VIT, 4.5)).join('')
    + sh('M118 50 H214 V70 H128 Q116 64 118 50Z', F.stal, 7) + rr(206, 47, 60, 26, 10, F.natt) + arma(p, 'M-20 170 L10 120') + greppv(p, 32, 84, 0, 1.1) + arma(p, 'M324 -4 L276 36') + grepp(p, 246, 60, 0, 1.15) + K.fart('M162 26 H198 M150 12 H184'),

  halla_i_mjolk: (p) => bunke(156, 210, el(156, 214, 92, 19, F.gradde, 6) + ci(104, 212, 15, F.sol, 6) + el(204, 216, 26, 7, VIT, 5)) + st('M198 104 Q212 114 212 146 V204', INK, 28) + st('M198 104 Q212 114 212 146 V208', VIT, 14) + mjolk(116, 66, 22, 1.12) + arma(p, 'M-20 210 L36 146') + greppv(p, 62, 96, -36, 1.2) + K.droppe(240, 180, .9, VIT) + K.droppe(182, 184, .8, VIT) + K.droppe(256, 200, .7, VIT),

  halla_i_formen: (p) => rr(8, 276, 284, 16, 7, F.tra) + sh('M52 196 H248 L230 278 H70Z', F.gra) + el(150, 196, 98, 20, F.stal) + el(150, 200, 78, 11, F.sol, 6) + st('M74 226 L82 264 M106 232 L110 264 M150 234 V264 M194 232 L190 264 M226 226 L218 264', INK, 5)
    + sh('M152 92 C172 96 178 116 176 146 V196 Q158 208 134 196 V150 C132 132 124 122 112 112Z', F.sol)
    + at(92, 74, 1, sh('M-78 -12 C-82 40 -50 72 -14 74 H14 C50 72 82 40 78 -12Z', F.sjo) + el(0, -12, 78, 26, F.is) + sh('M-52 -14 Q0 -26 60 -20 Q80 -16 77 -6 Q60 14 0 12 Q-46 8 -52 -14Z', F.sol, 6) + st('M-52 26 Q-40 48 -20 56', VIT, 7), 50)
    + arma(p, 'M-20 150 L16 124') + greppv(p, 40, 98, 20, 1.2) + st('M152 114 V170', VIT, 7),

  // first the pale buns in front of the dark oven, then the door closed on them and the light on
  satta_in_i_ugnen: () => { const ram = (y, f, i) => rr(8, y, 284, 138, 18, f, 0) + i + rr(8, y, 284, 138, 18, 'none'), kropp = rr(58, 14, 184, 126, 10, F.stal) + [92, 131, 169, 208].map((x) => ci(x, 28, 6, F.natt, 5)).join('');
    const bulle = (x, y, s) => at(x, y, s, sh('M-24 10 C-26 -6 -12 -11 0 -11 C12 -11 26 -6 24 10Z', F.gradde, 7)), vante = (x, y, s = .74) => at(x, y, s, `<g transform="scale(-1 1)">` + sh('M-26 34 V-14 Q-26 -44 -4 -44 Q16 -44 18 -26 Q30 -44 42 -34 Q48 -22 30 -4 L22 12 V34Z', F.rod, 9) + st('M-14 6 L6 26 M-12 -20 L10 2', VIT, 7) + rr(-34, 28, 64, 24, 9, F.gradde, 9) + '</g>', 90);
    const hall = sh('M10 86 H40 V116 H10Z', mamma.shirt, 7) + vante(62, 100);
    return ram(6, F.is, kropp + rr(74, 42, 152, 54, 6, INK) + st('M84 58 H216', F.natt, 5) + sh('M66 100 H234 L246 138 H54Z', F.stal, 7) + sh('M96 74 H204 L226 122 H74Z', F.gra, 7) + sh('M74 122 H226 V130 H74Z', F.stal, 6) + [[124, 88, .66], [176, 88, .66], [114, 110, .86], [150, 110, .86], [186, 110, .86]].map((b) => bulle(...b)).join('') + hall + K.spegla(hall))
      + ram(156, F.gradde, at(0, 150, 1, kropp + rr(66, 44, 168, 92, 8, F.stal, 7) + rr(82, 70, 136, 54, 7, F.sol, 7) + [[112, 97, .72], [150, 97, .72], [188, 97, .72]].map((b) => bulle(...b)).join('') + rr(88, 105, 124, 9, 3, F.gra, 5) + ror('M90 57 H210', F.gra, 7) + K.spegla(sh('M10 52 H70 V82 H10Z', mamma.shirt, 7) + vante(92, 66)))); },

  // chocolate batter on a wooden spoon, the bowl beside
  slicka_skeden: (p) => { const T = tofs(p), a = T ? [6, 78, .72] : [-40, 20, .95], x = T ? 222 : 236, y = T ? 164 : 142;
    return at(...a, nar(p, 'ingen', ogon(8, 0) + kinder(4) + sh('M-16 20 Q8 24 36 16 Q38 40 12 41 Q-12 40 -16 20Z', MUN, 6) + fl('M-36 30 q8 -8 14 2 q-2 9 -14 6Z M-4 42 q8 -4 12 2 q-4 7 -12 4Z', F.brun), { lut: 4 }))
      + at(x, y, 1, ror('M0 30 V120', F.ljus, 13) + sh('M-32 -34 C-26 -70 26 -70 32 -34 C38 4 22 32 0 34 C-22 32 -38 4 -32 -34Z', F.ljus) + sh('M-32 -34 C-26 -70 26 -70 32 -34 C38 0 26 18 14 22 V42 Q8 50 2 42 V28 C-20 30 -38 4 -32 -34Z', F.brun) + st('M6 -44 Q14 -44 18 -34', F.tra, 7), 8)
      + at(...a, at(150, 128, 1.4, sh('M8 24 Q34 14 62 2 Q82 -2 82 14 Q82 27 64 31 Q36 42 10 38Z', F.ros, 6) + st('M20 31 L60 17', MUN, 4), 4)) + narm(p, `M${x + 34} 344 L${x - 8} ${y + 112}`) + grepp(p, x - 14, y + 98, 8, 1.25); },

  // the paper cases into the holes, one at a time
  lagga_i_muffinsformar: (p) => sh('M44 96 H256 L292 276 Q294 290 280 290 H20 Q6 290 8 276Z', F.stal) + [70, 150, 230].map((x) => el(x, 142, 36, 15, INK, 0) + el(x, 146, 29, 9, F.gra, 0)).join('') + form(70, 114, 36, F.ros, 36) + form(150, 114, 36, F.sjo, 36) + [58, 150, 242].map((x) => el(x, 240, 44, 21, INK, 0) + el(x, 245, 36, 14, F.gra, 0)).join('') + form(58, 196, 43, F.blad, 50) + form(150, 196, 43, F.sol, 50)
    + at(0, 0, 1, form(222, 62, 40, F.rod, 46)) + arma(p, 'M330 -20 L296 16') + nyp(p, 252, 52, -26),

  stro_pa_strossel: (p) => { const C = [F.sjo, F.rod, F.sol, F.lila, F.blad, F.orange], s = (l) => l.map(([x, y, r], i) => at(x, y, 1, rr(-10, -5, 20, 10, 5, C[i % 6], 5), r)).join('');
    return sh('M70 196 H214 L196 288 H88Z', F.sjo) + st('M96 206 L106 280 M128 210 V282 M160 210 L156 282 M188 206 L178 280', INK, 5) + sh('M56 196 C36 176 50 150 72 152 C64 124 96 112 108 122 C108 96 132 90 146 84 C146 100 178 104 176 124 C200 116 220 134 212 154 C238 154 246 180 226 196 Q142 214 56 196Z', F.ros) + st('M74 156 Q130 176 206 156 M110 126 Q140 140 172 126', INK, 5)
      + s([[84, 178, 20], [118, 184, -40], [150, 186, 30], [186, 180, -20], [108, 150, 60], [144, 158, 0], [178, 146, 40], [142, 116, -30], [212, 176, 70], [66, 184, -60]]) + s([[132, 72, 70], [176, 88, 20], [108, 92, -30], [206, 108, 80], [156, 58, -50], [92, 62, 40], [200, 76, -10]]) + arma(p, 'M318 -16 L228 14') + nyp(p, 150, 36, -18); },

  skala_morot: (p) => arma(p, 'M-20 280 L44 222') + at(150, 132, .95, morot() + sh('M0 -84 C36 -90 58 -72 52 -40 L48 -8 Q4 0 -46 -8 L-52 -40 C-58 -72 -36 -90 0 -84Z', F.rav) + st('M-44 -46 H-24 M42 -50 H26 M-32 -24 H-14 M36 -26 H20', INK, 5) + st('M-14 26 L-6 82', F.sol, 8), -98) + greppv(p, 72, 172, -30, 1.2)
    + st('M146 176 C160 194 144 212 158 230 C172 246 152 262 166 284', INK, 29) + st('M146 176 C160 194 144 212 158 230 C172 246 152 262 166 284', F.orange, 15)
    + at(14, 6, 1, ror('M136 56 L116 68 L122 176 L146 178 L136 56', F.stal, 5) + ror('M130 62 L176 24', F.rod, 15) + arma(p, 'M326 34 L240 24') + grepp(p, 194, 28, -4, 1.2)) + K.fart('M188 206 L194 228 M206 200 L214 220'),

  // peeled half-way: three flaps, the hand draws the last one down
  skala_banan: (p) => sh('M98 150 C74 150 40 168 28 214 C58 200 92 206 116 226Z', F.sol) + sh('M104 176 C98 100 108 40 128 18 Q142 6 156 18 C178 46 186 110 178 176Z', F.gradde) + st('M126 60 C120 92 120 120 122 146 M152 50 C158 84 158 112 156 140', F.ljus, 7) + sh('M96 150 C108 176 120 186 132 150 C146 188 158 188 178 146 C186 190 176 250 158 292 H112 C96 250 90 196 96 150Z', F.sol) + st('M132 156 V288', F.tra, 6)
    + sh('M178 146 C194 118 226 108 254 128 C240 136 212 152 200 188 Q184 214 172 216Z', F.sol) + st('M188 162 Q206 134 236 130', F.gradde, 7) + arma(p, 'M320 40 L286 78') + nyp(p, 246, 128, -48) + arma(p, 'M-20 292 L46 262') + greppv(p, 104, 248, -14, 1.3) + K.fart('M216 72 Q236 74 244 92 M206 92 Q220 92 226 104'),

  skala_agg: (p) => rr(8, 272, 284, 18, 8, F.tra) + arma(p, 'M-20 270 L36 226') + sh('M140 16 C188 16 224 92 224 150 C224 214 186 254 140 254 C94 254 56 214 56 150 C56 92 92 16 140 16Z', VIT) + sh('M57 138 L82 114 L98 140 L124 118 L142 150 L168 130 L184 156 L204 134 L224 152 C224 214 186 254 140 254 C94 254 56 214 56 150Z', F.ljus) + st('M112 162 L124 182 L116 198 M170 168 L160 188 L174 206', INK, 5) + st('M92 80 Q100 54 116 42', F.is, 9)
    + greppv(p, 66, 206, -22, 1.3) + at(212, 96, 1, sh('M-30 16 L-22 -10 L-10 -4 L0 -22 L12 -12 L26 -18 L24 14 Q-4 32 -30 16Z', F.ljus, 7), 10) + arma(p, 'M320 12 L276 48') + nyp(p, 222, 86, -36) + [[236, 262, 0], [264, 262, 180], [214, 234, 130], [250, 232, 60]].map(([x, y, r]) => at(x, y, 1, sh('M-13 6 L-5 -8 L3 -3 L12 -7 L11 6Z', F.ljus, 6), r)).join(''),

  skolja_frukt: (p) => ror('M274 36 H184 Q150 36 150 60', F.stal, 24) + rr(198, 6, 60, 16, 8, F.rod, 7) + ci(202, 146, 38, F.orange) + st('M190 124 h.1 M216 132 h.1 M210 152 h.1', F.tra, 7)
    + at(98, 134, 1.7, st('M0 -16 Q0 -28 8 -32', INK, 5) + sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 5) + st('M-14 -2 Q-13 -9 -8 -11', VIT, 4)) + [[132, 130], [168, 130], [150, 152], [120, 156], [180, 158], [150, 122]].map(([x, y]) => ci(x, y, 17, F.lila, 7) + st(`M${x - 8} ${y - 2} Q${x - 7} ${y - 8} ${x - 1} ${y - 9}`, VIT, 4)).join('')
    + st('M150 72 V126', F.sjo, 18) + rr(126, 56, 48, 18, 7, F.stal, 7) + sh('M118 122 Q150 100 182 122 Q190 136 174 134 Q160 122 150 134 Q138 122 126 134 Q110 136 118 122Z', F.sjo, 6)
    + sh('M36 164 H264 C264 216 220 246 180 246 H120 C80 246 36 216 36 164Z', F.stal) + [[78, 188], [114, 188], [150, 188], [186, 188], [222, 188], [96, 212], [132, 212], [168, 212], [204, 212], [122, 231], [150, 231], [178, 231]].map(([x, y]) => ci(x, y, 6.5, INK, 0)).join('')
    + [[104, 268], [138, 276], [172, 276], [200, 266], [50, 104], [206, 92]].map(([x, y]) => K.droppe(x, y, .9)).join('') + arma(p, 'M-16 290 L8 232') + greppv(p, 28, 188, 0, 1.1) + arma(p, 'M316 290 L292 232') + grepp(p, 272, 188, 0, 1.1),

  skiva_gurka: (p) => skiva(254) + sh('M10 176 H142 V252 H10 C2 230 2 198 10 176Z', F.tall) + st('M40 196 H74 M88 208 H120 M58 236 H104', F.blad, 8) + gurkskiva(142, 214, 18, 38)
    + [[190, 220, 15, 33, 10], [214, 224, 16, 32, 22], [238, 229, 18, 31, 36]].map((a) => gurkskiva(...a)).join('') + gurkskiva(262, 240, 26, 15, 6) + at(164, 166, 1, sh('M-12 -80 H16 V86 Q-4 82 -10 60Z', F.stal, 7) + rr(-14, -150, 32, 78, 12, F.rod), 5) + arma(p, 'M318 14 L240 44') + grepp(p, 190, 50, 4, 1.2) + arma(p, 'M-16 84 L40 130') + at(66, 176, 1, grepp(p, 0, 0, -110, 1.15)) + K.fart('M122 90 V118 M212 104 V130'),

  riva_morot: (p) => skiva(258) + ror('M86 44 V30 Q86 16 112 16 Q138 16 138 30 V44', F.rod, 8) + sh('M74 42 H150 L176 254 H48Z', F.stal) + [70, 98, 126, 154, 182].map((y, i) => [0, 1, 2, 3].map((k) => el(84 - i * 2.6 + k * (18.5 + i * 1.7), y, 6, 7, INK, 0)).join('')).join('')
    + sh('M12 256 C10 236 34 236 42 226 C60 210 76 222 88 212 C110 198 136 208 150 220 C174 220 206 236 206 256Z', F.orange) + ['M34 246 q14 -16 30 0', 'M78 236 q10 -16 28 -2', 'M122 246 q12 -16 30 0', 'M58 222 l22 10', 'M138 222 l-18 12', 'M166 238 l22 8', 'M94 250 l20 -4'].map((d) => st(d, INK, 5)).join('') + ['M60 200 l-14 10', 'M108 196 q10 6 6 16', 'M148 190 q12 6 8 18'].map((d) => ror(d, F.orange, 5)).join('')
    + at(200, 118, .84, morot() + st('M-50 -36 H-26 M46 -10 H24 M-36 30 H-16 M22 78 H8', INK, 6), 62) + arma(p, 'M322 254 L246 160') + grepp(p, 218, 126, 24, 1.3) + K.fart('M176 44 L182 66 M196 38 L202 58'),

  // the slice comes down on the bread; the cheese it was cut from behind
  lagga_pa_ost: (p) => at(66, 74, .92, sh('M-58 4 L40 -46 Q64 -34 64 0 V6Z', F.sol) + sh('M-58 4 H64 V50 H-58Z', F.sol) + ci(-28, 28, 9, F.orange, 6) + ci(16, 26, 12, F.orange, 6) + el(26, -14, 10, 6, F.orange, 5)) + el(148, 256, 138, 30, VIT)
    + sh('M36 218 Q34 196 52 190 L68 170 Q74 160 90 160 H210 Q226 160 232 170 L246 190 Q264 196 262 218 V236 Q258 256 232 256 H66 Q40 256 36 236Z', F.bark) + sh('M36 216 Q34 196 52 190 L68 170 Q74 160 90 160 H210 Q226 160 232 170 L246 190 Q264 196 262 216 Q258 236 232 236 H66 Q40 236 36 216Z', F.ljus) + prick([[54, 214], [70, 222], [66, 200], [226, 216], [240, 206], [88, 226], [210, 226]], F.tra)
    + sh('M58 206 C92 198 112 172 126 112 L244 100 C238 164 216 202 182 222Z', F.sol) + el(118, 190, 13, 8, F.orange, 6, -20) + el(156, 152, 14, 13, F.orange, 6) + el(176, 192, 14, 8, F.orange, 6, -20) + el(208, 142, 9, 10, F.orange, 5) + arma(p, 'M320 -14 L272 30') + nyp(p, 218, 96, -46),

  blanda_sallad: (p) => { const lov = (x, y, r, c, s = 1) => at(x, y, s, sh('M0 30 C-34 26 -40 -4 -24 -12 C-26 -32 -4 -38 2 -28 C20 -38 36 -18 28 -6 C42 6 28 28 0 30Z', c, 7) + st('M0 24 V-10', INK, 5), r), tom = (x, y) => ci(x, y, 21, F.rod, 7) + ci(x, y, 11, F.ros, 0) + prick([[x - 5, y - 2], [x + 5, y - 2], [x, y + 6]], F.sol, 3);
    return ror('M40 60 L104 142 M260 60 L196 142', F.ljus, 15) + lov(72, 146, -20, F.blad, 1.1) + lov(228, 146, 20, F.blad, 1.1) + lov(118, 126, -8, F.tall, 1.1) + lov(182, 126, 10, F.blad, 1.1) + el(106, 146, 24, 34, F.ljus, 8, -38) + el(194, 146, 24, 34, F.ljus, 8, 38) + lov(150, 142, 0, F.blad, 1.2) + tom(96, 160) + gurkskiva(204, 160, 22, 22) + tom(174, 166) + gurkskiva(130, 164, 20, 20) + lov(124, 56, -24, F.blad, .9) + tom(172, 44) + gurkskiva(152, 88, 17, 17)
      + sh('M28 168 H272 C268 236 222 286 180 286 H120 C78 286 32 236 28 168Z', F.tra) + st('M58 204 Q70 238 96 256', F.ljus, 9) + arma(p, 'M-20 -10 L14 24') + greppv(p, 46, 62, 24, 1.2) + arma(p, 'M320 -10 L286 24') + grepp(p, 254, 62, -24, 1.2) + K.fart('M98 24 Q88 34 88 46 M200 22 Q210 32 210 44'); },

  // half a banana still whole, the rest pressed flat with the marks of the fork
  mosa_banan: (p) => ci(150, 164, 126, F.sjo) + ci(150, 164, 102, F.is, 6) + at(8, 8, .92, sh('M58 40 Q72 26 86 38 L90 62 C96 108 120 142 156 164 L138 188 L128 176 L112 212 L96 218 C54 174 46 114 62 66Z', F.sol) + sh('M58 40 Q72 26 86 38 L89 58 Q76 68 62 64Z', F.brun, 7) + st('M76 84 C78 118 92 148 112 172', F.tra, 7))
    + sh('M128 146 C136 154 142 158 150 160 C158 146 180 146 190 156 C206 146 228 156 226 174 C242 184 236 208 220 210 C214 228 188 232 176 222 C160 232 136 226 132 212 C120 212 112 206 106 200 L122 170 L130 178Z', F.gradde) + st('M154 178 L192 216 M136 192 L160 216', F.tra, 6)
    + at(196, 172, 1.1, ror('M0 -36 V-104', F.stal, 9) + sh('M-28 26 V-20 Q-28 -44 0 -44 Q28 -44 28 -20 V26 H18 V-10 H9 V26 H-9 V-10 H-18 V26Z', F.stal, 6), 34) + arma(p, 'M330 -4 L276 56') + grepp(p, 256, 80, -28, 1.25) + K.fart('M168 86 L178 102 M148 98 L158 114'),

  mixa_smoothie: (p) => at(-26, 0, 1, rr(92, 10, 116, 26, 10, F.natt) + ror('M222 76 H252 Q270 76 268 96 L262 142 Q260 158 244 158 H218', F.natt, 9) + sh('M66 40 H234 L210 204 H90Z', F.is) + fl('M70 66 Q100 56 128 72 Q146 86 158 72 Q182 54 230 64 L210 200 H90Z', F.ros) + st('M70 66 Q100 56 128 72 Q146 86 158 72 Q182 54 230 64', INK, 6)
    + st('M96 118 C120 142 186 138 212 104 M104 158 C130 178 176 172 200 142', VIT, 8) + jordgubbe(112, 100, .36, -40) + jordgubbe(184, 146, .36, 50) + ci(142, 146, 9, F.natt, 5) + ci(176, 104, 9, F.natt, 5) + ci(124, 180, 9, F.natt, 5) + ci(156, 184, 9, F.natt, 5) + sh('M66 40 H234 L210 204 H90Z', 'none') + sh('M86 204 H214 L238 278 Q240 290 228 290 H72 Q60 290 62 278Z', F.natt) + ci(150, 248, 22, F.sol) + ci(98, 252, 8, F.stal, 5))
    + arma(p, 'M324 296 L238 262') + at(204, 254, 1.2, pek(p, 0, 0, -172, 58)) + K.fart('M24 92 Q14 104 24 116 M30 134 Q20 146 30 158 M252 38 Q264 50 254 62'),

  // round and round with the wooden spoon
  rora_i_smeten: (p) => el(146, 158, 138, 62, F.is) + el(146, 166, 114, 46, F.sol, 7) + st('M66 170 C70 138 226 136 226 168 C224 198 112 198 112 172 C114 156 178 154 180 170', F.rav, 8) + ror('M176 168 L232 34', F.tra, 15) + sh('M150 158 C158 146 188 148 198 160 C200 178 160 184 150 172Z', F.tra) + fl('M146 170 Q172 188 202 170 L204 184 Q174 196 144 184Z', F.sol)
    + sh('M8 158 Q146 282 284 158 C284 236 240 288 186 288 H106 C52 288 8 236 8 158Z', F.sjo) + st('M36 214 Q48 244 76 260', VIT, 8) + arma(p, 'M336 -10 L262 48') + grepp(p, 222, 62, 14, 1.25) + arma(p, 'M-24 96 L6 134') + greppv(p, 26, 168, 40, 1.15) + K.fart('M112 74 Q76 78 54 96 M118 92 Q96 94 80 104'),

  // the cutter lifts a star; the holes it leaves show the table
  ta_ut_kakor_med_matt: (p) => rr(8, 96, 284, 192, 14, F.ljus) + sh('M34 134 C80 108 210 110 254 130 C276 150 268 190 272 220 C270 260 230 270 190 266 C140 276 80 274 46 262 C20 240 30 190 24 170 Q24 146 34 134Z', F.bark) + stjarna(80, 214, 38, F.ljus) + stjarna(148, 226, 34, F.ljus) + stjarna(224, 206, 38, F.ljus) + stjarna(84, 152, 22, F.ljus, 6) + st('M196 146 h20 M108 254 h16', F.brun, 6)
    + stjarna(144, 100, 66, F.stal, 9) + stjarna(144, 100, 47, F.bark, 7) + prick([[136, 94], [152, 106], [140, 114]], F.brun, 5) + arma(p, 'M320 -20 L254 26') + nyp(p, 190, 62, -34) + K.fart('M58 78 V104 M78 60 V82'),

  rulla_kottbullar: (p) => rr(10, 262, 280, 24, 10, F.gra) + [46, 98, 150, 202, 254].map((x) => kott(x, 240, 24)).join('') + arma(p, 'M-20 196 L36 168') + arma(p, 'M320 -8 L262 40') + kott(152, 104, 44) + flat(p, 62, 164, -4, 1) + at(236, 46, 1, flat(p, 0, 0, 0, -1, -1), -4) + K.fart('M92 66 Q74 86 84 112 M212 92 Q222 118 204 138'),

  // the same bowl twice: small, and later grown over the rim under the cloth
  lata_degen_jasa: () => { const panel = (y, c, i) => rr(8, y, 284, 138, 16, c, 0) + at(0, y, 1, i) + rr(8, y, 284, 138, 16, 'none'), fram = sh('M36 76 Q110 104 184 76 C182 110 156 128 138 128 H82 C64 128 38 110 36 76Z', F.sjo) + st('M54 98 Q60 110 74 116', VIT, 6);
    return panel(8, F.is, el(110, 76, 74, 16, F.is) + sh('M66 86 C58 60 86 50 108 56 C132 46 160 58 154 86Z', F.gradde, 7) + st('M88 70 Q98 64 106 68', F.ljus, 6) + fram + klockan(240, 68, [0, -.62], [-.4, .02]))
      + panel(154, F.gradde, sh('M38 84 C16 66 40 8 110 10 C180 8 204 66 182 84Z', F.gradde) + st('M64 70 Q110 52 156 70', F.ljus, 7) + fram + sh('M16 100 C8 58 38 8 98 6 Q116 4 130 10 C116 26 122 44 108 58 C104 80 88 88 82 108 Q66 98 50 110 Q34 96 16 100Z', VIT) + st('M34 96 C30 62 54 28 96 22 M62 98 C62 74 78 48 112 40 M46 30 Q70 44 98 74 M24 58 Q46 68 66 98', F.rod, 5) + klockan(240, 68, [0, -.62], [.34, .26])); },

  // the knife, the small pieces and the eyes that water
  hacka_lok: (p) => { const [a, b, s] = tofs(p) ? [-6, 48, .62] : [-23, 34, .7], P = (x, y) => [a + x * s, b + y * s]; return at(a, b, s, nar(p, 'ingen', oro(4) + ogon(6, 4) + kinder(4, 4) + st('M-4 32 Q6 24 16 32', INK, 6))) + K.droppe(...P(113, 174), .75) + K.droppe(...P(188, 174), .75) + K.droppe(...P(104, 214), .6) + arma(p, 'M118 226 L186 196 L222 158', 30) + arma(p, 'M50 236 L118 226', 30) + rr(6, 262, 288, 28, 10, F.tra) + rr(30, 240, 258, 24, 8, F.ljus)
    + sh('M124 242 C120 204 144 180 172 180 C200 180 208 206 206 242Z', F.lila) + st('M144 238 C142 214 152 196 166 186 M172 238 V184 M196 238 C198 216 190 196 178 186', VIT, 5) + [[250, 231, 8], [272, 232, 40], [240, 212, 30], [262, 213, 5]].map(([a, b, r]) => at(a, b, 1, rr(-10, -9, 20, 18, 3, VIT, 5) + st('M-6 3 H6', F.lila, 4), r)).join('')
    + sh('M208 162 H232 V236 Q208 228 208 196Z', F.stal, 7) + rr(207, 112, 26, 54, 9, F.rod) + grepp(p, 220, 140, 0, .95) + greppv(p, 136, 206, 26, .95); },

  halla_upp_mjolk: (p) => rr(8, 8, 284, 268, 18, F.is, 0) + iglas(VIT, st('M126 98 Q104 100 104 126 V188', INK, 26) + st('M126 98 Q104 100 104 126 V196', VIT, 13)) + mjolk(204, 58, -28, 1.2, -1) + arma(p, 'M330 130 L286 78') + grepp(p, 252, 46, -20, 1.25),

  servera_mat: (p) => { const q = { ...mamma, shirt: inte(p, F.tall, F.lila) }; return arma(p, 'M-20 292 L18 252') + el(116, 216, 104, 30, VIT) + el(116, 214, 74, 18, F.gradde, 5) + [[72, 200], [96, 190], [88, 212]].map(([x, y]) => el(x, y, 19, 15, F.sol, 7)).join('') + [[122, 214], [134, 206], [146, 214], [134, 220], [158, 208], [148, 202]].map(([x, y]) => ci(x, y, 8, F.blad, 5)).join('') + greppv(p, 34, 224, 8, 1.15)
    + sh('M196 212 H290 V262 Q290 288 266 288 H220 Q196 288 196 262Z', F.rod) + el(243, 212, 48, 14, F.bark) + anga(262, 196) + ror('M150 128 L240 56', F.stal, 11) + sh('M78 122 H176 Q172 162 128 162 Q82 160 78 122Z', F.stal) + kott(104, 112, 18) + kott(150, 112, 18) + kott(127, 100, 19) + st('M86 122 H168', INK, 7) + kott(112, 180, 16) + anga(96, 78) + arma(q, 'M322 -8 L278 24') + grepp(q, 246, 50, -10, 1.2); },

  skicka_smoret: (p) => { const q = van(p); return rr(8, 236, 284, 56, 12, F.tra) + [66, 234].map((x) => at(x, 252, .9, el(0, 0, 58, 17, VIT) + sh('M-36 -4 V-14 Q-46 -36 -20 -38 H22 Q46 -36 36 -14 V-4Z', F.bark, 7) + sh('M-26 -8 V-16 Q-32 -28 -16 -29 H18 Q32 -28 26 -16 V-8Z', F.ljus, 0))).join('')
    + arma(p, 'M-24 214 L14 188') + arma(q, 'M324 214 L286 188') + sh('M44 134 H256 Q246 164 200 164 H100 Q54 164 44 134Z', VIT) + el(150, 134, 106, 20, VIT) + sh('M84 78 L108 58 H224 L206 78Z', F.sol) + sh('M206 78 L224 58 V116 L206 136Z', F.orange) + sh('M84 78 H206 V136 H84Z', F.sol) + st('M100 94 V116', VIT, 8) + flat(p, 24, 186, -8, 1) + at(276, 186, 1, flat(q, 0, 0, 0, 1, -1), 8) + ror('M130 36 L206 52', F.stal, 7) + K.fart('M24 100 H50 M14 120 H36'); },
};
