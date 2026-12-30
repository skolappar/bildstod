// Nature seen close and from far: what is too small to see lies in the round view of a microscope (`lins`, the microscope
// itself beside it), then landscapes, plants, metals and what fire, water and rain do.
import * as K from './kit.mjs';
import { blek } from './delar.mjs';
import { hel, slang } from './54-djur3.mjs';
import { tavla } from './207-djurgor1.mjs';
import { himmel, mark, vag, lagg } from './237-djurgor3.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff';
const varv = (n, f, v0 = 0) => Array.from({ length: n }, (_, i) => f(v0 + (i * 360) / n, i)).join('');
const glimt = (x, y, r) => sh(`M${x} ${y - r} Q${x + r * .14} ${y - r * .14} ${x + r} ${y} Q${x + r * .14} ${y + r * .14} ${x} ${y + r} Q${x - r * .14} ${y + r * .14} ${x - r} ${y} Q${x - r * .14} ${y - r * .14} ${x} ${y - r}Z`, VIT, 5);
const tuva = (l, c = F.tall) => st(l.map(([x, y]) => `M${x - 9} ${y - 15} L${x} ${y} L${x + 1} ${y - 20} M${x} ${y} L${x + 11} ${y - 14}`).join(' '), c, 6);

// ---- under the microscope
const mikroskop = at(248, 244, 1, st('M-26 38 H34', INK, 25) + st('M4 -34 C40 -30 40 22 12 34', INK, 23) + st('M4 -34 C40 -30 40 22 12 34', F.natt, 9) + st('M-26 38 H34', F.natt, 11) + st('M-22 16 H12', INK, 17) + st('M-22 16 H12', F.stal, 5) + at(-6, -28, 1, rr(-12, -26, 24, 40, 5, F.stal, 7) + rr(-9, -40, 18, 16, 4, F.gra, 6) + sh('M-7 14 H7 L4 28 H-4Z', F.gra, 6), 12));
const lins = (n, botten, i) => `<defs><clipPath id="o23l${n}"><circle cx="136" cy="136" r="118"/></clipPath></defs>` + ci(136, 136, 122, INK, 12) + ci(136, 136, 118, botten, 0) + `<g clip-path="url(#o23l${n})">${i}</g>` + ci(136, 136, 121, 'none', 15) + mikroskop;
const cell = lins('ce', F.is, sh('M130 46 C182 38 224 78 226 128 C230 180 192 226 140 226 C88 230 46 196 46 144 C44 92 80 50 130 46Z', F.rosa, 9) + st('M130 58 C176 52 212 84 214 130', F.ros, 6) + ci(150, 132, 41, F.lila) + ci(162, 124, 14, F.natt, 6)
  + [[88, 100, -40], [92, 176, 30], [160, 200, -12]].map(([x, y, r]) => at(x, y, 1, el(0, 0, 23, 13, F.orange, 6) + st('M-12 -4 L-5 5 L2 -5 L9 4', INK, 4), r)).join('') + [[128, 74], [186, 84], [74, 138], [122, 196], [198, 168], [104, 134]].map(([x, y], i) => ci(x, y, i % 2 ? 7 : 5, i % 2 ? F.blad : F.sol, 4)).join(''));
const stav = (x, y, r, c, s = 1) => at(x, y, s, st('M42 0 q12 -14 22 0 t22 0 t18 0', INK, 6) + st('M-28 -22 L-34 -36 M-6 -24 V-38 M18 -24 L22 -38 M-28 22 L-34 36 M-6 24 V38 M18 24 L22 38', INK, 6) + rr(-46, -24, 92, 48, 24, c) + st('M-26 -8 H-4', VIT, 6) + ci(16, 6, 5, INK, 0) + ci(-14, 8, 4, INK, 0) + ci(2, 2, 3.5, INK, 0), r);
const bakterie = lins('ba', F.gradde, stav(114, 92, -24, F.blad, 1.12) + stav(180, 162, 38, F.blad) + stav(86, 188, 12, F.blad, .94) + [[196, 66], [44, 134], [136, 226]].map(([x, y]) => ci(x, y, 11, F.tall, 6) + ci(x + 17, y + 6, 11, F.tall, 6)).join(''));
const viruset = (x, y, s, n = 9) => at(x, y, 1, varv(n, (v) => at(0, 0, 1, st(`M0 0 V${-82 * s}`, INK, 13 * s + 3) + ci(0, -84 * s, 12 * s, F.sol, 4 + 4 * s), v), 10) + ci(0, 0, 58 * s, F.rod) + [[-20, -20, 12], [20, -24, 9], [24, 14, 12], [-10, 22, 10], [-34, 8, 6]].map(([a, b, r]) => ci(a * s, b * s, r * s, F.ros, 5 * s)).join(''));
const virus = lins('vi', F.is, viruset(126, 130, 1.02) + viruset(48, 222, .4, 7) + viruset(228, 48, .4, 7));
const spiral = (() => { const x = (t, d) => 136 + d * Math.sin(t) * 46, y = (t) => 8 + t * 27.2, T = Array.from({ length: 48 }, (_, i) => i * .2), P = [F.rod, F.sol, F.blad, F.lila];
  const lina = (d, a, b) => 'M' + T.slice(a, b).map((t) => `${x(t, d).toFixed(1)} ${y(t).toFixed(1)}`).join(' L');
  const rad = Array.from({ length: 18 }, (_, i) => .3 + i * .52).filter((t) => Math.abs(Math.sin(t)) > .4).map((t, i) => { const a = x(t, 1), b = x(t, -1), m = 136, h = y(t); return st(`M${a.toFixed(1)} ${h.toFixed(1)} H${b.toFixed(1)}`, INK, 17) + st(`M${a.toFixed(1)} ${h.toFixed(1)} H${m}`, P[i % 4], 8) + st(`M${m} ${h.toFixed(1)} H${b.toFixed(1)}`, P[(i + 2) % 4], 8); }).join('');
  const rep = (d, c) => { const q = lina(d, 0, 48); return st(q, INK, 25) + st(q, c, 12); };
  const over = (k, d, c) => { const t0 = Math.PI * k, i = Math.round(t0 / .2), q = lina(d, Math.max(0, i - 3), i + 4); return st(q, INK, 25).replace('stroke-linecap="round"', 'stroke-linecap="butt"') + st(lina(d, Math.max(0, i - 4), i + 5), c, 12); };
  return rad + rep(1, F.sjo) + rep(-1, F.rav) + over(1, 1, F.sjo) + over(3, 1, F.sjo); })();
