// Housework, part three: the thing of the house in use, caught in the middle, the hands on it (relatives: 118-vardag5, 197-vardag6, 223-steg5, 283-vardag10).
import * as K from './kit.mjs';
import { pek, nh, inte, tofs, barn, armen, blek } from './delar.mjs';
import { stor } from './120-lugn2.mjs';
import { arma, grepp, greppv } from './221-steg3.mjs';
import { B as MOBEL } from './44-mobler.mjs';
import { B as VERKTYG } from './139-verktyg2.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, fart } = K, VIT = '#fff', golv = K.golv(284, 8, 292);

// ---- small things
const prick = (l, c, r = 5) => l.map(([x, y, q]) => ci(x, y, q || r, c, 0)).join('');
const skum = (l) => l.map(([x, y, r]) => ci(x, y, r, VIT, 6)).join('') + l.map(([x, y, r]) => ci(x, y, r - 2.5, VIT, 0)).join('');
const bubbla = (x, y, r) => ci(x, y, r, F.is, 6) + st(`M${x - r * .45} ${y - r * .1} Q${x - r * .4} ${y - r * .45} ${x - r * .05} ${y - r * .5}`, VIT, 4);
const gnista = (x, y, s) => at(x, y, 1, sh(`M0 ${-22 * s} Q${4 * s} ${-4 * s} ${22 * s} 0 Q${4 * s} ${4 * s} 0 ${22 * s} Q${-4 * s} ${4 * s} ${-22 * s} 0 Q${-4 * s} ${-4 * s} 0 ${-22 * s}Z`, F.sol, 6));
const damm = (x, y, s = 1) => at(x, y, s, sh('M-20 12 C-34 10 -32 -10 -18 -8 C-14 -24 10 -24 12 -10 C28 -12 30 10 18 12Z', F.gra, 6));
const varme = (x, y, c = F.rod, w = 8) => st(`M${x} ${y} q-11 -10 0 -20 q11 -10 0 -20`, c, w);
const stank = (x, y) => st(`M${x} ${y} q-9 -9 0 -18 q9 -9 0 -18`, F.blad, 7);
const tidning = (x, y, s = 1, r = 0) => at(x, y, s, rr(-34, -42, 68, 84, 5, VIT, 7) + fl('M-24 -31 H24 V-19 H-24Z', INK) + rr(-24, -10, 26, 24, 2, F.is, 5) + st('M12 -8 H24 M12 4 H24 M12 14 H24 M-24 27 H24', F.gra, 5), r);
const nyhet = (x, y, s = 1, r = 0, c = F.blad) => at(x, y, s, rr(-34, -42, 68, 84, 5, VIT, 7 / s) + fl('M-25 -33 H25 V-20 H-25Z', INK) + rr(-25, -13, 50, 30, 2, F.is, 0) + fl('M-25 17 V6 Q-8 -8 6 6 Q16 0 25 8 V17Z', c) + ci(14, -5, 5, F.sol, 0) + st('M-24 27 H24', F.gra, 5), r);   // a folded newspaper with its picture
const tshirt = (c) => sh('M-24 -46 Q0 -30 24 -46 L58 -26 L44 4 L30 -4 V58 H-30 V-4 L-44 4 L-58 -26Z', c);
const mogel = (x, y, s = 1) => at(x, y, s, fl('M-16 4 C-22 -8 -10 -16 -2 -10 C6 -18 20 -8 14 2 C18 12 4 16 -2 10 C-10 16 -18 12 -16 4Z', F.blad) + ci(-4, 0, 4, F.tall, 0) + ci(7, 1, 3, F.tall, 0));
const brodskiva = (x, y, s, r = 0) => at(x, y, s, sh('M-30 -10 C-40 -30 -26 -38 -13 -37 H13 C26 -38 40 -30 30 -10 V31 Q30 38 23 38 H-23 Q-30 38 -30 31Z', F.ljus), r);

