// What the wild ones do, once more: the zoo, the big birds, the sea and the small ones with wings – the animal of the bank, caught in the
// middle of what it does. Dots show the way of a flight or a jump; there are never arrows.
import * as K from './kit.mjs';
import { hel, lem, oga, ogon, rosig, kind, glad, slang, rund, ull, gras, lov, par, SKALLE } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D37 } from './37-varden.mjs';
import { B as D55 } from './55-djur4.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, blund, prick, kula, streck, ljud } from './207-djurgor1.mjs';
import { del, hov, moln, himmel, mark, vag, stra, blott, grasplan, lagg, HASTKROPP } from './237-djurgor3.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
const inre = (s) => s.replace(/^<g transform[^>]*>/, '').replace(/<\/g>$/, '');                                                 // a picture of the bank without its place on the surface
const yta = (y) => `M-4 ${y} ` + 'q19 -14 38 0 '.repeat(8), vatten = (y, c = F.sjo) => fl(yta(y) + 'V304 H-4Z', c) + st(yta(y), INK, 7);
const vattnet = (y) => { const k = `M8 ${y} q17.75 -14 35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0`; return sh(k + ' V268 Q292 284 276 284 H24 Q8 284 8 268Z', F.sjo); }; // water without a frame
const bana = (l, c = INK, r = 4.5) => l.map(([x, y]) => ci(x, y, r, c, 0)).join('');
const kurva = (n, a, b, c, d) => bana(Array.from({ length: n }, (_, i) => { const t = i / (n - 1), u = 1 - t; return [0, 1].map((k) => +(u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]).toFixed(1)); })); // dots along a curve
const tander = (x1, y1, x2, y2, n, h, c = 1) => { const L = Math.hypot(x2 - x1, y2 - y1), u = [(x2 - x1) / L, (y2 - y1) / L], m = [-u[1] * h * c, u[0] * h * c], b = L / n; return Array.from({ length: n }, (_, i) => { const p = [x1 + u[0] * b * i, y1 + u[1] * b * i]; return sh(`M${p.map((v) => v.toFixed(1)).join(' ')} L${(p[0] + u[0] * b / 2 + m[0]).toFixed(1)} ${(p[1] + u[1] * b / 2 + m[1]).toFixed(1)} L${(p[0] + u[0] * b).toFixed(1)} ${(p[1] + u[1] * b).toFixed(1)}Z`, VIT, 4.5); }).join(''); };
const sjogras = (l) => l.map(([x, y, h, c = F.tall]) => ror(`M${x} ${y} q-18 ${-h * .25} 0 ${-h * .5} q18 ${-h * .25} 0 ${-h * .5}`, c, 9)).join('');
const botten = (y) => fl(`M0 ${y} Q80 ${y - 16} 160 ${y} T300 ${y - 6} V300 H0Z`, F.ljus) + st(`M0 ${y} Q80 ${y - 16} 160 ${y} T300 ${y - 6}`, INK, 7);

// ---- the zoo
const HASTH = 'M170 78 C164 44 194 32 222 42 C250 54 282 84 284 108 C286 132 262 142 244 130 C228 120 214 120 200 118 C182 116 172 100 170 78Z';
const zben = (p) => hel(VIT, slang(p)) + hov(p, INK, 17), rand = (d) => st(d, INK, 8);
const zebran_springer = tavla('zeb4', himmel(F.orange) + ci(56, 60, 26, F.sol) + mark(178, F.sol, 8) + mark(240, F.ljus, 6) + moln([[44, 256, .46], [86, 270, .4]], VIT),
  at(38, 32, .79, st('M56 150 C36 128 22 138 6 124', INK, 20) + st('M56 150 C36 128 22 138 6 124', VIT, 6) + sh('M14 118 Q-8 104 -12 128 Q0 144 16 134Z', INK, 6) + zben([[204, 178, 18], [246, 172, 13], [276, 194, 10], [290, 214, 9]]) + zben([[74, 180, 22], [54, 212, 14], [24, 220, 10], [4, 238, 9]]) + zben([[196, 182, 21], [234, 208, 14], [226, 240, 10], [210, 256, 9]]) + zben([[84, 176, 27], [84, 216, 16], [54, 238, 11], [36, 258, 10]])
    + hel(VIT, HASTKROPP, slang([[196, 178, 21], [222, 198, 15]]), slang([[84, 176, 27], [86, 208, 17]]))
    + [[66, 134, 60, 178], [88, 128, 84, 190], [110, 129, 108, 194], [132, 128, 134, 194], [152, 118, 162, 192], [166, 104, 188, 176], [178, 90, 212, 150]].map(([x, y, x2, y2]) => sh(`M${x - 5} ${y} Q${x + 2} ${(y + y2) / 2} ${x2} ${y2} Q${x + 14} ${(y + y2) / 2} ${x + 6} ${y}Z`, INK, 3)).join('') + rand('M72 206 L98 204 M70 222 L96 226 M218 194 L232 180 M230 212 L244 206 M40 236 L48 248 M246 162 L250 180')
    + at(20, 16, 1, sh('M206 44 L212 14 Q228 22 228 46Z M176 46 L172 14 Q190 18 198 40Z', VIT) + sh(HASTH, VIT) + fl('M250 70 C268 84 281 98 280 110 C280 126 264 134 247 126 C238 110 238 86 250 70Z', F.gra) + st('M250 70 C238 86 238 110 246 126', INK, 6) + ci(266, 98, 4.5, INK, 0) + st('M254 116 Q264 120 272 114', INK, 6) + st('M236 56 L226 66 M190 104 Q202 100 210 108 M180 90 Q190 88 198 92', INK, 7) + oga(213, 76)
      + sh('M196 26 C170 14 138 30 120 60 C112 78 104 92 96 100 C116 116 142 112 158 98 C170 86 172 74 184 62 C196 56 206 50 210 38Z', VIT) + st('M178 25 L190 56 M152 36 L174 72 M130 56 L160 90 M116 78 L144 104', INK, 11))));