const dna = lins('dn', F.gradde, spiral);
const rodcell = (x, y, a, b, r = 0) => at(x, y, 1, el(0, 0, a, b, F.rod) + el(2, 2, a * .5, b * .48, '#8c2f2a', 0) + st(`M${-a * .66} ${-b * .22} Q${-a * .5} ${-b * .62} ${-a * .1} ${-b * .7}`, F.ros, 7), r);
const blodkropp = lins('bl', F.rosa, rodcell(120, 122, 62, 56, -12) + rodcell(206, 196, 44, 38, 20) + rodcell(76, 218, 40, 24, 16) + rodcell(206, 74, 40, 20, -38) + rodcell(36, 54, 34, 30));

// ---- landscapes
const ren_sno = (d) => sh(d, VIT, 6);
const buske = (x, y, c, s = 1) => sh(`M${x - 24 * s} ${y} Q${x - 30 * s} ${y - 14 * s} ${x - 15 * s} ${y - 16 * s} Q${x - 10 * s} ${y - 28 * s} ${x + 3 * s} ${y - 20 * s} Q${x + 18 * s} ${y - 26 * s} ${x + 18 * s} ${y - 12 * s} Q${x + 30 * s} ${y - 10 * s} ${x + 24 * s} ${y}Z`, c, 6);
const tundra = tavla('o23tu', himmel() + K.moln(76, 56, .7) + sh('M-6 140 L40 96 L74 118 L128 74 L176 116 L214 90 L306 142 V170 H-6Z', F.gra, 7) + ren_sno('M40 96 L74 118 L62 124 L52 114 L40 126 L24 112Z') + ren_sno('M128 74 L160 102 L146 114 L134 102 L122 114 L100 97Z') + ren_sno('M214 90 L246 108 L232 116 L220 108 L204 114 L196 103Z') + mark(140, F.bark, 5)
  + ren_sno('M-8 166 Q40 154 84 164 Q96 174 70 180 Q30 184 -8 180Z') + ren_sno('M186 158 Q250 148 308 160 V176 Q250 182 200 174 Q176 168 186 158Z') + sh('M96 212 C120 194 210 194 222 212 C230 232 120 238 98 228 Q88 220 96 212Z', F.sjo, 7) + vag(132, 214) + ren_sno('M196 262 Q246 244 308 256 V306 H210 Q176 280 196 262Z')
  + buske(48, 214, F.rav) + buske(262, 212, F.rod, .9) + buske(126, 264, F.orange, 1.1) + buske(34, 270, F.tall, 1.1) + buske(180, 188, F.sol, .7) + buske(112, 178, F.tall, .7) + tuva([[82, 284], [166, 288], [74, 246], [252, 238]], F.sol) + tuva([[236, 274], [270, 286]], F.bark));

const sten = (x, y, b, h, c) => sh(`M${x + 9} ${y + 2} Q${x + b / 2} ${y - 3} ${x + b - 9} ${y + 3} Q${x + b} ${y + 5} ${x + b - 1} ${y + h * .55} Q${x + b} ${y + h - 3} ${x + b - 10} ${y + h - 1} Q${x + b / 2} ${y + h + 1} ${x + 8} ${y + h - 1} Q${x} ${y + h - 4} ${x + 1} ${y + h * .5} Q${x} ${y + 5} ${x + 9} ${y + 2}Z`, c, 7);
const stenmur = tavla('o23sm', himmel() + K.moln(214, 54, .7) + mark(112, F.blad, 14) + K.trad(52, 128, .62) + fl('M-4 128 H304 V262 H-4Z', INK)
  + [[128, 38, [[-20, 62], [44, 50], [96, 72], [170, 46], [218, 60], [280, 40]]], [168, 44, [[-10, 48], [40, 84], [126, 54], [182, 74], [258, 60]]], [214, 48, [[-24, 76], [54, 60], [116, 88], [206, 52], [260, 60]]]].map(([y, h, r], a) => r.map(([x, b], i) => sten(x, y, b, h, [F.gra, F.stal, F.gra, F.stal, F.ljus][(i * 2 + a) % 5])).join('')).join('')
  + sten(18, 100, 60, 32, F.stal) + sten(82, 104, 52, 28, F.gra) + sten(140, 98, 68, 34, F.stal) + sten(212, 104, 54, 28, F.gra) + fl('M-4 262 Q80 252 150 260 T304 258 V304 H-4Z', F.blad) + st('M-4 262 Q80 252 150 260 T304 258', INK, 7) + tuva([[38, 276], [116, 284], [196, 276], [262, 286]]) + [[70, 168], [190, 214]].map(([x, y]) => fl(`M${x - 14} ${y + 4} q4 -12 14 -8 q12 -4 14 8 q-14 8 -28 0Z`, F.blad)).join(''));

