// Concepts, fifth part: how things are and where on a thing. The one the word means large and in colour, its opposite the same thing pale.
import * as K from './kit.mjs';
import { nar, barn, tofs, van, blek, inom, ogon, kinder, nacke } from './delar.mjs';
import { fg, stor } from './42-verb1.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as SAKER } from './8-saker.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, BARN } = K;
const VIT = '#fff', golv = K.golv(280, 10, 290);

// ---- helpers
const nyp = (p, x, y, r = 0, d = 1) => { const t = 'M4 7 Q20 17 44 14', i = 'M2 -7 Q20 -20 46 -12'; return at(x, y, 1, `<g transform="scale(1 ${d})">` + ci(52, 3, 28, INK, 0) + st(t, INK, 28) + st(t, p.skin, 14) + st(i, INK, 29) + st(i, p.skin, 15) + ci(52, 3, 21, p.skin, 0) + el(38, 1, 23, 7.5, p.skin, 0) + st('M12 2 Q26 4 38 2', INK, 5) + '</g>', r); }; // 17-hander
const klipp = (n, d, i) => `<clipPath id="b5${n}"><path d="${d}"/></clipPath><g clip-path="url(#b5${n})">${i}</g>`;
const prick = (l, c, w = 7) => st(l.map(([x, y]) => `M${x} ${y} h.1`).join(' '), c, w);

// ---- a dog with hair down to the ground and over its eyes
const lockar = (x1, x2, y, n, h, k = .5) => Array.from({ length: n }, (_, i) => { const w = (x2 - x1) / n, x = x2 - i * w, d = i % 2 ? h : h * .72; return `Q${(x - w * .1).toFixed(1)} ${y + d * k} ${(x - w * .62).toFixed(1)} ${y + d} Q${(x - w * .7).toFixed(1)} ${y + d * k} ${(x - w).toFixed(1)} ${y}`; }).join(' '); // tips of hair from the right to the left
const har = (l, c = F.bark) => st(l.map(([x, y, h, b = 6]) => `M${x} ${y} q${b} ${h / 2} -${b / 2} ${h}`).join(' '), c, 6);
const lurvig = [84, 128, 176, 216].map((x) => el(x, 272, 17, 11, F.ljus, 7)).join('') + sh(`M50 130 Q30 78 6 72 Q4 96 14 104 Q-2 108 6 126 Q-2 140 12 148 Q14 170 44 168 Z`, F.ljus)
  + sh(`M40 160 Q50 106 116 104 H200 Q246 120 246 214 ${lockar(30, 246, 214, 7, 58)} Q28 186 40 160Z`, F.ljus) + har([[72, 146, 56], [104, 130, 60], [140, 150, 56], [60, 206, 32], [96, 210, 36], [130, 222, 34], [164, 214, 36], [122, 180, 30]])
  + sh(`M212 18 Q270 14 284 72 Q300 110 290 150 L276 142 L272 170 L256 156 L244 182 L226 166 L208 184 L196 160 L176 172 L172 146 L154 154 Q140 112 156 74 Q170 22 212 18Z`, F.ljus) + sh('M196 142 Q220 160 246 142 L240 166 Q221 178 202 166Z', F.ros, 6) + el(221, 126, 19, 14, INK, 0) + el(215, 121, 6, 3.5, VIT, 0)
  + sh('M212 18 Q176 30 166 78 L178 72 L176 104 L192 92 L196 116 L210 98 L222 112 L232 96 L246 114 L250 90 L264 102 L264 72 L276 78 Q266 28 212 18Z', F.ljus, 7) + har([[212, 34, 44, 4], [190, 48, 34], [236, 44, 38, -6], [170, 104, 34, 4], [276, 104, 32, -2], [252, 118, 30, -2]]);

