// People at work: one adult and the one tool or act a child knows them by. A customer or a child beside stands pale (blek).
import * as K from './kit.mjs';
import { barn, armen, van, tofs, skola, blek, vrid, mamma, pappa } from './delar.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
const { figur, huvud, F, INK, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff';

// ---- people
const V = (o) => ({ ...mamma, skagg: false, glasogon: false, ...o });
const vuxen = (p, cx, s, g = () => ({})) => at(cx - 150 * s, 272 * (1 - s), s, figur(p, g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272])));   // an adult at cx with the scale s; q as in barn
const A = (p, cx, s, d, armbage, h, o) => armen(p, cx, s, p.vuxen ? [cx + d * 31 * s, 272 - 126 * s] : [cx + d * 27 * s, 272 - 90 * s], armbage, h, ...(o ? [o] : []));    // an arm on top, in picture coordinates
const pahuvud = (i, x = 150, y = 78, r = 0) => at(x, y, .84, i, r);                       // on an adult's head, in the head's own coordinates
const golv = K.golv(278, 10, 290);
const arm2 = (p, a, b, c) => K.arm(p, a, b, c), TAGET = FORDON.tag;
const grepp = (p, x, y, r = 11) => ci(x, y, r, p.skin, 7);
const LJUS = '#f8d3b0', BEIGE = '#efc396', BRUN = '#c98a5c', MORK = '#9a5f3a';

// ---- clothes, drawn on an adult at x 150
const hangsel = (c, ficka = c) => sh('M112 226 V166 H188 V226 Q150 236 112 226Z', c, 7) + st('M118 166 L128 126 M182 166 L172 126', INK, 17) + st('M118 167 L128 128 M182 167 L172 128', c, 6) + rr(134, 184, 32, 24, 5, ficka, 5) + ci(118, 170, 4, F.sol, 0) + ci(182, 170, 4, F.sol, 0);   // the bib of a pair of work trousers
const forklade = (c = VIT) => st('M134 122 L128 150 M166 122 L172 150', INK, 7) + sh('M124 148 H176 V178 L193 184 L196 238 Q150 250 104 238 L107 184 L124 178Z', c, 7);
const reflexband = (y, w) => st(`M${150 - w} ${y} Q150 ${y + 8} ${150 + w} ${y}`, INK, 20) + st(`M${150 - w + 2} ${y} Q150 ${y + 8} ${148 + w} ${y}`, F.stal, 9);
const vast = (c) => sh('M133 122 C112 138 105 192 107 216 Q150 232 193 216 C195 192 188 138 167 122 L150 152Z', c) + st('M150 152 V224', INK, 6) + reflexband(192, 42);
const keps = (c, d = 1) => `<g transform="scale(${d} 1)">` + sh('M-66 -24 C-76 -72 -42 -98 0 -98 C42 -98 74 -72 66 -24 Q0 -38 -66 -24Z', c) + sh('M-6 -33 Q50 -44 78 -28 Q104 -22 102 -10 Q56 -18 6 -14 Q-8 -20 -6 -33Z', c) + ci(0, -98, 6, c, 6) + '</g>'; // a cap with its peak to one side
const skarmmossa = (c, i = '') => sh('M-72 -34 C-90 -72 -48 -98 0 -98 C48 -98 90 -72 72 -34Z', c) + rr(-60, -48, 120, 20, 6, INK, 0) + sh('M-52 -30 Q0 -40 52 -30 Q44 -10 0 -10 Q-44 -10 -52 -30Z', INK) + i;                     // the same cap as the policeman's

// ---- things
const passa = (i, s, dx = 0, dy = 0) => at(150 * (1 - s) + dx, 280 * (1 - s) + dy, s, i);   // a hair smaller, so that everything is inside the edges
const nyckel = (x, y, r = 0, s = 1) => at(x, y, s, sh('M-10 74 V12 C-28 4 -32 -18 -20 -36 L-9 -32 V-12 H9 V-32 L20 -36 C32 -18 28 4 10 12 V74 Q10 84 0 84 Q-10 84 -10 74Z', F.stal, 7), r);  // a spanner, the jaws up
const vatten = (y, y2 = 284, x1 = 14, x2 = 286, n = 6) => { const b = (x2 - x1) / n; return sh(`M${x1} ${y} ` + Array.from({ length: n }, () => `q${b / 2} -20 ${b} 0`).join(' ') + ` V${y2 - 16} Q${x2} ${y2} ${x2 - 16} ${y2} H${x1 + 16} Q${x1} ${y2} ${x1} ${y2 - 16}Z`, F.sjo); };
const hjul = (x, y, r = 32) => ci(x, y, r, INK, 0) + ci(x, y, r * .46, F.stal, 0);
const brev = (x, y, r = 0, s = 1) => at(x, y, s, rr(-30, -20, 60, 40, 5, VIT, 7) + st('M-28 -17 L-5 3 Q0 7 5 3 L28 -17', INK, 5), r);
const lada = (x, y, s = 1, c = F.rod) => at(x, y, s, st('M-18 -42 V-54 Q-18 -60 -12 -60 H12 Q18 -60 18 -54 V-42', INK, 9) + rr(-42, -44, 84, 44, 8, c) + st('M-40 -26 H40', INK, 6) + rr(-9, -33, 18, 14, 4, F.sol, 5)); // a tool box standing at x,y
const limpa = (x, y, s = 1) => at(x, y, s, sh('M-36 14 Q-40 -18 0 -20 Q40 -18 36 14Z', F.tra, 7) + st('M-16 -8 L-10 4 M2 -10 L8 2 M20 -6 L24 4', INK, 5));
const spray = (x, y, c) => at(x, y, 1, rr(-15, -16, 30, 42, 8, F.is, 7) + rr(-7, -29, 14, 15, 3, VIT, 6) + sh('M-24 -44 H11 Q17 -38 13 -27 H-9 L-13 -35 H-24Z', c, 6));
const fisk = (x, y, r, s = .72) => at(x, y, s, sh('M-2 26 Q-28 50 -22 62 Q0 54 22 62 Q26 50 2 26Z', F.rav, 7) + el(0, -4, 24, 38, F.rav) + el(-9, -20, 5, 6, INK, 0) + st('M10 -8 Q18 4 10 16', INK, 5), r);
const apple = (x, y, s) => at(x, y, s, st('M0 -16 Q0 -28 8 -32', INK, 7) + sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 8));
const sag = sh('M8 -20 L-112 -8 V6 ' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `l7.5 9 l7.5 -9`).join(' ') + ' H8Z', F.stal, 6) + sh('M-6 -26 Q14 -34 34 -26 Q42 -22 38 -8 Q34 4 40 18 Q40 28 30 28 H0 Q-8 26 -6 14Z', F.rod, 7);   // a hand saw, the blade to the left
const NAT = 'M210 112 C176 150 176 228 208 246 H270 C300 228 300 150 268 112 Q240 124 210 112Z';
const varning = (x, y, s = 1) => at(x, y, s, sh('M0 -34 L38 30 H-38Z', F.sol, 8) + sh('M5 -14 L-9 9 H0 L-4 25 L11 1 H2Z', INK, 2));  // a yellow triangle with a flash

