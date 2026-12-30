// Nature once more, as short sentences: what grows, falls, runs and burns, what stands where, and what one does out there.
// Growth is a row from small to large with arrows; wilting is the pale flower beside the brown one.
import * as K from './kit.mjs';
import { apple, blek, barn, armen } from './delar.mjs';
import { profil } from './8-saker.mjs';
import { gras, ull } from './54-djur3.mjs';
import { B as D75 } from './75-platser2.mjs';
import { B as D33 } from './33-platser2.mjs';
import { B as D86 } from './86-teknik2.mjs';
import { B as D103 } from './103-natur4.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, prick, kula, streck } from './207-djurgor1.mjs';
import { himmel, mark, blott, grasplan, lagg } from './237-djurgor3.mjs';
import { inre, fran, linje } from './269-djurgor8.mjs';
import { arma, nyp } from './197-vardag6.mjs';
import { tag } from './231-fraser13.mjs';
import { fg, ar, stor } from './42-verb1.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff', golvet = K.golv(284, 10, 290);

// ---- helpers
const pil = (x1, y1, x2, y2, l = 16) => { const v = Math.atan2(y2 - y1, x2 - x1), q = (a) => `${(x2 - Math.cos(v + a) * l).toFixed(1)} ${(y2 - Math.sin(v + a) * l).toFixed(1)}`; return ror(`M${x1} ${y1} L${x2} ${y2} M${q(.7)} L${x2} ${y2} L${q(-.7)}`, F.orange, 6); };
const jord = (y) => sh(`M10 ${y} Q80 ${y - 8} 150 ${y - 2} T290 ${y - 2} V270 Q290 286 274 286 H26 Q10 286 10 270Z`, F.brun);
const vag = (x, y, c = VIT, w = 6) => st(`M${x} ${y} q10 -9 20 0 t20 0`, c, w);
const blad = (x, y, s, r, c = F.blad) => at(x, y, s, sh('M0 0 C-22 -8 -32 -34 -26 -56 C0 -50 12 -26 0 0Z', c, 7 / s), r);
const blomhuvud = (x, y, s, c, m = F.sol) => at(x, y, s, [0, 60, 120, 180, 240, 300].map((v) => at(0, 0, 1, sh('M0 0 C-24 -14 -26 -50 0 -60 C26 -50 24 -14 0 0Z', c, 7 / s), v)).join('') + ci(0, 0, 19, m, 7 / s));
const liten = (x, y, r, c, m) => [0, 72, 144, 216, 288].map((v) => at(x, y, 1, el(0, -r, r * .72, r * .86, c, 5), v)).join('') + ci(x, y, r * .62, m, 0);   // a blossom in a tree
const granar = (l) => l.map((g) => K.gran(...g)).join('');

// ---- what grows and what falls
const fro = (x, y, r = 0, s = 1) => at(x, y, s, sh('M0 -20 C16 -10 18 10 0 18 C-18 10 -16 -10 0 -20Z', F.ljus, 7 / s), r);
const plantera_ett_fro = (p) => jord(176) + sh('M108 172 C110 220 126 246 150 246 C174 246 190 220 192 172 Q150 182 108 172Z', INK, 6) + sh('M204 176 C212 148 236 138 254 154 C272 148 286 160 287 175Z', F.brun, 8) + prick([[40, 216], [84, 258], [226, 226], [262, 258], [150, 268], [66, 196], [240, 164]], F.bark, 6)
  + arma(p, 'M262 -30 L200 44', 42) + nyp(p, 150, 108, -48) + fro(146, 144, 8, 1.3);
const blomman_vaxer = grasplan(256) + ror('M44 262 V214', F.tall, 8) + blad(44, 220, .62, -20) + blad(44, 220, .62, 76) + pil(74, 190, 100, 170)
  + ror('M132 262 V148', F.tall, 8) + blad(132, 246, .8, -16) + blad(132, 236, .8, 74) + sh('M132 100 C156 114 156 142 146 154 H118 C108 142 108 114 132 100Z', F.rod, 7) + sh('M110 134 Q110 164 132 166 Q154 164 154 134 L142 148 L132 132 L122 148Z', F.tall, 7) + pil(156, 92, 180, 72, 14)
  + ror('M234 262 V92', F.tall, 9) + blad(234, 244, .96, -14) + blad(234, 226, .96, 74) + blomhuvud(234, 74, .92, F.rod);
