// What the wild ones do: small creatures, the forest, warm countries and the sea – the animal of the bank, caught in the middle
// of what it does. Dotted arcs show the way of a jump; there are never arrows.
import * as K from './kit.mjs';
import { blek } from './delar.mjs';
import { hel, lem, oga, ogon, rosig, kind, glad, nos, SKALLE, djur, slang, rund, gras, lov, vitoga, par } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D55 } from './55-djur4.mjs';
import { B as D73 } from './73-djur6.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, ljud, blund, gap, prick, kula, streck } from './207-djurgor1.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a';
const golvet = golv(282), yta = (y, x = 0) => `M${x} ${y} ` + 'q18.75 -14 37.5 0 t37.5 0 t37.5 0 t37.5 0 t37.5 0 t37.5 0 t37.5 0 t37.5 0'; // the surface of the water
const vatten = (y, c = F.sjo) => fl(yta(y) + ' V300 H0Z', c) + st(yta(y), INK, 7), himmel = (c = F.is) => fl('M0 0 H300 V300 H0Z', c);
const bana = (l, c = INK) => l.map(([x, y]) => ci(x, y, 4.5, c, 0)).join('');                                              // the way of a jump, dot by dot
const baga = (x1, y1, x2, y2, h, n, fran = 0, till = 1) => bana(Array.from({ length: n }, (_, i) => { const t = fran + (till - fran) * i / (n - 1); return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - 4 * h * t * (1 - t)]; }));
const plask = (x, y, s = 1) => at(x, y, s, sh('M-44 8 Q-54 -14 -46 -34 Q-32 -24 -24 -8 Q-22 -34 -6 -50 Q4 -34 6 -10 Q18 -30 36 -36 Q42 -14 32 8 Q0 16 -44 8Z', F.is, 7)); // where something breaks the surface
// Rings across a tube of slang: its points come as one side forwards and the other side back
const ringar = (d, l, c, b = 4) => { const p = d.slice(1, -1).split(' L'), n = p.length / 2; return l.map((i) => fl('M' + [...p.slice(i, i + b + 1), ...p.slice(2 * n - 1 - i - b, 2 * n - i)].join(' L') + 'Z', c)).join(''); };

// ---- drawn as in the other animal files (copied where they are not exported)
const myran = (x, y, i) => at(x, y, 1, st('M-8 6 L-24 24 L-28 44 M0 8 L-4 26 L0 44 M8 6 L22 22 L28 44', INK, 7) + el(-30, -2, 21, 16, F.brun, 7, -10) + el(0, 0, 13, 11, F.brun, 7) + st('M30 -22 L22 -40 M40 -22 L44 -42', INK, 5) + at(28, -64, 1, sh(i % 2 ? 'M-34 18 C-48 -8 -30 -40 0 -46 L10 -34 L26 -40 C44 -14 36 14 12 26 Q-14 34 -34 18Z' : 'M-38 20 C-40 -14 -12 -44 26 -44 L22 -26 L38 -18 C34 10 10 30 -18 28Z', F.blad, 7) + st('M-26 14 C-10 4 8 -12 20 -30 M-6 0 L-10 -18 M6 -10 L24 -10', F.tall, 5)) + ci(32, -8, 19, F.brun, 7) + ci(37, -11, 7.5, VIT, 0) + ci(39, -11, 4.5, INK, 0) + st('M34 2 Q40 4 45 -1', F.tra, 4.5));
const SPIN = (() => { const s = 'M-22 -4 Q-40 -20 -46 2 M-22 6 Q-42 0 -44 20 M22 -4 Q40 -20 46 2 M22 6 Q42 0 44 20 M-16 16 Q-32 18 -30 34 M16 16 Q32 18 30 34'; return st(s, INK, 7) + ci(0, 0, 25, F.lila, 7) + ci(-9, -3, 8.5, VIT, 0) + ci(9, -3, 8.5, VIT, 0) + oga(-8, -3, .5) + oga(8, -3, .5) + st('M-6 10 Q0 15 6 10', INK, 4.5); })();
const krabbben = st('M88 206 Q50 200 34 222 M92 224 Q58 226 44 252 M104 238 Q80 248 72 274', INK, 21) + st('M88 206 Q50 200 34 222 M92 224 Q58 226 44 252 M104 238 Q80 248 72 274', F.rav, 7);
const klo = ror('M88 176 C52 172 40 150 48 128', F.rod, 15) + sh('M46 134 C14 124 6 84 26 56 C34 44 46 38 56 38 L54 78 L84 50 C96 70 94 112 72 128 Q60 138 46 134Z', F.rod);
const baverkropp = hel(F.gra, slang([[92, 240, 16], [60, 246, 26], [32, 226, 29], [22, 190, 24], [26, 166, 14]])) + st('M24 172 L48 208 M8 192 L42 236 M12 218 L38 250 M50 186 L10 216 M58 208 L22 240 M70 222 L46 256', INK, 5)
  + hel(F.brun, 'M74 226 C70 176 96 150 138 150 C182 150 202 182 198 226 C196 262 178 270 138 270 C96 270 78 258 74 226Z') + el(140, 220, 34, 38, F.tra, 0) + sh('M86 278 Q82 260 102 258 H126 Q138 264 134 278Z M150 278 Q146 262 160 258 H184 Q200 262 196 278Z', F.gra, 7)
  + at(138, 100, 1, ci(-54, -46, 15, F.brun) + ci(54, -46, 15, F.brun) + sh(SKALLE, F.brun) + sh('M-15 40 H15 V70 Q8 76 0 70 Q-8 76 -15 70Z', VIT, 6) + st('M0 44 V68', INK, 5) + fl('M0 14 C24 4 54 14 52 34 C46 50 24 50 0 44 C-24 50 -46 50 -52 34 C-54 14 -24 4 0 14Z', F.tra) + st('M-34 40 Q-16 52 0 40 Q16 52 34 40', INK, 6) + ogon(0, -8, 32) + kind(0, 18, 58) + at(0, 17, 1.6, nos(0, 0))) + ror('M96 184 C92 200 100 210 112 212', F.brun, 16) + ror('M184 182 C202 188 214 184 226 172', F.brun, 16) + ci(230, 170, 11, F.gra, 7);
