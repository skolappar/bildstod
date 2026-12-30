// Everyday jobs at home: the hands (or the one who does it) and the thing, caught in the middle of the job.
import * as K from './kit.mjs';
import { inte, tofs, pappa, vind, MUN, kinder, ogon, palm } from './delar.mjs';
import { fg, ar, be, stor, HALS } from './42-verb1.mjs';
import { arma, grepp, greppv, nyp, droppar } from './219-steg1.mjs';
import { mjolk, brod } from './197-vardag6.mjs';
import { B as B7 } from './7-djur.mjs';
import { B as B44 } from './44-mobler.mjs';
import { B as B6 } from './6-mat.mjs';
import { B as B28 } from './28-ravaror.mjs';
import { B as B109 } from './109-hem6.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, fart } = K, VIT = '#fff', golv = K.golv(280, 10, 290), HALV = { vb: null, hb: null };

// ---- two pictures in a row, top to bottom; what is inside stays inside
const ruta = (id, y, c, i, h = 138) => rr(10, y, 280, h, 16, c) + `<clipPath id="v10${id}${y}"><rect x="14" y="${y + 4}" width="272" height="${h - 8}" rx="12"/></clipPath><g clip-path="url(#v10${id}${y})">${at(0, y, 1, i)}</g>`;
const bild = (i, x, y, s, r = 0) => stor(x, y, s, at(-150, -150, 1, i), r);                                // a whole picture of the bank, smaller, with the same line
const glans = (l) => l.map(([x, y, r]) => sh(`M${x} ${y - r} Q${x + r * .2} ${y - r * .2} ${x + r} ${y} Q${x + r * .2} ${y + r * .2} ${x} ${y + r} Q${x - r * .2} ${y + r * .2} ${x - r} ${y} Q${x - r * .2} ${y - r * .2} ${x} ${y - r}Z`, F.sol, 5)).join('');
const prick = (l, c) => l.map(([x, y, r]) => ci(x, y, r, c, 0)).join('');
const vante = (x, y, s, r = 0, d = 1, c = F.rod, m = st('M-32 2 L-16 -14 L0 2 L16 -14 L32 2', VIT, 8)) => stor(x, y, s, `<g transform="scale(${d} 1)">` + sh('M-36 58 V-10 C-40 -76 48 -76 46 -10 C46 -2 46 2 46 6 C60 -14 88 -2 76 22 C66 42 46 40 40 58Z', c) + m + rr(-46, 54, 96, 32, 12, F.gradde) + st('M-20 64 V76 M2 64 V76 M24 64 V76', INK, 5) + '</g>', r); // as in 2-hemma
const damm = (x, y, s = 1) => at(x, y, s, sh('M-26 12 C-42 12 -42 -8 -26 -9 C-24 -26 0 -28 5 -14 C18 -22 32 -11 28 0 C40 2 38 12 27 12Z', F.gra, 6));     // a tuft of dust
const bok = (x, y, w, h, c) => rr(x, y, w, h, 5, c, 7) + st(`M${x + 8} ${y + 16} H${x + w - 8}`, VIT, 6);
const lov = (x, y, r, s = 1, c = F.blad) => at(x, y, s, sh('M0 0 C-20 -14 -20 -40 0 -56 C20 -40 20 -14 0 0Z', c, 7) + st('M0 -8 V-34', INK, 5), r);
const kasse = (x, y, s, i = '') => stor(x, y, s, st('M-34 -96 C-34 -142 34 -142 34 -96', INK, 9) + i + sh('M-84 -96 L-70 -108 L-56 -96 L-42 -108 L-28 -96 L-14 -108 L0 -96 L14 -108 L28 -96 L42 -108 L56 -96 L70 -108 L84 -96 L78 78 H-78Z', F.ljus) + st('M52 -92 L48 76', INK, 5)); // as in 226-resa3
const batteri = (x, y, r = 0, s = 1, c = [F.stal, F.tall, F.sol]) => at(x, y, s, rr(-10, -58, 20, 14, 4, c[0], 6) + rr(-22, -47, 44, 98, 8, c[1], 7) + fl('M-18.5 -43 H18.5 V-20 H-18.5Z', c[2]) + st('M0 -10 V10 M-10 0 H10 M-9 32 H9', VIT, 7), r);
const teve = (x, y, pa) => at(x, y, 1, st('M-26 44 L-34 58 M26 44 L34 58 M-48 60 H48', INK, 10) + rr(-88, -56, 176, 104, 10, F.natt) + (pa ? rr(-76, -45, 152, 82, 5, F.sjo, 6) + [[40, F.rod], [30, F.sol], [20, F.blad]].map(([r, c]) => st(`M${-20 - r} 26 A${r} ${r} 0 0 1 ${-20 + r} 26`, c, 10)).join('') + ci(46, -22, 11, F.sol, 0) + fl('M-73 34 V20 Q-40 8 -8 20 Q30 6 73 20 V34Z', F.blad) : rr(-76, -45, 152, 82, 5, INK, 6) + st('M-60 -14 L-42 -32', F.gra, 6)));
const kontroll = (p, x, y) => at(x, y, 1, rr(-20, -70, 40, 120, 12, F.gra) + ci(0, -50, 10, F.rod, 6) + ci(-7, -27, 4.5, F.sol, 0) + ci(7, -27, 4.5, F.sjo, 0), -24);
const prickad = (d, w = 8, c = INK) => st(d, c, w).replace('stroke-linecap', 'stroke-dasharray=".1 15" stroke-linecap');                               // the way that is left to go
const streckad = (d) => sh(d, VIT, 6).replace('stroke-linecap', 'stroke-dasharray="10 11" stroke-linecap');                                          // an empty place
const LILLBIL = sh('M-62 16 V-6 Q-60 -18 -42 -20 L-26 -46 H18 L38 -20 Q60 -18 62 -4 V16Z', F.sjo) + rr(-16, -36, 24, 17, 4, F.is, 5) + ci(-32, 18, 15, INK, 0) + ci(34, 18, 15, INK, 0) + ci(-32, 18, 6, F.stal, 0) + ci(34, 18, 6, F.stal, 0);   // as in 123-fraser2

