// Whole phrases to point at, the twenty-fifth part: I see, I hear, I like, I don't like, I can. As in 298-fraser22: the child itself carries the
// phrase and the thing is large. Each kind has one fixed composition: "I see" the flat hand over the brows and a blue eye above the thing,
// "I hear" a cupped hand behind the ear and sound from a thing a little farther off, "I like" the heart, "I don't like" the heart crossed out.
import * as K from './kit.mjs';
import { MUN, ogon, kinder, hand, palm, kupa, pek, tofs, inte, not } from './delar.mjs';
import { fg, ar, stor, be } from './42-verb1.mjs';
import { golv, a, mini, smalt } from './173-fraser4.mjs';
import { fri, halvt, tag, jubel } from './231-fraser13.mjs';
import { B as MAT } from './6-mat.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as FRASER22 } from './298-fraser22.mjs';
import { B as HEMMA } from './2-hemma.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
import { B as SAMSPEL } from './39-samspel.mjs';
import { B as MUSIK } from './83-musik2.mjs';
import { B as SKALL } from './167-djurgor.mjs';
import { B as FRASER18 } from './274-fraser18.mjs';
const { arm, F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

// ---- helpers
const T = (p) => (tofs(p) ? .84 : 1), inuti = (p) => ({ ...p, rullstol: false }), pic = (b, p) => (typeof b === 'function' ? b(inuti(smalt(p))) : b);
const stolt = (b = 0) => ogon(b, 0) + st(`M${-38 + b} -20 Q${-25 + b} -30 ${-12 + b} -22 M${12 + b} -22 Q${25 + b} -30 ${38 + b} -20`, INK, 6) + kinder(b / 2) + sh(`M${-19 + b} 20 H${19 + b} Q${17 + b} 44 ${b} 44 Q${-17 + b} 44 ${-19 + b} 20Z`, MUN, 6);
const gnistor = (l, c = F.sol) => l.map(([x, y, s = 1]) => at(x, y, s, sh('M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16Z', c, 5))).join('');
// "I like …" and "I don't like …", as in 298: the heart at 222, 54, the thing in the space under it (148–292 × 104–288)
const hjartat = (p, x, y) => arm(p, [x - 27, y + 76], [x - 58, y + 140], [x - 28, y + 122], fri) + hand(p, x - 32, y + 124, .54, 72, -1);
const gillar = (sak) => (p) => { const x = tofs(p) ? 94 : 84, y = 132; return K.hjarta(222, 54, 1.45) + sak(p) + halvt(p, x, y, .94, jubel(3)) + hjartat(p, x, y); };
const usch = (b = 0) => st(`M${-38 + b} 5 Q${-25 + b} 15 ${-12 + b} 5 M${12 + b} 5 Q${25 + b} 15 ${38 + b} 5 M${-39 + b} -18 L${-14 + b} -8 M${39 + b} -18 L${14 + b} -8`, INK, 6.5) + st(`M${-15 + b} 38 Q${b} 24 ${15 + b} 38`, INK, 7);
const ogillar = (sak) => (p) => { const x = tofs(p) ? 92 : 80, y = 132; return stor(222, 54, 1.45, K.hjarta(0, 0, 1, F.rosa)) + st('M190 22 L254 86 M254 22 L190 86', INK, 22) + st('M190 22 L254 86 M254 22 L190 86', F.rod, 10) + sak(p) + halvt(p, x - 4, y, .94, usch(-3), { hx: x, lut: -9 })
  + arm(p, [x + 23, y + 78], [x + 40, y + 142], [x + 52, y + 118], fri) + hand(p, x + 51, y + 120, .5, 34, -1) + arm(p, [x - 31, y + 78], [x - 52, y + 138], [x - 40, 320], fri); };
// "I see …": the eye where "I like" has its heart
const oga = (x, y, s) => stor(x, y, s, sh('M-50 0 Q0 -58 50 0 Q0 54 -50 0Z', VIT) + ci(0, -2, 24, F.sjo, 7) + ci(0, -2, 11, INK, 0) + ci(-8, -10, 5, VIT, 0));
const skarm = (p, x, y, k) => at(x, y, 1.1 * k, sh('M-22 -8 Q0 -17 26 -15 L54 -9 Q62 -3 54 3 Q34 10 0 14 Q-24 14 -28 4 Q-28 -4 -22 -8Z', p.skin, 7) + st('M28 -3 H46', INK, 4.5), -4);   // the flat hand over the brows, as in 173-fraser4
const ser = (sak) => (p) => { const x = tofs(p) ? 98 : 90, y = 138, k = .94 * T(p); return oga(222, 52, .98) + sak(p) + arm(p, [x + 27, y + 76], [x + 46, y + 132], [x + 34, 330], fri) + halvt(p, x, y, .94, ogon(9, 4) + kinder(6, 3) + sh('M-8 24 H26 Q24 43 9 43 Q-6 43 -8 24Z', MUN, 6)) + arm(p, [x - 27, y + 76], [x - 72, y + 58], [x - 56 * k, y - 18 * k], fri) + skarm(p, x - 40 * k, y - 23 * k, k); };
// "I hear …": sound waves from the thing, whose mouth, horn or loudspeaker is at m, n
const ljud = (m, n) => st([[4, 9], [18, 20], [32, 31]].map(([q, h]) => `M${m - q} ${n - h} Q${m - q - h * .55} ${n} ${m - q} ${n + h}`).join(' '), F.sjo, 9);
const oron = (p, x, y, s) => stor(x, y, s, sh('M22 34 C16 58 -14 60 -16 36 C-18 18 -44 4 -44 -22 C-44 -52 -16 -66 8 -60 C36 -52 40 -20 30 0 C24 12 24 22 22 34Z', p.skin) + st('M-26 -16 C-26 -46 12 -50 14 -24 C15 -8 -4 -8 -4 8 M4 26 Q10 20 8 8', INK, 6.5));   // the ear of 8-saker, alone
const hor = (sak, m, n) => (p) => { const x = tofs(p) ? 74 : 66, y = 150, s = .8, k = s * T(p), e = x + 66 * k; return oron(p, 236, 62, .9) + sak(p) + ljud(m, n) + arm(p, [x + 24, y + 70], [x + 68, y + 104], [e + 16, y + 42], fri) + kupa(p, e + 10, y + 42, .76, 10, -1) + halvt(p, x, y, s, ogon(9, 0) + kinder(6) + el(8, 31, 8, 9, MUN, 6), { lut: 6 })
  + arm(p, [x - 24, y + 70], [x - 40, y + 120], [x - 30, 330], fri) + arm(p, [x + 24, y + 70], [x + 68, y + 104], [x + 67, y + 102], fri); };
const gren = (x1, y1, x2) => st(`M${x2} ${y1 + 4} Q${(x1 + x2) / 2} ${y1 - 4} ${x1} ${y1 + 2}`, INK, 21) + st(`M${x2} ${y1 + 4} Q${(x1 + x2) / 2} ${y1 - 4} ${x1} ${y1 + 2}`, F.brun, 9);
// a bird with an open beak, as in 138-ute2 and 279
const pippi = (x, y, s, c, d = 1) => at(x, y, 1, st('M-6 28 V46 M8 28 V46', INK, 6) + `<g transform="scale(${d * s} ${s})">` + sh('M-30 2 L-58 -8 L-54 14 L-28 18Z', c, 7) + sh('M-38 4 C-26 -10 -14 -14 -8 -26 C0 -46 34 -46 38 -20 C44 14 26 34 -4 32 C-26 30 -38 18 -38 4Z', c, 7) + fl('M34 -6 C36 14 20 30 0 28 C2 10 16 0 34 -6Z', F.gradde) + sh('M34 -30 L58 -42 L48 -24Z', F.sol, 6) + sh('M36 -18 L56 -10 L40 -6Z', F.sol, 6) + sh('M-24 4 C-14 -8 4 -8 10 4 C4 20 -14 20 -24 4Z', F.natt, 6) + ci(20, -24, 5.5, INK, 0) + ci(18, -26, 2, VIT, 0) + '</g>');
const utangolv = (i) => i.replace(/^<path[^>]*>/, '');
const siffra = { 1: 'M-7 -10 L4 -19 V19', 2: 'M-12 -9 Q-10 -20 1 -20 Q14 -19 12 -7 Q10 2 -12 19 H13', 3: 'M-11 -19 H11 L-1 -4 Q13 -3 12 8 Q10 20 -1 20 Q-9 20 -13 13' };   // as in 23-amnen
// a hand with three fingers up, as in jag_fyller_tre_ar
const tre = (p, x, y, s, r) => { const upp = 'M-21 -56 L-42 -104 M-8 -60 L-14 -122 M8 -60 L15 -121', h = 'M-16 -48 H16 V-22 H-16Z M0 -30 V6'; return at(x, y, s, '<g transform="scale(-1 1)">' + st(upp, INK, 35) + st(h, INK, 54) + st(upp, p.skin, 17) + st(h, p.skin, 36) + rr(7, -60, 16, 26, 8, p.skin, 7) + st('M-24 -16 Q-6 -34 14 -34', INK, 30) + st('M-24 -16 Q-6 -34 14 -34', p.skin, 14) + '</g>', r); };
const apple = (x, y, s) => mini(MAT.apple, x, y, s, .8);

const bilder = {
  // ---- I see
  jag_ser_en_fagel: ser(() => mini(DJUR.fagel, 222, 196, .5, .82)),
  jag_ser_en_katt: ser(() => mini(DJUR.katt, 230, 196, .48, .8)),
  jag_ser_ett_flygplan: ser(() => mini(FORDON.flygplan, 228, 188, .5, .8)),
  jag_ser_en_regnbage: ser(() => mini(DJUR.regnbage, 222, 196, .54, .8)),

  // ---- I hear
  jag_hor_en_hund: hor(() => K.spegla(mini(SKALL.skalla.replace(/<path[^>]*>(?=(<\/g>)*$)/, ''), 66, 194, .42, .74)), 194, 176),
  jag_hor_en_fagel: hor(() => gren(190, 246, 284) + pippi(240, 202, .92, F.sjo, -1), 190, 176),
  jag_hor_musik: hor(() => mini(MUSIK.radio.replace(/<g [^>]*>(?:<[^g][^>]*>)*<\/g>$/, ''), 236, 226, .42, .74) + not(188, 154, .72, F.lila) + not(246, 142, .72, F.sjo), 182, 208),
  jag_hor_en_bil: hor(() => K.spegla(mini(FORDON.bil, 62, 194, .39, .76)), 184, 196),

  // ---- I like
  jag_gillar_applen: gillar(() => apple(186, 226, .28) + apple(258, 226, .28) + apple(222, 156, .28)),
  jag_gillar_katter: gillar(() => mini(DJUR.katt, 226, 158, .35, .7) + K.spegla(mini(DJUR.katt.replaceAll(F.gra, F.orange), 76, 246, .35, .7))),
  jag_gillar_att_lasa: gillar((p) => mini(pic(FRASER22.jag_kan_lasa, p).replace(/<g transform="translate\((?:38 70|262 64)\).*?<\/g>/g, ''), 220, 194, .52, .76)),
  jag_gillar_att_simma: gillar((p) => mini(pic(FRASER18.jag_kan_simma, p), 222, 190, .48, .74)),
  jag_gillar_att_cykla: gillar((p) => mini(utangolv(pic(SAMSPEL.cykla, p)).replaceAll(inte(p, F.sjo, F.sol), p.shirt), 222, 196, .5, .78)),
  jag_gillar_att_dansa: gillar((p) => mini(pic(HEMMA.dansa, p), 222, 196, .52, .78)),
  jag_gillar_pizza: gillar(() => mini(MAT.pizza, 226, 198, .5, .82)),
  jag_gillar_musik: gillar(() => not(172, 172, 1.05, F.rod) + not(236, 206, 1.05, F.sjo) + not(170, 258, .8, F.sol)),

  // ---- I don't like
  jag_gillar_inte_tomat: ogillar(() => mini(MAT.tomat, 226, 196, .48, .8)),
  jag_gillar_inte_mjolk: ogillar(() => mini(MAT.mjolk, 222, 196, .52, .82)),
  jag_gillar_inte_regn: ogillar(() => mini(DJUR.regn, 226, 192, .54, .84)),
  jag_gillar_inte_spindlar: ogillar(() => mini(DJUR.spindel, 200, 158, .32, .62) + mini(DJUR.spindel, 254, 236, .32, .62)),

  // ---- I can: in the middle of it, proud
  jag_kan_hoppa_hopprep: (p) => { const s = .84, h = [150, 150]; return golv + ror('M58 162 C-14 80 44 12 150 12 C256 12 314 80 242 162', F.rod, 5) + ror('M54 150 L68 184 M246 150 L232 184', F.sol, 6) + be(p, s, [138, 196], [116, 212], [124, 234], 10, -1) + be(p, s, [162, 196], [184, 212], [176, 234], -10, 1) + fg(inuti(p), { cx: 150, s, hals: h, hoft: [150, 192], huvud: [150, 98], inre: jubel(), vb: null, hb: null })
    + ar(p, s, h, -1, [104, 184], [62, 166]) + ar(p, s, h, 1, [196, 184], [238, 166]) + K.fart('M128 254 V264 M150 252 V266 M172 254 V264') + gnistor([[26, 236, 1.1], [274, 236, 1.1]]); },
  // three apples, three figures, three fingers
  jag_kan_rakna: (p) => { const x = 124, y = 88; return halvt(p, x, y, .9, stolt(5)) + arm(p, [x + 27, y + 72], [x + 84, y + 98], [x + 104, y + 44], fri) + tre(p, x + 105, y + 34, .72, 6) + rr(10, 222, 280, 64, 12, F.ljus) + [62, 150, 238].map((m, i) => apple(m, 198, .25) + at(m, 254, 1.1, st(siffra[i + 1], INK, 9))).join('') + gnistor([[34, 60, 1.1], [272, 136, 1]]); },
  jag_kan_sjunga: (p) => { const x = 150, y = 124; return halvt(p, x, y, 1, ogon(0, -2) + kinder() + sh('M-20 18 Q0 12 20 18 Q22 50 0 50 Q-22 50 -20 18Z', MUN, 6) + fl('M-12 44 Q0 34 12 44 Q0 51 -12 44Z', F.ros)) + not(22, 70, 1.05, F.rod) + not(232, 66, 1.05, F.sjo) + arm(p, [x + 27, y + 78], [x + 82, y + 144], [x + 44, y + 128], fri) + stor(x + 26, y + 84, 1.3, sh('M-10 14 H10 L6 70 H-6Z', F.natt, 7) + ci(0, 0, 19, F.stal, 7) + st('M-15 -4 Q0 4 15 -4', INK, 4.5), -16) + tag(p, x + 44, y + 132, -20, -1, .82) + arm(p, [x - 27, y + 78], [x - 74, y + 134], [x - 104, y + 102], fri) + hand(p, x - 102, y + 106, .52, -40, 1) + gnistor([[30, 134, 1], [270, 154, 1]]); },
  jag_kan_sta_pa_hander: (p) => golv + be(p, 1, [136, 108], [130, 74], [128, 42], 180, 1) + be(p, 1, [166, 108], [172, 74], [174, 42], 180, -1) + fg(inuti(p), { hals: [150, 162], hoft: [150, 110], huvud: [150, 212], hs: .72, lut: 180, inre: jubel(), vb: null, hb: null }) + arm(p, [120, 150], [76, 200], [84, 264]) + arm(p, [180, 150], [224, 200], [216, 264]) + gnistor([[60, 88, 1.3], [242, 88, 1.3], [34, 150, 1], [268, 150, 1]]),
  // the pencil is still at the tip of the tail
  jag_kan_rita_en_katt: (p) => { const x = 150, y = 78; return halvt(p, x, y, .84, stolt(4)) + rr(8, 272, 284, 22, 8, F.tra) + sh('M44 142 H256 L272 280 H28Z', VIT) + K.spegla(mini(DJUR.katt.replaceAll(F.gra, VIT).replaceAll(INK, F.natt), 166, 214, .44, .72)) + arm(p, [x - 27, y + 68], [x - 118, y + 88], [x - 112, y + 138], fri) + tag(p, x - 108, y + 144, 60, -1, .8)
    + arm(p, [x + 27, y + 68], [x + 72, y + 82], [x + 102, y + 70], fri) + stor(x + 92, y + 82, 1.05, sh('M-9 -52 H9 V22 L0 44 L-9 22Z', F.sjo, 7) + fl('M-5 33 L0 44 L5 33Z', INK), 52) + tag(p, x + 102, y + 70, -50, -1, .8) + gnistor([[36, 58, 1.1], [264, 58, 1.1]]); },
};

// Everything inside its surface: [dx, dy, scale]
const tal = { jag_ser: [1.5, 0, .985], jag_hor: [4.5, 4, .98], jag_gillar_inte: [3.5, 0, .98] };
const plats = { jag_kan_hoppa_hopprep: [1.5, 3, .985], jag_kan_sjunga: [11, 0, .97], jag_kan_rita_en_katt: [2.5, 4, .98] };
export const B = Object.fromEntries(Object.entries(bilder).map(([id, b]) => { const m = plats[id] || Object.entries(tal).find(([k]) => id.startsWith(k))?.[1]; return [id, m ? (p) => at(...m, b(p)) : b]; }));