const KRONA = 'M150 8 C196 8 220 40 214 72 C256 74 284 112 270 150 C264 184 228 200 198 190 H102 C72 200 36 184 30 150 C16 112 44 74 86 72 C80 40 104 8 150 8Z';
const ljus_ = (x, y, s = 1) => at(x, y, s, [[-14, 8], [0, 10], [14, 8], [-8, -5], [8, -5], [0, -18], [0, -31]].map(([a, b], i) => ci(a, b, i > 4 ? 7 : 9, VIT, 5) + ci(a, b, 2.8, F.ros, 0)).join(''));
const handblad = (x, y, s, r) => at(x, y, 1, varv(7, (v, i) => { const l = [.56, .74, .9, 1, .9, .74, .56][i] * s, w = -102 + i * 34; return at(0, 0, 1, sh(`M0 0 C${-6 * l} ${-26 * l} ${-20 * l} ${-46 * l} ${-14 * l} ${-62 * l} Q${-8 * l} ${-74 * l} 0 ${-82 * l} Q${8 * l} ${-74 * l} ${14 * l} ${-62 * l} C${20 * l} ${-46 * l} ${6 * l} ${-26 * l} 0 0Z`, F.blad, 6) + st(`M0 ${-14 * l} V${-62 * l}`, INK, 4), w); }), r);
const kastanjetrad = golv(282) + sh('M118 280 C130 248 130 214 126 184 H174 C170 214 170 248 182 280Z', F.brun) + st('M142 206 V232 M158 238 V262', INK, 5) + sh(KRONA, F.tall) + [[150, 52], [110, 88], [190, 88], [64, 122], [150, 118], [236, 122], [104, 156], [196, 156]].map(([x, y]) => ljus_(x, y, 1.05)).join('') + st('M236 282 L236 262', INK, 16) + st('M236 280 L236 262', F.blad, 5) + handblad(236, 262, .88, 0)
  + at(54, 256, 1, ci(0, 0, 25, F.brun, 7) + fl('M-17 9 Q0 -2 17 9 Q10 20 0 20 Q-10 20 -17 9Z', F.ljus) + st('M-11 -8 Q-6 -14 0 -14', F.ljus, 5));

// Honeysuckle: a wreath of long tubes that split at the end, seen from the front
const kapror = (v, l) => at(0, 0, 1, [[-10, -34], [3, -42], [16, -34]].map(([x, y]) => st(`M0 ${-l} Q${x * .4} ${-l + y * .6} ${x} ${-l + y}`, INK, 4) + ci(x, -l + y, 6, F.sol, 4)).join('') + hel(F.ros, slang([[0, -4, 5], [0, -l * .6, 7], [0, -l, 11]], 4))
  + sh(`M-11 ${-l + 6} C-14 ${-l - 10} -32 ${-l - 8} -32 ${-l + 14} Q-22 ${-l + 4} -10 ${-l + 6}Z`, F.gradde, 7) + sh(`M-10 ${-l + 4} C-8 ${-l - 14} 8 ${-l - 14} 14 ${-l - 8} C30 ${-l - 10} 36 ${-l + 4} 30 ${-l + 14} Q20 ${-l + 4} 8 ${-l + 8} Q-2 ${-l + 10} -10 ${-l + 4}Z`, F.gradde, 7), v);
const kapknopp = (v, l) => at(0, 0, 1, hel(F.ros, slang([[0, -4, 4], [0, -l * .6, 5], [3, -l + 10, 10], [8, -l - 8, 5]], 4)), v);
const kapblad = (x, y, r) => at(x, y, 1, sh('M0 0 C-30 -18 -36 -62 0 -92 C36 -62 30 -18 0 0Z', F.tall) + st('M0 -10 V-70 M0 -30 L-12 -42 M0 -30 L12 -42 M0 -50 L-10 -60 M0 -50 L10 -60', INK, 5), r);
const kaprifol = ror('M150 188 C152 220 120 236 122 262 C124 282 150 288 172 292', F.brun, 9) + kapblad(146, 196, -112) + kapblad(154, 196, 112) + kapblad(124, 252, -98).replace('scale(1)', 'scale(.8)') + at(150, 188, 1, kapror(-82, 100) + kapror(82, 100) + kapknopp(-54, 98) + kapknopp(0, 112) + kapknopp(54, 98) + kapror(-27, 108) + kapror(27, 108) + ci(0, 0, 13, F.blad, 7));