const vas = (x, y) => sh(`M${x - 20} ${y - 86} H${x + 20} Q${x + 18} ${y - 64} ${x + 34} ${y - 40} Q${x + 40} ${y - 8} ${x + 22} ${y} H${x - 22} Q${x - 40} ${y - 8} ${x - 34} ${y - 40} Q${x - 18} ${y - 64} ${x - 20} ${y - 86}Z`, F.is);
const slokblad = (x, y, r, c = F.bark) => at(x, y, 1, sh('M0 0 C-14 12 -18 38 -9 62 Q0 72 9 60 C18 38 14 12 0 0Z', c, 7), r);
const blomman_vissnar = blek(ror('M70 220 V100', F.tall, 9) + blad(70, 178, .8, -20) + blad(70, 170, .8, 76) + blomhuvud(70, 72, .86, F.rod) + vas(70, 282)) + ror('M214 214 C212 150 210 78 184 74 C162 72 158 92 160 112', F.bark, 9) + slokblad(214, 172, -46, F.tra) + slokblad(212, 146, 34) + vas(214, 282)
  + [-50, 50, -24, 24, 0].map((v) => slokblad(160, 122, v, Math.abs(v) === 24 ? F.tra : F.bark)).join('') + sh('M136 124 C136 104 184 104 184 124 Q160 138 136 124Z', F.brun, 7) + golvet + at(140, 266, 1, sh('M-20 4 Q-8 -14 18 -4 Q8 14 -20 4Z', F.bark, 6), 6) + at(272, 268, 1, sh('M-18 4 Q-8 -14 16 -4 Q8 14 -18 4Z', F.tra, 6), -8);
const KRONA = 'M150 14 C196 14 216 46 210 78 C254 82 276 118 262 152 C258 184 226 198 198 188 H102 C74 198 42 184 38 152 C24 118 46 82 90 78 C84 46 104 14 150 14Z';
const tradet_blommar = grasplan(266) + sh('M126 278 C134 244 134 214 130 180 H170 C166 214 166 244 176 278Z', F.brun) + zoom(-12, -4, 1.08, sh(KRONA, F.blad)) + [[150, 42], [104, 64], [198, 66], [150, 92], [64, 108], [236, 108], [106, 122], [196, 124], [56, 164], [150, 146], [244, 164], [102, 176], [200, 176]].map(([x, y], i) => liten(x, y, 13, i % 3 === 1 ? VIT : F.rosa, F.sol)).join('') + [[84, 232, 20], [226, 226, -30], [52, 254, 60], [250, 256, 10]].map(([x, y, r]) => el(x, y, 9, 6, F.rosa, 5, r)).join('');
const krontrad = (x, y, s) => at(x, y, 1, zoom(-150 * s, -280 * s, s, sh('M126 280 C134 244 134 214 130 180 H170 C166 214 166 244 176 280Z', F.brun) + sh(KRONA, F.tall)));
const tradet_vaxer = grasplan(262) + ror('M34 268 V226', F.brun, 6) + blad(34, 230, .58, -20) + blad(34, 230, .58, 76) + pil(42, 176, 62, 154) + krontrad(94, 270, .38) + pil(96, 130, 116, 108) + sh('M194 274 C200 240 200 210 198 170 H224 C222 210 222 240 230 274Z', F.brun) + at(210, 122, 1, zoom(-150 * .7, -110 * .7, .7, sh(KRONA, F.tall)));
// The forester of 78-yrken2 in the helmet with ear cups that goes with the saw.
const SKO = { skin: '#f8d3b0', hair: '#e5a93c', shirt: F.rod, pants: F.natt, har: 'lugg', skagg: true, vuxen: true };
const rutor = [112, 132, 152, 172, 192].map((x) => `M${x} ${x === 112 || x === 192 ? 160 : 132} V216`).join(' ') + ' M110 150 H190 M106 172 H194 M106 194 H194';
const hjalm = rr(-80, -16, 22, 44, 10, INK, 0) + rr(58, -16, 22, 44, 10, INK, 0) + rr(-76, -12, 14, 36, 7, F.sol, 0) + rr(62, -12, 14, 36, 7, F.sol, 0) + sh('M-68 -22 C-70 -72 -40 -92 0 -92 C40 -92 70 -72 68 -22Z', F.orange) + rr(-74, -32, 148, 18, 9, F.orange) + st('M-18 -88 Q-24 -60 -22 -36 M18 -88 Q24 -60 22 -36', INK, 6);
// The saw: the bar to the right with its teeth, the handle over the motor.
const sag = st('M-14 -18 V-40 H30 V-18', INK, 15) + st('M-14 -18 V-40 H30 V-18', F.natt, 4) + st('M44 -8 H104', INK, 24) + st('M44 -8 H104', F.stal, 11) + st('M50 -20 v-3 M64 -20 v-3 M78 -20 v-3 M92 -20 v-3 M50 4 v3 M64 4 v3 M78 4 v3 M92 4 v3', INK, 6) + rr(-26, -24, 72, 42, 10, F.orange) + ci(10, -3, 9, F.natt, 5);
const falla_ett_trad = (() => { const s = .92, h = [68, 142];
  return golvet + at(214, 226, 1, sh('M-22 6 L-18 -110 H18 L22 6Z', F.bark) + st('M-6 -20 V-60 M7 -50 V-88', INK, 5) + sh('M0 -208 C32 -210 48 -188 44 -170 C66 -156 60 -112 32 -110 H-32 C-60 -112 -66 -156 -44 -170 C-48 -188 -32 -210 0 -208Z', F.tall), 12)
    + sh('M178 284 C186 270 188 256 186 236 L232 244 C230 262 236 272 246 284Z', F.bark) + el(209, 240, 24, 7, F.ljus, 6, 9)
    + fg(SKO, { cx: 68, s, hals: h, huvud: [70, 90], hoft: [68, 210], blick: 8, sko: F.brun, pa: st(rutor, F.natt, 6) + st('M128 122 V216 M172 122 V216', INK, 13) + st('M128 124 V216 M172 124 V216', F.sol, 5) }) + at(70, 90, .773, hjalm)
    + at(118, 236, .86, linje(sag, .92)) + ar(SKO, s, h, -1, [44, 204], [98, 238]) + ar(SKO, s, h, 1, [122, 170], [124, 202]) + [[172, 262, 20], [156, 268, -30]].map(([x, y, r]) => at(x, y, 1, rr(-6, -4, 12, 8, 1, F.ljus, 4), r)).join('') + streck('M178 34 Q170 48 168 64 M154 50 Q148 60 146 72'); })();