const flodhasten_gapar = hel(F.gra, 'M30 256 C24 190 70 150 150 150 C230 150 276 190 270 256Z') + at(150, 0, 1, par(sh('M46 34 C44 8 76 4 82 22 C84 38 70 48 58 48Z', F.gra) + ci(64, 28, 6, F.ros, 0)))
  + sh('M42 118 H258 L268 210 Q256 268 150 268 Q44 268 32 210Z', F.gra) + sh('M56 104 H244 L250 196 Q232 240 150 240 Q68 240 50 196Z', MUN) + fl('M84 226 C84 174 216 174 216 226 Q190 236 150 236 Q110 236 84 226Z', F.ros) + st('M150 194 V228', F.rosa, 6)
  + at(150, 0, 1, par(sh('M62 224 L58 172 Q68 154 80 172 L86 220Z', F.gradde, 7) + rr(34, 210, 17, 24, 6, VIT, 6) + rr(20, 108, 17, 22, 6, VIT, 6) + sh('M60 104 L64 138 Q72 148 80 136 L84 104Z', F.gradde, 7)))
  + sh('M150 20 C194 20 214 38 218 58 C254 64 268 84 260 104 C250 124 200 122 150 122 C100 122 50 124 40 104 C32 84 46 64 82 58 C86 38 106 20 150 20Z', F.gra) + ogon(150, 54, 34, 1.1) + el(112, 92, 9, 10, INK, 0) + el(188, 92, 9, 10, INK, 0) + kind(150, 82, 82) + vattnet(244) + vag(40, 268) + vag(196, 266) + blott([[22, 214, .9], [280, 210, .9]]);

const NOSK = 'M32 178 C28 126 72 106 124 110 C160 112 180 104 208 108 C236 110 248 132 260 146 C280 156 292 172 288 190 C286 212 264 220 244 214 C226 212 214 214 206 220 C190 236 160 238 124 238 C70 238 36 226 32 178Z';
const noshorningen_springer = moln([[34, 262, .58], [82, 274, .46], [16, 232, .4]]) + golv(288, 60, 288) + streck('M8 118 H34 M4 146 H24 M10 174 H28')
  + at(18, 14, .92, ror('M42 150 Q18 146 10 128', F.gra, 7) + hel(F.gra, slang([[186, 204, 24], [226, 230, 19], [262, 232, 17]]), rund(262, 232, 18), slang([[86, 206, 24], [118, 240, 18], [98, 262, 15]]), rund(98, 262, 16)) + sh('M206 116 L198 84 Q220 80 228 108Z', F.gra)
    + hel(F.gra, NOSK, slang([[64, 204, 28], [40, 236, 20], [8, 246, 16]]), rund(8, 246, 17), slang([[170, 208, 26], [196, 248, 19], [226, 268, 17]]), rund(226, 268, 18)) + st('M150 114 C132 144 138 186 154 216 M96 114 C82 144 84 186 92 222', INK, 6)
    + sh('M252 146 C258 108 266 74 286 52 C298 92 296 134 282 166 Q264 166 252 146Z', F.gradde) + sh('M226 122 C228 104 234 92 244 84 C252 100 252 120 248 138Z', F.gradde) + sh('M184 122 C168 100 170 80 182 74 C200 82 208 100 204 118Z', F.gra) + fl('M187 112 C178 100 178 88 184 84 C194 92 198 102 196 112Z', F.rosa) + oga(226, 158) + st('M212 138 L236 144', INK, 7) + el(272, 186, 5, 6, INK, 0) + st('M246 200 Q260 206 274 200', INK, 6)
    + st('M4 254 L0 246 M14 256 L10 248 M226 278 L232 270 M236 272 L240 264', INK, 5));