const rag = (x, y, r, s = 1, c = F.ljus, b = F.bark) => at(x, y, s, [0, 1, 2, 3, 4, 5, 6].map((i) => [-1, 1].map((d) => st(`M${d * 10} ${-i * 21 - 8} L${d * 36} ${-i * 21 - 74}`, b, 5)).join('')).join('') + st('M0 -150 V-206', b, 5) + [0, 1, 2, 3, 4, 5, 6].map((i) => [-1, 1].map((d) => at(d * 10, -i * 21, 1, sh('M0 10 C-11 2 -11 -18 0 -30 C11 -18 11 2 0 10Z', c, 6), d * 18)).join('')).join('') + at(0, -140, 1, sh('M0 10 C-11 2 -11 -18 0 -30 C11 -18 11 2 0 10Z', c, 6)), r);
const smarag = (x, y, r = 0) => at(x, y, 1, st('M0 0 V60', F.bark, 6) + st('M0 -26 L-10 -48 M0 -26 V-54 M0 -26 L10 -48', F.bark, 4) + el(0, -8, 9, 22, F.ljus, 6) + st('M-6 -14 L0 -8 L6 -14 M-6 -2 L0 4 L6 -2', INK, 3.5), r);
const ragfalt = tavla('o23rf', himmel() + K.moln(64, 52, .74) + fl('M-4 128 Q80 116 150 124 T304 120 V304 H-4Z', F.ljus) + st('M-4 128 Q80 116 150 124 T304 120', INK, 7) + st('M120 128 L20 300 M144 126 L104 300 M180 126 L212 300 M204 124 L300 292 M92 130 L-10 226 M232 124 L310 214', F.tra, 6)
  + [[166, 168, -5], [198, 160, 4], [230, 166, -4], [264, 160, 5], [176, 218, 4], [212, 206, -4], [276, 208, 4]].map((q) => smarag(...q)).join('') + [[56, 220, -7, .98], [118, 232, 6, .9]].map(([x, y, r, k]) => ror(`M${x} ${y} L${x - r * .8} 310`, F.blad, 7) + rag(x, y, r, k, F.blad, F.tall)).join('')
  // what the rye becomes: a dark round loaf with flour on it, and a slice of it
  + at(84, 86, .7, sh('M20 262 H280 Q288 262 288 270 V274 Q288 282 280 282 H20 Q12 282 12 274 V270 Q12 262 20 262Z', F.tra) + sh('M92 262 C78 262 72 250 74 236 C78 192 122 166 178 166 C234 166 276 192 280 236 C282 250 276 262 262 262Z', F.brun) + st('M130 192 Q160 206 168 236 M176 180 Q206 196 212 228 M228 188 Q248 204 252 226', F.gradde, 9)
  + sh('M30 266 C22 262 20 250 26 244 C14 224 40 204 74 204 C108 204 134 224 122 244 C128 250 126 262 118 266Z', F.brun) + fl('M40 258 C34 254 34 248 40 243 C30 230 50 214 74 214 C98 214 118 230 108 243 C114 248 114 254 108 258Z', F.bark) + [[56, 232], [76, 226], [94, 236], [64, 248], [86, 250]].map(([x, y]) => ci(x, y, 3.5, F.brun, 0)).join('')));

const rapsblom = (x, y, s = 1) => at(x, y, s, varv(4, (v) => at(0, 0, 1, sh('M0 0 C-16 -8 -16 -28 0 -28 C16 -28 16 -8 0 0Z', F.sol, 6), v), 45) + ci(0, 0, 6, F.blad, 4));
const rapsfalt = tavla('o23ra', himmel(F.sjo) + K.moln(60, 48, .74) + K.moln(252, 62, .5) + fl('M-4 128 Q80 116 150 124 T304 120 V304 H-4Z', F.sol) + st('M-4 128 Q80 116 150 124 T304 120', INK, 7) + st('M122 130 L30 300 M88 130 L-10 226 M180 128 L240 300 M216 126 L310 236', F.orange, 6) + [[24, 160], [60, 156], [100, 160], [204, 158], [244, 154], [280, 158], [30, 204], [76, 208], [226, 206], [274, 204], [26, 258], [74, 264], [232, 262], [278, 256]].map(([x, y]) => ci(x, y, 6, F.orange, 0) + ci(x + 12, y + 7, 6, F.orange, 0) + ci(x - 9, y + 9, 6, F.orange, 0)).join('')
  + ror('M150 310 V150', F.blad, 9) + ror('M150 226 C168 214 188 200 196 184 M150 214 C132 202 114 188 106 172', F.blad, 7) + sh('M150 292 C116 292 92 272 86 250 C120 244 146 262 150 292Z', F.tall, 7) + sh('M150 278 C180 280 208 262 214 240 C182 234 156 250 150 278Z', F.tall, 7)
  + [[106, 162, .9], [196, 172, .9], [118, 126, 1.05], [184, 128, 1.05], [150, 150, 1.05], [132, 92, 1.05], [172, 92, 1.05], [152, 114, 1]].map((q) => rapsblom(...q)).join('') + [[152, 58], [138, 66], [166, 66]].map(([x, y]) => el(x, y, 8, 11, F.blad, 6)).join(''));

