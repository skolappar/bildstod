// School words, feelings and the small words of a conversation: every abstract word is a small everyday scene.
import * as K from './kit.mjs';
const { figur, nara, huvud, arm, F, INK, BARN, VUXEN, ci, el, st, sh, fl, rr, ror, at } = K;
const MUN = '#8c2f2a', { mamma, pappa } = VUXEN;

// ---- faces the kit does not have, in the head's own coordinates (used with the face 'ingen')
const ogon = (b = 0, c = 0) => [-25, 25].map((x) => el(x + b, 4 + c, 9.5, 12, INK, 0) + ci(x + b - 3, c - .5, 3.6, '#fff', 0)).join('');
const oro = (b = 0) => st(`M${-38 + b} -11 L${-15 + b} -20 M${38 + b} -11 L${15 + b} -20`, INK, 6.5);
const kinder = (b = 0, c = 0) => fl(`M${-51 + b} ${24 + c} a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z M${33 + b} ${24 + c} a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z`, F.ros, .55);
const blund = (c = 0) => st(`M-37 ${4 + c} Q-25 ${15 + c} -13 ${4 + c} M13 ${4 + c} Q25 ${15 + c} 37 ${4 + c}`, INK, 6.5);

// ---- close to (as in 4-kanslor)
const NY = 128;
const nar = (p, f, inre = '', { lut = 0, blick = 0 } = {}) => nara(p, f, { lut, blick }) + at(150, p.kotte ? 170 : NY, 1.4, inre, lut);
const nh = (p, x, y, r = 0, t = 1) => at(x, y, 1, st(`M${t * 14} 6 L${t * 27} -10`, INK, 27) + st(`M${t * 14} 6 L${t * 27} -10`, p.skin, 13) + sh('M-20 14 C-28 -6 -25 -30 -14 -33 Q-8 -35 -5 -31 Q2 -37 8 -31 Q14 -34 18 -29 C26 -20 26 0 19 14 Q0 26 -20 14Z', p.skin, 7) + st('M-5 -29 V-13 M8 -29 V-13', INK, 5), r);
const narm = (p, d) => ror(d, p.shirt, 33);
const halv = (i) => at(-52.5, -12, 1.35, i);                                                              // half the body, larger
const hand = (p, x, y, s = .72, r = 0, tumme = -1) => at(x, y, s, K.oppenhand(p, tumme, false), r);

// ---- several people: figures at cx with the scale s; q turns picture coordinates into the figure's own
const barn = (p, cx, s, g = () => ({})) => {
  const o = g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272]);
  let hs = o.hs || 1, h = o.huvud || [o.hals?.[0] ?? 150, (o.hals?.[1] ?? 168) - 64];
  if (p.har === 'tofsar') {
    const halva = 108 * s * .85 + 6, [hx, hy] = h, nu = cx + (hx - 150) * s;
    hs = .85; h = [hx + (Math.min(Math.max(nu, halva), 300 - halva) - nu) / s, hy + 4];
  }
  Object.assign(o, { hs, huvud: h }, o.inre && { face: 'ingen', framfor: at(h[0], h[1], hs, o.inre, o.lut || 0) + (o.framfor || '') });
  return at(cx - 150 * s, 272 * (1 - s), s, figur(p, o));
};
const armen = (p, cx, s, ...pt) => { const o = Array.isArray(pt.at(-1)) ? {} : pt.pop(); return at(cx - 150 * s, 272 * (1 - s), s, arm(p, ...pt.map(([x, y]) => [(x - cx) / s + 150, (y - 272) / s + 272]), o)); }; // an arm on top, in picture coordinates
const van = (p) => (p.skin === BARN.omar.skin ? BARN.alva : p.skin === BARN.alva.skin && p.hair === BARN.alva.hair ? BARN.omar : p.hair === BARN.mei.hair || p.har === 'tofsar' ? BARN.nils : BARN.mei); // a friend who looks different
const tofs = (p) => p.har === 'tofsar';
const liten = (p, x, y, o = {}) => at(x, y, 1, figur(p, { x: 0, hals: [0, 58], huvud: [0, 0], hoft: [0, 96], hb: [[40, 112], [2, 120]], vb: [[-40, 112], [-2, 120]], tar: [-1, 1], v: [[-34, 94], [-24, 106]], h: [[34, 94], [24, 106]], ...o })); // cross-legged
const inom = (i, s = .96, y = 150) => at(150 * (1 - s), y * (1 - s), s, i);
const ga = { blick: 9, hoft: [146, 222], vb: [[122, 246], [98, 260]], hb: [[172, 238], [186, 262]], tar: [1, 1] };
const ryggsack = rr(84, 164, 42, 66, 17, F.rod) + st('M96 206 H114', INK, 6) + st('M122 172 Q142 170 140 204', INK, 13) + st('M122 172 Q142 170 140 203', F.rod, 4); // on a figure walking right, x 146

