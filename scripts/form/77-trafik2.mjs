// Traffic 2: parts of a bicycle and a car, the street, getting on and off. Vehicles are the finished ones of 9-fordon-fest.mjs and 34-trafik.mjs.
import * as K from './kit.mjs';
import { barn, armen, tofs, blek, inte, nacke, pek, nh, kinder, inom } from './delar.mjs';
import { B as B9 } from './9-fordon-fest.mjs';
import { B as B12 } from './12-prata.mjs';
import { B as B34 } from './34-trafik.mjs';
import { B as B39 } from './39-samspel.mjs';
const { figur, huvud, F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff', golv = K.golv(278, 12, 288);

// ---- helpers
const linje = (i, k) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`);
// a finished picture made small: its point ax, ay lands on x, y; the line is w times the ordinary one
const lit = (i, s, x, y, { ax = 150, ay = 250, w = .75, sp = false } = {}) => at(x, y, 1, `<g transform="scale(${sp ? -s : s} ${s}) translate(${-ax} ${-ay})">${linje(i, w / s)}</g>`);
const vuxen = (p, cx, s, o = {}) => at(cx - 150 * s, 272 * (1 - s), s, linje(figur(p, o), Math.max(1, .74 / s)));
const bil = (c) => B9.bil.replaceAll(F.rod, c);
const RAM = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';
const ring = (x, y, r, c, w) => ci(x, y, r, 'none', w + 13) + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const ekrar = (x, y, r, n = 6) => st(Array.from({ length: n }, (_, i) => { const v = i * Math.PI / n + .26, c = (Math.cos(v) * r).toFixed(1), s = (Math.sin(v) * r).toFixed(1); return `M${x - c} ${y - s} L${+x + +c} ${+y + +s}`; }).join(' '), F.gra, 4);
const cykelhjul = (x, y, r) => ci(x, y, r, VIT, 16) + ci(x, y, r - 12, 'none', 4).replace(INK, F.gra) + ekrar(x, y, r - 12) + ci(x, y, 9, F.stal, 6);
// the bicycle painted on a road or a sign, one colour, its wheels on y 0, 100 wide
const cykelbild = (x, y, s, c = VIT, w = 7) => at(x, y, s, `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><circle cx="-30" cy="-18" r="18"/><circle cx="30" cy="-18" r="18"/><path d="M-30 -18 L-14 -48 H20 L-2 -18 H-30 M-14 -48 L-2 -18 M30 -18 L16 -60 H28 M-22 -56 H-6"/></g>`);
const rullf = (x, y, s, c = VIT) => at(x, y, s, ci(-6, -68, 9, c, 0) + st('M-6 -50 V-26 H14 L24 -4 H31', c, 9) + st('M-6 -42 H11', c, 7) + st('M-15 -36 A20 20 0 1 0 13 -13', c, 7));   // as in offentlig_toalett
const gata = (y, y2, c = F.gra) => rr(12, y, 276, y2 - y, 12, c);
const plattor = (y, y2) => rr(12, y, 276, y2 - y, 12, F.stal) + st(`M16 ${(y + y2) / 2} H284 M66 ${y + 4} V${(y + y2) / 2} M150 ${y + 4} V${(y + y2) / 2} M234 ${y + 4} V${(y + y2) / 2} M106 ${(y + y2) / 2} V${y2 - 4} M192 ${(y + y2) / 2} V${y2 - 4}`, F.gra, 5);
const kon = (x, y, s) => lit(B34.trafikkon, s, x, y, { ay: 282, w: .7 });
const hallplats = (x, y, s) => at(x, y, s, ror('M0 -160 V0', F.stal, 8) + rr(-44, -232, 88, 88, 16, F.sjo) + rr(-30, -212, 60, 40, 10, VIT, 0) + fl('M-24 -205 H-10 V-192 H-24Z M-6 -205 H8 V-192 H-6Z M12 -205 H24 V-192 H12Z', F.sjo) + ci(-16, -170, 8, INK, 0) + ci(16, -170, 8, INK, 0));

// a car from in front, the wheels at y 0 (as in parkeringsplats), large
const framifran = (x, y, s, c, w = 1) => at(x, y, s, linje(rr(-41, -20, 20, 20, 5, INK, 0) + rr(21, -20, 20, 20, 5, INK, 0) + sh('M-45 -10 V-40 Q-45 -52 -36 -56 L-27 -86 Q-25 -92 -17 -92 H17 Q25 -92 27 -86 L36 -56 Q45 -52 45 -40 V-10Z', c) + sh('M-27 -56 L-19 -80 H19 L27 -56Z', F.is, 6) + ci(-30, -36, 7.5, F.sol, 5.5) + ci(30, -36, 7.5, F.sol, 5.5) + rr(-15, -30, 30, 12, 2, VIT, 5), w / s));

// a car whose front is pushed in, driving to the right; its front at x, the wheels on y
const krockad = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${d * s} ${s}) translate(-256 -250)">` + linje(sh('M34 212 Q18 212 18 194 V170 Q18 144 46 140 L72 136 Q88 78 130 76 H172 Q212 78 226 132 L240 112 L252 134 L268 128 L250 160 L266 176 L248 190 L258 212Z', c)
  + sh('M92 136 Q102 98 130 97 H142 V136Z', F.is, 7) + sh('M162 97 H170 Q194 99 206 136 H162Z', F.is, 7) + st('M164 158 H182 M214 150 L232 158 L222 172 L240 182', INK, 6) + [80, 212].map((u) => ci(u, 214, 36, INK, 0) + ci(u, 214, 16, F.stal, 0)).join(''), .8 / s) + '</g>';

// a wheelchair with a child, from the side, the wheels on 0, 0
const rullande = (p, s = 1) => at(0, 0, s, ror('M-34 -104 H-48', INK, 6) + ror('M-32 -106 V-56 H30 L46 -20 H62', F.stal, 7)
  + at(-150 * .62 - 2, -218 * .62 - 58, .62, linje(figur({ ...p, rullstol: false }, { hoft: [150, 222], hals: [152, 166], hs: tofs(p) ? .82 : .95, face: 'skrattar', blick: 7, v: null, h: null, vb: [[214, 226], [238, 286]], hb: [[218, 222], [248, 286]], tar: [1, 1] }), 1.15))
  + ci(48, -14, 13, INK, 0) + ci(48, -14, 5, F.stal, 0) + ci(-4, -40, 40, 'none', 13) + st('M-44 -40 H36 M-4 -80 V0 M-32 -68 L24 -12 M24 -68 L-32 -12', INK, 3.5) + ci(-4, -40, 7, F.stal, 6)
  + linje(K.arm(p, [-18, -92], [-30, -72], [-10, -76]), .8));

// the side of a bus with its door open: the child goes in (seen from behind) or comes out (seen from in front)
const busssida = (inne) => golv + rr(10, 14, 280, 230, 22, F.sjo) + fl('M14 178 H286 V196 H14Z', VIT) + rr(10, 14, 280, 230, 22, 'none') + rr(20, 44, 48, 96, 8, F.is, 7) + rr(232, 44, 48, 96, 8, F.is, 7) + rr(80, 32, 140, 216, 8, F.gradde) + inne + sh('M80 226 H220 V254 H80Z', F.gra, 7) + ror('M94 40 V222 M206 40 V222', F.sol, 7)
  + [40, 260].map((x) => ci(x, 246, 28, INK, 0) + ci(x, 246, 12, F.stal, 0)).join('');

// a street from in front with a child who turns the head towards the car: d -1 left, 1 right
const tittar = (p, y, d, c) => { const T = tofs(p), s = T ? .62 : .7, b = 17 * d, by = y + 140;
  return rr(8, y, 284, 140, 16, F.is) + fl(`M12 ${y + 84} H288 V${by - 14} Q288 ${by - 4} 276 ${by - 4} H24 Q12 ${by - 4} 12 ${by - 14}Z`, F.gra) + st(`M12 ${y + 84} H288`, INK, 6) + st(`M24 ${y + 122} H50 M74 ${y + 122} H98 M202 ${y + 122} H226 M250 ${y + 122} H276`, VIT, 6)
    + lit(bil(c), .36, 150 + d * 90, y + 112, { sp: d > 0, w: .7 }) + sh(`M112 ${by} C112 ${by - 26} 130 ${by - 32} 150 ${by - 32} C170 ${by - 32} 188 ${by - 26} 188 ${by}Z`, p.shirt)
    + huvud(150, y + (T ? 72 : 70), p, 'ingen', { s, lut: 5 * d }) + at(150, y + (T ? 72 : 70), s, [-23, 23].map((x) => el(x + b, 4, 9.5, 12, INK, 0) + ci(x + b + 3 * d, 0, 3.6, VIT, 0)).join('') + kinder(b * .7) + st(`M${b - 11} 29 Q${b} 36 ${b + 11} 29`, INK, 6.5), 5 * d) + rr(8, y, 284, 140, 16, 'none'); };

const RAMEN = (c) => ror('M82 222 L118 162 H196 L148 222 H82 M118 162 L148 222 M196 162 L222 222 M196 162 L190 138', c, 6) + ror('M104 150 H130', F.natt, 11);
const cykeln = [82, 222].map((x) => ci(x, 222, 42, VIT, 12)).join('') + st('M82 188 V256 M48 222 H116 M222 188 V256 M188 222 H256', F.stal, 4) + RAMEN(F.rod);                                            // as in 39-samspel

const alla = {
  // ---- the bicycle
  punktering: golv + ror('M22 84 L128 74 M118 44 L170 168', F.rod, 15) + ror('M24 226 L128 78', F.rod, 13) + ror('M118 44 L112 24 H146 Q164 26 158 46', F.natt, 11) + ci(170, 176, 82, VIT, 0) + ci(170, 176, 68, 'none', 7).replace(INK, F.gra) + ekrar(170, 176, 66) + ror('M126 62 L170 176', F.rod, 13) + ci(170, 176, 12, F.stal)
    + st('M112 238 A84 84 0 1 1 228 238', INK, 24) + sh('M100 232 Q74 246 82 262 Q88 274 108 274 H232 Q252 274 258 262 Q266 246 240 232 Q222 252 170 254 Q118 252 100 232Z', INK) + st('M112 262 H226', F.gra, 5)
    + at(252, 246, 1, sh('M-34 0 L-20 -7 H26 V7 H-20Z', F.stal, 6) + rr(24, -16, 11, 32, 4, F.stal, 6), -24) + K.fart('M268 208 Q278 196 272 184 M250 200 Q258 188 250 176'),
  cykelpump: golv + cykelhjul(214, 200, 70) + ror('M150 40 H176 L214 200', F.rod, 13) + ror('M136 42 H160', F.natt, 11) + st('M88 250 C140 274 118 214 146 206 Q160 202 166 214', INK, 16) + st('M88 250 C140 274 118 214 146 206 Q160 202 166 214', F.gra, 4) + rr(156, 206, 26, 18, 5, F.sol, 6)
    + ror('M68 128 V62', F.stal, 8) + rr(48, 124, 40, 136, 9, F.sjo) + rr(24, 256, 88, 18, 8, F.natt) + ror('M32 56 H104', F.natt, 16) + st('M56 156 V228', VIT, 6) + K.fart('M36 80 V104 M100 80 V104'),
  cykellas: blek(golv + cykelhjul(198, 178, 86) + ror('M180 20 L198 178', F.rod, 14) + ror('M160 24 H196', F.natt, 11)) + st('M56 162 C56 122 176 122 176 162', INK, 25) + st('M56 162 C56 122 176 122 176 162', F.sjo, 12) + blek(ror('M86 60 V272', F.stal, 18) + st('M113 190 A86 86 0 0 1 124 132', INK, 16)) + st('M56 162 C56 178 64 190 82 196 M176 162 C176 178 168 190 150 196', INK, 25) + st('M56 162 C56 178 64 190 82 196 M176 162 C176 178 168 190 150 196', F.sjo, 12)
    + rr(74, 180, 84, 74, 14, F.sol) + ci(116, 208, 10, INK, 0) + st('M116 210 V230', INK, 10),
  ringklocka_cykel: blek(ror('M150 200 V262', F.stal, 18) + ror('M84 270 L104 238 Q110 226 122 226 H178 Q190 226 196 238 L216 270', F.natt, 5) + rr(134, 232, 32, 56, 14, INK, 0) + ror('M60 196 H240', F.stal, 14) + ror('M24 204 L74 196 M276 204 L226 196', F.natt, 24) + ror('M40 236 Q60 224 92 214 M260 236 Q240 224 208 214', F.stal, 5)) + rr(122, 176, 56, 34, 8, F.gra) + ror('M196 156 Q226 160 232 184', F.gra, 10) + rr(86, 146, 128, 24, 10, F.gra) + sh('M80 150 C80 84 112 58 150 58 C188 58 220 84 220 150Z', F.stal) + ci(150, 56, 11, F.gra, 7) + st('M104 126 Q108 96 130 84', VIT, 9)
    + st('M60 76 Q44 104 54 134 M36 58 Q12 104 28 150 M240 76 Q256 104 246 134 M264 58 Q288 104 272 150', INK, 8),
  barnsate_pa_cykel: (p) => { const q = p.skin === K.VUXEN.pappa.skin ? K.VUXEN.pappa : K.VUXEN.mamma, hj = (c) => sh('M-68 -14 C-72 -66 -40 -92 0 -92 C40 -92 72 -66 68 -14 Q0 -36 -68 -14Z', c) + st('M-26 -84 L-32 -34 M26 -84 L32 -34', INK, 6);
    return inom(K.golv(272, 8, 292) + cykeln + ror('M82 222 L58 190', F.stal, 6) + ror('M132 154 L150 196 L142 240', q.pants, 17) + sh('M22 126 Q22 116 34 116 H44 V170 H96 V192 H44 Q24 192 22 170Z', F.sjo)
      + at(62, 104, .46, linje(figur({ ...p, rullstol: false }, { x: 0, hals: [0, 62], huvud: [0, 0], hoft: [0, 122], hs: tofs(p) ? .84 : 1, face: 'skrattar', blick: 6, v: null, h: [[44, 104], [66, 112]], vb: null, hb: [[70, 142], [78, 190]], tar: [1, 1], framfor: at(0, tofs(p) ? 4 : 0, tofs(p) ? .9 : 1, hj(F.sol)) }), 1.5))
      + figur(q, { hals: [150, 96], hoft: [132, 146], huvud: [166, 56], hs: .74, blick: 8, face: 'glad', vb: null, hb: null, v: null, h: null }) + at(166, 56, .62, linje(hj(F.rod), 1.3)) + ror('M136 150 L176 178 L164 228', q.pants, 17) + at(166, 238, 1, sh('M-12 10 V-6 H4 Q22 -4 24 10Z', F.rav, 7)) + K.arm(q, [162, 108], [176, 136], [194, 134]), .97); },
  // ---- the car
  bilratt: blek(sh('M12 150 Q150 60 288 150 V262 Q288 284 266 284 H34 Q12 284 12 262Z', F.gra) + rr(96, 122, 108, 40, 14, F.natt)) + ring(150, 172, 88, F.natt, 24) + ror('M70 176 H230 M150 180 V256', F.natt, 22) + rr(108, 140, 84, 66, 22, F.natt) + st('M130 172 H170', F.stal, 8)
    + [[-1], [1]].map(([d]) => { const q = K.VUXEN.mamma, x = 150 + d * 84; return ror(`M${150 + d * 122} 300 Q${150 + d * 132} 210 ${150 + d * 96} 164`, q.shirt, 28) + at(x, 146, 1.18, `<g transform="scale(${-d} 1)">` + sh('M-22 16 C-30 -4 -26 -28 -12 -30 H12 Q24 -30 24 -20 Q26 -14 22 -10 Q26 -4 22 2 Q24 8 18 12 Q14 24 -2 24 Q-16 24 -22 16Z', q.skin, 7) + st('M6 -10 H22 M6 2 H22', INK, 5) + '</g>', d * -14); }).join(''),
  dack: golv + [0, 1].map((i) => rr(150, 228 - i * 50, 136, 48, 22, INK, 6) + st([0, 1, 2, 3, 4].map((k) => `M${170 + k * 24} ${238 - i * 50} l8 14 l-8 14`).join(' '), F.gra, 5)).join('') + Array.from({ length: 20 }, (_, i) => at(118, 166, 1, rr(-11, -112, 22, 20, 4, INK, 0), i * 18)).join('') + ci(118, 166, 100, INK, 0) + ci(118, 166, 84, 'none', 5).replace(INK, F.gra) + ci(118, 166, 52, VIT, 9).replace(INK, F.stal) + ci(118, 166, 48, VIT, 0) + st('M50 124 Q64 98 90 86', F.stal, 7),
  bilnyckel: at(140, 134, 1, ror('M-20 0 L-136 0', F.stal, 20) + st('M-126 12 V22 M-102 12 V26 M-78 12 V20', INK, 12) + st('M-128 0 H-30', F.gra, 5) + rr(-36, -46, 142, 92, 34, F.natt) + ci(0, 0, 15, F.rod, 6) + ci(40, -20, 13, F.stal, 6) + ci(40, 20, 13, F.stal, 6) + ci(84, 0, 11, VIT, 7), -38)
    + ring(222, 88, 24, F.stal, 5) + st('M236 110 V186', INK, 7) + lit(bil(F.rod), .44, 226, 256, { w: .85 }),
  korkort: (() => { const q = { ...K.VUXEN.mamma, vuxen: true }; return rr(12, 54, 276, 192, 20, F.rosa) + rr(28, 72, 104, 128, 8, F.is, 7) + sh('M36 196 C36 164 60 156 80 156 C100 156 124 164 124 196Z', q.shirt, 7) + huvud(80, 126, q, 'glad', { s: .64 }) + rr(28, 72, 104, 128, 8, 'none', 7) + lit(bil(F.rod), .46, 210, 144, { w: .85 }) + st('M154 172 H266 M154 196 H240', INK, 7) + st('M30 222 H92 M154 222 H214', F.gra, 7); })(),
  krock: golv + at(0, 44, 1, sh('M150 18 L168 62 L206 34 L200 80 L250 76 L214 112 L252 142 H48 L86 112 L50 76 L100 80 L94 34 L132 62Z', F.rav) + sh('M150 62 L162 90 L186 78 L178 108 L204 118 L176 140 H124 L96 118 L122 108 L114 78 L138 90Z', F.sol, 0).replace(/stroke="[^"]*"/, '')) + krockad(148, 276, .56, F.sjo, 1) + krockad(152, 276, .56, F.rod, -1)
    + sh('M136 276 L142 262 L154 268 L160 276Z', F.is, 5),
  blinker: blek(framifran(164, 280, 2.5, F.sjo, 1)) + rr(58, 196, 64, 36, 12, F.orange) + rr(71, 206, 38, 16, 7, F.sol, 0) + ror('M42 200 L22 188 M38 216 H14 M42 232 L22 244', F.orange, 8),
  // ---- the street
  trottoar: (p) => blek(rr(12, 20, 276, 130, 12, F.gra) + st('M30 44 H64 M100 44 H134 M170 44 H204 M240 44 H272', VIT, 8) + lit(bil(F.rod), .5, 212, 128, { w: .85 })) + plattor(150, 286) + rr(12, 136, 276, 24, 8, F.gradde) + barn(p, 104, .8, () => ({ blick: 8, hoft: [146, 222], vb: [[122, 246], [98, 260]], hb: [[172, 238], [186, 262]], tar: [1, 1], v: [[108, 208], [94, 226]], h: [[200, 204], [206, 178]] })),
  cykelvag: (p) => sh(RAM, F.blad) + sh('M16 160 H284 V264 Q284 284 264 284 H36 Q16 284 16 264Z', F.gra) + st('M16 160 H284', VIT, 5) + st(RAM) + K.trad(52, 156, .66) + ror('M236 110 V170', F.stal, 9) + ci(236, 66, 42, F.sjo) + cykelbild(236, 92, .72, VIT, 9) + lit(B39.cykla(p).replace(/^<path[^>]*\/>/, ''), .62, 118, 224, { ax: 150, ay: 268, w: .74 }) + cykelbild(222, 276, 1, VIT, 8),
  vagarbete: golv + lit(B34.gravmaskin.replace(/<path d="M10 280 H290"[^>]*\/>/, ''), .52, 214, 278, { ay: 284, w: .72 }) + sh('M98 18 Q108 18 114 28 L196 168 Q204 184 186 186 H20 Q2 184 10 168 L82 28 Q88 18 98 18Z', F.rod) + sh('M98 52 L166 166 H32Z', F.sol, 0).replace(/stroke="[^"]*"/, '') + ci(84, 90, 10, INK, 0) + st('M88 108 L104 130 L88 144 L82 160 M104 130 L112 144 L110 160', INK, 11) + st('M90 112 L110 116 M80 112 L126 152', INK, 7) + sh('M120 162 Q132 140 150 162Z', INK, 3)
    + ror('M98 190 V272', F.stal, 9) + kon(40, 276, .3) + kon(150, 276, .3),
  gatlykta: sh(RAM, F.natt) + K.mane(56, 58, .6) + [[96, 46], [250, 40], [40, 120]].map(([x, y]) => ci(x, y, 4, F.sol, 0)).join('') + fl('M160 92 H226 L272 250 H92Z', F.sol) + fl('M20 244 H280 V264 Q280 280 264 280 H36 Q20 280 20 264Z', F.gra) + fl('M92 250 a90 14 0 1 0 180 0 a90 14 0 1 0 -180 0Z', F.gradde) + st('M16 244 H284', INK, 7) + st('M78 262 V92 Q78 44 126 44 H180', INK, 25) + st('M78 262 V92 Q78 44 126 44 H180', F.stal, 11) + rr(60, 244, 36, 26, 6, F.gra) + sh('M150 72 Q152 38 193 38 Q234 38 236 72Z', F.gra) + rr(158, 72, 70, 20, 10, F.sol) + st(RAM),
  // ---- on the bus and on the train
  busskort: (p) => ror('M70 24 V282', F.sol, 13) + rr(16, 62, 108, 150, 18, F.natt) + rr(32, 78, 76, 46, 6, F.blad, 6) + st('M50 100 L64 112 L90 90', VIT, 9) + st('M52 152 Q64 168 52 184 M70 144 Q88 168 70 192 M90 136 Q112 168 90 200', VIT, 7) + ror(`M262 320 V222`, p.shirt, 32)
    + at(196, 158, 1, rr(-74, -50, 148, 100, 14, F.sol) + fl('M-70 30 H70 V38 Q70 46 60 46 H-60 Q-70 46 -70 38Z', F.rav) + lit(B9.buss, .4, 0, 12, { ay: 218, w: .8 }), -8) + at(256, 206, 1, sh('M-24 -22 C-10 -34 20 -32 32 -10 Q40 10 34 26 Q16 38 -2 30 Q-22 18 -24 -22Z', p.skin) + ror('M0 4 L-36 -6', p.skin, 15) + ci(4, 6, 13, p.skin, 0)),
  stoppknapp: (p) => sh(RAM, F.gradde) + rr(30, 34, 240, 108, 14, F.is) + fl('M34 116 Q90 96 150 112 T266 106 V130 Q266 138 256 138 H44 Q34 138 34 130Z', F.blad) + rr(30, 34, 240, 108, 14, 'none') + rr(196, 176, 80, 104, 16, F.sjo) + ror('M104 20 V280', F.sol, 17) + rr(50, 106, 108, 118, 20, F.natt) + ci(104, 164, 36, F.rod) + st(RAM) + ror('M254 320 Q262 176 212 168', p.shirt, 30) + pek(p, 184, 164, 180, 62) + K.fart('M66 92 L54 76 M104 84 V66 M142 92 L154 76'),
  perrong: (p) => { const q = { ...(p.skin === K.VUXEN.pappa.skin ? K.VUXEN.pappa : K.VUXEN.mamma), shirt: inte(p, F.lila, F.rav) };
    return blek(sh('M46 150 H104 V286 H30 Q12 286 12 268Z', F.brun) + st('M40 176 H96 M30 208 H92 M20 246 H84', F.gra, 7) + at(-26, 26, .92, rr(62, 40, 120, 176, 34, F.rod) + rr(76, 62, 92, 60, 16, F.is, 7) + st('M122 64 V120', INK, 6) + ci(88, 172, 12, F.sol, 7) + ci(156, 172, 12, F.sol, 7)))
      + sh('M142 150 H276 Q288 150 288 162 V274 Q288 286 276 286 H78Z', F.stal) + sh('M160 154 H176 L126 282 H102Z', F.sol, 0).replace(/stroke="[^"]*"/, '') + st('M142 150 H276 Q288 150 288 162 V274 Q288 286 276 286 H78Z') + rr(150, 18, 138, 20, 8, F.tall) + ror('M272 40 V196', F.gra, 9)
      + at(0, -6, 1, vuxen(q, 240, .68, { face: 'glad', blick: -7 }) + barn(p, tofs(p) ? 176 : 172, .52, () => ({ hs: tofs(p) ? .82 : 1, face: 'skrattar', blick: -8 }))); },
  kliva_pa: (p) => busssida('') + at(0, 2, 1, barn(p, 150, .86, () => ({ face: 'ingen', hs: tofs(p) ? .85 : .95, huvud: [150, 100], hoft: [150, 212], vb: [[126, 242], [128, 264]], hb: [[176, 214], [172, 236]], tar: [-1, 1], v: [[104, 172], [92, 138]], h: [[196, 172], [208, 138]], framfor: nacke(150, 100, p, tofs(p) ? .88 : .98) + K.vaska(150, 202, .72, inte(p, F.rod, F.sol)) }))),
  kliva_av: (p) => busssida('') + at(0, 2, 1, barn(p, 150, .86, () => ({ face: 'skrattar', hs: tofs(p) ? .85 : .95, huvud: [150, 104], hoft: [150, 214], vb: [[128, 220], [124, 236]], hb: [[178, 244], [184, 272]], tar: [-1, 1], v: [[104, 180], [92, 148]], h: [[200, 196], [212, 218]] }))),
  forsenad_buss: (p) => { const q = K.VUXEN.pappa.skin === p.skin ? K.VUXEN.mamma : K.VUXEN.pappa; return golv + rr(60, 8, 230, 104, 34, VIT) + ci(122, 126, 9, VIT, 6) + ci(112, 146, 5, VIT, 5) + lit(bil(F.rod), .24, 244, 92, { w: .62 }) + lit(B9.buss, .36, 162, 92, { ay: 252, w: .66 }) + lit(bil(F.sol), .24, 92, 92, { w: .62 }) + st('M76 94 H276', INK, 5) + hallplats(40, 276, .62)
    + vuxen(q, 172, .56, { face: 'lugn', blick: 7, h: null }) + barn(p, 104, .52, () => ({ hs: tofs(p) ? .8 : 1, face: 'trott' })) + ror('M248 190 V274', F.stal, 8) + K.klocka(248, 172, 34, [0, -.52], [.62, .2]) + armen(q, 172, .56, [189, 201], [204, 214], [192, 228]); },
  // ---- care in traffic, and for those on wheels
  titta_at_bada_hallen: (p) => tittar(p, 6, -1, F.rod) + tittar(p, 154, 1, F.sol),
  halla_handen_i_trafiken: (p) => rr(12, 40, 276, 128, 12, F.gra) + st('M26 62 H60 M250 62 H276', VIT, 7) + lit(bil(F.sol), .52, 214, 132, { w: .8 }) + rr(12, 160, 276, 22, 8, F.gradde) + plattor(174, 288) + lit(B12.halla_handen(p).replace(/^<path[^>]*\/>/, ''), .88, 136, 272, { ax: 150, ay: 276, w: .9 }),
  rullstolsramp: (p) => golv + rr(196, 24, 92, 190, 4, F.ros) + rr(212, 92, 62, 122, 6, F.tall) + ci(222, 158, 5, F.sol, 5) + rr(224, 104, 38, 34, 4, F.is, 6) + rr(224, 38, 40, 40, 7, F.sjo, 6) + rullf(242, 74, .4) + sh('M10 276 L196 212 H288 V276Z', F.stal) + at(108, 240, 1, rullande(p, .98), -19),
  handikapparkering: ror('M66 100 V190', F.stal, 10) + rr(14, 12, 106, 106, 16, F.sjo) + rullf(62, 108, 1.12) + sh('M54 176 H252 Q262 176 264 184 L290 270 Q292 286 276 286 H24 Q8 286 10 270 L40 184 Q44 176 54 176Z', F.sjo) + st('M50 192 L30 270 M250 192 L272 270', VIT, 9) + framifran(200, 224, 1.5, F.rod, .95) + at(112, 278, 1, `<g transform="scale(1 .8)">${rullf(0, 0, 1.05)}</g>`),
};
// a few reach out to the very edge: a little smaller
const MINDRE = { vagarbete: .96, barnsate_pa_cykel: .97, titta_at_bada_hallen: .98 };
export const B = Object.fromEntries(Object.entries(alla).map(([k, b]) => [k, !MINDRE[k] ? b : typeof b === 'function' ? (p) => inom(b(p), MINDRE[k]) : inom(b, MINDRE[k])]));