export const B = {
  // the full roll goes on, the brown core that is left goes away
  byta_toarulle: (p) => rr(254, 22, 32, 100, 10, F.stal) + ror('M258 72 H34', F.stal, 11) + sh('M94 26 H204 Q232 28 232 72 V170 q-10 -9 -20 0 t-20 0 t-20 0 t-20 0 V118 H94Z', VIT) + st('M164 118 H194 Q210 114 210 88 M164 146 H172 M186 146 H194 M208 146 H216', INK, 5) + el(94, 72, 32, 46, VIT) + el(94, 72, 13, 19, F.tra, 6) + ror('M92 72 H34', F.stal, 11) + arma(p, 'M-20 236 L74 150', 40) + greppv(p, 104, 124, -40, 1)
    + st('M16 44 H44 M22 100 H46', INK, 6) + at(86, 208, 1, sh('M-25 -44 H25 V30 H-25Z', F.tra) + st('M-22 -16 L22 -32 M-22 14 L22 -2', F.brun, 6) + el(0, -44, 25, 10, F.ljus, 7) + el(0, -44, 11, 3, INK, 0), -12) + sh('M22 230 H138 L128 294 H32Z', F.gra) + rr(14, 218, 132, 20, 9, F.stal) + st('M58 250 L61 282 M80 250 V282 M102 250 L99 282', INK, 5) + arma(p, 'M320 252 L184 206', 40) + grepp(p, 138, 188, 8, 1.02),

  para_ihop_vantarna: (p) => { const pr = prick([[-16, -30, 8], [18, -34, 8], [0, -6, 8], [-20, 16, 8], [24, 20, 8]], VIT), ra = st('M-34 -20 H44 M-34 8 H42 M-34 34 H40', VIT, 9); return vante(104, 78, .98, 6, 1) + vante(196, 78, .98, -6, -1) + arma(p, 'M-16 226 L36 176', 40) + greppv(p, 66, 146, -30, 1.05) + arma(p, 'M316 226 L264 176', 40) + grepp(p, 234, 146, 30, 1.05)
    + vante(66, 250, .5, -14, 1, F.sjo, pr) + vante(150, 246, .5, 4, -1, F.blad, ra) + vante(236, 250, .5, 16, 1, F.sol, '') + fart('M56 28 L44 20 M244 28 L256 20 M46 50 H32 M254 50 H268'); },

  torka_hyllan: (p) => { const plan = (y) => [44, 236].map((x) => sh(`M${x} ${y + 24} H${x + 30} Q${x + 26} ${y + 52} ${x} ${y + 56}Z`, F.gra, 6)).join('') + rr(8, y, 284, 28, 8, F.tra); return rr(4, 4, 292, 292, 22, F.gradde, 0) + damm(226, 98, 1) + damm(264, 98, .8) + prick([[206, 78, 4], [250, 66, 4]], F.gra) + plan(110) + st('M26 124 H76', F.ljus, 7) + glans([[36, 74, 17], [62, 46, 10]])
    + sh('M86 88 Q120 78 176 84 Q200 88 196 110 L186 136 L168 122 L150 142 L130 122 L110 140 L96 122 L82 128 Q72 104 86 88Z', F.sjo) + st('M96 108 Q132 100 180 106', VIT, 7) + arma(p, 'M232 -30 L160 40', 42) + greppv(p, 142, 70, 34, 1.1) + bok(92, 176, 30, 74, F.rod) + bok(122, 168, 28, 82, F.sol) + bok(150, 180, 34, 70, F.blad) + plan(248) + fart('M70 86 H56 M66 100 H48'); },

  // fresh air comes in through the open window and blows over the bed
  vadra_rummet: (p) => { const s = .68, x = tofs(p) ? 78 : 64, h = HALS(x, s); return rr(8, 8, 284, 284, 26, F.gradde) + fl('M12 226 H288 V268 Q288 288 266 288 H34 Q12 288 12 268Z', F.ljus) + st('M12 226 H288', INK, 6) + rr(92, 30, 124, 116, 6, F.is) + fl('M96 142 V126 Q150 106 212 128 V142Z', F.blad) + ci(126, 60, 13, F.sol, 0) + st('M92 30 H216 V146 H92Z', INK, 20) + st('M92 30 H216 V146 H92Z', F.tra, 7) + rr(80, 146, 148, 15, 6, F.tra, 7)
    + sh('M88 30 L36 16 V172 L88 150Z', F.tra, 7) + sh('M78 44 L48 36 V152 L78 138Z', F.is, 5) + bild(K.sang('', K.tacke(F.rod)), 206, 210, .6) + fg(p, { cx: x, s, blick: 7, face: 'glad' }) + ar(p, s, h, -1, [x - 28, 228], [x - 24, 248]) + ar(p, s, h, 1, [x + 46, 212], [x + 46, 166])
    + ['M156 62 C196 46 214 84 248 66 C276 50 262 26 244 38', 'M150 92 C196 82 218 118 272 98', 'M156 122 C196 114 216 150 252 138 C280 128 276 162 254 158'].map((d) => vind(d)).join(''); },

  fylla_vattenkannan: () => ror('M290 30 H164 Q142 30 142 50', F.stal, 26) + rr(206, 4, 62, 15, 7, F.rod, 7) + at(10, 44, .92, ror('M126 92 C90 26 30 40 26 98 C24 148 48 178 84 178', F.blad, 15) + ror('M184 206 L240 108', F.blad, 23) + sh('M212 82 L266 118 L278 84 Q270 60 240 56Z', F.blad) + sh('M84 92 H196 L208 252 Q208 264 196 264 H84 Q72 264 72 252Z', F.blad) + el(140, 92, 58, 22, F.tall) + el(140, 98, 46, 13, F.sjo, 6) + st('M96 130 L92 226', VIT, 10)) + st('M142 66 V132', INK, 30) + st('M142 66 V134', F.sjo, 16) + el(142, 134, 24, 6, F.sjo, 0) + st('M118 132 Q142 146 166 132', VIT, 5) + droppar([[104, 96, .9], [184, 98, .9]]) + K.golv(290, 40, 260),

  // the lowest steps are clear already, the snow still lies on the others
  skotta_trappan: (p) => { const s = .76, x = 64, q = { ...p, har: tofs(p) ? 'lugg' : p.har }, h = [x, 192], M = F.rod, sno = (x, y, w) => sh(`M${x - 6} ${y + 5} V${y - 14} Q${x - 4} ${y - 30} ${x + 14} ${y - 27} Q${x + 26} ${y - 38} ${x + 38} ${y - 26} Q${x + w} ${y - 28} ${x + w} ${y - 12} V${y + 5}Z`, VIT); return rr(4, 4, 292, 292, 22, F.is, 0) + prick([[30, 40, 6], [104, 26, 6], [150, 74, 6], [196, 26, 6], [120, 112, 6]], VIT) + sh('M132 284 V240 H176 V196 H220 V152 H260 V108 H292 V284Z', F.gra) + st('M136 252 H176 M182 208 H220 M226 164 H260 M266 120 H288', F.stal, 6)
    + sno(176, 196, 44) + sno(220, 152, 42) + sh('M254 113 V94 Q256 78 270 82 Q282 74 288 84 V113Z', VIT) + st('M8 284 H292', INK, 8)
    + fg(q, { cx: x, s, hals: h, hoft: [x - 6, 236], huvud: [x + 6, 140], blick: 9, vb: [[x - 20, 252], [x - 30, 268]], hb: [[x + 12, 252], [x + 20, 268]], tar: [1, 1] }) + at(x + 6, 140, s, sh('M-66 -20 C-68 -94 68 -94 66 -20Z', M) + rr(-74, -32, 148, 27, 12, F.gradde) + ci(0, -84, 14, F.gradde))
    + ror('M44 252 L136 214', F.tra, 9) + at(160, 196, 1, sh('M-34 -4 C-40 -34 -12 -46 4 -36 C24 -48 44 -28 38 -4Z', VIT) + sh('M-40 -8 H40 Q42 14 24 18 H-26 Q-40 12 -40 -8Z', F.sjo), -20) + ar(p, s, h, -1, [36, 226], [58, 246]) + ar(p, s, h, 1, [98, 226], [106, 226]) + ci(58, 246, 12, M, 7) + ci(106, 226, 12, M, 7); },

  // a patch is being sewn over the hole: the lower half of the hole is still open
  laga_halet_i_byxan: (p) => sh('M36 -20 H236 L282 306 H176 L142 118 L118 306 H-10Z', F.sjo) + st('M142 -16 V96 M46 14 Q58 60 24 74 M232 14 Q222 60 250 70', INK, 7) + st('M150 -10 V84 M-2 280 H112 M184 280 H272', F.sol, 5).replace('stroke-width="5"', 'stroke-width="5" stroke-dasharray="12 9"')
    + sh('M36 196 L48 182 L44 166 L118 160 L126 178 L116 192 L128 208 L114 216 L112 234 L96 228 L86 244 L74 230 L56 236 L56 218 L40 212Z', F.natt) + st('M52 206 L62 196 M66 226 L70 210 M88 234 L88 216 M104 222 L100 208 M118 206 L106 198', VIT, 5) + at(84, 156, 1, rr(-58, -48, 116, 84, 12, F.rod) + prick([[-34, -24, 8], [0, -24, 8], [34, -24, 8], [-18, 6, 8], [18, 6, 8]], VIT) + [[-38, -48], [-12, -48], [14, -48], [40, -48]].map(([x, y]) => st(`M${x} ${y - 11} V${y + 11}`, INK, 14) + st(`M${x} ${y - 10} V${y + 10}`, F.sol, 6)).join('') + [-28, -4, 20].map((y) => st(`M-69 ${y} H-47`, INK, 14) + st(`M-68 ${y} H-48`, F.sol, 6)).join(''), -5)
    + st('M136 116 C176 70 214 96 204 142 Q198 158 190 164', INK, 13) + st('M136 116 C176 70 214 96 204 142 Q198 158 190 164', F.sol, 5) + at(190, 164, 1, sh('M-14 0 Q-10 -12 6 -10 L78 -2 L6 10 Q-10 12 -14 0Z', F.stal, 6), 172) + arma(p, 'M330 284 L262 214', 42) + nyp(p, 190, 166, 28),

  // a name tape in the neck of the jumper, and one in the hat
  marka_kladerna_med_namn: (p) => { const c = inte(p, F.rod, F.sjo), namn = (x, y, s = 1) => st(`M${x} ${y} q${5 * s} ${-26 * s} ${11 * s} 0 q${3 * s} ${-14 * s} ${10 * s} ${-2 * s} q${4 * s} ${12 * s} ${10 * s} ${-4 * s} q${2 * s} ${-26 * s} ${10 * s} ${4 * s}`, F.natt, 6); return ror('M40 76 L-20 220', c, 60) + ror('M260 76 L320 220', c, 60) + sh('M84 24 Q46 34 32 60 V306 H268 V60 Q254 34 216 24 Q196 40 150 40 Q104 40 84 24Z', c)
    + sh('M78 26 Q80 122 150 122 Q220 122 222 26 Q190 6 150 6 Q110 6 78 26Z', MUN) + st('M78 26 Q80 122 150 122 Q220 122 222 26', INK, 24) + st('M78 26 Q80 122 150 122 Q220 122 222 26', c, 11) + rr(94, 16, 112, 62, 7, VIT) + namn(108, 56, 1.25) + fl('M36 206 H264 V244 H36Z', F.sol) + st('M36 206 H264 M36 244 H264', INK, 6)
    + at(170, 54, 1, sh('M0 0 L18 -9 V9Z', F.natt, 6) + rr(18, -11, 92, 22, 6, F.sjo, 7) + rr(88, -11, 22, 22, 6, F.natt, 7), 34) + arma(p, 'M330 214 L276 138', 42) + nyp(p, 204, 78, 34, 1); },

  // the same television twice: a picture on it, then black
  stanga_av_teven: (p) => ruta('ta', 8, F.gradde, teve(106, 62, true) + arma(p, 'M320 148 L266 112', 40) + kontroll(p, 226, 76) + grepp(p, 238, 104, 0, .95))
    + ruta('tb', 154, F.is, teve(106, 62, false) + arma(p, 'M320 148 L266 112', 40) + kontroll(p, 226, 76) + grepp(p, 238, 104, 0, .95) + ror('M250 88 L228 52', p.skin, 10)),

  // the lid goes up, a letter lies there
  oppna_brevladan: (p) => ror('M136 236 V284', F.tra, 22) + K.golv(290, 60, 220) + at(108, 132, 1, rr(-46, -52, 92, 76, 5, VIT, 7) + st('M-44 -48 L0 -8 L44 -48', INK, 6), -8) + at(188, 128, 1, rr(-40, -34, 80, 68, 5, F.rosa, 7) + st('M-38 -30 L0 2 L38 -30', INK, 6), 9) + at(24, 142, 1, rr(-10, -20, 236, 24, 11, F.sol) + rr(208, -20, 18, 44, 7, F.sol, 7), -34) + rr(18, 134, 236, 112, 14, F.sol) + rr(62, 164, 148, 17, 8, INK, 0) + st('M22 208 H250', F.orange, 7).replace('stroke-linecap="round"', '')
    + ci(28, 138, 8, F.gra, 6) + arma(p, 'M330 110 L262 48', 40) + grepp(p, 222, 26, -10, 1.02) + fart('M262 104 Q278 120 280 142 M232 96 Q242 108 246 122'),

  falla_ut_soffan: (p) => { const s = .52, x = 222, b = (y, hand) => at(0, y - 272, 1, fg(p, { cx: x, s, blick: -9, tar: [-1, 1] }) + ar(p, s, HALS(x, s), 1, [x - 6, 246], [hand[0] + 10, hand[1] + 6]) + ar(p, s, HALS(x, s), -1, [x - 34, 238], hand)); return ruta('sa', 8, F.gradde, st('M14 126 H286', INK, 6) + bild(B44.soffa.replace(golv, ''), 90, 68, .5) + b(126, [150, 244]))
    + ruta('sb', 154, F.gradde, st('M14 126 H286', INK, 6) + bild(B109.baddsoffa, 90, 66, .5) + b(126, [148, 256]) + fart('M176 118 H190 M172 104 H188')); },

  bara_tvattkorgen: (p) => { const s = .98, x = tofs(p) ? 104 : 94, h = [x, 158]; return golv + fg(p, { cx: x, s, hals: h, hoft: [x + 2, 216], huvud: [x, 98], blick: 6, face: 'glad', tar: [1, 1], vb: [[x - 14, 242], [x - 30, 266]], hb: [[x + 26, 242], [x + 40, 266]] }) + at(196, 186, 1, sh('M-70 -34 Q-74 -68 -42 -70 Q-26 -96 4 -82 Q34 -92 44 -66 Q74 -62 70 -34Z', F.sjo) + st('M-42 -70 Q-28 -62 -26 -40 M4 -82 Q-6 -66 6 -44', INK, 6) + sh('M-78 -28 H78 L64 56 H-64Z', F.tra) + st('M-72 2 H72 M-68 28 H68 M-40 -18 V-6 M0 -18 V-6 M40 -18 V-6 M-20 10 V20 M20 10 V20 M-38 36 V46 M0 36 V46 M38 36 V46', INK, 5.5) + rr(-86, -42, 172, 24, 11, F.ljus)
    + at(38, -28, .62, sh('M-28 -56 H28 V10 Q30 24 52 34 Q76 46 64 72 Q56 88 30 82 Q-28 68 -28 20Z', F.rod, 11) + fl('M-23 -36 H23 V-16 H-23Z M-23 0 H23 V18 H-23Z', VIT))) + ar(p, s, h, -1, [x - 38, 212], [x + 28, 236]) + ar(p, s, h, 1, [x + 44, 196], [118, 156]) + fart('M18 232 H40 M12 252 H34'); },

  // it is too high: on tiptoe, the arm as long as it goes, and still a gap up to the switch
  na_kontakten: (p) => { const s = .76, x = 88, h = [x, 188], T = tofs(p), rull = p.rullstol; return golv + rr(216, 8, 76, 92, 14, VIT) + rr(235, 23, 38, 62, 8, F.stal, 6) + sh('M239 54 H269 V77 Q269 81 265 81 H243 Q239 81 239 77Z', VIT, 6) + prickad('M178 108 L208 83', 9)
    + (rull ? '' : be(p, s, [77, 230], [71, 246], [67, 259], 40) + be(p, s, [100, 230], [102, 246], [98, 259], 40)) + fg(p, { cx: x, s, hals: h, hoft: [x, rull ? 234 : 228], huvud: [T ? 80 : 76, 140], hs: .92, lut: -10, inre: ogon(9, -6) + kinder(3) + el(8, 29, 9, 10, MUN, 6), ...(rull ? {} : HALV) }) + ar(p, s, h, -1, [46, 210], [34, 230])
    + ar(p, s, h, 1, [126, 172], [146, 145], { handen: false }) + palm(p, 144, 148, .36, 40, -1) + (rull ? '' : ''); },

  // a toy car with an aerial; the old battery is grey and lies on the table, the new one goes in
  byta_batteri_i_leksaken: (p) => { const c = inte(p, F.rod, F.sjo); return K.golv(246, 8, 292) + st('M44 92 L30 28', INK, 7) + ci(29, 22, 8, F.sol, 6) + sh('M22 208 V128 Q22 108 46 106 L74 56 Q80 46 94 46 H176 Q188 46 196 56 L222 104 Q270 106 272 140 V208Z', c) + sh('M72 102 L92 64 H128 V102Z M144 102 V64 H172 L194 102Z', F.is, 6) + rr(90, 124, 104, 74, 8, INK, 6) + batteri(118, 161, 0, .66) + ci(62, 212, 34, F.natt) + ci(62, 212, 14, F.sol, 6) + ci(226, 212, 34, F.natt) + ci(226, 212, 14, F.sol, 6) + ci(258, 142, 9, F.sol, 5)
    + batteri(176, 128, 28, .82) + arma(p, 'M326 40 L250 78', 42) + grepp(p, 208, 98, -26, 1.02) + at(140, 272, 1, batteri(0, 0, 90, .7, [F.gra, F.stal, F.gra])) + fart('M154 184 H168'); },

  klippa_hacken: () => { const p = pappa, s = .92, x = 66, h = [x, 272 - 140 * s]; return golv + fg(p, { cx: x, s, blick: 8, face: 'glad' }) + sh('M112 284 V206 Q112 198 120 198 H222 V150 Q220 130 238 132 Q246 114 264 122 Q278 112 290 126 V284Z', F.tall) + st('M126 224 q10 11 20 0 M164 218 q10 11 20 0 M140 254 q10 11 20 0 M196 240 q10 11 20 0 M238 160 q10 11 20 0 M260 188 q10 11 20 0 M232 212 q10 11 20 0 M178 266 q10 11 20 0 M222 262 q10 11 20 0 M258 240 q10 11 20 0', F.blad, 6)
    + lov(192, 100, -40, .8) + lov(158, 194, 76, .7) + lov(232, 84, 30, .8) + lov(204, 196, -70, .6) + at(148, 158, 1, at(0, 0, 1, sh('M-4 -9 L116 -5 Q126 4 114 11 L0 13Z', F.stal, 7), -32) + at(0, 0, 1, sh('M0 -11 L116 -7 Q126 2 114 9 L-4 9Z', F.stal, 7), 8) + ror('M0 0 L-42 -20', F.rod, 15) + ror('M0 0 L-34 32', F.rod, 15) + ci(4, 0, 10, F.sol, 6)) + ar(p, s, h, -1, [48, 216], [112, 192]) + ar(p, s, h, 1, [116, 174], [104, 138]) + fart('M260 70 L268 58 M276 86 L288 78'); },

  torka_hunden: (p) => { const c = inte(p, F.rav, F.sol); return K.golv(284, 8, 292) + bild(B7.hund, 160, 158, .96) + sh('M26 168 Q22 112 66 114 Q100 106 124 122 Q146 140 146 176 L164 238 L148 228 L134 246 L118 232 L100 248 L84 234 L66 248 L50 234 L30 246 L20 230Z', c) + st('M30 212 Q60 222 92 216 Q126 222 154 210', VIT, 10) + st('M88 134 Q94 160 86 190 M122 150 Q120 170 128 190', INK, 5)
    + arma(p, 'M30 -20 L58 74', 38) + greppv(p, 72, 112, 60, 1.05) + arma(p, 'M-20 262 L14 206', 38) + greppv(p, 46, 178, -20, 1.05) + droppar([[176, 262, .9], [150, 58, 1], [274, 54, 1], [280, 200, 1], [180, 24, .9], [264, 246, .9], [20, 88, .9]]) + fart('M100 78 Q112 80 120 88 M16 142 Q8 156 10 170'); },

  // both hands on the chair in front of the body; its empty place waits on the floor at the table, and the arrow runs along the floor to it
  bara_stolen_till_bordet: (p) => { const s = .75, x = tofs(p) ? 70 : 65, h = [x, 194], c = inte(p, F.rod, F.sjo), l = c === F.rod ? F.rosa : F.is;
    return golv + ror('M250 192 V272 M280 192 V272', F.tra, 10) + sh('M184 152 H203 V212 H242 V280 H223 V232 H203 V280 H184Z', l, 5).replace('stroke-linecap', 'stroke-dasharray="11 10" stroke-linecap') + rr(214, 172, 78, 20, 8, F.tra)
      + fg(p, { cx: x, s, hals: h, hoft: [x - 2, 232], blick: 9, vb: [[x - 18, 250], [x - 34, 266]], hb: [[x + 14, 250], [x + 24, 266]], tar: [1, 1] })
      + ror('M126 112 V228 M162 184 V228', c, 11) + rr(116, 170, 58, 18, 8, c) + ar(p, s, h, 1, [x + 46, 190], [126, 146]) + ar(p, s, h, -1, [x + 6, 234], [140, 194]) + ror('M122 262 H168 M155 249 L169 262 L155 275', F.blad, 7); },

  // one end of the rug goes up: the bare floor and a toy car come out from under it
  lyfta_undan_mattan: (p) => { const s = .8, x = tofs(p) ? 216 : 228, h = [x, 178], kant = (d) => st(d, INK, 5); return fl('M6 188 H294 V294 H6Z', F.ljus) + st('M8 188 H292 M8 224 H292 M8 260 H292 M250 188 V224 M60 260 V292 M200 260 V292', F.tra, 5) + fg(p, { cx: x, s, blick: -9, lut: -5, hals: h, face: 'oppen' })
    + sh('M8 270 L38 204 H78 Q128 200 150 132 L186 190 Q156 268 92 272Z', F.rod) + sh('M32 260 L54 216 H84 Q130 210 150 156 L171 190 Q146 254 90 260Z', F.sol, 6) + sh('M56 240 L78 225 L108 227 L90 248Z', F.rod, 6) + kant('M12 268 l-5 8 M18 252 l-9 6 M25 236 l-9 6 M32 220 l-9 5 M38 205 l-9 4')
    + stor(166, 252, .72, LILLBIL) + ar(p, s, h, -1, [x - 42, 204], [156, 144]) + ar(p, s, h, 1, [x + 14, 228], [184, 186]); },

  // the nail goes in over the picture that is to hang there
  spika_upp_tavlan: (p) => rr(4, 4, 292, 292, 22, F.gradde, 0) + st('M52 148 L122 84 L192 148', INK, 7) + rr(20, 146, 206, 140, 8, F.sol) + rr(40, 166, 166, 100, 4, F.is, 7) + fl('M43.5 262.5 V232 Q80 206 116 232 Q152 200 202.5 228 V262.5Z', F.blad) + ci(170, 192, 12, F.sol, 5) + st('M43 232 Q80 206 116 232 Q152 200 203 228', INK, 5) + at(122, 78, 1, ror('M0 6 L18 -16', F.stal, 7) + at(20, -19, 1, rr(-14, -6, 28, 12, 5, F.stal, 6), 40)) + at(176, 34, 1, ror('M0 0 L98 74', F.tra, 13) + at(0, 0, 1, rr(-22, -38, 44, 76, 9, F.gra) , -40), 0)
    + arma(p, 'M330 190 L278 120', 42) + grepp(p, 252, 92, 36, 1.12) + arma(p, 'M-20 176 L6 196', 40) + greppv(p, 30, 214, 0, 1.05) + fart('M104 52 L88 40 M118 38 L110 20 M94 74 L74 72'),

  // the same room twice: the bed and the chest of drawers have changed places
  moblera_om_rummet: (p) => { const byra = (x) => at(x, 122, 1, rr(-34, -62, 68, 62, 6, F.sol, 7) + st('M-34 -32 H34', INK, 6) + ci(0, -47, 5, INK, 0) + ci(0, -17, 5, INK, 0) + st('M0 -62 V-78', INK, 6) + sh('M-18 -78 H18 L10 -102 H-10Z', F.lila, 6)), sang = (x, d) => { const i = bild(K.sang('', K.tacke(F.sjo)), 0, 0, .5); return at(x, 60, 1, d < 0 ? `<g transform="scale(-1 1)">${i}</g>` : i); }, rum = st('M14 124 H286', INK, 6) + K.fonster(126, 14, 48, 44), s = .5;
    return ruta('ma', 8, F.gradde, rum + sang(86, 1) + byra(238)) + ruta('mb', 154, F.is, rum + byra(56) + sang(222, 1) + at(0, 124 - 272, 1, fg(p, { cx: 124, s, blick: 9, hals: [124, 220], hoft: [118, 244], vb: [[108, 256], [98, 268]], hb: [[128, 256], [134, 268]], tar: [1, 1] }) + ar(p, s, [124, 220], -1, [138, 240], [154, 236]) + ar(p, s, [124, 220], 1, [146, 228], [156, 220])) ); },

  // first everything in the bag, then the bag lies empty and the food stands on the table
  packa_upp_kassen: (p) => { const bord = rr(6, 112, 288, 30, 6, F.tra), app = (x, y, s) => ci(x, y, 13 * s, F.rod, 6) + st(`M${x} ${y - 12 * s} q0 -7 5 -9`, INK, 5); return ruta('ka', 8, F.gradde, bord + mjolk(176, 50, .9, 6) + brod(122, 58, -10, .82) + app(150, 42, 1.1) + kasse(150, 92, .5).replace(/<path[^>]*C-34 -142[^>]*>/, ''))
    + ruta('kb', 154, F.is, bord + at(66, 112, 1, sh('M-52 0 V-36 L-44 -42 L-36 -36 L-28 -42 L-20 -36 L-12 -42 L-4 -36 L4 -42 L12 -36 L20 -42 L28 -36 L36 -42 L44 -36 V0Z', F.ljus)) + brod(140, 97, 90, .72) + app(184, 98, 1) + mjolk(222, 84, .92) + arma(p, 'M320 34 L284 54', 34) + grepp(p, 256, 74, 0, .85)); },

  // out of the paper bag, down into the bowl: the place in the middle is still free
  lagga_frukten_i_skalen: (p) => kasse(248, 222, .5, bild(B6.banan, -30, -118, .84, 14) + stor(36, -112, 1.5, sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 7))) + bild(B28.paron, 46, 158, .4, -14) + ci(152, 168, 27, F.orange) + prick([[142, 158, 3], [156, 154, 3], [162, 166, 3]], F.bark) + sh('M8 184 H194 C190 226 156 246 128 248 L134 286 H68 L74 248 C46 246 12 226 8 184Z', F.sjo) + st('M36 204 Q46 222 68 230', VIT, 9)
    + stor(98, 54, 1.42, st('M0 -16 Q0 -28 8 -32', INK, 6) + sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 7)) + ror('M98 108 V150 M80 134 L98 154 L116 134', F.blad, 11) + arma(p, 'M330 -10 L184 34', 40) + grepp(p, 138, 46, -14, 1.08),

  // on its way in: its place on the shelf is still empty
  stalla_mjolken_i_kylskapet: (p) => rr(62, 278, 24, 14, 4, F.gra) + rr(176, 278, 24, 14, 4, F.gra) + sh('M46 14 L10 36 V270 L46 278Z', F.stal) + rr(44, 8, 176, 274, 16, F.stal) + rr(60, 24, 144, 242, 8, F.is, 7) + rr(60, 164, 144, 13, 3, VIT, 6) + sh('M72 220 H192 V262 H72Z', VIT, 6) + st('M116 236 H148', INK, 6) + [92, 132, 170].map((x) => sh(`M${x - 11} 220 L${x} 200 L${x + 11} 220Z`, F.blad, 5)).join('')
    + streckad('M71 156 V68 L84 42 H114 L127 68 V156Z') + ror('M176 104 H142 M158 86 L140 104 L158 122', F.blad, 11) + mjolk(218, 108, 1.36, 6) + arma(p, 'M330 150 L290 128', 40) + grepp(p, 254, 116, 6, 1.1),

  // two ends of the bag in the hands, half a knot between them
  knyta_ihop_soppasen: (p) => sh('M122 118 C60 138 28 184 28 232 Q28 290 76 290 H224 Q272 290 272 232 C272 184 240 138 178 118Z', F.natt) + st('M124 144 Q92 164 80 196 M150 146 V182 M176 144 Q208 164 220 196', INK, 7) + st('M58 246 Q56 206 84 176', VIT, 9) + sh('M146 112 C118 104 92 70 58 74 L46 38 C96 24 140 58 164 100Z', F.natt) + sh('M154 112 C182 104 208 70 242 74 L254 38 C204 24 160 58 136 100Z', F.natt) + sh('M120 98 Q150 76 180 98 Q190 118 178 130 Q150 142 122 130 Q110 118 120 98Z', F.natt) + st('M134 104 Q150 120 170 122', INK, 6)
    + arma(p, 'M-20 126 L24 84', 40) + greppv(p, 52, 56, -26, 1.12) + arma(p, 'M320 126 L276 84', 40) + grepp(p, 248, 56, 26, 1.12) + fart('M108 26 H88 M192 26 H212'),

  blasa_bort_dammet: (p) => { const T = tofs(p), x = T ? 98 : 87, s = T ? .84 : 1.06, y = T ? 128 : 118, tuss = (a, b, k, r = 0) => at(a, b, k, fl('M-16 6 C-24 2 -18 -8 -10 -6 C-10 -18 4 -18 6 -9 C16 -14 22 -2 14 3 C16 12 4 14 0 8 C-6 14 -16 14 -16 6Z', F.gra), r); return sh(`M${x - 80} 306 C${x - 80} 232 ${x - 46} 206 ${x - 18} 198 H${x + 18} C${x + 40} 204 ${x + 56} 226 ${x + 58} 306Z`, p.shirt) + ror(`M${x} 176 V202`, p.skin, 30) + K.huvud(x, y, p, 'ingen', { s }) + at(x, y, s, ogon(10, 0) + kinder(4) + ci(26, 31, 8, MUN, 6))
    + rr(130, 206, 158, 66, 10, F.rod) + sh('M142 252 H284 V270 H142Z', VIT, 6) + st('M160 228 H214', F.sol, 7) + rr(110, 270, 182, 20, 7, F.tra) + fl('M206 206 C196 186 218 180 228 190 C234 174 256 176 260 190 C272 178 296 188 288 206 Q292 216 280 214 L268 210 L252 218 L236 210 L220 214Z', F.gra)
    + tuss(228, 156, 1) + tuss(268, 148, 1.2, 30) + tuss(248, 116, .9, -20) + tuss(280, 98, 1, 60) + tuss(244, 76, .7) + tuss(274, 52, .7, 40) + prick([[210, 132, 4], [250, 142, 3.5], [262, 122, 4], [226, 98, 4], [262, 84, 3.5], [286, 128, 4], [286, 72, 3.5], [252, 50, 3]], F.gra)
    + st(`M${x + 58} 158 Q176 158 204 176 M${x + 60} 142 Q176 136 206 144 M${x + 52} 174 Q160 180 188 196`, F.sjo, 8); },
};