const krokodilen_gapar = sh('M8 262 Q80 246 150 252 T292 250 V276 Q292 288 280 288 H20 Q8 288 8 276Z', F.ljus) + sh('M22 208 L16 176 L40 180 L40 144 L64 156 L74 118 L100 138Z', F.tall) + hel(F.tall, lem(112, 220, 30, 262))
  + sh('M136 188 L270 70 L276 90 L268 226 L150 218Z', MUN) + sh('M150 206 C176 178 226 186 250 212 L240 226 H156Z', F.ros, 6) + tander(168, 160, 270, 74, 6, 24) + tander(162, 212, 266, 218, 6, 26, -1)
  + hel(F.blad, 'M14 246 C22 224 36 168 96 136 C112 128 130 126 144 124 L254 36 C276 22 296 46 280 66 L162 168 C152 178 150 192 154 206 L264 212 C286 216 284 244 262 246 C190 254 70 254 14 246Z', 'M92 108 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0Z', lem(56, 210, 34, 268)) + ci(122, 106, 19, VIT, 0) + oga(126, 106, .98) + ci(262, 48, 5, INK, 0)
  + st('M60 178 q12 14 24 0 q12 14 24 0 M66 206 q12 14 24 0 q12 14 24 0', INK, 5) + st('M66 264 V256 M80 264 V256', INK, 5);

