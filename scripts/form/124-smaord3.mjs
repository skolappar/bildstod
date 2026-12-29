// More small words. Both sides are shown and the one the word means is in colour; words that belong together share one scene.
import * as K from './kit.mjs';
import { MUN, ogon, kinder, nh, kupa, pek, van, tofs, blek, apple } from './delar.mjs';
import { fg, ar, stor, skrattogon } from './42-verb1.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
import { B as MOBLER } from './44-mobler.mjs';
import { B as KOK } from './69-koksredskap.mjs';
import { timglas } from './123-fraser2.mjs';
const { figur, arm, F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

// ---- helpers
const golv = K.golv(278, 10, 290);
const a = (p, cx, s, d, armbage, h, o) => ar(p, s, [cx, 272 - 104 * s], d, armbage, h, o);                         // an arm of a standing fg(), in picture coordinates
const tunn = (k, x, y, s, i) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k / s).toFixed(2)}"`));               // a small copy with a thinner line
const klipp = (n, form, i) => `<clipPath id="s3${n}">${form}</clipPath><g clip-path="url(#s3${n})">${i}</g>`;
const flin = (b = 0, c = 0) => ogon(b, c) + kinder(b / 2) + sh(`M${-19 + b} 21 H${19 + b} Q${17 + b} 44 ${b} 44 Q${-17 + b} 44 ${-19 + b} 21Z`, MUN, 6);
const halvt = (p, x, y, s, inre, o = {}) => { const T = s * (tofs(p) ? .84 : 1); return figur(p, { hals: [x, y + 62], huvud: [x, y], hs: T, hoft: [x, y + 200], vb: null, hb: null, face: 'ingen', v: null, h: null, ...o, framfor: at(x, y, T, inre, o.lut || 0) + (o.framfor || '') }); };
const nalle = (x, y, s = 1) => at(x, y, s, ci(-20, -22, 9, F.tra, 7) + ci(20, -22, 9, F.tra, 7) + sh('M-18 20 Q-28 52 0 54 Q28 52 18 20Z', F.tra) + el(0, 0, 29, 27, F.tra) + el(0, 9, 13, 10, F.gradde, 0) + ci(-11, -5, 4.5, INK, 0) + ci(11, -5, 4.5, INK, 0) + el(0, 5, 5, 3.5, INK, 0)); // as in 12-prata
const lillbil = (x, y, s = 1) => stor(x, y, s, sh('M-62 16 V-6 Q-60 -18 -42 -20 L-26 -46 H18 L38 -20 Q60 -18 62 -4 V16Z', F.rod) + rr(-16, -36, 24, 17, 4, F.is, 5) + ci(-32, 18, 15, INK, 0) + ci(34, 18, 15, INK, 0) + ci(-32, 18, 6, F.stal, 0) + ci(34, 18, 6, F.stal, 0));   // as in eller
const banan = (x, y, s, r = 0) => at(x, y, s, sh('M58 40 Q72 26 86 38 L90 62 C96 132 150 190 232 196 L262 196 Q278 204 268 222 C236 270 150 274 96 218 C54 174 46 114 62 66Z', F.sol, 8 / s) + sh('M58 40 Q72 26 86 38 L89 58 Q76 68 62 64Z', F.brun, 7 / s) + sh('M250 196 L262 196 Q278 204 268 222 Q264 228 258 232 Q246 216 250 196Z', F.brun, 7 / s), r);
const glassen = (x, y, s = 1, r = 0) => at(x, y, s, sh('M-24 -4 L0 58 L24 -4Z', F.tra, 7) + st('M-12 14 L6 34 M12 14 L-6 34', INK, 4) + ci(0, -24, 27, F.ros, 7) + st('M-14 -30 Q-10 -40 -2 -42', VIT, 6), r);
const kaka = (x, y, s) => stor(x, y, s, ci(0, 0, 25, F.ljus, 7) + [[-9, -9, 4], [9, -5, 4.5], [-4, 9, 4.5], [11, 11, 3.5]].map(([m, n, r]) => ci(m, n, r, F.brun, 0)).join(''));
const RING = 'M150 18 C262 18 286 78 286 150 C286 240 256 284 150 284 C44 284 14 240 14 150 C14 78 38 18 150 18Z', ringen = st(RING, INK, 27) + st(RING, F.blad, 14);   // as in alla
const pilen = (d) => st(d, INK, 35) + st(d, F.rod, 20);