// the kangaroo of the bank in the air: the tail lifted, the long feet pushing off behind
const HOPP = hel(F.tra, slang([[120, 222, 30], [74, 230, 20], [32, 216, 13], [0, 194, 8]])) + hel(F.tra, slang([[176, 226, 26], [150, 262, 16], [140, 272, 13]]), slang([[138, 272, 13], [172, 296, 12], [200, 306, 10]]), rund(201, 306, 11)) + hel(F.tra, slang([[172, 96, 24], [170, 136, 32], [152, 190, 50], [142, 220, 52]]), rund(140, 220, 50), slang([[138, 236, 34], [104, 268, 17], [94, 276, 14]]), slang([[92, 276, 14], [122, 304, 13], [150, 318, 11]]), rund(151, 318, 12)) + fl('M196 124 C210 160 208 220 176 240 C154 240 148 200 162 164 C170 144 180 132 196 124Z', F.gradde)
  + st('M96 214 C104 180 144 182 154 212 C160 232 150 246 144 250', INK, 7)
  + sh('M172 176 L164 152 Q176 148 184 164Z M212 176 L222 152 Q210 148 202 164Z', F.tra, 6) + sh('M192 160 C214 160 222 176 220 190 C218 208 206 216 192 216 C178 216 166 208 164 190 C162 176 172 160 192 160Z', F.tra, 7) + oga(182, 184, .62) + oga(203, 184, .62) + el(193, 196, 6, 4.5, INK, 0) + st('M187 204 Q193 208 199 204', INK, 4.5) + sh('M158 206 Q190 218 222 202 C224 232 204 246 182 246 C164 244 156 226 158 206Z', F.ljus)
  + ror('M190 132 C214 142 232 146 240 162', F.tra, 14) + ror('M160 132 C150 156 156 170 150 182', F.tra, 14)
  + at(186, 72, 1, par(sh('M14 -30 C10 -58 24 -66 38 -66 C50 -52 48 -34 38 -18Z', F.tra) + fl('M23 -32 C20 -48 28 -56 35 -57 C41 -47 40 -36 34 -24Z', F.rosa)) + sh('M0 -40 C34 -40 50 -22 48 2 C46 20 36 26 32 38 Q24 54 0 54 Q-24 54 -32 38 C-36 26 -46 20 -48 2 C-50 -22 -34 -40 0 -40Z', F.tra) + el(0, 36, 24, 15, F.gradde, 0) + ogon(0, 0, 27, .95) + kind(0, 20, 34) + at(0, 28, 1.2, nos(0, 0)) + glad(0, 40, 10));