const linblad = (x, y, r, l = 46) => at(x, y, 1, sh(`M0 0 C-8 ${-l * .4} -6 ${-l * .8} 0 ${-l} C6 ${-l * .8} 8 ${-l * .4} 0 0Z`, F.blad, 6), r);
const linblomma = ror('M150 294 C152 250 150 210 146 160', F.blad, 7) + ror('M151 236 C176 222 206 204 226 176', F.blad, 6) + ror('M150 262 C126 250 92 238 72 214', F.blad, 6) + linblad(151, 286, -52) + linblad(151, 280, 48) + linblad(152, 226, -40) + linblad(178, 218, 88, 40) + linblad(112, 246, -88, 38) + linblad(112, 244, 6, 36)
  + at(232, 162, 1, ci(0, 0, 20, F.ljus, 7) + st('M0 -20 V-32 M-10 -14 Q0 -4 10 -14 M0 -12 V18', INK, 5) + sh('M-20 8 Q-14 26 0 24 Q14 26 20 8 Q8 16 0 12 Q-8 16 -20 8Z', F.blad, 5), 26) + at(62, 198, 1, sh('M0 -36 C14 -26 16 -6 8 6 H-8 C-16 -6 -14 -26 0 -36Z', F.sjo, 6) + sh('M-13 -4 Q0 8 13 -4 Q12 16 0 18 Q-12 16 -13 -4Z', F.blad, 6), -26)
  + at(142, 104, 1, varv(5, (v) => at(0, 0, 1, sh('M0 4 C-16 -14 -52 -48 -42 -76 C-34 -96 -10 -90 0 -96 C10 -90 34 -96 42 -76 C52 -48 16 -14 0 4Z', F.sjo) + st('M0 -26 V-78 M-6 -28 L-24 -68 M6 -28 L24 -68', F.natt, 4.5), v)) + ci(0, 0, 17, VIT, 6) + varv(5, (v) => at(0, 0, 1, st('M0 -4 V-22', INK, 4) + ci(0, -25, 6, F.natt, 0), v), 36) + ci(0, 0, 7, F.sol, 4));

const KANT = 'M-6 226 C40 214 58 176 104 172 C152 168 166 128 210 122 C250 118 268 88 306 78';
const strandkant = tavla('o23sk', blek(himmel(F.sjo) + st('M30 40 q14 -14 28 0 q14 14 28 0 M120 34 q14 -14 28 0 q14 14 28 0 M24 108 q14 -14 28 0 q14 14 28 0', F.is, 7) + fl(`${KANT} V306 H-6Z`, F.ljus) + [[60, 270], [150, 236], [236, 268], [270, 180], [196, 214], [110, 282]].map(([x, y]) => ci(x, y, 5, F.bark, 0)).join(''))
  + st(KANT, F.sjo, 104) + fl(`${KANT} V306 H-6Z`, F.ljus) + st('M-6 252 C48 240 68 202 112 198 C160 194 176 154 218 148 C258 144 276 114 306 104', F.tra, 44) + blek(fl('M-6 274 C48 262 76 226 118 220 C168 216 184 176 226 170 C264 166 280 138 306 126 V306 H-6Z', F.ljus)) + st(KANT, INK, 45) + st(KANT, VIT, 31) + st('M-6 196 C34 184 46 150 92 144 C138 138 152 100 196 94 C236 88 254 62 306 48', F.is, 8)
  + [[20, 214], [58, 190], [106, 172], [150, 152], [190, 126], [240, 112], [280, 90]].map(([x, y], i) => ci(x, y, i % 2 ? 5 : 7, F.is, 0)).join('') + at(146, 216, 1.1, sh('M0 18 C-20 14 -28 -4 -22 -16 Q-12 -26 0 -24 Q12 -26 22 -16 C28 -4 20 14 0 18Z', F.ros, 6) + st('M0 14 V-18 M-4 12 L-14 -12 M4 12 L14 -12', INK, 4), -20) + at(238, 178, 1, K.kort(sh('M0 -24 L7 -8 L24 -7 L11 5 L15 22 L0 13 L-15 22 L-11 5 L-24 -7 L-7 -8Z', F.orange, 6)), 12));

// ---- metals, fire, forces
const KLIMP = 'M34 178 L30 140 L54 118 L58 86 L94 72 L118 40 L156 52 L188 42 L214 70 L210 96 L250 108 L272 146 L254 178 L262 206 L222 232 L176 226 L138 242 L98 224 L58 222Z';
const guldklimp = [[26, 250, 22, F.gra], [70, 262, 24, F.brun], [118, 262, 24, F.stal], [168, 264, 24, F.gra], [218, 262, 24, F.brun], [266, 252, 22, F.gra], [46, 226, 18, F.brun], [250, 228, 18, F.stal]].map(([x, y, r, c]) => el(x, y, r, r * .78, c, 7)).join('') + fl(KLIMP, F.sol) + fl('M54 118 L94 132 L82 172 L34 178 L30 140Z M118 40 L156 52 L150 92 L94 72Z M210 96 L250 108 L272 146 L222 154 L190 126Z M138 242 L98 224 L122 190 L170 192 L176 226Z', F.orange) + fl('M94 72 L150 92 L138 132 L94 132 L54 118 L58 86Z', F.gradde, .75)
  + st('M54 118 L94 132 L82 172 L34 178 M94 132 L138 132 L150 92 L94 72 M150 92 L156 52 M138 132 L190 126 L210 96 M190 126 L222 154 L272 146 M222 154 L214 196 L170 192 L122 190 L82 172 M122 190 L98 224 M170 192 L176 226 M214 196 L262 206', INK, 5) + sh(KLIMP, 'none') + glimt(50, 46, 30) + glimt(248, 62, 24) + glimt(160, 158, 17);

