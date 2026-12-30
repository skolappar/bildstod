// Whole phrases to point at, the twentieth part: I want …. As in 256-fraser15, 257-fraser16 and 274-fraser18: food stands large on the table and
// the child reaches for it; what one wants to do or where one wants to go is in the bubble, one hand on the child's own chest, the other out.
import * as K from './kit.mjs';
import { hand, tofs, inte, MUN } from './delar.mjs';
import { stor } from './42-verb1.mjs';
import { mini, ledsen, flin, smalt } from './173-fraser4.mjs';
import { ansikte } from './203-fraser11.mjs';
import { fri, halvt, jag, tag, middag } from './231-fraser13.mjs';
import { bred } from './257-fraser16.mjs';
import { klipp } from './195-socialt4.mjs';
import { B as SKOLA } from './5-skola-platser.mjs';
import { B as MAT } from './6-mat.mjs';
import { B as SAKER } from './8-saker.mjs';
import { B as HEMMA } from './2-hemma.mjs';
import { B as MORGON } from './1-morgon.mjs';
import { B as REMSA } from './10-remsor-a.mjs';
import { B as RORELSE } from './3-rorelse.mjs';
import { B as TRAFIK } from './34-trafik.mjs';
import { B as LEK } from './38-hemma3.mjs';
import { B as VERB } from './42-verb1.mjs';
import { B as LEKSAK } from './57-lek.mjs';
import { B as LUGN } from './120-lugn2.mjs';
const { arm, F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

// ---- helpers, as in 256, 257 and 274
const bordet = rr(8, 258, 284, 28, 10, F.tra), fat = el(230, 250, 60, 13, VIT);
const villha = (sak) => (p) => { const x = tofs(p) ? 98 : 88, y = 122; return halvt(p, x - 10, y, .86, flin(9, 2), { hx: x, lut: 8 }) + bordet + sak(p) + jag(p, x - 10, y + 4) + arm(p, [x + 17, y + 78], [x + 18, y + 126], [x + 50, y + 94], fri) + hand(p, x + 48, y + 96, .5, 62, -1); };
const oppnar = (p, m, n) => hand(p, m - 2, n + 2, .58, 62, -1);
const vill = (sak, pa = oppnar, inre = flin(8, -4)) => (p) => { const x = bred(p, 92, 82); return K.pratbubbla(144, 4, 150, 134) + sak(p) + halvt(p, x, 160, .88, inre, { hoft: [x, 330] }) + jag(p, x, 160) + arm(p, [x + 27, 236], [x + 68, 276], [x + 118, 236], fri) + pa(p, x + 118, 236); };
// the wide bubble of jag_vill_aka_tag, 190 × 142 with its middle at 199, 75
const brett = (sak, inre = flin(8, -4)) => (p) => { const x = bred(p, 80, 76), y = 182; return K.pratbubbla(104, 4, 190, 142) + sak(p) + st('M122 4 H276 q18 0 18 18 V128 q0 18 -18 18 H156 L122 170 L130 146 H122 q-18 0 -18 -18 V22 q0 -18 18 -18Z') + halvt(p, x, y, .78, inre, { hoft: [x, 340] }) + jag(p, x, y) + arm(p, [x + 25, y + 76], [x + 66, y + 104], [x + 112, y + 58], fri) + hand(p, x + 110, y + 60, .54, 62, -1); };
const pic = (b, p) => (typeof b === 'function' ? b({ ...smalt(p), rullstol: false }) : b);
const M = [219, 71], liten = (b, s, k = .74, x = M[0], y = M[1]) => (p) => mini(pic(b, p), x, y, s, k);
const i_ = (n, sak) => (p) => klipp(n, 'M162 6 H276 Q292 6 292 22 V120 Q292 136 276 136 H162 Q146 136 146 120 V22 Q146 6 162 6Z', sak(p)) + st('M162 4 H276 q18 0 18 18 V120 q0 18 -18 18 H196 M170 138 H162 q-18 0 -18 -18 V22 q0 -18 18 -18');   // what goes on outside the bubble is cut at its edge
const penseln = (x, y, s, r, c) => stor(x, y, s, ror('M0 14 V70', F.tra, 8) + rr(-9, -4, 18, 20, 3, F.stal, 6) + sh('M-10 -4 Q-14 -26 2 -44 Q14 -24 10 -4Z', c, 6), r);
const bil = (x, y, s, c, d = 1) => stor(x, y, s, `<g transform="scale(${d} 1)">` + sh('M-52 18 V-4 Q-52 -14 -40 -14 H-28 L-16 -36 H16 L30 -14 H42 Q54 -12 54 2 V18Z', c, 7) + sh('M-14 -14 L-7 -27 H11 L18 -14Z', F.is, 6) + [-28, 30].map((m) => ci(m, 20, 16, INK, 0) + ci(m, 20, 6.5, F.stal, 0)).join('') + '</g>');   // the toy car of 173
const gasp = (b = 0) => st(`M${-38 + b} 2 Q${-25 + b} 13 ${-12 + b} 2 M${12 + b} 2 Q${25 + b} 13 ${38 + b} 2 M${-38 + b} -22 Q${-26 + b} -29 ${-14 + b} -23 M${14 + b} -23 Q${26 + b} -29 ${38 + b} -22`, INK, 6.5) + sh(`M${-15 + b} 32 C${-15 + b} 12 ${15 + b} 12 ${15 + b} 32 C${15 + b} 54 ${-15 + b} 54 ${-15 + b} 32Z`, MUN, 6);   // a yawn, as in 256
const lera = (x, y, s, r = 0) => at(x, y, s, sh('M-20 -8 C-22 -26 4 -30 12 -18 C28 -20 32 4 18 10 C16 26 -8 26 -12 14 C-28 14 -30 -4 -20 -8Z', F.brun, 5 / s), r);
const kloss = (x, y, c, w = 26) => rr(x - w / 2, y - w, w, w, 5, c, 6);
const omkladd = (i, a, b) => i.replaceAll(a, '#abc123').replaceAll(b, a).replaceAll('#abc123', b);   // the same doll in another dress
const flaska = at(232, 258, 1, rr(-14, -148, 28, 26, 5, VIT, 7) + sh('M-7 -148 L-3 -168 H3 L7 -148Z', VIT, 6) + sh('M-15 -122 H15 C18 -104 38 -100 38 -78 V-12 Q38 0 26 0 H-26 Q-38 0 -38 -12 V-78 C-38 -100 -18 -104 -15 -122Z', F.rod) + fl('M-34 -72 H34 V-20 H-34Z', VIT) + st('M-34 -72 H34 M-34 -20 H34', INK, 6)
  + ci(0, -44, 17, F.rod, 6) + sh('M-11 -58 L0 -53 L11 -58 L5 -48 H-5Z', F.blad, 4) + st('M-24 -88 Q-24 -94 -16 -98', VIT, 6));

const bilder = {
  // ---- I want to have
  jag_vill_ha_pizza: villha(() => fat + mini(MAT.pizza, 230, 184, .5, .84)),
  // the plate is empty, only crumbs and sauce; the bubble has food and a plus, as in mer and en_till
  jag_vill_ha_mer_mat: (p) => { const x = bred(p, 92, 82), y = 160; return K.pratbubbla(134, 4, 160, 112) + middag(182, 60, 39) + ror('M256 42 V78 M238 60 H274', F.blad, 12) + halvt(p, x, y, .88, flin(8, -4), { hoft: [x, 330] }) + jag(p, x, y) + arm(p, [x + 27, y + 76], [x + 62, y + 118], [x + 88, y + 74], fri)
    + ci(230, 216, 56, VIT) + ci(230, 216, 39, F.gradde, 5) + st('M208 208 q8 -10 18 -4', F.bark, 7) + [[238, 232], [222, 236], [252, 220]].map(([m, n]) => ci(m, n, 3.6, F.bark, 0)).join('') + tag(p, x + 92, y + 66, 60, -1, .84); },
  jag_vill_ha_ett_apple: villha(() => mini(MAT.apple, 230, 194, .52, .86)),
  jag_vill_ha_ost: villha(() => mini(MAT.ost, 230, 190, .5, .82)),
  jag_vill_ha_ketchup: villha(() => flaska),
  jag_vill_ha_pannkakor: villha(() => mini(MAT.pannkakor, 227, 194, .5, .82)),
  jag_vill_ha_pasta: villha(() => mini(MAT.pasta, 227, 200, .5, .82)),
  jag_vill_ha_popcorn: villha(() => mini(MAT.popcorn, 230, 188, .52, .84)),

  // ---- I want to do
  // hot; the hem is on its way up over the t-shirt, the sweater already hangs on its hook in the bubble
  jag_vill_ta_av_mig_trojan: (p) => { const c = inte(p, F.rod, F.sjo), q = { ...p, shirt: c }, x = bred(p, 108, 102), y = 126; return K.pratbubbla(184, 4, 108, 128) + rr(200, 14, 76, 14, 5, F.tra, 6) + ror('M238 28 V38', F.stal, 5) + mini(MORGON.troja.replaceAll(F.rod, c), 238, 82, .37, .66) + halvt(p, x, y, .96, ledsen(6, 3) + fl('M-54 22 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z M34 22 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z', F.rod, .5))
    + sh(`M${x - 40} ${y + 110} V310 H${x + 40} V${y + 110}Z`, F.gradde) + st(`M${x - 36} ${y + 158} H${x + 36} M${x - 36} ${y + 176} H${x + 36}`, F.sjo, 6) + sh(`M${x - 20} ${y + 64} C${x - 56} ${y + 70} ${x - 50} ${y + 96} ${x - 56} ${y + 130} Q${x - 28} ${y + 118} ${x} ${y + 128} T${x + 56} ${y + 130} C${x + 50} ${y + 96} ${x + 56} ${y + 70} ${x + 20} ${y + 64} Q${x} ${y + 80} ${x - 20} ${y + 64}Z`, c) + st(`M${x - 24} ${y + 98} H${x + 24}`, F.sol, 10)
    + [-1, 1].map((d) => arm(q, [x + d * 32, y + 80], [x + d * 84, y + 108], [x + d * 56, y + 134], fri) + tag(p, x + d * 48, y + 134, d * -62, -d, .84)).join('') + K.droppe(x + 72, y + 32, .9) + K.droppe(x - 82, y - 40, .9); },
  jag_vill_mala: vill(() => rr(158, 14, 122, 82, 4, VIT, 7) + [[F.rod, 44], [F.sol, 31], [F.sjo, 18]].map(([c, r]) => st(`M${219 - r} 84 A${r} ${r} 0 0 1 ${219 + r} 84`, c, 11)).join('') + [F.rod, F.sol, F.sjo].map((c, i) => rr(172 + i * 34, 104, 26, 26, 5, VIT, 6) + rr(169 + i * 34, 101, 32, 11, 5, c, 6)).join(''), (p, m, n) => penseln(m + 12, n - 30, 1.15, 18, F.rod) + tag(p, m, n, 62, -1, .84)),
  jag_vill_spela_fotboll: vill(i_('f206', (p) => fl('M149 112 H289 V120 Q289 133 276 133 H162 Q149 133 149 120Z', F.blad) + st('M244 30 V116 M262 30 V116 M226 48 H280 M226 70 H280 M226 92 H280', F.gra, 4) + st('M226 118 V20 H284 V118', INK, 15) + st('M226 118 V20 H284 V118', VIT, 5) + mini(pic(RORELSE.sparka_boll, p).replace(/^<path[^>]*>/, '').replace(K.boll(252, 206, 30), ''), 190, 78, .4, .7) + mini(SAKER.fotboll, 236, 100, .16, .55))),
  jag_vill_hoppa_studsmatta: vill(liten(LEKSAK.studsmatta, .46, .72)),
  jag_vill_leka_med_bilar: vill(i_('f201', (p) => mini(pic(LEKSAK.leksaksbil, p), 219, 74, .46, .74)), (p, m, n) => bil(m + 34, n - 18, 1, F.rod) + tag(p, m, n - 4, 62, -1, .84)),
  jag_vill_leka_med_dockor: vill((p) => mini(pic(LEKSAK.docka, p), 184, 71, .29, .62) + mini(omkladd(pic(LEKSAK.docka, p), F.sjo, F.rod).replaceAll(F.rav, F.brun), 255, 71, .29, .62)),
  jag_vill_bygga_med_klossar: vill(i_('f202', (p) => [[176, 128, 'sjo'], [205, 128, 'sol'], [234, 128, 'rod'], [190, 99, 'lila'], [219, 99, 'blad'], [205, 70, 'rod']].map(([m, n, c]) => kloss(m, n, F[c], 28)).join('') + arm(p, [300, 4], [296, 14], [252, 34], fri) + kloss(214, 38, F.sol, 28) + tag(p, 240, 33, -64, -1, .66)), (p, m, n) => kloss(m + 22, n - 8, F.orange, 40) + tag(p, m, n, 62, -1, .84)),
  jag_vill_lagga_pussel: vill(liten(SAKER.pussel, .44, .72), (p, m, n) => at(m + 24, n - 26, 1, sh('M-22 -22 H-7 C-14 -40 14 -40 7 -22 H22 V-7 C40 -14 40 14 22 7 V22 H-22Z', F.lila), 12) + tag(p, m, n, 62, -1, .84)),
  // both arms out for the bear; in the bubble it is hugged
  jag_vill_krama_nallen: (p) => { const x = bred(p, 88, 78), y = 164; return K.pratbubbla(144, 4, 150, 134) + i_('f204', (q) => mini(pic(LUGN.krama_nallen, q), 219, 80, .47, .74))(p) + mini(LEK.gosedjur, 242, 224, .47, .82) + halvt(p, x, y, .86, flin(9, 2), { hoft: [x, 330], lut: 6 }) + arm(p, [x - 27, y + 76], [x + 24, y + 124], [x + 86, y + 100], fri) + hand(p, x + 84, y + 100, .5, 84, 1) + arm(p, [x + 27, y + 76], [x + 58, y + 86], [x + 84, y + 54], fri) + hand(p, x + 82, y + 56, .5, 66, -1); },
  // the used one out, the clean one on
  jag_vill_byta_bloja: vill(() => mini(HEMMA.bloja, 190, 44, .26, .6) + fl('M175 48 Q190 38 205 48 Q202 68 190 68 Q178 68 175 48Z', F.sol) + mini(HEMMA.bloja, 248, 98, .26, .6) + ror('M240 32 Q262 34 262 58 M252 50 L262 62 L272 50', F.blad, 5), (p, m, n) => mini(HEMMA.bloja, m + 34, n - 14, .3, .66) + tag(p, m, n, 62, -1, .84), ledsen(8, 2)),
  jag_vill_tvatta_handerna: (p) => { const x = bred(p, 100, 96), y = 158; return K.pratbubbla(144, 4, 150, 134) + i_('f203', (q) => mini(pic(REMSA.tvatta_hander_tval, q), 219, 71, .46, .72))(p) + halvt(p, x, y, .86, ledsen(7, 0), { hoft: [x, 330] }) + [-1, 1].map((d) => arm(p, [x + d * 27, y + 76], [x + d * 34, y + 136], [x + d * 58 + (d > 0 ? 34 : 0), y + 112], fri) + at(x + d * 58 + (d > 0 ? 34 : 0), y + 116, .7, hand(p, 0, 0, .94, 0, -d) + lera(d * 2, -40, 1.05, d * 20) + lera(d * 11, -98, .46, 10) + lera(-d * 28, -84, .46, 90), d * 6)).join(''); },

  // ---- I want to go
  jag_vill_aka_till_mormor: brett(() => fl('M108 116 H290 V128 q0 14 -14 14 H122 q-14 0 -14 -14Z', F.gra) + st('M120 130 H140 M158 130 H178 M196 130 H216 M234 130 H254', VIT, 5) + stor(230, 118, .7, K.hus(0, 0, 1, F.gradde, F.rod)) + rr(200, 60, 60, 54, 4, F.is, 6) + ansikte(K.VUXEN.mormor, 230, 91, .4) + fl('M108 118 H290 V122 H108Z', F.gra) + st('M106 118 H292', INK, 6) + bil(146, 101, .68, F.sjo)),
  jag_vill_ga_till_simhallen: vill(liten(SKOLA.simhall, .45, .7)),
  jag_vill_ga_till_affaren: vill(liten(SKOLA.affar, .45, .7)),
  jag_vill_aka_tunnelbana: vill(liten(TRAFIK.tunnelbana, .43, .7)),
  jag_vill_aka_rutschkana: vill(liten(VERB.aka_rutschkana, .45, .72)),
  // its own room: the child on the door, the child in the bed
  jag_vill_sova_i_mitt_rum: brett((p) => { const q = smalt(p); return rr(108, 8, 182, 134, 14, F.rosa, 0) + fl('M108 118 H290 V128 q0 14 -14 14 H122 q-14 0 -14 -14Z', F.ljus) + rr(118, 24, 46, 94, 4, F.sol, 6) + ansikte(q, 141, 58, .24) + ci(155, 82, 3.5, INK, 0) + rr(236, 16, 44, 40, 4, F.natt, 6) + K.mane(258, 36, .32)
    + rr(172, 62, 9, 66, 4, F.tra, 6) + rr(180, 82, 44, 28, 10, VIT, 6) + ansikte(q, 204, 84, .32, 'sover') + sh('M214 110 V98 Q216 86 230 86 H272 Q280 88 280 110Z', F.sjo, 6) + rr(176, 108, 108, 11, 4, F.tra, 6) + rr(278, 84, 9, 44, 4, F.tra, 6); }, gasp(2)),
};

// Everything inside its surface: [dx, dy, scale]
const plats = { jag_vill_ta_av_mig_trojan: [2, 6, .98], jag_vill_tvatta_handerna: [6, 6, .97] };
export const B = Object.fromEntries(Object.entries(bilder).map(([id, b]) => [id, (p) => at(...(plats[id] || (id.startsWith('jag_vill_ha_') && id !== 'jag_vill_ha_mer_mat' ? [0, 0, 1] : [-4, 6, 1])), b(p))]));