const gren = ror('M18 34 C70 24 130 40 176 34 C220 28 256 36 282 24', F.brun, 15);
const applet_faller = sh('M10 270 Q80 258 150 264 T290 262 V272 Q290 288 274 288 H26 Q10 288 10 272Z', F.blad) + gren + ror('M52 34 V54 M258 32 V50', F.brun, 5) + [[96, 36, .8, 160], [214, 34, .8, 190], [24, 30, .6, 150], [150, 32, .8, 150]].map((b) => blad(...b)).join('') + zoom(52, 82, 1.05, apple(0, 0)) + zoom(256, 80, 1.05, apple(0, 0)) + st('M120 100 V134 M150 92 V122 M180 100 V134', INK, 9) + zoom(150, 192, 2, apple(0, 0));
const applen_i_tradet = golvet + sh('M116 284 C130 250 130 230 122 190 H178 C170 230 170 250 184 284Z', F.brun) + sh(ull(150, 114, 122, 88, 13, 36), F.tall) + [[108, 92, .7, 20], [196, 72, .7, -10], [30, 120, .7, 30], [262, 104, .7, -10], [190, 196, .7, 80], [116, 196, .7, -60]].map((b) => blad(...b)).join('')
  + [[76, 152], [232, 150], [150, 104], [90, 66], [206, 60]].map(([x, y]) => zoom(x, y, 1.15, apple(0, 0))).join('') + gras([[54, 280], [246, 280]]);

// ---- the forest floor, the bush, the bucket, the sand
const flug = fran(inre(D103.flugsvamp), '<path d="M124 146');
const brun = (x, y, s) => at(x, y, s, sh('M-20 -52 C-20 -34 -34 -20 -30 -6 Q-26 4 0 4 Q26 4 30 -6 C34 -20 20 -34 20 -52Z', F.gradde, 8 / s) + sh('M-54 -48 C-58 -96 -28 -112 0 -112 C28 -112 58 -96 54 -48 Q0 -34 -54 -48Z', F.bark, 8 / s) + st('M-32 -76 Q-26 -92 -8 -96', F.tra, 7 / s));
const svampar_i_skogen = tavla('sva34', himmel() + granar([[40, 184, 1], [104, 176, .92], [168, 178, .96], [226, 176, .92], [276, 186, 1]]) + mark(174, F.blad, 8) + zoom(84, 78, .7, flug) + brun(70, 274, 1.2) + brun(256, 262, .56) + gras([[136, 282], [222, 282]]));
const bar_pa_busken = golvet + ror('M126 282 V240 M174 282 V240 M150 282 V230', F.brun, 9) + sh(ull(150, 142, 122, 96, 13, 38), F.tall) + [[74, 82, 20], [128, 60, 0], [186, 62, 40], [240, 96, 60], [44, 156, -10], [264, 166, 50], [100, 148, 20], [204, 152, 30], [84, 218, 10], [156, 184, 10], [226, 222, 40]].map(([x, y, r]) => blad(x, y, .62, r)).join('')
  + [[94, 100], [160, 84], [216, 106], [62, 170], [126, 158], [182, 138], [242, 174], [112, 212], [178, 206]].map(([x, y]) => kula([[x - 12, y, 13], [x + 13, y + 2, 13], [x, y + 20, 13]], F.rod, 6)).join('');