const KOPP = F.rav;
// the metal itself: a coil of wire and a stack of pipes, open at the end
const kopror = (x, y) => { const d = [176, -44], q = (a, b) => `${x + a} ${y + b}`; return sh(`M${q(-6, -27)} L${q(d[0] - 6, d[1] - 27)} Q${q(d[0] + 26, d[1] - 14)} ${q(d[0] + 8, d[1] + 27)} L${q(8, 27)}Z`, KOPP) + fl(`M${q(16, 8)} L${q(d[0] + 12, d[1] + 6)} L${q(d[0] + 7, d[1] + 22)} L${q(10, 23)}Z`, F.bark) + st(`M${q(28, -21)} L${q(d[0] - 10, d[1] - 12)}`, F.gradde, 7) + el(x, y, 25, 28, KOPP) + el(x, y, 13, 15, INK, 0); };
const koppar = [84, 68, 52].map((r) => `<circle cx="112" cy="102" r="${r}" fill="none" stroke="${INK}" stroke-width="23"/><circle cx="112" cy="102" r="${r}" fill="none" stroke="${KOPP}" stroke-width="11"/>`).join('') + [84, 68, 52].map((r) => st(`M${112 - r * .87} ${102 - r * .5} Q${112 - r * .6} ${102 - r * .96} ${112 - r * .1} ${102 - r}`, F.gradde, 5) + st(`M${112 + r} 106 Q${112 + r} ${102 + r * .5} ${112 + r * .7} ${102 + r * .71}`, F.bark, 7)).join('')
  + [38, 158].map((v) => at(112, 102, 1, rr(38, -8, 60, 16, 5, F.stal, 6), v - 90)).join('') + kopror(48, 256) + kopror(108, 256) + kopror(78, 208) + glimt(238, 60, 30) + glimt(276, 118, 17);

const vedbit = (x, y, l, r) => at(x, y, 1, rr(-l / 2, -13, l, 26, 9, INK, 6) + st(`M${-l / 2 + 14} -3 H${l / 2 - 30} M${-l / 2 + 26} 5 H${l / 2 - 40}`, F.gra, 4) + el(l / 2 - 5, 0, 7, 12, F.brun, 5), r);
const aska_eld = st('M158 148 C130 126 188 104 158 78 C138 58 168 42 162 20', INK, 19) + st('M158 148 C130 126 188 104 158 78 C138 58 168 42 162 20', F.stal, 7) + [[20, 250, 20], [280, 250, 20], [48, 226, 19], [252, 226, 19]].map(([x, y, r]) => el(x, y, r, r * .76, F.ljus, 7)).join('')
  + sh('M26 262 C36 222 66 210 90 186 C112 166 130 158 156 158 C184 158 204 174 220 190 C244 212 266 226 274 262Z', F.gra) + fl('M78 206 C104 176 130 164 156 164 C182 164 206 182 226 204 C206 200 192 216 168 206 C146 218 120 198 78 206Z', F.stal) + vedbit(78, 242, 74, -16) + vedbit(222, 238, 70, 20)
  + [[134, 240, 6], [160, 250, 5], [172, 236, 5], [116, 256, 5], [186, 256, 5], [146, 262, 4]].map(([x, y, r]) => ci(x, y, r, F.stal, 0)).join('') + [[38, 274, 21], [84, 280, 22], [132, 283, 22], [180, 283, 22], [226, 280, 22], [266, 273, 20]].map(([x, y, r]) => el(x, y, r, r * .72, F.ljus, 7)).join('');

const hinken = (x, c, i = '') => at(x, 0, 1, st('M-52 66 C-50 2 50 2 52 66', INK, 17) + st('M-52 66 C-50 2 50 2 52 66', c, 5) + sh('M-58 66 H58 L46 182 H-46Z', c) + i + el(0, 66, 58, 15, c) + el(0, 68, 45, 8, INK, 0) + st('M-58 66 L-46 182 H46 L58 66'));
const spik = (x, y, c, i = '') => at(x, y, 1, sh('M-50 -9 H46 L66 0 L46 9 H-50Z', c, 7) + i + rr(-64, -21, 15, 42, 5, c, 7));
const rost = hinken(78, F.stal, st('M-34 92 L-28 160', VIT, 9) + st('M-52 102 H52', INK, 5)) + glimt(28, 30, 20) + spik(78, 242, F.stal, st('M-34 -2 H18', VIT, 5))
  + hinken(218, F.bark, fl('M-56 84 Q-36 78 -30 98 Q-12 92 -14 114 Q-34 124 -51 112Z M4 80 Q28 76 50 92 L46 120 Q24 126 20 106 Q2 102 4 80Z M-30 140 Q-12 130 0 146 Q18 138 34 154 L46 182 H-46 Q-40 160 -30 140Z', F.rav) + sh('M-22 126 q8 -8 16 0 q8 8 0 14 q-10 6 -16 -2Z M20 142 q8 -6 12 2 q2 8 -6 10 q-8 -2 -6 -12Z', INK, 3) + [[-40, 134], [8, 122], [38, 134], [-8, 100]].map(([x, y]) => ci(x, y, 4.5, F.brun, 0)).join('')) + spik(218, 242, F.bark, fl('M-46 -6 H-18 Q-12 2 -24 6 H-46Z M4 -6 H30 Q34 4 22 6 H6 Q0 0 4 -6Z', F.rav) + ci(-8, 0, 3.5, F.brun, 0) + ci(42, 0, 3.5, F.brun, 0))
  + [[176, 278], [204, 284], [236, 276], [256, 284]].map(([x, y]) => ci(x, y, 5, F.rav, 0)).join('');

