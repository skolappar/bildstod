// Music, a fifth time. An instrument is large and alone, with the strings, keys and bars it has. High and low, fast and slow: both are there, the other one pale.
import * as K from './kit.mjs';
const { figur, huvud, arm, F, INK, BARN, VUXEN, ci, el, st, sh, fl, rr, ror, at, spegla, fart, golv } = K;
import { van, tofs, not, barn, armen, vrid, blek, kinder, blund } from './delar.mjs';
import { stor, poly } from './81-sport2.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as DJUR2 } from './30-djur2.mjs';
import { B as ROR } from './3-rorelse.mjs';
import { B as MUS } from './83-musik2.mjs';
const VIT = '#fff', rad = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

// ---- hands (17-hander) and people
const grepp = (p, x, y, r = 0, s = 1.12) => at(x, y, s, sh('M12 -25 H-12 Q-31 -25 -29 -12 Q-37 -6 -31 2 Q-37 9 -30 15 Q-31 27 -14 27 H12 Q30 26 30 0 Q30 -25 12 -25Z', p.skin, 7) + st('M-27 -11 H-6 M-29 2 H-8 M-28 14 H-8', INK, 5), r); // a fist round a handle
const arma = (p, d, w = 38) => ror(d, p.shirt, w);
const led = (p, cx, s, d, ...pt) => armen(p, cx, s, [cx + d * 27 * s, 272 - 90 * s], ...pt);
const strangar = (xs, y1, y2, c = F.gradde, w = 2.6) => st(xs.map((x) => `M${x} ${y1} V${y2}`).join(' '), c, w);
const MAMMA = VUXEN.mamma, SPELMAN = { ...VUXEN.pappa, skin: '#f4c9a0', hair: '#7a4a2a', har: 'lugg', skagg: false };
const BEBIS = { ...BARN.alva, har: 'inget', shirt: F.sol };
const fiolen = st('M-10 -84 H10 M-10 -72 H10', INK, 8) + ci(0, -96, 8, F.brun, 7) + rr(-7, -92, 14, 62, 4, F.brun, 7) + sh('M0 -34 C-26 -36 -34 -20 -29 -4 C-26 6 -17 8 -18 18 C-18 27 -31 28 -35 42 C-40 66 -20 76 0 76 C20 76 40 66 35 42 C31 28 18 27 18 18 C17 8 26 6 29 -4 C34 -20 26 -36 0 -34Z', F.bark)
  + rr(-6, -40, 12, 48, 3, INK, 0) + st('M-9 34 H9', F.gradde, 6) + sh('M-6 46 H6 L4 68 H-4Z', INK, 3) + st('M-3 -80 V48 M3 -80 V48', F.gradde, 2); // 36-fritid
// a grown-up with a violin; the feet at x, y
const spelman = (q, x, y, s, o = {}) => at(x - 150 * s, y - 272 * s, s, figur(q, { huvud: [142, 80], lut: 6, blick: 5, v: null, h: null, ...o }) + at(222, 136, 1.05, fiolen, 74) + arm(q, [180, 146], [208, 190], [276, 128]) + st('M186 214 L254 62', INK, 15) + st('M186 214 L254 62', F.ljus, 5) + arm(q, [120, 146], [100, 206], [184, 212]));