const blabar = (x, y, r = 26, v = 0) => ci(x, y, r, F.natt) + st(`M${x - r * .6} ${y + r * .1} Q${x - r * .58} ${y - r * .46} ${x - r * .1} ${y - r * .62}`, F.sjo, 5) + at(x + r * .16, y + r * .05, r / 46, sh('M0 -20 L6 -8 L19 -8 L10 2 L14 15 L0 8 L-14 15 L-10 2 L-19 -8 L-6 -8Z', F.sjo, 9), v);
const blabar_i_hinken = golvet + ror('M44 134 C44 -22 256 -22 256 134', F.stal, 7) + [[100, 100], [150, 86], [200, 100], [72, 124], [122, 122], [178, 122], [228, 124]].map(([x, y], i) => blabar(x, y, 28, i * 20)).join('') + sh('M44 134 H256 L234 268 Q232 284 216 284 H84 Q68 284 66 268Z', F.rod) + rr(32, 124, 236, 28, 13, F.rod) + st('M76 172 L88 250', VIT, 9) + blabar(32, 262, 20, 20) + blabar(270, 262, 20, 60);
const snackhus = (c) => sh('M-112 -84 C-92 -92 -70 -86 -58 -74 C-34 -84 -8 -74 4 -56 C34 -64 66 -46 74 -22 C104 -10 118 20 108 48 C100 74 70 88 40 76 C10 78 -24 60 -34 32 C-58 24 -74 2 -72 -22 C-88 -30 -98 -44 -96 -58Z', c) + sh('M74 -22 C104 -10 118 20 108 48 C100 74 70 88 40 76 C20 68 20 44 40 32 C60 20 76 4 74 -22Z', F.gradde) + st('M-58 -74 C-54 -52 -62 -34 -72 -22 M4 -56 C8 -20 -8 16 -34 32', INK, 7) + st('M-20 -56 C-16 -30 -24 -4 -38 12 M26 -40 C32 -12 18 18 0 42 M48 -34 C50 -14 42 6 28 20', VIT, 8);   // the shell of 103-natur4
const hjartskal = (x, y, s, v, c = F.gradde, c2 = F.ros) => at(x, y, s, sh('M-14 48 L-20 34 C-56 26 -62 -12 -40 -34 C-22 -56 22 -56 40 -34 C62 -12 56 26 20 34 L14 48Z', c, 8 / s) + st('M0 34 V-44 M-10 32 C-18 8 -20 -16 -22 -38 M10 32 C18 8 20 -16 22 -38 M-18 30 C-34 14 -40 -2 -44 -18 M18 30 C34 14 40 -2 44 -18', c2, 6 / s), v);
const snackor_i_sanden = tavla('sna34', himmel(F.ljus) + fl('M0 0 H300 V52 Q262 74 224 56 T150 60 T76 58 T0 66Z', F.sjo) + st('M304 52 Q262 74 224 56 T150 60 T76 58 T-4 66', INK, 22) + st('M304 52 Q262 74 224 56 T150 60 T76 58 T-4 66', VIT, 11) + vag(40, 32) + vag(130, 34) + vag(220, 30) + prick([[30, 104], [158, 104], [276, 104], [156, 176], [34, 196], [136, 274], [272, 206], [160, 226], [272, 276]], F.bark, 5)
  + zoom(94, 146, .7, snackhus(F.ros)) + hjartskal(224, 142, 1.05, 14) + hjartskal(78, 236, .95, -20, F.rosa, F.rod) + zoom(212, 238, .56, K.spegla(snackhus(F.sol), 0)));

// ---- water and fire
const an_rinner = tavla('an34', himmel() + K.solen(50, 48, 15) + mark(98, F.blad, 14) + sh('M214 92 C196 118 106 116 104 146 C104 176 214 172 212 204 C210 236 92 236 62 304 H262 C268 262 292 244 290 202 C288 160 180 164 182 142 C184 124 246 122 258 92Z', F.sjo) + K.trad(52, 176, .62) + K.trad(262, 142, .46)
  + st('M224 108 Q206 122 172 126 M138 142 Q140 158 170 164 M200 162 Q240 170 250 190 M250 216 Q244 236 206 246 M176 236 Q136 248 112 280 M232 262 Q214 272 208 288 M166 266 Q152 276 148 288', VIT, 8) + gras([[36, 226], [30, 268], [276, 270], [118, 206]]));
const stenen = (x, y, s = 1, c = F.gra) => at(x, y, s, sh('M-24 14 C-28 -6 -14 -18 2 -16 C20 -16 28 0 24 14Z', c, 7 / s));
const skum = (l) => kula(l, VIT, 14) + kula(l.map(([x, y, r]) => [x, y, r - 1]), VIT, 0);
const vattenfallet_forsar = tavla('fal34', himmel() + granar([[36, 74, .5], [262, 72, .5]]) + fl('M-4 62 H92 L74 300 H-4Z M208 62 H304 V300 H226Z', F.gra) + st('M92 62 L74 300 M208 62 L226 300', INK, 8) + fl('M-4 58 H92 V74 Q48 90 -4 78Z M208 58 H304 V78 Q252 90 208 74Z', F.blad) + st('M-4 58 H92 M208 58 H304', INK, 7) + st('M36 118 L26 146 L40 168 M262 116 L274 144 L260 168', INK, 6)
  + fl('M96 58 H204 L222 300 H78Z', F.sjo) + st('M108 64 L100 126 M130 62 V116 M150 64 V126 M170 62 V116 M192 64 L200 126 M98 186 L92 234 M118 188 V226 M142 192 V240 M162 192 V234 M184 188 L186 226 M204 188 L210 232', VIT, 12) + stenen(112, 154, 1.25) + stenen(190, 158, 1.35) + skum([[88, 168, 10], [106, 176, 12], [130, 174, 12], [150, 162, 12], [172, 178, 12], [194, 182, 12], [214, 172, 10]])
  + skum([[20, 270, 26], [58, 254, 30], [102, 262, 30], [148, 250, 32], [196, 262, 30], [240, 252, 30], [282, 268, 28]]) + fl('M0 268 H300 V300 H0Z', VIT) + st('M30 278 Q42 268 54 278 M120 282 Q132 272 144 282 M216 278 Q228 268 240 278', F.sjo, 7)) + blott([[50, 206, 1.1], [252, 210, 1.1], [30, 186, .9], [272, 180, .9]]);