// ---- just right: a glass with so much in it
const glaset = (x, m) => { const y = 252 - m; return sh(`M${x - 38} 96 H${x + 38} L${x + 28} 256 H${x - 28}Z`, VIT) + fl(`M${(x - 26 - m * .06).toFixed(1)} ${y} H${(x + 26 + m * .06).toFixed(1)} L${x + 24} 251 H${x - 24}Z`, F.orange) + (m < 150 ? st(`M${(x - 27 - m * .06).toFixed(1)} ${y} H${(x + 27 + m * .06).toFixed(1)}`, INK, 5) : ''); };
// ---- a long time and a short one: the big sand timer and the small one
const tider = (p, lang) => { const x = tofs(p) ? 66 : 58, G = timglas(214, 150, .98, lang ? -92 : -92, 84), L = timglas(130, 243, .27, -70, 66);
  return golv + (lang ? G + blek(L) : blek(G) + L) + (lang ? at(x, 186, .7, figur(p, { x: 0, hals: [0, 58], huvud: [4, 0], lut: 10, hoft: [0, 96], hs: tofs(p) ? .84 : 1, vb: [[-40, 112], [-2, 120]], hb: [[40, 112], [2, 120]], tar: [-1, 1], face: 'trott', v: [[-34, 94], [-24, 106]], h: [[34, 94], [24, 106]] }))
    : fg(p, { cx: x, s: .7, inre: flin(7, 3) }) + a(p, x, .7, -1, [x - 34, 232], [x - 20, 246]) + a(p, x, .7, 1, [x + 36, 220], [122, 206])); };
// ---- a ball rolls between two children; the one on the left is in colour
const rullar = (p, till) => { const v = van(p), x = tofs(p) ? 68 : 58, y = till ? 250 : 242, b = till ? 130 : 196, prick = (l) => l.map((q) => ci(q, 250, 6.5, F.rav, 0)).join('');
  return golv + blek(fg(v, { cx: y, s: .68, hs: .94, face: 'glad', blick: -8 }) + a(v, y, .68, 1, [y + 32, 234], [y + 22, 248]) + a(v, y, .68, -1, [y - 38, 224], [y - 46, 238])) + fg(p, { cx: x, s: .74, hs: .94, inre: flin(8, 4), hals: [x + 6, 200], hoft: [x - 2, 234] }) + prick(till ? [164, 184, 204] : [92, 114, 136, 158]) + K.boll(b, 250, 23)
    + ar(p, .74, [x + 6, 200], -1, [x + 6, 238], till ? [x + 40, 234] : [x + 48, 214]) + ar(p, .74, [x + 6, 200], 1, [x + 40, 226], till ? [x + 52, 224] : [x + 66, 206]); };