// ---- notes, drums, fast and slow
const tva = (x, y, c, s = 1) => not(x, y, s, c);
const fyra = (x, y, c, k = 17) => st(rad(4, (i) => `M${x + 7 + i * k} ${y} V${y - 42} `) + `M${x + 7} ${y - 42} H${x + 7 + 3 * k} M${x + 7} ${y - 31} H${x + 7 + 3 * k}`, INK, 6) + rad(4, (i) => el(x + i * k, y + 2, 9, 7, c, 5, -18));
const lang = (x, y, c) => st(`M${x + 14} ${y} V${y - 54}`, INK, 8) + el(x, y + 2, 17, 12, c, 7, -18);
const trumman = (x, y) => at(x, y, 1, sh('M-56 0 V62 Q-56 84 0 84 Q56 84 56 62 V0Z', F.rod) + st('M-52 12 L-28 72 L0 18 L28 72 L52 12', F.sol, 6) + el(0, 0, 56, 18, F.gradde));
const pinne = (x1, y1, x2, y2) => ror(`M${x1} ${y1} L${x2} ${y2}`, F.ljus, 6) + ci(x2, y2, 8, F.ljus, 6);
const bagar = (x, y, l, w, c) => st(l.map((r) => `M${x - r * .8} ${y - r * .6} Q${x} ${y - r * 1.5} ${x + r * .8} ${y - r * .6}`).join(' '), c, w);
const hogt = (p, x) => bagar(x, 190, [54, 84], 14, F.rod) + tva(x - 58, 66, F.rod, 1.15) + trumman(x, 204) + poly(Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 18 : 40, v = i * Math.PI / 8; return [+(x - 14 + Math.cos(v) * r).toFixed(1), +(198 + Math.sin(v) * r * .7).toFixed(1)]; }), F.sol, 6) + arma(p, `M${x + 78} -14 L${x + 56} 66`, 24) + pinne(x + 46, 92, x - 12, 192) + grepp(p, x + 46, 88, 100, .78);
const svagt = (p, x, d = 1) => bagar(x - 26 * d, 190, [22], 6, F.sjo) + tva(x - 26 * d - 12, 134, F.sjo, .5) + trumman(x, 204) + arma(p, `M${x + 96 * d} 96 L${x + 54 * d} 148`, 24) + pinne(x + 48 * d, 170, x - 16 * d, 198) + (d > 0 ? grepp(p, x + 44, 166, 70, .78) : spegla(grepp(p, x + 44, 166, 70, .78), x)); // the arm comes in from the side d
// steps of sound: the bird sings at the top, the bear hums at the bottom
const pippi = at(0, 0, 1, sh('M-30 14 L-62 24 L-54 34 L-26 26Z', F.natt, 6) + sh('M-36 14 C-34 -8 -16 -16 -2 -22 C0 -50 44 -52 46 -20 C48 12 28 34 -2 36 C-22 36 -36 30 -36 14Z', F.sjo, 7) + fl('M6 32 C24 30 38 12 41 -4 Q22 -6 10 10 Q2 22 6 32Z', F.gradde) + sh('M44 -30 L66 -44 L52 -24 L68 -14 L45 -12Z', F.sol, 5) + el(27, -26, 5.5, 7, INK, 0) + ci(25, -29, 2.2, VIT, 0) + sh('M-24 6 C-12 -8 12 0 10 14 C2 26 -16 26 -24 6Z', F.natt, 6) + st('M-6 38 V48 M10 36 V48', INK, 5));
const trappa = (hel) => [F.natt, F.sjo, F.blad, F.sol, F.rod].map((c, i) => { const x = 108 + i * 34, r = rr(x, 250 - i * 38, 34, 36 + i * 38, 5, c, 7); return hel(i) ? r : blek(r); }).join('');
const bjornen = stor(-8, 142, .5, DJUR.bjorn) + el(88, 223, 9, 9, '#8c2f2a', 5);
const hare = (y) => fart(`M150 ${y + 48} H172 M140 ${y + 72} H164`) + stor(166, y, .44, DJUR2.hare), snigel = (y) => stor(172, y, .4, DJUR.snigel);
const noter5 = (x1, x2, y) => st(rad(5, (i) => `M${x1} ${y + i * 14} H${x2} `), F.gra, 3.5);
const kvick = (y) => noter5(10, 154, y + 30) + fyra(20, y + 98, F.rod) + fyra(94, y + 80, F.orange) + hare(y + 6), trog = (y) => noter5(10, 154, y + 30) + lang(36, y + 88, F.sjo) + lang(120, y + 74, F.sjo) + snigel(y + 8);