const vulkanen_far_utbrott = tavla('vul34', himmel(F.is) + sh('M150 96 C96 112 40 98 44 62 C16 40 44 4 80 14 C96 -14 146 -12 156 6 C180 -14 236 -10 240 20 C280 14 294 56 266 72 C262 104 200 112 150 96Z', F.gra) + fl('M-4 292 C70 262 102 214 116 160 H184 C198 214 230 262 304 292 V304 H-4Z', F.brun) + st('M-4 292 C70 262 102 214 116 160 H184 C198 214 230 262 304 292', INK, 8)
  + sh('M116 164 C88 130 62 126 50 144 C52 108 84 96 104 114 C96 84 112 58 134 60 C130 40 142 28 152 22 C160 34 172 44 166 62 C190 58 204 86 196 114 C216 96 248 108 250 144 C238 126 212 130 184 164Z', F.rod) + sh('M128 164 C116 132 118 104 134 92 C138 74 146 64 151 56 C156 66 164 76 168 92 C184 106 184 134 172 164Z', F.sol, 7)
  + sh('M114 160 H186 C190 178 196 192 204 206 C200 222 184 218 182 200 C176 194 170 202 172 220 L180 262 C178 284 156 282 154 260 L148 206 C142 198 136 204 134 216 L122 250 C112 264 96 254 100 238 C106 214 110 188 114 160Z', F.rav, 7) + kula([[34, 172, 10], [66, 196, 8], [264, 176, 10], [236, 200, 8], [28, 128, 7], [276, 128, 8]], F.rav, 6));

// ---- what stands where
const stugkropp = fran(inre(D33.stuga), '<rect x="186" y="30"').split('<path d="M124 242')[0];
const stugan_i_skogen = tavla('stu34', himmel() + granar([[26, 210, 1.2], [82, 188, 1.1], [150, 176, 1.06], [218, 188, 1.1], [274, 210, 1.2]]) + mark(206, F.blad, 8) + zoom(28, 62, .8, stugkropp) + sh('M130 254 H168 L184 310 H112Z', F.ljus, 7) + granar([[34, 284, 1], [266, 286, 1]]));
const taltkropp = fran(inre(D75.talt), '<path d="M34 266');
const taltet_i_skogen = tavla('tal34', himmel() + granar([[22, 204, 1.2], [80, 186, 1.1], [150, 176, 1.08], [220, 186, 1.1], [278, 204, 1.2]]) + mark(196, F.blad, 8) + zoom(36, 58, .76, taltkropp) + granar([[28, 286, .94], [272, 288, .94]]));
const hus_vid_sjon = tavla('sjo34', himmel() + K.moln(56, 50, .56) + granar([[210, 142, .8], [262, 148, .9]]) + mark(136, F.blad, 10) + rr(118, 40, 22, 40, 3, F.bark, 7) + zoom(98, 158, .92, K.hus(0, 0, 1, F.sol, F.rod) + rr(-16, -56, 32, 58, 3, F.brun, 7) + [-56, 28].map((x) => rr(x, -52, 26, 28, 2, F.is, 6)).join('')) + sh('M-4 186 Q60 168 150 176 T304 172 V304 H-4Z', F.sjo) + vag(20, 214) + vag(126, 206) + vag(40, 258) + vag(118, 280) + vag(110, 236)
  + ror('M206 220 V264 M262 230 V282', F.bark, 7) + sh('M182 176 H222 L280 262 H216Z', F.tra, 7) + st('M192 198 H236 M202 220 H252 M210 242 H266', INK, 5));