// ---- three things, each in two shapes
const visare = (x, y) => st(`M${x} ${y - 22} V${y} H${x + 16}`, INK, 7), ruta3 = (x, y) => st(`M${x} ${y - 38} V${y + 38} M${x - 38} ${y} H${x + 38}`, INK, 6), chok = (x, y) => [[-16, -14], [12, -18], [18, 10], [-10, 16]].map(([a, b]) => rr(x + a - 6, y + b - 6, 12, 12, 4, F.brun, 5)).join('');
const runda = (y) => ci(54, y, 42, F.rod) + ci(54, y, 28, VIT, 6) + visare(54, y) + ci(150, y, 42, F.ljus) + chok(150, y) + ci(246, y, 42, F.is) + ruta3(246, y);
const kantiga = (y) => rr(13, y - 41, 82, 82, 7, F.rod) + rr(27, y - 27, 54, 54, 4, VIT, 6) + visare(54, y) + rr(109, y - 41, 82, 82, 7, F.ljus) + chok(150, y) + rr(205, y - 41, 82, 82, 7, F.is) + ruta3(246, y);

// ---- trees, planks, frames
const gran = (x, y) => stor(x, y, .64, K.gran(0, 0));
const tatt = (y) => [38, 78, 118, 158, 198, 238, 262].map((x) => gran(x, y - 16)).join('') + [44, 80, 116, 150, 186, 222, 256].map((x) => gran(x, y)).join('') + st(`M8 ${y} H292`, INK, 8), glest = (y) => [52, 246].map((x) => gran(x, y)).join('') + st(`M8 ${y} H292`, INK, 8);
const tavla = (x, y, r) => at(x, y, 1, st('M-36 -76 L0 -112 L36 -76', INK, 6) + rr(-58, -78, 116, 156, 6, F.sol) + rr(-42, -62, 84, 124, 3, F.is, 6) + sh('M-42 62 V22 Q-12 0 12 22 Q28 10 42 20 V62Z', F.blad, 6) + ci(16, -32, 12, F.sol, 5), r) + ci(x, y - 112, 8, F.gra, 6);
const adring = (x, y, w, h) => (h > w ? st(`M${x + w * .35} ${y + 24} v44 M${x + w * .65} ${y + h * .45} v56 M${x + w * .35} ${y + h - 60} v34`, F.tra, 5) : st(`M${x + 20} ${y + h * .35} h40 M${x + w * .45} ${y + h * .65} h50 M${x + w - 62} ${y + h * .35} h36`, F.tra, 5));
const planka = (x, y, w, h) => rr(x, y, w, h, 6, F.ljus) + adring(x, y, w, h);

// ---- socks, books, ducks
const sock = (x, y, c, m, r = 0) => stor(x, y, .82, sh('M-28 -92 H28 V10 Q30 24 52 34 Q76 46 64 72 Q56 88 30 82 Q-28 68 -28 20Z', c) + m + sh('M-32 -98 H32 V-68 H-32Z', VIT), r); // 2-hemma
const rander = (c) => fl('M-24 -44 H24 V-26 H-24Z M-24 -8 H24 V10 H-24Z', c), prickar = (c) => prick([[-8, -46], [12, -28], [-10, -10], [10, 10], [2, 36], [32, 52]], c, 14), klyka = (x, y) => rr(x - 7, y - 22, 14, 38, 5, F.tra, 6);
const bokrygg = (x, y, w, c, h = 27) => rr(x, y, w, h, 5, c, 7) + fl(`M${x + 18} ${y + 4} h10 v${h - 8} h-10Z M${x + w - 28} ${y + 4} h10 v${h - 8} h-10Z`, F.gradde);
const anka = (x, y, s = 1, r = 0) => stor(x, y, s, sh('M-30 4 C-38 40 34 44 38 6 Q38 -4 30 -8 Q18 2 4 0 L-20 -4Z', F.sol, 7) + st('M4 14 Q14 24 24 12', INK, 5) + ci(-12, -18, 21, F.sol, 7) + sh('M-28 -20 Q-44 -20 -46 -10 Q-36 -4 -28 -10Z', F.rav, 5) + ci(-17, -23, 4, INK, 0), r);