const falt = (a, b) => [-1, 1].map((d) => `<path d="M${150 - 66} ${150 + d * 24} C${150 - 66 - a} ${150 + d * (24 + b)} ${150 + 66 + a} ${150 + d * (24 + b)} ${150 + 66} ${150 + d * 24}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-dasharray="11 13"/>`).join('');
const magnetfalt = falt(-30, 42) + falt(22, 86) + falt(76, 126) + falt(130, 162) + `<path d="M58 150 H8 M58 138 Q34 132 12 108 M58 162 Q34 168 12 192 M242 150 H292 M242 138 Q266 132 288 108 M242 162 Q266 168 288 192" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-dasharray="11 13"/>`
  + rr(66, 122, 168, 56, 6, F.stal) + fl('M70 126 H150 V174 H70Z', F.rod) + fl('M150 126 H230 V174 H150Z', F.sjo) + st('M150 122 V178', INK, 6) + st('M84 138 H128 M166 138 H210', VIT, 7);

// a block of wood and a stone of the same size: which one floats?
const fragat = (x, y, s) => at(x, y, s, st('M-20 -18 Q-20 -44 3 -44 Q27 -43 26 -20 Q24 -4 2 2 V14', INK, 14) + ci(2, 36, 9, INK, 0));
const upp = (x, y, d) => ror(`M${x} ${y} V${y - d * 50} M${x - 20} ${y - d * 28} L${x} ${y - d * 50} L${x + 20} ${y - d * 28}`, F.sol, 10);
const flyta_eller_sjunka = golv(290) + sh('M22 88 H278 V264 Q278 284 258 284 H42 Q22 284 22 264Z', VIT) + rr(48, 100, 86, 62, 8, F.tra) + st('M62 118 H98 M108 118 H120 M62 136 H80 M92 136 H120', F.brun, 5) + fl('M26 138 q20.6 -10 41.3 0 t41.3 0 t41.3 0 t41.3 0 t41.3 0 t41.5 0 V262 Q274 280 256 280 H44 Q26 280 26 262Z', F.sjo, .6) + st('M26 138 q20.6 -10 41.3 0 t41.3 0 t41.3 0 t41.3 0 t41.3 0 t41.5 0', INK, 6)
  + sh('M166 280 C158 262 162 240 178 228 C194 216 222 216 236 226 C252 238 256 262 248 280Z', F.gra) + st('M182 246 Q188 236 200 232', F.stal, 8) + upp(91, 236, 1) + upp(207, 154, -1) + fragat(150, 46, .84) + st('M22 88 H278 V264 Q278 284 258 284 H42 Q22 284 22 264Z');

const SJU = [F.rod, F.orange, F.sol, F.blad, F.sjo, F.natt, F.lila];
const regnbagens_farger = `<defs><clipPath id="o23rb"><rect x="16" y="13" width="268" height="274" rx="26"/></clipPath></defs><g clip-path="url(#o23rb)">` + SJU.map((c, i) => fl(`M10 ${10 + i * 40} H290 V${52 + i * 40} H10Z`, c)).join('') + '</g>' + rr(14, 11, 272, 278, 28, 'none');

const regn = (l, h, w = 8) => st(l.map(([x, y]) => `M${x} ${y} L${x - h * .12} ${y + h}`).join(' '), F.is, w);
const skyfall = tavla('o23sf', himmel(F.gra) + regn([[20, 70], [44, 90], [68, 66], [92, 84], [116, 70], [138, 58], [22, 150], [46, 176], [70, 146], [94, 168], [118, 152], [34, 226], [82, 232]], 62) + rr(168, 150, 150, 140, 4, F.gradde) + K.fonster(212, 178, 54, 52, F.sol) + sh('M124 146 L184 84 H310 V146Z', F.rod) + st('M186 110 h22 M230 110 h22 M274 110 h22 M160 130 h22 M204 130 h22 M248 130 h22', INK, 5) + regn([[166, 64], [196, 74], [226, 62], [256, 76], [286, 64]], 52)
  + sh('M-10 -10 H310 V48 Q290 76 262 62 Q240 86 208 66 Q182 88 150 66 Q122 86 94 64 Q66 82 42 60 Q14 70 -10 46Z', F.natt) + sh('M114 152 C108 186 106 224 100 264 H156 C152 224 150 186 156 152Z', F.sjo) + st('M126 172 L118 244 M142 172 L138 244', VIT, 6) + sh('M182 160 C178 196 180 230 176 264 H196 C194 230 196 196 194 160Z M282 160 C278 196 280 230 276 264 H296 C294 230 296 196 294 160Z', F.sjo, 6) + rr(108, 142, 210, 20, 9, F.stal, 7)
  + fl('M-4 262 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V304 H-4Z', F.sjo) + st('M-4 262 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0', INK, 7) + st('M96 256 L80 234 M112 252 L104 226 M146 252 L154 226 M160 256 L176 236', INK, 14) + st('M96 256 L80 234 M112 252 L104 226 M146 252 L154 226 M160 256 L176 236', F.is, 6) + st('M24 280 h34 M88 284 h40 M186 280 h36 M248 284 h28', F.is, 6));