// ---- the electric bass, also pale beside the amplifier
const basen = sh('M-22 -8 C-26 -52 -58 -58 -62 -28 C-66 2 -46 20 -52 44 C-62 66 -74 80 -68 106 C-60 140 -26 144 4 140 C44 140 72 128 68 96 C66 74 48 64 50 46 C54 28 60 14 50 0 C40 -10 26 0 22 12Z', F.sjo) + sh('M18 26 Q38 30 36 50 Q36 70 50 88 Q56 110 34 114 L18 96Z', VIT, 6) + rr(-15, -196, 30, 222, 4, F.ljus) + st(rad(8, (i) => `M-11 ${-176 + i * 25} H11 `), INK, 4)
  + sh('M-15 -190 L-24 -232 Q-24 -250 -4 -250 H8 Q22 -250 20 -232 L15 -190Z', F.ljus) + [-238, -225, -212, -199].map((y) => st(`M-18 ${y} H-34`, INK, 6) + el(-40, y, 9, 6, F.stal, 5)).join('') + rr(-21, 42, 42, 16, 5, INK, 0) + rr(-21, 70, 42, 16, 5, INK, 0) + rr(-24, 104, 48, 18, 5, F.stal, 6) + strangar([-9, -3, 3, 9], -234, 112, VIT, 3) + ci(46, 92, 6, F.sol, 5);