// ---- things
const not = (x, y, s = 1, c = F.lila) => at(x, y, s, st('M10 22 V-34 L48 -44 V12', INK, 9) + st('M10 -30 L48 -40', INK, 15) + el(-2, 24, 15, 11, c, 7, -18) + el(36, 14, 15, 11, c, 7, -18));
const skola = (x, y, s = 1, oppen = false) => at(x, y, s, st('M0 -168 V-212', INK, 7) + sh('M2 -212 H46 V-186 H2Z', F.sjo, 6) + st('M18 -210 V-188 M4 -199 H44', F.sol, 5)
  + rr(-122, -96, 244, 96, 5, F.sol) + sh('M-134 -92 L-112 -128 H112 L134 -92Z', F.rod) + sh('M-46 0 V-120 L0 -166 L46 -120 V0Z', F.sol) + st('M-56 -112 L0 -168 L56 -112', INK, 20) + st('M-56 -112 L0 -168 L56 -112', F.rod, 7)
  + K.klocka(0, -102, 21) + (oppen ? sh('M-24 0 V-60 H24 V0Z', INK) + sh('M-24 -60 L-42 -52 V8 L-24 0Z', F.brun) : sh('M-24 0 V-52 Q-24 -60 -16 -60 H16 Q24 -60 24 -52 V0Z', F.brun) + st('M0 -58 V0', INK, 6)) + K.fonster(-106, -72, 42, 42) + K.fonster(64, -72, 42, 42));
const apple = (x, y, s = 1) => at(x, y, s, st('M0 -16 Q0 -28 8 -32', INK, 6) + sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 7));
const pil2 = (x1, y1, x2, y2, c) => { const L = Math.hypot(x2 - x1, y2 - y1), u = [(x2 - x1) / L * 26, (y2 - y1) / L * 26], n = [-u[1], u[0]], t = (x, y, d) => `M${x + d * u[0] + n[0]} ${y + d * u[1] + n[1]} L${x} ${y} L${x + d * u[0] - n[0]} ${y + d * u[1] - n[1]}`; return ror(`M${x1} ${y1} L${x2} ${y2} ${t(x1, y1, 1)} ${t(x2, y2, -1)}`, c, 12); }; // an arrow with two heads
const bock = (x, y, s = 1) => at(x, y, s, ror('M-34 2 L-10 28 L36 -30', F.blad, 15));
const kryss = (x, y, s = 1) => at(x, y, s, ror('M-24 -24 L24 24 M24 -24 L-24 24', F.rod, 15));
const kloss = (x, y, c, w = 40) => rr(x - w / 2, y - w, w, w, 7, c, 7);
const vind = (d) => st(d, INK, 19) + st(d, F.sjo, 8);
const frag = (x, y, s = 1) => at(x, y, s, st('M-15 -18 Q-14 -36 2 -36 Q19 -35 18 -19 Q16 -6 1 0 V10', INK, 10) + ci(1, 28, 6.5, INK, 0));

const pusselbild = (x, y) => at(x, y, 1, sh('M-74 -30 H74 L86 30 H-86Z', F.is, 7) + fl('M-81 6 Q-40 -14 0 4 Q40 -12 81 8 L85 28 H-85Z', F.blad) + ci(48, -14, 9, F.sol, 0) + sh('M-24 14 V-8 L-6 -22 L12 -8 V14Z', F.rod, 5)
  + st('M-27 -30 V-22 q14 -2 12 8 q-2 10 -14 6 V30 M28 -30 V-10 q-14 0 -12 10 q2 10 14 6 V30 M-80 0 H-60 q0 -12 10 -10 q10 2 6 10 H50 q0 12 10 10 q8 -2 4 -10 H80', INK, 5)); // a finished puzzle on a table