const palm = (x, y, s, d = 1) => at(x, y, 1, `<g transform="scale(${d * s} ${s})">` + sh('M-12 0 C-8 -50 -2 -90 14 -130 L28 -126 C16 -88 12 -46 14 0Z', F.bark, 7 / s) + st('M-6 -30 H11 M-2 -62 H16 M6 -94 H22', INK, 5 / s)
  + ['M22 -128 C50 -158 88 -146 96 -108 C74 -124 50 -124 22 -128Z', 'M22 -128 C-6 -160 -44 -150 -54 -112 C-32 -126 -8 -126 22 -128Z', 'M22 -128 C36 -176 76 -184 94 -164 C64 -162 46 -148 22 -128Z', 'M22 -128 C8 -176 -30 -186 -50 -166 C-20 -162 -2 -148 22 -128Z', 'M22 -128 C54 -128 68 -102 62 -76 C52 -98 40 -112 22 -128Z', 'M22 -128 C-8 -124 -22 -100 -16 -74 C-6 -98 6 -112 22 -128Z'].map((q) => sh(q, F.tall, 7 / s)).join('') + '</g>');   // the palm of 56-natur2
const vagrad = (y, n, h) => `M-4 ${y} ` + Array.from({ length: n }, () => `q${154 / n} ${h} ${308 / n} 0`).join(' ') + ' V304 H-4Z';
const o_i_havet = tavla('oo34', himmel() + K.moln(54, 48, .56) + K.solen(250, 50, 16) + sh(vagrad(112, 8, 11), F.sjo, 7) + vag(20, 142) + vag(236, 140) + el(150, 206, 116, 32, F.is, 0) + sh('M52 204 C60 176 98 164 150 164 C202 164 240 176 248 204 Q236 226 150 226 Q64 226 52 204Z', F.ljus) + sh('M84 186 C94 156 122 146 152 146 C184 146 208 156 216 186 Q150 200 84 186Z', F.blad, 7) + palm(178, 178, .74) + palm(122, 180, .82, -1) + stenen(202, 192, .6) + sh(vagrad(238, 5, 22), F.sjo) + vag(30, 272) + vag(130, 276) + vag(226, 272));
const stralar = [-62, -31, 0, 31, 62].map((v) => { const c = Math.sin(v * Math.PI / 180), s = Math.cos(v * Math.PI / 180); return `M${(130 + c * 74).toFixed(1)} ${(158 - s * 74).toFixed(1)} L${(130 + c * 90).toFixed(1)} ${(158 - s * 90).toFixed(1)}`; }).join(' ');
const solnedgang_vid_havet = tavla('ned34', himmel(F.orange) + fl('M0 0 H300 V48 Q150 28 0 48Z', F.lila) + st(stralar, INK, 7) + ci(130, 158, 58, F.sol) + fl('M0 156 H300 V300 H0Z', F.natt) + st('M0 156 H300', INK, 8) + st('M88 174 H172 M100 192 H160 M110 210 H150', F.sol, 9) + st('M26 184 H56 M200 182 H236 M40 210 H76 M182 212 H214', F.sjo, 7)
  + fl('M-4 246 Q60 222 120 238 T304 226 V304 H-4Z', F.ljus) + st('M-4 246 Q60 222 120 238 T304 226', INK, 22) + st('M-4 246 Q60 222 120 238 T304 226', VIT, 10) + hjartskal(82, 268, .42, -14) + prick([[40, 276], [140, 270], [190, 282], [120, 284]], F.bark, 4.5) + palm(262, 286, 1.02, -1));

// ---- out there with nose and hands
const kvist = (() => { const X = []; for (let i = 0; i < 9; i++) { const t = i / 8, x = 12 + t * 128, y = 84 + t * 92, l = 46 - t * 18; X.push(`M${x.toFixed(1)} ${y.toFixed(1)} l${(l * .98).toFixed(1)} ${(-l * .22).toFixed(1)}`, `M${x.toFixed(1)} ${y.toFixed(1)} l${(l * .12).toFixed(1)} ${l.toFixed(1)}`); } const d = X.join(' '); return st(d, INK, 20) + st('M4 78 L150 184', INK, 21) + st(d, F.tall, 9) + st('M4 78 L150 184', F.brun, 9); })();
const lukta_pa_gran = (p) => K.spegla(at(-2, 38, .84, profil(p))) + at(-40, 10, .86, kvist) + st('M92 88 q-9 -10 0 -20 q9 -10 0 -20 M120 96 q-9 -10 0 -20 q9 -10 0 -20', INK, 6);
const FINGRAR = 'M208 108 L150 132 M212 120 L142 146 M222 130 L152 158 M236 134 L184 162';
const kanna_pa_mossa = (p) => golvet + sh('M14 280 C10 240 28 206 62 200 H238 C272 206 292 240 286 280Z', F.gra) + st('M52 244 L68 258 M240 236 L228 254 M140 262 H158', INK, 6)
  + sh('M20 210 C8 192 18 170 34 168 C32 142 58 124 76 132 C84 106 118 100 132 118 C144 134 158 140 172 138 C196 136 206 142 214 146 C236 138 260 152 262 170 C284 176 288 200 274 210 C262 226 240 222 234 212 C224 230 198 228 190 214 C180 232 154 232 146 214 C134 232 110 230 102 214 C90 230 68 228 62 214 C50 226 30 224 20 210Z', F.blad)
  + st('M54 178 l5 -14 l5 14 M86 160 l5 -14 l5 14 M110 192 l5 -14 l5 14 M236 186 l5 -14 l5 14 M160 194 l5 -14 l5 14 M66 204 l4 -10 l4 10 M202 198 l5 -12 l5 12', F.tall, 6) + ror('M330 22 L270 70', p.shirt, 48)
  + st('M250 82 L212 112', INK, 48) + st(FINGRAR, INK, 27) + st('M250 82 L212 112', p.skin, 34) + st(FINGRAR, p.skin, 15);