const bilder = {
  // wooden bars in a row, a metal tube under each, long to short
  marimba: ror('M22 116 V280 M278 116 V280', F.natt, 11) + ror('M22 262 H278', F.natt, 8) + rad(9, (i) => rr(37 + i * 26, 130, 18, 126 - i * 11, 8, F.stal, 6)) + rad(9, (i) => rr(32 + i * 26.4, 50 + i * 4, 25, 116 - i * 8, 5, i % 2 ? F.bark : F.tra, 7) + ci(44.5 + i * 26.4, 64 + i * 4, 3, INK, 0) + ci(44.5 + i * 26.4, 152 - i * 4, 3, INK, 0)) + ror('M10 116 H26 M274 116 H290', F.natt, 13)
    + ror('M30 14 L110 92', F.ljus, 5) + ci(114, 98, 17, F.rod) + ror('M270 14 L196 92', F.ljus, 5) + ci(192, 98, 17, F.rod),
  // folded sheet metal, open below, on a broad leather strap
  koskalla: st('M94 124 C38 66 66 28 150 28 C234 28 262 66 206 124', INK, 41) + st('M94 124 C38 66 66 28 150 28 C234 28 262 66 206 124', F.bark, 26) + st('M92 114 C46 60 80 28 150 28 C220 28 254 60 208 114', F.ljus, 4).replace('/>', ' stroke-dasharray="9 11"/>') + st('M124 116 V100 Q124 88 136 88 H164 Q176 88 176 100 V116', INK, 21) + st('M124 116 V100 Q124 88 136 88 H164 Q176 88 176 100 V116', F.gra, 8)
    + ror('M150 236 V268', F.gra, 9) + ci(150, 274, 16, F.gra) + sh('M98 112 H202 Q220 112 226 132 L256 246 Q150 274 44 246 L74 132 Q80 112 98 112Z', F.sol) + st('M96 116 L84 246 M204 116 L216 246', F.orange, 7) + st('M112 142 Q104 180 102 214', VIT, 9) + [[90, 150], [84, 206], [210, 150], [216, 206]].map(([x, y]) => ci(x, y, 5, INK, 0)).join('') + st('M44 246 Q150 274 256 246', INK, 17) + st('M46 246 Q150 274 254 246', F.orange, 5) + fart('M22 176 Q12 196 14 216 M278 176 Q288 196 286 216'),
  // round, with a slit; on a red band with more of them
  bjallra: (() => { const kula = (x, y, r) => at(x, y, 1, st(`M0 ${-r} V${-r - 12}`, INK, 14) + ci(0, 0, r, F.sol) + st(`M${-r} ${-r * .08} Q0 ${r * .26} ${r} ${-r * .08}`, INK, 7) + st(`M0 ${r * .36} V${r * .74} M${-r * .4} ${r * .46} Q0 ${r * .62} ${r * .4} ${r * .46}`, INK, r * .13 + 4) + ci(0, r * .8, r * .1 + 2, INK, 0) + ci(-r * .44, r * .46, r * .1 + 2, INK, 0) + ci(r * .44, r * .46, r * .1 + 2, INK, 0) + st(`M${-r * .6} ${-r * .34} Q${-r * .42} ${-r * .68} ${-r * .1} ${-r * .74}`, VIT, 7));
    return ror('M28 34 Q150 88 272 34', F.rod, 25) + st('M32 36 Q150 88 268 36', F.sol, 4).replace('/>', ' stroke-dasharray="9 11"/>') + kula(46, 102, 33) + kula(254, 102, 33) + kula(150, 188, 86) + fart('M36 180 Q28 200 34 222 M264 180 Q272 200 266 222'); })(),
  // held to the side: a plate with a hole for the lips, a row of round keys
  tvarflojt: vrid(-26, 150, 158, `<g transform="scale(1 1.25)">` + rr(-150, -14, 300, 28, 9, F.stal) + st('M-138 -6 H138', VIT, 5) + rr(-150, -17, 16, 34, 5, F.gra, 6) + rr(-40, -19, 18, 38, 5, F.gra, 6) + rr(102, -19, 14, 38, 5, F.gra, 6) + sh('M-118 -17 Q-94 -30 -70 -17 V-2 Q-94 8 -118 -2Z', F.stal, 6) + el(-94, -10, 10, 5.5, INK, 0) + st('M-16 18 H98 M120 18 H142', INK, 6) + [-8, 14, 36, 58, 80].map((x) => ci(x, -4, 11, VIT, 6)).join('') + ci(130, -4, 10, VIT, 6) + ror('M2 20 L-8 32 M88 20 L100 34', F.stal, 5) + '</g>') + not(52, 66, 1.05, F.sjo) + not(212, 246, 1, F.lila),
  // four thick strings, four large pegs, a very long neck
  elbas: at(0, 0, 1, stor(112, 186, .82, basen, 38)),
  // a triangle with three strings
  balalajka: vrid(26, 138, 172, stor(0, 0, .84, [-150, -166, -182].map((y, i) => (i === 1 ? '' : st(`M-26 ${y} H26`, INK, 7)) + ci(i === 1 ? 30 : -30, y, 7, VIT, 5) + (i === 1 ? st(`M0 ${y} H24`, INK, 7) : '')).join('') + sh('M-13 -34 H13 L112 104 Q118 122 98 122 H-98 Q-118 122 -112 104Z', F.orange) + st('M-7 -14 L-44 116 M7 -14 L44 116 M-20 0 L-84 114 M20 0 L84 114', F.bark, 4) + ci(0, 46, 15, INK, 0) + rr(-13, -138, 26, 152, 3, F.brun) + st('M-9 -116 H9 M-9 -94 H9 M-9 -72 H9 M-9 -50 H9 M-9 -28 H9', F.stal, 4) + sh('M-17 -136 L-22 -186 L0 -206 L22 -186 L17 -136Z', F.rod) + rr(-24, 88, 48, 10, 4, INK, 0) + strangar([-7, 0, 7], -186, 118, VIT, 3.4))),
  // a gourd below and a small one behind the top, a broad neck with bowed frets, many pegs
  sitar: vrid(34, 112, 200, at(0, 0, 1, ci(-6, -112, 26, F.bark) + [-168, -146, -124].map((y) => st(`M0 ${y} H32`, INK, 7) + ci(36, y, 7.5, VIT, 5)).join('') + [-78, -56, -34, -12].map((y) => st(`M0 ${y} H28`, INK, 6) + ci(30, y, 5.5, VIT, 4.5)).join('') + ci(0, 34, 74, F.rod) + ci(0, 28, 58, F.orange, 6) + ci(0, 28, 47, 'none', 4).replace(INK, F.sol) + rr(-19, -190, 38, 196, 6, F.brun) + sh('M-19 0 H19 Q30 -2 34 12 H-34 Q-30 -2 -19 0Z', F.brun, 6) + rad(8, (i) => st(`M-19 ${-146 + i * 18} Q0 ${-155 + i * 18} 19 ${-146 + i * 18}`, F.sol, 5)) + rr(-26, 44, 52, 13, 4, VIT, 6) + strangar([-10, -5, 0, 5, 10], -180, 78, VIT, 2.2))),
  // a violin body with a box of wooden keys along the neck, and a short bow
  nyckelharpa: at(8, 4, .93, vrid(-58, 146, 160, [-150, -134, -118].map((y) => st(`M-24 ${y} H24`, INK, 7) + ci(-28, y, 6.5, F.ljus, 5) + ci(28, y, 6.5, F.ljus, 5)).join('') + sh('M-20 -36 C-40 -34 -48 -24 -46 -4 C-44 20 -36 28 -38 48 C-42 66 -56 78 -54 104 C-50 138 -24 146 0 146 C24 146 50 138 54 104 C56 78 42 66 38 48 C36 28 44 20 46 -4 C48 -24 40 -34 20 -36Z', F.tra) + rr(-14, -166, 28, 60, 8, F.brun) + rad(8, (i) => ror(`M14 ${-92 + i * 15} H36`, F.ljus, 4)) + rr(-20, -108, 40, 130, 5, F.bark) + st('M-12 -92 V8', F.ljus, 5) + st('M-26 58 q9 10 0 26 M26 58 q-9 10 0 26', INK, 6) + rr(-16, 66, 32, 9, 3, F.gradde, 5) + sh('M-14 98 H14 L9 138 H-9Z', INK, 3) + strangar([-9, -3, 3, 9], 22, 106, VIT, 2.6)) + st('M118 266 Q212 250 236 128', INK, 19) + st('M118 266 Q212 250 236 128', F.brun, 7) + st('M120 264 L234 132', INK, 12) + st('M120 264 L234 132', VIT, 5)),
  // a pear, a rose cut in the wood, many strings, and a head bent back
  luta: vrid(28, 128, 176, sh('M-14 -132 L-86 -112 L-82 -92 L-12 -100Z', F.brun) + [-76, -60, -44, -28].map((x) => st(`M${x} ${-102 - (x + 86) * .3} v-22 M${x} ${-96 - (x + 86) * .2} v18`, INK, 7) + ci(x, -130 - (x + 86) * .28, 6, VIT, 5) + ci(x, -76 - (x + 86) * .16, 6, VIT, 5)).join('') + sh('M-16 -62 C-34 -26 -80 6 -80 58 C-80 104 -42 122 0 122 C42 122 80 104 80 58 C80 6 34 -26 16 -62Z', F.ljus) + st('M-24 -36 C-40 -10 -66 16 -66 58 M24 -36 C40 -10 66 16 66 58', F.tra, 5) + ci(0, 40, 27, F.brun, 6) + rad(6, (i) => at(0, 40, 1, ci(0, -13, 6.5, F.ljus, 0), i * 60)) + ci(0, 40, 5, F.ljus, 0)
    + rr(-19, -132, 38, 130, 4, F.brun) + st(rad(6, (i) => `M-15 ${-112 + i * 19} H15 `), F.ljus, 4) + rr(-34, 86, 68, 11, 4, INK, 0) + strangar([-13, -8, -3, 3, 8, 13], -126, 88, VIT, 2.2)),
  // three feet, a pole that goes up and down, a clip
  mikrofonstativ: golv(286, 14, 286) + ror('M168 222 L92 280 M168 222 L244 280 M168 222 V282', F.natt, 10) + ror('M168 104 V226', F.stal, 8) + ror('M168 166 V230', F.natt, 14) + rr(153, 152, 30, 22, 6, F.rod, 7) + ror('M168 104 L132 76', F.natt, 10) + ci(168, 104, 11, F.stal, 7) + stor(120, 66, .78, rr(-15, 6, 30, 84, 9, F.natt) + rr(-19, 30, 38, 18, 6, F.gra, 6) + ci(0, -22, 40, F.stal) + st('M-36 -34 H36 M-38 -12 H38 M-16 -56 Q-24 -22 -14 14 M16 -56 Q24 -22 14 14', INK, 3.5) + rr(-24, 8, 48, 14, 6, F.gra, 6), -56),
  // a handle, a row of knobs, cloth in front, and a cable to the guitar
  forstarkare: blek(stor(240, 172, .56, basen, 14)) + st('M70 44 V30 Q70 14 86 14 H124 Q140 14 140 30 V44', INK, 21) + st('M70 44 V30 Q70 14 86 14 H124 Q140 14 140 30 V44', F.gra, 8) + st('M178 78 C214 92 188 246 218 270 S262 244 246 222', INK, 15) + st('M178 78 C214 92 188 246 218 270 S262 244 246 222', F.rod, 5) + rr(8, 42, 194, 242, 14, F.natt) + rr(22, 56, 166, 42, 6, F.sol, 6) + [42, 70, 98, 126].map((x, i) => ci(x, 77, 11, INK, 0) + st(`M${x} 77 l${[-5, 5, 0, 6][i]} -6`, VIT, 4)).join('') + ci(150, 77, 5, F.rod, 4) + ci(174, 77, 8, F.stal, 5)
    + rr(22, 110, 166, 158, 6, F.gra) + fl('M26 114 H184 V264 H26Z', F.stal) + st(rad(9, (i) => `M${26 + i * 19} 114 L26 ${114 + i * 19} M184 ${114 + i * 18} L${26 + i * 19} 264 `), F.gra, 3.5) + ci(105, 189, 56, 'none', 7) + ci(105, 189, 18, INK, 0) + rr(22, 110, 166, 158, 6, 'none'),
  // the shiny side: a rainbow that turns round the hole
  cd_skiva: (() => { const P = (r, a) => `${(150 + Math.cos(a * Math.PI / 180) * r).toFixed(1)} ${(150 + Math.sin(a * Math.PI / 180) * r).toFixed(1)}`, kil = (a, b, c) => fl(`M${P(54, a)} L${P(132, a)} A132 132 0 0 1 ${P(132, b)} L${P(54, b)} A54 54 0 0 0 ${P(54, a)}Z`, c);
    return ci(150, 150, 136, F.stal) + [0, 180].map((d) => [F.rod, F.orange, F.sol, F.blad, F.sjo, F.lila].map((c, i) => kil(-74 + d + i * 11, -62.5 + d + i * 11, c)).join('') + kil(14 + d, 30 + d, VIT)).join('') + ci(150, 150, 136, 'none') + ci(150, 150, 54, F.is, 6) + ci(150, 150, 36, F.stal, 5) + ci(150, 150, 19, VIT, 7); })(),
  // a thin white stick with a cork grip, over the sheet music
  dirigentpinne: (p) => blek(ror('M78 236 V292', F.natt, 11) + sh('M12 176 H144 L152 240 H8Z', F.natt, 7) + rr(24, 160, 52, 64, 3, VIT, 6) + rr(80, 160, 52, 64, 3, VIT, 6) + st('M32 178 H68 M32 192 H68 M32 206 H68 M88 178 H124 M88 192 H124 M88 206 H124', F.gra, 4)) + not(232, 66, 1.05, F.rod) + arma(p, 'M330 318 L254 232') + st('M206 182 L40 34', INK, 18) + st('M206 182 L42 36', VIT, 7) + vrid(-48, 204, 180, sh('M-9 -26 H9 Q24 2 16 26 Q0 40 -16 26 Q-24 2 -9 -26Z', F.tra, 7)) + grepp(p, 232, 208, 42, 1.12) + fart('M22 74 Q14 104 34 128 M92 20 Q120 12 142 26'),
  // lips closed, eyes closed, swaying: the tune comes out through the closed mouth
  nynna: (p) => { const s = tofs(p) ? 1.02 : 1.24, x = tofs(p) ? 118 : 114, mx = x + 27 * s, my = 134 + 23 * s;
    return at(x - 150, 4, 1, K.nara(p, 'ingen', { lut: -7, s }) + at(150, 130, s, blund() + kinder() + st('M-17 27 Q0 41 17 27', INK, 6.5), -7)) + st(`M${mx} ${my} q18 14 36 0 t36 0 t36 0 t36 0`, F.sjo, 7) + not(216, my - 38, .5, F.sjo) + not(250, my - 72, .62, F.sjo) + not(212, 46, .74, F.sjo); },
  // the same step again and again: a note, a clap, a note, a clap
  klappa_takten: (p) => stor(54, 104, .68, ROR.klappa_hander(p)) + st('M14 74 H286', F.gra, 5) + rad(4, (i) => { const x = 44 + i * 68; return st(`M${x + 14} 58 V12`, INK, 9) + el(x, 60, 18, 13, [F.rod, F.sjo][i % 2], 7, -18) + rr(x - 9, 84, 22, 14, 5, [F.rod, F.sjo][i % 2], 5); }),
  spela_hogt: (p) => blek(svagt(p, 226)) + hogt(p, 88),
  spela_svagt: (p) => blek(hogt(p, 212)) + svagt(p, 76, -1),
  hog_ton: blek(bjornen + tva(20, 128, F.natt, 1)) + trappa((i) => i === 4) + at(228, 53, .88, pippi) + tva(118, 60, F.rod, 1.05),
  lag_ton: blek(at(228, 53, .88, pippi) + tva(118, 60, F.rod, 1.05)) + trappa((i) => i === 0) + bjornen + tva(26, 112, F.natt, 1.3),
  snabb_musik: kvick(2) + blek(trog(150)),
  langsam_musik: blek(kvick(2)) + trog(150),
  // the same two, a merry tune and a sad one: an accordion and a dance, a violin and a tear
  glad_musik: (p) => { const q = SPELMAN, c = tofs(p) ? 92 : 84; return golv(286, 10, 290) + K.solen(38, 38, 17) + tva(98, 43, F.rod, .78) + tva(158, 48, F.orange, .78) + at(224 - 150 * .84, 278 - 272 * .84, .84, figur(q, { face: 'skrattar', v: null, h: null, lut: 5, blick: -6 })) + stor(171, 134, .36, MUS.dragspel) + at(224 - 150 * .84, 278 - 272 * .84, .84, arm(q, [120, 146], [88, 186], [98, 200]) + arm(q, [180, 146], [214, 186], [204, 202]))
      + at(0, 6, 1, barn(p, c, .78, (w) => ({ face: 'skrattar', lut: -8, v: [w(c - 46, 176), w(c - 58, 142)], h: [w(c + 44, 178), w(c + 54, 146)], vb: [[126, 244], [130, 262]], hb: [[190, 226], [214, 256]] }))); },
  sorglig_musik: (p) => { const c = tofs(p) ? 68 : 62; return golv(286, 10, 290) + tva(60, 60, F.sjo, .85) + tva(192, 54, F.natt, .85) + at(0, 6, 1, barn(p, c, .68, (w) => ({ face: 'grater', lut: 7, blick: 5, v: null, h: null }))) + at(0, 6, 1, led(p, c, .68, -1, [c - 30, 236], [c - 4, 230]) + led(p, c, .68, 1, [c + 32, 235], [c + 5, 222])) + spelman(SPELMAN, 172, 280, .69, { face: 'ledsen', lut: 10, blick: 0 }); },
  // the skirt with stripes, the vest and the breeches, and a fiddler
  folkdans: (() => { const s = .74, D = { ...BARN.nils, skin: '#f4c9a0', hair: '#e5a93c', har: 'tofsar', shirt: VIT, pants: VIT }, H = { ...BARN.alva, shirt: VIT, pants: F.sol }, hq = { x: 150, sko: INK, face: 'skrattar' };
    const kjol = sh('M112 208 H188 C206 222 222 238 228 252 Q150 270 72 252 C78 238 94 222 112 208Z', F.natt) + sh('M126 210 H174 L184 256 Q150 262 116 256Z', F.rod, 6) + st('M122 224 H178 M119 242 H181', F.sol, 7) + sh('M116 172 L136 166 L150 188 L164 166 L184 172 L188 208 H112Z', F.rod, 7) + st('M140 198 L160 206 M160 198 L140 206', F.sol, 5);
    const vast = sh('M112 176 L138 166 L142 224 H108Z M188 176 L162 166 L158 224 H192Z', F.tall, 7) + st('M150 176 V218', F.gra, 4), hatt = sh('M-74 -34 Q0 -58 74 -34 Q74 -22 60 -24 Q0 -44 -60 -24 Q-74 -22 -74 -34Z M-46 -46 Q-44 -88 0 -88 Q44 -88 46 -46 Q0 -58 -46 -46Z', F.natt, 7) + st('M-44 -54 Q0 -66 44 -54', F.rod, 7);
    const b = (p, x, o) => at(x - 150 * s, 282 - 272 * s, s, figur(p, { ...hq, ...o }));
    return sh('M10 290 V216 Q150 166 290 216 V290Z', F.blad) + tva(28, 50, F.lila, .8) + tva(238, 50, F.sjo, .8) + spelman({ ...SPELMAN, har: 'lugg' }, 140, 196, .56, { face: 'glad' }) + b(D, 82, { hs: .88, lut: -6, blick: 7, pa: kjol, v: [[98, 200], [100, 212]], h: null, vb: [[134, 248], [130, 264]], hb: [[168, 248], [172, 264]] }) + b(H, 218, { lut: 6, blick: -7, pa: vast, framfor: at(150, 104, 1, hatt, 6), h: [[206, 196], [196, 214]], v: null, vb: [[132, 244], [126, 262]], hb: [[184, 236], [204, 256]] })
      + at(82 - 150 * s, 282 - 272 * s, s, arm(D, [177, 182], [212, 206], [242, 178])) + at(218 - 150 * s, 282 - 272 * s, s, arm(H, [123, 182], [88, 206], [58, 178])); })(),
  // sung softly over the cradle at night
  vaggvisa: (() => { const s = .92; return golv(286, 10, 290) + K.mane(250, 44, .95) + at(84 - 150 * s, 282 - 272 * s, s, figur(MAMMA, { huvud: [160, 80], lut: 12, face: 'ingen', v: null, h: null, framfor: at(160, 80, .84, blund() + kinder() + el(4, 30, 9, 10, '#8c2f2a', 6), 12) })) + tva(148, 56, F.lila, .8) + tva(206, 96, F.lila, .6)
      + at(0, 0, 1, ror('M142 256 Q212 300 282 256', F.tra, 10) + sh('M138 178 L150 256 Q212 268 274 256 L286 178Z', F.ljus) + st('M166 204 L170 246 M194 208 V250 M224 208 V250 M254 204 L250 246', F.tra, 6) + huvud(186, 160, BEBIS, 'sover', { s: .56, lut: -8 }) + sh('M206 186 Q206 148 240 152 H262 Q284 154 282 188Z', F.sjo) + rr(130, 176, 162, 20, 9, F.ljus)) + at(84 - 150 * s, 282 - 272 * s, s, arm(MAMMA, [180, 146], [214, 180], [226, 176]) + arm(MAMMA, [120, 146], [110, 192], [150, 206])); })(),
};
const plats = { marimba: [8, 8, .945], elbas: [21, 0], balalajka: [33, -10], sitar: [21, -18], nyckelharpa: [12, -4], luta: [37, -8], hog_ton: [6, 2], lag_ton: [6, 2], snabb_musik: [-2, 11], langsam_musik: [-2, 11], vaggvisa: [0, 4] }; // moved to the middle: x, y, scale
export const B = Object.fromEntries(Object.entries(bilder).map(([k, i]) => { const f = (v) => K.kort(plats[k] ? at(plats[k][0], plats[k][1], plats[k][2] || 1, v) : v); return [k, typeof i === 'function' ? (p) => f(i(p)) : f(i)]; }));