const boll = (x, y) => el(x, y, 15, 12, F.sjo, 6), sol = (x, y) => el(x, y, 9, 7, F.sol, 5) + st([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const v = i * Math.PI / 4; return `M${(x + Math.cos(v) * 15).toFixed(1)} ${(y + Math.sin(v) * 12).toFixed(1)} L${(x + Math.cos(v) * 19).toFixed(1)} ${(y + Math.sin(v) * 15).toFixed(1)}`; }).join(' '), INK, 4);   // small pictures on cards

const BIL = sh('M34 212 Q18 212 18 194 V170 Q18 144 46 140 L72 136 Q88 78 130 76 H172 Q212 78 232 136 Q282 142 282 176 V194 Q282 212 266 212Z', F.sjo) + sh('M92 136 Q102 98 130 97 H142 V136Z', F.is, 7) + sh('M162 97 H170 Q198 99 211 136 H162Z', F.is, 7) + sh('M222 140 L206 52 Q204 40 216 40 Q226 40 228 50 L242 140Z', F.sjo) + st('M164 158 H182', INK, 6) + el(278, 176, 7, 11, F.sol, 6) + hjul(80, 214, 36) + hjul(220, 214, 36);   // the car of 9-fordon-fest, its bonnet up

const kon = (x, y, s = 1) => at(x, y, s, sh('M-8 -48 H8 L22 -6 H-22Z', F.orange, 7) + st('M-13 -24 H13', VIT, 7) + rr(-30, -8, 60, 11, 4, F.orange, 7));

const ratt = (x, y, r = 14) => `<g transform="rotate(${r} ${x} ${y})">` + el(x, y, 8, 27, 'none', 15) + `<ellipse cx="${x}" cy="${y}" rx="8" ry="27" fill="none" stroke="${F.gra}" stroke-width="5"/></g>`;   // a steering wheel from the side

// ---- the people of the pictures
const ASS = V({ skin: BEIGE, hair: '#1f1a1c', shirt: F.tall, pants: F.natt, har: 'krull' });
const VMA = V({ skin: LJUS, hair: '#8d99a3', shirt: F.rav, pants: F.natt, har: 'inget', skagg: true });
const POST = V({ skin: BRUN, hair: '#2a1a14', shirt: F.sjo, pants: F.natt, har: 'page' });
const SNI = V({ skin: MORK, hair: '#2a1a14', shirt: F.rod, pants: F.sjo, har: 'krull' });
const FIS = V({ skin: LJUS, hair: '#c4622d', shirt: F.sol, pants: F.sol, har: 'inget', skagg: true });
const SER = V({ skin: MORK, hair: '#2a1a14', shirt: VIT, pants: F.natt, har: 'knut' });
const VAK = V({ skin: BRUN, hair: '#2a1a14', shirt: F.natt, pants: F.natt, har: 'lugg' });
const BAG = V({ skin: LJUS, hair: '#e5a93c', shirt: F.is, pants: '#5a4a3f', har: 'page' });
const HYG = V({ skin: BEIGE, hair: '#1f1a1c', shirt: F.lila, pants: F.lila, har: 'lugg', glasogon: true });
const FOT = V({ skin: LJUS, hair: '#e5a93c', shirt: F.tall, pants: F.natt, har: 'lugg', skagg: true });
const SPE = V({ skin: BRUN, hair: '#4a2a18', shirt: F.ros, pants: F.natt, har: 'lang' });
const STA = V({ skin: LJUS, hair: '#7a4322', shirt: F.sjo, pants: F.sjo, har: 'lugg', skagg: true });
const ELE = V({ skin: BEIGE, hair: '#1f1a1c', shirt: F.rav, pants: F.natt, har: 'page' });
const MAL = V({ skin: MORK, hair: '#2a1a14', shirt: VIT, pants: VIT, har: 'krull' });
const ROR = V({ skin: LJUS, hair: '#7a4322', shirt: F.rod, pants: F.sjo, har: 'lugg', skagg: true });
const MEK = V({ skin: BRUN, hair: '#2a1a14', shirt: F.sol, pants: F.natt, har: 'knut' });
const PIL = V({ skin: LJUS, hair: '#7a4322', shirt: VIT, pants: F.natt, har: 'lugg' });
const TAG = V({ skin: MORK, hair: '#2a1a14', shirt: F.tall, pants: F.natt, har: 'krull' });
const TRA = V({ skin: BEIGE, hair: '#4a2a18', shirt: F.rod, pants: F.natt, har: 'lugg' });
const SOP = V({ skin: LJUS, hair: '#c4622d', shirt: F.orange, pants: F.orange, har: 'lugg', skagg: true });
const SIM = V({ skin: BRUN, hair: '#4a2a18', shirt: F.rod, pants: F.natt, har: 'knut' });
const LAS = V({ skin: BEIGE, hair: '#4a2a18', shirt: F.rod, pants: F.natt, har: 'page' });
const VET = V({ skin: MORK, hair: '#2a1a14', shirt: F.blad, pants: F.blad, har: 'krull' });
const BSK = V({ skin: LJUS, hair: '#7a4322', shirt: F.sjo, pants: '#5a4a3f', har: 'krull' });