const inte = (p, a, b) => (p.shirt === a ? b : a);                                   // a colour that is not the child's shirt
const FROKEN = { ...mamma, shirt: F.ros, hair: '#1f1a1c', skin: '#efc396', har: 'knut' };
const ben2 = (p, hoft, kna, fot, r = 0, t = 1) => ror([hoft, kna, fot], p.pants, p.kotte ? 10 : 19) + at(fot[0], fot[1], 1, sh(`M${-12 * t} 12 V-4 Q${-12 * t} -10 ${-4 * t} -10 Q${22 * t} -10 ${24 * t} 12Z`, p.kotte ? p.skin : F.rav, 7), r); // a leg whose shoe can turn

export const B = {
  langrast: (p) => sh('M10 262 H290 V276 Q290 286 280 286 H20 Q10 286 10 276Z', F.blad) + ci(150, 64, 52, '#fff') + fl('M150 64 V17 A47 47 0 0 1 150 111Z', F.sol) + st('M150 28 V64 L174 64', INK, 7)
    + at(0, -10, 1, barn(p, 76, .74, () => ({ hs: .9, face: 'skrattar', blick: 9, hals: [140, 160], hoft: [148, 210], v: [[98, 168], [80, 144]], h: [[186, 190], [214, 164]], vb: [[140, 238], [134, 262]], hb: [[190, 224], [222, 236]], tar: [1, 1] })) + barn(van(p), 238, .74, () => ({ hs: .9, face: 'skrattar', blick: -9, v: [[96, 158], [84, 112]], h: [[204, 158], [214, 112]] })) + K.boll(164, 238, 25)),
  matematik: (p) => rr(12, 12, 276, 126, 10, F.tra) + rr(26, 26, 248, 98, 5, F.tall, 6) + apple(54, 78, .9) + st('M95 67 V89 M84 78 H106', '#fff', 8) + apple(134, 78, .9) + apple(184, 78, .9) + st('M222 70 H248 M222 86 H248', '#fff', 8)
    + at(0, 88, .82, figur(p, { hals: [128, 192], huvud: [128, 128], hoft: [128, 262], vb: null, hb: null, face: 'glad', blick: 6, h: null })) + ror('M138 266 L206 284 L228 248', p.shirt, 14) + at(232, 236, .84, st('M-24 -52 L-36 -88 M0 -58 L0 -102 M24 -52 L36 -88', INK, 33) + st('M-18 -48 H18 V-20 H-18Z', INK, 50) + st('M-24 -52 L-36 -88 M0 -58 L0 -102 M24 -52 L36 -88', p.skin, 19) + st('M-18 -48 H18 V-20 H-18Z', p.skin, 34)),
  musik: (p) => not(26, 46, .85, F.lila) + not(132, 56, 1.05, F.rod) + not(240, 46, .85, F.sjo) + K.golv(280) + barn(p, 80, .78, () => ({ face: 'skrattar', blick: 6, v: null, h: null })) + barn(van(p), 224, .78, () => ({ face: 'skrattar', blick: -6, v: null, h: null }))
    + at(78, 226, 1, ror('M10 -4 L58 -32', F.brun, 8) + rr(-8, -13, 26, 26, 6, F.rav, 7).replace('<rect', '<rect transform="translate(62 -34) rotate(-30)"') + sh('M-44 16 C-54 -8 -30 -26 -14 -18 C-6 -32 18 -28 20 -10 C22 6 10 12 4 14 C4 34 -34 42 -44 16Z', F.tra) + ci(-10, 2, 8, F.brun, 5))
    + armen(p, 80, .78, [102, 202], [130, 220], [126, 197]) + armen(p, 80, .78, [58, 202], [38, 216], [62, 232])
    + at(-2, 0, 1, sh('M184 226 V262 Q184 276 226 276 Q268 276 268 262 V226Z', F.rod) + st('M186 234 L206 270 L226 236 L246 270 L266 234', F.sol, 6) + el(226, 226, 42, 13, F.gradde) + ror('M196 194 L216 220 M258 194 L238 220', F.ljus, 4)) + armen(van(p), 224, .78, [202, 202], [178, 212], [193, 192]) + armen(van(p), 224, .78, [246, 202], [270, 212], [257, 192]),
  skolslut: (p) => inom(sh('M66 262 H130 Q200 268 288 270 V284 H70 Q60 272 66 262Z', F.ljus, 6) + skola(112, 260, .8, true) + at(66, -2, 1, figur(p, { ...ga, hs: .86, s: .88, face: 'skrattar', v: [[104, 160], [82, 122]], h: [[202, 160], [222, 122]], framfor: ryggsack })), 0.95, 150),
  skolhus: K.golv(280, 10, 290) + at(0, 10, 1, skola(150, 270, 1.06)),
  sitta_golv: (p) => inom(el(150, 250, 138, 38, F.ros) + el(150, 250, 112, 26, F.rosa, 5) + at(150, 100, 1.12, figur(p, { x: 0, hals: [0, 62], huvud: [0, 0], hoft: [0, 106], vb: null, hb: null, v: null, h: null })
      + ben2(p, [14, 114], [70, 118], [31, 138], -6, -1) + ben2(p, [-14, 114], [-70, 118], [-31, 138], 6, 1) + arm(p, [-27, 76], [-58, 88], [-68, 108]) + arm(p, [27, 76], [58, 88], [68, 108])), 0.95, 150),
  kalender: rr(26, 48, 248, 232, 18, '#fff') + sh('M26 108 V66 Q26 48 44 48 H256 Q274 48 274 66 V108Z', F.rod) + ror('M84 28 V68 M216 28 V68', F.stal, 9) + [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => rr(46 + c * 54, 126 + r * 48, 42, 36, 7, r === 1 && c === 2 ? F.sol : F.is, 6)).join('')).join(''),
  inskolning: (p) => { const M = F.gradde; // the door of the preschool: the teacher waves from it, the child comes with a rucksack and holds a grown-up's hand
    return inom(rr(172, 22, 116, 256, 6, F.sol) + rr(188, 72, 84, 206, 3, M) + K.hjarta(230, 48, .7, F.rod) + K.golv(280, 10, 290) + barn(FROKEN, 234, .84, () => ({ blick: -7, face: 'skrattar', v: null })) + armen(FROKEN, 234, .84, [208, 178], [182, 186], [172, 150], { handen: false }) + hand(FROKEN, 170, 148, .46, -8, 1)
      + barn(pappa, 50, .9, () => ({ blick: 7, lut: 4, h: null })) + at(118 - 150 * .58, 280 * .42, .58, rr(98, 160, 104, 78, 24, inte(p, F.rod, F.sjo))) + barn(p, 118, .58, (q) => ({ face: 'glad', blick: 8, v: [q(96, 224), q(88, 212)], pa: st('M128 162 V206 M172 162 V206', INK, 21) + st('M128 162 V206 M172 162 V206', inte(p, F.rod, F.sjo), 9) })) + armen(pappa, 50, .9, [74, 160], [94, 184], [90, 212]), .9, 165); },
  hem: (p) => rr(206, 34, 32, 60, 4, F.rav) + rr(32, 116, 236, 162, 6, F.gradde) + sh('M8 124 L150 12 L292 124Z', F.rod) + K.hjarta(150, 86, 1, F.sol) + rr(56, 160, 188, 86, 24, F.sjo) + rr(56, 228, 188, 38, 12, F.sjo) + K.golv(278, 14, 286)
    + at(22, -8, 1, barn({ ...mamma, har: 'page' }, 88, .66, () => ({ hoft: [150, 200], vb: [[132, 226], [130, 262]], hb: [[168, 226], [170, 262]], blick: 6 })) + barn(p, 168, .58, () => ({ hoft: [150, 226], face: 'skrattar', blick: -6 }))),
  saga_hejda: (p) => K.golv(280, 10, 290) + barn(p, 72, .8, (q) => ({ blick: 8, face: 'skrattar', h: [q(122, 208), q(136, 164)] })) + hand(p, 136, 170, .56, 10) + barn(van(p), 224, .8, (q) => ({ ...ga, hs: .9, blick: -9, face: 'glad', v: [[118, 208], [132, 230]], h: [q(272, 190), q(276, 146)], framfor: ryggsack })) + K.fart('M126 88 Q138 78 152 82'),
  saga_tack: (p) => K.golv(280, 10, 290) + barn(mamma, 226, .88, (q) => ({ blick: -8, lut: -6, face: 'glad', v: null, h: null })) + barn(p, 78, .75, (q) => ({ blick: 8, lut: 7, face: 'skrattar', v: null, h: null })) + K.paket(78, 229, .92, inte(p, F.sjo, F.rod))
    + armen(p, 78, .75, [58, 204], [36, 230], [52, 250]) + armen(p, 78, .75, [98, 204], [120, 230], [104, 250])
    + armen(mamma, 226, .88, [200, 162], [184, 204], [172, 204], { handen: false }) + hand(mamma, 176, 206, .44, -62, 1) + armen(mamma, 226, .88, [252, 162], [276, 198], [262, 224], { handen: false }) + hand(mamma, 262, 226, .44, -40, 1) + K.pratbubbla(14, 8, 96, 54, 1) + K.hjarta(62, 35, .72),
  saga_stopp: (p) => K.pratbubbla(178, 10, 110, 90) + sh('M221 24 H245 L264 43 V67 L245 86 H221 L202 67 V43Z', F.rod, 6) + at(...(tofs(p) ? [-2, 92, .69] : [-24, 72, .76]), nar(p, 'ingen', ogon(6) + st('M-32 -18 L-9 -8 M44 -18 L21 -8', INK, 6.5) + el(6, 31, 13, 12, MUN, 6))) + ror('M236 330 L222 290', p.shirt, 32) + hand(p, 220, 270, 1.02, 0, 1),
  klar: (p) => figur(p, { hals: [128, 158], huvud: [128, 98], hoft: [128, 214], vb: null, hb: null, face: 'skrattar', v: [[72, 160], [44, 122]], h: [[184, 160], [212, 122]] }) + ror('M44 262 V282 M256 262 V282', F.tra, 9) + sh('M54 190 H246 L286 256 Q288 270 274 270 H26 Q12 270 14 256Z', F.tra)
    + pusselbild(150, 230) + bock(240, 58, 1.15),
  andas: (p) => nar(p, 'ingen', blund(-2) + kinder() + el(0, 32, 8, 7, MUN, 6)) + vind('M184 172 H246 q22 -2 20 -20 q-4 -16 -20 -8 M184 194 H256 q24 4 18 24 q-10 14 -24 2') + st('M150 236 V262', INK, 7) + sh('M138 252 C114 236 92 268 94 294 Q116 300 138 288Z M162 252 C186 236 208 268 206 294 Q184 300 162 288Z', F.ros, 6),
  jag_behover_paus: (p) => figur(p, { hals: [112, 158], huvud: [112, 98], hs: tofs(p) ? .84 : .96, hoft: [112, 210], vb: null, hb: null, face: 'ingen', v: null, h: null, framfor: at(112, 98, tofs(p) ? .84 : .96, ogon(5, 2) + oro(4) + kinder() + st('M-8 32 H18', INK, 6.5)) }) + K.bord(226) + sh('M52 220 V200 Q52 192 62 192 H150 V220Z', F.rod) + st('M66 208 H150', '#fff', 9)
    + arm(p, [85, 172], [38, 204], [74, 190]) + arm(p, [139, 172], [196, 214], [236, 158], { handen: false }) + rr(190, 28, 96, 116, 14, '#fff') + ror('M222 64 V108 M254 64 V108', F.sjo, 12) + ci(238, 144, 14, p.skin, 7),
  beratta: (p) => inom(K.pratbubbla(118, 10, 170, 112) + fl('M124 88 q13 -12 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 V104 Q280 116 268 116 H136 Q124 116 124 104Z', F.sjo) + st('M202 74 V28', INK, 6) + sh('M206 32 L236 66 H206Z', F.rod, 6) + sh('M172 76 H238 L228 96 H184Z', F.tra, 6) + ci(150, 44, 11, F.sol, 5) + K.golv(280, 10, 290)
    + barn(p, 68, .84, (q) => ({ face: 'skrattar', blick: 8, v: [q(28, 206), q(24, 180)], h: [q(120, 208), q(142, 188)] })) + at(230, 198, .66, liten(van(p), 0, 0, { blick: -9, face: 'oppen' })), 0.95, 150),
  lugn: (p) => nar(p, 'ingen', blund(-1) + kinder() + st('M-17 24 Q0 38 17 24', INK, 6.5)) + narm(p, 'M66 308 L78 282 L122 268') + narm(p, 'M234 308 L222 282 L178 268') + nh(p, 128, 266, 62, -1) + nh(p, 168, 260, -62, 1),
  kan_inte: (p) => at(-30, -2, 1.2, figur(p, { hals: [150, 146], huvud: [150, 88], hs: .9, hoft: [150, 226], vb: null, hb: null, face: 'ont', v: null, h: null })
      + rr(116, 172, 68, 70, 15, F.is, 7) + fl('M120 194 H180 V226 Q180 238 168 238 H132 Q120 238 120 226Z', F.rod) + rr(114, 158, 72, 20, 5, F.sol, 7) + arm(p, [177, 164], [222, 186], [186, 162]) + arm(p, [123, 164], [84, 204], [116, 216]) + K.droppe(76, 62, 1.1) + K.droppe(224, 62, 1.1)),
  orolig: (p) => sh('M194 92 C168 92 166 58 188 54 C186 24 222 14 234 28 C252 12 284 26 278 50 C298 62 290 92 266 90 C254 102 206 104 194 92Z', '#fff') + ci(188, 112, 8, '#fff', 6) + st('M200 66 C204 40 232 40 228 62 C224 82 200 76 214 56 C226 38 258 40 254 62 C250 82 230 78 240 60 C248 46 268 50 266 66 C262 80 246 78 236 74', INK, 6)
    + at(...(tofs(p) ? [9, 94, .68] : [-26, 62, .8]), nar(p, 'ingen', ogon(9) + oro(5) + st('M-12 34 q6 -11 12 -2 q6 9 12 0', INK, 6.5)) + K.droppe(60, 96, 1.3)) + at(tofs(p) ? 9 : 0, tofs(p) ? 5 : 0, 1, narm(p, 'M160 308 L190 284 L166 252') + nh(p, 146, 234, -38, -1)),
  besviken: (p) => K.golv(280, 10, 290) + barn(p, 100, .98, (q) => ({ inre: ogon(9, 4) + oro(6) + st('M-6 38 Q8 24 22 38', INK, 6.5), lut: 7, h: null })) + sh('M178 160 L196 218 Q200 224 204 218 L222 160Z', F.tra, 7) + st('M190 166 L210 196 M210 166 L190 196', INK, 4) + el(200, 159, 23, 8, F.brun, 7) + arm(p, [126, 184], [150, 224], [194, 212]) + sh('M198 278 C190 262 206 258 214 262 C212 232 262 228 268 260 C282 254 294 268 286 278Z', F.ros),
  ensam: (p) => { const a = van(p), b = Object.values(BARN).find((c) => c !== a && c.shirt !== p.shirt && c.har === 'lugg' && c.hair !== p.hair) || BARN.mei; return st('M156 176 H288', INK, 7) + at(0, -100, 1, barn(a, 192, .56, (q) => ({ face: 'skrattar', blick: 5, h: null })) + barn(b, 250, .56, (q) => ({ face: 'skrattar', blick: -5, v: null })) + armen(a, 192, .56, [207, 224], [215, 238], [221, 236]) + armen(b, 250, .56, [235, 224], [227, 238], [221, 236])) + K.golv(280, 10, 290)
    + figur(p, { hals: [86, 194], hoft: [74, 240], huvud: [tofs(p) ? 100 : 92, 140], hs: tofs(p) ? .85 : .92, lut: 8, face: 'ledsen', blick: -5, v: null, h: null, vb: [[126, 208], [142, 264]], hb: [[142, 214], [160, 264]], tar: [1, 1] }) + arm(p, [82, 208], [102, 246], [146, 236]); },
  trygg: (p) => { const c = [164, 176]; return ror('M52 268 V278 M248 268 V278', F.brun, 9) + rr(42, 44, 216, 212, 46, F.rav) + figur(mamma, { hals: [146, 132], huvud: [130, 80], lut: 8, hoft: [150, 216], blick: 5, face: 'lugn', vb: [[122, 226], [118, 264]], hb: [[178, 226], [182, 264]], v: null, h: null })
    + at(c[0], c[1], .7, figur(p, { x: 0, hals: [0, 60], huvud: [0, 0], hoft: [-10, 104], vb: [[-26, 122], [-32, 128]], hb: [[12, 122], [20, 128]], v: null, h: null })) + rr(16, 160, 44, 106, 21, F.rav) + rr(240, 160, 44, 106, 21, F.rav) + arm(mamma, [116, 154], [88, 214], [140, 234]) + arm(mamma, [178, 154], [224, 212], [174, 234]) + huvud(c[0], c[1], p, 'glad', { s: .7, lut: -10, blick: -4 }); },
  mer: (p) => { const b = (l) => l.map(([x, y]) => ci(x, y, 17, F.orange)).join(''); // a bowl held out with one piece in it, a ladle with many more, and a plus
    return ror('M212 40 L286 2', F.stal, 9) + at(172, 66, 1, b([[-26, -10], [2, -14], [28, -10], [-12, -34], [16, -36]]) + sh('M-50 -4 H48 Q46 40 -1 40 Q-48 40 -50 -4Z', F.stal), -14) + ci(112, 128, 17, F.orange)
      + st('M250 92 V148 M222 120 H278', F.tall, 17) + el(134, 190, 92, 24, '#fff') + b([[150, 184]]) + sh('M42 190 Q44 270 104 276 H164 Q224 270 226 190 Q222 214 134 214 Q46 214 42 190Z', F.is) + ror('M-20 296 L24 250', p.shirt, 30) + ci(44, 236, 23, p.skin); },
  slut: K.tallrikupp(150, 150, 130) + [[112, 122, 10, 0], [148, 178, 15, 40], [190, 138, 11, 80], [116, 182, 8, 20], [186, 190, 9, 60], [148, 108, 8, 10], [218, 224, 8, 0], [92, 154, 6, 30], [156, 144, 7, 50], [66, 206, 7, 15]].map(([x, y, q, v]) => at(x, y, 1, sh(`M${-q} 0 Q${-q} ${-q} ${-q * .2} ${-q * .8} Q${q} ${-q * 1.1} ${q} 0 Q${q * 1.1} ${q * .8} ${q * .1} ${q * .7} Q${-q * .9} ${q} ${-q} 0Z`, F.bark, 5), v)).join(''),
  ja: (p) => at(...(tofs(p) ? [9, 94, .68] : [-16, 40, .86]), nar(p, 'ingen', ogon(0, 9) + kinder(0, 7) + st('M-17 31 Q0 48 17 31', INK, 6.5), { lut: 0 })) + pil2(258, 66, 258, 236, F.blad),
  nej: (p) => at(24, 76, .84, nar(p, 'ingen', ogon(13) + st('M-26 -15 L-3 -9 M50 -15 L27 -9', INK, 6.5) + st('M-1 35 Q13 24 27 35', INK, 6.5))) + pil2(66, 48, 234, 48, F.rod),
  kanske: (p) => barn(p, 150, .98, (q) => ({ lut: 9, inre: ogon(5, -4) + st('M-36 -20 Q-25 -29 -14 -22 M16 -26 Q28 -32 40 -22', INK, 6) + st('M-12 32 q8 -8 14 0 q6 7 14 -2', INK, 6.5), v: [[100, 220], [54, 212]], h: [[200, 220], [246, 212]] })) + bock(50, 166, .9) + kryss(250, 164, .95),
  jag_vet_inte: (p) => frag(248, 52, 1.1) + barn(p, 150, .98, (q) => ({ huvud: [150, 112], inre: ogon(0, -3) + st('M-37 -20 Q-25 -31 -13 -22 M13 -22 Q25 -31 37 -20', INK, 6.5) + st('M-13 32 Q0 25 13 32', INK, 6.5), v: [[106, 226], [70, 206]], h: [[194, 226], [230, 206]] })) + hand(p, 74, 208, .62, -42, 1) + hand(p, 226, 208, .62, 42, -1),
  sag_igen: (p) => { const q0 = van(p), t = tofs(p); return K.golv(280, 10, 290) + barn(q0, 67, .76, () => ({ face: 'oppen', blick: 9 })) + K.pratbubbla(80, 10, 96, 82) + st('M108 58 A21 21 0 1 1 129 71', F.sjo, 8) + st('M96 50 L108 60 L119 48', F.sjo, 8)
    + barn(p, 224, .86, () => ({ v: null, lut: -7, inre: ogon(-8) + oro(-5) + el(-8, 32, 9, 10, MUN, 6) })) + armen(p, 224, .86, [202, 194], [162, 212], [158, 184]) + hand(p, t ? 150 : 156, 172, .5, -14, -1); },
};