// ---- a mountain with a flag, the sea with its floor
const BERG = 'M6 282 L118 74 Q132 52 146 74 L186 146 L206 120 Q216 108 226 122 L294 282Z';
const berget = st('M132 62 V14', INK, 8) + sh('M134 14 L182 28 L134 44Z', F.rod, 6) + sh(BERG, F.gra) + sh('M101 104 L118 74 Q132 52 146 74 L163 104 L148 96 L136 112 L122 96 L112 112Z', VIT, 7) + st('M120 168 L108 206 M160 178 L172 214 M212 162 L220 196', INK, 6);
const havet = (() => { const sjogras = (x, h, c) => st(`M${x} 262 q-14 -${h / 3} 0 -${h / 1.5} q12 -${h / 6} 2 -${h / 3}`, INK, 20) + st(`M${x} 262 q-14 -${h / 3} 0 -${h / 1.5} q12 -${h / 6} 2 -${h / 3}`, c, 8);
  return [rr(8, 74, 284, 218, 14, F.is) + st('M10 78 q18 -14 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t28 0', INK, 7) + sh('M96 58 H206 Q200 88 180 88 H122 Q102 88 96 58Z', F.rod, 7) + st('M150 58 V12', INK, 7) + sh('M156 14 L192 50 H156Z', VIT, 6) + sh('M160 138 Q190 112 216 138 L236 122 V156 L216 140 Q190 166 160 138Z', F.rav, 6) + ci(176, 134, 4, INK, 0),
    sjogras(44, 66, F.tall) + sjogras(68, 44, F.blad) + sjogras(262, 72, F.tall) + sh('M10 244 Q60 226 110 240 T204 238 T290 236 V278 Q290 292 278 292 H22 Q10 292 10 278Z', F.sol) + sh('M200 246 C196 214 226 206 246 218 Q262 230 254 250Z', F.gra, 7) + at(122, 244, 1, sh([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const v = i * Math.PI / 5 - Math.PI / 2, k = i % 2 ? 13 : 29; return `${i ? 'L' : 'M'}${(Math.cos(v) * k).toFixed(1)} ${(Math.sin(v) * k).toFixed(1)}`; }).join(' ') + 'Z', F.rod, 7), 12) + prick([[60, 268], [92, 276], [164, 272], [190, 262], [236, 270], [268, 264]], F.bark, 8)]; })();

// ---- a book, front and back; a box, inside and outside
const omslag = (fram) => rr(-66, -96, 138, 200, 5, VIT) + rr(-74, -104, 142, 204, 8, F.sjo) + st(fram ? 'M-54 -104 V100' : 'M48 -104 V100', INK, 6)
  + (fram ? rr(-40, -88, 94, 40, 6, F.sol, 6) + st('M-24 -74 H38 M-10 -61 H24', INK, 6) + ci(-24, -12, 13, F.bark, 6) + ci(38, -12, 13, F.bark, 6) + ci(7, 22, 42, F.bark, 7) + el(7, 36, 18, 14, F.ljus, 0) + el(-8, 16, 5, 7, INK, 0) + el(22, 16, 5, 7, INK, 0) + el(7, 30, 7, 5, INK, 0) + st('M0 42 Q7 47 14 42', INK, 4.5)
    : st('M-54 -76 H28 M-54 -56 H28 M-54 -36 H28 M-54 -16 H-6', VIT, 7) + rr(-44, 28, 74, 50, 4, VIT, 6) + st('M-32 40 V66 M-14 40 V66 M4 40 V66 M18 40 V66', INK, 5) + st('M-23 40 V66 M-5 40 V66', INK, 3));
