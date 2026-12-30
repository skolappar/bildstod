// Two words together, part four: the thing and how it is – nothing else in the picture (relatives: 40-motsats, 243-tvaord1, 244-tvaord2, 260-tvaord3).
// What is only seen by comparison has the same thing beside it, the other way round and washed out.
import * as K from './kit.mjs';
import { blek, kinder } from './delar.mjs';
import { stor } from './120-lugn2.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
import { ogon } from './54-djur3.mjs';
import { B as MAT } from './6-mat.mjs';
import { B as MOBEL } from './44-mobler.mjs';
const { F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff', SVART = '#17161a', golv = K.golv(280, 10, 290);

// ---- helpers
const tunn = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * s ** -.6).toFixed(2)}"`), r);   // small, with a somewhat thinner line
const mitt = (i, y = 150) => at(-150, -y, 1, i);                                                                                                       // a whole picture round 0,0
const klipp = (id, d, i) => `<clipPath id="tc-${id}"><path d="${d}"/></clipPath><g clip-path="url(#tc-${id})">${i}</g>` + st(d);
// Beside the coloured thing the same thing in other colours, halfway to white (260-tvaord3)
const ljusa = (i) => i.replaceAll(INK, '#8f847d').replace(/#[0-9a-f]{6}\b/gi, (h) => (h === '#8f847d' ? h : '#' + [1, 3, 5].map((k) => Math.round(255 - (255 - parseInt(h.slice(k, k + 2), 16)) * .5).toString(16).padStart(2, '0')).join('')));
const andra = (rita, farger, x = [52, 150, 248]) => ljusa(farger.map((c, i) => rita(x[i], c, i)).join(''));
const gnista = (x, y, s) => at(x, y, 1, sh(`M0 ${-22 * s} Q${4 * s} ${-4 * s} ${22 * s} 0 Q${4 * s} ${4 * s} 0 ${22 * s} Q${-4 * s} ${4 * s} ${-22 * s} 0 Q${-4 * s} ${-4 * s} 0 ${-22 * s}Z`, F.sol, 6));
const flinga = (x, y, r = 24) => { const d = [0, 60, 120].map((v) => { const k = (a, l) => `${(x + Math.cos(a * Math.PI / 180) * l).toFixed(1)} ${(y + Math.sin(a * Math.PI / 180) * l).toFixed(1)}`; return `M${k(v + 90, r)} L${k(v + 270, r)}`; }).join(' '); return st(d, INK, 17) + st(d, F.sjo, 8); };
// the hand of hard and mjuk in 40-motsats
const handen = (p, x, y, s = 1) => ror(`M${x} -30 V${y - 76 * s}`, p.shirt, 30 * s) + stor(x, y, s, sh('M-20 -66 C-34 -50 -34 -22 -30 -8 Q-24 2 -16 -6 Q-8 4 0 -4 Q8 4 16 -6 Q24 2 30 -8 L30 -24 Q44 -20 46 -34 Q44 -48 28 -52 L20 -66Z', p.skin) + st('M-15 -8 V-26 M0 -6 V-26 M15 -8 V-26', INK, 5));
// a fist that knocks, the knuckles down
const naven = (p, x, y) => ror(`M${x} -30 V${y - 62}`, p.shirt, 34) + at(x, y, 1, sh('M-30 -62 H28 Q44 -52 42 -28 Q42 0 26 2 H-28 Q-42 0 -40 -26 Q-42 -54 -30 -62Z', p.skin) + st('M-20 -2 V-22 M0 -1 V-22 M20 -2 V-22', INK, 5) + sh('M-42 -50 Q-18 -56 2 -44 Q12 -34 2 -28 Q-14 -28 -38 -30Z', p.skin, 6));
const stenen = (x, y, s) => stor(x, y, s, sh('M-60 0 C-70 -30 -54 -58 -30 -70 C-6 -84 34 -76 48 -50 C62 -30 66 -14 58 0Z', F.gra) + st('M-38 -36 Q-30 -52 -14 -56', F.stal, 9) + st('M22 -44 L32 -32 L26 -18', INK, 5));
// a pillow from the side, pressed down in its middle: x its middle, y its lower edge
const KUDDE = 'M-124 -20 C-136 -60 -132 -112 -104 -110 C-70 -112 -58 -104 -44 -66 Q-36 -44 0 -44 Q36 -44 44 -66 C58 -104 70 -112 104 -110 C132 -112 136 -60 124 -20 C124 4 110 8 92 4 Q0 -8 -92 4 C-110 8 -124 4 -124 -20Z';
const kudden = (x, y, s, d = KUDDE) => stor(x, y, s, sh(d, F.sol) + [[-100, -80], [-104, -40], [-68, -66], [-70, -26], [-32, -22], [6, -24], [40, -20], [72, -62], [76, -26], [104, -82], [106, -42]].map(([a, b]) => ci(a, b, 8, VIT, 0)).join(''));

const SKO = 'M-72 38 V-42 Q-72 -56 -58 -54 Q-32 -46 -10 -56 Q0 -58 4 -46 Q16 -18 48 -10 Q78 -2 78 38Z';
const nysko = sh(SKO, F.rod) + sh('M44 38 Q44 2 58 -7 Q78 2 78 38Z', VIT) + rr(-80, 32, 164, 24, 11, VIT) + st('M-2 -28 L20 -42 M10 -10 L32 -25', INK, 16) + st('M-2 -28 L20 -42 M10 -10 L32 -25', VIT, 7) + st('M-52 -30 V8', F.ros, 9);
const gammalsko = sh(SKO, F.tra) + sh('M48 38 Q40 10 56 -5 Q76 4 78 30Z', F.sjo, 7) + ci(62, 17, 6, INK, 0) + sh('M-80 34 H40 L84 52 L74 62 L30 56 H-70 Q-80 56 -80 46Z', F.gra) + st('M-2 -30 L18 -42 Q34 -58 40 -40 M10 -12 L26 -22', INK, 7) + rr(-54, -20, 34, 32, 4, F.ljus, 6);
const handduk = (x, b, h) => at(x, 0, 1, st(Array.from({ length: 6 }, (_, i) => `M${-b / 2 + 13 + i * (b - 26) / 5} ${40 + h} v22`).join(' '), INK, 7) + rr(-b / 2, 40, b, h, 10, F.sjo) + fl(`M${-b / 2 + 4} ${h - 34} H${b / 2 - 4} v15 H${-b / 2 + 4}Z M${-b / 2 + 4} ${h - 8} H${b / 2 - 4} v15 H${-b / 2 + 4}Z`, VIT)) + [-1, 1].map((d) => rr(x + d * (b / 2 - 18) - 7, 22, 14, 38, 5, F.ljus, 6)).join('');
const tallriken = (r) => K.tallrikupp(0, 0, r) + Array.from({ length: 12 }, (_, i) => { const v = i * Math.PI / 6; return ci((r * .84 * Math.cos(v)).toFixed(1), (r * .84 * Math.sin(v)).toFixed(1), r * .055, F.sjo, 0); }).join('') + st(`M${-r * .48} ${-r * .14} Q${-r * .4} ${-r * .4} ${-r * .16} ${-r * .48}`, VIT, r * .1);
const hunden = DJUR.hund.replace(K.fart('M12 86 Q6 100 8 114'), '');
const applet = (c) => MAT.apple.replaceAll(F.blad, c === F.blad ? F.tall : F.blad).replaceAll(F.rod, c);
const bilen = (c) => FORDON.bil.replaceAll(F.rod, c);
// a Swedish house: white corners, white windows; the foot at x,y, 200 wide
const huset = (x, y, s, c) => (s < .6 ? tunn : stor)(x, y, s, sh('M34 -186 V-226 H62 V-160Z', F.bark) + rr(-90, -124, 180, 124, 3, c) + sh('M-90 -122 L0 -206 L90 -122Z', c) + rr(-92, -124, 16, 124, 2, VIT, 6) + rr(76, -124, 16, 124, 2, VIT, 6) + st('M-106 -108 L0 -206 L106 -108', INK, 29) + st('M-106 -108 L0 -206 L106 -108', F.natt, 14)
  + ci(0, -142, 15, F.is, 7) + rr(-20, -72, 40, 72, 3, VIT, 7) + ci(10, -34, 4, INK, 0) + [-49, 49].map((a) => rr(a - 19, -84, 38, 44, 3, F.is, 11) + rr(a - 19, -84, 38, 44, 3, F.is, 0) + st(`M${a - 19} -84 h38 v44 h-38Z M${a} -84 V-40 M${a - 19} -62 h38`, VIT, 5)).join(''));
// the cat of 7-djur in another colour; a black one has yellow eyes, or they would not be seen
const katten = (c) => (c === SVART ? DJUR.katt.replace(ogon(0, 0), '@').replaceAll('#fff', '#5b5a62').replace('@', ci(-30, 0, 20, F.sol, 0) + ci(30, 0, 20, F.sol, 0) + ogon(0, 0)) : DJUR.katt).replaceAll(F.gra, c);

// ---- the bucket of 14-hemsaker, full to the brim or empty, x 150 its middle
const hinken = (full) => ror('M46 112 C40 -8 260 -8 254 112', F.stal, 7) + sh('M42 110 H258 L230 266 Q227 282 210 282 H90 Q73 282 70 266Z', F.sjo) + (full
  ? sh('M42 112 C36 76 90 64 150 64 C210 64 264 76 258 112 C250 124 240 126 232 130 C226 150 232 172 228 192 Q218 208 208 192 C210 170 204 154 200 138 Q170 144 140 142 C136 166 142 196 136 222 Q126 236 116 222 C116 192 112 166 110 140 Q86 138 72 130 Q50 124 42 112Z', F.is) + st('M80 98 q14 -10 28 0 t28 0 M160 108 q14 -10 28 0 t28 0', F.sjo, 7)
  : el(150, 110, 108, 30, F.sjo) + el(150, 114, 88, 20, F.natt, 6)) + rr(116, 12, 68, 22, 11, F.sol) + ci(46, 114, 9, F.stal, 6) + ci(254, 114, 9, F.stal, 6) + (full ? '' : st('M76 160 L88 238', VIT, 9));
// the glass of 6-mat
const GLAS = 'M-74 -118 L-56 108 Q-54 122 -40 122 H40 Q54 122 56 108 L74 -118Z';
const glaset = (full) => sh(GLAS, VIT) + (full ? fl('M-73 -112 L-53 106 Q-51 118 -40 118 H40 Q51 118 53 106 L73 -112Z', F.orange) + st('M-46 -78 L-34 64', '#fbc088', 11) : st('M-46 -84 L-34 60 M-24 -84 L-20 -30', F.is, 11)) + st(GLAS) + (full ? sh('M-74 -118 C-60 -142 60 -142 74 -118 C60 -100 -60 -100 -74 -118Z', F.orange) : el(0, -118, 74, 15, VIT));
// a front door in its frame: shut, or wide open towards us with the garden behind; the foot at 0,0, 212 wide
const KARM = rr(-106, -262, 212, 262, 8, F.gradde);
const stangd = KARM + rr(-82, -238, 164, 238, 5, F.rav) + rr(-54, -214, 108, 78, 8, F.is, 7) + st('M0 -214 V-136', INK, 6) + rr(-54, -92, 108, 66, 8, F.rav, 7) + ror('M62 -116 H38', F.sol, 7);
const oppen = KARM + klipp('d', 'M-82 0 V-234 Q-82 -238 -78 -238 H78 Q82 -238 82 -234 V0Z', fl('M-90 -240 H90 V0 H-90Z', F.is) + sh('M-90 -96 Q-10 -122 90 -90 V20 H-90Z', F.blad, 7) + sh('M-6 20 Q26 -50 14 -104 H34 Q58 -50 74 20Z', F.ljus, 6)) + sh('M-82 -240 L-172 -266 V26 L-82 0Z', F.rav) + sh('M-98 -216 L-154 -230 V-146 L-98 -142Z', F.is, 7) + st('M-126 -223 V-144', INK, 6) + sh('M-98 -94 L-154 -92 V-14 L-98 -26Z', F.rav, 7) + ror('M-160 -118 L-138 -119', F.sol, 7);

// stairs that rise to the right: n steps, b × h each, from x,y
const trappan = (x, y, n, b, h) => sh(`M${x} ${y} ` + `v${-h} h${b} `.repeat(n) + `V${y}Z`, F.ljus) + ((d) => st(d, INK, 17) + st(d, F.rod, 6))(Array.from({ length: n }, (_, i) => `M${x + i * b} ${y - (i + 1) * h} h${b}`).join(' '));
// the ground cut open with a hole down into it, a ladder to its bottom: [x, y, w, h] the picture's frame, m the middle of the hole, b half its width, d its depth
const jorden = (id, x, y, w, h, m, b, d, stege) => { const t = y + 58; return klipp(id, `M${x + 20} ${y} H${x + w - 20} Q${x + w} ${y} ${x + w} ${y + 20} V${y + h - 20} Q${x + w} ${y + h} ${x + w - 20} ${y + h} H${x + 20} Q${x} ${y + h} ${x} ${y + h - 20} V${y + 20} Q${x} ${y} ${x + 20} ${y}Z`, fl(`M0 0 H300 V300 H0Z`, F.is) + sh(`M${x - 10} ${t} H${m - b} L${m - b + 6} ${t + d - 14} Q${m - b + 8} ${t + d} ${m - b + 24} ${t + d} H${m + b - 24} Q${m + b - 8} ${t + d} ${m + b - 6} ${t + d - 14} L${m + b} ${t} H310 V310 H${x - 10}Z`, F.tra)
  + fl(`M${m - b + 4} ${t} L${m - b + 10} ${t + d - 14} Q${m - b + 12} ${t + d - 4} ${m - b + 24} ${t + d - 4} H${m + b - 24} Q${m + b - 12} ${t + d - 4} ${m + b - 10} ${t + d - 14} L${m + b - 4} ${t}Z`, F.brun) + stege
  + [[x - 10, m - b + 3], [m + b - 3, 310]].map(([p, q]) => st(`M${p} ${t} H${q}`, INK, 27) + st(`M${p} ${t} H${q}`, F.blad, 13)).join('')); };
const stegen = (x, y1, y2, b) => st(`M${x - b} ${y1} V${y2} M${x + b} ${y1} V${y2} ` + Array.from({ length: Math.floor((y2 - y1 - 14) / 27) }, (_, i) => `M${x - b} ${y1 + 20 + i * 27} H${x + b}`).join(' '), INK, 15) + st(`M${x - b} ${y1} V${y2} M${x + b} ${y1} V${y2} ` + Array.from({ length: Math.floor((y2 - y1 - 14) / 27) }, (_, i) => `M${x - b} ${y1 + 20 + i * 27} H${x + b}`).join(' '), F.sol, 5);
const tradet = (x, b, s = 1) => at(x, 280, 1, sh(`M${-b} 0 Q${-b * .72} -20 ${-b * .74} -60 V-150 H${b * .74} V-60 Q${b * .72} -20 ${b} 0Z`, F.brun) + (b > 40 ? st('M-34 -28 V-76 M-10 -48 V-104 M20 -22 V-70 M40 -62 V-100', INK, 6) : '')
  + sh(`M0 -262 C${54 * s} -266 ${70 * s} -240 ${72 * s} -222 C${106 * s} -218 ${108 * s} -168 ${82 * s} -154 C${74 * s} -122 ${36 * s} -122 ${22 * s} -132 C0 -114 ${-26 * s} -118 ${-34 * s} -134 C${-62 * s} -118 ${-92 * s} -132 ${-88 * s} -160 C${-112 * s} -178 ${-100 * s} -218 ${-70 * s} -222 C${-68 * s} -246 ${-46 * s} -266 0 -262Z`, F.tall));

// mud on the dog of 7-djur, in its own coordinates: up its legs and its belly, dripping, and splashed in its face
const lera = [[51, 36], [156, 36], [92, 32], [182, 32]].map(([x, w], i) => fl(`M${x} ${i > 1 ? 230 : 214} H${x + w} V253 q0 ${i > 1 ? 11 : 13} -13 ${i > 1 ? 11 : 13} H${x + 13} q-13 0 -13 -13Z`, F.brun)).join('') + fl('M42 186 Q52 168 66 180 Q78 192 90 174 Q104 160 116 180 Q128 196 142 184 Q158 172 168 188 Q178 200 190 188 Q204 180 216 188 C216 222 184 232 130 232 C76 232 44 222 42 186Z', F.brun) + st('M69 254 V264 M174 254 V264', INK, 5)
  + fl('M196 46 C216 40 246 56 246 76 C244 92 230 90 226 78 C218 86 208 80 208 70 C196 70 188 54 196 46Z M112 104 C116 92 132 98 128 112 C140 120 132 138 120 132 C108 136 104 114 112 104Z M126 140 C134 130 150 136 152 146 C150 156 136 156 130 152 C124 150 122 146 126 140Z', F.brun) + [[180, 56, 6], [250, 98, 5], [96, 150, 6], [36, 118, 7]].map(([x, y, r]) => ci(x, y, r, F.brun, 0)).join('');
const RUTOR = (() => { const x = [66, 122, 178, 234], y = [44, 98, 152, 206], b = 28; return fl('M0 0 H300 V300 H0Z', F.gradde) + x.map((v) => fl(`M${v - b / 2} 0 h${b} V300 h${-b}Z`, F.blad)).join('') + y.map((v) => fl(`M0 ${v - b / 2} H300 v${b} H0Z`, F.blad)).join('') + x.map((v) => y.map((w) => fl(`M${v - b / 2} ${w - b / 2} h${b} v${b} h${-b}Z`, F.tall)).join('')).join(''); })();
const PUFF = 'M22 122 Q58 128 84 124 C94 162 120 177 150 177 C180 177 206 162 216 124 Q242 128 278 122 Q296 120 290 140 Q276 204 290 266 Q296 288 274 284 Q150 272 26 284 Q4 288 10 266 Q24 204 10 140 Q4 120 22 122Z';   // a puffy pillow, pressed deep down in its middle

export const B = {
  varm_soppa: at(0, 16, 1, st([[78, 92], [126, 84], [174, 84], [222, 92]].map(([x, y]) => `M${x} ${y} q-20 -19 0 -38 q20 -19 0 -38`).join(' '), F.rod, 12) + sh('M14 142 C14 216 70 262 110 262 H190 C230 262 286 216 286 142Z', F.sjo) + el(150, 142, 136, 36, F.is) + el(150, 145, 114, 25, F.rav, 6) + [[96, 142, 11, F.sol], [150, 156, 12, F.sol], [204, 144, 11, F.sol], [124, 134, 7, F.blad], [176, 134, 7, F.blad], [116, 158, 7, F.blad], [188, 160, 7, F.blad]].map(([x, y, r, c]) => ci(x, y, r, c, 5)).join('') + st('M52 192 Q66 226 94 240', VIT, 10)),
  kall_glass: stor(150, 152, .96, mitt(MAT.glass)) + flinga(46, 52, 31) + flinga(254, 52, 31) + flinga(52, 218, 31) + flinga(248, 218, 31),
  hard_sten: (p) => golv + stenen(98, 276, 1.4) + naven(p, 92, 166) + K.fart('M36 146 L18 130 M30 172 L8 168 M148 146 L166 130') + blek(kudden(236, 272, .4) + handen(p, 236, 254, .62)),
  // the head sinks deep down in it
  mjuk_kudde: (p) => { const k = p.har === 'tofsar' ? .9 : 1.06, x = 150, y = p.har === 'tofsar' ? 120 : 112; return K.huvud(x, y, p, 'ingen', { s: k, lut: -10 }) + at(x, y, k, st('M-37 2 Q-25 -10 -13 2 M13 2 Q25 -10 37 2', INK, 6.5) + kinder() + st('M-15 21 Q0 37 15 21', INK, 6.5), -10) + sh(PUFF, VIT)
    + [[52, 178], [248, 178], [94, 206], [150, 218], [206, 206], [48, 230], [252, 230], [108, 250], [192, 250]].map(([a, b]) => ci(a, b, 11, F.sjo, 0)).join('') + st('M26 144 L46 160 M274 144 L254 160 M24 270 L46 254 M276 270 L254 254 M98 180 Q106 194 120 200 M202 180 Q194 194 180 200', INK, 6); },
  nya_skor: stor(106, 74, 1.06, nysko) + stor(160, 160, 1.06, nysko) + st('M84 122 Q66 140 52 172', INK, 5) + at(46, 186, 1, sh('M-22 -8 L0 -24 L22 -8 V34 H-22Z', F.sol, 7) + ci(0, -8, 4, INK, 0), 14) + gnista(238, 44, 1.35) + gnista(272, 100, 1) + blek(tunn(240, 260, .5, gammalsko) + tunn(150, 260, .5, gammalsko)),
  torr_handduk: st('M10 40 H290', INK, 8) + handduk(95, 142, 182) + (() => { const v = handduk(230, 88, 128); return ljusa(v + el(230, 274, 52, 12, F.sjo, 6)) + ljusa([[198, 212, 1.2], [230, 226, 1.4], [262, 210, 1.2], [214, 248, 1], [250, 248, 1.1]].map(([x, y, q]) => K.droppe(x, y, q)).join('')); })(),
  ren_tallrik: blek(at(238, 66, 1, K.tallrikupp(0, 0, 54) + fl('M-26 6 C-30 -10 -14 -18 -4 -10 C10 -14 18 0 8 8 C10 22 -8 26 -14 16 C-24 18 -28 14 -26 6Z M16 -22 q10 -2 10 8 q-6 8 -14 2Z', F.bark) + [[24, 14, 5], [-40, -8, 5], [2, 34, 5], [34, -22, 4]].map(([x, y, r]) => ci(x, y, r, F.bark, 0)).join(''))) + at(128, 172, 1, tallriken(112)) + gnista(40, 54, 1.5) + gnista(252, 250, 1.4) + gnista(98, 36, .9),
  smutsig_hund: el(152, 272, 138, 16, F.brun, 7) + stor(152, 146, .98, mitt(hunden + at(5, 8, .97, lera))) + [[30, 214], [272, 198], [282, 236]].map(([x, y]) => K.droppe(x, y, 1, F.brun)).join(''),
  // spread out, one corner turned over; a plain one folded beside it
  rutig_filt: blek(st('M226 262 V278 M242 262 V278 M258 262 V278 M274 262 V278', INK, 6) + rr(212, 232, 80, 32, 14, F.ros) + rr(212, 200, 80, 32, 14, F.ros)) + st(Array.from({ length: 10 }, (_, i) => `M${22 + i * 18.6} 34 V12${i < 7 ? ` M${22 + i * 18.6} 258 V282` : ''}`).join(' '), INK, 7) + klipp('ru', 'M12 32 Q58 22 104 32 T196 32 Q188 90 197 146 Q203 180 198 206 L148 262 Q104 270 80 260 T12 260 Q20 204 14 146 Q8 90 12 32Z', RUTOR) + sh('M198 206 Q160 200 144 212 Q136 232 148 262Z', F.ljus),
  fyrkantig_lada: golv + at(-3, 0, 1, sh('M14 112 L52 70 H212 L174 112Z', F.ljus) + sh('M174 112 L212 70 V234 L174 276Z', F.bark) + sh('M14 112 H174 V276 H14Z', F.tra) + fl('M80 116 H108 V152 H80Z M118 74 H146 L108 108 H80Z', F.gradde) + st('M14 112 H174') + blek(sh('M218 196 V262 A36 13 0 0 0 290 262 V196Z', F.tra) + sh('M212 180 V200 A42 15 0 0 0 296 200 V180Z', F.ljus) + el(254, 180, 42, 15, F.ljus))),
  gront_apple: andra((x, c) => tunn(x, 52, .3, mitt(applet(c), 160)), [F.rod, F.sol, F.rod]) + stor(150, 194, .78, mitt(applet(F.blad), 160)),
  rott_hus: golv + andra((x, c) => tunn(x, 76, .29, huset(0, 0, 1, c)), [F.sol, F.sjo, F.blad], [46, 0, 254].map((v, i) => (i === 1 ? -200 : v))) + huset(150, 277, .98, F.rod),
  bla_bil: andra((x, c) => tunn(x, 52, .345, mitt(bilen(c), 162)), [F.rod, F.sol, F.blad]) + stor(150, 190, .98, mitt(bilen(F.sjo), 162)),
  svart_katt: andra((x, c) => tunn(x, 50, .3, mitt(katten(c))), [F.gra, VIT, F.orange], [53, 150, 254]) + stor(150, 192, .74, mitt(katten(SVART))),
  vit_katt: klipp('vk', 'M36 10 H264 Q290 10 290 36 V264 Q290 290 264 290 H36 Q10 290 10 264 V36 Q10 10 36 10Z', fl('M0 0 H300 V300 H0Z', F.sjo)) + stor(150, 156, .88, mitt(katten(VIT))),
  full_hink: el(112, 276, 104, 14, F.is, 7) + stor(118, 152, .8, mitt(hinken(true))) + K.droppe(24, 170, 1.2, F.is) + K.droppe(212, 128, 1.2, F.is) + K.droppe(24, 222, 1, F.is) + blek(tunn(254, 226, .34, mitt(hinken(false)))),
  tomt_glas: at(78, 152, .88, glaset(false)) + at(222, 152, .88, blek(glaset(true))),
  fullt_glas: at(78, 152, .88, blek(glaset(false))) + at(222, 152, .88, glaset(true) + sh('M-74 -116 C-66 -148 66 -148 74 -116 C82 -108 82 -88 78 -74 Q70 -64 64 -76 Q66 -92 58 -104 Q0 -94 -74 -116Z', F.orange) + st('M-44 -122 Q-20 -130 4 -129', '#fbc088', 9)) + K.droppe(282, 150, 1, F.orange),
  stangd_dorr: golv + at(108, 278, .92, stangd) + blek(tunn(262, 278, .27, oppen)),
  oppen_dorr: golv + at(178, 270, .92, oppen),
  trasig_kopp: golv + st('M200 92 C278 74 272 172 186 166', INK, 28) + st('M200 92 C278 74 272 172 186 166', F.sol, 12) + el(118, 56, 94, 25, VIT) + sh('M30 74 Q118 110 208 72 C204 124 190 178 158 214 H80 C46 184 32 124 30 74Z', VIT, 6)
    + sh('M24 56 L52 70 L74 66 L88 88 L114 96 L106 128 L136 118 L146 84 L170 92 L186 70 L212 56 C210 134 186 204 146 222 H92 C50 204 26 134 24 56Z', F.sol) + st('M106 128 L118 150 L102 174 L112 200 M186 70 L180 98 L192 118', INK, 6) + [[46, 104], [78, 122], [68, 158], [156, 128], [148, 170], [88, 196], [178, 148]].map(([x, y]) => ci(x, y, 7.5, VIT, 0)).join('') + rr(84, 216, 70, 18, 8, F.sol, 7)
    + sh('M206 274 L220 230 L262 238 L270 270 L240 276Z', F.sol, 7) + ci(236, 256, 7, VIT, 0) + sh('M20 274 L34 240 L62 254 L58 276Z', F.sol, 7) + ci(42, 262, 5, VIT, 0) + sh('M164 275 L180 252 L194 275Z', F.sol, 7),
  lang_trappa: golv + trappan(14, 276, 10, 19, 25) + blek(trappan(222, 276, 3, 22, 20)),
  hogt_berg: golv + blek(sh('M196 276 L240 214 Q248 206 256 214 L294 276Z', F.gra) + sh('M226 233 L240 214 Q248 206 256 214 L268 234 L256 230 L246 240 L238 230Z', VIT, 6)) + sh('M10 276 L98 28 Q112 4 126 28 L214 276Z', F.gra) + sh('M66 118 L98 28 Q112 4 126 28 L158 118 L140 104 L126 132 L108 108 L90 130 L80 106Z', VIT) + st('M86 176 L70 220 M132 160 L148 206 M112 200 L106 244 M170 214 L180 244', INK, 6),
  djupt_hal: jorden('j1', 8, 8, 186, 284, 101, 48, 210, stegen(101, 40, 268, 19)) + blek(jorden('j2', 208, 130, 84, 162, 250, 22, 30, '')),
  tjockt_trad: golv + tradet(112, 80, .98) + blek(tradet(254, 12, .34)),
};
