// What the small and the odd ones do: snake, lizard, frog, birds, insects, the sea and a few from far away – the animal of the bank, caught in
// the middle of what it does. Two panels, one above the other, only where the animal changes (snail, pufferfish, porcupine).
import * as K from './kit.mjs';
import { B as D208 } from './208-djurgor2.mjs';
import { palm } from './delar.mjs';
import { hel, lem, oga, rosig, kind, le, glad, nos, vitoga, slang, rund, ull, par, gras, lov, SKALLE } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D55 } from './55-djur4.mjs';
import { B as D72 } from './72-djur5.mjs';
import { B as D73 } from './73-djur6.mjs';
import { B as D101 } from './101-djur7.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, blund, prick, kula, streck } from './207-djurgor1.mjs';
import { del, himmel, mark, vag, blott, lagg } from './237-djurgor3.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
const inre = (s) => { if (!s.startsWith('<g transform')) return s; const r = /<g\b|<\/g>/g; let n = 0, m; do { m = r.exec(s); n += m[0] === '</g>' ? -1 : 1; } while (n); return m.index + 4 === s.length ? s.slice(s.indexOf('>') + 1, m.index) : s; }; // a picture of the bank without its place on the surface
const fran = (s, b) => { let t = s.slice(s.indexOf(b)); while (t.split('</g>').length > t.split(/<g\b/).length) t = t.replace(/<\/g>(?![\s\S]*<\/g>)/, ''); return t; };                                                                     // from this path on
const flytt = (d, x, y) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${+a + x} ${+b + y}`);                 // a path of pairs, moved
const kurva = (n, a, b, c, d) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), u = 1 - t, [x, y] = [0, 1].map((k) => +(u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]).toFixed(1)); return ci(x, y, 4.5, INK, 0); }).join('');
const nackros = (x, y, w = 50) => sh(`M${x - w} ${y} C${x - w} ${y - 20} ${x + w} ${y - 20} ${x + w} ${y} C${x + w} ${y + 20} ${x - w} ${y + 20} ${x - w} ${y}Z`, F.tall, 7) + st(`M${x} ${y + 2} L${x + w * .7} ${y - 6} M${x} ${y + 2} L${x - w * .6} ${y + 4}`, F.blad, 5);
const ruta2 = (y, c, i = '') => rr(8, y, 284, 140, 16, c) + i;
const flugan = (x, y, s) => zoom(x - 150 * s, y - 150 * s, s, inre(D55.fluga));
const vattnet = (y) => sh(`M8 ${y} q17.75 -14 35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 V268 Q292 284 276 284 H24 Q8 284 8 268Z`, F.sjo);
const sjogras = (l) => l.map(([x, y, h, c = F.tall]) => ror(`M${x} ${y} q-18 ${-h * .25} 0 ${-h * .5} q18 ${-h * .25} 0 ${-h * .5}`, c, 9)).join('');

// ---- snake, lizard, frog
const varv = (rx, y, h, n) => rr(150 - rx, y, 2 * rx, h, h / 2, F.blad) + Array.from({ length: n }, (_, i) => { const x = 150 - rx + (i + .5) * 2 * rx / n; return fl(`M${x - 8} ${y + 4} Q${x + 8} ${y + h / 2} ${x - 8} ${y + h - 4} H${x + 8} Q${x + 24} ${y + h / 2} ${x + 8} ${y + 4}Z`, F.sol); }).join('');
const ormen_ligger_ihoprullad = hel(F.blad, slang([[230, 254, 20], [262, 258, 14], [284, 240, 9], [286, 212, 3]])) + varv(128, 222, 56, 6) + varv(104, 176, 54, 5) + varv(78, 132, 52, 4) + at(-81, -7, 1.1, fran(D7.orm, '<path d="M208 30'));

const odlan_solar = K.solen(88, 82, 42) + sh('M8 282 C0 250 20 222 70 218 C120 206 212 206 250 218 C284 224 300 252 292 282Z', F.gra) + st('M50 254 Q76 244 96 254 M196 264 Q220 254 240 264', INK, 6)
  + hel(F.blad, slang([[232, 178, 20], [204, 188, 23], [164, 190, 28], [122, 190, 23], [88, 196, 14], [58, 210, 11], [34, 230, 8], [20, 252, 4]]), flytt('M222 104 C230 84 252 82 264 94 C280 102 292 112 290 124 C284 138 262 142 240 140 C220 138 214 122 222 104Z', 0, 62))
  + prick([[78, 200], [104, 184], [132, 176], [160, 176], [190, 176], [218, 184], [118, 198], [150, 194], [178, 192]], F.tall) + ror('M200 196 L224 214 L250 218', F.blad, 11) + ror('M112 196 L88 214 L112 224', F.blad, 11) + st('M252 218 L270 208 M252 218 H276 M252 218 L268 228 M114 224 L132 214 M114 224 H138 M114 224 L130 234', INK, 15) + st('M252 218 L270 208 M252 218 H276 M252 218 L268 228 M114 224 L132 214 M114 224 H138 M114 224 L130 234', F.blad, 5)
  + blund(250, 170, 11) + rosig(236, 188) + st('M262 188 Q276 192 286 180', INK, 6);

const GHUVUD = ['M168 52 C200 32 246 50 254 80 C256 110 220 124 192 116 C160 108 148 76 168 52Z', 'M170 42 a25 25 0 1 0 50 0 a25 25 0 1 0 -50 0Z'];
const grodan_fangar_en_fluga = nackros(104, 268, 92) + hel(F.tall, slang([[122, 190, 12], [148, 222, 9], [152, 252, 8], [170, 256, 8]]), rund(170, 256, 8))
  + hel(F.blad, slang([[66, 212, 34], [92, 178, 38], [116, 148, 34]]), rund(66, 212, 34), slang([[108, 182, 15], [128, 222, 12], [118, 254, 10]]), slang([[118, 256, 10], [142, 258, 9]]), rund(142, 258, 9), at0(GHUVUD, -72, 42)) + fl('M108 208 C124 196 136 176 134 156 C118 168 96 178 100 200Z', F.gradde)
  + hel(F.blad, slang([[52, 214, 26], [78, 220, 22], [56, 252, 12]]), rund(52, 214, 26), slang([[56, 254, 12], [94, 258, 10]]), rund(94, 258, 10))
  + ci(125, 84, 18, VIT, 0) + oga(128, 82, 1) + ci(166, 108, 3.6, INK, 0) + rosig(118, 124) + sh('M136 132 Q158 134 180 124 Q184 144 160 148 Q144 146 136 132Z', MUN, 6)
  + ror('M166 138 C214 156 238 132 234 100', F.ros, 9) + flugan(238, 64, .4) + el(232, 104, 14, 11, F.ros, 7);
function at0(l, x, y) { return l.map((d, i) => (i ? `M${98 + 0} 84 a25 25 0 1 0 50 0 a25 25 0 1 0 -50 0Z` : flytt(d, x, y))).join(' '); }

const simfot = (x, y, v, c) => at(x, y, 1, sh('M-6 -7 L30 -24 Q28 -12 40 -4 Q34 4 38 16 Q24 16 20 26 L-8 7Z', c, 7), v);
const grodan_simmar = tavla('gro7', himmel(F.sjo) + fl('M-4 -4 H304 V46 q-19 -12 -38 0 t-38 0 t-38 0 t-38 0 t-38 0 t-38 0 t-38 0 t-42 0Z', F.is) + st('M304 46 q-19 -12 -38 0 t-38 0 t-38 0 t-38 0 t-38 0 t-38 0 t-38 0 t-42 0', INK, 7) + st('M70 46 C60 110 84 200 70 300', F.tall, 8) + nackros(70, 44, 50) + sjogras([[262, 300, 70], [286, 300, 100, F.blad]]) + kula([[272, 96, 8], [282, 74, 5.5]], F.is, 5),
  at(26, 20, .9, simfot(30, 122, 196, F.tall) + hel(F.tall, slang([[116, 160, 18], [74, 138, 13], [32, 122, 8]])) + hel(F.tall, slang([[196, 176, 13], [232, 192, 10], [258, 184, 8]]))
  + simfot(34, 226, 164, F.blad) + hel(F.blad, slang([[108, 172, 26], [150, 160, 36], [192, 152, 38]]), rund(108, 172, 26), slang([[110, 180, 22], [72, 204, 14], [36, 224, 9]]), slang([[176, 178, 14], [196, 214, 11], [184, 240, 8]]), flytt(GHUVUD[0], 10, 56), 'M180 98 a25 25 0 1 0 50 0 a25 25 0 1 0 -50 0Z') + simfot(182, 238, 110, F.blad).replace('scale(1)', 'scale(.8)')
  + fl('M128 188 C160 186 196 178 214 172 C190 168 166 160 150 164 C134 170 124 178 128 188Z', F.gradde) + ci(207, 98, 18, VIT, 0) + oga(210, 98) + ci(256, 132, 3.6, INK, 0) + st('M262 144 Q236 160 210 148', INK, 7) + rosig(202, 136)));

// ---- the panda and the birds
const pandahuvud = del(D54.panda, '150 98');
const pandan_rullar = golvet + gras([[30, 280], [276, 280]]) + ror('M204 176 C220 150 226 128 222 104', INK, 26) + ror('M236 196 C262 180 270 164 272 146', INK, 26) + el(222, 96, 13, 12, F.gra, 0) + el(272, 138, 12, 11, F.gra, 0)
  + sh('M110 150 C150 124 230 138 252 184 C264 226 240 272 184 278 C140 282 96 272 92 224 C88 192 92 164 110 150Z', VIT) + fl('M112 152 C136 136 160 134 176 138 C164 180 166 238 178 276 C140 280 100 270 94 226Z', INK) + st('M110 150 C150 124 230 138 252 184 C264 226 240 272 184 278 C140 282 96 272 92 224')
  + ror('M152 166 C166 140 168 118 162 94', INK, 26) + at(94, 186, .96, pandahuvud, -62) + st('M60 84 Q92 40 140 40 M88 100 Q106 74 134 68', INK, 7);

const VINGE = 'M172 128 C196 98 226 92 252 72 Q276 54 284 28 Q296 44 288 62 Q300 66 296 80 Q290 90 280 92 Q292 100 284 112 Q274 118 262 116 Q268 128 256 136 Q244 140 232 134 Q232 148 216 152 Q196 156 176 168Z';
const vingen = sh(VINGE, F.brun) + st('M280 92 Q264 92 250 98 M262 116 Q246 114 234 116 M232 134 Q216 132 206 134', INK, 6);
const ornhuvud = fran(D30.orn, '<path d="M184 62').replace(/<\/g>$/, '');
const berg = fl('M-4 304 L46 214 L74 246 L124 178 L172 244 L208 204 L304 304Z', F.gra) + fl('M124 178 L98 213 L112 224 L122 212 L136 226 L150 214Z M46 214 L32 239 L44 246 L52 238 L62 244 L68 239Z M208 204 L190 224 L204 234 L214 226 L228 226Z', VIT) + st('M-4 304 L46 214 L74 246 L124 178 L172 244 L208 204 L304 304', INK, 7);
const ornen_svavar = tavla('orn7', himmel() + K.moln(52, 206, .5) + K.moln(252, 212, .5) + at(0, 70, .8, berg.replace('M-4 304', 'M-4 304')).replace('translate(0 70) rotate(0) scale(0.8)', 'translate(0 86) rotate(0) scale(1 .72)'), at(18, -10, .88, sh('M130 170 L116 210 L134 206 L142 218 L150 208 L158 218 L166 206 L184 210 L170 170Z', VIT) + vingen + K.spegla(vingen) + sh('M150 98 C184 98 186 132 182 154 C178 176 166 188 150 188 C134 188 122 176 118 154 C114 132 116 98 150 98Z', F.brun) + zoom(24, 8, .84, ornhuvud)));

const masvinge = (c) => sh('M136 146 C128 108 96 52 28 10 C16 46 28 112 92 158Z', c) + fl('M28 10 C16 34 22 60 34 86 L70 48 C58 34 44 20 28 10Z', INK) + st('M136 146 C128 108 96 52 28 10 C16 46 28 112 92 158 M62 56 C64 90 82 120 108 142', INK, 7);
const brodet = (x, y, s, r = 0) => at(x, y, s, sh('M-46 -30 C-60 -52 -34 -62 -14 -58 H14 C34 -62 60 -52 46 -30 V36 Q46 46 36 46 H-36 Q-46 46 -46 36Z', F.bark) + fl('M-36 -30 C-46 -44 -28 -50 -12 -47 H12 C28 -50 46 -44 36 -30 V34 H-36Z', F.gradde) + prick([[-14, -20], [14, 4], [-10, 18], [16, -28]], F.ljus, 4), r);
const masen_tar_brodet = (p) => at(38, -6, 1, masvinge(F.stal)) + at(-6, 78, .8, sh('M66 120 L4 118 Q2 138 24 144 L90 148Z', INK) + ror('M120 160 L96 188 M144 164 L126 194', F.sol, 5) + sh('M58 116 C100 104 136 104 152 74 C154 40 174 20 202 20 C232 22 246 46 240 72 C234 92 240 104 232 126 C218 160 176 168 146 166 C104 164 72 146 58 116Z', VIT)) + at(4, 34, .96, masvinge(F.gra))
  + sh('M182 128 L222 140 L188 144Z', F.sol, 7) + brodet(238, 154, .84, 14) + sh('M184 112 C200 114 220 120 228 128 Q232 140 222 146 Q216 136 206 134 L184 134Z', F.sol, 7) + ci(212, 130, 4.5, F.rod, 0) + oga(163, 122, 1) + rosig(150, 142) + ror('M262 320 L250 272', p.shirt, 30) + palm(p, 246, 270, .6, -8) + streck('M196 210 L182 200 M286 218 L294 206');

const duvfot = (x, y) => ror(`M${x} ${y - 44} V${y - 8}`, F.ros, 5) + st(`M${x - 16} ${y} L${x} ${y - 10} L${x + 20} ${y}`, INK, 17) + st(`M${x - 16} ${y} L${x} ${y - 10} L${x + 20} ${y}`, F.ros, 5);
const DHALS = [[128, 158, 50], [178, 146, 38], [214, 168, 28], [228, 206, 26]];
const duvan_pickar = golvet + duvfot(110, 274) + duvfot(150, 274) + sh('M66 112 L12 62 Q-2 78 10 98 L56 150Z', F.natt) + hel(F.gra, slang([[62, 126, 24], [92, 146, 46], ...DHALS]), rund(62, 126, 24), rund(230, 212, 28)) + fl(slang([[190, 150, 35], [214, 168, 28], [223, 186, 26]]), F.tall) + fl(slang([[166, 145, 42], [178, 146, 38], [192, 151, 34]]), F.lila)
  + sh('M50 116 C88 98 146 122 160 160 C142 192 86 184 60 152Z', F.stal) + st('M92 122 L78 156 M120 132 L104 168', INK, 11) + sh('M222 236 L242 232 Q250 252 244 270 Q230 258 222 236Z', INK, 6) + oga(238, 206) + kula([[206, 270, 5], [264, 268, 6], [284, 272, 4.5], [186, 274, 4]], F.tra, 5) + streck('M270 182 Q278 196 278 212 M190 206 Q186 218 188 230');

const badfagel = fran(D7.fagel, '<path d="M66 158').replace(/<path d="M84 156 C112[^>]*>/, '');
const badvinge = sh('M96 178 C70 150 48 104 52 50 C98 56 150 96 172 150 C164 184 120 194 96 178Z', F.natt) + st('M80 82 C94 116 116 142 140 156', F.sjo, 6);
const fageln_badar = golvet + at(6, 8, .98, badfagel) + at(4, 0, .96, badvinge) + sh('M14 214 H286 Q276 280 206 282 H94 Q24 280 14 214Z', F.rav) + el(150, 214, 136, 22, F.rav) + fl('M34 214 Q34 200 60 200 q16 -12 32 0 q16 -12 32 0 q16 -12 32 0 q16 -12 32 0 q16 -12 32 0 Q268 202 266 214 Q220 230 150 230 Q80 230 34 214Z', F.sjo) + st('M36 210 Q42 200 60 200 q16 -12 32 0 q16 -12 32 0 q16 -12 32 0 q16 -12 32 0 q16 -12 32 0 Q262 202 266 210', INK, 6) + st('M96 218 H140 M176 216 H204', VIT, 6)
  + blott([[24, 178, 1], [22, 128, .9], [40, 90, .8], [270, 176, 1], [284, 136, .9], [150, 30, .9], [112, 24, .8]]);

// ---- spider, snail, butterflies, bee, beetle
const nat = (() => { const c = [150, 150], n = 10, v = (i) => (i * 36 + 18) * Math.PI / 180, q = (i, r) => [c[0] + Math.cos(v(i)) * r, c[1] + Math.sin(v(i)) * r].map((z) => +z.toFixed(1));
  return st(Array.from({ length: n }, (_, i) => `M${c.join(' ')} L${q(i, 240).join(' ')}`).join(' ') + ' ' + [34, 72, 110, 148].map((r) => 'M' + q(0, r).join(' ') + Array.from({ length: n }, (_, i) => ` Q${q(i + .5, r * .82).join(' ')} ${q(i + 1, r).join(' ')}`).join('')).join(' '), F.gra, 6); })();
const spindelkropp = fran(D7.spindel, '<path d="M118 130');
const spindeln_fangar_en_fluga = tavla('spi7', himmel() + nat, flugan(212, 204, .5) + st('M168 184 Q212 200 258 176 M166 212 Q212 226 258 208 M176 240 Q212 248 248 238', INK, 11) + st('M168 184 Q212 200 258 176 M166 212 Q212 226 258 208 M176 240 Q212 248 248 238', VIT, 4) + zoom(14, 4, .56, spindelkropp));

const snigelkropp = inre(D7.snigel), snigelhus = ci(116, 156, 88, F.rav) + st('M116 236 C62 224 48 178 64 146 C80 112 128 104 152 132 C172 160 154 194 126 194 C100 192 94 162 114 154', INK, 8);
const snigeln_drar_in_sig_i_skalet = ruta2(6, F.is, fl('M12 126 H288 V130 Q288 142 276 142 H24 Q12 142 12 130Z', F.blad) + st('M8 126 H292', INK, 6) + zoom(66, -15, .53, snigelkropp))
  + ruta2(154, F.is, fl('M12 274 H288 V278 Q288 290 276 290 H24 Q12 290 12 278Z', F.blad) + st('M8 274 H292', INK, 6) + zoom(66, 133, .53, ror('M216 160 L222 132 M242 164 L256 142', F.ljus, 5) + ci(223, 126, 10, F.ljus, 7) + ci(260, 136, 10, F.ljus, 7) + sh('M150 262 C186 250 178 164 206 152 C240 146 266 170 262 210 C260 244 246 264 218 264Z', F.ljus) + snigelhus + oga(220, 200, .85) + oga(247, 200, .85) + st('M226 224 q8 5 16 0', INK, 5)));

const pupphus = inre(D73.fjarilspuppa).replace(/<g transform="translate\(234 176\)[\s\S]*$/, '');
const fjarilen_kommer_ut_ur_puppan = zoom(-2, -14, 1, pupphus) + sh('M104 116 C126 124 150 152 154 190 C154 226 140 252 118 262 C96 240 88 206 88 176 C88 148 94 128 104 116Z', INK)
  + sh('M122 176 C130 146 150 132 162 136 Q176 116 192 126 Q212 120 214 138 Q232 146 222 162 C200 184 160 196 134 196Z', F.rav) + sh('M130 194 C120 210 124 232 138 236 Q142 254 160 248 Q176 258 184 242 Q202 238 196 222 C186 200 158 190 130 194Z', F.sol) + st('M144 178 Q166 152 194 142 M156 184 Q186 172 208 160 M146 206 Q160 220 164 234 M156 202 Q176 212 184 226', INK, 5)
  + ror('M112 186 L214 196', F.brun, 22) + st('M142 178 L140 202 M166 180 L164 204', INK, 6) + st('M196 208 L190 232 M178 208 L168 228', INK, 0) + st('M232 172 C234 150 246 140 262 140 M250 180 C260 164 272 160 284 164', INK, 7) + ci(264, 140, 7, INK, 0) + ci(286, 165, 7, INK, 0) + ci(234, 202, 33, F.ljus) + oga(230, 198, .95) + oga(252, 198, .9) + rosig(220, 216) + st('M232 214 Q242 222 252 214', INK, 6) + blott([[208, 262, .9], [168, 278, .8]]);

const landad = fran(D208.fjarilen_landar, '<path d="M190 150'), fjarilbild = landad.slice(0, landad.indexOf('<ellipse cx="28"'));
const fjarilen_suger_nektar = ror('M226 240 V292', F.blad, 10) + sh('M222 290 C208 266 180 262 156 270 C164 290 196 298 222 290Z', F.blad, 7) + [[158, 218, -24], [184, 236, 12], [226, 244, 0], [268, 236, -12], [288, 218, 24]].map(([x, y, r]) => el(Math.min(x, 266), y, 27, 19, F.ros, 8, r)).join('') + el(222, 214, 52, 20, F.ros) + el(222, 206, 38, 15, F.sol)
  + at(-66, -10, 1.02, fjarilbild) + st('M196 156 C240 146 258 172 226 212', INK, 17) + st('M196 156 C240 146 258 172 226 212', F.rav, 6);

const kupan = ror('M66 262 V286 M234 262 V286', F.tra, 9) + rr(36, 246, 228, 18, 7, F.tra) + [[210, 188, 34], [176, 192, 38], [140, 178, 38], [104, 146, 38], [70, 98, 36]].map(([y, b, h]) => rr(150 - b / 2, y, b, h, 17, F.sol)).join('') + sh('M150 44 C166 44 176 56 174 74 H126 C124 56 134 44 150 44Z', F.sol) + st('M82 194 h16 M190 194 h22 M104 158 h18 M176 158 h22 M118 122 h14 M166 122 h16 M136 88 h22', F.tra, 7) + sh('M122 246 V222 Q122 194 150 194 Q178 194 178 222 V246Z', INK, 5);
const biet_flyger_till_kupan = zoom(116, 74, .68, kupan) + kurva(6, [14, 262], [40, 290], [104, 262], [64, 178]) + zoom(-4, -2, .6, inre(D30.bi));

const klo = (l, w) => l.map(([d, x, y, v]) => ror(d, F.bark, w) + at(x, y, 1, st('M-9 -8 L0 0 L9 -8', INK, 6), v)).join('');
const skalbaggen_ligger_pa_rygg = golvet + klo([['M88 180 L58 146 L74 112', 78, 102, 20], ['M134 176 L118 134 L142 104', 149, 96, 36], ['M176 180 L186 142 L212 122', 221, 116, 58]], 4)
  + sh('M250 176 C240 150 252 132 270 130 Q276 142 264 150 L284 150 Q286 168 270 180Z', F.brun, 6) + ci(250, 204, 36, F.brun) + sh('M10 204 C14 256 76 282 128 282 C186 282 228 258 232 206 C230 186 214 182 200 182 C150 178 90 178 30 184 Q10 186 10 204Z', F.tall) + sh('M176 180 C206 176 232 186 232 206 C230 244 208 264 178 274 C194 242 194 210 176 180Z', F.sjo) + st('M36 230 C52 252 80 264 108 266', F.blad, 8) + st('M12 214 C60 226 130 228 184 218', INK, 6)
  + sh('M26 190 C40 166 84 158 122 158 C160 158 200 168 214 188 C180 206 60 208 26 190Z', F.brun) + st('M78 164 Q70 182 78 200 M122 160 V203 M166 164 Q174 182 166 199', INK, 6)
  + klo([['M66 186 L22 160 L28 114', 29, 104, 0], ['M110 188 L88 136 L104 82', 107, 72, 14], ['M154 186 L170 134 L160 78', 158, 68, -10]], 6) + ci(262, 200, 17, VIT, 0) + oga(265, 200, .95) + st('M254 226 Q264 220 274 224', INK, 6) + streck('M8 92 Q8 76 16 64 M190 60 Q200 72 204 86');

// ---- the sea
const simfisk = inre(D30.fisk_djur).split('<circle cx="2')[0];
const liten = (x, y, s = .25) => zoom(x - 150 * s, y - 150 * s, s, FISK);
const FISK = sh('M86 150 C60 110 34 90 14 92 C26 120 28 134 26 150 C28 166 26 184 14 212 C36 212 62 190 86 150Z', F.rav) + sh('M108 98 C118 56 168 40 206 58 C206 80 208 92 214 104Z', F.rav) + sh('M72 150 C96 96 146 80 194 84 C250 90 284 124 284 154 C284 186 250 216 194 220 C146 222 96 204 72 150Z', F.orange) + ci(240, 138, 19, INK, 0) + ci(234, 130, 7, VIT, 0);
const fiskarna_simmar_i_stim = tavla('sti7', himmel(F.sjo) + sjogras([[22, 304, 60], [280, 304, 70, F.blad], [256, 304, 40]]) + kula([[270, 40, 7], [258, 22, 5]], F.is, 5),
  [[112, 54], [182, 60], [80, 96], [150, 102], [220, 104], [50, 140], [118, 146], [186, 150], [248, 150], [80, 188], [150, 194], [220, 194], [114, 236], [184, 240]].map(([x, y]) => liten(x, y)).join(''));

const blackfisken_sprutar_black = tavla('bla7', himmel(F.sjo) + sh(ull(84, 222, 74, 52, 11, 28), INK) + sh(ull(136, 178, 32, 28, 8, 16), INK) + sh(ull(156, 146, 16, 14, 7, 9), INK) + st('M42 214 q14 -16 28 0 q14 16 28 0 M66 244 q14 -14 28 0 q14 14 28 0 M122 182 q10 -12 20 0', F.gra, 7) + kula([[36, 138, 12], [66, 122, 7], [188, 262, 11], [216, 274, 6]], INK, 6) + kula([[264, 44, 8], [278, 22, 5]], F.is, 5), at(200, 98, 1, zoom(-150 * .6, -130 * .6, .6, inre(D30.blackfisk)), 38));

const puff = (s, x, y, tagg) => zoom(x - 150 * s, y - 162 * s, s, tagg ? inre(D73.blasfisk) : fran(inre(D73.blasfisk), '<path d="M60 158'));
const blasfisken_blaser_upp_sig = ruta2(6, F.sjo, at(0, 76 * .28, 1, `<g transform="scale(1 .72)">` + puff(.44, 150, 76, false) + '</g>') + kula([[222, 48, 6], [234, 32, 4.5]], F.is, 5)) + ruta2(154, F.sjo, puff(.53, 150, 224, true) + st('M66 200 Q56 224 66 248 M234 200 Q244 224 234 248', VIT, 6));

// ---- from far away
const surhuvud = (d) => ci(-56, -8, 14, INK) + ci(56, -8, 14, INK) + sh('M0 -58 C38 -58 58 -34 58 -6 C58 22 34 34 20 48 Q0 62 -20 48 C-34 34 -58 22 -58 -6 C-58 -34 -38 -58 0 -58Z', F.ljus) + par(el(27, -4, 21, 18, INK, 0, 20)) + ci(-25, -5, 15, VIT, 0) + ci(24, -5, 15, VIT, 0) + oga(-25 + d, -6, .78) + oga(24 + d, -6, .78) + fl('M0 8 C14 8 20 24 17 40 Q0 54 -17 40 C-20 24 -14 8 0 8Z', F.gradde) + at(0, 24, 1.3, nos(0, 0)) + le(0, 37, 10);
const surkropp = inre(D72.surikat), surstart = surkropp.indexOf('<path', 5), surslut = surkropp.lastIndexOf('<g transform="translate(150 74)');
const surikaten_vaktar = tavla('sur7', himmel(F.gradde) + ci(48, 54, 24, F.sol) + mark(236, F.ljus, 6) + sh('M4 312 C30 242 84 212 150 212 C216 212 270 242 296 312Z', F.sol) + el(214, 288, 46, 48, INK, 6) + at(214, 276, .62, surhuvud(5)), at(26, 14, .82, surkropp.slice(surstart, surslut) + at(150, 74, 1.02, surhuvud(7))));

const krok = (x, y) => [-13, 0, 13].map((d) => st(`M${x + d} ${y + 22} C${x + d - 4} ${y - 18} ${x + d + 3} ${y - 24} ${x + d + 4} ${y - 14}`, INK, 14) + st(`M${x + d} ${y + 22} C${x + d - 4} ${y - 18} ${x + d + 3} ${y - 24} ${x + d + 4} ${y - 14}`, F.gradde, 4)).join('');
const klon = (x, y, r = 0) => at(x, y, 1, [-11, 0, 11].map((d) => st(`M${d} -4 V14`, INK, 13) + st(`M${d} -4 V14`, F.gradde, 4)).join(''), r);
const senghuvud = del(D72.sengangare, '202 194');
const sengangaren_hanger = ror('M14 40 C90 30 210 46 286 34', F.brun, 18) + lov(40, 48, 100, 1) + lov(262, 46, 70, 1) + lov(26, 34, -30, .8) + klon(112, 276, 6) + klon(186, 276, -6)
  + hel(F.tra, slang([[108, 172, 24], [82, 112, 18], [88, 56, 16]]), slang([[192, 172, 24], [218, 112, 18], [212, 56, 16]]), slang([[124, 226, 24], [108, 250, 18], [112, 268, 15]]), slang([[176, 226, 24], [192, 250, 18], [186, 268, 15]]), 'M150 122 C202 122 212 168 208 204 C204 240 184 252 150 252 C116 252 96 240 92 204 C88 168 98 122 150 122Z') + el(150, 218, 30, 22, F.ljus, 0) + krok(88, 38) + krok(212, 38) + at(150, 146, .96, senghuvud) + streck('M44 214 Q48 238 62 252 M256 214 Q252 238 238 252');

const KAM = D73.kameleont.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '').replace(/^(<path[^>]*>){2}/, '').replace(/^<g[^>]*><g[^>]*>(<path[^>]*>){2}<\/g><\/g>/, '');
const kameleonten_fangar_en_fluga = ror('M10 266 C80 252 170 274 290 254', F.brun, 16) + lov(262, 250, -50, .9) + zoom(-2, 94, .72, KAM) + sh('M206 186 L174 184 Q184 206 204 196Z', MUN, 6) + ror('M196 190 C236 192 246 150 236 108', F.ros, 9) + flugan(232, 60, .42) + el(236, 104, 15, 12, F.ros, 7);

const tagg = (x, y, l, v) => at(x, y, 1, sh(`M-9 0 L-7 ${-l * .7} L0 ${-l} L7 ${-l * .7} L9 0Z`, VIT, 3) + fl(`M-8 ${-l * .28} H8 L7.5 ${-l * .46} H-7.5Z M-7 ${-l * .7} H7 L0 ${-l}Z`, INK), v);
const PIGG = fran(inre(D101.piggsvin), '<path d="M96 214'), piggben = PIGG.slice(0, PIGG.indexOf('<g transform')), piggnos = PIGG.slice(PIGG.lastIndexOf('</g>') + 4);
const piggsvinet_sparrar_ut_taggarna = ruta2(6, F.is, fl('M12 130 H288 Q288 142 276 142 H24 Q12 142 12 130Z', F.blad) + st('M8 130 H292', INK, 6) + zoom(60, -14, .53, [[120, 160, 100, -96], [100, 176, 100, -98], [90, 196, 90, -100], [84, 214, 80, -102]].map((a) => tagg(...a)).join('') + piggben + [[190, 164, 90, -94], [176, 184, 96, -94], [184, 204, 100, -95], [168, 222, 90, -96]].map((a) => tagg(...a)).join('') + piggnos))
  + ruta2(154, F.is, fl('M12 278 H288 Q288 290 276 290 H24 Q12 290 12 278Z', F.blad) + st('M8 278 H292', INK, 6) + zoom(64, 148, .485, [[70, 222, 74, -112], [66, 206, 92, -98], [68, 190, 106, -84], [76, 176, 116, -69], [90, 164, 122, -54], [108, 156, 126, -39], [128, 150, 126, -24], [150, 148, 120, -9], [172, 148, 104, 6], [192, 148, 84, 22]].map((a) => tagg(...a)).join('') + piggben + [[104, 214, 66, -88], [120, 190, 72, -64], [146, 206, 62, -60], [152, 178, 62, -34], [184, 180, 50, -14]].map((a) => tagg(...a)).join('') + piggnos) + streck('M52 214 L36 206 M72 176 L58 164 M150 166 L156 162'));

const tvathuvud = del(D101.tvattbjorn, '194 114');
const tvattbjornen_tvattar_maten = tavla('tva7', himmel(F.gradde) + fl('M-4 150 Q80 138 150 146 T304 142 V304 H-4Z', F.blad) + st('M-4 150 Q80 138 150 146 T304 142', INK, 7) + gras([[34, 196], [272, 190]]) + ror('M92 210 C58 214 28 200 30 164 C32 146 40 136 48 126', F.gra, 34) + st('M34 194 L58 180 M20 154 L46 160', INK, 13)
    + sh('M150 130 C210 130 232 180 230 250 H70 C68 180 90 130 150 130Z', F.gra) + fl('M-4 226 q19 -14 38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0 V304 H-4Z', F.sjo) + st('M-4 226 q19 -14 38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0 t38.5 0', INK, 7) + vag(20, 262) + vag(236, 262) + vag(126, 284),
  at(150, 88, .9, tvathuvud) + ror('M94 164 C76 194 82 226 112 232', F.gra, 24) + ror('M206 164 C224 194 218 226 188 232', F.gra, 24) + at(150, 222, 1.45, sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 5.5) + st('M0 -14 Q0 -24 6 -28', INK, 5)) + ror('M108 232 L122 230 M192 232 L178 230', INK, 12) + st('M116 220 L130 218 M116 231 L130 231 M118 241 L130 243 M184 220 L170 218 M184 231 L170 231 M182 241 L170 243', INK, 9) + blott([[66, 206, .8], [236, 206, .8]]));

const lera = F.bark, noshorningen_badar_i_lera = el(150, 240, 142, 40, lera) + at(8, 2, .95, inre(D54.noshorning))
  + sh('M62 128 C84 104 120 102 146 106 C172 110 184 104 194 110 C200 128 190 142 180 138 C176 130 168 132 166 144 C164 160 150 158 148 146 C146 134 134 134 130 146 C128 170 112 170 110 150 C108 138 96 138 92 152 C88 164 76 160 76 148 C74 138 60 140 62 128Z', lera, 7) + el(222, 194, 14, 9, lera, 0) + ci(200, 214, 7, lera, 0)
  + sh('M8 244 C20 222 44 232 58 222 C78 212 92 230 112 222 C136 212 148 232 170 224 C194 214 208 234 230 226 C252 220 284 224 292 244 C292 274 230 288 150 288 C70 288 8 274 8 244Z', lera) + st('M46 254 Q70 244 94 254 M150 262 Q176 252 202 262 M224 246 Q240 240 256 246', F.brun, 7) + kula([[26, 206, 7], [16, 184, 5], [282, 210, 6]], lera, 6);

const pelvinge = (c) => sh('M118 178 C104 122 72 66 22 38 C8 74 24 140 78 184Z', c) + fl('M22 38 C10 64 18 104 40 142 L66 92 C54 70 40 50 22 38Z', INK) + st('M118 178 C104 122 72 66 22 38 C8 74 24 140 78 184 M58 82 C60 118 74 150 98 172', INK, 7);
const pelikanen_fangar_fisk = vattnet(246) + vag(30, 272) + vag(226, 272) + at(28, -4, .9, pelvinge(F.stal)) + ror('M66 214 L36 232 M84 220 L58 240', F.rav, 6) + sh('M30 176 L6 170 Q6 192 34 200Z', VIT)
  + hel(VIT, slang([[118, 180, 32], [146, 148, 20], [146, 110, 15], [138, 84, 16], [150, 66, 20]]), rund(148, 72, 25), 'M22 184 C48 156 104 152 142 174 C170 194 160 226 118 230 C70 232 32 220 22 184Z') + at(-6, 4, .96, pelvinge(VIT))
  + at(226, 92, .86, sh('M54 -10 L84 -38 Q82 -16 92 0 L58 8Z', F.sjo, 7) + sh('M-46 22 C-36 -18 20 -36 66 -8 C48 34 -14 52 -46 22Z', F.sjo) + oga(-18, 4, .9) + st('M4 -16 Q14 4 2 24', INK, 5), -6)
  + sh('M164 86 C160 150 186 196 224 188 C260 178 280 146 286 118 C246 130 200 118 164 86Z', F.orange) + st('M190 128 Q204 156 224 162', F.rav, 7) + sh('M160 42 C196 22 240 8 276 10 Q286 18 278 28 C240 36 204 54 172 80Z', F.sol) + oga(146, 66, .95) + blott([[210, 214, .8], [246, 206, .9]]);

const alla = { ormen_ligger_ihoprullad, odlan_solar, grodan_fangar_en_fluga, grodan_simmar, pandan_rullar, ornen_svavar, masen_tar_brodet, duvan_pickar, fageln_badar, spindeln_fangar_en_fluga, snigeln_drar_in_sig_i_skalet, fjarilen_kommer_ut_ur_puppan, fjarilen_suger_nektar, biet_flyger_till_kupan, skalbaggen_ligger_pa_rygg, fiskarna_simmar_i_stim, blackfisken_sprutar_black, blasfisken_blaser_upp_sig, surikaten_vaktar, sengangaren_hanger, kameleonten_fangar_en_fluga, piggsvinet_sparrar_ut_taggarna, tvattbjornen_tvattar_maten, noshorningen_badar_i_lera, pelikanen_fangar_fisk };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { noshorningen_badar_i_lera: [0, -16], pelikanen_fangar_fisk: [2, 4, .96], ormen_ligger_ihoprullad: [-8, 0], odlan_solar: [3, 3, .98], duvan_pickar: [5, 0], snigeln_drar_in_sig_i_skalet: [3, 3, .98], blasfisken_blaser_upp_sig: [3, 3, .98], piggsvinet_sparrar_ut_taggarna: [3, 3, .98], fjarilen_kommer_ut_ur_puppan: [9, 6, .95], biet_flyger_till_kupan: [4, 4, .97], sengangaren_hanger: [7, 4, .95], kameleonten_fangar_en_fluga: [9, 8, .94], pandan_rullar: [16, 0, .94], masen_tar_brodet: [14, 6, .95], fjarilen_suger_nektar: [2, 6, .98] };
export const B = lagg(alla, plats);