const sang = (x, w) => sh(`M${x} 284 V260 Q${x} 246 ${x + 14} 246 H${x + w - 14} Q${x + w} 246 ${x + w} 260 V284Z`, F.brun);   // a bed of earth
const morot = (x, s = 1) => at(x, 246, s, [-26, 26, 0].map((r) => at(0, 0, 1, sh('M0 2 C-12 -14 -12 -36 0 -50 C12 -36 12 -14 0 2Z', F.tall, 6 / s), r)).join('') + sh('M-14 2 Q0 -8 14 2 L12 12 H-12Z', F.orange, 6 / s));
const planta = (x) => ror(`M${x} 248 V196`, F.tall, 5) + blad(x, 240, .5, -20) + blad(x, 240, .5, 76) + liten(x, 186, 11, F.rosa, F.sol);
const vattna_tradgarden = (p) => { const s = .84, x = p.har === 'tofsar' ? 80 : 68, h = [x, 272 - 104 * s];
  return golvet + ror(`M${x + 54} 176 C${x + 40} 214 ${x + 66} 262 ${x + 20} 276 H14`, F.blad, 9) + sang(152, 138) + morot(180) + planta(222) + morot(264) + fg(p, { cx: x, s, blick: 8, face: 'glad' })
    + at(x + 66, 152, 1, sh('M-24 12 L-14 -10 L24 -16 L26 12Z', F.sol, 7) + rr(24, -21, 14, 38, 5, F.rod, 7), -22) + ar(p, s, h, 1, [x + 34, 212], [x + 54, 164]) + ror('M176 128 Q216 74 272 134 M174 136 Q208 104 242 150 M170 144 Q190 138 206 164', F.sjo, 6) + blott([[274, 158, .9], [246, 172, .9], [184, 180, .8]]); };
const maskros = (x, y, k, r = 0) => stor(x, y, k, st('M0 0 V-62', INK, 17) + st('M0 0 V-62', F.blad, 7) + sh('M0 0 L-16 -6 L-22 -26 L-38 -22 L-44 -44 L-58 -44 L-46 -62 L-28 -56 L-20 -40 L-6 -34Z M0 0 L16 -6 L22 -26 L38 -22 L44 -44 L58 -44 L46 -62 L28 -56 L20 -40 L6 -34Z', F.tall, 6) + [0, 45, 90, 135].map((v) => at(0, -84, 1, el(0, 0, 25, 9, F.sol, 5), v)).join('') + ci(0, -84, 15, F.sol, 0) + ci(0, -84, 7, F.orange, 0), r);   // the dandelion of 97-rutiner2
const hink = (x, y, s, c) => stor(x, y, s, st('M-58 -56 C-60 -132 60 -132 58 -56', INK, 9) + sh('M-62 -56 H62 L48 62 Q46 72 36 72 H-36 Q-46 72 -48 62Z', c) + rr(-70, -66, 140, 24, 11, c));
const ogla = (x) => sh('M' + (x - 14) + ' 214 L' + (x - 17) + ' 186 Q' + x + ' 170 ' + (x + 17) + ' 186 L' + (x + 14) + ' 214Z', F.orange, 7), morotsblast = (x, y) => sh('M' + x + ' ' + y + ' C' + (x - 30) + ' ' + (y - 20) + ' ' + (x - 24) + ' ' + (y - 50) + ' ' + (x - 12) + ' ' + (y - 58) + ' Q' + (x - 6) + ' ' + (y - 72) + ' ' + x + ' ' + (y - 72) + ' Q' + (x + 6) + ' ' + (y - 72) + ' ' + (x + 12) + ' ' + (y - 58) + ' C' + (x + 24) + ' ' + (y - 50) + ' ' + (x + 30) + ' ' + (y - 20) + ' ' + x + ' ' + y + 'Z', F.tall, 7);
const plocka_ogras = (p) => { const m = (x, y, s, r = 0) => stor(x, y, s, st('M0 60 V-70 M0 30 L-40 0 M0 34 L42 6 M0 0 L-46 -40 M0 0 L44 -36 M0 -34 L-28 -76 M0 -34 L30 -74', INK, 19) + st('M0 60 V-70 M0 30 L-40 0 M0 34 L42 6 M0 0 L-46 -40 M0 0 L44 -36 M0 -34 L-28 -76 M0 -34 L30 -74', F.blad, 7), r), rotter = (x, y, r) => at(x, y, 1, st('M0 0 V-52 M0 -18 L-16 -42 M0 -18 L16 -42', INK, 15) + st('M0 0 V-52 M0 -18 L-16 -42 M0 -18 L16 -42', F.ljus, 5), r), rot = 'M118 146 Q112 176 122 210 M117 166 L92 188 M117 172 L144 196 M118 186 L102 208';
  return ogla(24) + ogla(62) + morotsblast(24, 180) + morotsblast(62, 180) + sh('M10 206 Q80 198 150 204 T290 204 V270 Q290 286 274 286 H26 Q10 286 10 270Z', F.brun) + el(118, 218, 30, 9, INK, 0) + st(rot, INK, 15) + st(rot, F.ljus, 5) + kula([[92, 206, 6], [146, 212, 6], [132, 180, 5], [104, 172, 5]], F.bark, 5) + m(118, 92, .8)
    + st('M196 208 C196 128 284 128 284 208', INK, 8) + [[212, -24], [240, 0], [266, 22]].map(([x, r]) => rotter(x, 204, r)).join('') + sh('M194 204 H286 L276 280 Q275 286 268 286 H212 Q205 286 204 280Z', F.sjo) + rr(188, 194, 104, 16, 7, F.sjo, 7) + m(212, 226, .46, 200) + m(262, 226, .46, 162) + arma(p, 'M-30 60 L70 112') + tag(p, 116, 134); };
