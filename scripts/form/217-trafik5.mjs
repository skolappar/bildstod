// Traffic 5: lights, roads and signs, the parts of a bicycle, and on the bus. Cars, wheels and panes are those of 9-fordon-fest.mjs and 177-bildelar.mjs.
import * as K from './kit.mjs';
import { barn, armen, van, blek, inte, palm, tofs, nacke, mamma, oro, ga } from './delar.mjs';
import { B as B8 } from './8-saker.mjs';
import { B as B9 } from './9-fordon-fest.mjs';
const { figur, huvud, F, INK, BARN, VUXEN, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff', golv = K.golv(278, 10, 290);

// ---- helpers
const linje = (i, k) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`);
const lit = (i, s, x, y, { ax = 150, ay = 250, w = .8, sp = false } = {}) => at(x, y, 1, `<g transform="scale(${sp ? -s : s} ${s}) translate(${-ax} ${-ay})">${linje(i, w / s)}</g>`);   // a finished picture made small: its point ax, ay lands on x, y
const bil = (c) => B9.bil.replaceAll(F.rod, c);
const ram = (c) => rr(10, 10, 280, 280, 28, c, 0), kant = rr(10, 10, 280, 280, 28, 'none');
const klipp = (n, i) => `<clipPath id="t5${n}"><rect x="10" y="10" width="280" height="280" rx="28"/></clipPath><g clip-path="url(#t5${n})">${i}</g>`; // what must not run over the frame
const streck = (d, c, w, a) => st(d, c, w).replace('/>', ` stroke-dasharray="${a}"/>`);
const strale = (x, y, r1, r2, v, c, w = 8) => st(v.map((g) => { const a = g * Math.PI / 180; return `M${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)} L${(x + Math.cos(a) * r2).toFixed(1)} ${(y + Math.sin(a) * r2).toFixed(1)}`; }).join(' '), c, w);
// a car from in front or behind, the wheels at y 0 (as in 177-bildelar)
const framifran = (x, y, s, c, w = 1, bak = false, inne = '') => at(x, y, s, linje(rr(-41, -20, 20, 20, 5, INK, 0) + rr(21, -20, 20, 20, 5, INK, 0) + sh('M-45 -10 V-40 Q-45 -52 -36 -56 L-27 -86 Q-25 -92 -17 -92 H17 Q25 -92 27 -86 L36 -56 Q45 -52 45 -40 V-10Z', c) + sh('M-27 -56 L-19 -80 H19 L27 -56Z', F.is, 6) + inne
  + (bak ? rr(-38, -44, 17, 14, 3, c === F.rod ? F.orange : F.rod, 5) + rr(21, -44, 17, 14, 3, c === F.rod ? F.orange : F.rod, 5) : ci(-30, -36, 7.5, F.sol, 5.5) + ci(30, -36, 7.5, F.sol, 5.5)) + rr(-15, -30, 30, 12, 2, VIT, 5), w / s));
const uppifran = (x, y, r, c, s = 1.2) => at(x, y, s, linje(rr(-16, -27, 32, 54, 11, c, 8) + rr(-10, -15, 20, 11, 4, F.is, 6) + rr(-10, 11, 20, 7, 3, F.is, 6), 1 / s), r); // from above, driving up
const hjul = (x, y, r) => ci(x, y, r, INK, 0) + ci(x, y, r * .46, F.stal, 0);
const vuxen = (p, cx, s, o = {}) => at(cx - 150 * s, 272 * (1 - s), s, linje(figur(p, o), Math.max(1, .74 / s)));
const A = (p, cx, s, d, ...pt) => armen(p, cx, s, p.vuxen ? [cx + d * 31 * s, 272 - 126 * s] : [cx + d * 27 * s, 272 - 90 * s], ...pt);      // an arm on top, in picture coordinates
const van2 = (p) => { const a = van(p); return Object.values(BARN).find((c) => c !== a && c.shirt !== p.shirt && c.hair !== p.hair && c.har !== 'tofsar' && c.hair !== a.hair) || BARN.nils; };
const mam = (p) => ({ ...mamma, shirt: inte(p, F.tall, F.ros) }), pap = (p) => ({ ...VUXEN.pappa, shirt: inte(p, F.sjo, F.lila) });

// traffic light: only the lamp n shines
const ljus = (n, c) => ror('M80 240 V284', F.stal, 16) + rr(24, 10, 112, 244, 34, F.natt) + [58, 132, 206].map((y, i) => (i === n ? ci(80, y, 37, c) + st(`M60 ${y - 6} Q64 ${y - 20} 78 ${y - 22}`, VIT, 7) : ci(80, y, 29, INK, 0) + st(`M64 ${y - 4} Q67 ${y - 14} 76 ${y - 16}`, F.gra, 5))).join('');
const gatan = sh('M176 96 H254 L290 270 Q292 286 276 286 H152 Q138 286 140 270Z', F.gra);

// a road into the picture: mitt(v) is its middle, v 1 near … .09 far; w half the width near us
const vagen = (y0, w, mitt) => { const q = Array.from({ length: 41 }, (_, i) => { const v = 1 - (i / 40) * .91; return [mitt(v), y0 + (288 - y0) * (v - .09) / .91, w * v]; });
  const yta = (k, a = 0) => 'M' + q.map(([x, y, b]) => `${(x + b * (a - k)).toFixed(1)} ${y.toFixed(1)}`).join(' L') + ' L' + [...q].reverse().map(([x, y, b]) => `${(x + b * (a + k)).toFixed(1)} ${y.toFixed(1)}`).join(' L') + 'Z';
  const bit = (i, j, k) => 'M' + q.slice(i, j + 1).map(([x, y, b]) => `${(x - b * k).toFixed(1)} ${y.toFixed(1)}`).join(' L') + ' L' + q.slice(i, j + 1).reverse().map(([x, y, b]) => `${(x + b * k).toFixed(1)} ${y.toFixed(1)}`).join(' L') + 'Z';
  return { yta, bit }; };

const skylt = (inre) => ror('M150 236 V284', F.stal, 18) + sh('M126 30 Q150 -8 174 30 L284 214 Q302 252 262 254 H38 Q-2 252 16 214Z', F.rod) + fl('M139 52 Q150 36 161 52 L250 206 Q260 230 236 230 H64 Q40 230 50 206Z', F.sol) + inre; // a warning sign, 6 and up
const svart = (d) => fl(d, INK);
// a running child on a sign: the feet at y 0, running to the right
const springer = (x, y, s) => at(x, y, s, ci(6, -74, 13, INK, 0) + st('M0 -54 L-6 -28', INK, 19) + st('M-4 -26 L14 -16 L6 0 M-8 -26 L-14 -10 L-32 -10 M2 -54 L16 -40 L30 -46 M-2 -54 L-20 -46 L-26 -32', INK, 9));
const alg = 'M-34 -42 Q-36 -74 -16 -84 Q0 -88 14 -76 Q38 -72 52 -62 Q62 -52 56 -34 L58 0 H48 L44 -26 L38 0 H28 L32 -32 Q10 -28 -4 -32 L-6 0 H-16 L-18 -28 L-24 0 H-34 L-30 -34Z M-28 -44 L-26 -72 L-42 -80 Q-54 -80 -76 -58 Q-84 -48 -74 -44 Q-64 -44 -54 -52 L-50 -38 L-44 -50Z M-38 -76 Q-62 -80 -70 -106 L-58 -96 L-55 -112 L-46 -98 L-37 -114 L-32 -98 L-18 -108 Q-18 -86 -32 -76Z';

const planbild = (x, y, s = 1, c = VIT, r = -20) => at(x, y, 1, `<g transform="rotate(${r}) scale(${s})">` + fl('M-44 -6 L-52 -24 H-42 L-28 -7 H-6 L-16 -36 H-4 L18 -7 H36 Q48 -5 48 0 Q48 5 36 7 H18 L-4 36 H-16 L-6 7 H-40Z', c) + '</g>');   // as in 147-resa2
const tagbild = (x, y, s, c = VIT) => at(x, y, s, fl('M-22 -34 H22 Q32 -34 32 -24 V16 Q32 26 22 26 H-22 Q-32 26 -32 16 V-24 Q-32 -34 -22 -34Z', c) + rr(-22, -22, 44, 22, 5, F.natt, 0) + ci(-18, 13, 5, F.natt, 0) + ci(18, 13, 5, F.natt, 0) + st('M-16 30 L-24 40 M16 30 L24 40', c, 7)); // a train of signs, from in front
const resv = (x, y, s, c) => at(x, y, s, linje(st('M-16 -62 V-78 H16 V-62', INK, 9) + rr(-40, -64, 80, 64, 11, c) + st('M-18 -60 V-4 M18 -60 V-4', INK, 6), 1 / Math.max(s, .9)));   // as in 147-resa2

// a roller of a car wash, upright at x from y1 to y2
const borste = (x, y1, y2, c, b = 34) => { const n = Math.round((y2 - y1) / 17), h = (y2 - y1) / n, t = Array.from({ length: n }, (_, i) => y1 + i * h); return ror(`M${x} ${y1 - 12} V${y2 + 10}`, F.stal, 8) + sh(`M${x - b + 8} ${y1} H${x + b - 8} ` + t.map((y) => `Q${x + b + 8} ${y + h / 2} ${x + b - 8} ${(y + h).toFixed(1)}`).join(' ') + ` H${x - b + 8} ` + [...t].reverse().map((y) => `Q${x - b - 8} ${(y + h / 2).toFixed(1)} ${x - b + 8} ${y.toFixed(1)}`).join(' ') + 'Z', c) + st(t.filter((_, i) => i % 2 === 0 && i < n - 1).map((y) => `M${x - b + 12} ${(y + h * 1.5).toFixed(1)} L${x + b - 12} ${(y + h * .7).toFixed(1)}`).join(' '), INK, 5); };
const skum = (l) => l.map(([x, y, r]) => ci(x, y, r, VIT, 6)).join('');

// the inside of the bus (as sta_i_bussen in 147-resa2)
const RAM = 'M36 14 H264 Q286 14 286 36 V264 Q286 286 264 286 H36 Q14 286 14 264 V36 Q14 14 36 14Z';
const rum = (inre, y = 236) => sh(RAM, F.gradde) + sh(`M14 ${y} H286 V264 Q286 286 264 286 H36 Q14 286 14 264Z`, F.gra) + inre + st(RAM);
const rutan = (x, y, w, h) => rr(x, y, w, h, 12, F.is, 7) + fl(`M${x + 4} ${y + h - 22} Q${x + w * .3} ${y + h - 44} ${x + w * .55} ${y + h - 26} T${x + w - 4} ${y + h - 30} V${y + h - 12} Q${x + w - 4} ${y + h - 4} ${x + w - 12} ${y + h - 4} H${x + 12} Q${x + 4} ${y + h - 4} ${x + 4} ${y + h - 12}Z`, F.blad) + rr(x, y, w, h, 12, 'none', 7);
const sate = (x, y, w = 78, c = F.sjo) => rr(x - w / 2 + 4, y - 84, w - 8, 92, 18, c) + rr(x - w / 2 + 14, y - 74, w - 28, 26, 9, VIT, 6) + rr(x - w / 2, y, w, 26, 11, c); // a bus seat from in front
const ogla = (x, y, y2) => st(`M${x} ${y} V${y2}`, INK, 15) + st(`M${x} ${y} V${y2}`, F.sol, 5) + ci(x, y2 + 14, 15, 'none', 18) + `<circle cx="${x}" cy="${y2 + 14}" r="15" fill="none" stroke="${F.sol}" stroke-width="7"/>`; // a strap

export const B = {
  rott_ljus: gatan + st('M176 128 H262', VIT, 11) + framifran(218, 268, 1.2, F.sjo, 1, true) + st('M160 206 L150 200 M160 224 H148 M276 206 L286 200 M276 224 H288', F.rod, 7) + ljus(0, F.rod) + strale(80, 58, 66, 84, [0, 25, -25], F.rod, 9),
  gult_ljus: gatan + st('M176 116 H258', VIT, 11) + framifran(218, 274, 1.08, F.tall, 1, true) + ljus(1, F.sol) + strale(80, 132, 66, 84, [0, 25, -25], F.sol, 9),
  // the box at the crossing; the child stands on the kerb and waits
  rod_gubbe: (p) => sh('M8 254 H292 V276 Q292 290 278 290 H22 Q8 290 8 276Z', F.gra) + st('M40 272 H70 M106 272 H136 M172 272 H202 M238 272 H264', VIT, 15) + ror('M80 220 V250', F.stal, 16) + rr(16, 10, 128, 220, 24, F.natt) + rr(30, 24, 100, 104, 14, INK, 0) + rr(30, 136, 100, 80, 14, INK, 0)
    + ci(80, 43, 13, F.rod, 0) + st('M80 70 V88', F.rod, 25) + st('M62 68 V92 M98 68 V92', F.rod, 9) + st('M74 92 V118 M86 92 V118', F.rod, 11) + at(80, 178, .62, st('M0 -36 h.1', F.gra, 24) + st('M0 -14 L-4 8 M-4 10 L14 24 L10 44 M-6 10 L-14 26 L-28 40 M0 -14 L18 0 L30 -6 M-2 -14 L-20 -2', F.gra, 12))
    + rr(150, 244, 142, 18, 6, F.stal, 7) + at(0, -30, 1, barn(p, 224, tofs(p) ? .78 : .84, () => ({ face: 'lugn', blick: -9 }))),
  landsvag: (() => { const { yta, bit } = vagen(104, 118, (v) => 158 + 62 * Math.sin((1 - v) * 6.4) * v ** .5 - 8 * v); return klipp('l', ram(F.is) + ci(232, 52, 20, F.sol) + sh('M10 104 Q70 84 130 100 T290 96 V262 Q290 290 262 290 H38 Q10 290 10 262Z', F.blad) + sh('M10 128 L112 110 L104 176 L10 206Z', F.sol, 6) + sh('M206 116 L290 112 V170 L236 168Z', F.sol, 6) + st('M20 150 L98 128 M18 176 L96 150 M222 134 L282 130 M234 152 L284 150', F.orange, 6)
      + sh(yta(1), F.gra) + [[0, 3], [6, 10], [13, 17], [20, 24], [27, 30], [33, 35], [38, 39]].map(([a, b]) => fl(bit(a, b, .055), VIT)).join('') + K.hus(58, 112, .42, F.rod, F.brun) + K.trad(104, 112, .34) + K.trad(262, 116, .4) + framifran(114, 206, .72, F.sjo, .8)) + kant; })(),
  // two wheel tracks of gravel, grass between them, stones and a car that raises dust
  grusvag: (() => { const { yta } = vagen(106, 116, (v) => 150 + 34 * Math.sin((1 - v) * 4.4) * v ** .5); return klipp('g', ram(F.is) + sh('M10 106 Q80 92 150 104 T290 100 V262 Q290 290 262 290 H38 Q10 290 10 262Z', F.tall) + K.gran(38, 134, .62) + K.gran(262, 134, .62) + K.gran(82, 118, .42) + K.gran(222, 116, .42)
      + sh(yta(1), F.tra) + K.moln(118, 122, .62, F.ljus) + K.moln(212, 118, .62, F.ljus) + K.moln(166, 92, .66, F.ljus) + sh(yta(.17), F.blad, 6) + framifran(170, 178, .86, F.rod, .85)
      + [[62, 246, 15, 10], [92, 274, 11, 8], [116, 226, 10, 7], [216, 238, 14, 10], [240, 272, 17, 11], [196, 272, 9, 6], [78, 210, 8, 6], [228, 204, 8, 6]].map(([x, y, a, b]) => el(x, y, a, b, F.stal, 6)).join('') + [[104, 252], [70, 224], [214, 260], [244, 226], [54, 272], [200, 216]].map(([x, y]) => ci(x, y, 4, INK, 0)).join('')) + kant; })(),
  // the cars go above, those who walk and cycle go below
  gangtunnel: (p) => { const v = van(p), s = .47; return ram(F.is) + fl('M10 96 H290 V262 Q290 290 262 290 H38 Q10 290 10 262Z', F.blad) + lit(bil(F.rod), .36, 84, 84, { w: .72 }) + lit(bil(F.sjo), .36, 218, 84, { w: .72 }) + rr(8, 82, 284, 26, 6, F.gra) + st('M30 95 H58 M88 95 H116 M146 95 H174 M204 95 H232 M258 95 H276', VIT, 6)
      + sh('M36 290 V204 Q36 112 150 112 Q264 112 264 204 V290Z', F.stal) + sh('M58 290 V206 Q58 132 150 132 Q242 132 242 206 V290Z', F.natt) + sh('M122 206 V182 Q122 154 150 154 Q178 154 178 182 V206Z', F.is, 6) + sh('M122 206 H178 L242 290 H58Z', F.ljus, 6)
      + barn(p, 104, s, () => ({ face: 'glad', vb: [[134, 244], [132, 262]], hb: [[168, 238], [170, 252]] })) + rr(188, 238, 14, 46, 7, INK, 0) + barn(v, 195, s, (q) => ({ face: 'glad', hals: q(195, 218), hoft: q(195, 242), huvud: q(195, 190), hs: .92, vb: [q(181, 250), q(183, 266)], hb: [q(209, 248), q(207, 260)], v: [q(176, 234), q(178, 242)], h: [q(214, 234), q(212, 242)], framfor: at(...q(195, 190), .92, sh('M-68 -14 C-72 -70 -40 -92 0 -92 C40 -92 72 -70 68 -14 Q0 -34 -68 -14Z', F.rod)) })) + ror('M174 243 H216', F.stal, 4) + ci(195, 242, 6, F.sol, 5) + rr(189, 252, 12, 34, 6, INK, 0) + kant; },
  forbjuden_infart: ror('M150 220 V284', F.stal, 18) + ci(150, 122, 114, F.rod) + rr(72, 96, 156, 52, 6, F.sol, 0),
  parkeringsskylt: ror('M150 220 V284', F.stal, 18) + rr(34, 12, 232, 232, 30, VIT) + rr(48, 26, 204, 204, 20, F.sjo, 0) + st('M112 194 V62 H156 Q200 62 200 102 Q200 142 156 142 H112', VIT, 30),
  algvarning: skylt(at(170, 222, .98, svart(alg) + st('M-30 -52 L-46 -62', INK, 14))),
  barn_leker_skylt: skylt(springer(104, 216, 1.02) + springer(166, 216, 1.02) + ci(216, 204, 14, F.rod, 6)),
  // one row for each bus, and the times it leaves
  tidtabell: ror('M150 230 V284', F.stal, 18) + st('M110 284 H190', INK, 9) + rr(18, 10, 264, 232, 20, VIT) + fl('M22 62 V30 Q22 14 38 14 H262 Q278 14 278 30 V62Z', F.natt) + st('M20 64 H280', INK, 6) + lit(B9.buss, .19, 150, 56, { w: .55 }).replaceAll(F.sjo, VIT)
    + [[93, F.sjo, [[0, -.6], [.5, 0]]], [153, F.rod, [[.35, .35], [0, -.6]]], [213, F.tall, [[-.5, 0], [.1, .6]]]].map(([y, c, [a, b]], i) => lit(B9.buss.replaceAll(F.sjo, c), .24, 58, y + 20, { w: .62 }) + K.klocka(128, y, 21, a.map((v) => v * .8), b) + K.klocka(186, y, 21, b.map((v) => v * .75), a) + K.klocka(244, y, 21, [b[1] * .7, a[0] * .7 - .2], [-a[1], b[0]]) + (i < 2 ? st(`M20 ${y + 30} H280`, F.gra, 5) : '')).join('') + rr(18, 10, 264, 232, 20, 'none'),
  avgangstavla: (p) => { const v = mam(p), s = .56, c = tofs(p) ? 82 : 78; return st('M60 9 V20 M240 9 V20', INK, 9) + rr(8, 14, 284, 166, 14, F.natt) + fl('M12 52 V30 Q12 18 24 18 H276 Q288 18 288 30 V52Z', F.sol) + st('M10 54 H290', INK, 6) + planbild(44, 38, .42, INK) + K.klocka(258, 35, 12, [0, -.5], [.4, .1]).replace(/stroke-width="[78]"/g, 'stroke-width="4"')
      + [[80, planbild(36, 80, .36), [70, 60], F.blad], [116, tagbild(36, 116, .4), [70, 88], F.blad], [152, planbild(36, 152, .36), [70, 44], F.rod]].map(([y, i, [x, w], c2], j) => i + streck(`M${x + 6} ${y} H${x + w}`, F.sol, 13, '9 16') + streck(`M190 ${y} H226`, VIT, 13, '9 16') + ci(262, y, 9, c2, 0) + (j < 2 ? st(`M22 ${y + 18} H278`, F.gra, 4) : '')).join('')
      + golv + resv(150, 278, .86, F.rod) + barn(p, c, s, () => ({ face: 'ingen', v: null, h: null, huvud: [150, 100], framfor: nacke(150, 100, p, tofs(p) ? .86 : 1) })) + vuxen(v, 226, .62, { face: 'ingen', huvud: [150, 82], framfor: nacke(150, 82, { ...v, har: 'page' }, .92), v: null, h: null }); },
  // the boot open, the wheel lies ready in it
  reservhjul: blek(rr(44, 254, 46, 34, 8, INK, 0) + rr(210, 254, 46, 34, 8, INK, 0) + sh('M52 118 Q54 108 66 108 H234 Q246 108 248 118 L262 174 Q276 182 276 200 V252 Q276 266 262 266 H38 Q24 266 24 252 V200 Q24 182 38 174Z', F.sjo) + st('M62 122 L46 64 M238 122 L254 64', INK, 7) + sh('M78 104 H222 L256 34 Q260 14 242 12 H58 Q40 14 44 34Z', F.sjo) + sh('M88 74 H212 L230 32 H70Z', F.is, 7) + sh('M74 116 H226 L240 230 H60Z', F.natt) + rr(30, 200, 30, 30, 6, F.rod, 7) + rr(240, 200, 30, 30, 6, F.rod, 7))
    + Array.from({ length: 18 }, (_, i) => at(150, 146, 1, rr(-9, -80, 18, 16, 4, INK, 0), i * 20)).join('') + ci(150, 146, 72, INK, 0) + ci(150, 146, 60, 'none', 5).replace(INK, F.gra) + ci(150, 146, 42, F.sol, 7) + ci(150, 146, 13, F.stal, 6) + [0, 72, 144, 216, 288].map((a) => at(150, 146, 1, ci(0, -26, 5, INK, 0), a)).join('') + blek(sh('M62 228 H238 L240 240 H60Z', F.sjo, 7)),
  // nobody gets anywhere, everybody sounds the horn
  trafikstockning: (() => { const forare = (q) => at(0, -65, .24, linje(huvud(0, 0, q, 'arg'), 1.7)) + fl('M-32 -52 L-28 -56 H28 L32 -52 V-46 H-32Z', '#') + st('M-27 -56 H27', INK, 6), f = (q, c) => forare(q).replace('fill="#"', `fill="${c}"`); return ram(F.gra) + [36, 82, 128, 174, 220, 266].map((x, i) => framifran(x, 64, .47, [F.sol, F.sjo, F.rod, F.blad, F.orange, F.lila][i], .55)).join('') + [48, 116, 184, 252].map((x, i) => framifran(x, 112, .72, [F.tall, F.lila, F.sol, F.sjo][i], .65)).join('') + [56, 150, 244].map((x, i) => framifran(x, 176, 1, [F.orange, F.sjo, F.tall][i], .8)).join('')
      + framifran(80, 286, 1.42, F.rod, 1, false, f({ ...VUXEN.pappa, skagg: false }, F.rod)) + framifran(220, 286, 1.42, F.sol, 1, false, f({ ...mamma, har: 'lugg' }, F.sol)) + kant; })(),
  biltvatt: rr(8, 8, 284, 34, 12, F.gra) + rr(20, 262, 260, 24, 8, F.stal) + framifran(150, 268, 1.72, F.rod, 1) + borste(42, 60, 252, F.sjo) + borste(258, 60, 252, F.sjo) + at(150, 74, 1, borste(0, -58, 58, F.sjo, 28), 90) + skum([[92, 122, 16], [116, 112, 20], [146, 116, 17], [176, 110, 21], [204, 122, 16], [90, 206, 15], [84, 232, 13], [106, 228, 18], [196, 230, 17], [214, 210, 14], [150, 186, 14], [170, 192, 12]]) + [[92, 158], [208, 160], [128, 250], [176, 250]].map(([x, y]) => K.droppe(x, y, .8)).join(''),
  // from above: out over the dashed line and past the slow one
  kora_om: ram(F.blad) + fl('M52 10 H248 V290 H52Z', F.gra) + st('M52 14 V286 M248 14 V286', INK, 7) + st('M150 22 V52 M150 84 V114 M150 146 V176 M150 208 V238 M150 270 V280', VIT, 10) + uppifran(200, 178, 0, F.sjo, 2) + streck('M200 280 Q196 256 160 234 Q110 204 104 158', INK, 9, '3 17') + uppifran(104, 88, 4, F.rod, 2) + kant,
  ...(() => { const v = ram(F.blad) + sh('M118 290 V204 Q118 186 100 186 H10 V40 H112 Q264 40 264 192 V290Z', F.gra) + st('M178 120 Q170 96 142 96 H52 M80 70 L50 96 L80 122', VIT, 13) + uppifran(192, 212, -8, F.rod, 2.05) + [[158, 158], [168, 262]].map(([x, y]) => ci(x, y, 9, F.orange, 6) + st(`M${x - 18} ${y} H${x - 30} M${x - 15} ${y - 13} L${x - 25} ${y - 21} M${x - 15} ${y + 13} L${x - 25} ${y + 21}`, F.sol, 7)).join('') + K.trad(44, 276, .5) + kant; return { vanstersvang: v, hogersvang: K.spegla(v) }; })(),
  // the lamps on the bicycle shine in the dark, white in front and red behind
  cykelbelysning: ram(F.natt) + K.mane(52, 58, .8) + ci(120, 48, 5, F.sol, 0) + ci(176, 34, 4, F.sol, 0) + fl('M10 252 H290 V262 Q290 290 262 290 H38 Q10 290 10 262Z', F.gra) + st('M10 252 H290', INK, 7) + fl('M206 118 L288 74 V214 L206 136Z', F.sol) + lit(B8.cykel, .78, 122, 262, { ay: 264, w: .9 }) + ror('M184 120 L196 124', F.stal, 7) + sh('M190 108 H206 Q218 110 218 127 Q218 144 206 146 H190 Q182 127 190 108Z', VIT, 7)
    + ror('M92 146 H74', F.stal, 6) + strale(62, 146, 26, 42, [150, 180, 210], F.rod, 8) + rr(52, 130, 24, 32, 8, F.rod, 7) + kant,
  cykelkedja: (() => { const d = 'M56 122 L198 82 A70 70 0 0 1 198 222 L56 186 A32 32 0 0 1 56 122Z', t = (x, y, r, n) => Array.from({ length: n }, (_, i) => at(x, y, 1, rr(-5, -r - 8, 10, 14, 3, INK, 0), i * 360 / n)).join(''); return blek(ror('M56 154 L198 152 L156 22 M198 152 L280 50', F.rod, 18) + ror('M198 152 L156 58', F.stal, 14) + rr(122, 36, 64, 26, 9, F.natt)) + t(198, 152, 54, 16) + ci(198, 152, 56, F.stal) + [0, 72, 144, 216, 288].map((a) => at(198, 152, 1, ci(0, -34, 10, VIT, 6), a)).join('') + t(56, 154, 18, 8) + ci(56, 154, 20, F.stal, 7) + ci(56, 154, 6, INK, 0)
      + st(d, INK, 29) + st(d, F.sol, 15) + streck(d, INK, 8, '.1 18') + ror('M198 152 L244 250', F.stal, 17) + ci(198, 152, 14, F.gra) + rr(206, 240, 80, 32, 10, F.natt); })(),
  // the bus is made of children: hand on the rope, a vest on, a grown-up first
  gabuss: (p) => { const l = [[40, van(p)], [104, p], [168, van2(p)]], s = .46, vast = (v) => sh(v ? 'M116 126 Q106 140 106 164 L102 214 H198 L194 164 Q194 140 184 126 L150 160Z' : 'M120 158 Q110 172 110 196 L104 236 H196 L190 196 Q190 172 180 158 L150 188Z', F.sol) + (v ? st('M108 190 H192', VIT, 11) : st('M110 214 H190', VIT, 12)), v = mam(p), steg = { vb: [[124, 246], [102, 262]], hb: [[172, 240], [186, 262]], tar: [1, 1] };
    return golv + st('M42 78 V200', INK, 15) + st('M42 78 V200', F.stal, 4) + rr(8, 10, 68, 68, 13, F.sjo) + lit(B9.buss, .185, 42, 60, { w: .5 }).replaceAll(F.sjo, VIT)
      + vuxen(v, 246, .68, { face: 'glad', blick: -7, v: null, h: [[196, 176], [206, 206]], vb: [[130, 240], [108, 262]], hb: [[172, 236], [186, 262]], tar: [1, 1], pa: vast(1) }) + l.map(([x, q]) => barn(q, x, s, () => ({ face: 'skrattar', blick: 6, ...steg, pa: vast(0), v: null, h: null }))).join('')
      + st('M14 240 Q60 248 110 240 T222 232', INK, 15) + st('M14 240 Q60 248 110 240 T222 232', F.rod, 6) + l.map(([x, q]) => A(q, x, s, 1, [x + 30, 240], [x + 22, 240])).join('') + A(v, 246, .68, -1, [212, 210], [214, 233]); },
  // the sign stands on its point; in the crossing one car waits while the other goes by
  vajningsplikt: blek(rr(112, 122, 180, 170, 20, F.blad) + fl('M116 150 H288 V212 H116Z M188 208 H264 V288 H188Z', F.gra) + st('M116 150 H288 M116 212 H188 V288 M288 212 H264 V288', INK, 6) + st('M128 181 H144 M264 181 H280', VIT, 6) + rr(112, 122, 180, 170, 20, 'none')
    + fl('M192 218 h16 l-8 13Z M210 218 h16 l-8 13Z M228 218 h16 l-8 13Z M246 218 h16 l-8 13Z', VIT) + linje(uppifran(212, 181, -90, F.sjo, 1.1) + uppifran(226, 258, 0, F.rod, .9), .72))
    + ror('M104 170 V282', F.stal, 16) + sh('M26 10 H182 Q208 12 196 36 L120 184 Q104 206 88 184 L12 36 Q0 12 26 10Z', F.rod) + sh('M58 42 H150 Q160 43 155 53 L110 140 Q104 149 98 140 L53 53 Q48 43 58 42Z', F.sol, 0),
  // the bus brakes: everything that hangs swings, and both hands are tight round the pole
  hall_i_dig_pa_bussen: (p) => { const s = .86, h = [104, 184], T = tofs(p) ? .8 : 1; return rum(rutan(26, 50, 248, 96) + st('M20 30 H280', INK, 15) + st('M20 30 H280', F.sol, 5) + [82, 146, 260].map((x) => at(x, 34, 1, ogla(0, 0, 28), 34)).join('') + ror('M206 28 V262', F.sol, 13)
    + barn(p, h[0], s, (q) => ({ hals: q(...h), hoft: q(136, 228), huvud: q(tofs(p) ? 92 : 84, 134), hs: T, lut: -16, inre: [-25, 25].map((x) => ci(x, 4, 14, VIT, 5) + ci(x + 6, 5, 6, INK, 0)).join('') + oro() + el(4, 34, 8, 8, '#8c2f2a', 6), v: null, h: null, vb: [q(140, 250), q(158, 266)], hb: [q(176, 238), q(188, 266)], tar: [1, 1] }))
    + armen(p, 150, .92, [96, 206], [150, 214], [206, 188]) + armen(p, 150, .92, [126, 194], [160, 176], [206, 150]) + K.fart('M26 196 q-6 18 2 36 M44 206 q-4 12 2 24')); },
  // up from the seat, so that the old one can sit down
  lamna_plats_at_nagon: (p) => { const g = VUXEN.mormor, s = .66, c = tofs(p) ? 236 : 244, S = .74, X = 52, y = 196; return rum(rutan(26, 28, 248, 88) + rr(110, 104, 90, 108, 22, F.rod) + rr(123, 117, 64, 34, 11, VIT, 6) + rr(100, 196, 110, 30, 13, F.rod) + st('M118 228 V262 M192 228 V262', INK, 11)
    + vuxen(g, X, S, { face: 'glad', blick: 8, h: null, v: null }) + ror('M94 200 V264', F.tra, 7) + ror('M94 200 Q94 182 80 184', F.tra, 7) + A(g, X, S, -1, [18, 206], [34, 220]) + A(g, X, S, 1, [84, 204], [92, 190]) + barn(p, c, s, () => ({ face: 'glad', blick: -9, v: null })) + armen(p, c, s, [c - 18, 213], [c - 34, 224], [184, y - 8], { handen: false }) + palm(p, 188, y - 7, .4, -98, 1)); },
  // out of one train, across the platform and into the other
  byta_tag: (p) => { const s = .56, taget = (c) => sh('M14 262 L30 244 H76 L86 262Z', F.brun, 6) + sh('M74 54 L126 84 V212 L74 244Z', c) + sh('M84 90 L116 104 V218 L84 238Z', F.natt, 6) + fl('M87 226 L113 211 V216 L87 234Z', F.sol) + sh('M10 86 Q10 48 40 48 H62 Q82 48 82 72 V224 Q82 246 62 246 H28 Q10 246 10 228Z', c) + rr(20, 66, 50, 62, 13, F.is, 7) + fl('M14 164 H78 V180 H14Z', VIT) + ci(28, 208, 9, F.sol, 6) + ci(62, 208, 9, F.sol, 6) + st('M46 46 L32 32 L46 18 L60 32Z', INK, 6);
    return ram(F.is) + fl('M10 236 H290 V262 Q290 290 262 290 H38 Q10 290 10 262Z', F.brun) + taget(F.sjo) + K.spegla(taget(F.rod)) + sh('M128 200 H172 L230 290 H70Z', F.stal) + st('M120 214 L78 286 M180 214 L222 286', F.sol, 8) + barn(p, 150, s, () => ({ face: 'skrattar', ...ga, h: [[196, 196], [226, 184]], v: [[112, 206], [92, 226]] })) + resv(112, 278, .5, inte(p, F.lila, F.orange)) + kant; },
};