// ---- plants
const torrblad = (x, y, r, s = 1) => at(x, y, s, sh('M0 0 C-16 12 -22 26 -14 36 Q-18 46 -4 58 Q2 66 6 74 Q8 58 16 50 Q12 40 20 30 C20 14 10 4 0 0Z', F.tra, 6) + st('M2 10 Q-2 34 4 56', INK, 4), r);
const torrblom = (x, y, r, c, s = 1) => at(x, y, s, [-58, -30, 0, 30, 58].map((v, i) => at(0, 0, 1, sh('M0 0 C-18 14 -20 40 -10 52 Q-4 46 0 58 Q6 46 13 50 C20 38 16 12 0 0Z', c, 7) + st('M-2 20 Q0 32 -3 40', INK, 4), v)).join('') + sh('M-22 6 Q-20 -14 0 -18 Q20 -14 22 6 Q10 14 0 8 Q-12 14 -22 6Z', F.brun, 7), r);
const torkad_blomma = st('M150 24 V84', INK, 6) + ci(150, 20, 11, F.stal, 7) + st('M110 34 L146 100 M190 34 L154 100 M136 22 L148 100 M166 24 L152 100', INK, 15) + st('M110 34 L146 100 M190 34 L154 100 M136 22 L148 100 M166 24 L152 100', F.tra, 4) + st('M146 100 Q110 140 82 178 M154 100 Q190 140 218 178 M150 100 V196', INK, 17) + st('M146 100 Q110 140 82 178 M154 100 Q190 140 218 178 M150 100 V196', F.tra, 5)
  + torrblad(114, 136, 74, .8) + torrblad(186, 136, -74, .8) + torrblad(150, 148, 34, .75) + rr(130, 88, 40, 22, 8, F.gradde, 7) + st('M132 99 H168', INK, 4) + st('M134 106 Q112 120 104 110 M166 106 Q188 120 196 110', INK, 5) + torrblom(76, 184, 28, F.ros) + torrblom(224, 184, -28, F.ros) + torrblom(150, 206, 0, F.ljus, 1.12);

const klov = (v) => at(0, 0, 1, sh('M0 0 C-34 -16 -66 -52 -58 -88 C-50 -118 -16 -118 0 -96 C16 -118 50 -118 58 -88 C66 -52 34 -16 0 0Z', F.blad) + st('M-34 -74 Q-14 -46 0 -40 Q14 -46 34 -74', F.is, 9) + st('M0 -10 V-34', INK, 5), v);
const fyrklover = ror('M150 126 C160 180 184 236 226 284', F.tall, 10) + at(150, 126, 1, varv(4, klov, 45));

const grasstra = blek([[34, -20, 70], [62, -8, 92], [92, 6, 62], [206, -6, 68], [236, 8, 92], [264, 18, 64], [120, -4, 76], [182, 4, 80]].map(([x, d, h]) => sh(`M${x - 13} 284 Q${x - 8 + d * .3} ${284 - h * .6} ${x + d} ${284 - h} Q${x + 12 + d * .2} ${284 - h * .5} ${x + 13} 284Z`, F.tall)).join(''))
  + sh('M138 286 C132 190 132 62 236 16 C188 74 166 170 164 286Z', F.blad) + st('M151 276 C148 196 156 112 194 62', F.tall, 6) + blek(golv(286));

const KOL = 'M36 262 L20 222 L38 196 L30 158 L62 134 L70 96 L112 92 L132 62 L176 74 L206 62 L232 96 L228 124 L264 144 L262 186 L284 214 L264 262Z';
const kolbit = golv(270) + sh(KOL, INK) + fl('M76 104 L114 98 L128 122 L92 146 L70 138Z', F.gra) + fl('M140 72 L174 82 L168 104 L136 102Z', F.gra, .75) + fl('M36 164 L62 144 L72 168 L46 190Z', F.gra, .55) + fl('M236 134 L256 148 L254 180 L228 168Z', F.gra, .55) + st('M92 146 L108 190 L72 214 M128 122 L176 136 L168 104 M176 136 L186 184 L108 190 M186 184 L228 168 M186 184 L206 224 L262 196 M206 224 L198 258 M108 190 L128 232 L118 260 M46 190 L72 214 L60 258', F.gra, 4) + st('M84 112 L104 108', VIT, 7)
  + [[18, 266, 9], [290, 264, 7], [150, 284, 8], [90, 286, 6], [214, 286, 9]].map(([x, y, r]) => sh(`M${x - r} ${y + r * .5} L${x - r * .4} ${y - r * .7} L${x + r * .7} ${y - r * .6} L${x + r} ${y + r * .5}Z`, INK, 4)).join('');

const alla = { cell, bakterie, virus, dna, blodkropp, tundra, stenmur, kastanjetrad, kaprifol, ragfalt, rapsfalt, linblomma, strandkant, guldklimp, koppar, aska_eld, rost, magnetfalt, flyta_eller_sjunka, regnbagens_farger, skyfall, torkad_blomma, fyrklover, grasstra, kolbit };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { kastanjetrad: [-2, 4], kaprifol: [8, -15, .95], linblomma: [12, 6, .94], guldklimp: [9, 5, .97], koppar: [-4, 8, .97], aska_eld: [12, 6, .92], rost: [4, 3], magnetfalt: [8, 8, .95], torkad_blomma: [-5, 5, 1.04], fyrklover: [1, -4], grasstra: [3, 0], kolbit: [2, -20, .97] };
export const B = lagg(alla, plats);