const bocker = (fram) => blek(at(226, 172, .84, omslag(!fram))) + at(94, 148, 1.1, omslag(fram));
const RAND = 'M22 104 L150 44 L278 104 L150 168Z', ladan = (() => { const ute = sh('M22 104 L150 168 V286 L22 216Z', F.sjo) + sh('M278 104 L150 168 V286 L278 216Z', F.sjo) + [[52, 148], [86, 166], [120, 184], [52, 194], [86, 212], [120, 230]].flatMap(([x, y]) => [[x, y], [300 - x, y]]).map(([x, y]) => ci(x, y, 8, VIT, 0)).join('') + st(RAND);
  const inne = sh(RAND, F.sol) + klipp('l', RAND, fl('M22 178 L150 118 L278 178 V200 H22Z', F.orange) + st('M150 44 V118 M22 178 L150 118 L278 178', INK, 6) + st('M54 90 V140 M86 75 V140 M118 60 V130 M182 60 V130 M214 75 V140 M246 90 V140', F.rod, 9)) + st(RAND); return [inne, ute]; })();
const boks = (k) => at(150 - 150 * .98, 0, .98, k ? blek(ladan[0]) + ladan[1] + st('M22 104 L150 168 L278 104') : blek(ladan[1]) + ladan[0]);

const R = (v) => (v ? 'M-32 78 V-78 H10 C62 -78 62 6 10 6 H-32 M8 6 L44 78' : '');

const [tat, gles] = [blek(glest(286)) + tatt(136), blek(tatt(286)) + glest(136)];
const [rund, fyrkantig] = [blek(kantiga(222)) + runda(78), blek(runda(222)) + kantiga(78)];