const bastis = (p) => { const b = van(p), S = .86, h = (c, x, l) => barn(c, x, S, () => ({ face: 'skrattar', lut: l, hs: tofs(c) ? .85 : 1, ...(l > 0 ? { h: null } : { v: null }) })), y = 196;
  return golv + armen(p, 98, S, [122, y], [168, 186], [214, 190], { handen: false }) + armen(b, 202, S, [178, y], [132, 186], [86, 190], { handen: false }) + h(p, 98, 5) + h(b, 202, -5) + grepp(p, 234, 198) + grepp(b, 66, 198) + K.hjarta(150, 42, 1.05); };

export const B = {
  assistent: (p) => { const S = .7, c = (q) => ({ hals: q(196, 168), hoft: q(184, 212), huvud: q(tofs(p) ? 208 : 200, 120), hs: tofs(p) ? .8 : 1, face: 'glad', blick: 5, vb: [q(226, 212), q(250, 254)], hb: [q(232, 216), q(258, 256)], tar: [1, 1], v: [q(180, 200), q(204, 206)], h: [q(224, 198), q(232, 204)] });
    return golv + blek(ror('M134 172 H152 V226 H236 L254 264 H280', F.gra, 7) + rr(146, 156, 16, 72, 7, F.sjo, 7) + at(196 - 150 * S, 272 * (1 - S), S, figur(p, c((x, y) => [(x - 196) / S + 150, (y - 272) / S + 272]))) + ci(240, 264, 13, F.gra, 7) + ci(184, 230, 45, 'none', 17) + st('M184 190 V270 M144 230 H224 M156 202 L212 258 M212 202 L156 258', INK, 4) + ci(184, 230, 9, F.stal, 6))
      + vuxen(ASS, 74, .95, () => ({ blick: 8, face: 'glad', v: null, h: null, vb: [[126, 236], [112, 260]], hb: [[172, 234], [180, 262]], tar: [1, 1] })) + A(ASS, 74, .95, -1, [70, 194], [128, 178]) + A(ASS, 74, .95, 1, [118, 190], [142, 172]); },
  bastis,
  vaktmastare: () => passa(skola(102, 268, .76) + golv + vuxen(VMA, 206, .94, () => ({ blick: -5, face: 'glad', pa: hangsel(F.natt), v: null, h: null, framfor: pahuvud(keps(F.natt, -1)) }))
    + ror('M268 78 V218', F.tra, 7) + sh('M254 214 H282 L290 272 H246Z', F.sol, 7) + st('M262 236 V258 M274 236 V258', INK, 5) + A(VMA, 206, .94, 1, [262, 190], [268, 156]) + lada(140, 274, 1.05) + A(VMA, 206, .94, -1, [152, 178], [140, 212]), .95, 3),
  brevbarare: () => passa(golv + rr(196, 62, 92, 214, 8, F.tra) + rr(208, 76, 68, 200, 4, F.gradde, 6) + blek(at(232 - 150 * .74, 272 * .26, .74, figur(pappa, { face: 'skrattar', blick: -7, v: null, h: null })) ) 
    + vuxen(POST, 86, .95, () => ({ blick: 7, face: 'glad', v: null, h: null, pa: st('M176 126 L112 214', INK, 16) + st('M176 126 L112 214', F.brun, 5), framfor: pahuvud(keps(F.sol)) }))
    + brev(38, 206, -12) + brev(62, 200, 8) + rr(12, 208, 84, 62, 12, F.brun) + st('M14 228 Q54 248 94 228', INK, 6) + blek(armen(pappa, 232, .74, [209, 178], [196, 206], [190, 186])) + brev(166, 168, -8, 1.1) + A(POST, 86, .95, 1, [130, 196], [146, 176]) + A(POST, 86, .95, -1, [32, 184], [44, 214]), .965),
  snickare: () => vuxen(SNI, 98, .95, () => ({ blick: 7, face: 'glad', pa: hangsel(F.sjo), v: null, h: null, vb: null, hb: null, framfor: at(150, 78, .84, ror('M44 -18 L92 -30', F.sol, 8) + st('M92 -30 L97 -31', INK, 9)) }))
    + `<g transform="translate(180 138) rotate(33) scale(-1 1)">${sag}</g>` + ror('M54 232 V270 M246 232 V270', F.tra, 12) + rr(18, 212, 264, 22, 8, F.tra) + rr(44, 186, 246, 26, 6, F.ljus) + st('M66 200 H104 M150 200 H190', F.tra, 6) + st('M244 188 V206', INK, 6)
    + A(SNI, 98, .95, 1, [146, 184], [178, 140]) + A(SNI, 98, .95, -1, [42, 172], [74, 186]) + golv,
  fiskare: () => passa(vuxen(FIS, 96, .86, (q) => ({ hals: q(96, 146), huvud: q(98, 96), hoft: q(92, 210), blick: 6, face: 'glad', v: null, h: null, vb: null, hb: null, framfor: at(...q(98, 96), .84, sh('M-62 -26 C-64 -74 -36 -92 0 -92 C36 -92 64 -74 62 -26Z', F.sol) + sh('M-60 -38 H60 Q92 -30 100 -4 Q50 -26 0 -26 Q-50 -26 -100 -4 Q-92 -30 -60 -38Z', F.sol)) }))
    + fl('M10 196 H206 Q196 262 160 262 H56 Q18 262 10 196Z', F.rod) + st('M18 218 H200', VIT, 7) + st('M10 196 H206 Q196 262 160 262 H56 Q18 262 10 196Z')
    + sh(NAT, F.is, 7) + st('M212 124 L262 236 M196 150 L236 246 M266 124 L214 236 M284 150 L240 246 M238 108 L286 208 M240 108 L190 208', INK, 3.5) + fisk(214, 178, 8, .92) + fisk(264, 184, -8, .92) + st('M192 170 L228 244 M286 170 L250 244', INK, 3.5) + ror('M208 112 Q238 124 270 112', F.tra, 7)
    + armen(FIS, 96, .86, [70, 158], [120, 176], [212, 122]) + armen(FIS, 96, .86, [122, 158], [168, 166], [226, 108]) + vatten(250, 288), .98, 0, 3),
  servitor: () => golv + vuxen(SER, 92, .97, () => ({ blick: 7, face: 'skrattar', v: null, h: null, pa: sh('M118 128 C106 146 104 196 106 214 H194 C196 196 194 146 182 128 L164 122 L150 164 L136 122Z', F.natt) + sh('M150 132 L128 122 V144Z M150 132 L172 122 V144Z', F.rod, 5) }))
    + sh('M36 200 H78 V254 H36Z', VIT, 7) + st('M50 216 V242 M64 216 V242', F.is, 5) + armen(SER, 92, .97, [62, 150], [32, 196], [90, 208])
    + armen(SER, 92, .97, [122, 150], [182, 194], [222, 128]) + K.glas(262, 76, F.sjo, .8) + sh('M160 100 Q166 62 204 62 Q238 62 242 100Z', F.sol, 7) + st('M174 92 Q176 80 188 76 M200 92 Q198 78 212 78', F.orange, 5) + sh('M180 68 Q182 44 202 46 Q226 46 226 68 Q214 78 204 70 Q192 78 180 68Z', F.rod, 7) + rr(152, 98, 138, 16, 8, F.stal),
  vaktare: () => rr(10, 12, 280, 266, 14, F.stal) + rr(190, 58, 86, 218, 6, F.brun) + rr(202, 72, 62, 80, 5, F.bark, 6) + rr(202, 176, 62, 84, 5, F.bark, 6) + fl('M176 184 L262 118 Q290 160 262 214Z', F.sol, .75) + rr(196, 152, 20, 34, 5, F.stal, 6) + ci(206, 164, 5, INK, 0) + golv
    + vuxen(VAK, 104, .95, () => ({ blick: 8, face: 'lugn', v: null, h: null, sko: INK, pa: reflexband(196, 41) + sh('M128 122 L150 146 L172 122', F.sjo, 6) + rr(116, 146, 20, 28, 4, INK, 0) + st('M122 146 V132', INK, 6) }))
    + at(150, 188, 1, rr(-16, -9, 26, 18, 4, F.gra, 7) + sh('M10 -10 L28 -18 V18 L10 10Z', F.gra, 7), -4) + A(VAK, 104, .95, 1, [140, 190], [140, 189])
    + [18, -16].map((v) => vrid(v, 44, 226, ror('M0 0 V34', F.sol, 4) + st('M0 24 H12 M0 35 H12', INK, 7))).join('') + ci(44, 220, 14, 'none', 13) + `<circle cx="44" cy="220" r="14" fill="none" stroke="${F.sol}" stroke-width="5"/>` + A(VAK, 104, .95, -1, [56, 178], [46, 204]),
  bagare: () => passa(rr(172, 22, 116, 256, 14, F.ros) + st('M176 66 H284 M176 226 H284 M212 26 V64 M250 26 V64 M200 228 V274 M240 228 V274', INK, 5) + sh('M188 200 V142 Q188 96 230 96 Q272 96 272 142 V200Z', INK) + fl('M194 196 V144 Q196 102 230 102 Q264 102 266 144 V196Z', F.orange) + fl('M206 196 V156 Q208 122 230 122 Q252 122 254 156 V196Z', F.sol) + golv
    + ror('M66 204 H196', F.tra, 7) + rr(186, 194, 88, 13, 6, F.tra, 7) + limpa(230, 180, .95)
    + vuxen(BAG, 84, .93, () => ({ blick: 7, face: 'glad', v: null, h: null, pa: forklade(), framfor: pahuvud(sh('M-60 -44 C-98 -66 -70 -112 -30 -98 C-10 -120 26 -116 36 -98 C76 -108 96 -64 60 -44Z', VIT) + rr(-62, -56, 124, 26, 9, VIT)) }))
    + A(BAG, 84, .93, -1, [40, 190], [76, 208]) + A(BAG, 84, .93, 1, [138, 172], [128, 202]), .965),
  tandhygienist: () => golv + ror('M130 262 V270 M270 262 V270', F.tra, 9) + rr(112, 246, 176, 20, 8, F.tra)
    + sh('M130 160 Q130 92 202 92 Q274 92 274 160 L268 176 H136Z', F.ros) + sh('M136 206 H268 L274 220 Q272 246 240 246 H164 Q132 246 130 220Z', F.ros) + fl('M140 172 H264 V212 H140Z', '#8c2f2a') + st('M136 172 V212 M268 172 V212', INK, 8)
    + [0, 1, 2, 3, 4].map((i) => sh(`M${137 + i * 26} 146 Q${150 + i * 26} 134 ${163 + i * 26} 146 V${i === 0 || i === 4 ? 172 : 180} Q${150 + i * 26} 188 ${137 + i * 26} ${i === 0 || i === 4 ? 172 : 180}Z`, VIT, 6) + sh(`M${137 + i * 26} 232 Q${150 + i * 26} 242 ${163 + i * 26} 232 V${i === 0 || i === 4 ? 210 : 204} Q${150 + i * 26} 196 ${137 + i * 26} ${i === 0 || i === 4 ? 210 : 204}Z`, VIT, 6)).join('')
    + vuxen(HYG, 78, .95, () => ({ kort: true, blick: 8, face: 'glad', v: null, h: null, pa: st('M134 124 L150 144 L166 124', INK, 6) + rr(160, 172, 24, 24, 5, VIT, 5) }))
    + ror('M118 176 L212 150', F.sjo, 9) + at(214, 149, 1, rr(-26, 6, 52, 15, 3, VIT, 6) + rr(-30, -8, 60, 15, 7, F.sjo, 7), -14) + A(HYG, 78, .95, 1, [122, 206], [136, 171], { kort: true }) + A(HYG, 78, .95, -1, [32, 186], [44, 216], { kort: true }),
  fotograf: (p) => golv + blek(rr(196, 60, 92, 200, 6, F.sjo) + barn(p, 240, .68, () => ({ hs: tofs(p) ? .8 : 1, face: 'skrattar', blick: -7, v: [[98, 200], [116, 226]], h: [[202, 200], [184, 226]] })))
    + vuxen(FOT, 80, .95, () => ({ face: 'ingen', v: null, h: null, framfor: at(150, 78, .84, st('M-46 4 Q-34 14 -22 4', INK, 6.5) + st('M-12 25 Q0 38 12 25', INK, 6.5)) }))
    + rr(110, 54, 26, 16, 5, F.gra, 6) + rr(88, 66, 66, 46, 10, F.natt) + rr(150, 72, 22, 34, 5, F.gra, 7) + rr(170, 65, 16, 48, 6, F.stal, 7) + st('M192 48 L202 34 M196 66 L212 58', INK, 6)
    + A(FOT, 80, .95, -1, [84, 206], [160, 118]) + A(FOT, 80, .95, 1, [156, 168], [128, 114]),
  specialpedagog: (p) => vuxen(SPE, 206, .98, (q) => ({ hals: q(212, 152), huvud: q(208, 92), hoft: q(212, 226), lut: -6, blick: -7, face: 'glad', vb: null, hb: null, v: null, h: null })) + barn(p, 76, .7, (q) => ({ hals: q(76, 180), hoft: q(76, 230), blick: 8, face: 'glad', vb: null, hb: null, v: null, h: null }))
    + ror('M46 246 V270 M254 246 V270', F.tra, 11) + sh('M50 202 H250 L288 244 Q290 258 276 258 H24 Q10 258 12 244Z', F.tra)
    + sh('M62 210 H110 L104 250 H44Z', VIT, 6) + sh('M196 210 H242 L260 250 H202Z', VIT, 6) + boll(80, 230) + sol(225, 230)
    + at(144, 172, 1, rr(-34, -40, 68, 84, 9, VIT) + apple(0, 4, 1)) + armen(SPE, 206, .98, [182, 168], [204, 206], [178, 196]) + armen(SPE, 206, .98, [242, 168], [278, 204], [256, 220]) + armen(p, 76, .7, [95, 191], [108, 214], [116, 192]) + armen(p, 76, .7, [57, 191], [32, 206], [44, 224]) + golv,
  stadare: () => golv + ror('M182 118 V244 M274 118 V244', F.gra, 7) + rr(188, 140, 80, 98, 8, F.natt) + st('M188 158 H268', INK, 6) + rr(172, 236, 114, 16, 6, F.stal) + ci(194, 264, 11, F.gra, 7) + ci(264, 264, 11, F.gra, 7) + spray(206, 94, F.rod) + rr(228, 80, 40, 44, 6, VIT, 7) + el(248, 80, 20, 8, VIT, 6) + rr(172, 122, 114, 16, 6, F.stal)
    + vuxen(STA, 72, .95, () => ({ blick: 7, face: 'glad', v: null, h: null, pa: sh('M126 124 L150 148 L174 124', VIT, 6) }))
    + ror('M138 66 L146 216', F.tra, 8) + sh('M128 212 L164 210 Q180 240 182 264 Q172 274 164 266 Q156 278 147 268 Q138 278 130 268 Q120 278 110 266 Q114 236 128 212Z', VIT, 7) + st('M138 226 Q132 242 131 256 M148 224 V256 M157 224 Q164 240 165 252', INK, 5)
    + A(STA, 72, .95, 1, [118, 178], [140, 110]) + A(STA, 72, .95, -1, [66, 200], [142, 156]),
  elektriker: () => passa(rr(172, 14, 116, 264, 8, F.gradde) + varning(230, 56, .9) + rr(196, 104, 70, 56, 8, INK) + st('M214 132 C206 176 172 160 166 196 M230 132 C226 184 190 176 178 200 M248 132 C250 196 214 196 190 206', INK, 15) + st('M214 132 C206 176 172 160 166 196', F.rod, 6) + st('M230 132 C226 184 190 176 178 200', F.sol, 6) + st('M248 132 C250 196 214 196 190 206', F.sjo, 6) + golv
    + vuxen(ELE, 86, .95, () => ({ blick: 8, face: 'glad', pa: hangsel(F.natt), v: null, h: null, framfor: pahuvud(keps(F.rav)) }))
    + ci(166, 218, 29, VIT) + ci(166, 218, 19, F.stal, 6) + ci(159, 218, 4.5, INK, 0) + ci(173, 218, 4.5, INK, 0) + ror('M160 134 H204', F.stal, 5) + rr(128, 122, 44, 22, 9, F.rod, 7) + A(ELE, 86, .95, 1, [136, 184], [144, 135]) + A(ELE, 86, .95, -1, [62, 210], [138, 222]), .975),
  malare: () => passa(rr(150, 14, 138, 264, 6, F.gradde) + fl('M154 18 H284 V168 q-13 14 -26 0 t-26 0 t-26 0 t-26 0 t-26 0Z', F.sjo) + rr(150, 14, 138, 264, 6, 'none') + golv
    + vuxen(MAL, 78, .95, () => ({ blick: 8, face: 'glad', pa: hangsel(VIT), v: null, h: null, framfor: pahuvud(keps(VIT)) }))
    + at(246, 276, 1, st('M-26 -46 Q0 -84 26 -46', INK, 7) + sh('M-30 -48 H30 L25 0 H-25Z', F.stal) + el(0, -48, 30, 9, F.sjo, 7) + fl('M-18 -44 V-28 q5 7 10 0 V-42 V-20 q5 7 10 0 V-42Z', F.sjo))
    + ror('M148 172 L190 122 V96 H216', F.gra, 5) + ror('M128 196 L152 168', F.rod, 13) + rr(176, 58, 86, 36, 14, F.sjo) + A(MAL, 78, .95, 1, [120, 204], [146, 176]) + A(MAL, 78, .95, -1, [34, 184], [48, 214]), .975),
  rormokare: () => passa(rr(276, 128, 14, 60, 4, F.gra, 7) + ror('M246 60 V40 Q246 22 228 22 Q210 22 210 38', F.stal, 9) + rr(252, 48, 30, 12, 5, F.rod, 6) + golv
    + ror('M212 116 V182 Q212 210 234 210 Q256 210 256 186 V176 Q256 158 272 158', VIT, 14) + sh('M150 62 H286 V84 Q286 118 254 118 H198 Q152 118 150 84Z', VIT) + rr(144, 58, 144, 16, 7, VIT) + rr(196, 118, 32, 13, 4, F.gra, 6) + rr(195, 152, 34, 20, 4, F.sol, 7)
    + K.droppe(232, 236, .7) + at(232, 276, 1, sh('M-30 -28 H30 L25 0 H-25Z', F.sjo) + el(0, -28, 30, 7, F.is, 6))
    + vuxen(ROR, 82, .95, (q) => ({ hals: q(78, 168), huvud: q(86, 116), lut: 4, hoft: q(70, 232), blick: 8, face: 'glad', v: null, h: null, vb: [q(60, 262), q(30, 266)], hb: [q(124, 226), q(126, 264)], tar: [-1, 1] }))
    + vrid(86, 188, 162, sh('M-7 34 V11 C-23 4 -26 -14 -17 -27 L-9 -24 V-8 H9 V-24 L17 -27 C26 -14 23 4 7 11 V34Z', F.stal, 6) + rr(-8, 28, 16, 44, 7, F.rod, 7)) + armen(ROR, 82, .95, [106, 180], [116, 206], [136, 168]) + armen(ROR, 82, .95, [50, 180], [38, 218], [66, 236]), .98, 2),
  mekaniker: () => passa(golv + rr(152, 186, 28, 26, 5, F.gra, 7) + at(-2, 107, .68, BIL) + vuxen(MEK, 240, .93, () => ({ blick: -7, face: 'glad', pa: hangsel(F.natt), v: null, h: null })) + A(MEK, 240, .93, 1, [282, 186], [266, 216]) + nyckel(164, 66, -10, 1.1) + A(MEK, 240, .93, -1, [190, 190], [174, 126]), .945),
  pilot: () => { const d = 'M18 170 Q18 142 60 140 H118 Q132 30 206 30 Q284 36 286 160 Q286 236 196 236 H96 Q24 236 18 170Z'; return sh('M52 154 L22 70 Q20 58 34 58 H60 Q70 58 76 68 L112 144Z', F.rod) + sh(d, VIT) + sh('M134 176 V126 Q142 48 206 48 Q268 54 270 146 V176Z', F.is, 7)
    + figur(PIL, { hals: [196, 174], huvud: [196, 124], hs: .82, hoft: [196, 200], vb: null, hb: null, v: null, h: null, blick: 6, face: 'glad', pa: sh('M184 164 L196 178 L208 164Z', F.natt, 5), framfor: at(196, 124, .69, skarmmossa(F.natt, st('M-26 -66 H26', F.sol, 9) + ci(0, -66, 11, F.sol, 5))) })
    + ratt(258, 164, -8) + K.arm(PIL, [216, 186], [232, 192], [247, 164]) + fl('M22 178 H282 Q278 232 196 232 H96 Q28 232 22 178Z', VIT) + st('M130 178 H276', INK, 8) + st(d) + ci(54, 178, 11, F.is, 6) + ci(92, 178, 11, F.is, 6) + sh('M112 202 H186 L146 270 Q142 278 132 278 H108 Q96 278 100 266Z', F.rod) + K.moln(236, 264, .6); },
  tagvard: () => passa(golv + `<g transform="translate(208 102) scale(-.7 .7)">${TAGET}</g>` + vuxen(TAG, 226, .95, () => ({ blick: -8, face: 'skrattar', v: null, h: null, pa: sh('M128 122 L150 144 L172 122', VIT, 6) + sh('M144 138 H156 L161 176 L150 188 L139 176Z', F.rod, 5) + st('M150 190 V218', INK, 6), framfor: pahuvud(skarmmossa(F.tall, st('M-40 -62 H40', F.sol, 9))) }))
    + at(124, 104, 1, sh('M-46 -28 H46 V-10 a10 10 0 0 0 0 20 V28 H-46 V10 a10 10 0 0 0 0 -20Z', VIT, 7) + st('M20 -20 V20', INK, 4) + st('M-26 -8 H6 M-26 8 H-6', F.rav, 7), -8) + A(TAG, 226, .95, -1, [176, 190], [154, 126]) + A(TAG, 226, .95, 1, [270, 190], [264, 218]), .95, 2, -8),
  tranare: (p) => passa(K.golv(278, 10, 290) + kon(174, 274, .9) + kon(262, 274, .9) + blek(barn(p, 220, .74, (q) => ({ hs: tofs(p) ? .82 : 1, face: 'skrattar', blick: 7, hals: q(224, 150), hoft: q(214, 190), v: [q(190, 166), q(180, 146)], h: [q(256, 172), q(270, 154)], vb: [q(196, 214), q(176, 206)], hb: [q(238, 206), q(248, 228)], tar: [1, 1] })))
    + vuxen(TRA, 84, .95, () => ({ blick: 6, face: 'blaser', v: null, h: null, pa: st('M150 122 V214', VIT, 7), framfor: pahuvud(keps(F.natt)) }))
    + sh('M92 108 H122 V120 Q124 136 110 136 Q98 136 98 122 H92Z', F.sol, 6) + ci(110, 122, 4, INK, 0) + st('M136 104 L148 98 M138 120 H152', INK, 6) + A(TRA, 84, .95, 1, [142, 180], [122, 138])
    + at(48, 214, 1, rr(-24, -28, 46, 58, 5, F.tra, 7) + rr(-16, -18, 30, 42, 2, VIT, 5) + rr(-10, -34, 18, 12, 4, F.gra, 5) + st('M-9 -6 H7 M-9 6 H7', INK, 5), -8) + A(TRA, 84, .95, -1, [34, 184], [64, 212]), .975),
  sophamtare: () => passa(golv + rr(16, 208, 172, 16, 6, F.gra) + sh('M130 144 q-12 8 -8 22 H156 q6 -14 -8 -22 q4 -6 6 -10 H126 q0 6 4 10Z', F.natt, 7) + sh('M70 214 V128 Q70 114 84 114 H106 L116 160 H190 V200 Q190 214 178 214Z', F.sol) + st('M90 136 V194', INK, 6) + sh('M64 214 H18 Q8 214 8 202 V170 L18 136 Q22 126 32 126 H64Z', F.sol) + sh('M29 140 H49 V166 H22Z', F.is, 7) + hjul(42, 246, 27) + hjul(140, 246, 27)
    + ror('M166 186 L180 126 L156 62', F.gra, 9) + ci(166, 186, 11, F.stal, 7) + vrid(-140, 126, 78, sh('M-32 -34 H32 L24 40 Q23 48 14 48 H-14 Q-23 48 -24 40Z', F.tall) + st('M-11 -14 L-8 28 M11 -14 L8 28', INK, 6) + rr(-39, -42, 78, 15, 6, F.tall))
    + vuxen(SOP, 246, .84, () => ({ blick: -8, face: 'glad', sko: INK, v: null, h: null, pa: vast(F.sol) })) + sh('M198 230 C182 246 180 274 194 276 H226 C238 272 232 246 212 230 L216 220 H194Z', F.natt, 7) + A(SOP, 246, .84, -1, [206, 194], [205, 222]) + A(SOP, 246, .84, 1, [284, 200], [276, 226]), .96, -2),
  simlarare: (p) => { const bar = { ...p, shirt: p.skin }; return rr(10, 12, 280, 272, 14, VIT) + st('M14 60 H286 M14 108 H286 M14 156 H286 M62 16 V200 M118 16 V200 M174 16 V200 M230 16 V200', F.is, 6) + rr(10, 12, 280, 272, 14, 'none')
    + vuxen(SIM, 222, .95, (q) => ({ hals: q(234, 152), huvud: q(230, 98), lut: -4, hoft: q(230, 230), blick: -8, face: 'skrattar', vb: null, hb: null, v: null, h: null })) + st('M217 146 L233 180 L250 146', INK, 5) + rr(222, 178, 22, 14, 6, F.sol, 5)
    + figur(bar, { hals: [74, 182], hoft: [62, 230], huvud: [tofs(p) ? 92 : 78, tofs(p) ? 138 : 134], hs: tofs(p) ? .76 : .82, face: 'skrattar', blick: 7, v: null, h: null, vb: null, hb: null }) + at(tofs(p) ? 92 : 78, tofs(p) ? 138 : 134, tofs(p) ? .76 : .82, sh('M-64 -8 C-68 -50 -34 -66 0 -66 C34 -66 68 -50 64 -8 Q0 -30 -64 -8Z', F.sjo))
    + vrid(-6, 166, 194, rr(-42, -20, 84, 40, 17, F.sol)) + A(SIM, 230, .95, -1, [206, 206], [202, 184], { kort: true }) + K.arm(bar, [74, 194], [108, 214], [142, 194]) + vrid(30, 90, 203.5, rr(-9, -19, 18, 38, 7, F.rav, 7)) + vatten(232, 284, 10, 290) + st('M50 264 q14 -12 28 0 t28 0 M176 264 q14 -12 28 0 t28 0', VIT, 7); },
  lastbilschauffor: () => rr(20, 200, 240, 24, 8, F.gra) + rr(12, 70, 104, 138, 14, F.gradde) + st('M34 102 H94 M34 176 H94', F.tall, 10) + sh('M118 222 V52 Q118 26 144 26 H214 Q236 26 242 46 L268 156 V222Z', F.tall) + sh('M134 160 V60 Q134 44 150 44 H206 Q222 44 226 58 L250 160Z', F.is, 7)
    + figur(LAS, { hals: [180, 164], huvud: [180, 114], hoft: [180, 192], hs: .74, vb: null, hb: null, v: null, h: null, blick: 7, face: 'glad', framfor: at(180, 114, .62, keps(F.rod)) }) + ratt(240, 150, -12) + K.arm(LAS, [202, 174], [212, 178], [230, 150])
    + sh('M118 164 H268 Q290 166 290 186 V210 Q290 226 276 226 H118Z', F.tall) + K.arm(LAS, [150, 164], [146, 174], [184, 172]) + st('M146 200 H166', INK, 7) + el(286, 198, 6, 11, F.sol, 6) + hjul(60, 232, 32) + hjul(232, 232, 34),
  veterinar: () => passa(golv + ror('M150 222 V270 M262 222 V270', F.gra, 9) + rr(122, 206, 166, 18, 7, F.stal) + `<g transform="translate(304 23) scale(-.7 .7)">${blek(DJUR.katt)}</g>` + rr(165, 176, 36, 22, 7, F.sjo, 7) + st('M176 179 L190 195 M190 179 L176 195', VIT, 5)
    + vuxen(VET, 66, .95, () => ({ blick: 8, face: 'glad', v: null, h: null, pa: st('M130 122 L150 148 L170 122', INK, 6) + rr(118, 190, 30, 26, 5, VIT, 5) + st('M133 195 V211 M125 203 H141', F.rod, 7) }))
    + ror('M48 138 C46 166 58 176 70 176 C94 176 86 150 84 138 M70 176 C90 206 120 190 152 150', F.rav, 5) + ci(168, 148, 13, F.stal, 7) + A(VET, 66, .95, 1, [120, 196], [150, 160]) + A(VET, 66, .95, -1, [26, 186], [36, 216]), .96, 2),
  barnskotare: (p) => { const L = { ...van(p) }, P = { ...L, pants: F.natt }; return passa(golv + rr(244, 236, 40, 40, 7, F.rod, 7)
    + vuxen(BSK, 134, .97, () => ({ face: 'skrattar', blick: 4, v: null, h: null })) + blek(barn(p, 46, .54, (q) => ({ hs: tofs(p) ? .8 : 1.05, face: 'glad', blick: 6, h: [q(70, 214), q(82, 198)] })))
    + blek(ror('M206 214 L228 226 L226 246', P.pants, 17) + at(225, 248, 1, sh('M-10 8 V-4 Q-10 -9 -3 -9 Q16 -9 18 8Z', F.rav, 6)) + sh('M196 170 Q220 156 240 176 Q250 204 236 222 Q212 232 190 220 Q184 192 196 170Z', L.shirt) + huvud(224, 140, L, 'glad', { s: .62, blick: -5 }) + K.arm({ ...L, vuxen: false }, [212, 180], [192, 190], [180, 172]))
    + A(BSK, 134, .97, 1, [170, 218], [218, 222]) + A(BSK, 134, .97, -1, [90, 184], [84, 202]), .96, 1); },
  stanga_dorr: (p) => rr(94, 14, 194, 252, 8, F.tra) + rr(112, 32, 158, 232, 2, F.is) + fl('M240 206 H266 V260 H240Z', F.blad) + st('M10 266 H290', INK, 8) + sh('M112 34 L257 27 V273 L112 264Z', F.rav) + sh('M136 58 L228 54 V128 L136 128Z', F.is, 7) + st('M182 57 V127', INK, 6) + ror('M240 164 H218', F.sol, 7) + st('M222 196 Q238 220 222 246 M200 204 Q213 222 200 240', INK, 6)
    + figur(p, { hals: [112, 184], hoft: [70, 224], huvud: [tofs(p) ? 106 : 112, 122], hs: tofs(p) ? .78 : .86, lut: 10, blick: 9, face: 'glad', v: null, h: null, vb: [[58, 246], [28, 266]], hb: [[108, 240], [92, 272]], tar: [1, 1] }) + K.arm(p, [100, 200], [140, 226], [186, 204]) + K.arm(p, [124, 192], [166, 190], [218, 166]),
};
