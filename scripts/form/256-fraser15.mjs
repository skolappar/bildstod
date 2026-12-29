// Whole phrases to point at, the fifteenth part: I am …, I have …, I need …, I want …. As in 201, 202 and 231: the child itself carries
// the phrase – "I am / I have" with a hand on its own chest or on the sore place, "I need" with a need one can see and an open hand,
// the thing in the bubble, "I want" reaching for the thing itself, large on the table in front of it.
import * as K from './kit.mjs';
import { MUN, ogon, oro, kinder, nh, hand, kupa, pek, tofs, inte, not, nacke } from './delar.mjs';
import { fg, ar, stor, be } from './42-verb1.mjs';
import { golv, mini, ledsen, flin, snall, vuxhalv, vuxenvan, smalt } from './173-fraser4.mjs';
import { ansikte } from './203-fraser11.mjs';
import { fri, halvt, jag, strack, tag, jubel, tarning } from './231-fraser13.mjs';
import { B as HEMMA } from './2-hemma.mjs';
import { B as MAT } from './6-mat.mjs';
import { B as SAKER } from './8-saker.mjs';
import { B as LEK } from './38-hemma3.mjs';
import { B as MOBLER } from './44-mobler.mjs';
const { arm, F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

// ---- helpers
const varkprat = (b = 0, c = 0) => ogon(b, c) + oro(b) + kinder(b / 2) + sh(`M${-15 + b} 38 q3 -16 15 -16 q12 0 15 16 q-7 -5 -15 0 q-8 5 -15 0Z`, MUN, 6);   // as in 201: it hurts, and the child says so
const sken = (x, y, r = 19) => ci(x, y, r, F.ros, 0) + ci(x, y, r * .6, F.rod, 0);
const ontbubbla = (x, y, w = 74, h = 66, d = -1) => K.pratbubbla(x, y, w, h, d) + K.blixt(x + w / 2, y + h / 2, .9);
const gasp = (b = 0) => st(`M${-38 + b} 2 Q${-25 + b} 13 ${-12 + b} 2 M${12 + b} 2 Q${25 + b} 13 ${38 + b} 2 M${-38 + b} -22 Q${-26 + b} -29 ${-14 + b} -23 M${14 + b} -23 Q${26 + b} -29 ${38 + b} -22`, INK, 6.5) + sh(`M${-15 + b} 32 C${-15 + b} 12 ${15 + b} 12 ${15 + b} 32 C${15 + b} 54 ${-15 + b} 54 ${-15 + b} 32Z`, MUN, 6) + fl(`M${-9 + b} 44 Q${b} 35 ${9 + b} 44 Q${b} 52 ${-9 + b} 44Z`, F.ros);
const T = (p) => (tofs(p) ? .84 : 1), rosor = (o = .75, r = 14) => fl(`M${-42 - r} 24 a${r} ${r * .8} 0 1 0 ${2 * r} 0 a${r} ${r * .8} 0 1 0 ${-2 * r} 0Z M${42 - r} 24 a${r} ${r * .8} 0 1 0 ${2 * r} 0 a${r} ${r * .8} 0 1 0 ${-2 * r} 0Z`, F.rod, o);
const kortarm = (p, ...l) => ror(l, p.skin, 15) + ror([l[0], [l[0][0] + (l[1][0] - l[0][0]) * .75, l[0][1] + (l[1][1] - l[0][1]) * .75]], p.shirt, 18);   // a short sleeve, so that the skin is seen
const nasduken = (x, y, s = 1) => stor(x, y, s, sh('M-42 6 C-36 -16 -46 -34 -30 -40 Q-14 -34 -4 -48 Q10 -36 28 -44 C44 -34 34 -14 40 6Z', VIT) + st('M-14 -22 Q-8 -8 -12 4 M12 -26 Q10 -10 16 4', INK, 5) + rr(-60, 4, 120, 48, 9, F.sjo) + st('M-40 28 q10 -10 20 0 t20 0 t20 0 t20 0', VIT, 6));   // the box of the bank, without the hand
const ark = (x, y, s = 1, r = 0) => stor(x, y, s, sh('M-46 -60 H22 L46 -36 V60 H-46Z', VIT) + sh('M22 -60 V-36 H46Z', F.stal, 6), r);
// The checked blanket of 44-mobler, folded twice: the folds on the left, the fringe below. Its middle at x, y.
const filten = (x, y) => { const d = 'M-64 -30 Q-64 -54 -44 -54 H46 Q62 -54 62 -40 V46 H-54 V-8 Q-64 -12 -64 -30Z'; return at(x, y, 1, st('M-46 46 V64 M-27 46 V64 M-8 46 V64 M11 46 V64 M30 46 V64 M49 46 V64', INK, 6) + sh(d, F.rod) + st('M-26 -48 V40 M22 -48 V40', F.sol, 12) + st('M-56 -30 H57 M-48 24 H57', F.natt, 11) + st(d) + st('M-54 -7 Q0 0 62 -8', INK, 7)); };
const bordet = rr(8, 258, 284, 28, 10, F.tra);
// "I need …": the child with its need at the lower left, the open hand, the thing in a bubble of 144 × 124 with its middle at 218, 66.
const behover = (sak, inre, extra = () => '', lut = 0) => (p) => { const x = tofs(p) ? 94 : 84, y = 164; return K.pratbubbla(146, 4, 144, 124) + sak(p) + halvt(p, x, y, .88, inre, { lut }) + strack(p, x, y, 116, 78, 72) + extra(p, x, y); };
// "I want …": the child leans over the table and reaches for the thing, whose foot stands at y 258 and whose middle is at x 224.
const villha = (sak, d = 0) => (p) => { const x = tofs(p) ? 98 : 88, y = 122; return halvt(p, x - 10, y, .86, flin(9, 2), { hx: x, lut: 8 }) + bordet + sak(p) + jag(p, x - 10, y + 4) + arm(p, [x + 17, y + 78], [x + 18, y + 126], [x + 50 + d, y + 94], fri) + hand(p, x + 48 + d, y + 96, .5, 62, -1); };

const bilder = {
  jag_ar_trott: (p) => { const x = 150, y = 122, k = T(p); return halvt(p, x, y, 1.05, gasp(-4), { lut: 6 }) + jag(p, x, y + 8) + arm(p, [x + 27, y + 80], [x + 98, y + 104], [x + 58 * k, y + 28], fri) + tag(p, x + 44 * k, y + 8, -34, -1, 1); },
  jag_ar_glad: (p) => { const x = 150, y = 122; return halvt(p, x, y, 1.05, jubel()) + arm(p, [x - 27, y + 80], [x - 78, y + 146], [x - 22, y + 122], fri) + arm(p, [x + 27, y + 80], [x + 78, y + 146], [x + 22, y + 122], fri) + tag(p, x + 12, y + 122, -66, 1, .9) + tag(p, x - 12, y + 112, 62, -1, .9); },
  jag_ar_arg: (p) => { const x = 144, y = 122; return halvt(p, x, y, 1.05, rosor(.6) + ogon(0, 2) + st('M-41 -21 L-12 -7 M41 -21 L12 -7', INK, 8) + sh('M-20 42 Q0 14 20 42 Q0 36 -20 42Z', MUN, 6)) + jag(p, x, y + 8) + arm(p, [x + 27, y + 80], [x + 80, y + 124], [x + 104, y + 70], fri) + tag(p, x + 106, y + 48, 8, -1, 1.1); },
  jag_har_feber: (p) => { const x = 112, y = 124, k = T(p), f = { ...p }; return halvt(f, x, y, 1.02, rosor(.8, 17) + st('M-39 0 H-13 M13 0 H39', INK, 6.5) + el(-24, 7, 9, 6, INK, 0) + el(26, 7, 9, 6, INK, 0) + oro() + st('M-13 38 Q0 28 13 38', INK, 6.5), { lut: -5 }) + K.droppe(x + 60 * k, y - 8, .9)
    + arm(p, [x - 27, y + 78], [x - 82, y + 96], [x - 62 * k, y + 2], fri) + kupa(p, x - 62 * k, y + 6, .84, 36, 1) + at(246, 134, 1, rr(-19, -112, 38, 170, 19, VIT) + st('M4 -84 H12 M4 -62 H12 M4 -40 H12 M4 -18 H12', INK, 5) + ci(0, 74, 32, F.rod) + st('M-3 70 V-86', F.rod, 13))
    + arm(p, [x + 27, y + 78], [x + 62, y + 150], [x + 106, y + 60], fri) + tag(p, x + 118, y + 40, 70, -1, .94); },
  jag_har_nasblod: (p) => { const x = 134, y = 124; return halvt(p, x, y, 1.05, ogon(4, -4) + oro(4) + kinder(0, -2) + st('M-10 44 Q2 37 14 44', INK, 6) + st('M-4 24 V34', F.rod, 8) + el(2, 17, 13, 9, p.skin, 6)) + jag(p, x, y + 10) + at(x + 60, y + 62, 1.05, sh('M-34 -16 Q-22 -30 -6 -22 L24 -28 L32 -6 L22 10 L36 30 L4 28 L-14 14 L-32 10Z', VIT, 7) + fl('M-26 -10 q10 -8 18 0 q2 12 -8 14 q-12 0 -10 -14Z', F.rod) + ci(4, 4, 5, F.rod, 0)) + arm(p, [x + 27, y + 80], [x + 96, y + 154], [x + 92, y + 98], fri) + tag(p, x + 86, y + 78, -26, -1, 1); },
  jag_har_ont_i_tanden: (p) => { const x = 134, y = 126, k = 1.05 * T(p); return ontbubbla(218, 4, 74, 66) + halvt(p, x, y, 1.05, ogon(-5, 0) + oro(-5) + sh('M-30 20 Q-8 15 14 20 Q14 46 -8 46 Q-30 46 -30 20Z', MUN, 6) + sh('M-26 20 Q-8 16 10 20 V29 Q-8 33 -26 29Z', VIT, 4) + sh('M-2 18 H11 V32 Q5 36 -2 32Z', F.rod, 4) + st('M-14 19 V30', INK, 3.5), { lut: 6 }) + at(x, y, k, sh('M52 -2 C78 0 86 34 62 48 Q50 54 40 50', p.skin, 8) + ci(56, 24, 15, F.rod, 0).replace('/>', ' opacity=".55"/>'), 6)
    + K.blixt(x + 100, y + 6, .95) + arm(p, [x + 27, y + 80], [x + 110, y + 128], [x + 74 * k, y + 68], fri) + kupa(p, x + 70 * k, y + 72, .8, -8, -1) + jag(p, x, y + 8); },
  jag_har_ont_i_benet: (p) => { const x = tofs(p) ? 108 : 96, s = .96, h = [x, 164]; return golv + ontbubbla(178, 6) + rr(20, 214, 128, 18, 8, F.tra) + ror('M36 236 V272 M130 236 V272', F.tra, 8) + fg(p, { cx: x, s, hals: h, hoft: [x - 2, 208], inre: varkprat(8), vb: null, hb: null }) + be(p, s, [x - 14, 212], [x + 8, 236], [x + 2, 262]) + ror([[x + 40, 214], [x + 104, 232], [x + 148, 256]], p.skin, 18) + ror([[x + 14, 212], [x + 62, 220]], p.pants, 21)
    + at(x + 158, 258, 1, sh('M-12 14 V-14 Q-10 -26 6 -26 Q18 -20 16 -8 Q30 0 30 14Z', F.rav, 7), 0) + sken(x + 98, 230, 17) + st(`M${x + 98} 200 V186 M${x + 120} 206 L${x + 130} 196`, F.rod, 7) + ar(p, s, h, -1, [x - 46, 206], [x - 34, 226]) + ar(p, s, h, 1, [x + 36, 216], [x + 56, 196], fri) + at(x + 54, 196, .95, pek(p, 0, 0, 36, 34)); },
  jag_har_ont_i_armen: (p) => { const x = 158, y = 112; return ontbubbla(218, 4, 74, 66) + halvt(p, x, y, 1, varkprat(-6, 3), { lut: -4 }) + kortarm(p, [x - 27, y + 78], [x - 76, y + 104], [x - 96, y + 164]) + ci(x - 97, y + 167, 13, p.skin, 7) + sken(x - 86, y + 132, 17) + K.blixt(x - 122, y + 84, .95) + K.blixt(x - 134, y + 130, .75) + kortarm(p, [x + 27, y + 78], [x + 66, y + 154], [x - 22, y + 146]) + pek(p, x - 24, y + 145, 196, 38); },
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back beside the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back beside the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  // From behind, so that the back is what one sees; the face that says ow is in the bubble. The hand lies on the back, below the sore place.
  jag_har_ont_i_ryggen: (p) => { const x = 98, T = tofs(p) ? .74 : .88; return K.pratbubbla(162, 4, 130, 96) + ansikte(smalt(p), 216, 56, .44, 'ont') + K.blixt(268, 52, .95) + at(x, 300, 1, ror('M0 -166 V-120', p.skin, 24) + sh('M-36 -132 C-66 -118 -68 -60 -64 40 H64 C68 -60 66 -118 36 -132Z', p.shirt) + nacke(0, -184, p, T), 9)
      + ci(106, 212, 36, F.ros, 0) + K.blixt(106, 212, 1.05) + arm(p, [72, 184], [28, 252], [30, 300]) + arm(p, [158, 196], [226, 258], [156, 280], fri) + hand(p, 162, 279, .48, -84, 1); },

  // ---- I need …
  jag_behover_en_nasduk: behover(() => nasduken(218, 66, 1), ogon(6, -4) + oro(6) + kinder(3, -4) + el(4, 18, 14, 11, F.ros, 6) + st('M4 42 Q12 36 20 42', INK, 6) + sh('M-4 28 C-10 44 -12 52 -4 54 C4 52 4 42 4 28Z', F.blad, 4.5)),
  jag_behover_ett_plaster: (p) => { const x = tofs(p) ? 96 : 84, s = .86, h = [x, 178]; return golv + K.pratbubbla(150, 4, 142, 104) + at(221, 56, 1, rr(-54, -20, 108, 40, 20, F.ljus) + rr(-20, -20, 40, 40, 4, F.gradde, 6) + [[-38, -6], [-38, 7], [38, -6], [38, 7], [-7, -7], [7, 7], [-7, 7], [7, -7]].map(([m, n]) => ci(m, n, 2.8, F.brun, 0)).join(''), -28) + ror([[x - 6, 236], [x + 46, 254], [x + 86, 262]], p.pants, 18) + at(x + 92, 262, 1, sh('M-10 12 V-14 Q-8 -24 4 -22 Q14 -20 14 12Z', F.rav, 7)) + fg(p, { cx: x, s, hals: h, hoft: [x - 4, 232], inre: ledsen(8, 2) + fl('M-28 22 q-10 17 0 21 q10 -4 0 -21Z', F.sjo), vb: null, hb: null })
    + ror([[x, 240], [x + 62, 194], [x + 82, 250]], p.skin, 17) + ror([[x, 240], [x + 34, 215]], p.pants, 21) + at(x + 88, 260, 1, sh('M-14 14 V-8 Q-12 -14 -2 -14 Q28 -10 28 14Z', F.rav, 7)) + el(x + 64, 191, 17, 14, F.rod, 5, -10) + st(`M${x + 56} 187 L${x + 62} 196 M${x + 65} 185 L${x + 71} 194`, MUN, 4) + ar(p, s, h, -1, [x - 48, 214], [x - 42, 256], fri) + tag(p, x - 42, 258, 180, 1, .7) + ar(p, s, h, 1, [x + 58, 226], [x + 112, 208], fri) + hand(p, x + 110, 210, .46, 74, -1); },
  jag_behover_sova: (p) => { const x = tofs(p) ? 94 : 84, y = 164, k = T(p); return K.pratbubbla(146, 4, 144, 124) + mini(MOBLER.sang, 214, 70, .4, .72) + K.mane(262, 34, .42) + halvt(p, x, y, .9, gasp(4), { lut: -10 }) + strack(p, x, y, 116, 78, 72) + arm(p, [x - 27, y + 78], [x - 70, y + 104], [x - 42 * k, y + 28], fri) + tag(p, x - 34 * k, y + 14, 30, 1, .84); },
  jag_behover_min_nalle: behover(() => mini(LEK.gosedjur, 218, 66, .4, .72), ledsen(7, -2) + fl('M-28 20 q-10 17 0 21 q10 -4 0 -21Z', F.sjo), (p, x, y) => jag(p, x, y)),
  jag_behover_en_sax: behover(() => mini(SAKER.sax, 218, 66, .4, .74), ledsen(8, 4), (p, x, y) => arm(p, [x - 27, y + 76], [x - 64, y + 110], [x - 42, y + 122], fri) + stor(x + 8, 264, .76, sh('M-58 -46 H58 V-10 L-4 0 L62 14 L56 48 H-58Z', inte(p, F.ros, F.sol)) + `<path d="M-12 0 H-54" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="7 12"/>`) + tag(p, x - 36, 284, 50, -1, .74)),
  jag_behover_en_penna: (p) => { const x = tofs(p) ? 94 : 84, y = 134; return K.pratbubbla(146, 4, 144, 118) + mini(SAKER.penna, 218, 63, .36, .72) + halvt(p, x, y, .88, ledsen(8, 4)) + sh('M22 222 H278 L294 288 H6Z', F.tra) + sh('M70 278 L92 228 H200 L206 278Z', VIT) + arm(p, [x - 27, y + 76], [x - 62, y + 104], [x - 22, y + 124], fri) + tag(p, x - 16, y + 126, 100, 1, .74) + arm(p, [x + 27, y + 76], [x + 74, y + 88], [x + 124, y + 50], fri) + hand(p, x + 122, y + 52, .58, 62, -1); },
  jag_behover_papper: (p) => { const x = tofs(p) ? 94 : 84, y = 156; return K.pratbubbla(146, 4, 144, 132) + ark(230, 68, .82, 5) + ark(208, 72, .82, -4) + halvt(p, x, y, .88, ledsen(8, 2)) + strack(p, x, y, 120, 80, 72) + arm(p, [x - 27, y + 76], [x - 62, y + 128], [x - 20, y + 118], fri) + at(x - 2, y + 100, 1, mini(SAKER.penna, 0, 0, .42, .8), -14) + tag(p, x - 10, y + 114, 64, -1, .74); },

  // ---- I want …
  jag_vill_ha_vatten: villha(() => stor(232, 186, .62, sh('M-86 -118 H86 L66 114 Q64 118 58 118 H-58 Q-64 118 -66 114Z', VIT, 8) + fl('M-73 -58 Q-36 -74 0 -58 Q36 -44 73 -58 L58 104 Q56 110 50 110 H-50 Q-56 110 -58 104Z', F.sjo) + st('M-73 -58 Q-36 -74 0 -58 Q36 -44 73 -58', INK, 6) + st('M-42 -26 L-35 52', VIT, 7)) + K.droppe(212, 92, 1) + K.droppe(246, 66, 1.35), 0),
  jag_vill_ha_mjolk: villha(() => mini(MAT.mjolk, 228, 180, .5, .82), 0),
  jag_vill_ha_en_smorgas: villha(() => el(230, 250, 60, 13, VIT) + mini(MAT.smorgas, 232, 188, .47, .8), 0),
  jag_vill_ha_en_banan: villha(() => mini(MAT.banan, 236, 204, .44, .86), 0),
  jag_vill_ha_godis: villha(() => at(6, 0, 1, [[190, 186, F.rod], [218, 176, F.sol], [248, 180, F.blad], [270, 190, F.lila], [204, 160, F.sjo], [236, 154, F.rav]].map(([x, y, c]) => ci(x, y, 16, c, 7)).join('') + at(218, 134, .9, sh('M-20 0 L-40 -13 V13Z M20 0 L40 -13 V13Z', F.rosa, 6) + ci(0, 0, 21, F.ros, 7) + st('M-8 -14 Q0 0 -8 14 M8 -14 Q16 0 8 14', VIT, 5), -16) + sh('M164 190 H288 Q286 256 246 258 H206 Q166 256 164 190Z', F.is)), 0),
  jag_vill_ha_en_kaka: villha(() => el(230, 250, 60, 13, VIT) + mini(MAT.kaka, 234, 184, .48, .8), 0),
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  // Cold and reaching: both hands toward the folded blanket that a grown-up holds out, but it is not there yet.
  jag_vill_ha_filten: (p) => { const v = { ...vuxenvan(p), shirt: inte(p, F.sjo, F.tall) }, x = tofs(p) ? 72 : 65, y = 134, vx = 238; return vuxhalv(v, vx, 80, .8, snall(-9, 7), { hoft: [vx, 340] }) + ar(v, .8, [vx, 125], -1, [198, 172], [196, 200], fri) + filten(224, 208) + ar(v, .8, [vx, 125], 1, [282, 196], [278, 238], fri) + tag(v, 274, 238, -80, 1, .8)
      + halvt(p, x, y, .74, ogon(9, -1) + oro(9) + kinder(5) + st('M-10 35 q6 -9 11.5 -2 q5.5 7 11 0 q5.5 -7 11.5 2', INK, 6)) + arm(p, [x - 24, y + 78], [x - 24, y + 140], [x + 28, y + 130], fri) + hand(p, x + 26, y + 132, .42, 76, -1) + arm(p, [x + 20, y + 78], [x + 18, y + 106], [x + 38, y + 88], fri) + hand(p, x + 36, y + 90, .42, 62, -1) + st('M12 188 q-7 6 0 12 q7 6 0 12 M130 92 q-7 6 0 12 q7 6 0 12', F.sjo, 6); },
  jag_vill_dansa: (p) => { const x = tofs(p) ? 112 : 104, s = .86, h = [x, 178]; return golv + K.pratbubbla(172, 4, 120, 96) + not(196, 54, .74, F.rod) + not(244, 56, .74, F.sjo) + fg(p, { cx: x, s, hals: h, hoft: [x - 6, 226], huvud: [x - 2, 122], lut: -9, inre: flin(6), vb: [[x - 22, 246], [x - 18, 262]], hb: [[x + 38, 236], [x + 60, 252]], tar: [-1, 1] }) + ar(p, s, h, 1, [x + 58, 204], [x + 98, 172], fri) + hand(p, x + 96, 175, .46, 44, -1) + ar(p, s, h, -1, [x - 50, 218], [x - 14, 210], fri) + at(x - 14, 208, .9, pek(p, 0, 0, -24, 28)) + K.fart(`M${x + 94} 260 Q${x + 106} 248 ${x + 104} 232 M${x + 112} 268 Q${x + 128} 252 ${x + 126} 230`); },
  jag_vill_spela_spel: (p) => { const x = tofs(p) ? 92 : 82, y = 166, r = (m, n, c) => rr(m, n, 25, 25, 4, c, 5), pj = (m, n, c) => at(m, n, 1, sh('M-13 16 Q-12 -4 -5 -10 H5 Q12 -4 13 16Z', c, 6) + ci(0, -16, 9, c, 6)); return K.pratbubbla(138, 4, 154, 132) + rr(150, 16, 130, 108, 10, F.gradde, 7) + [[156, 22, 0], [181, 22, 1], [206, 22, 2], [231, 22, 3], [249, 22, 0], [249, 47, 1], [249, 72, 2], [249, 93, 3], [224, 93, 0], [199, 93, 1], [174, 93, 2], [156, 93, 3], [156, 68, 0], [156, 45, 1]].map(([m, n, c]) => r(m, n, [F.rod, F.sol, F.sjo, F.blad][c])).join('') + pj(192, 40, F.rod) + pj(262, 76, F.lila) + tarning(218, 72, 14, .74)
    + halvt(p, x, y, .88, flin(8, -4)) + jag(p, x, y) + strack(p, x, y); },
};

// The pictures with a bubble, a little smaller so that everything is inside: [dx, dy, scale]
const plats = Object.fromEntries('jag_har_ont_i_tanden jag_har_ont_i_benet jag_har_ont_i_armen jag_har_ont_i_ryggen jag_behover_en_nasduk jag_behover_ett_plaster jag_behover_sova jag_behover_min_nalle jag_behover_en_sax jag_behover_en_penna jag_behover_papper jag_vill_dansa jag_vill_spela_spel'.split(' ').map((id) => [id, [3, 6, .98]]));
export const B = Object.fromEntries(Object.entries(bilder).map(([id, b]) => [id, plats[id] ? (p) => at(...plats[id], b(p)) : b]));
