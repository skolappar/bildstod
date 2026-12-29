// The words that were left over from earlier rounds. "Här" and "där" are a pair: the same meadow, the same red spot, near or far away.
import * as K from './kit.mjs';
import { barn, armen, pek } from './delar.mjs';
const { F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

const ang = sh('M12 120 Q150 92 288 120 V276 Q288 288 276 288 H24 Q12 288 12 276Z', F.blad);
const flack = (x, y, s, c = F.rod) => at(x, y, s, el(0, 0, 62, 22, VIT, 8 / s) + el(0, 0, 36, 12, c, 6 / s));
const bubbla = (x, y, r) => ci(x, y, r, VIT, 6) + st(`M${x - r * .4} ${y - r * .1} Q${x - r * .4} ${y - r * .45} ${x} ${y - r * .5}`, F.is, 4);

export const B = {
  // a dirty floor, clean where the brush has been
  skrubba: (p) => rr(14, 14, 272, 272, 18, F.is) + st('M104 18 V282 M195 18 V282 M18 104 H282 M18 195 H282', VIT, 8)
    + sh('M34 96 C22 60 62 66 66 44 C76 20 104 52 128 38 C152 18 168 46 192 38 C220 26 222 58 246 64 C282 74 262 104 250 122 C240 152 214 130 196 150 H92 C70 156 72 126 52 124 Q36 118 34 96Z', F.bark, 7) + ci(44, 46, 9, F.bark, 6) + ci(262, 146, 10, F.bark, 6) + ci(256, 38, 7, F.bark, 5)
    + bubbla(60, 190, 20) + bubbla(92, 170, 15) + bubbla(238, 172, 18) + bubbla(52, 232, 14)
    + ror('M306 300 L232 196', p.shirt, 34)
    + st('M86 206 V230 M106 208 V232 M126 208 V234 M146 208 V234 M166 208 V234 M186 208 V232 M206 206 V230', INK, 19) + st('M86 206 V230 M106 208 V232 M126 208 V234 M146 208 V234 M166 208 V234 M186 208 V232 M206 206 V230', F.sol, 8)
    + sh('M70 206 Q68 168 104 166 H188 Q224 168 222 206Z', F.rav)
    + sh('M104 184 C100 156 122 140 152 142 C190 138 226 156 232 186 C234 206 214 212 200 204 C176 196 150 200 132 200 Q108 202 104 184Z', p.skin) + st('M126 160 V184 M148 154 V184 M170 154 V184', INK, 6)
    + bubbla(100, 252, 19) + bubbla(134, 264, 13) + bubbla(212, 256, 17) + bubbla(178, 250, 12) + K.fart('M30 206 Q20 220 30 236 M264 214 Q274 226 266 240'),
  har_plats: (p) => ang + flack(236, 140, .6, F.stal) + flack(134, 262, 1.4)
    + barn(p, 134, .94, () => ({ face: 'glad', blick: 5, h: null, v: null, hs: .96 })) + armen(p, 134, .94, [162, 172], [212, 178], [206, 214], { handen: false }) + pek(p, 206, 216, 100, 30),
  dar: (p) => ang + flack(100, 266, 1, F.stal) + flack(232, 146, .82)
    + barn(p, 100, .9, () => ({ face: 'glad', blick: 9, h: null, v: [[66, 200], [86, 224]], hs: .96 })) + armen(p, 100, .9, [128, 176], [150, 186], [176, 166], { handen: false }) + pek(p, 180, 164, -24, 32),
  // soft towels and a bottle with a flower
  skoljmedel: sh('M56 64 H100 L122 104 Q128 116 128 130 V262 Q128 282 108 282 H48 Q28 282 28 262 V130 Q28 116 34 104Z', F.rosa) + rr(52, 18, 52, 46, 9, F.lila) + st('M66 28 V54 M80 28 V54 M92 28 V54', INK, 5) + el(78, 200, 40, 48, VIT, 6)
    + at(78, 200, 1, [0, 1, 2, 3, 4].map((i) => el(+(17 * Math.sin(i * 1.257)).toFixed(1), +(-17 * Math.cos(i * 1.257)).toFixed(1), 11, 11, F.lila, 5)).join('') + ci(0, 0, 9, F.sol, 5))
    + [[F.sjo, 242], [F.sol, 200], [F.ros, 158]].map(([c, y]) => rr(146, y, 142, 42, 20, c) + st(`M166 ${y + 21} H264`, VIT, 6)).join('')
    + at(217, 128, 1, sh('M-46 28 C-60 -2 -36 -20 -20 -16 C-14 -40 22 -40 24 -14 C48 -20 60 8 46 28Z', VIT) + st('M-20 8 q8 -10 16 0 M8 4 q8 -10 16 0', F.stal, 5)),
  // the plane is nearly ready: one wing left, glue on the edge
  modellbygge: (p) => K.golv(262, 14, 286) + rr(20, 214, 46, 46, 7, F.sjo, 7) + rr(16, 202, 54, 16, 5, F.stal, 7)
    + st('M150 200 V256 M122 258 H178', INK, 10)
    + sh('M42 154 L36 100 Q36 92 44 92 H62 Q68 92 72 98 L92 134 H204 Q256 138 256 162 Q256 190 204 192 H96 Q52 188 42 154Z', F.rav) + sh('M196 134 Q200 108 222 110 Q240 114 244 142Z', F.is, 7) + ci(262, 162, 9, F.stal, 6) + st('M268 122 V202', INK, 9)
    + sh('M126 164 H182 L176 178 H132Z', F.brun, 6)
    + sh('M44 48 Q34 32 50 26 L216 34 V82 L60 72 Q46 66 44 48Z', F.sol) + ci(86, 51, 15, VIT, 6) + ci(86, 51, 5, F.rod, 0) + st('M118 32 V74', INK, 5) + fl('M126 166 H182 V178 H126Z', F.brun)
    + ror('M306 60 L246 56', p.shirt, 30) + at(220, 57, 1, sh('M28 -26 H-6 Q-34 -28 -38 -14 Q-38 -4 -18 -4 Q-34 2 -34 14 Q-30 26 -8 22 H28Z', p.skin) + st('M-18 -4 H2', INK, 5))
    + sh('M206 224 H270 V256 H206Z', F.sjo, 7) + sh('M206 228 L186 236 V246 L206 252Z', VIT, 6) + fl('M224 232 H252 V248 H224Z', VIT),
};