export const B = {
  // the green lamp, the plates behind the glass already in the water
  satta_pa_diskmaskinen: (p) => rr(40, 272, 32, 16, 5, F.gra) + rr(192, 272, 32, 16, 5, F.gra) + rr(24, 30, 216, 246, 10, F.stal) + rr(8, 10, 248, 26, 9, F.tra) + st('M24 88 H240', INK, 7) + st('M44 62 H92', INK, 9) + ci(116, 62, 6, INK, 0) + ci(136, 62, 6, INK, 0) + ci(196, 62, 17, F.blad) + st('M170 48 L160 42 M196 40 V38 M168 74 L158 78', F.blad, 6)
    + rr(44, 104, 176, 154, 12, F.sjo) + st('M66 122 L82 150 M108 118 L112 146 M156 118 L152 146 M198 122 L182 150', F.is, 8) + [84, 132, 180].map((x) => ci(x, 200, 34, VIT, 7) + ci(x, 200, 19, VIT, 5)).join('') + st('M50 238 H214 M60 222 V244 M108 222 V244 M156 222 V244 M204 222 V244', INK, 14) + st('M50 238 H214 M60 222 V244 M108 222 V244 M156 222 V244 M204 222 V244', VIT, 5) + bubbla(66, 160, 10) + bubbla(132, 154, 11) + bubbla(200, 164, 9) + rr(44, 104, 176, 154, 12, 'none')
    + arma(p, 'M334 214 L276 134') + pek(p, 252, 106, -140, 62),

  diska_en_kastrull: (p) => at(170, 158, 1, sh('M-84 -42 H84 V56 Q84 82 56 82 H-56 Q-84 82 -84 56Z', F.stal) + st('M-58 -2 V44', VIT, 10) + el(0, -42, 84, 28, F.stal) + el(0, -40, 68, 19, F.gra, 6), -10) + ror('M86 154 L26 164', F.brun, 19) + rr(74, 137, 20, 32, 6, F.stal, 7)
    + ror('M226 18 L182 100', F.rod, 12) + at(176, 110, 1, rr(-26, -12, 52, 18, 7, F.rod, 7) + st('M-16 8 V26 M0 8 V28 M16 8 V26', INK, 16) + st('M-16 8 V26 M0 8 V28 M16 8 V26', F.sol, 7), 18) + skum([[120, 122, 15], [144, 134, 16], [170, 136, 17], [196, 128, 16], [222, 110, 13]])
    + arma(p, 'M330 -6 L262 26') + grepp(p, 220, 36, -30, 1.1) + arma(p, 'M-24 276 L10 214') + greppv(p, 20, 172, -64, 1.15) + sh('M4 236 Q40 222 76 236 T150 236 T224 236 T296 236 V294 H4Z', F.sjo) + skum([[24, 236, 15], [52, 232, 18], [84, 238, 15], [226, 238, 16], [254, 232, 18], [280, 238, 13]]) + bubbla(58, 74, 13) + bubbla(92, 44, 10) + bubbla(264, 96, 11) + fart('M126 74 Q118 86 118 98'),

  // laid flat, one sleeve already over the chest, the other on its way
  vika_trojan: (p) => { const c = inte(p, F.rod, F.sjo); return rr(6, 6, 288, 288, 24, F.ljus, 0) + ror('M186 82 L260 178', c, 42) + sh('M112 48 Q78 52 76 84 V262 Q76 274 88 274 H212 Q224 274 224 262 V84 Q222 52 188 48 Q150 78 112 48Z', c) + sh('M112 48 Q150 78 188 48 Q150 26 112 48Z', c === F.rod ? '#8c2f2a' : F.natt) + st('M112 48 Q150 78 188 48', INK, 23) + st('M112 48 Q150 78 188 48', F.sol, 9) + st('M78 248 H222', INK, 6)
    + ror('M94 92 L172 150', c, 40) + st('M160 118 L140 146', INK, 5) + arma(p, 'M-24 262 L104 196') + greppv(p, 146, 178, -32, 1.15) + st('M232 176 L262 152', INK, 5) + arma(p, 'M334 290 L294 232') + grepp(p, 264, 200, 46, 1.1) + ((d) => st(d, INK, 20) + st(d, VIT, 9))('M282 112 Q274 70 236 66 M252 52 L234 66 L250 82'); },

  // boards, railing and the garden behind: the leaves on their way off the edge
  sopa_altanen: (p) => { const T = tofs(p), x = T ? 94 : 84, s = .86, lov = (a, b, r, c = F.orange) => at(a, b, 1.15, sh('M0 0 C4 -16 22 -20 34 -10 C28 6 12 10 0 0Z', c, 6) + st('M-7 4 L16 -5', INK, 4.5), r);
    return rr(6, 6, 288, 200, 20, F.is, 0) + fl('M6 130 Q40 84 84 108 Q124 74 170 104 Q220 76 256 104 Q280 96 294 116 V206 H6Z', F.blad) + ror('M20 106 V200 M280 106 V200', F.tra, 12) + ror([52, 84, 116, 148, 180, 212, 246].map((a) => `M${a} 118 V200`).join(' '), F.tra, 6) + ror('M12 106 H288', F.tra, 13)
      + sh('M24 196 H276 L294 290 H6Z', F.ljus) + st('M20 218 H280 M15 241 H285 M10 265 H290', F.bark, 6) + barn(p, x, s, () => ({ blick: 8, v: null, h: null })) + at(196, 208, 1, ror('M0 -150 V0', F.brun, 9) + sh('M-24 -6 H24 L46 64 H-46Z', F.sol) + st('M-14 18 L-21 50 M0 18 V50 M14 18 L21 50', INK, 6), -14)
      + armen(p, x, s, [x - 23, 196], [x + 14, 226], [188, 176]) + armen(p, x, s, [x + 23, 196], [x + 56, 186], [175, 122]) + lov(238, 270, -20) + lov(252, 244, 14, F.rav) + lov(230, 232, -50, F.rod) + lov(262, 214, -30) + lov(256, 180, -60, F.sol) + lov(134, 280, 6, F.rav) + fart('M154 246 L140 242 M152 262 H138'); },

  // a clean path behind the nozzle, crumbs in front of it
  dammsuga_mattan: (p) => rr(4, 78, 292, 216, 22, F.ljus, 0) + st(Array.from({ length: 13 }, (_, i) => `M${24 + i * 21} 274 l${(i - 6) * .7} 14`).join(' '), INK, 6) + sh('M58 116 H242 L290 274 H10Z', F.rod) + sh('M76 132 H224 L260 258 H40Z', F.sol, 6) + sh('M92 146 H208 L234 242 H66Z', F.rod, 6)
    + prick([[84, 190, 7], [66, 216, 6], [100, 212, 7], [84, 234, 7], [110, 236, 5], [58, 244, 6], [106, 176, 5], [116, 200, 5]], F.brun)
    + sh('M8 92 Q8 46 52 44 H72 Q104 46 106 92Z', F.rod) + ci(32, 94, 15, F.gra) + ci(84, 94, 15, F.gra) + ror('M96 60 C140 10 200 60 246 22', F.gra, 9) + ror('M264 18 L190 188', F.stal, 12) + sh('M130 222 Q130 192 156 190 H222 Q246 192 246 222Z', F.natt) + st('M150 206 H226', F.sjo, 6) + arma(p, 'M330 116 L290 92') + grepp(p, 236, 84, 14, 1.15) + fart('M122 194 L112 188 M122 214 H108'),

  // brush and pan, close to the floor
  sopa_upp_smulorna: (p) => golv + sh('M150 278 L172 262 V214 Q172 204 182 204 H262 Q274 204 276 216 L284 262 Q286 278 272 278Z', F.rod) + sh('M150 278 L172 262 H262 L272 278Z', F.ros, 6) + prick([[184, 262, 7], [204, 256, 8], [226, 262, 7], [196, 246, 6], [218, 244, 7]], F.brun) + prick([[140, 266, 7], [126, 274, 6], [156, 258, 6], [118, 258, 5], [142, 248, 5]], F.brun)
    + ror('M262 214 L286 160', F.rod, 12) + at(76, 214, 1, sh('M-46 8 H46 L54 62 H-30Z', F.sol) + st('M-24 14 L-12 54 M-4 14 L8 56 M18 14 L28 56', INK, 5) + rr(-54, -18, 108, 28, 10, F.tra), -8) + arma(p, 'M-20 60 L30 146') + greppv(p, 62, 186, 46, 1.25) + arma(p, 'M330 40 L300 104') + grepp(p, 276, 150, -60, 1.15) + fart('M22 222 H8 M20 244 H4'),

  // the pipe cut open: the clump of hair that stops it, dirty water to the brim, the plunger over the hole
  rensa_avloppet: (p) => ror('M150 214 V310', F.stal, 52) + fl('M124 206 H176 V262 H124Z', F.gra) + ror('M256 104 V84 Q256 66 238 66 Q220 66 220 84', F.gra, 10) + sh('M22 118 H278 C276 176 240 214 180 216 H120 C60 214 24 176 22 118Z', VIT) + sh('M44 130 H256 C250 172 218 194 170 196 H130 C82 194 50 172 44 130Z', F.gra, 6) + fl('M124 190 H176 V222 H124Z', F.gra) + st('M121 196 V224 M179 196 V224', INK, 6) + rr(8, 106, 284, 24, 11, VIT)
    + prick([[78, 146, 6], [96, 168, 6], [214, 150, 6], [202, 172, 5], [232, 142, 5], [66, 160, 4]], F.brun) + at(150, 244, 1, ((d) => st(d, INK, 13) + st(d, F.brun, 5))('M-18 -8 q18 -18 36 2 q-12 20 -32 8 q8 -26 30 -10 q-2 28 -26 22 q-12 -12 8 -26 M-10 12 q-8 14 2 24 M2 14 q10 12 2 26 M14 8 q12 10 8 22'))
    + ror('M150 14 V140', F.tra, 11) + sh('M108 184 C108 150 126 138 150 138 C174 138 192 150 192 184Z', F.rod) + rr(100, 176, 100, 16, 7, F.rod, 7) + st('M126 166 Q130 154 142 150', F.ros, 7) + arma(p, 'M-24 112 L88 88') + greppv(p, 142, 82, -8, 1.15) + arma(p, 'M324 -6 L210 32') + grepp(p, 158, 44, -14, 1.15) + fart('M96 34 V58 M80 40 V56'),

  // held by two corners, the pale ones show where it has just been
  skaka_kudden: (p) => { const kudd = (r, x = 150, y = 222) => stor(x, y, .5, at(-150, -150, 1, MOBEL.kudde), r); return golv + barn(p, 150, .98, () => ({ face: 'glad', v: null, h: null })) + blek(kudd(-17, 138, 222) + kudd(17, 162, 222)) + kudd(0)
    + armen(p, 150, .98, [124, 182], [92, 168], [92, 182]) + armen(p, 150, .98, [176, 182], [208, 168], [208, 182]) + fart('M36 178 Q26 206 34 236 M20 186 Q12 208 18 230 M264 178 Q274 206 266 236 M280 186 Q288 208 282 230')
    + [[38, 140, -30], [262, 136, 40]].map(([x, y, r]) => at(x, y, .7, st('M0 22 V-10', INK, 6) + sh('M0 10 C-18 2 -18 -26 2 -38 C20 -24 16 2 0 10Z', F.is, 7), r)).join(''); },

  // a grown-up with a bag full of papers, one on its way into the box
  bara_ut_tidningar: () => { const m = { ...K.VUXEN.mamma, shirt: F.sol, har: 'page' }, s = .78, x = 138, h = [x, 272 - 140 * s + 6]; return fl('M34 8 H266 Q292 8 292 34 V252 H8 V34 Q8 8 34 8Z', F.natt) + fl('M8 172 H196 V252 H8Z', F.lila) + fl('M8 200 H196 V252 H8Z', F.orange) + fl('M8 226 H196 V252 H8Z', F.sol) + [[28, 34, 4], [74, 22, 3.5], [58, 62, 3]].map(([a, b, r]) => ci(a, b, r, F.sol, 0)).join('') + fl('M8 252 H292 V266 Q292 292 266 292 H34 Q8 292 8 266Z', F.gra) + st('M8 252 H292')
    + fl('M196 10 H266 Q292 10 292 34 V252 H196Z', F.gradde) + st('M196 10 V252') + rr(212, 34, 66, 218, 5, F.rod) + ci(226, 152, 6, F.sol, 5) + rr(222, 54, 46, 38, 4, F.sol, 6) + rr(224, 168, 46, 22, 5, INK, 0)
    + at(0, 6, 1, barn(m, x, s, () => ({ blick: 9, v: null, h: null, vb: [[130, 246], [120, 262]], hb: [[152, 246], [160, 262]], tar: [1, 1], huvud: [150, 80] })) + st('M112 206 H164', INK, 19) + st('M114 206 H162', F.stal, 9)) + at(0, 38, 1, ci(138, 16, 10, F.gradde, 6) + sh('M90 66 Q88 20 138 20 Q188 20 186 66Z', F.rod) + rr(84, 56, 108, 20, 10, F.gradde, 7))
    + nyhet(40, 164, .62, -12) + nyhet(80, 164, .66, 12, F.rav) + nyhet(54, 156, .74, -2, F.ros) + sh('M8 186 H104 L96 262 H16Z', F.tall) + st('M12 206 H100', INK, 6) + [30, 82].map((c) => ci(c, 268, 13, INK, 0) + ci(c, 268, 5, F.stal, 0)).join('') + armen(m, x, s, [114, 180], [100, 214], [92, 196])
    + at(208, 178, 1, rr(-32, -24, 62, 48, 5, F.stal, 6) + rr(-32, -28, 62, 48, 5, VIT, 6) + fl('M-24 -20 H22 V-10 H-24Z', INK) + rr(-24, -5, 28, 18, 2, F.is, 0) + fl('M-24 13 V6 Q-10 -4 4 6 V13Z', F.blad) + st('M12 -2 H22 M12 10 H22', F.gra, 5)) + armen(m, x, s, [162, 180], [172, 212], [186, 200]) + st('M34 8 H266 Q292 8 292 34 V266 Q292 292 266 292 H34 Q8 292 8 266 V34 Q8 8 34 8Z'); },

  // the duster on the shade, the dust comes down
  damma_lampan: (p) => golv + sh('M84 284 Q84 262 122 262 Q160 262 160 284Z', F.tra) + ror('M122 146 V258', F.tra, 12) + st('M150 146 V172', INK, 6) + ci(150, 180, 7, F.rod, 5) + sh('M82 40 H162 L206 148 H38Z', F.sol) + sh('M76 42 q-2 -18 16 -16 q8 -16 24 -8 q14 -12 26 4 q16 0 14 20Z', F.gra, 6) + fl('M58 120 q12 -12 24 -2 q14 -8 20 6 q4 14 -12 14 H52 q-6 -8 6 -18Z', F.gra)
    + at(196, 92, 1, ror('M0 -78 V-8', F.tra, 10) + [[52, F.lila], [-52, F.lila], [30, F.rod], [-30, F.rod], [0, F.lila]].map(([v, c]) => at(0, -6, 1, sh('M-6 0 C-30 24 -24 60 -14 78 L-8 68 L-2 88 L4 70 L12 80 C24 60 30 24 6 0Z', c, 7) + st('M0 14 V54', INK, 5), v)).join('') + rr(-16, -20, 32, 20, 7, F.sol, 7), 52)
    + arma(p, 'M336 -14 L292 24') + grepp(p, 252, 52, -36, 1.1) + damm(224, 212, .9) + damm(186, 244, .8) + damm(38, 196, .8) + prick([[206, 186, 5], [240, 182, 6], [250, 240, 5], [58, 172, 5], [28, 228, 5], [212, 264, 5]], F.gra) + fart('M262 118 Q272 138 268 156 M280 104 Q294 130 288 154'),

  // one looks down into the empty bath: a dirty rim, foam where the brush has been
  skrubba_badkaret: (p) => ror('M46 78 V38 Q46 16 66 16 Q86 16 86 38', F.gra, 11) + sh('M62 244 L54 280 M238 244 L246 280', F.gra, 16) + sh('M12 104 C12 210 48 256 96 256 H204 C252 256 288 210 288 104Z', F.is) + el(150, 104, 138, 50, VIT) + el(150, 108, 114, 35, F.is, 6) + st('M46 104 Q60 82 104 78', F.tra, 11) + prick([[62, 116, 7], [84, 96, 6], [98, 114, 5], [78, 126, 5]], F.tra)
    + skum([[128, 130, 14], [152, 134, 16], [180, 132, 15], [206, 126, 14], [116, 112, 11], [224, 112, 11]]) + at(174, 104, 1, st('M-36 10 V26 M-18 12 V28 M0 12 V28 M18 12 V28 M36 10 V26', INK, 17) + st('M-36 10 V26 M-18 12 V28 M0 12 V28 M18 12 V28 M36 10 V26', F.sol, 7) + rr(-50, -14, 100, 28, 13, F.rod), -4) + arma(p, 'M306 -34 L232 46') + grepp(p, 188, 78, -44, 1.3) + bubbla(120, 54, 12) + fart('M104 92 Q98 82 104 70 M246 88 Q256 80 252 68'),

  skrubba_toaletten: (p) => at(-22, 0, 1, rr(82, 36, 136, 84, 14, VIT) + rr(74, 26, 152, 24, 10, VIT) + rr(134, 14, 32, 14, 6, F.stal, 6) + sh('M92 182 C78 98 104 72 150 72 C196 72 222 98 208 182Z', VIT) + sh('M84 188 C86 242 120 238 118 264 L112 284 H188 L182 264 C180 238 214 242 216 188Z', VIT) + el(150, 184, 82, 36, VIT) + el(150, 186, 58, 22, F.sjo, 6))
    + st('M104 180 L126 192 M150 180 L128 192 M108 194 H148', INK, 15) + rr(108, 164, 42, 34, 15, VIT, 7) + ror('M134 168 L212 70', F.sjo, 13) + skum([[88, 192, 11], [106, 200, 12], [130, 204, 13], [154, 199, 12], [170, 189, 10]]) + arma(p, 'M334 -8 L276 34') + grepp(p, 226, 54, -30, 1.2) + bubbla(56, 128, 12) + bubbla(226, 150, 13) + bubbla(250, 126, 9) + fart('M186 144 Q198 150 202 162 M80 158 Q74 164 72 172'),

  olja_gangjarnet: (p) => at(0, 74, .72, VERKTYG.gangjarn) + at(200, 66, .88, ror('M0 -44 L0 -122', F.stal, 5) + sh('M-14 -34 L-8 -56 H8 L14 -34Z', F.gra, 7) + sh('M-52 52 L-44 14 C-40 -14 -22 -34 0 -34 C22 -34 40 -14 44 14 L52 52Z', F.rod) + rr(-58, 46, 116, 18, 7, F.gra, 7) + st('M-24 -2 Q-18 -14 -6 -18', VIT, 7), -98) + K.droppe(81, 98, 1.15, F.sol) + arma(p, 'M330 200 L260 142') + grepp(p, 226, 104, 52, 1.2),

  // hook by hook: the left one hangs, the right one is on its way up
  hanga_upp_gardiner: (p) => { const c = inte(p, F.rod, F.sjo), ring = (x) => ci(x, 40, 10, 'none', 13) + ci(x, 40, 10, 'none', 5).replace(INK, F.sol), vagg = blek(rr(76, 70, 148, 176, 8, VIT) + rr(90, 84, 120, 148, 4, F.is, 7) + st('M150 84 V232 M90 158 H210', INK, 7)); return vagg + ror('M22 24 H278', F.tra, 9) + ci(18, 24, 11, F.tra) + ci(282, 24, 11, F.tra) + [32, 60, 88, 116, 170, 198].map(ring).join('')
    + sh('M22 50 H126 Q120 150 124 280 Q110 290 98 280 T72 280 T46 280 L22 282Z', c) + st('M48 60 V266 M74 60 V268 M100 60 Q98 160 100 268', INK, 5) + sh('M160 50 H206 Q222 96 262 92 Q276 180 270 284 Q256 292 244 284 T218 284 T192 284 L172 286 Q160 170 160 50Z', c) + st('M184 60 Q192 170 194 270 M212 80 Q224 170 220 270 M242 100 Q250 190 246 270', INK, 5)
    + ci(258, 80, 10, 'none', 13) + ci(258, 80, 10, 'none', 5).replace(INK, F.sol) + arma(p, 'M334 262 L298 178') + grepp(p, 268, 126, 62, 1.1) + fart('M238 62 V46 M282 64 V48'); },

  // the flat part lies behind the child, the roll runs on in front
  rulla_ut_mattan: (p) => { const T = tofs(p), y = 268, q = { ...p, rullstol: false }; return sh('M8 284 L40 232 H236 L218 284Z', F.rod) + sh('M34 274 L54 242 H214 L202 274Z', F.sol, 6) + [84, 130, 176].map((x) => sh(`M${x - 14} 258 L${x + 2} 248 L${x + 16} 258 L${x} 268Z`, F.rod, 5)).join('') + st('M218 284 H292')
    + sh('M196 256 L216 214 A27 27 0 0 1 268 226 L248 268Z', F.rod) + ci(222, 258, 27, F.rod) + st('M222 258 q6 -6 9 2 q0 10 -10 10 q-12 -2 -12 -13 q2 -13 15 -13 q16 2 16 17', F.sol, 7)
    + at(0, -10, 1, K.figur(q, { hals: [108, 164], hoft: [74, 214], huvud: [T ? 134 : 130, 104], hs: T ? .85 : .95, lut: 8, blick: 9, face: 'glad', vb: [[58, 240], [34, 262]], hb: [[98, 238], [104, 268]], tar: [1, 1], v: [[156, 196], [204, 212]], h: [[166, 178], [222, 200]], bakom: 'v' })) + ror('M196 150 Q236 144 266 174 M270 148 L268 176 L240 176', F.blad, 10); },

  // a child at the table: the peel falls, the peeled ones in the bowl
  skala_potatis: (p) => { const T = tofs(p), ut = (i) => at(4, 4, .975, i), kn = (x, y, f, r = 0) => el(x, y, 27, 20, f, 7, r), c = inte(p, F.sjo, F.lila), skal = 'M108 236 q10 -12 20 0 q8 10 18 0 q12 -14 22 0 q8 8 20 -2', orm = 'M136 214 Q150 222 140 230 Q132 236 138 244'; return ut(K.figur(p, { hals: [150, 146], hoft: [150, 226], huvud: [150, T ? 88 : 86], hs: .86, vb: null, hb: null, v: null, h: null, pa: sh('M126 160 H174 L190 192 V240 H110 V192Z', c, 7) }) + rr(6, 262, 288, 26, 10, F.tra)
    + kn(36, 244, F.bark, 8) + kn(40, 212, F.bark, -8) + prick([[28, 240, 3], [44, 248, 3], [34, 208, 3], [48, 216, 3]], F.brun) + kn(264, 244, F.sol, -8) + kn(260, 212, F.sol, 10)
    + st(skal, INK, 19) + st(skal, F.bark, 8) + sh('M88 236 H212 Q210 270 180 270 H120 Q90 270 88 236Z', F.vit) + K.arm(p, [123, 162], [66, 208], [90, 200], { handen: false }) + K.arm(p, [177, 162], [240, 196], [216, 158], { handen: false }) + st(orm, INK, 19)
    + at(146, 194, 1, el(0, 0, 47, 29, F.sol, 7) + sh('M-8 -29 C-34 -28 -47 -14 -47 0 C-47 14 -34 28 -8 29 Q-18 0 -8 -29Z', F.bark, 7) + st('M14 -12 Q24 -12 30 -4', VIT, 6), -4) + st(orm, F.bark, 8)
    + ror('M134 164 Q160 142 200 154', F.rod, 9) + st('M132 166 L136 216', INK, 16) + st('M132 166 L136 216', F.stal, 6) + at(94, 198, .68, nh(p, 0, 0, 84, 1)) + at(212, 154, .68, nh(p, 0, 0, -60, -1))); },

  koka_agg: rr(16, 246, 268, 44, 14, F.stal) + ci(62, 269, 8, F.natt, 5) + ci(238, 269, 8, F.rod, 5) + rr(70, 232, 160, 18, 8, F.rav) + ror('M40 176 H18 V196 H40 M260 176 H282 V196 H260', F.gra, 7) + sh('M36 140 H264 V206 Q264 232 238 232 H62 Q36 232 36 206Z', F.rod) + st('M62 180 V204', VIT, 9) + el(150, 140, 114, 46, F.stal) + el(150, 143, 97, 35, F.sjo, 6)
    + [[100, 128, -16, F.ljus], [200, 128, 16, F.ljus], [150, 136, 0, F.gradde]].map(([x, y, r, c]) => at(x, y, 1, sh('M0 -40 C18 -40 30 -14 30 4 Q30 26 0 26 Q-30 26 -30 4 C-30 -14 -18 -40 0 -40Z', c) + st('M-14 -4 Q-12 -20 -4 -26', VIT, 6), r)).join('') + fl('M58 148 Q76 136 100 150 T150 158 T200 150 T242 148 Q230 172 150 174 Q70 172 58 148Z', F.sjo) + st('M66 150 Q82 140 100 150 T150 160 T200 150 T236 150', F.is, 6)
    + [[78, 156, 9], [124, 162, 10], [176, 163, 9], [222, 156, 9], [126, 118, 8], [176, 118, 8]].map((b) => bubbla(...b)).join('') + [92, 150, 208].map((x) => st(`M${x} 74 q-13 -13 0 -26 q13 -13 0 -26`, INK, 7)).join(''),

  // on the knees, the wet path shines
  tvatta_golvet: (p) => { const T = tofs(p); return el(196, 276, 98, 17, F.is, 7) + K.golv(284, 4, 100) + ror('M246 214 C242 160 292 160 288 214', F.stal, 4) + skum([[250, 208, 12], [268, 204, 13], [284, 210, 9]]) + sh('M236 210 H296 L288 270 H244Z', inte(p, F.sjo, F.rod))
    + K.figur(p, { hals: [138, 184], hoft: [72, 202], huvud: [T ? 162 : 168, 122], hs: T ? .85 : .92, blick: 7, face: 'glad', vb: [[100, 256], [52, 260]], hb: [[84, 256], [33, 260]], tar: [-1, -1], v: null, h: [[150, 226], [186, 252]] }) + sh('M156 268 Q152 254 174 252 Q206 246 222 256 Q232 266 224 274 Q190 282 160 278Z', F.sol, 7) + K.arm(p, [146, 194], [168, 220], [196, 252]) + ci(178, 256, 12, p.skin, 7) + fart('M140 262 H124 M146 276 H128'); },

  // the new roll on its way on to the bare bar, the empty tube on the floor
  fylla_pa_toapapper: (p) => rr(4, 4, 292, 280, 18, F.is, 0) + golv + at(0, 0, 1, rr(10, 132, 52, 84, 12, VIT) + rr(4, 118, 64, 20, 9, VIT) + sh('M38 226 H118 Q104 254 116 284 H38Z', VIT) + sh('M42 214 H146 Q146 250 106 252 H60 Q42 250 42 214Z', VIT) + rr(38, 200, 114, 18, 9, F.sjo))
    + at(0, 24, 1, rr(262, 40, 28, 92, 9, F.stal) + ror('M270 86 H176', F.stal, 11) + sh('M112 38 H204 Q226 48 226 86 V162 q-10 -10 -21 0 t-21 0 t-21 0 t-21 0 V134 H112Z', VIT) + st('M150 134 H194 Q206 130 206 108', INK, 5) + st('M156 146 H164 M178 146 H186 M200 146 H208', INK, 5) + el(112, 86, 30, 48, VIT) + el(112, 86, 12, 19, F.tra, 6) + arma(p, 'M-24 8 L62 36') + greppv(p, 100, 46, 14, 1.15)) + ((d) => st(d, INK, 20) + st(d, F.blad, 9))('M160 28 H226 M212 17 L226 28 L212 39')
    + sh('M186 236 H262 Q274 244 274 260 Q274 278 262 284 H186Z', F.tra) + st('M212 238 Q210 262 234 282 M244 238 Q242 260 262 280', F.brun, 5) + el(186, 260, 15, 24, F.ljus) + el(186, 260, 7, 14, F.brun, 0),

  // the knob turned, the lamp in it and the heat
  satta_pa_ugnen: (p) => rr(14, 8, 272, 282, 16, F.stal) + st('M14 104 H286', INK, 7) + [52, 98].map((x) => ci(x, 56, 15, F.natt, 6) + st(`M${x} 48 V54`, VIT, 5)).join('') + ci(130, 56, 7, F.rod, 5) + rr(34, 122, 232, 148, 14, F.orange) + fl('M54 140 H246 V252 H54Z', F.sol) + st('M54 224 H246', INK, 6) + [96, 150, 204].map((x) => varme(x, 206, F.rod, 10)).join('') + ci(200, 56, 34, F.natt) + st('M196 58 L182 34', F.rod, 10) + ((d) => st(d, INK, 7))('M152 60 Q152 24 180 16')
    + arma(p, 'M334 196 L288 126') + grepp(p, 246, 88, 40, 1.15),

  // the lit oven, the door open, the plate on its way in
  varma_mat_i_mikron: (p) => rr(92, 226, 30, 18, 5, F.gra) + rr(248, 226, 30, 18, 5, F.gra) + rr(66, 40, 228, 190, 16, VIT) + rr(82, 56, 146, 158, 10, F.sol, 7) + st('M106 60 V72 M154 60 V72 M202 60 V72', VIT, 9) + rr(240, 58, 40, 26, 6, F.tall, 6) + prick([[248, 108], [260, 108], [272, 108], [248, 126], [260, 126], [272, 126], [248, 144], [260, 144], [272, 144]], F.gra, 4.5) + ci(260, 190, 14, F.rav, 6) + st('M260 183 V190', INK, 5) + el(156, 196, 62, 12, F.is, 6)
    + sh('M78 50 L10 26 V262 L78 222Z', VIT) + sh('M66 74 L24 60 V226 L66 200Z', F.natt, 6) + [126, 156, 186].map((x) => varme(x, 112, F.rod, 8)).join('') + sh('M104 168 q-2 -30 24 -30 q18 -12 34 2 q22 -6 30 28Z', F.gradde, 7) + ci(114, 158, 14, F.bark, 6) + ci(138, 146, 14, F.bark, 6) + ci(158, 160, 14, F.bark, 6) + [[180, 150], [192, 160], [178, 166]].map(([x, y]) => ci(x, y, 7, F.blad, 5)).join('') + el(156, 178, 72, 17, VIT) + arma(p, 'M132 340 L148 262') + at(156, 216, .9, sh('M-34 -30 Q-38 14 -18 30 H18 Q36 14 34 -24 Q32 -34 22 -32 Q12 -30 14 -18 H-12 Q-14 -34 -24 -36 Q-32 -38 -34 -30Z', p.skin, 7) + st('M-4 -18 V-4 M10 -18 V-4', INK, 5)) ,

  // the ring of the lid pulled up and back
  oppna_konservburken: (p) => sh('M58 146 V256 C58 274 98 288 146 288 C194 288 234 274 234 256 V146Z', F.stal) + st('M60 266 Q146 298 232 266', INK, 6) + sh('M58 172 Q146 208 234 172 V244 Q146 280 58 244Z', F.blad) + ci(146, 230, 27, F.rod, 7) + sh('M146 214 L132 204 L139 200 L146 190 L153 200 L160 204Z', F.tall, 5) + el(146, 146, 88, 32, F.stal) + el(146, 148, 72, 22, F.rod, 6) + st('M106 148 q12 -9 24 0 M148 156 q14 -9 26 0', F.ros, 7)
    + sh('M66 134 C54 96 90 54 150 40 C182 34 202 44 198 66 C192 84 150 70 116 90 C92 104 84 124 86 142Z', F.stal) + st('M94 104 Q120 72 168 62', VIT, 7) + st('M182 56 Q206 50 222 66', INK, 21) + st('M182 56 Q206 50 222 66', F.gra, 8) + arma(p, 'M334 -20 L288 30') + grepp(p, 236, 60, -34, 1.2) + arma(p, 'M-24 296 L20 250') + greppv(p, 58, 220, -22, 1.2) + fart('M204 104 Q224 108 240 100 M214 122 Q234 124 250 116'),

  // out of the cold, into the bin: green and smelly
  slanga_gammal_mat: (p) => { const T = tofs(p), x = T ? 126 : 118, s = .86; return golv + rr(8, 34, 96, 246, 10, F.stal) + rr(20, 48, 72, 216, 5, F.is, 6) + st('M22 112 H90 M22 180 H90', INK, 6) + rr(28, 72, 24, 38, 4, VIT, 6) + sh('M28 74 L33 60 H47 L52 74Z', F.sjo, 6) + ci(42, 160, 16, F.rod, 6) + barn(p, x, s, () => ({ v: null, h: null, face: 'ingen', inre: [-25, 25].map((a) => el(a + 7, 4, 9.5, 12, INK, 0) + ci(a + 4, -.5, 3.6, VIT, 0)).join('') + st('M-34 -17 L-10 -11 M46 -17 L22 -11', INK, 6.5) + st('M-6 34 Q4 22 20 32', INK, 6.5) }))
    + sh('M196 188 H292 L282 280 H206Z', F.natt) + st('M224 212 L228 262 M264 212 L260 262', F.gra, 6) + rr(188, 176, 108, 18, 8, F.natt) + sh('M222 124 Q238 112 252 124 Q270 130 264 146 Q268 162 254 164 Q236 172 226 158 Q214 150 222 124Z', F.blad) + prick([[236, 136, 5], [250, 148, 6], [237, 152, 4]], F.tall) + at(206, 84, 1, sh('M-46 -16 H46 Q42 32 12 32 H-12 Q-42 32 -46 -16Z', F.sjo) + el(0, -16, 46, 12, F.is, 7) + at(4, -20, 1, sh('M-30 2 Q-28 -16 -8 -14 Q12 -22 28 0 Q0 12 -30 2Z', F.blad, 6)), 128) + armen(p, x, s, [x + 23, 196], [x + 46, 170], [178, 88]) + stank(262, 82) + stank(278, 106) + stank(282, 160); },

  // the old goes in the bag, the fresh stays on the shelves
  rensa_kylskapet: (p) => rr(28, 274, 26, 14, 4, F.gra) + rr(132, 274, 26, 14, 4, F.gra) + rr(8, 8, 172, 270, 16, F.stal) + rr(24, 24, 140, 238, 8, F.is, 7) + sh('M180 14 L212 26 V268 L180 274Z', F.stal) + [98, 180].map((y) => rr(24, y, 140, 12, 3, VIT, 6)).join('') + rr(38, 50, 34, 46, 4, VIT, 6) + sh('M38 52 L45 34 H65 L72 52Z', F.sjo, 6) + sh('M92 96 V74 L144 52 Q156 62 156 76 V96Z', F.sol, 6) + ci(118, 84, 5, F.tra, 0) + ci(140, 78, 5, F.tra, 0) + ci(54, 158, 20, F.rod, 6) + st('M54 140 Q52 130 60 126', INK, 6)
    + rr(38, 212, 112, 42, 8, VIT, 6) + st('M82 232 H106', INK, 6) + sh('M196 200 C176 240 178 284 196 288 H284 C298 280 298 236 282 200 Q240 184 196 200Z', F.natt) + el(240, 200, 48, 16, INK) + st('M210 230 Q204 252 208 270 M266 228 Q272 250 268 268', F.gra, 6) + brodskiva(222, 184, .8, -18) + mogel(222, 180, .8) + sh('M192 204 Q240 224 288 204 Q290 222 282 226 Q240 238 198 226 Q190 222 192 204Z', F.natt)
    + at(166, 142, 1, sh('M-34 -10 Q-36 -30 -14 -28 Q0 -44 18 -30 Q38 -28 34 -8Z', F.blad, 7) + prick([[-12, -18, 5], [6, -24, 5], [18, -14, 5]], F.tall) + rr(-38, -10, 76, 38, 9, F.orange)) + arma(p, 'M334 70 L270 112') + grepp(p, 212, 138, -22, 1.2) + stank(196, 92) + stank(222, 88),

  kasta_tidningar_i_atervinningen: (p) => { const T = tofs(p), x = T ? 72 : 64, s = .74, C = [214, 206], pil = (v) => at(C[0], C[1], 1, st('M-14 -44 A46 46 0 0 1 33 -32', VIT, 11) + fl('M22 -14 L48 -14 L44 -44Z', VIT), v); return golv + rr(152, 270, 22, 14, 3, INK, 0) + rr(258, 270, 22, 14, 3, INK, 0) + sh('M136 272 V86 Q138 14 214 14 Q290 14 294 86 V272Z', F.sjo) + rr(152, 56, 126, 78, 14, INK)
    + pil(0) + pil(120) + pil(240) + nyhet(214, 206, .5) + barn(p, x, s, () => ({ blick: 9, v: null, h: null })) + armen(p, x, s, [x + 20, 205], [x + 66, 196], [150, 134])
    + [0, 1, 2, 3].map((i) => rr(122 + (i % 2) * 4, 117 - i * 11, 94, 13, 5, i % 2 ? F.stal : VIT, 6)).join('') + sh('M124 84 L144 62 H236 L216 84Z', VIT, 7) + fl('M145 66 H224 L220 71 H141Z', INK) + fl('M137 74 H168 L164 80 H132Z', F.blad) + st('M178 77 H208', F.gra, 5)
    + [[17, 232, -8], [46, 226, 4]].map(([a, b, r], i) => nyhet(a + 12, b, .54, r, i ? F.rav : F.blad)).join('') + sh('M8 238 H76 L72 284 H12Z', F.ljus) + st('M28 238 Q28 256 42 256 Q56 256 56 238', F.brun, 6) + armen(p, x, s, [x - 20, 205], [x + 22, 228], [128, 150], [132, 136]); },
};