const nave = (x, y, d = 1) => at(x, y, 1, `<g transform="scale(${d} 1)">` + sh('M-24 -14 Q-22 -26 -8 -26 H14 Q26 -24 26 -10 V10 Q26 24 10 24 H-10 Q-24 22 -24 8Z', F.gra, 7) + st('M8 -14 H26 M8 -1 H26 M8 12 H26', INK, 5) + '</g>');
const gorillahuvud = del(D54.gorilla, '150 86').replace(/<path d="M-20 34 Q[^>]*>/, sh('M-26 26 Q0 18 26 26 Q28 52 0 52 Q-28 52 -26 26Z', MUN, 6) + sh('M-18 26 L-14 36 L-8 25Z M18 26 L14 36 L8 25Z', VIT, 3.5) + fl('M-12 49 Q0 38 12 49Z', F.ros));
const garm = (p) => st(p, F.gra, 46) + st(p, INK, 37); // a black arm with a light edge, so that it stands out from the black body
const gorillan_slar_sig_pa_brostet = sh('M104 212 C92 240 94 268 106 276 H142 V222Z M196 212 C208 240 206 268 194 276 H158 V222Z', INK) + sh('M150 112 C196 112 212 136 206 178 C204 224 190 250 150 250 C110 250 96 224 94 178 C88 136 104 112 150 112Z', INK) + sh('M150 152 C178 142 198 154 194 184 C190 208 168 214 150 208 C132 214 110 208 106 184 C102 154 122 142 150 152Z', F.stal, 5) + el(150, 230, 25, 12, F.stal, 0)
  + sh('M94 284 Q92 264 112 264 H138 Q146 272 142 284Z M206 284 Q208 264 188 264 H162 Q154 272 158 284Z', F.gra, 7) + garm('M100 140 C72 148 42 176 34 206 C52 220 86 218 112 208') + garm('M200 140 C224 124 250 108 270 110 C274 128 246 150 214 164') + at(150, 78, .92, gorillahuvud) + at(124, 202, 1.1, nave(0, 0), -8) + at(212, 156, 1.1, nave(0, 0, -1), -24)
  + st('M146 174 L154 160 M160 192 L176 186', INK, 8);

const pandahuvud = del(D54.panda, '150 98').replace(/<path d="M-13 37 Q[^>]*>/, sh('M-18 38 Q0 30 18 38 Q16 54 0 54 Q-16 54 -18 38Z', MUN, 5));
const bambun = (d) => ror(d, F.blad, 13);
const pandan_ater_bambu = golvet + bambun('M34 280 V40') + bambun('M272 280 V34') + st('M26 210 H42 M26 140 H42 M26 70 H42 M264 226 H280 M264 160 H280 M264 90 H280', INK, 5) + lov(38, 70, -30, .9) + lov(30, 140, 200, .5) + lov(268, 90, 200, .9) + lov(32, 40, -40, .8)
  + sh('M150 142 C210 142 234 186 230 226 C226 262 196 272 150 272 C104 272 74 262 70 226 C66 186 90 142 150 142Z', VIT) + sh('M44 246 C40 218 70 208 92 222 C112 234 118 264 100 274 C76 284 48 274 44 246Z M256 246 C260 218 230 208 208 222 C188 234 182 264 200 274 C224 284 252 274 256 246Z', INK) + el(76, 252, 15, 12, F.gra, 0) + el(224, 252, 15, 12, F.gra, 0) + at(150, 98, 1.04, pandahuvud)
  + lov(150, 142, 150, .95) + lov(156, 142, 20, .95) + lov(150, 146, 100, .85) + bambun('M214 262 L154 146') + st('M202 224 L188 230 M186 192 L172 200', INK, 5) + ror('M92 176 C84 206 116 222 158 196', INK, 22) + ror('M212 174 C232 192 230 214 206 222', INK, 22) + kula([[124, 172, 4], [112, 158, 3.5]], F.tall, 4);

const koalan_sover_i_tradet = tavla('koa4', himmel(F.natt) + K.mane(48, 50, .8) + prick([[106, 30], [30, 130], [166, 26], [66, 174], [24, 212]], VIT, 4) + sh('M206 -10 C214 90 208 200 200 310 H284 C276 210 278 90 288 -10Z', F.bark) + ror('M-14 270 C60 258 140 262 214 244', F.bark, 26) + st('M256 40 V96 M236 250 V280 M262 170 V214', INK, 6) + lov(28, 256, -60, 1.1) + lov(40, 256, -110, .9),
  at(8, 14, .95, hel(F.gra, 'M84 200 C84 160 120 148 160 152 C196 158 208 200 200 236 C194 262 164 264 134 260 C98 258 84 236 84 200Z') + el(134, 212, 26, 32, VIT, 0) + ror('M168 186 C196 172 216 168 238 174', F.gra, 24) + ror('M150 250 C176 262 210 256 228 242', F.gra, 26) + st('M236 166 L248 168 M236 178 L248 180 M228 234 L242 234 M230 246 L242 246', INK, 6)
    + at(136, 116, 1, par(sh(ull(76, -34, 26, 26, 8, 14), F.gra) + fl(ull(78, -32, 12, 13, 7, 8), VIT)) + sh(SKALLE, F.gra) + blund(-38, -2, 15) + blund(38, -2, 15) + kind(0, 22, 56) + sh('M0 -10 C16 -10 18 10 17 22 Q14 34 0 34 Q-14 34 -17 22 C-18 10 -16 -10 0 -10Z', INK, 4) + el(-5, 0, 4, 6, F.gra, 0) + glad(0, 44, 10), 16)) + lov(210, 24, 190, 1.2) + lov(214, 40, 150, 1));

// ---- the big birds
const pafageln_visar_stjarten = (() => { const c = [150, 166], v = (i, n, b) => (-90 + (i - (n - 1) / 2) * b) * Math.PI / 180, q = (i, n, b, r) => { const a = v(i, n, b); return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]; };
  const ogat = (n, b, r, s) => Array.from({ length: n }, (_, i) => { const [x, y] = q(i, n, b, r); return at(x, y, 1, el(0, 0, 20 * s, 28 * s, F.sol, 6) + el(0, 3, 12.5 * s, 17 * s, F.sjo, 0) + el(0, 6, 7 * s, 9 * s, F.natt, 0), v(i, n, b) * 180 / Math.PI + 90); }).join(''), n = 11, b = 21, p = (i, r) => q(i, n, b, r).map((z) => z.toFixed(1)).join(' ');
  const body = D54.pafagel.slice(D54.pafagel.indexOf('<path d="M150 104 C176 104'));
  return hel(F.tall, `M${p(-.5, 128)} ` + Array.from({ length: n }, (_, i) => `A26 26 0 0 1 ${p(i + .5, 128)}`).join(' ') + ' L176 236 H124Z') + st(Array.from({ length: n - 1 }, (_, i) => `M150 176 L${p(i + .5, 126)}`).join(' '), F.blad, 5) + ogat(n, b, 108, 1) + ogat(8, 25, 66, .72)
    + ror('M136 246 V272 M164 246 V272', F.rav, 5) + st('M122 282 L136 272 L150 282 M150 282 L164 272 L178 282', INK, 16) + st('M122 282 L136 272 L150 282 M150 282 L164 272 L178 282', F.rav, 5) + at(18, 46, .88, body); })();

const flamingokropp = D54.flamingo.slice(D54.flamingo.indexOf('<path d="M58 130 L22')).replace(/<\/g>$/, '');
const flamingon_star_pa_ett_ben = tavla('fla4', himmel(F.gradde) + ci(62, 62, 28, F.sol) + mark(196, F.sjo, 4) + vag(26, 226, F.is, 1) + vag(222, 232) + vag(40, 270) + vag(200, 274),
  el(141, 262, 46, 12, F.is, 6) + ror('M152 150 L196 184 L146 204', F.ros, 9) + st('M148 204 L132 216 M148 204 L128 202', INK, 17) + st('M148 204 L132 216 M148 204 L128 202', F.ros, 5) + ror('M132 156 V260', F.ros, 9) + ci(132, 206, 8, F.ros, 6) + at(14, 6, .9, flamingokropp));

const svanbild = inre(D30.svan).split('<path d="M16 236')[0];
const svanen_simmar = tavla('sva4', himmel() + K.moln(58, 52, .7) + mark(120, F.blad, 12) + fl('M-4 148 H304 V304 H-4Z', F.sjo) + st('M-4 148 H304', INK, 7) + st('M10 176 Q30 168 48 176 M4 204 H26', F.is, 7),
  at(48, 34, .8, svanbild) + fl('M36 226 q14 -12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V262 H36Z', F.sjo) + st('M50 226 q14 -12 28 0 t28 0 t28 0 t28 0 t28 0', INK, 7) + st('M250 232 Q272 238 284 254 M236 248 Q258 254 268 272 M44 232 Q24 236 14 232 M54 250 Q34 256 16 252 M76 268 Q50 276 26 272 M120 262 q14 -10 28 0 q14 -10 28 0', F.is, 7));

const storkvinge = sh('M206 146 C196 92 150 34 92 16 C74 54 92 120 142 152Z', VIT) + fl('M92 16 C74 54 92 120 142 152 L160 142 C124 112 116 66 126 32 C114 24 102 18 92 16Z', INK) + st('M126 32 C116 66 124 112 160 142 M160 56 C152 84 162 112 180 132', INK, 6) + st('M206 146 C196 92 150 34 92 16 C74 54 92 120 142 152Z');
const storken_flyger = tavla('sto4', himmel() + K.moln(244, 246, .8) + K.moln(48, 50, .5),
  at(24, 42, .88, `<g transform="translate(372 6) scale(-1 1)">` + storkvinge + '</g>' + ror('M92 172 L52 188 L10 196 M96 182 L58 204 L18 216', F.rod, 7) + st('M10 196 L-6 192 M18 216 L2 218', INK, 15) + st('M10 196 L-6 192 M18 216 L2 218', F.rod, 5) + sh('M86 146 L54 158 Q56 178 76 184 L104 186Z', INK) + hel(VIT, slang([[90, 166, 20], [126, 162, 33], [172, 156, 29], [212, 142, 15], [238, 134, 18]]), rund(240, 132, 20)) + sh('M256 120 C276 124 294 136 306 152 Q278 156 252 148Z', F.rod, 7) + oga(246, 128, .8) + storkvinge));

const ornbild = inre(D30.orn), fisken = sh('M94 0 L128 -24 Q120 0 130 24Z', F.sjo) + sh('M-60 0 C-36 -32 50 -34 100 0 C50 32 -36 30 -60 0Z', F.stal) + fl('M-52 6 C-30 26 46 26 92 2 C40 10 -20 12 -52 6Z', VIT) + st('M-60 0 C-36 -32 50 -34 100 0 C50 32 -36 30 -60 0Z') + st('M-22 -20 Q-12 0 -22 20', INK, 6) + oga(-38, -4, .7) + st('M10 -4 q8 10 16 0 M34 -4 q8 10 16 0', INK, 5);
const klorna = [118, 178].map((x) => st(`M${x} 178 V206 M${x - 16} 232 Q${x - 15} 208 ${x} 206 Q${x + 15} 208 ${x + 16} 232 M${x} 206 V236`, INK, 19) + st(`M${x} 178 V206 M${x - 16} 232 Q${x - 15} 208 ${x} 206 Q${x + 15} 208 ${x + 16} 232 M${x} 206 V236`, F.sol, 7)).join('');
const ornen_fangar_en_fisk = vattnet(258) + vag(40, 274) + vag(210, 274) + at(24, -12, .84, ornbild.replace(/<path d="M(128|172) 212 V232[^>]*>/g, '')) + at(134, 206, 1.05, fisken, -5) + at(0, -12, 1, klorna) + blott([[102, 246, .9], [180, 248, 1.1], [142, 260, .8], [48, 236, .9], [246, 240, .9]]);

const trasten_drar_upp_en_mask = grasplan(246) + gras([[34, 272], [150, 276]]) + sh('M222 250 Q232 228 252 232 Q276 230 284 250Z', F.brun, 7)
  + st('M224 92 C234 130 256 180 252 236', INK, 22) + st('M224 92 C234 130 256 180 252 236', F.ros, 9) + st('M228 124 L240 120 M238 156 L250 152 M244 188 L257 185 M246 214 L258 213', INK, 4)
  + ror('M104 214 L112 244 M144 218 L156 246', F.bark, 6) + st('M96 256 L112 246 L130 256 M140 258 L156 248 L174 258', INK, 16) + st('M96 256 L112 246 L130 256 M140 258 L156 248 L174 258', F.bark, 5) + sh('M58 186 L12 214 Q10 230 28 232 L82 212Z', F.brun)
  + at(-10, 0, 1, sh('M52 196 C60 142 98 106 142 88 C148 48 184 32 212 46 C240 62 236 96 224 116 C230 164 206 214 152 224 C100 232 48 226 52 196Z', F.brun) + fl('M206 96 C214 94 224 100 222 116 C228 164 204 210 152 220 C130 222 110 222 96 220 C142 202 160 150 168 118 C178 104 192 98 206 96Z', F.gradde) + [[204, 122], [212, 146], [184, 132], [200, 168], [174, 158], [188, 186], [158, 188], [166, 208]].map(([x, y]) => el(x, y, 6.5, 5, F.brun, 0)).join('') + st('M52 196 C60 142 98 106 142 88 C148 48 184 32 212 46 C240 62 236 96 224 116 C230 164 206 214 152 224 C100 232 48 226 52 196Z')
    + sh('M66 184 C82 148 122 136 148 154 C146 190 104 214 72 206Z', F.bark) + st('M94 184 Q112 188 130 174', INK, 6) + sh('M228 62 L262 84 L230 82Z', F.sol, 7) + sh('M228 80 L256 98 L224 96Z', F.sol, 7) + oga(204, 70, 1)) + streck('M276 200 V180 M284 224 V206 M214 226 V208');

// ---- the sea
const ARMAR = [[[92, 138, 11], [58, 136, 10], [36, 110, 9], [46, 84, 7], [66, 88, 5], [62, 104, 4]], [[214, 142, 11], [248, 142, 10], [272, 116, 9], [262, 90, 7], [242, 94, 5], [246, 110, 4]], [[98, 160, 11], [66, 172, 10], [46, 200, 9], [58, 226, 7], [80, 218, 5], [74, 204, 4]],
  [[118, 166, 10], [104, 194, 10], [112, 226, 8], [136, 230, 6], [138, 212, 4]], [[176, 166, 10], [162, 194, 10], [168, 226, 8], [192, 230, 6], [194, 212, 4]], [[208, 160, 11], [238, 172, 10], [256, 200, 9], [244, 226, 7], [222, 218, 5], [228, 204, 4]]];
const blackfisken_gommer_sig = tavla('bla4', himmel(F.sjo) + sjogras([[22, 280, 120], [284, 280, 130, F.blad]]) + botten(258) + kula([[226, 44, 9], [244, 24, 6], [84, 42, 5]], F.is, 5),
  sh('M24 292 C8 236 34 180 92 174 C116 164 190 164 214 174 C268 180 294 236 276 292Z', F.gra) + st('M84 252 L98 264 L92 282 M206 250 L220 262 L214 280', INK, 6)
  + hel(F.ros, 'M154 50 C214 50 236 96 228 136 C226 152 220 164 208 172 H100 C88 164 82 152 80 136 C72 96 94 50 154 50Z', ...ARMAR.map((d) => slang(d))) + [[118, 80, 9], [140, 68, 6], [196, 86, 8]].map(([x, y, r]) => ci(x, y, r, F.rosa, 0)).join('') + ogon(154, 130, 32, 1.25)
  + ARMAR.map((d) => d.slice(1, 4).map(([x, y, q]) => ci(x, y, q * .42, F.gradde, 0)).join('')).join(''));

const hajbild = inre(D30.haj).split('<circle')[0].split('<ellipse cx="278"')[0];
const hajen_simmar = tavla('haj4', himmel() + K.moln(238, 40, .6) + vatten(92) + sjogras([[30, 300, 70], [262, 300, 56, F.blad]]) + st('M176 278 q14 -12 28 0 q14 -12 28 0', F.is, 7), at(16, 42, .9, hajbild) + st('M22 168 H40 M20 226 H34', VIT, 7) + kula([[272, 128, 7], [262, 112, 4.5]], F.is, 5));

const maneten_svavar = tavla('man4', himmel(F.natt) + botten(284) + kula([[46, 60, 10], [62, 36, 6], [250, 220, 9], [264, 196, 6]], F.sjo, 5) + sjogras([[262, 292, 56], [36, 292, 44]]), at(44, 10, .76, inre(D55.manet), 10) + st('M44 172 Q34 196 44 220 M76 214 Q66 234 74 252 M232 132 Q244 148 240 168', VIT, 7));

const sjohasten_simmar = tavla('sjo4', himmel(F.sjo) + sjogras([[34, 284, 190], [66, 290, 120, F.blad], [262, 284, 206, F.blad], [232, 292, 110], [286, 292, 130]]) + botten(276), at(26, 24, .84, inre(D55.sjohast).slice(inre(D55.sjohast).indexOf('<path d="M206 138'))) + kula([[66, 84, 8], [52, 56, 11], [72, 32, 7]], F.is, 5) + st('M236 130 Q246 146 240 162 M250 118 Q264 142 254 170', VIT, 6));

// ---- small ones with wings
const blom = (x, y, s, c = F.ros) => at(x, y, s, [0, 60, 120, 180, 240, 300].map((v) => at(0, 0, 1, sh('M0 -14 C-28 -30 -24 -62 0 -62 C24 -62 28 -30 0 -14Z', c), v)).join('') + ci(0, 0, 20, F.sol));
const humlan_flyger = ror('M232 216 C230 240 236 262 232 284', F.blad, 10) + sh('M234 276 C244 252 268 250 288 256 C282 278 256 290 234 276Z', F.blad, 7) + blom(232, 192, .92) + kurva(7, [16, 268], [70, 290], [130, 270], [118, 210]) + zoom(2, 2, .74, D55.humla) + streck('M34 40 Q20 54 22 74 M158 24 Q172 36 172 54');

const nyckelpigan_kryper = grasplan(256) + stra([[40, 270, 120, -14, F.tall], [262, 270, 140, 10, F.tall], [226, 272, 80, -8]]) + sh('M66 268 C112 200 170 110 246 14 C258 10 262 18 256 28 C196 120 140 204 98 270Z', F.blad) + st('M86 262 C130 194 180 116 236 40', F.tall, 6) + at(158, 146, 1, zoom(-150 * .68, -160 * .68, .68, D7.nyckelpiga), 36) + kula([[262, 74, 8]], F.is, 5);

const gkropp = hel(F.blad, slang([[44, 206, 9], [90, 200, 21], [140, 184, 27], [190, 160, 31], [212, 146, 32]])) + sh('M44 192 C84 158 134 138 184 130 C194 150 176 176 146 186 C108 198 72 202 44 192Z', F.tall) + st('M80 186 C112 174 142 160 168 146', INK, 5);
const ghuvud = sh('M228 84 C260 80 280 100 282 128 C284 158 274 182 254 188 C232 190 212 172 206 146 C198 114 206 88 228 84Z', F.blad) + oga(246, 122, 1.2) + rosig(232, 148) + st('M246 166 Q260 172 272 160', INK, 6);
const grashoppan_hoppar = grasplan(258) + gras([[36, 276], [70, 274], [222, 276], [262, 274]]) + kurva(6, [262, 146], [276, 170], [282, 200], [284, 240])
  + at(16, 10, .84, st('M224 96 C204 58 164 36 122 38 M240 94 C230 58 200 32 168 22', INK, 7) + ror('M130 190 L78 206 L22 252 L4 262', F.tall, 10) + ror('M172 194 L190 226 L176 246 M204 180 L228 204 L222 228', F.tall, 8) + gkropp + sh('M156 190 C140 214 108 232 74 240 L62 224 C82 192 112 172 140 168 Q164 172 156 190Z', F.blad) + ror('M68 232 L24 270 L4 284', F.blad, 8) + ghuvud, -8);

const myggan_sticker = (p) => ror('M-30 256 H64', p.shirt, 92) + ror('M70 256 H330', p.skin, 78) + el(230, 220, 30, 15, F.ros, 6) + fl('M218 217 a12 6 0 1 0 24 0 a12 6 0 1 0 -24 0Z', F.rod)
  + at(132, 116, 1.34, st('M-14 14 L-46 40 L-52 78 M0 18 L-14 50 L-22 80 M14 16 L28 48 L20 80 M26 10 L48 36 L52 78', INK, 5) + sh('M0 -8 C-22 -46 -58 -72 -74 -58 C-84 -44 -48 -16 0 -4Z', F.is, 6) + sh('M8 -10 C2 -50 -14 -86 -30 -80 C-42 -70 -20 -34 8 -6Z', F.is, 6) + sh('M-6 -8 C-40 -8 -78 8 -88 26 C-60 32 -20 26 2 14Z', F.gra, 7) + fl('M-32 0 C-54 4 -72 14 -80 23 C-62 25 -44 24 -28 20Z', F.rod) + st('M-34 -1 L-30 21 M-56 7 L-52 26', INK, 5)
    + el(14, 2, 24, 19, F.gra, 7) + ci(48, 6, 17, F.gra, 7) + ci(53, 2, 5, INK, 0) + st('M58 20 L73 76', INK, 6) + st('M52 -10 L66 -30', INK, 5));

const getingen_flyger = tavla('get4', himmel() + K.moln(238, 246, .8) + kurva(8, [22, 60], [20, 130], [84, 130], [60, 186]), at(14, 22, .88, D37.geting, -8));

const strat = (x, y, h, v, c = F.blad) => at(x, y, 1, sh(`M-7 0 Q-6 ${-h * .6} 0 ${-h} Q7 ${-h * .6} 7 0Z`, c, 6), v), kavel = (x, y, h, v) => at(x, y, 1, ror(`M0 0 V${-h - 22}`, F.tall, 5) + rr(-12, -h, 24, 52, 12, F.brun, 7), v);
const trollslandan_svavar = tavla('tro4', himmel() + fl('M-4 216 H304 V304 H-4Z', F.sjo) + st('M-4 216 H304', INK, 7) + strat(264, 250, 150, 6) + kavel(238, 252, 150, -3) + strat(222, 252, 110, -12, F.tall) + strat(284, 256, 120, 8, F.tall) + el(108, 258, 58, 12, F.is, 0) + vag(28, 280, F.is, 1) + vag(196, 278), at(106, 122, 1, zoom(-150 * .74, -150 * .74, .74, D55.trollslanda), 38) + streck('M206 36 Q216 48 216 64'));

const bo = sh('M26 148 Q84 170 146 164 Q208 170 262 148 C268 210 220 250 146 250 C70 250 20 210 26 148Z', F.bark) + st('M44 172 L96 192 M80 170 L60 200 M112 176 L160 196 M150 172 L118 206 M182 174 L228 192 M222 168 L196 208 M70 214 L124 228 M108 212 L88 236 M140 214 L182 236 M196 216 L158 240 M236 184 L214 226', F.brun, 9) + st('M60 188 L104 178 M130 192 L176 182 M94 206 L138 222 M172 208 L212 200', F.ljus, 8);
const skatbild = inre(D30.skata), skatkropp = skatbild.slice(skatbild.indexOf('<path d="M118 160 C76')).replace(/<\/g>$/, '');
const skatan_bygger_bo = ror('M212 292 C214 262 208 246 196 226 M214 262 C232 246 262 230 288 176', F.brun, 18) + ror('M212 270 C150 252 60 250 10 262', F.brun, 14) + lov(284, 180, -80, 1) + lov(36, 256, -110, 1) + at(94, 66, .76, st('M60 156 L30 128 M96 162 L84 130 M210 164 L222 132 M250 152 L276 128', INK, 8) + bo)
  + st('M92 214 L86 250 M116 216 L114 252', INK, 9) + zoom(-10, 16, .78, skatkropp) + st('M176 100 L262 66 M224 82 L236 96', INK, 18) + st('M176 100 L262 66 M224 82 L236 96', F.bark, 7);

const ankan_kvackar = golv(280, 16, 232) + at(-2, 42, .85, D7.anka.replace(/<path d="M242 78 C254[^>]*>/, sh('M238 84 L282 84 L268 118 L236 116Z', MUN, 7) + sh('M240 68 C254 76 272 74 292 66 C302 72 294 88 276 90 C258 92 246 92 238 94Z', F.sol) + sh('M234 106 C248 116 262 118 280 114 C288 122 278 134 262 134 C246 134 236 126 230 118Z', F.sol)).replace(/<path d="M244 102 Q264[^>]*>/, '')) + ljud(256, 110, -10, .66);

// ---- on the bench
const alla = { zebran_springer, flodhasten_gapar, noshorningen_springer, krokodilen_gapar, gorillan_slar_sig_pa_brostet, pandan_ater_bambu, koalan_sover_i_tradet, pafageln_visar_stjarten, flamingon_star_pa_ett_ben, svanen_simmar, storken_flyger, ornen_fangar_en_fisk, trasten_drar_upp_en_mask, blackfisken_gommer_sig, hajen_simmar, maneten_svavar, sjohasten_simmar, humlan_flyger, nyckelpigan_kryper, grashoppan_hoppar, myggan_sticker, getingen_flyger, trollslandan_svavar, skatan_bygger_bo, ankan_kvackar };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { noshorningen_springer: [21, -10, .93], skatan_bygger_bo: [13, 0, .915], grashoppan_hoppar: [4, 4, .98] };
export const B = lagg(alla, plats);