const agurka = (x, y, l = 78, r = 0) => at(x, y, 1, ror('M0 -8 V-20', F.blad, 5) + sh(`M-15 4 C-14 -12 14 -12 15 4 C18 ${l * .4} 18 ${l * .7} 14 ${l - 8} C10 ${l + 6} -10 ${l + 6} -14 ${l - 8} C-18 ${l * .7} -18 ${l * .4} -15 4Z`, F.tall, 7) + st(`M-5 10 V${l * .34} M5 ${l * .46} V${l * .74}`, F.blad, 5), r);
const gurkblad = (x, y, s, r = 0) => at(x, y, s, sh('M0 0 C-14 6 -26 0 -26 -10 C-42 -12 -42 -32 -30 -36 C-32 -52 -14 -58 0 -50 C14 -58 32 -52 30 -36 C42 -32 42 -12 26 -10 C26 0 14 6 0 0Z', F.blad, 7 / s) + st('M0 -4 V-34 M0 -18 L-16 -28 M0 -18 L16 -28', F.tall, 5 / s), r);
const korgen = (x, y) => stor(x, y, .8, st('M-34 -28 C-30 -84 30 -84 34 -28', INK, 17) + st('M-34 -28 C-30 -84 30 -84 34 -28', F.tra, 5) + at(-14, -52, .8, agurka(0, 0, 60), -24) + at(14, -54, .8, agurka(0, 0, 60), 20) + sh('M-44 -28 H44 L36 40 H-36Z', F.tra) + st('M-38 -8 H38 M-36 14 H36 M-20 -24 L-17 36 M0 -24 V36 M20 -24 L17 36', INK, 4.5));
const plocka_gurka = (p) => { const s = .86, x = p.har === 'tofsar' ? 80 : 68, h = [x, 272 - 104 * s];
  return golvet + st('M232 284 C214 240 250 214 230 170 C212 128 250 96 228 26', INK, 19) + st('M232 284 C214 240 250 214 230 170 C212 128 250 96 228 26', F.blad, 8) + gurkblad(248, 66, .9, 20) + gurkblad(204, 80, .9, -30) + gurkblad(248, 152, .9, 24) + gurkblad(252, 270, .85, 20) + gurkblad(206, 278, .74, -30) + gurkblad(232, 48, .7, -10) + agurka(266, 166, 76) + agurka(192, 104, 92) + liten(266, 100, 9, F.sol, F.orange)
    + fg(p, { cx: x, s, blick: 8, face: 'glad' }) + ar(p, s, h, 1, [x + 62, 206], [186, 160]) + korgen(134, 252); };

const plats = { falla_ett_trad: [-3, 4, .97], vattna_tradgarden: [3, 0, .98], plocka_ogras: [1, 0, .97], plocka_gurka: [6, 3, .97] };
const alla = { plantera_ett_fro, blomman_vaxer, blomman_vissnar, tradet_blommar, tradet_vaxer, falla_ett_trad, applet_faller, applen_i_tradet, svampar_i_skogen, bar_pa_busken, blabar_i_hinken, snackor_i_sanden, an_rinner, vattenfallet_forsar, vulkanen_far_utbrott, stugan_i_skogen, taltet_i_skogen, hus_vid_sjon, o_i_havet, solnedgang_vid_havet, lukta_pa_gran, kanna_pa_mossa, vattna_tradgarden, plocka_ogras, plocka_gurka };
export const B = lagg(alla, plats);