// ---- inside and outside a fence
const spjala = (x, y, h = 46) => sh(`M${x - 9} ${y} V${y - h} L${x} ${y - h - 11} L${x + 9} ${y - h} V${y}Z`, F.ljus, 6);
const hage = (ut) => { const [cx, cy, rx, ry] = [112, 162, 94, 46], N = 18, P = Array.from({ length: N }, (_, i) => { const v = (i + .5) * 2 * Math.PI / N; return [+(cx + rx * Math.cos(v)).toFixed(1), +(cy + ry * Math.sin(v)).toFixed(1)]; }).sort((m, n) => m[1] - n[1]), bak = P.filter((q) => q[1] < cy), fram = P.filter((q) => q[1] >= cy);
  const hund = (x, y, s) => tunn(.85, x - 150 * s, y - 150 * s, s, DJUR.hund), inne = hund(112, 112, .46), ute = hund(226, 218, .46);
  const band = (d) => st(d, INK, 13) + st(d, F.tra, 3);
  return el(cx, cy, rx + 6, ry + 6, F.blad, 0) + band(`M${cx - rx} ${cy - 26} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy - 26}`) + bak.map(([x, y]) => spjala(x, y)).join('') + (ut ? blek(inne) : inne) + band(`M${cx - rx} ${cy - 20} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy - 20}`) + fram.map(([x, y]) => spjala(x, y)).join('') + (ut ? ute : blek(ute)); };
// ---- a shelf with three bears
const hyllan = (n) => rr(50, 10, 200, 276, 8, F.tra) + rr(64, 24, 172, 248, 3, F.gradde, 6) + [0, 1, 2].map((i) => { const y = 24 + i * 85, b = nalle(150, y + 32, .84); return (i ? rr(56, y - 7, 188, 13, 3, F.tra, 6) : '') + (i === n ? b : blek(b)); }).join('');
// ---- a car from the side and where it was a moment ago
const kor = (d) => golv.replaceAll('278', '188') + blek(tunn(1, (d > 0 ? 96 : 204) - 150 * .6, 128 - 150 * .6, .6, FORDON.bil)) + tunn(1, (d > 0 ? 196 : 104) - 150 * .6, 128 - 150 * .6, .6, FORDON.bil) + pilen(d > 0 ? 'M50 246 H250 M214 212 L250 246 L214 280' : 'M250 246 H50 M86 212 L50 246 L86 280');
// ---- a table: its corner, its edge
const bordet = ror('M84 160 V236 M216 160 V236', F.tra, 12) + ror('M40 160 V276 M260 160 V276', F.tra, 18) + sh('M66 78 H234 L290 150 H10Z', F.ljus) + sh('M10 150 H290 V178 H10Z', F.tra);
// ---- a pizza with an eighth taken out
const V = Math.PI / 4, R = 116, kil = (v0, v1) => `M0 0 L${(R * Math.sin(v0)).toFixed(1)} ${(-R * Math.cos(v0)).toFixed(1)} A${R} ${R} 0 ${v1 - v0 > Math.PI ? 1 : 0} 1 ${(R * Math.sin(v1)).toFixed(1)} ${(-R * Math.cos(v1)).toFixed(1)}Z`;
const pizzan = (n, v0, v1, korv) => sh(kil(v0, v1), F.sol) + klipp(n, `<path d="${kil(v0, v1)}"/>`, `<circle r="${R - 8}" fill="none" stroke="${F.tra}" stroke-width="17"/>` + korv.map((v) => ci(+(66 * Math.sin(v)).toFixed(1), +(-66 * Math.cos(v)).toFixed(1), 17, F.rod, 6)).join('')) + st(kil(v0, v1));
const chick = (x, y, d = 1) => at(x, y, 1, `<g transform="scale(${d} 1)">${st('M-6 20 V30 M6 20 V30', F.orange, 6)}${sh('M-26 -2 L-36 -12 Q-34 22 0 23 Q24 23 26 0 C28 -30 -4 -36 -8 -8 Q-16 -2 -26 -2Z', F.sol, 7)}${sh('M25 -12 L38 -7 L26 -2Z', F.orange, 5)}${ci(11, -12, 4.5, INK, 0)}${st('M-14 6 Q-4 14 4 4', INK, 5)}</g>`);

