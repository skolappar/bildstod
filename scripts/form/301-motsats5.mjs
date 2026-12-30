// Two words together, part five: the thing and how it is (relatives: 40-motsats, 243-tvaord1, 244-tvaord2, 260-tvaord3, 281-tvaord4).
// Size, length and height: the same thing twice, the other one washed out. The same two drawings serve both words of a pair.
import * as K from './kit.mjs';
import { blek, tofs, inte } from './delar.mjs';
import { stor } from './120-lugn2.mjs';
import { arma } from './221-steg3.mjs';
import { slang, hel, ogon, kind, glad } from './54-djur3.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as DJUR5 } from './252-djurgor5.mjs';
import { B as HEM } from './38-hemma3.mjs';
import { B as SAK } from './8-saker.mjs';
import { B as ORD } from './243-tvaord1.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, fart } = K, VIT = '#fff', MUN = '#8c2f2a', golv = K.golv(284, 8, 292);

// ---- helpers
const tunn = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * s ** -.6).toFixed(2)}"`), r);   // small, with a somewhat thinner line
const pa = (i, x, y, s, bas = 284, ax = 150) => (s < .6 ? tunn : stor)(x, y, s, at(-ax, -bas, 1, i));                                                  // a whole picture standing with its foot at x, y
const gnista = (x, y, s) => at(x, y, 1, sh(`M0 ${-22 * s} Q${4 * s} ${-4 * s} ${22 * s} 0 Q${4 * s} ${4 * s} 0 ${22 * s} Q${-4 * s} ${4 * s} ${-22 * s} 0 Q${-4 * s} ${-4 * s} 0 ${-22 * s}Z`, F.sol, 6));
const anga = (x, y, c = INK, w = 7) => st(`M${x} ${y} q-13 -11 0 -22 q13 -11 0 -22`, c, w);
const tjock = (i, k = 1.6) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`);                                    // a drawing about to be made small
const hjul = (x, y, r) => ci(x, y, r, F.rod) + ci(x, y, r * .42, F.gradde, 6);
const prick = (l, c) => l.map(([x, y, r]) => ci(x, y, r, c, 0)).join('');

// ---- the pairs
const hunden = DJUR.hund.replace(K.fart('M12 86 Q6 100 8 114'), ''), hund = (x, y, s) => pa(hunden, x, y, s, 272);
const nalle = (x, y, s) => pa(HEM.gosedjur, x, y, s, 284);
const trad = (x, y, s) => pa(DJUR.trad, x, y, s, 284);
const penna = (x, topp, c, b = 28) => sh(`M${x} ${topp} L${x + b} ${topp + 62} H${x - b}Z`, F.ljus) + sh(`M${x} ${topp} L${x + 11} ${topp + 24} Q${x} ${topp + 31} ${x - 11} ${topp + 24}Z`, c, 6) + sh(`M${x - b} ${topp + 62} H${x + b} V270 Q${x + b} 282 ${x + b - 12} 282 H${x - b + 12} Q${x - b} 282 ${x - b} 270Z`, c) + st(`M${x - 9} ${topp + 66} V278 M${x + 9} ${topp + 66} V278`, INK, 5); // 243-tvaord1

// the snake of 243-tvaord1: a tube through [x, y, radius], yellow bands across
const band = (P, slut = 4) => { const q = []; for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < 8; k++) { const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]], t = k / 8; q.push([0, 1, 2].map((m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3))); }
  return q.slice(0, -slut).map((c, i) => { if (i % 4) return ''; const e = q[i + 1], f = q[i + 2], n = (u, v, w) => { const L = Math.hypot(v[0] - u[0], v[1] - u[1]), x = -(v[1] - u[1]) / L * w[2], y = (v[0] - u[0]) / L * w[2]; return [[w[0] + x, w[1] + y], [w[0] - x, w[1] - y]]; }, A = n(c, e, c), M = n(c, f, e), Z = n(e, f, f); return fl([A[0], M[0], Z[0], Z[1], M[1], A[1]].map((v) => v.map((z) => z.toFixed(1))).map((v, j) => (j ? 'L' : 'M') + v.join(' ')).join(' ') + 'Z', F.sol); }).join(''); };
const ormen = (P, x, y, s = .8) => hel(F.blad, slang(P)) + band(P) + stor(x, y, s, sh('M0 -47 C38 -47 60 -25 58 3 C56 31 32 47 0 47 C-32 47 -56 31 -58 3 C-60 -25 -38 -47 0 -47Z', F.blad) + ogon(0, -3, 28) + kind(0, 20, 38) + glad(0, 19, 18) + st('M0 30 V49 M0 49 L-9 60 M0 49 L9 60', INK, 13) + st('M0 30 V49 M0 49 L-9 60 M0 49 L9 60', F.rod, 6));

// the same chair on longer or shorter legs, its feet at y 280
const stolen = (x, l) => { const y = 280 - l; return ror(`M${x - 30} ${y} V${278 - l * .1} M${x + 30} ${y} V${278 - l * .1}`, F.tra, 9) + ror(`M${x - 40} ${y - 94} V${y - 10} M${x + 40} ${y - 94} V${y - 10}`, F.tra, 11) + rr(x - 46, y - 88, 92, 24, 10, F.tra) + rr(x - 46, y - 52, 92, 22, 10, F.tra)
  + (l > 90 ? ror(`M${x - 46} ${y + l * .55} H${x + 46}`, F.tra, 8) : '') + ror(`M${x - 48} ${y + 8} V276 M${x + 48} ${y + 8} V276`, F.tra, 12) + sh(`M${x - 42} ${y - 22} H${x + 42} L${x + 56} ${y + 6} H${x - 56}Z`, F.ljus) + rr(x - 60, y, 120, 20, 9, F.tra); };

// a bag wide open at the top, its foot at x, y: crammed or empty
const vaskan = (x, y, s, full) => (s < .6 ? tunn : stor)(x, y, s, st('M-62 -170 C-62 -256 62 -256 62 -170', INK, 25) + st('M-62 -170 C-62 -256 62 -256 62 -170', F.brun, 11)
  + (full ? at(-84, -174, 1, rr(-24, -58, 48, 92, 6, F.sjo) + st('M-10 -58 V30', INK, 5), -20) + ci(84, -178, 38, F.rod) + st('M54 -192 Q84 -168 114 -192', VIT, 7) + at(4, -206, 1, sh('M-22 -44 Q0 -28 22 -44 L62 -26 L48 6 L34 -2 V80 H-34 V-2 L-48 6 L-62 -26Z', F.sol)) + sh('M-104 -146 Q-96 -182 -62 -168 Q-40 -190 -12 -164 Q18 -184 44 -160 Q78 -178 104 -146Z', F.blad)
    : el(0, -146, 112, 46, F.rav) + el(0, -144, 96, 34, F.bark, 6) + el(0, -132, 72, 20, F.brun, 5))
  + sh(full ? 'M-112 -146 Q0 -108 112 -146 C140 -90 142 -40 126 -12 Q118 2 100 2 H-100 Q-118 2 -126 -12 C-142 -40 -140 -90 -112 -146Z' : 'M-112 -146 C-96 -86 96 -86 112 -146 L122 -16 Q122 0 106 0 H-106 Q-122 0 -122 -16Z', F.rav)
  + ((d) => st(d, INK, 25) + st(d, F.brun, 11))(full ? 'M-66 -122 V-104 C-66 -34 66 -34 66 -104 V-122' : 'M-64 -98 V-84 C-64 -22 64 -22 64 -84 V-98') + (full ? '' : st('M-92 -90 Q-84 -60 -96 -34 M92 -90 Q84 -60 96 -34', INK, 5)));

// the large face with a mouth, everything but the mouth pale
const ansikte = (p, mun) => { const sjal = p.har === 'sjal', s = tofs(p) ? 1.33 : sjal ? 1.56 : 1.72, y = sjal ? 140 : 166;   // eyes and glasses sit a little higher, to leave the mouth room
  return blek(K.huvud(150, y, { ...p, glasogon: false }, 'ingen', { s }) + at(150, y, s, [-25, 25].map((x) => el(x, -10, 9, 11, INK, 0) + ci(x - 3, -14, 3.4, VIT, 0)).join('') + (p.glasogon ? ci(-25, -10, 19, 'none', 5) + ci(25, -10, 19, 'none', 5) + st('M-6 -12 Q0 -17 6 -12', INK, 5) : ''))) + at(150, y - 3, s, mun); };

const randig = (() => { const d = 'M88 38 H188 V160 Q190 182 226 194 Q276 214 262 256 Q250 288 200 276 Q88 250 88 170Z'; return `<clipPath id="tq-s"><path d="${d}"/></clipPath><g clip-path="url(#tq-s)">` + fl('M0 0 H300 V300 H0Z', VIT) + st('M60 88 H220 M60 136 H220 M60 188 Q150 176 214 158 M92 236 Q150 210 196 176', F.rod, 23) + st('M128 276 Q176 232 210 184', F.rod, 23) + fl('M236 180 Q216 230 216 290 H290 V180Z', F.sol) + st('M232 194 Q214 230 214 284', INK, 7) + '</g>' + st(d) + rr(80, 16, 116, 46, 12, F.sol) + st('M108 28 V50 M138 28 V50 M168 28 V50', INK, 6); })();   // the sock of 260-tvaord3

const kaninen = (() => { const i = DJUR5.kaninen_hoppar; return i.slice(i.indexOf('<g transform="translate(2 6)'), -4); })();                     // the leaping rabbit without its grass
const TALLRIK = K.tallrikupp(0, 0, 100) + Array.from({ length: 12 }, (_, i) => { const v = i * Math.PI / 6; return ci((84 * Math.cos(v)).toFixed(1), (84 * Math.sin(v)).toFixed(1), 5.5, F.sjo, 0); }).join('') + st('M-48 -14 Q-40 -40 -16 -48', VIT, 10);
const maten = sh('M-60 10 C-72 -30 -30 -56 -10 -34 C12 -60 40 -40 34 -20 C70 -16 66 30 40 34 C30 60 -10 58 -18 40 C-46 48 -66 34 -60 10Z', F.sol) + ci(-24, -8, 20, F.bark) + ci(18, -18, 20, F.bark) + ci(6, 20, 20, F.bark) + ci(44, 10, 9, F.blad, 6) + ci(-40, 24, 9, F.blad, 6) + ci(-8, -44, 9, F.blad, 6);
// a cup seen a little from above, so that one looks down into it; its middle at 0,0
const koppen = (full) => el(0, 108, 118, 26, F.sol) + st('M88 -20 C152 -34 148 62 62 56', INK, 26) + st('M88 -20 C152 -34 148 62 62 56', F.sol, 10) + sh('M-96 -46 C-94 30 -66 82 -34 104 H34 C66 82 94 30 96 -46Z', F.sol) + prick([[-62, 26, 8], [-22, 46, 8], [22, 46, 8], [62, 26, 8], [-32, 80, 8], [32, 80, 8]], VIT) + el(0, -46, 96, 44, VIT)
  + (full ? el(0, -40, 80, 31, F.brun, 6) + anga(-30, -92) + anga(28, -92) : st('M-76 -52 Q-66 -22 -50 -16 M76 -52 Q66 -22 50 -16', F.stal, 6) + el(0, -26, 46, 15, VIT, 0) + el(0, -26, 46, 15, 'none', 6).replace(INK, F.gra));
// the chest of 243-tvaord1 with its top drawer shut: only the drawer differs
const byran = rr(40, 262, 28, 24, 5, F.tra) + rr(232, 262, 28, 24, 5, F.tra) + rr(28, 34, 244, 236, 8, F.tra) + rr(16, 18, 268, 26, 10, F.tra) + rr(42, 60, 216, 106, 8, F.ljus) + ci(92, 113, 13, F.sol) + ci(208, 113, 13, F.sol) + rr(46, 184, 208, 32, 5, F.ljus) + rr(46, 226, 208, 32, 5, F.ljus) + ci(150, 200, 8, F.sol, 6) + ci(150, 242, 8, F.sol, 6);

export const B = {
  stor_hund: golv + hund(118, 280, .84) + blek(hund(262, 280, .22)),
  liten_hund: golv + blek(hund(106, 280, .74)) + hund(242, 281, .36),
  stor_nalle: golv + nalle(114, 284, .96) + blek(nalle(260, 282, .25)),
  liten_nalle: golv + blek(nalle(102, 284, .82)) + nalle(238, 283, .42),
  stort_trad: golv + trad(120, 284, .98) + blek(trad(264, 283, .24)),
  litet_trad: golv + blek(trad(108, 284, .88)) + trad(248, 283, .36),
  // the head is the same, only the body is a stump
  kort_orm: at(3, 0, .98, blek(ormen([[10, 128, 3], [30, 122, 7], [52, 92, 11], [80, 70, 13], [108, 92, 14], [132, 120, 14], [160, 104, 14], [186, 74, 14], [216, 66, 14], [240, 64, 14]], 246, 56)) + ormen([[86, 270, 4], [104, 266, 10], [130, 252, 15], [160, 240, 18], [178, 222, 18], [182, 204, 18]], 184, 200, 1)),
  lang_penna: penna(98, 10, F.rod) + blek(penna(214, 196, F.rod)),
  // bent knees, leaning back, both hands on the handle: the bag hardly leaves the floor
  tung_vaska: (p) => { const T = tofs(p), c = inte(p, F.rod, F.sjo), H = [150, 80], hs = T ? .84 : .95; return golv + at(9, 17, .94, K.figur({ ...p, rullstol: false }, { hals: [150, 142], hoft: [150, 196], huvud: H, hs, vb: [[86, 214], [58, 268]], hb: [[214, 214], [242, 268]], face: 'ingen', v: null, h: null, framfor: at(H[0], H[1], hs, st('M-42 -8 L-17 5 L-40 15 M42 -8 L17 5 L40 15', INK, 6.5) + st('M-44 -22 L-16 -13 M44 -22 L16 -13', INK, 6) + sh('M-20 38 Q-18 24 0 24 Q18 24 20 38 Q18 44 0 43 Q-18 44 -20 38Z', VIT, 5.5) + st('M-17 34 H17 M-7 26 V42 M7 26 V42', INK, 3)) })
    + st('M112 222 Q112 200 128 200 H172 Q188 200 188 222', INK, 22) + st('M112 222 Q112 200 128 200 H172 Q188 200 188 222', F.sol, 9) + sh('M92 214 H208 Q224 214 226 234 Q232 276 208 276 Q150 284 92 276 Q68 276 74 234 Q76 214 92 214Z', c) + st('M112 218 V274 M188 218 V274', INK, 20) + st('M112 218 V274 M188 218 V274', F.sol, 8)
    + K.arm(p, [123, 156], [114, 178], [132, 200]) + K.arm(p, [177, 156], [186, 178], [168, 200]) + K.droppe(48, 60, 1) + K.droppe(252, 60, 1) + K.droppe(34, 104, .8) + K.droppe(266, 104, .8)); },
  // the plate glows, the bottom is red, the hand flies back
  het_kastrull: (p) => rr(8, 250, 230, 38, 10, F.stal) + ci(40, 270, 7, F.natt, 4) + ci(206, 270, 8, F.rod, 5) + rr(44, 234, 150, 18, 8, F.orange) + ror('M196 142 H282', F.brun, 19) + rr(186, 126, 22, 32, 6, F.stal, 7) + sh('M30 116 H196 V214 Q196 236 172 236 H54 Q30 236 30 214Z', F.stal) + fl('M34 176 Q113 196 192 176 V214 Q192 232 172 232 H54 Q34 232 34 214Z', F.ros) + fl('M34 194 Q113 214 192 194 V214 Q192 232 172 232 H54 Q34 232 34 214Z', F.rod) + st('M18 196 H6 M16 220 L4 226 M210 196 H222 M212 220 L224 226', F.rod, 7) + st('M30 116 V214 Q30 236 54 236 H172 Q196 236 196 214 V116')
    + el(113, 116, 84, 22, F.stal) + el(113, 118, 66, 13, F.sjo, 6) + [70, 114, 158].map((x) => anga(x, 88, F.rod, 9)).join('') + arma(p, 'M320 -6 L282 28') + at(262, 48, .62, K.oppenhand(p, 1, false).replaceAll('stroke-width="33"', 'stroke-width="36"'), -140) + fart('M196 92 L212 104 M184 66 L200 74'),
  snabb_kanin: K.golv(276, 8, 292) + at(18, 20, .96, kaninen) + st('M10 96 H62 M6 128 H48 M10 60 H92', INK, 8) + sh('M16 268 C6 254 20 244 30 250 C36 236 56 240 56 252 C70 250 74 266 64 270 H22Z', F.stal, 6),
  langsam_snigel: golv + blek(at(158, 2, .46, tjock(kaninen)) + st('M100 34 H146 M88 60 H140 M102 86 H148', INK, 7)) + at(-4, 78, .76, DJUR.snigel),
  hog_stol: K.golv(286, 8, 292) + stolen(92, 168) + blek(stolen(226, 40)),
  lag_stol: K.golv(286, 8, 292) + blek(stolen(74, 168)) + stolen(210, 40),
  full_vaska: vaskan(118, 284, .8, true) + blek(vaskan(262, 284, .25, false)),
  tom_vaska: vaskan(112, 284, .82, false) + blek(vaskan(252, 284, .28, true)),
  oppen_mun: (p) => ansikte(p, sh('M-33 14 Q0 2 33 14 C36 36 22 54 0 54 C-22 54 -36 36 -33 14Z', F.rod, 5) + sh('M-25 18 Q0 9 25 18 C26 34 16 46 0 46 C-16 46 -26 34 -25 18Z', MUN, 4) + fl('M-22 18.5 Q0 11 22 18.5 L20 25 Q0 21 -20 25Z', VIT) + fl('M-15 38 Q0 28 15 38 Q8 44 0 44 Q-8 44 -15 38Z', F.ros)),
  stangd_mun: (p) => ansikte(p, sh('M-36 30 Q-16 14 -6 19 Q0 23 6 19 Q16 14 36 30 Q18 45 0 45 Q-18 45 -36 30Z', F.rod, 5) + st('M-33 30 Q-14 28 0 31 Q14 28 33 30', INK, 4.500)),
  // a wind-up car: broken in two, a wheel off, a spring out
  trasig_leksak: golv + ror('M36 176 H18', F.gra, 5) + el(17, 160, 10, 14, F.gra, 6) + el(17, 192, 10, 14, F.gra, 6) + at(14, 36, .92, sh('M16 190 Q16 160 50 158 L76 156 Q88 108 114 108 H140 L130 134 L150 148 L132 168 L152 186 L138 222 H28 Q16 222 16 210Z', F.sol) + sh('M100 154 Q106 128 118 128 H132 L126 136 L142 148 L138 154Z', F.is, 7) + hjul(74, 226, 42))
    + ((d) => st(d, INK, 13) + st(d, F.stal, 5))('M134 212 q8 -26 16 0 t16 0 t14 -2') + at(196, 216, .92, sh('M-46 -60 H-14 Q6 -60 16 -12 H48 Q74 -8 74 22 V40 Q74 52 62 52 H36 A32 32 0 0 0 -28 52 H-50 L-38 16 L-58 -2 L-40 -22 L-60 -38Z', F.sol) + sh('M-42 -12 V-34 L-40 -42 H-20 Q-10 -38 -6 -12Z', F.is, 7) + ci(56, 14, 9, VIT, 6), 14)
    + at(256, 128, 1, hjul(0, 0, 36)) + fart('M218 92 Q226 82 240 78 M208 122 L206 132'),
  blot_strumpa: st('M8 30 Q150 50 292 30', INK, 7) + el(150, 272, 122, 18, F.sjo) + st('M70 272 H112 M176 280 H222', VIT, 6) + stor(158, 130, .8, at(-150, -150, 1, randig)) + rr(118, 24, 14, 38, 5, F.ljus, 6) + rr(166, 24, 14, 38, 5, F.ljus, 6) + [[136, 98, 1], [160, 136, 1.1], [184, 182, 1], [214, 190, 1], [92, 120, 1], [84, 176, 1.2], [116, 220, 1.2], [148, 236, 1.3], [186, 246, 1.300], [222, 236, 1.2], [262, 190, 1.1], [94, 236, 1]].map(([x, y, q], i) => K.droppe(x, y, q, i < 4 ? F.is : F.sjo)).join(''),
  tom_tallrik: blek(stor(212, 86, .8, K.tallrikupp(0, 0, 98) + [[-30, -30], [6, -42], [-44, 4]].map(([x, y]) => ci(x, y, 23, F.bark)).join('') + el(34, -10, 32, 24, F.sol, 8, 30) + el(-6, 6, 32, 24, F.sol, 8, -10) + el(26, 34, 32, 24, F.sol, 8, 10) + [[-36, 38], [-18, 48], [-52, 32], [-30, 54], [-8, 40]].map(([x, y]) => ci(x, y, 9, F.blad, 6)).join(''))) + stor(90, 212, .8, TALLRIK),
  // rust, a flat tyre, spokes gone, a torn saddle and a spider's web
  gammal_cykel: golv + ci(74, 226, 52, 'none', 13) + sh('M192 260 A50 50 0 1 1 260 260 Q276 264 274 277 H178 Q176 264 192 260Z', 'none', 13) + st('M74 182 V226 L40 250 M74 226 L118 226 M226 226 L196 196 M226 226 L262 250 M226 184 V226', F.gra, 5)
    + ror('M74 226 H142 L118 126 M74 226 L124 150 H202 L142 226 M194 96 L228 226', F.bark, 11) + ror('M194 96 H228 Q250 100 240 122', F.gra, 8) + sh('M78 128 Q74 104 96 106 L146 94 Q160 94 152 108 Q138 122 114 130Z', F.tra, 7) + sh('M100 112 L122 104 L118 122Z', F.gradde, 5) + st('M96 130 q-4 12 4 16 M108 130 q6 8 2 14', INK, 5)
    + st('M132 158 L194 158 M132 158 L150 214 M132 158 L172 188 M150 158 Q150 170 137 174 M170 158 Q168 184 143 194', F.gra, 4) + prick([[90, 200, 7], [128, 180, 5], [178, 176, 6], [206, 146, 6], [214, 180, 5], [104, 226, 5], [196, 112, 5], [152, 152, 5]], F.rav) + ci(142, 226, 16, F.gra, 7) + ci(142, 226, 5, INK, 0) + ror('M142 226 L160 254 H176', F.gra, 5)
    + blek(tunn(66, 52, .3, at(-150, -170, 1, SAK.cykel))) + blek(gnista(26, 22, .7)) + blek(gnista(118, 30, .8)),
  tom_kopp: blek(tunn(236, 70, .38, koppen(true))) + stor(124, 172, .86, koppen(false)),
  // one single drawer, twice: pulled out and pale above, shut and in colour below
  // one single drawer, twice: pulled out with the clothes seen, pale, above; shut and in colour below
  stangd_lada: blek(rr(34, 10, 232, 122, 8, F.tra) + rr(52, 28, 196, 62, 5, INK, 0) + sh('M54 30 H246 L272 74 H28Z', F.brun) + sh('M52 76 V56 Q54 40 76 42 Q92 34 104 46 Q116 54 114 76Z', F.rod, 6) + sh('M118 76 V44 H176 V76Z', VIT, 6) + st('M120 56 H174', F.sjo, 6) + sh('M182 76 V54 Q190 38 208 42 Q240 38 246 60 V76Z', F.sol, 6) + rr(14, 70, 272, 56, 10, F.ljus) + ci(150, 98, 12, F.sol)) + rr(14, 148, 272, 140, 10, F.tra) + rr(38, 172, 224, 92, 8, F.ljus) + ci(150, 218, 17, F.sol),
  trasig_byxa: sh('M74 34 H226 L282 252 L262 246 L252 264 L236 250 L222 266 L208 252 L196 262 L184 250 L172 200 L186 190 L164 174 L150 116 L134 268 Q132 284 118 284 H34 Q18 284 20 266Z', F.sjo) + rr(66, 14, 168, 34, 10, F.sjo) + st('M150 50 V92 M100 50 Q98 82 62 90 M200 50 Q202 82 238 90', INK, 6) + ci(150, 31, 7, F.sol, 5)
    + sh('M46 176 L62 164 L72 172 L88 158 L100 170 L116 168 L108 186 L118 200 L100 204 L92 216 L76 206 L58 212 L60 196Z', VIT, 7) + st('M70 174 V204 M84 166 V208 M98 172 V200', F.sjo, 4) + sh('M222 120 L236 134 L230 150 L244 164 L236 180 L222 168 L216 152 L224 140Z', VIT, 7)
    + st('M190 252 V278 M212 254 V284 M240 254 V282 M258 250 L262 272 M50 262 H110', F.sjo, 5) + st('M176 188 L196 206', INK, 6),
};