export const B = {
  luden: blek(stor(8, 2, .42, DJUR.hund)) + at(8, 8, .96, lurvig),
  fluffig: blek(sh('M28 252 Q30 244 46 252 Q150 238 254 252 Q270 244 272 252 Q262 266 272 286 Q262 292 250 284 Q150 292 50 284 Q38 292 28 286 Q38 266 28 252Z', F.is, 7) + st('M52 262 Q70 266 82 264 M248 262 Q230 266 218 264', INK, 5)) + at(6, -10, .96, sh('M34 88 Q26 62 52 72 Q150 28 248 72 Q274 62 266 88 Q300 146 266 206 Q276 232 248 222 Q150 258 52 222 Q24 232 34 206 Q0 146 34 88Z', F.is) + st('M50 90 Q66 100 74 118 M250 90 Q234 100 226 118 M50 204 Q66 194 74 178 M250 204 Q234 194 226 178', INK, 6) + st('M92 84 Q150 62 206 84', VIT, 9))
    + [[66, 26, -30], [150, 20, 14], [236, 26, 38]].map(([x, y, r]) => at(x, y, 1, sh('M-26 0 Q-10 -18 26 -4 Q10 16 -26 0Z', VIT, 5) + st('M-36 2 L10 -3', INK, 4), r)).join(''),
  rund, fyrkantig,
  platt: (() => { const k = .3, y0 = 224, v = (n) => (y0 + (n - 150) * k).toFixed(1); // the football of 8-saker with no air left: every point pressed down
    return blek(stor(60, -4, .6, SAKER.fotboll)) + golv + sh('M20 222 C16 262 60 278 90 278 H210 C240 278 284 262 280 222Z', VIT) + SAKER.fotboll.replace(/ d="([^"]*)"/g, (_, d) => ` d="${d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (q, a, b) => `${a} ${v(+b)}`)}"`).replace(/cy="([\d.]+)" rx="([\d.]+)" ry="([\d.]+)"/g, (_, y, rx, ry) => `cy="${v(+y)}" rx="${rx}" ry="${ry * k}"`); })(),
  seg: (p) => { const t = tofs(p), a = t ? 124 : 118, b = t ? 152 : 154; return at(...(t ? [2, 4, .8] : [-22, 0, .88]), nar(p, 'ingen', ogon(4, -4) + st('M-38 -20 L-15 -13 M42 -20 L19 -13', INK, 6.5) + kinder(0, -2) + sh('M-24 20 Q0 26 28 20 Q26 46 2 46 Q-22 46 -24 20Z', VIT, 6) + st('M-22 32 H26', INK, 4)))
    + sh(`M${a - 18} ${b - 8} H${a + 20} Q${a + 22} ${b + 20} ${a + 44} ${b + 36} Q${a + 66} ${b + 48} 208 178 L222 214 Q${a + 74} ${b + 64} ${a + 36} ${b + 50} Q${a - 14} ${b + 26} ${a - 18} ${b - 8}Z`, F.bark, 7) + st(`M${a + 2} ${b + 4} Q${a + 14} ${b + 30} ${a + 40} ${b + 43} Q${a + 70} ${b + 54} 212 194`, F.ljus, 5) + at(228, 192, 1, rr(-26, -32, 58, 64, 10, F.bark) + st('M-10 -16 H14', F.ljus, 6), 14)
    + ror('M326 306 L296 236', p.shirt, 36) + nyp(p, 246, 196, 32); },
  smulig: el(150, 252, 138, 34, F.is) + el(150, 246, 98, 20, F.is, 5) + at(92, 130, 1, sh('M-60 -58 Q-56 -66 -48 -66 H34 L22 -40 L44 -18 L20 6 L40 30 L18 58 H-48 Q-60 58 -60 46Z', F.ljus) + prick([[-36, -40], [-8, -42], [-36, -8], [-6, -8], [-36, 26], [-8, 30]], F.bark, 11), -14) + at(214, 128, 1, sh('M-28 -66 H48 Q60 -66 60 -54 V46 Q60 58 48 58 H-40 L-20 32 L-42 8 L-18 -16 L-40 -40Z', F.ljus) + prick([[12, -40], [38, -40], [10, -6], [38, -6], [8, 28], [38, 28]], F.bark, 11), 12)
    + [[146, 92, 9], [156, 134, 11], [138, 168, 8], [160, 190, 10], [120, 206, 9], [84, 214, 8], [190, 212, 9], [226, 214, 7], [146, 222, 11], [62, 238, 10], [96, 246, 12], [128, 250, 8], [170, 246, 12], [204, 242, 9], [238, 244, 11], [186, 264, 8], [112, 268, 9], [150, 268, 7]].map(([x, y, r], i) => at(x, y, 1, sh(`M${-r} ${r * .5} L${-r * .5} ${-r * .8} L${r * .7} ${-r} L${r} ${r * .4} L${r * .1} ${r}Z`, i % 4 ? F.ljus : F.tra, 5), i * 40)).join(''),
  kramig: at(4, 6, .97, sh('M54 196 C50 160 92 150 112 160 C118 128 166 118 184 144 C214 134 250 158 246 196Z', F.gradde) + st('M92 184 Q112 164 140 178 Q166 190 196 172 M130 150 Q150 138 170 152', F.ljus, 7) + sh('M26 194 H274 Q272 286 196 286 H104 Q28 286 26 194Z', F.sjo) + st('M50 214 Q54 246 76 260', VIT, 8)
    + sh('M136 88 C128 116 142 130 134 152 Q150 170 170 152 C164 132 178 112 172 88Z', F.gradde, 7) + st('M148 112 Q156 122 150 140', F.ljus, 6) + ror('M196 84 L286 28', F.stal, 7) + sh('M96 74 Q96 112 150 112 Q204 112 206 74Z', F.stal) + sh('M90 78 C78 50 112 40 124 48 C128 22 154 12 170 6 C166 22 178 28 186 40 C212 40 222 60 210 78 Q150 92 90 78Z', F.gradde) + st('M112 66 Q136 50 160 62 Q178 68 192 58', F.ljus, 7)),
  elastisk: (p) => { const band = (x1, x2, y, h, w) => { const d = `M${x1 + h} ${y - h} H${x2 - h} Q${x2} ${y - h} ${x2} ${y} Q${x2} ${y + h} ${x2 - h} ${y + h} H${x1 + h} Q${x1} ${y + h} ${x1} ${y} Q${x1} ${y - h} ${x1 + h} ${y - h}Z`; return st(d, INK, w + 12) + st(d, F.rod, w); }, par2 = (x1, x2, y, h, w) => band(x1, x2, y, h, w) + ror(`M-20 ${y + 44} L${x1 - 44} ${y + 14}`, p.shirt, 30) + ror(`M320 ${y + 44} L${x2 + 44} ${y + 14}`, p.shirt, 30) + nyp(p, x1 + 10, y, 170, -1) + nyp(p, x2 - 10, y, 10);
    return blek(par2(108, 192, 72, 30, 10)) + par2(44, 256, 210, 17, 10); },
  tat: inom(tat, .95), gles: inom(gles, .95),
  sned: blek(at(30, 28, .9, tavla(220, 158, 0))) + at(114, 60, .96, tavla(0, 112, 0), 16),
  lodrat: golv + blek(planka(170, 234, 122, 42)) + planka(38, 16, 52, 260) + st('M128 22 V196', INK, 6) + ci(128, 22, 8, F.gra, 6) + sh('M112 198 H144 L142 222 L128 252 L114 222Z', F.rod, 7),
  vagrat: golv + blek(planka(238, 22, 48, 254)) + planka(12, 214, 208, 62) + rr(30, 142, 172, 70, 10, F.sol) + rr(76, 156, 80, 40, 18, F.blad, 6) + st('M100 156 V196 M132 156 V196', INK, 5) + el(116, 172, 11, 8, VIT, 5) + ci(53, 177, 13, F.gra, 6) + ci(179, 177, 13, F.gra, 6),
  par: inom(st('M6 50 Q150 74 294 50', INK, 7) + blek(sock(36, 146, F.sol, prickar(F.rod)) + klyka(36, 58) + sock(238, 146, F.blad, rander(F.lila)) + klyka(238, 58)) + sock(110, 160, F.sjo, rander(F.sol)) + sock(164, 160, F.sjo, rander(F.sol)) + klyka(110, 66) + klyka(164, 66), .97),
  trave: golv + blek(bokrygg(192, 247, 96, F.rod, 29)) + [[34, 140, F.rod], [22, 146, F.sol], [42, 126, F.sjo], [28, 142, F.blad], [40, 134, F.lila], [24, 130, F.rav], [36, 138, F.tall], [30, 122, F.ros], [46, 118, F.sjo]].map(([x, w, c], i) => bokrygg(x, 249 - i * 28, w, c, 27)).join(''),
  rad: inom(blek(anka(60, 48, .8, -18) + anka(140, 62, .8, 24) + anka(228, 44, .8, -8) + anka(92, 126, .8, 40) + anka(196, 124, .8, -30)) + st('M8 262 H292', INK, 9) + [48, 116, 184, 252].map((x) => anka(x, 226, .94)).join(''), .97),
  topp: inom(blek(berget) + klipp('t', 'M0 0 H300 V156 H0Z', berget), .97),
  botten: blek(havet[0]) + havet[1],
  framsida: bocker(true), baksida: bocker(false),
  insida: boks(0), utsida: boks(1),
  spegelvand: blek(at(76, 150, 1, ror(R(1), F.sjo, 27))) + `<path d="M150 22 V278" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="18 18" stroke-linecap="round"/>` + at(224, 150, 1, `<g transform="scale(-1 1)">${ror(R(1), F.rod, 27)}</g>`),
  ensam_kvar: (p) => { const [a, b] = [van(p), Object.values(BARN).find((c) => c.skin !== p.skin && c !== van(p) && c.har !== 'tofsar')], bak = (q, x) => at(x, 178, .5, at(-150, -272, 1, K.figur(q, { hs: .01, face: 'ingen', vb: [[134, 242], [130, 262]], hb: [[166, 240], [172, 256]] })) + nacke(0, -168, q)); return golv + st('M150 180 H290', INK, 6) + blek(bak(a, 204) + bak(b, 256)) + barn(p, tofs(p) ? 92 : 84, tofs(p) ? .9 : .98, () => ({ face: 'ledsen', blick: 8, lut: 4 })); },
};