const bilder = {
  och: ringen + stor(88, 160, 1.85, apple(0, 0, 1)) + banan(218 - 164 * .43, 152 - 150 * .43, .43) + st('M150 132 V168 M132 150 H168', INK, 27) + st('M150 132 V168 M132 150 H168', F.sjo, 14),
  ocksa: (p) => { const v = van(p), x = 194, m = K.VUXEN.mamma; return golv + fg(v, { cx: 90, s: .78, hs: .94, inre: flin(-3) }) + a(v, 90, .78, 1, [128, 230], [112, 246]) + glassen(32, 172, .98) + a(v, 90, .78, -1, [48, 234], [34, 204]) + fg(p, { cx: x, s: .78, inre: flin(8) }) + ror('M330 140 L286 176', m.shirt, 24) + glassen(264, 172, .98) + ci(270, 184, 13, m.skin, 7) + a(p, x, .78, 1, [x + 38, 232], [260, 212]) + a(p, x, .78, -1, [x - 38, 228], [x - 6, 220]); },
  bara_en: (p) => { const x = tofs(p) ? 92 : 82; return blek(stor(230, 146, .62, at(-150, -150, 1, KOK.kakburk))) + halvt(p, x, 110, .9, ogon(6) + kinder(3) + st('M-8 26 Q6 38 20 26', INK, 6.5), { hoft: [x, 226] }) + K.bord(238) + arm(p, [x - 27, 186], [x - 52, 226], [x - 54, 186], { handen: false }) + at(x - 52, 178, 1.05, pek(p, 0, 0, -90, 36)) + kaka(x + 74, 172, 1.25) + arm(p, [x + 27, 186], [x + 44, 226], [x + 64, 206], { handen: false }) + nh(p, x + 70, 206, 20, 1); },
  nastan: (p) => { const x = tofs(p) ? 96 : 90, sko = (c, y) => ror(`M${c} 226 L${c + 2} ${y - 6}`, p.pants, 17) + at(c + 2, y, 1, sh('M-11 8 V-6 Q-11 -11 -4 -11 Q22 -8 23 10 Q8 14 -11 8Z', F.rav, 7), 24); return golv + ror('M310 26 Q250 26 200 14', F.brun, 12) + sh('M266 30 Q272 64 300 64 Q298 34 266 30Z M212 18 Q180 18 174 42 Q206 46 212 18Z', F.blad, 7) + stor(246, 68, 1.6, apple(0, 0, 1)) + sko(x - 18, 260) + sko(x + 12, 260) + fg(p, { cx: x, s: .9, hals: [x + 12, 162], huvud: [x + 2, 106], hoft: [x, 212], vb: null, hb: null, inre: ogon(8, -7) + kinder(4) + el(8, 31, 9, 10, MUN, 6) }) + ar(p, .9, [x + 12, 162], -1, [x - 40, 204], [x - 46, 230]) + ar(p, .9, [x + 12, 162], 1, [x + 80, 196], [194, 176], { handen: false }) + kupa(p, 195, 178, .72, 16, 1); },
  lagom: golv + blek(glaset(52, 14)) + blek(sh('M196 278 Q186 262 214 262 H280 Q296 264 290 278Z', F.orange, 6) + glaset(248, 156) + sh('M206 98 Q204 80 226 84 Q248 72 270 84 Q292 80 290 98 V136 Q282 148 276 134 V112 H214 V166 Q208 178 202 164Z', F.orange, 6)) + glaset(150, 112),
  inte_an: (p) => { const x = tofs(p) ? 78 : 68; return golv + rr(146, 112, 144, 164, 10, F.stal) + st('M146 142 H290', INK, 6) + [172, 200, 236, 264].map((q) => ci(q, 127, 5, F.natt, 0)).join('') + rr(162, 158, 112, 84, 8, F.orange, 7) + fl('M172 168 H264 V232 H172Z', F.sol) + sh('M184 206 Q182 176 218 176 Q254 176 252 206Z', F.ljus, 6) + sh('M178 204 H258 L250 230 H186Z', F.sjo, 6) + st('M176 258 H260', INK, 7)
    + rr(172, 14, 92, 92, 18, F.sjo) + ci(218, 60, 34, VIT, 7) + fl('M218 60 V30 A30 30 0 1 1 192 75Z', F.rod) + ci(218, 60, 5, INK, 0) + fg(p, { cx: x, s: .84, inre: ogon(8, -3) + kinder(4) + st('M-4 31 H18', INK, 6.5) }) + a(p, x, .84, -1, [x - 38, 226], [x - 6, 230]) + a(p, x, .84, 1, [x + 38, 226], [x + 6, 232]); },
  lange: (p) => tider(p, true),
  en_kort_stund: (p) => tider(p, false),
  overallt: (p) => { const B = (l) => l.map(([x, y, r = 13]) => ci(x, y, r, F.rod, 6) + st(`M${x - r * .7} ${y - r * .3} Q${x} ${y + r * .3} ${x + r * .7} ${y - r * .3}`, VIT, 4)).join(''), x = 92;
    return klipp('rum', '<rect x="10" y="12" width="280" height="274" rx="20"/>', fl('M10 12 H290 V200 H10Z', F.gradde) + fl('M10 200 H290 V290 H10Z', F.ljus) + st('M10 200 H290', INK, 6)) + rr(10, 12, 280, 274, 20, 'none') + st('M150 14 V34', INK, 6) + B([[150, 32, 12]]) + sh('M124 66 L138 34 H162 L176 66Z', F.sol, 7) + rr(192, 86, 82, 12, 4, F.tra, 7) + rr(24, 86, 74, 12, 4, F.tra, 7) + B([[210, 72], [240, 72], [262, 72], [40, 72], [74, 72]]) + stor(222, 176, .44, at(-150, -150, 1, MOBLER.soffa))
      + B([[196, 150], [246, 150], [222, 172], [30, 186, 12], [150, 186, 12]]) + fg(p, { cx: x, s: .62, dy: 0, inre: ogon(5) + kinder(2) + el(4, 32, 11, 12, MUN, 6) }) + a(p, x, .62, -1, [x - 30, 224], [x - 46, 204]) + a(p, x, .62, 1, [x + 30, 224], [x + 46, 204]) + B([[34, 250], [66, 268, 12], [134, 264], [168, 238], [200, 264], [232, 244], [264, 264], [40, 218, 12], [270, 222, 12]]); },
  nagon: (p) => { const x = tofs(p) ? 66 : 56, rut = rr(134, 40, 122, 168, 10, VIT, 0); return golv + rr(98, 10, 194, 268, 6, F.tra) + rr(114, 24, 162, 254, 4, F.sjo) + rr(134, 40, 122, 168, 10, F.is) + klipp('ruta', rut, fl('M150 220 V186 Q150 158 180 154 Q160 144 160 118 C160 86 176 78 195 66 C214 78 230 86 230 118 Q230 144 210 154 Q240 158 240 186 V220Z', F.gra) + st('M150 60 L142 76 M246 150 L238 166 M150 128 L142 144', VIT, 6)) + rr(134, 40, 122, 168, 10, 'none') + ci(256, 238, 8, F.sol, 6)
    + fg(p, { cx: x, s: .74, inre: ogon(9, -4) + kinder(4) + el(8, 32, 9, 10, MUN, 6) }) + a(p, x, .74, -1, [x - 34, 230], [x - 16, 246]) + a(p, x, .74, 1, [x + 32, 226], [x + 52, 206], { handen: false }) + at(x + 54, 204, 1, pek(p, 0, 0, -24, 34)); },
  manga: [[46, 44], [114, 44], [182, 44], [250, 44], [80, 106], [148, 106], [216, 106], [46, 168], [114, 168], [182, 168], [250, 168]].map(([x, y], i) => chick(x, y, i % 4 ? 1 : -1)).join('') + st('M14 214 H286', F.stal, 6) + blek(chick(150, 254)),
  bada_tva: (p) => halvt(p, 150, 100, 1, skrattogon + kinder() + sh('M-19 21 H19 Q17 44 0 44 Q-17 44 -19 21Z', MUN, 6)) + ror([[123, 176], [40, 236], [70, 276]], p.shirt, 15) + ror([[177, 176], [262, 236], [240, 276]], p.shirt, 15) + nalle(88, 208, 1.46) + lillbil(216, 246, 1.06) + nh(p, 84, 264, 66, -1) + nh(p, 222, 268, -66, 1),
  varannan: st('M8 92 H262 Q292 92 292 150 Q292 208 262 208 H8', INK, 7) + [0, 1, 2, 3, 4].map((i) => { const k = (x, y, c) => { const b = ci(x, y, 26, F.rod) + st(`M${x - 12} ${y - 10} Q${x - 6} ${y - 16} ${x + 2} ${y - 16}`, VIT, 5); return c ? b : blek(b); }; return k(38 + i * 54, 92, i % 2 === 0) + k(38 + i * 54, 208, i % 2); }).join(''),
  resten: at(136, 162, 1.06, pizzan('rest', V * 1.5, V * 8.5, [1, 2, 3, 4, 5, 6, 7].map((i) => V * (i + 1)).slice(1).concat(V * 2.05)) + st([2.5, 3.5, 4.5, 5.5, 6.5, 7.5].map((i) => `M0 0 L${((R - 18) * Math.sin(V * i)).toFixed(1)} ${(-(R - 18) * Math.cos(V * i)).toFixed(1)}`).join(' '), F.orange, 4)) + blek(at(170, 126, 1.06, pizzan('bit', V * .5, V * 1.5, [V]))),
  till: (p) => rullar(p, true),
  fran: (p) => rullar(p, false),
  utanfor: hage(true),
  innanfor: hage(false),
  langst_upp: hyllan(0),
  langst_ner: hyllan(2),
  mitt_emot: (p) => { const v = van(p), sitt = (q, x, d) => fg(q, { cx: x, s: .84, hs: .96, hals: [x, 156], hoft: [x - 4 * d, 214], huvud: [x + 4 * d, 104], inre: flin(9 * d, 2), vb: [[x + 34 * d, 218], [x + 34 * d, 262]], hb: [[x + 40 * d, 220], [x + 42 * d, 262]], tar: [d, d] }); return golv + K.stol(52, 218, 1) + K.stol(248, 218, -1) + sitt(p, 60, 1) + sitt(v, 240, -1) + ror('M150 200 V272', F.tra, 14) + rr(100, 182, 100, 20, 9, F.tra) + ar(p, .84, [60, 156], 1, [84, 204], [112, 178]) + ar(v, .84, [240, 156], -1, [216, 204], [188, 178]); },
  framat: kor(1),
  bakat: kor(-1),
  horn: (p) => blek(bordet) + sh('M290 150 H208 L196 116 H264Z', F.rod) + sh('M208 150 H290 V178 H208Z', F.rod) + ror('M196 -30 L214 24', p.shirt, 34) + at(218, 38, 1.4, pek(p, 0, 0, 62, 40)),
  kant: (p) => blek(bordet) + sh('M10 150 H290 V178 H10Z', F.rod) + ror('M130 -30 L146 44', p.shirt, 34) + at(148, 62, 1.45, pek(p, 0, 0, 86, 46)),
};

// Everything inside its surface: [how far to the right, scale]
const plats = { och: [0, .96], ocksa: [0, .97], bara_en: [-2, .98], nastan: [0, .97], inte_an: [2, .97], en_kort_stund: [2, .97], nagon: [5, .95], till: [-1, .97], mitt_emot: [0, .96] };
export const B = Object.fromEntries(Object.entries(bilder).map(([id, b]) => { if (!plats[id]) return [id, b]; const [x, s] = plats[id], i = (v) => at(x + 150 * (1 - s), 150 * (1 - s), s, v); return [id, typeof b === 'function' ? (p) => i(b(p)) : i(b)]; }));