const KAM = D73.kameleont.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '').replace(/^(<path[^>]*>){2}/, '').replace(/^<g[^>]*><g[^>]*>(<path[^>]*>){2}<\/g><\/g>/, '');
const DELF = D30.delfin.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '').replace(/^(<g transform.*?<\/g>)+/, '').replace(/<path d="M16 244[^>]*>$/, '');
const VAL = 'M62 250 C54 150 96 52 196 38 C250 32 284 62 276 96 C262 136 214 168 200 250Z';
const klippval = sh(VAL, F.sjo) + klipp('val', VAL, fl('M290 82 C244 96 172 112 150 170 C140 200 142 230 146 262 H300Z', VIT) + st('M290 82 C244 96 172 112 150 170 C140 200 142 230 146 262', INK, 6) + st('M272 104 C226 116 184 140 172 190 C168 210 168 230 170 250 M258 126 C220 144 200 170 194 200', INK, 5)) + st(VAL, INK, 8)
  + oga(206, 78, 1.15) + rosig(186, 100) + sh('M114 164 C84 170 60 190 50 216 C82 222 118 208 138 184Z', F.sjo);

const klon = (x, y, v, s = 1, d = 1) => at(x, y, 1, `<g transform="scale(${d * s} ${s})">` + sh('M-14 14 C-44 2 -50 -40 -28 -66 C-20 -76 -8 -82 2 -80 L0 -42 L30 -66 C40 -46 38 -4 16 10 Q2 20 -14 14Z', F.rod) + '</g>', v);

// ---- small ones
const spindeln = (x, y, s) => zoom(x, y, s, SPIN);
const spindeln_spinner_nat = (() => { const c = [136, 142], n = 10, v = (i) => (i * 36 + 18) * Math.PI / 180, q = (i, r) => [c[0] + Math.cos(v(i)) * r, c[1] + Math.sin(v(i)) * r].map((z) => +z.toFixed(1));
  const ring = (r, a, b) => 'M' + q(a, r).join(' ') + Array.from({ length: b - a }, (_, k) => { const i = a + k; return ` Q${q(i + .5, r * .8).join(' ')} ${q(i + 1, r).join(' ')}`; }).join('');
  return ror('M18 16 C26 100 10 210 20 288', F.brun, 13) + ror('M14 20 C100 10 200 26 288 14', F.brun, 13)
    + st([116, 128, 112, 118, 124, 116, 140, 126, 138, 134].map((r, i) => `M${c.join(' ')} L${q(i, r).join(' ')}`).join(' '), F.gra, 6) + st([ring(26, 0, 10), ring(52, 0, 10), ring(78, 2, 10), ring(104, 2, 9)].join(' '), F.gra, 6) + st(`M${q(2, 104).join(' ')} Q190 240 212 226`, INK, 6) + spindeln(226, 208, 1.5); })();

const biet_samlar_nektar = ror('M196 232 C194 252 200 272 196 292', F.blad, 10) + sh('M200 278 C214 252 246 248 270 256 C262 280 232 292 200 278Z', F.blad, 7)
  + [-90, -52, -14, 24, 62, 100, 138, 176, 214].map((a) => at(196, 196, 1, `<g transform="scale(1 .74)">` + sh('M22 -12 C40 -34 84 -34 92 0 C84 34 40 34 22 12Z', F.ros) + '</g>', 0).replace('<path', `<path transform="rotate(${a})"`)).join('') + el(196, 192, 40, 27, F.sol) + prick([[176, 192], [190, 204], [206, 184], [214, 200], [196, 190], [184, 180], [204, 208]], F.orange, 4.5)
  + at(-22, -14, 1, at(0, 0, 1, st('M92 178 L84 196 M116 184 L112 204 M140 184 L142 202', INK, 9) + kula([[82, 200, 10], [111, 208, 11], [143, 206, 9]], F.sol), 0) + zoom(8, 26, .64, D30.bi), 14) + st('M168 164 Q184 170 190 184', INK, 7) + kula([[250, 126, 6], [272, 150, 5], [238, 104, 4]], F.sol, 5);

const myrorna_bar = golv(262, 8, 292) + [[54, 0], [148, 1], [244, 0]].map(([x, i]) => myran(x, 214, i)).join('') + gras([[104, 262], [200, 262]]);

const fjarilen_landar = at(-16, 0, 1, ror('M206 224 V290', F.blad, 10) + sh('M202 284 C190 258 164 250 138 256 C146 280 172 294 202 284Z', F.blad, 7) + [[128, 214, -14], [160, 232, 8], [206, 240, 0], [252, 232, -8], [284, 214, 14]].map(([x, y, r]) => el(x, y, 27, 18, F.lila, 8, r)).join('') + el(206, 212, 62, 22, F.lila) + el(206, 206, 38, 14, F.sol)
  + st('M176 176 L172 200 M194 178 L196 202 M214 174 L222 200', INK, 7)
  + sh('M190 150 C206 110 236 60 270 48 C290 60 288 112 262 140 C246 156 214 164 190 156Z', F.sol) + sh('M186 154 C150 128 118 72 126 28 C160 14 206 54 214 96 C218 122 206 146 186 154Z', F.rav) + ci(156, 62, 17, F.sol, 6) + ci(182, 104, 11, F.sol, 6)
  + st('M244 146 C254 128 268 122 282 126 M252 152 C264 142 276 142 288 148', INK, 0) + ror('M150 174 L214 162', F.brun, 18) + st('M168 160 L172 182 M186 158 L190 178', INK, 6) + st('M238 136 C240 116 252 108 266 108 M250 142 C258 126 270 122 284 126', INK, 7) + ci(268, 108, 6, INK, 0) + ci(286, 127, 6, INK, 0) + ci(236, 158, 26, F.ljus) + oga(243, 154, .95) + st('M246 170 Q252 172 256 166', INK, 5)
  + bana([[28, 40], [36, 64], [48, 88], [64, 110], [82, 130], [104, 148], [128, 162]]));

const larven_ater = ror('M8 266 C90 250 200 276 292 256', F.brun, 13) + ror('M268 256 C290 214 292 180 276 142', F.blad, 9)
  + sh('M276 20 C298 66 300 144 278 196 Q262 216 244 220 Q250 202 236 194 Q242 172 222 164 Q226 148 208 138 Q222 128 212 112 Q232 104 224 86 Q246 82 242 60 Q262 54 276 20Z', F.tall) + st('M274 54 C280 100 280 150 262 196 M278 96 L254 100 M280 138 L250 148', INK, 6)
  + [[30, 210], [62, 194], [96, 186], [130, 194]].map(([x, y]) => ror(`M${x} ${y + 24} V${y + 50}`, F.sol, 9)).join('') + [[28, 212, 24], [60, 194, 28], [96, 184, 31], [130, 196, 30]].map(([x, y, r], i) => ci(x, y, r, i % 2 ? F.sol : F.blad) + ci(x, y + 2, 7, i % 2 ? F.blad : F.sol, 0)).join('')
  + st('M146 104 C140 84 132 74 120 70 M180 102 C182 80 190 70 200 68', INK, 7) + ci(119, 69, 7, INK, 0) + ci(202, 67, 7, INK, 0) + ci(164, 152, 50, F.blad) + ogon(166, 138, 19, 1) + rosig(136, 162) + sh('M168 164 Q190 158 212 146 Q216 178 192 186 Q172 186 168 164Z', MUN, 6) + kula([[214, 214, 6], [198, 230, 5], [226, 236, 5]], F.tall, 5);

const maskkropp = slang([[56, 214, 17], [60, 180, 18], [82, 136, 19], [122, 116, 20], [160, 136, 20], [176, 176, 20], [208, 192, 20], [246, 176, 21]]);
const masken_kryper = sh('M8 208 H292 V262 Q292 280 274 280 H26 Q8 280 8 262Z', F.brun) + sh('M8 208 Q8 194 24 194 H276 Q292 194 292 208 L292 216 H8Z', F.blad, 7) + kula([[120, 246, 9], [206, 254, 7], [262, 240, 10], [160, 262, 6]], F.bark, 5) + gras([[116, 192], [282, 192]])
  + el(58, 206, 40, 13, INK, 0) + hel(F.ros, maskkropp, rund(246, 176, 21)) + ringar(maskkropp, [38], F.rosa, 9) + st('M42 178 Q58 188 76 182 M54 150 Q72 158 84 146 M84 122 Q94 134 104 128', INK, 0)
  + st('M43 186 Q60 194 78 186 M52 156 Q72 168 88 154 M80 124 Q92 142 106 138 M146 114 Q150 134 138 142 M180 144 Q168 160 156 156 M188 208 Q196 192 188 178 M214 212 Q220 194 212 176', INK, 5) + sh('M22 216 Q28 200 44 208 Q58 216 74 208 Q90 200 96 216Z', F.brun, 6) + fl('M20 217 H98 V224 H20Z', F.brun)
  + oga(240, 166, .85) + oga(259, 170, .85) + st('M240 186 Q250 192 258 186', INK, 6) + streck('M128 76 Q150 78 166 90 M196 146 Q206 154 220 150');

const nackros = (x, y, w = 50) => sh(`M${x - w} ${y} C${x - w} ${y - 20} ${x + w} ${y - 20} ${x + w} ${y} C${x + w} ${y + 20} ${x - w} ${y + 20} ${x - w} ${y}Z`, F.tall, 7) + st(`M${x} ${y + 2} L${x + w * .7} ${y - 6} M${x} ${y + 2} L${x - w * .6} ${y + 4}`, F.blad, 5);
const grodan_hoppar = sh('M8 238 q15.8 -12 31.6 0 t31.6 0 t31.6 0 t31.6 0 t31.6 0 t31.6 0 t31.6 0 t31.6 0 t31.6 0 V272 Q292 288 276 288 H24 Q8 288 8 272Z', F.sjo) + nackros(58, 240) + nackros(242, 240) + baga(54, 216, 252, 216, 160, 4, .02, .13) + baga(54, 216, 252, 216, 160, 7, .72, .98)
  + at(18, 2, .84, hel(F.tall, slang([[116, 128, 18], [72, 110, 12], [54, 146, 10], [22, 160, 9]]), rund(20, 161, 10)) + hel(F.tall, slang([[184, 126, 14], [224, 150, 10], [252, 148, 9]]), rund(254, 148, 10))
  + hel(F.blad, slang([[112, 132, 30], [150, 106, 34], [186, 84, 36]]), rund(112, 132, 30), slang([[118, 140, 22], [78, 146, 14], [66, 184, 11], [34, 204, 9]]), rund(32, 205, 11), slang([[172, 120, 16], [206, 162, 11], [236, 172, 9]]), rund(238, 173, 11), 'M168 52 C200 32 246 50 254 80 C256 110 220 124 192 116 C160 108 148 76 168 52Z', 'M170 42 a25 25 0 1 0 50 0 a25 25 0 1 0 -50 0Z')
  + fl('M130 154 C160 150 190 134 204 118 C184 118 164 112 150 116 C136 126 130 140 130 154Z', F.gradde) + ci(197, 42, 18, VIT, 0) + oga(199, 42, 1) + ci(246, 76, 3.6, INK, 0) + st('M252 88 Q226 104 200 92', INK, 7) + rosig(192, 80)) + streck('M36 74 L54 84 M64 52 L78 66');

const ormlinje = [[52, 206, 4], [78, 196, 9], [100, 160, 14], [126, 136, 16], [150, 160, 17], [168, 196, 18], [196, 206, 18], [214, 172, 19], [220, 134, 19], [240, 104, 19]];
const ormen_slingrar_sig = tavla('orm', himmel(F.ljus) + prick([[40, 50], [92, 34], [262, 250], [150, 262], [34, 262], [274, 170], [120, 82], [214, 30]], F.tra, 5) + st('M-10 262 C20 264 28 226 38 206 C50 184 68 186 78 208 C88 236 96 248 112 240', F.bark, 24) + st('M-10 262 C20 264 28 226 38 206 C50 184 68 186 78 208 C88 236 96 248 112 240', F.tra, 14),
  (() => { const k = slang(ormlinje); return at(62, 72, .8, hel(F.blad, k) + ringar(k, [16, 28, 40, 52, 64, 76, 88, 100, 112], F.sol) + sh('M238 34 C272 34 288 58 284 84 C280 108 262 120 236 120 C208 118 192 102 194 76 C196 50 212 34 238 34Z', F.blad) + oga(222, 74) + oga(258, 74) + rosig(214, 94) + rosig(266, 94) + glad(240, 92, 14) + st('M240 102 V122 M240 122 L231 133 M240 122 L249 133', INK, 13) + st('M240 102 V122 M240 122 L231 133 M240 122 L249 133', F.rod, 6)); })());

// ---- the forest
const MAN = 'M0 -80 ' + Array.from({ length: 13 }, (_, i) => { const v = (i + 1) / 13 * Math.PI * 2 - Math.PI / 2; return `A24 24 0 0 1 ${(Math.cos(v) * 84).toFixed(1)} ${(Math.sin(v) * 80).toFixed(1)}`; }).join(' ') + 'Z';
const lejonP = sh(MAN, F.bark) + ci(-26, -50, 17, F.sol) + gap('M18 0 L88 -34 L78 54 L6 46Z') + sh('M28 48 C34 22 62 20 72 44 L62 58 H32Z', F.ros, 5) + sh('M-14 40 Q28 62 66 50 Q88 50 80 68 Q40 88 -16 70Z', F.sol) + sh('M62 50 L70 30 L76 52Z', VIT, 4)
  + sh('M-46 20 C-52 -30 -20 -54 12 -52 C36 -52 52 -50 68 -54 Q96 -58 98 -36 Q96 -22 78 -16 L38 0 Q24 10 24 34 C8 56 -42 54 -46 20Z', F.sol) + fl('M56 -36 L86 -44 Q96 -42 92 -32 Q88 -24 76 -20 L46 -8 Q42 -26 56 -36Z', VIT) + sh('M66 -20 L74 4 L82 -26Z', VIT, 4) + sh('M80 -58 Q100 -62 102 -48 Q96 -38 84 -42Z', F.brun, 5) + oga(22, -20) + st('M2 -40 L38 -36', INK, 8);
const lejonet_ryter = at(-8, 32, .88, djur(F.sol, { bak: ror('M50 168 C14 172 12 130 28 112', F.sol, 11) + sh('M22 118 Q6 92 30 72 Q52 94 38 120Z', F.bark), hx: 178, hy: 118, h: at(0, 0, 1.02, lejonP, -8) })) + ljud(246, 112, -8, .84);

const bjornen_sover_i_ide = tavla('ide', himmel(F.is) + fl('M-10 120 Q150 60 310 120 V310 H-10Z', F.bark) + K.gran(150, 84, .52).replace('scale(0.52)', 'scale(.52)') + sh('M-10 112 C30 92 60 96 96 84 C130 70 180 72 210 86 C246 92 270 96 310 112 V146 C280 132 262 142 238 130 C214 136 196 116 166 124 C140 114 120 128 92 122 C64 134 40 128 -10 146Z', VIT)
  + sh('M-20 222 C10 210 24 182 56 160 C100 132 206 130 244 164 C284 196 286 262 262 286 Q150 306 40 288 C24 270 10 262 -20 262Z', F.tra) + st('M60 292 L98 282 M120 296 L152 288 M196 292 L228 284 M28 272 L50 280', F.sol, 8) + [[42, 34], [92, 54], [214, 30], [262, 62], [30, 80], [246, 18], [110, 20], [284, 34]].map(([x, y]) => ci(x, y, 5.5, VIT, 0)).join(''),
  at(8, -2, 1, K.spegla(sh('M46 236 C44 176 96 150 160 152 C226 154 262 190 258 232 C254 272 206 280 150 280 C92 280 48 276 46 236Z', F.brun) + st('M214 178 C240 196 242 226 226 246', INK, 7) + at(108, 212, .86, ci(-54, -48, 20, F.brun) + ci(54, -48, 20, F.brun) + ci(-54, -48, 8, F.tra, 0) + ci(54, -48, 8, F.tra, 0) + sh(SKALLE, F.brun) + el(0, 30, 36, 26, F.ljus, 6) + blund(-32, -4) + blund(32, -4) + st('M-9 42 Q0 48 9 42', INK, 6) + at(0, 20, 1.5, nos(0, 0)), -8) + ror('M210 262 C188 270 164 272 142 268', F.brun, 24))));

const notten = (x, y, r = 0, s = 1) => at(x, y, s, sh('M-16 -4 C-18 14 -8 24 0 30 C8 24 18 14 16 -4Z', F.ljus, 7) + sh('M-20 -4 C-20 -24 20 -24 20 -4 Q0 4 -20 -4Z', F.brun, 7) + st('M0 -20 V-27', INK, 7), r);
const ekorren_samlar_notter = golvet + sh('M210 8 C222 90 218 200 204 282 H294 V8Z', F.bark) + st('M236 26 V62 M276 34 V74 M240 236 V268 M274 226 V262', INK, 6) + el(254, 144, 36, 46, INK, 0) + [[238, 162, 10], [268, 164, -14], [252, 146, 4]].map((n) => notten(...n, .92)).join('') + st('M218 176 Q254 200 290 176', INK, 0)
  + at(-14, 38, .87, D30.ekorre.replace(/<g transform="translate\(15 4\) scale\(1\)[^>]*>/, '<g>').split('<path d="M182 210')[0] + [[178, 218, -12], [214, 218, 12], [196, 198, 0]].map((n) => notten(...n, 1)).join('') + ror('M146 196 Q150 226 180 232', F.bark, 13) + ror('M240 196 Q244 222 220 232', F.bark, 11) + '</g>') + [[186, 262, 70], [24, 262, -70]].map((n) => notten(...n, .8)).join('');

const ruta2 = (y, c) => rr(8, y, 284, 140, 16, c);
const bollen = (() => { const n = 20, t = Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, r = i % 2 ? 64 : 46; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; });
  return sh(`M${t.join(' L')}Z`, F.brun, 7) + st('M-34 -14 L-46 -22 M-22 -30 L-30 -42 M-4 -36 L-6 -50 M16 -34 L22 -46 M32 -20 L44 -28 M-38 6 L-52 8', F.ljus, 6) + sh('M-24 14 C-26 -8 8 -18 26 -2 C40 14 30 36 6 38 C-14 38 -22 30 -24 14Z', F.ljus, 7) + st('M-10 8 Q-4 14 2 8 M12 10 Q18 16 24 10', INK, 6) + ci(8, 20, 7, INK, 0) + sh('M-20 28 a9 8 0 1 0 18 2 M12 32 a9 8 0 1 0 18 -6', F.ljus, 6); })();
const igelkotten_rullar_ihop_sig = ruta2(6, VIT) + st('M30 132 H270', INK, 7) + zoom(56, -18, .62, D30.igelkott) + ruta2(154, F.is) + st('M30 280 H270', INK, 7) + at(150, 220, .92, bollen, -8) + streck('M64 196 Q52 220 64 246 M236 196 Q248 220 236 246');

const stockar = (l, c = F.bark) => l.map(([x1, y1, x2, y2]) => ror(`M${x1} ${y1} L${x2} ${y2}`, c, 12)).join('');
const bavern_bygger = sh('M196 196 q16 -12 32 0 t32 0 t32 0 V276 Q292 288 280 288 H196Z', F.sjo, 7) + sh('M216 194 C220 146 236 122 254 122 C274 122 288 148 292 194Z', F.brun, 7) + st('M230 184 L262 134 M246 188 L280 152 M224 164 L272 178', F.tra, 7) + golv(286, 8, 200)
  + stockar([[140, 276, 232, 270], [150, 252, 226, 256]]) + stockar([[144, 232, 220, 236]], F.tra) + stockar([[158, 212, 212, 216]]) + at(4, 56, .84, baverkropp.slice(0, baverkropp.lastIndexOf('<path d="M184 182'))) + ror('M126 226 L210 176', F.tra, 11) + ror('M178 194 L176 170', F.tra, 7) + lov(210, 176, -30, 1) + lov(176, 170, -70, .85) + ror('M152 206 Q160 214 166 204', F.brun, 14) + ci(166, 202, 11, F.gra, 7);

const HARHUV = D30.hare.slice(D30.hare.indexOf('<path d="M210 78')).replace(/<\/g>$/, '');
const haren_springer = tavla('hare', himmel() + fl('M0 190 Q90 168 190 184 T300 178 V300 H0Z', F.blad) + st('M0 190 Q90 168 190 184 T300 178', INK, 7) + K.solen(56, 56, 22) + gras([[60, 272], [150, 280], [250, 270]]),
  at(24, 58, .8, sh('M50 156 C28 150 20 130 30 118 C46 118 58 130 62 148Z', VIT) + hel(F.tra, slang([[84, 176, 22], [44, 196, 13], [4, 190, 10]]), rund(4, 190, 11), slang([[206, 166, 16], [256, 160, 11], [288, 146, 9]]), rund(289, 146, 10)) + hel(F.tra, slang([[74, 166, 32], [130, 152, 27], [200, 146, 32]]), rund(74, 166, 32), rund(200, 146, 32), slang([[80, 180, 27], [44, 214, 15], [2, 222, 11]]), rund(1, 222, 12), slang([[196, 164, 18], [246, 188, 12], [282, 186, 10]]), rund(283, 186, 11)) + st('M104 142 C132 150 128 188 96 200', INK, 6)
  + HARHUV) + streck('M24 130 H50 M20 156 H36'));

// ---- warm countries
const apan_klattrar = ror('M8 28 C90 14 210 34 292 18', F.brun, 14) + ror('M206 26 C222 90 194 160 210 220 C216 250 206 270 208 292', F.tall, 11) + lov(214, 74, -20, 1) + lov(202, 268, 150, .9) + lov(204, 196, -10, .9)
  + ror('M104 236 C54 250 22 218 34 186 C46 160 74 172 64 194', F.brun, 13) + ror('M146 214 L176 204 L204 238', F.brun, 21) + ror('M126 168 L166 150 L200 142', F.brun, 18)
  + hel(F.brun, 'M76 202 C76 166 98 144 126 144 C154 144 172 166 172 202 C172 238 152 254 124 254 C96 254 76 238 76 202Z') + el(132, 206, 25, 31, F.ljus, 0) + ror('M118 240 L156 268 L204 272', F.brun, 21) + ror('M150 160 C174 142 188 100 206 62', F.brun, 18) + ci(207, 56, 14, F.ljus, 7) + ci(203, 142, 14, F.ljus, 7) + el(207, 238, 17, 12, F.ljus, 7) + el(209, 272, 17, 12, F.ljus, 7)
  + at(106, 112, .8, D7.apa.slice(D7.apa.lastIndexOf('<ellipse', D7.apa.indexOf('<path d="M-24 -56') - 400)).replace(/<\/g><\/g>$/, '').replace(/^.*?(?=<ellipse cx="-74")/, ''), -8);

const elefanten_sprutar_vatten = el(150, 270, 136, 18, F.sjo) + at(-2, 62, .78, ror('M42 150 C24 160 24 186 26 200', F.gra, 6) + [98, 178].map((x) => hel(F.gra, lem(x, 190, 38, 264))).join('') + hel(F.gra, 'M34 168 C32 116 74 98 122 100 C174 102 214 120 214 172 C214 216 180 226 124 226 C70 226 36 216 34 168Z', lem(48, 180, 44, 266), lem(144, 180, 44, 266)) + st('M58 262 q6 -8 12 0 q6 -8 12 0 M154 262 q6 -8 12 0 q6 -8 12 0', INK, 5)
  + hel(F.gra, 'M144 96 C144 52 176 32 210 34 C246 36 268 62 266 98 C264 134 244 152 222 152 C180 158 144 136 144 96Z', slang([[232, 122, 26], [276, 116, 21], [308, 76, 17], [304, 26, 15], [266, 2, 13], [230, 8, 12]])) + st('M290 116 L278 96 M318 80 L296 70 M316 34 L294 34', INK, 5) + fl('M212 142 C214 166 232 178 250 172 C240 162 238 152 238 144Z', VIT) + st('M212 142 C214 166 232 178 250 172 C240 162 238 152 238 144', INK, 7) + blund(224, 84, 13) + rosig(206, 116)
  + sh('M184 66 C160 30 100 40 96 92 C94 134 124 164 152 148 C180 134 194 100 184 66Z', F.gra) + fl('M170 74 C152 54 116 62 114 94 C114 122 134 142 150 132 C168 122 178 96 170 74Z', F.rosa)) + st('M168 62 C136 42 96 52 78 92 M166 72 C144 62 124 66 112 84 M164 54 C120 20 62 40 42 96', INK, 0)
  + ror('M146 56 C112 16 60 32 42 84', F.is, 12) + [[124, 66, 1, 40], [92, 62, 1.1, 20], [66, 86, 1.1, 10], [36, 112, 1.2, 0], [18, 140, 1, 0]].map(([x, y, s, r]) => at(x, y, 1, K.droppe(0, 0, s), r)).join('');

const kangurun_hoppar = golv(286) + baga(18, 274, 288, 274, 96, 7, 0, .3) + baga(18, 274, 288, 274, 96, 9, .58, 1) + at(38, -14, .78, at(0, 0, 1, HOPP, 8));

const kameleonten_byter_farg = ruta2(6, F.is) + sh('M18 106 C60 70 210 62 282 96 C250 138 90 154 18 106Z', F.blad) + st('M30 106 C110 112 200 106 268 97', F.tall, 6) + zoom(40, -2, .52, KAM)
  + ruta2(154, F.is) + [0, 60, 120, 180, 240, 300].map((v) => at(212, 224, 1, sh('M-8 -14 C-34 -30 -26 -62 0 -62 C26 -62 34 -30 8 -14Z', F.rod, 7), v + 30)).join('') + ci(212, 224, 19, F.sol, 7) + zoom(16, 150, .52, KAM.replaceAll(F.blad, F.rod).replaceAll(F.tall, F.rav));

const fladdermusen_hanger = tavla('flad', himmel(F.natt) + K.mane(52, 236, .9) + prick([[40, 100], [262, 110], [250, 230], [84, 160], [274, 180], [226, 278]], VIT, 4) + ror('M-10 46 C80 28 210 56 310 34', F.brun, 18) + lov(36, 54, 60, 1) + lov(254, 52, 100, 1),
  at(24, 8, .84, ror('M134 76 V36 M166 76 V36', F.natt, 6) + sh('M116 84 C120 62 180 62 184 84 C196 120 190 170 150 176 C110 170 104 120 116 84Z', F.natt)
  + at(150, 208, 1, at(0, 0, 1, D55.fladdermus.slice(D55.fladdermus.lastIndexOf('<g transform="translate(150 112)')).replace('translate(150 112)', 'translate(0 0)').replace(/<\/g>$/, ''), 180))
  + sh('M150 176 C142 140 136 104 124 72 C100 72 78 96 78 134 C78 164 92 186 108 196 Q112 182 126 182 Q136 172 150 176Z M150 176 C158 140 164 104 176 72 C200 72 222 96 222 134 C222 164 208 186 192 196 Q188 182 174 182 Q164 172 150 176Z', F.lila) + st('M122 78 C104 110 100 150 108 192 M124 78 C124 120 126 152 128 180 M178 78 C196 110 200 150 192 192 M176 78 C176 120 174 152 172 180', INK, 6)));

// ---- in the sea and on the beach
const fisken_simmar = tavla('fisk', himmel(F.sjo) + fl('M0 256 Q80 240 160 256 T300 250 V300 H0Z', F.ljus) + st('M0 256 Q80 240 160 256 T300 250', INK, 7) + ror('M44 268 C28 238 60 216 42 186 C32 168 44 158 42 146 M74 270 C62 246 86 232 74 208 M262 264 C246 236 276 214 260 184 M236 268 C226 250 244 240 236 222', F.tall, 8),
  at(26, 38, .79, at(-4, 0, 1, sh('M92 152 C58 128 48 92 22 80 C24 112 32 130 42 146 C42 172 36 192 14 212 C46 220 74 194 92 152Z', F.rav), 0) + D30.fisk_djur.slice(D30.fisk_djur.indexOf('<path d="M108 98')).replace(/<\/g>$/, '')) + streck('M26 96 Q18 108 20 122 M36 214 Q24 210 20 198', VIT));

const valen_hoppar = tavla('val', himmel() + K.solen(56, 58, 24) + klippval + vatten(208) + st('M200 266 q14 -12 28 0 q14 -12 28 0 M30 262 q14 -12 28 0 q14 -12 28 0', F.is, 7),
  plask(70, 222, 1.1) + plask(222, 224, 1.05) + [[40, 158, -30], [254, 172, 20]].map(([x, y, r]) => at(x, y, 1, K.droppe(0, 0, 1.1), r)).join(''));

const krabban_nyper = golvet + at(246, 170, .94, sh('M-30 -190 H28 V-100 H-30Z', F.natt) + `<g transform="scale(-1 1)">` + sh('M-34 -112 H34 V28 Q36 38 58 44 Q92 52 92 88 H-34Z', F.sol) + rr(-42, 84, 140, 24, 10, F.rod) + st('M-32 -84 H32', INK, 6) + '</g>', 5)
  + at(-16, 92, .72, krabbben + K.spegla(krabbben) + klo + ror('M208 180 C236 178 248 168 256 150', F.rod, 15) + ror('M124 150 V112 M176 150 V112', F.rod, 7) + sh('M150 134 C208 134 238 160 236 192 C232 232 194 252 150 252 C106 252 68 232 64 192 C62 160 92 134 150 134Z', F.rod) + ci(122, 104, 21, VIT) + ci(178, 104, 21, VIT) + oga(126, 105, .95) + oga(181, 105, .95) + glad(150, 194, 24) + kind(150, 192, 54).replaceAll(F.ros, F.rosa))
  + sh('M150 208 C140 184 152 160 184 158 C200 158 212 166 216 180 C200 178 188 182 180 194 C188 210 200 220 218 220 C212 238 192 244 176 238 C162 232 154 222 150 208Z', F.rod) + streck('M194 142 L188 124 M214 144 L218 126 M174 150 L160 138');

const spar = (x, y) => el(x, y, 10, 7, F.brun, 0) + prick([[x + 13, y - 6], [x + 16, y + 1], [x + 12, y + 7]], F.brun, 3.2);
const skoldpaddan_gar = tavla('skold', himmel() + K.solen(50, 54, 20) + fl('M0 196 H300 V300 H0Z', F.ljus) + st('M0 196 H300', INK, 7) + [[26, 238], [30, 268], [58, 242], [64, 274], [92, 262], [100, 284]].map(([x, y]) => spar(x, y)).join(''),
  at(80, 44, .72, sh('M34 206 L12 222 L44 224Z', F.blad) + hel(F.blad, slang([[80, 206, 18], [100, 246, 15]]), rund(101, 248, 16), slang([[164, 206, 18], [148, 246, 15]]), rund(147, 248, 16)) + hel(F.blad, 'M186 206 C200 190 200 170 200 142 C200 108 222 92 244 92 C270 92 284 114 282 136 C280 162 262 170 250 176 C244 200 220 224 186 224Z', slang([[72, 206, 21], [40, 250, 17]]), rund(38, 252, 18), slang([[176, 208, 21], [214, 244, 17]]), rund(217, 245, 18))
  + sh('M26 208 C26 124 70 74 120 74 C172 74 212 124 212 208Z', F.tall) + st('M96 78 Q120 116 146 78 M52 124 Q74 154 98 126 Q120 156 144 126 Q166 154 188 124 M32 174 Q52 200 74 172 Q98 202 120 172 Q144 202 166 172 Q188 200 206 172', INK, 6) + rr(16, 198, 204, 24, 12, F.sol) + oga(248, 128, 1) + kind(232, 150, 0) + st('M252 152 Q264 156 272 146', INK, 6) + st('M30 268 V260 M44 268 V260 M212 262 V254 M226 260 V252', INK, 5)));

const snigeln_kryper = tavla('snig', himmel(F.blad) + st('M-10 60 C80 40 140 90 90 130 C50 160 20 190 60 226 C80 240 110 242 140 240', INK, 38) + st('M-10 60 C80 40 140 90 90 130 C50 160 20 190 60 226 C80 240 110 242 140 240', F.is, 25) + st('M20 52 Q48 48 70 58 M86 122 Q70 134 58 146 M42 186 Q44 204 56 214', VIT, 7) + gras([[170, 60], [240, 40], [150, 292], [22, 124], [280, 282]]),
  at(62, 58, .78, D7.snigel.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '')));

