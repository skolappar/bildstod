// Wild flowers, bulbs and pot plants, fruit trees and what grows in the forest: the seventh file of nature. Each is drawn as
// a flora shows it, with the one thing that parts it from its nearest relative (the nodding bell, the green collar, the sac) too large.
import * as K from './kit.mjs';
import { barn, blek } from './delar.mjs';
import { ull } from './54-djur3.mjs';
import { B as SAKER } from './8-saker.mjs';
import { B as RAVAROR } from './28-ravaror.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff';

// ---- parts, as in 141-vaxter3 and 168-natur5
const stor = (d, s, x = 0, y = 0) => { let i = 0, c = ''; return d.replace(/[A-Z]|-?[\d.]+/g, (t) => { if (/[A-Z]/.test(t)) { c = t; i = 0; return t; } const v = t * s + (c === 'V' ? y : c === 'H' ? x : i % 2 ? y : x); i++; return +v.toFixed(1); }); }; // larger with the line kept
const linje = (i, k) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`);
const lit = (i, s, x, y, { ax = 150, ay = 280, w = .8, d = 1, r = 0 } = {}) => at(x, y, 1, `<g transform="scale(${d * s} ${s}) translate(${-ax} ${-ay})">${linje(i, w / s)}</g>`, r); // a finished drawing made smaller, its line kept
const runt = (n, f, v0 = 0) => Array.from({ length: n }, (_, i) => at(0, 0, 1, f(i), v0 + i * 360 / n)).join('');
const prick = (l, c, r = 5) => l.map(([x, y, q]) => ci(x, y, q || r, c, 0)).join('');
const golv = (y = 282) => K.golv(y, 12, 288);
const gras = (l, c = F.tall) => st(l.map(([x, y]) => `M${x - 9} ${y - 15} L${x} ${y} L${x + 1} ${y - 20} M${x} ${y} L${x + 11} ${y - 14}`).join(' '), c, 6);
const kronblad = (l, b, t = .75) => `M0 0 C${-b * .5} ${-l * .15} ${-b} ${-l * .4} ${-b} ${-l * t} C${-b} ${-l * 1.08} ${b} ${-l * 1.08} ${b} ${-l * t} C${b} ${-l * .4} ${b * .5} ${-l * .15} 0 0Z`; // round at the end
const spetsblad = (l, b) => `M0 0 C${-b} ${-l * .2} ${-b} ${-l * .65} 0 ${-l} C${b} ${-l * .65} ${b} ${-l * .2} 0 0Z`;
const blad = (x, y, v, l, b, c = F.tall) => at(x, y, 1, sh(spetsblad(l, b), c, 7) + st(`M0 ${-l * .15} V${-l * .7}`, INK, 5), v);
const kruka = (x, y, s = 1, c = F.rav) => sh(stor('M-54 -66 H54 L42 0 H-42Z', s, x, y), c) + sh(stor('M-64 -86 H64 V-62 H-64Z', s, x, y), c);
const sno = sh('M12 284 C10 262 30 250 58 252 C84 236 116 246 150 240 C190 236 222 246 246 252 C274 250 292 264 288 284Z', VIT) + st('M52 270 H88 M196 272 H240', F.is, 7);
const tandad = (l, b, n = 7) => { const h = []; for (let i = 0; i < n; i++) { const t = (i + .5) / n, q = b * Math.sin(Math.PI * Math.pow(t * .94 + .04, .62)); h.push([q * .94, -t * l * .9 + 5], [q + 4, -t * l * .9 - 5]); } return [[0, 0], ...h, [0, -l], ...h.reverse().map(([x, y]) => [-x, y])].map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ') + 'Z'; }; // toothed all round
const sagblad = (x, y, v, l, b, c = F.tall, n = 7) => at(x, y, 1, sh(tandad(l, b, n), c, 7) + st(`M0 ${-l * .1} V${-l * .74}` + (b > 24 ? [.28, .5].map((t) => `M0 ${-l * t} l${b * .42} ${-l * .13} M0 ${-l * t} l${-b * .42} ${-l * .13}`).join(' ') : ''), INK, 5), v);

// ---- the meadow
const klocka = (x, y, s, r = 0) => at(x, y, 1, st(stor('M0 80 V100', s), INK, 11) + st(stor('M0 80 V100', s), F.gradde, 4) + sh(stor('M-10 0 C-36 8 -40 36 -43 58 C-45 70 -52 78 -60 84 C-46 94 -34 92 -26 82 C-20 94 -10 100 0 102 C10 100 20 94 26 82 C34 92 46 94 60 84 C52 78 45 70 43 58 C40 36 36 8 10 0Z', s), F.sjo) + st(stor('M0 30 V72 M-22 34 Q-26 54 -27 66 M22 34 Q26 54 27 66', s), F.natt, 5)
  + sh(stor('M-9 -4 L-30 18 L-12 12 L0 26 L12 12 L30 18 L9 -4Z', s), F.blad, 6), r);
const blaklocka = [[-52, 74], [48, 84], [-22, 60]].map(([v, l]) => at(166, 284, 1, sh(spetsblad(l, 8), F.blad, 6), v)).join('') + ror('M166 288 C176 210 172 130 152 74 C138 34 92 18 86 62 M172 168 C178 124 224 90 236 124 M160 98 C164 52 196 22 214 44', F.blad, 6)
  + klocka(86, 66, 1.16, 3) + klocka(238, 128, .82, -4) + at(216, 48, 1, sh('M-9 0 C-16 14 -10 34 0 42 C10 34 16 14 9 0Z', F.sjo, 7) + sh('M-8 -4 L-14 14 L0 6 L14 14 L8 -4Z', F.blad, 5), -14);

const viva = (x, y, v, s = 1) => st(`M150 52 Q${(150 + x) / 2} ${Math.min(y, 52) - 14} ${x} ${y}`, INK, 14) + st(`M150 52 Q${(150 + x) / 2} ${Math.min(y, 52) - 14} ${x} ${y}`, F.blad, 4) + at(x, y, 1, sh(stor('M-10 38 C-34 40 -36 60 -22 64 C-22 80 -6 82 0 74 C6 82 22 80 22 64 C36 60 34 40 10 38Z', s), F.sol, 7) + sh(stor('M-7 -4 C-16 6 -17 26 -15 46 L-7 38 L0 48 L7 38 L15 46 C17 26 16 6 7 -4Z', s), F.blad, 6) + prick([[-18, 54], [18, 54], [0, 64]].map(([a, b]) => [a * s, b * s]), F.orange, 4.5), v); // a long pale bell with the yellow flower at its end
const skrynk = (x, y, v, l, b) => at(x, y, 1, sh(`M0 0 C${-b * .4} ${-l * .12} ${-b * .5} ${-l * .2} ${-b * .8} ${-l * .3} q-8 -10 0 -16 q-10 -10 0 -18 q-6 -12 6 -18 Q${-b * .5} ${-l} 0 ${-l} Q${b * .5} ${-l} ${b * .8 - 6} ${-l * .3 - 52} q12 6 6 18 q10 8 0 18 q8 6 0 16 C${b * .5} ${-l * .2} ${b * .4} ${-l * .12} 0 0Z`, F.tall, 7) + st(`M0 -10 V${-l * .8} M0 ${-l * .28} l-13 -10 M0 ${-l * .28} l13 -10 M0 ${-l * .52} l-13 -10 M0 ${-l * .52} l13 -10`, F.blad, 5), v);
const gullviva = [[-82, 118, 25], [82, 118, 25], [-46, 106, 26], [46, 106, 26]].map(([v, l, b]) => skrynk(150, 278, v, l, b)).join('') + ror('M150 284 V56', F.blad, 11) + skrynk(150, 286, -8, 74, 22) + [[108, 46, 98], [192, 46, -98], [90, 80, 58], [210, 80, -58], [116, 98, 28], [184, 98, -28], [150, 100, 0]].map((a) => viva(...a, 1.02)).join('') + ci(150, 50, 11, F.blad, 7);

const jarnblad = (x, y, v, s = 1) => at(x, y, 1, sh(stor('M0 0 Q-12 -14 -34 -10 Q-26 -28 -44 -42 Q-28 -52 -44 -76 Q-24 -78 -30 -104 Q-10 -104 0 -134 Q10 -104 30 -104 Q24 -78 44 -76 Q28 -52 44 -42 Q26 -28 34 -10 Q12 -14 0 0Z', s), F.tall) + st(stor('M0 -8 V-108', s), F.blad, 6) + st(stor('M-22 -66 Q-18 -80 -12 -86', s), VIT, 7), v);
const jarnek = ror('M150 16 C146 60 152 100 150 164', F.brun, 9) + jarnblad(148, 66, -66, .82) + jarnblad(152, 66, 66, .82) + jarnblad(142, 158, -112, 1.02) + jarnblad(158, 158, 112, 1.02) + jarnblad(150, 172, 180, .9)
  + [[150, 116], [118, 146], [182, 146], [150, 170]].map(([x, y]) => ci(x, y, 25, F.rod) + ci(x + 5, y + 8, 4, INK, 0) + st(`M${x - 13} ${y - 2} Q${x - 12} ${y - 11} ${x - 4} ${y - 13}`, VIT, 6)).join(''); // spiny shiny leaves and a cluster of berries

const skarm = (x, y, s, r) => at(x, y, 1, [-74, -44, -15, 15, 44, 74].map((v) => { const a = v * Math.PI / 180; return st(`M0 0 L${(Math.sin(a) * 70 * s).toFixed(1)} ${(-Math.cos(a) * 34 * s - 16 * s).toFixed(1)}`, F.tall, 5); }).join('')
  + [[-70, -26], [70, -26], [-46, -44], [46, -44], [-16, -54], [16, -54], [-32, -24], [32, -24], [0, -32]].map(([a, b]) => sh(ull(a * s, b * s, 14 * s, 11 * s, 6, 8.6 * s), VIT, 5) + st(`M${a * s - 4} ${b * s} h8 M${a * s} ${b * s - 4} v8`, F.blad, 3)).join(''), r);
const flik = (x, y, v, l) => at(x, y, 1, st(`M0 0 V${-l}`, F.tall, 7) + [.22, .42, .62, .8].map((t, i) => [-1, 1].map((d) => { const b = (i === 0 ? 30 : 34 - i * 7); return st(`M0 ${-l * t} L${d * b} ${-l * t - b * .62} M${d * b * .55} ${-l * t - b * .34} l${d * 2} -12 M${d * b * .55} ${-l * t - b * .34} l${d * 13} 1`, F.tall, 6); }).join('')).join(''), v);
const hundkex = flik(148, 262, -64, 112) + flik(152, 250, 62, 116) + ror('M150 290 V96 M150 210 C130 180 88 170 72 132 M150 186 C176 164 220 160 232 122', F.blad, 7) + skarm(72, 134, .82, -8) + skarm(232, 124, .82, 8) + skarm(150, 96, 1.16, 0);

const stra = (l) => l.map(([x, v, h, b, c]) => at(x, 290, 1, sh(spetsblad(h, b || 13), c ? F.tall : F.blad, 7), v)).join('');
const hogt_gras = (p) => stra([[28, -2, 250, 13, 1], [66, -4, 276, 13], [100, -5, 262, 13, 1], [134, -1, 252], [168, 2, 272, 13, 1], [204, 4, 262], [240, 5, 278, 13, 1], [272, 2, 250]])
  + barn(p, 150, .8, (q) => ({ face: 'glad', v: [q(98, 212), q(74, 178)], h: [q(202, 212), q(226, 178)] }))
  + stra([[88, -12, 250, 13], [212, 12, 250, 13], [58, -5, 226, 14, 1], [242, 5, 226, 14, 1], [30, -4, 176, 14], [270, 4, 176, 14], [110, -4, 104, 14, 1], [190, 4, 104, 14, 1], [150, 0, 100, 14], [130, 2, 88, 13], [172, -2, 90, 13, 1], [84, 2, 118, 14], [216, -2, 118, 14]]) + golv(288);

// ---- trees with their fruit: the tree to the left, one fruit large in front
const KRONA = 'M150 14 C196 14 216 46 210 78 C254 82 276 118 262 152 C258 184 226 198 198 188 H102 C74 198 42 184 38 152 C24 118 46 82 90 78 C84 46 104 14 150 14Z';
const fruktrad = (frukt, stort, krona = F.tall) => golv(282) + sh('M104 280 C112 246 112 216 108 182 H148 C144 216 144 246 154 280Z', F.brun) + sh(stor(KRONA, 1.02, -22, -4), krona) + frukt + stort;
const kba = (x, y) => at(x, y, 1, st('M0 -14 L-11 8 M0 -14 L11 8', F.blad, 5) + ci(-12, 14, 11, F.rod, 6) + ci(12, 14, 11, F.rod, 6) + prick([[-15, 11, 3], [9, 11, 3]], VIT));
const parn = (x, y) => at(x, y, 1, st('M0 -20 V-28', INK, 6) + sh('M0 -21 C9 -21 10 -10 12 -4 C20 4 19 20 0 20 C-19 20 -20 4 -12 -4 C-10 -10 -9 -21 0 -21Z', F.sol, 6));
const plomn = (x, y) => at(x, y, 1, st('M0 -14 V-24', INK, 6) + el(0, 0, 12.5, 16, F.lila, 6) + st('M-5 -5 V-1', VIT, 4));
const PL = [[84, 56], [142, 38], [186, 92], [120, 92], [64, 110], [40, 146], [96, 150], [148, 140], [210, 136]];
const korsbarstrad = fruktrad(PL.map(([x, y]) => kba(x, y)).join(''), lit(RAVAROR.korsbar, .44, 226, 284, { ay: 278, w: .9 }));
const parontrad = fruktrad(PL.map(([x, y]) => parn(x, y)).join(''), at(230, 226, 1, ror('M0 -52 Q-2 -64 6 -74', F.brun, 5) + sh('M0 -56 C22 -56 22 -34 27 -18 C52 4 52 56 0 56 C-52 56 -52 4 -27 -18 C-22 -34 -22 -56 0 -56Z', F.sol) + st('M-28 26 Q-30 10 -20 0', VIT, 8) + sh('M4 -66 C12 -86 36 -88 46 -78 C38 -62 18 -56 4 -66Z', F.blad, 6)));
const plommontrad = fruktrad(PL.map(([x, y]) => plomn(x, y)).join(''), at(228, 234, 1, el(0, 0, 44, 50, F.lila) + st('M4 -49 C24 -26 24 20 6 48', INK, 6) + ror('M2 -50 Q2 -62 10 -70', F.brun, 5) + st('M-26 -4 Q-24 -24 -12 -30', VIT, 8) + sh('M8 -60 C16 -80 40 -82 50 -72 C42 -56 22 -50 8 -60Z', F.blad, 6)));

const silverblad = (x, y, v, l = 40, b = 9, c = F.stal) => at(x, y, 1, sh(spetsblad(l, b), c, 5), v);
const olivtrad = golv(284) + sh('M56 284 C84 262 74 236 84 214 C62 196 54 172 50 150 L74 146 C82 164 92 176 106 178 C108 160 106 146 100 130 H128 C126 152 130 166 142 172 C152 162 158 152 162 138 L186 146 C178 178 164 190 156 208 C152 234 172 262 196 284 H152 Q142 268 128 272 Q112 270 102 284Z', F.bark) + el(116, 226, 9, 15, F.brun, 6, 14) + st('M92 252 C100 236 94 216 100 200 M140 250 C132 232 136 210 142 196 M124 194 C120 184 120 176 118 164', INK, 6)
  + sh('M66 48 C78 18 116 12 134 30 C160 10 198 22 204 50 C236 56 244 94 222 112 C220 142 188 152 168 142 C150 158 120 158 106 144 C82 158 48 148 44 120 C16 106 24 62 66 48Z', F.blad)
  + [[62, 78, -40], [92, 60, 20], [122, 72, -20], [150, 58, 40], [186, 78, 10], [212, 102, 50], [52, 116, -70], [82, 126, 30], [116, 116, -50], [146, 132, 20], [176, 122, -30], [196, 58, -10], [104, 40, 70], [152, 98, 70]].map(([x, y, v]) => silverblad(x, y, v, 34, 8)).join('')
  + [[78, 92], [134, 92], [168, 100], [100, 98], [120, 48], [172, 44], [204, 122], [62, 134], [130, 142]].map(([x, y]) => el(x, y, 6.5, 8.5, INK, 0)).join('')
  + ror('M292 160 C268 178 246 206 232 246', F.bark, 6) + [[280, 170, -80], [262, 188, 116], [262, 188, -70], [246, 214, 124], [234, 242, 176]].map(([x, y, v]) => silverblad(x, y, v, 48, 11)).join('') + st('M250 208 Q234 200 222 206 M262 190 Q274 206 268 222', INK, 6) + el(208, 216, 17, 22, INK, 0, 14) + st('M202 208 Q198 216 200 222', VIT, 5) + el(270, 240, 16, 21, F.blad, 7, -8) + st('M263 236 Q262 242 264 248', VIT, 5);

const dyna = (x, y, s) => sh(stor('M-46 14 C-62 6 -56 -14 -40 -12 C-38 -30 -14 -32 -6 -22 C4 -34 30 -30 32 -14 C52 -18 60 4 46 14 Q0 22 -46 14Z', s, x, y), F.tall) + st(stor('M-28 -2 Q-20 6 -12 -2 M8 -6 Q16 2 24 -6', s, x, y), INK, 5);
const bonsai = sh('M112 228 C116 204 138 194 134 172 C130 152 104 146 96 122 L112 114 C122 132 142 132 150 146 C160 136 176 124 178 98 L194 100 C196 130 178 150 164 164 C168 192 176 210 190 228Z', F.brun) + st('M138 216 C152 200 152 184 148 166', INK, 5) + dyna(92, 112, 1.08) + dyna(196, 92, 1.04) + dyna(138, 52, 1.2)
  + sh('M66 232 C72 214 104 218 118 214 C150 206 188 214 204 216 C222 214 232 222 234 232Z', F.blad, 7) + sh('M42 230 H258 L242 272 H58Z', F.sjo) + rr(34, 222, 232, 18, 8, F.sjo) + rr(66, 272, 32, 12, 4, F.sjo, 7) + rr(202, 272, 32, 12, 4, F.sjo, 7) + lit(SAKER.sax, .42, 250, 146, { ay: 150, w: .72, r: -56 });

// ---- roses and the garden
const rosblad = (x, y, v, l = 74, b = 26) => sagblad(x, y, v, l, b, F.tall, 8);
const rosknopp = rosblad(150, 270, -70, 112, 32) + rosblad(150, 264, 68, 112, 32) + ror('M150 290 V160', F.blad, 14) + [[-1, 212], [1, 200]].map(([d, y]) => sh(`M${150 + d * 10} ${y - 8} L${150 + d * 32} ${y - 9} L${150 + d * 10} ${y + 10}Z`, F.rod, 6)).join('')
  + sh('M150 14 C176 36 206 74 204 114 C202 150 178 170 150 170 C122 170 98 150 96 114 C94 74 124 36 150 14Z', F.rod) + st('M150 14 C128 60 138 116 190 146 M160 26 C178 52 180 86 166 112 M108 84 C106 110 118 134 138 148', INK, 6) + st('M116 78 Q120 60 130 48', VIT, 7)
  + sh('M150 184 C120 182 90 164 88 122 C104 128 112 138 118 148 C122 134 132 118 150 100 C168 118 178 134 182 148 C188 138 196 128 212 122 C210 164 180 182 150 184Z', F.blad) + st('M150 120 V160', INK, 5) + rr(134, 176, 32, 18, 8, F.blad, 7);

const fyrblad = (x, y, s, c, v) => at(x, y, 1, [45, 135, 225, 315].map((a) => at(0, 0, 1, sh(stor('M0 0 C-13 -5 -14 -20 0 -22 C14 -20 13 -5 0 0Z', s), c, 5), a)).join('') + ci(0, 0, 4.4 * s, F.gradde, 0), v);
const hboll = (x, y, r, c, d) => sh(ull(x, y, r * .9, r * .9, 12, r * .29), d) + [[0, 1, 0], [6, .47, 0], [12, .87, 10]].map(([n, q, v0]) => (n ? Array.from({ length: n }, (_, i) => { const a = (v0 + i * 360 / n) * Math.PI / 180; return fyrblad(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q, r / 76, i % 3 ? c : d, i * 31); }).reverse().join('') : '')).reverse().join('') + fyrblad(x, y, r / 72, c, 8);
const hortensia = ror('M112 288 V170 M206 288 V200', F.tall, 9) + sagblad(204, 262, 72, 82, 28, F.tall, 8) + sagblad(112, 262, -72, 94, 32, F.tall, 8) + sagblad(158, 284, -2, 92, 32, F.blad, 8) + sagblad(108, 262, 34, 70, 26, F.blad, 7) + hboll(104, 98, 82, F.sjo, F.is) + hboll(214, 172, 64, F.ros, F.rosa);

const TULP = 'M150 114 C112 114 100 84 104 44 L128 62 L150 26 L172 62 L196 44 C200 84 188 114 150 114Z';
const tulpanlok = blek(ror('M150 176 V104', F.blad, 9) + sh(stor(TULP, 1.04, -6, -14), F.rod) + at(150, 160, 1, sh(spetsblad(96, 18), F.tall, 7), -42) + at(150, 160, 1, sh(spetsblad(96, 18), F.tall, 7), 42)) + sh('M14 152 Q80 138 150 148 T286 148 V262 Q286 284 264 284 H36 Q14 284 14 262Z', F.brun) + prick([[40, 180], [60, 262], [256, 176], [244, 262], [44, 226], [262, 220], [212, 168], [86, 170]], F.bark, 5)
  + ['M124 238 Q116 256 98 262', 'M140 244 Q138 262 126 274', 'M160 244 Q162 262 174 274', 'M176 238 Q184 256 202 262', 'M150 246 V276'].map((d) => ror(d, F.gradde, 4)).join('') + sh('M150 112 C132 134 130 160 136 184 H164 C170 160 168 134 150 112Z', F.blad) + st('M150 136 V170', INK, 5) + sh('M150 154 C162 178 208 184 208 216 C208 242 180 250 150 250 C120 250 92 242 92 216 C92 184 138 178 150 154Z', F.tra) + st('M150 160 C124 190 118 222 130 244 M150 160 C176 190 182 222 170 244', F.brun, 5) + st('M106 216 Q108 200 120 194', F.gradde, 7);

const druva = (x, y, r, c, v = 0) => at(x, y, 1, sh(stor('M-7 13 C-17 6 -17 -13 0 -13 C17 -13 17 6 7 13Z', r / 13), c, 5.5) + st(stor('M-5 13 H5', r / 13), VIT, 5.5), v);
const parla = (x, y, s, l, r) => at(x, y, 1, ror(`M0 0 V${-l}`, F.blad, 8 * s) + [3, 4, 3, 4, 3, 2, 1].map((n, i) => Array.from({ length: n }, (_, j) => { const k = j - (n - 1) / 2; return druva(k * 21 * s, -l + 6 - i * 21 * s - Math.abs(k) * 3, 13.5 * s, i > 4 ? F.is : F.sjo, -k * 14); }).join('')).join(''), r);
const parlhyacint = [[-46, 170, 11], [44, 176, 11], [-68, 120, 10], [66, 124, 10], [-14, 120, 10], [14, 128, 10]].map(([v, l, b]) => at(150, 286, 1, sh(spetsblad(l, b), F.tall, 7), v)).join('') + parla(130, 284, .84, 84, -24) + parla(170, 284, .84, 90, 24) + parla(150, 286, 1.26, 112, 0) + golv(286);

// ---- winter and spring in the snow
const krage = (l, b) => `M-5 0 L${-b} ${-l * .62} L${-b * .5} ${-l * .6} L${-b * .62} ${-l * .92} L0 ${-l * .74} L${b * .62} ${-l * .92} L${b * .5} ${-l * .6} L${b} ${-l * .62} L5 0Z`;
const gack = (x, y, s, v = 0) => at(x, y, 1, runt(9, () => sh(stor(krage(104, 28), s), F.tall, 6)) + runt(6, () => sh(stor(kronblad(72, 27, .66), s), F.sol), 10) + runt(10, () => st(stor('M0 0 V-24', s), F.orange, 5) + ci(0, -26 * s, 4.6 * s, F.orange, 0)) + ci(0, 0, 10 * s, F.blad, 5), v);
const vintergack = ror('M112 262 V150 M228 262 V200', F.blad, 10) + gack(112, 108, .98, 4)
  + at(228, 204, 1, [-100, 100, -70, 70, -36, 36].map((v) => at(0, 0, 1, sh(krage(58, 17), F.tall, 6), v)).join('') + [-34, 34, 0].map((v) => at(0, 0, 1, sh(kronblad(70, 22, .6), F.sol, 7), v)).join('') + sh('M-26 -6 Q0 14 26 -6 Q18 14 0 14 Q-18 14 -26 -6Z', F.tall, 6)) + sno;

const julblomma = (x, y, s, v = 0) => at(x, y, 1, runt(5, () => sh(stor(kronblad(92, 45, .62), s), VIT) + st(stor('M0 -52 V-76 M-14 -54 L-19 -70 M14 -54 L19 -70', s), F.rosa, 5)) + runt(14, (i) => st(stor(`M0 0 V${i % 2 ? -32 : -24}`, s), F.sol, 4) + ci(0, (i % 2 ? -34 : -25) * s, 5 * s, F.orange, 0)) + ci(0, 0, 10 * s, F.blad, 5), v);
const hand5 = (x, y, v, s = 1) => at(x, y, 1, [-84, 84, -44, 44, 0].map((a) => at(0, 0, 1, sh(stor(spetsblad(92 - Math.abs(a) * .24, 17), s), F.tall, 7) + st(stor('M0 -14 V-56', s), F.blad, 4.5), a)).join(''), v);
const julros = hand5(66, 240, -34, .96) + hand5(234, 246, 30, .96) + ror('M140 262 V150 M206 264 C210 240 214 222 216 206', F.blad, 10) + hand5(150, 262, 0, .8) + julblomma(130, 104, 1, 0) + julblomma(228, 178, .62, 20) + sno;

// ---- in pots, and cut flowers
const amblad = (l, b) => `M0 0 C${-b * .7} ${-l * .2} ${-b * 1.3} ${-l * .6} ${-b * .7} ${-l * .82} Q${-b * .3} ${-l * .96} 0 ${-l} Q${b * .3} ${-l * .96} ${b * .7} ${-l * .82} C${b * 1.3} ${-l * .6} ${b * .7} ${-l * .2} 0 0Z`;
const amsida = (d) => `<g transform="translate(150 104) scale(${d} 1)">` + at(0, 0, 1, sh('M0 -10 C30 -16 52 -34 74 -66 C88 -60 96 -48 98 -36 C112 -34 122 -22 124 -8 C130 6 126 22 116 34 C100 38 84 34 74 26 C50 14 26 12 0 10Z', F.rod) + st('M98 -36 C82 -24 62 -8 40 -2 M124 -8 C104 2 80 6 58 4', INK, 5) + sh('M0 -12 L22 -13 L22 11 L0 12Z', F.blad, 6)) + '</g>';
const amaryllis = [[-58, 136], [58, 136]].map(([v, l]) => at(150, 226, 1, sh(spetsblad(l, 15), F.tall, 7), v)).join('') + ror('M150 232 V120', F.blad, 20) + amsida(-1) + amsida(1) + at(150, 86, .92, runt(6, (i) => sh(amblad(i % 2 ? 80 : 84, 24), F.rod) + st('M0 -24 V-58', F.rosa, 6)) + ci(0, 0, 11, F.blad, 0) + st('M0 0 L-16 26 M0 0 L-5 32 M0 0 L7 32 M0 0 L18 26 M0 0 L26 16', F.gradde, 4) + prick([[-17, 28], [-5, 35], [8, 35], [20, 28], [29, 17]], F.sol, 5.5))
  + sh('M116 232 C116 206 134 204 142 194 H158 C166 204 184 206 184 232Z', F.tra, 7) + kruka(150, 288, .74, F.sjo);

const ringblomma = ror('M150 290 C152 250 148 220 150 180', F.blad, 11) + [[-62, 104, 272], [60, 104, 258], [-40, 74, 246]].map(([v, l, y]) => at(150, y, 1, sh(kronblad(l, 19, .7), F.blad, 7) + st(`M0 -14 V${-l * .7}`, INK, 5), v)).join('')
  + at(150, 122, 1, runt(20, () => sh(kronblad(112, 14, .86), F.orange, 6)) + runt(17, () => sh(kronblad(84, 13, .86), F.rav, 6), 6) + runt(13, () => sh(kronblad(58, 12, .84), F.orange, 6), 3) + ci(0, 0, 25, F.brun, 7) + runt(9, () => ci(0, -14, 4, F.sol, 0)) + ci(0, 0, 4, F.sol, 0));
const dahlblad = (l, b) => `M0 0 C${-b * .6} ${-l * .3} ${-b} ${-l * .6} ${-b} ${-l * .74} Q${-b * .8} ${-l * .92} 0 ${-l} Q${b * .8} ${-l * .92} ${b} ${-l * .74} C${b} ${-l * .6} ${b * .6} ${-l * .3} 0 0Z`;
const dahlia = ror('M150 290 V200', F.tall, 11) + sagblad(150, 268, -66, 116, 30, F.tall, 7) + sagblad(150, 268, 66, 116, 30, F.tall, 7)
  + at(150, 122, 1, [[16, 114, 23, F.lila, 0], [14, 92, 21, F.lila, 11], [12, 71, 19, F.lila, 3], [10, 51, 16, F.lila, 15], [7, 33, 13, F.rosa, 0]].map(([n, l, b, c, v]) => runt(n, () => sh(dahlblad(l, b), c, 6) + (l > 40 ? st(`M0 ${-l + 15} V${-l + 9}`, F.rosa, 7) : ''), v)).join('') + ci(0, 0, 10, F.sol, 5));

const liljblad = (l, b, yttre) => sh(`M0 0 C${-b * .5} ${-l * .2} ${-b * 1.2} ${-l * .5} ${-b * .8} ${-l * .76} Q${-b * .4} ${-l * .94} 0 ${-l} Q${b * .4} ${-l * .94} ${b * .8} ${-l * .76} C${b * 1.2} ${-l * .5} ${b * .5} ${-l * .2} 0 0Z`, VIT) + st(`M0 -18 V${-l * .66}`, F.blad, yttre ? 5 : 6);
const lilja = ror('M140 290 C146 240 152 200 148 130 M150 210 C176 196 220 196 238 172', F.blad, 10) + [[282, -70, 78], [270, 72, 84], [252, -58, 84], [238, 62, 70], [222, -52, 78], [288, -30, 60], [286, 34, 62]].map(([y, v, l]) => at(145, y, 1, sh(spetsblad(l, 10), F.tall, 7), v)).join('')
  + at(238, 178, 1, sh('M0 4 C-20 -4 -26 -36 -14 -62 Q-6 -78 2 -84 Q12 -76 18 -60 C26 -34 18 -2 0 4Z', VIT) + st('M0 -10 V-66', F.blad, 5), 24)
  + at(134, 108, 1, runt(3, () => liljblad(108, 25, true), 60) + runt(3, () => liljblad(106, 36), 0) + fl('M-15 0 A15 15 0 1 0 15 0 A15 15 0 1 0 -15 0Z', F.blad) + [-50, -24, 4, 30, 58, 86].map((v) => at(0, 0, 1, st('M0 0 V-40', INK, 10) + st('M0 0 V-40', F.gradde, 4) + el(0, -44, 10, 5.5, F.orange, 5, 12), v + 20)).join('') + ci(0, 0, 8, F.blad, 5));

const MONST = 'M0 0 C8 -30 46 -36 64 -12 C72 0 72 10 68 18 L30 24 Q24 28 30 32 L72 32 C76 44 74 56 68 64 L30 54 Q22 56 28 62 L62 80 C58 92 50 102 42 108 L22 84 Q14 82 16 90 L30 118 C22 130 10 138 0 146 C-10 138 -22 130 -30 118 L-16 90 Q-14 82 -22 84 L-42 108 C-50 102 -58 92 -62 80 L-28 62 Q-22 56 -30 54 L-68 64 C-74 56 -76 44 -72 32 L-30 32 Q-24 28 -30 24 L-68 18 C-72 10 -72 0 -64 -12 C-46 -36 -8 -30 0 0Z';
const monblad = (x, y, s, v, c = F.tall) => at(x, y, 1, sh(stor(MONST, s), c) + st(stor('M0 4 V122', s), s > .9 ? F.blad : INK, 6) + (s > .9 ? [[-14, 42], [14, 42], [-13, 72], [13, 72]].map(([a, b]) => el(a * s, b * s, 4.5 * s, 7.5 * s, VIT, 5, a < 0 ? 40 : -40)).join('') : ''), v);
const monstera = ror('M150 220 C146 180 130 130 122 60 M150 220 C156 180 196 150 214 126 M150 220 C140 190 100 176 84 168', F.blad, 8) + monblad(80, 156, .7, 66, F.blad) + monblad(212, 118, .84, -34) + monblad(128, 38, 1.06, 12) + kruka(150, 288, .86, F.gradde);

const alov = (v, l, b, c = F.blad) => at(150, 214, 1, sh(`M0 10 C${-b * 1.1} 4 ${-b} ${-l * .45} 0 ${-l} C${b} ${-l * .45} ${b * 1.1} 4 0 10Z`, c) + st([.18, .36, .54].map((t) => [-1, 1].map((d) => `M${d * b * (.84 - t * .42)} ${-l * t} l${d * 11} -7`).join(' ')).join(' '), INK, 5) + st(`M${-b * .1} ${-l * .3} l1 -7 M${b * .16} ${-l * .5} l1 -7 M${-b * .1} ${-l * .66} l1 -6`, VIT, 5), v);
const aloe_vera = at(-22, 0, 1, [[-58, 122, 25, 1], [58, 122, 25, 1], [-31, 172, 28, 1], [31, 172, 28, 1], [0, 196, 30, 0]].map(([v, l, b, c]) => alov(v, l, b, c ? F.tall : F.blad)).join('') + kruka(150, 288, .86))
  + at(214, 262, 1, sh('M-24 0 C-20 -40 -14 -80 6 -112 C18 -80 24 -40 24 0Z', F.blad, 7) + st('M-20 -34 l-9 -7 M-14 -62 l-9 -7 M21 -34 l9 -7 M17 -62 l9 -7', INK, 5) + el(0, 0, 25, 13, F.is, 7) + st('M-10 -2 Q0 -7 10 -3', VIT, 5), 42) + K.droppe(196, 282, .9, F.is);

// ---- the forest
const skalle = (x, y, s) => at(x, y, 1, sh(stor('M0 -28 C20 -28 28 -14 28 0 C28 10 22 14 16 16 V26 H-16 V16 C-22 14 -28 10 -28 0 C-28 -14 -20 -28 0 -28Z', s), VIT, 5) + el(-10 * s, -2 * s, 6 * s, 7 * s, INK, 0) + el(10 * s, -2 * s, 6 * s, 7 * s, INK, 0) + st(stor('M-5 18 V25 M5 18 V25', s), INK, 4));
const vit_flugsvamp = golv(284) + gras([[26, 282], [196, 282]]) + sh('M96 110 C98 160 96 200 88 244 H140 C132 200 130 160 132 110Z', VIT) + st('M112 186 V214', F.stal, 6) + sh('M94 134 Q114 126 134 134 C138 150 148 162 160 170 Q150 184 138 176 Q126 188 114 178 Q102 188 90 176 Q78 184 68 170 C80 162 90 150 94 134Z', VIT, 7) + st('M104 144 L96 164 M114 144 V166 M124 144 L132 164', F.stal, 5)
  + sh('M66 214 Q80 218 86 232 Q100 222 114 234 Q128 222 142 232 Q148 218 162 214 C182 246 166 284 114 284 C62 284 46 246 66 214Z', VIT) + st('M72 250 Q78 264 92 270', F.stal, 7) + sh('M16 106 C20 52 62 16 114 16 C168 16 208 52 212 106 Q212 122 196 120 Q114 132 32 120 Q16 122 16 106Z', VIT) + st('M44 84 Q54 54 82 42', F.stal, 10)
  + sh('M236 154 L286 240 Q290 250 280 250 H192 Q182 250 186 240Z', F.sol) + skalle(236, 216, .8);

const fjall = (x, y, s, c) => sh(stor('M-17 -14 C-20 4 -10 14 0 18 C10 14 20 4 17 -14Z', s, x, y), c, 6);
const barr = (x1, y1, x2, y2, n, l) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, a = Math.atan2(y2 - y1, x2 - x1); return [-1, 1].map((d) => { const v = a + d * .95; return `M${x.toFixed(1)} ${y.toFixed(1)} L${(x + Math.cos(v) * l).toFixed(1)} ${(y + Math.sin(v) * l).toFixed(1)}`; }).join(' '); }).join(' ');
const grankvist = (a) => { const d = barr(...a); return st(d, INK, 11) + st(d, F.tall, 5); };
const grankotte = grankvist([150, 42, 16, 78, 9, 26]) + grankvist([150, 42, 284, 78, 9, 26]) + grankvist([150, 42, 96, 130, 5, 22]) + grankvist([150, 42, 206, 130, 5, 22]) + ror('M150 42 L14 80 M150 42 L286 80 M150 42 L92 138 M150 42 L210 138', F.brun, 5) + ror('M150 38 V74', F.brun, 9)
  + sh('M150 62 C188 66 196 120 192 170 C188 226 172 270 150 290 C128 270 112 226 108 170 C104 120 112 66 150 62Z', F.brun) + Array.from({ length: 11 }, (_, k) => { const i = 10 - k, y = 78 + i * 19.4, b = [22, 31, 36, 38, 38, 36, 33, 28, 22, 15, 7][i], n = i > 9 ? 1 : i > 6 ? 2 + (i % 2 ? 0 : 0) : i % 2 ? 4 : 3; return Array.from({ length: n }, (_, j) => fjall(150 + (n > 1 ? (j / (n - 1) - .5) * 2 * b : 0), y, .92, (i + j) % 2 ? F.tra : F.bark)).join(''); }).join('');

const strack = (l) => l.map(([x, y, b]) => st(`M${x} ${y} h${b}`, INK, 7)).join('');
const naver = golv(284) + sh('M34 14 C40 90 36 190 18 284 H164 C146 200 142 100 148 14Z', VIT) + sh('M37 78 H144 C142 120 142 160 146 206 H33 C38 164 40 120 37 78Z', F.ljus, 7) + st('M58 96 V178 M88 104 V190 M116 94 V172', F.tra, 6) + strack([[42, 32, 24], [100, 26, 32], [70, 54, 26], [36, 232, 28], [104, 240, 34], [62, 264, 26]])
  + sh('M144 78 H214 C268 78 276 156 222 160 C184 160 182 112 214 114 C190 118 180 132 180 156 V206 H146 C142 160 142 120 144 78Z', VIT) + sh('M222 160 C184 160 182 112 214 114 C238 116 240 142 222 160Z', F.ljus, 7) + strack([[164, 98, 28], [156, 126, 18], [216, 96, 20], [154, 156, 14], [152, 184, 16]])
  + sh('M196 200 Q234 192 272 200 V268 Q234 260 196 268Z', VIT) + strack([[212, 216, 20], [230, 234, 22], [212, 250, 16]]) + rr(182, 192, 22, 84, 11, F.ljus, 7) + rr(264, 192, 22, 84, 11, F.ljus, 7) + st('M193 206 V262 M275 206 V262', F.tra, 5); // the bark peels off in a sheet, and lies rolled up at both ends

const alla = { blaklocka, gullviva, jarnek, hundkex, hogt_gras, korsbarstrad, parontrad, plommontrad, olivtrad, bonsai, rosknopp, hortensia, tulpanlok, parlhyacint, vintergack, julros, amaryllis, ringblomma, dahlia, lilja, monstera, aloe_vera, vit_flugsvamp, grankotte, naver };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { gullviva: [0, 4, .98], bonsai: [0, 4, .94], olivtrad: [0, 0, .96], julros: [18, 18, .88], lilja: [6, 14, .93], monstera: [23, 14, .88], hundkex: [6, 6, .95], parlhyacint: [6, 6, .95], korsbarstrad: [6, 4], parontrad: [6, 4], plommontrad: [6, 4], grankotte: [12, 8, .92], hogt_gras: [3, 2, .98] };
export const B = Object.fromEntries(Object.entries(alla).map(([k, v]) => { const [x, y, s] = plats[k] || [], i = (b) => (plats[k] ? at(x, y, s || 1, b) : b); return [k, typeof v === 'function' ? (p) => i(v(p)) : i(v)]; }));