const delfinen_hoppar = tavla('delf', himmel() + K.solen(50, 52, 20) + vatten(214) + st('M60 262 q14 -12 28 0 q14 -12 28 0 M180 270 q14 -12 28 0 q14 -12 28 0', F.is, 7), baga(56, 200, 250, 200, 150, 5, .03, .2) + baga(56, 200, 250, 200, 150, 5, .8, .97) + zoom(54, 34, .66, DELF) + plask(56, 226, .72) + plask(252, 226, .72));

const alla = { spindeln_spinner_nat, biet_samlar_nektar, myrorna_bar, fjarilen_landar, larven_ater, masken_kryper, grodan_hoppar, ormen_slingrar_sig, lejonet_ryter, bjornen_sover_i_ide, ekorren_samlar_notter, igelkotten_rullar_ihop_sig, bavern_bygger, haren_springer, apan_klattrar, elefanten_sprutar_vatten, kangurun_hoppar, fisken_simmar, valen_hoppar, krabban_nyper, skoldpaddan_gar, kameleonten_byter_farg, fladdermusen_hanger, snigeln_kryper, delfinen_hoppar };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { spindeln_spinner_nat: [2, 2, .985], apan_klattrar: [10, 5, .94], krabban_nyper: [12, 6, .955], biet_samlar_nektar: [46, 1, 0.857], myrorna_bar: [7, -17, 0.914], fjarilen_landar: [0, -9, 0.986], larven_ater: [11, 13, 0.929], masken_kryper: [3, -25, 0.986], grodan_hoppar: [3, 3, 0.983], lejonet_ryter: [9, -9, 0.98], ekorren_samlar_notter: [6, 10, 0.97], bavern_bygger: [11, -30, 0.957] };
export const B = Object.fromEntries(Object.entries(alla).map(([k, v]) => { const [x, y, s] = plats[k] || []; return [k, plats[k] ? at(x, y, s || 1, v) : v]; }));
