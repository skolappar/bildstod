// The family, people a child meets, and places.
// Relatives: the one meant stands in front in full colour; the person that makes the word true (mamma, pappa, me) stands pale behind.
import * as K from './kit.mjs';
import { barn, armen, van, tofs, liten, nacke, palm, kloss, inte, inom, FROKEN, mamma, pappa } from './delar.mjs';
import { B as DJUR } from './7-djur.mjs';
const { figur, huvud, F, INK, BARN, VUXEN, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff', { mormor } = VUXEN, GRA = '#e3e1dd';

// ---- helpers
const blek = (s, t = .62) => s.replace(/#[0-9a-f]{6}\b|#fff\b/gi, (c) => (c.length === 4 ? c : '#' + [1, 3, 5].map((i) => { const v = parseInt(c.slice(i, i + 2), 16); return Math.round(v + (255 - v) * t).toString(16).padStart(2, '0'); }).join(''))); // a paler picture of the same thing
const vuxen = (p, cx, s, g = () => ({})) => at(cx - 150 * s, 272 * (1 - s), s, figur(p, g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272])));   // an adult at cx with the scale s; q as in barn
const pahuvud = (i, x = 150, y = 78) => at(x, y, .84, i);                          // on an adult's head, in the head's own coordinates
const V = (o) => ({ ...mamma, ...o });
const LJUS = mamma.skin, MORK = pappa.skin;                                          // mamma's family and pappa's family
const golv = K.golv(278, 14, 286);
const grepp = (p, x, y) => ci(x, y, 12, p.skin, 7);

// ---- the relatives: each a look of their own. Drawn at x 150, feet on y 274
const mustasch = (c) => sh('M0 19 C-10 10 -32 12 -40 30 C-26 38 -10 36 0 28 C10 36 26 38 40 30 C32 12 10 10 0 19Z', c, 6) + st('M-9 41 Q0 48 9 41', INK, 6);
const MORFAR = V({ hair: GRA, shirt: F.is, pants: '#5a4a3f', har: 'inget', glasogon: true });
const FARFAR = V({ skin: MORK, hair: GRA, shirt: F.tall, pants: F.natt, har: 'inget', skagg: true });
const FARMOR = V({ skin: MORK, hair: GRA, shirt: F.rav, har: 'krull' });
const MOSTER = V({ shirt: F.sol, pants: F.rod, har: 'page', glasogon: true });
const FASTER = V({ skin: MORK, hair: pappa.hair, shirt: F.ros, pants: '#6b4a7a', har: 'krull' });
const MORBROR = V({ shirt: VIT, pants: F.natt, har: 'knut', skagg: true });
const FARBROR = V({ skin: MORK, hair: pappa.hair, shirt: F.rod, pants: F.gra, har: 'inget', glasogon: true });
const afro = (x) => at(x, 78, .84, sh('M-60 40 C-92 44 -108 14 -94 -8 C-110 -34 -88 -66 -66 -64 C-62 -92 -26 -102 -8 -88 C10 -106 46 -98 56 -72 C84 -76 104 -46 92 -18 C108 6 96 42 62 40Z', FASTER.hair));
const platt = sh('M-64 6 C-74 -20 -74 -58 -52 -70 Q0 -80 52 -70 C74 -58 74 -20 64 6 C56 -2 50 -12 46 -26 H-46 C-50 -12 -56 -2 -64 6Z', FARBROR.hair);
const orhange = (y = 34) => ci(-68, y, 9, F.sol, 5) + ci(68, y, 9, F.sol, 5);
const rander = (c) => st('M112 158 Q150 168 188 158 M107 182 Q150 192 193 182 M106 206 Q150 216 194 206', c, 11);

// two adults, the one in front full, the sister or brother pale behind
const slakt = (vem, foralder, o = {}, bakom = '', S = .95) => golv + blek(vuxen(foralder, 218, .86, () => ({ blick: -4 }))) + (bakom ? at(96 - 150 * S, 272 * (1 - S), S, bakom) : '') + vuxen(vem, 96, S, (q) => ({ blick: 4, h: [q(146, 184), q(186, 172)], ...o }));
// siblings: the same skin and hair as the child, another hair style
// A brother or sister looks like the child, but has no glasses, hearing aid or wheelchair of the child's.
const sjalv = (p) => ({ ...(p.kotte ? BARN.alva : p), glasogon: false, horapparat: false, rullstol: false, ...(p.har === 'sjal' && { hair: BARN.mei.hair }) });
const syst = (p) => ({ ...sjalv(p), har: tofs(p) ? 'lang' : 'tofsar', shirt: inte(p, F.rod, F.sol), pants: F.natt });
const brod = (p) => ({ ...sjalv(p), har: p.har === 'lugg' ? 'krull' : 'lugg', shirt: inte(p, F.blad, F.rod), pants: F.natt });

// ---- people at work
const vast = (v = true) => (v ? sh('M133 122 C112 138 105 192 107 216 Q150 232 193 216 C195 192 188 138 167 122 L150 152Z', F.sol) + st('M150 152 V224', INK, 6) + st('M108 194 Q150 206 192 194', INK, 19) + st('M110 194 Q150 206 190 194', F.stal, 9)
  : sh('M133 158 C116 174 109 208 111 232 Q150 246 189 232 C191 208 184 174 167 158 L150 182Z', F.sol) + st('M150 182 V240', INK, 6) + st('M111 214 Q150 226 189 214', INK, 19) + st('M113 214 Q150 226 187 214', F.stal, 9));
const bocker = (x, y, rad) => { let q = x; return rad.map(([w, h, c]) => { const r = rr(q, y - h, w, h, 3, F[c], 6); q += w; return r; }).join(''); };
const RAD = [[20, 50, 'rod'], [16, 42, 'sol'], [22, 54, 'sjo'], [18, 46, 'blad'], [22, 52, 'lila'], [18, 42, 'rav'], [20, 50, 'tall'], [16, 44, 'ros'], [22, 54, 'sol'], [18, 46, 'rod'], [20, 50, 'sjo'], [16, 42, 'blad'], [18, 52, 'lila']];
const tand = (x, y, s) => at(x, y, s, sh('M-50 -66 C-34 -84 -14 -70 0 -66 C14 -70 34 -84 50 -66 C68 -42 52 -10 46 14 C42 40 40 74 24 74 C8 74 16 28 0 28 C-16 28 -8 74 -24 74 C-40 74 -42 40 -46 14 C-52 -10 -68 -42 -50 -66Z', VIT));
const TSK = V({ hair: '#7a4322', shirt: F.blad, pants: F.blad, har: 'knut' });
const BM = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.sjo, pants: F.sjo, har: 'knut' });
const BIB = V({ hair: '#c4622d', shirt: F.tall, har: 'page', glasogon: true });
const KYPARE = V({ skin: '#f8d3b0', hair: '#7a4322', shirt: VIT, pants: F.natt, har: 'lugg' });
const tavla = (x, y, w, h) => rr(x, y, w, h, 10, F.tra) + rr(x + 13, y + 13, w - 26, h - 26, 5, F.tall, 6);
const kritblomma = (x, y) => st(`M${x} ${y + 14} V${y + 62} M${x} ${y + 52} Q${x - 18} ${y + 52} ${x - 20} ${y + 36} M${x} ${y + 52} Q${x + 18} ${y + 52} ${x + 20} ${y + 36}`, VIT, 6) + [0, 1, 2, 3, 4].map((i) => ci(+(x + 15 * Math.sin(i * 1.257)).toFixed(1), +(y - 15 * Math.cos(i * 1.257)).toFixed(1), 9.5, VIT, 0)).join('') + ci(x, y, 8, F.sol, 0);

// ---- places
const RAM = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';
const rum = (inre, vagg = F.gradde, g = F.ljus, y = 226) => sh(RAM, vagg) + sh(`M16 ${y} H284 V264 Q284 284 264 284 H36 Q16 284 16 264Z`, g) + inre + st(RAM);
const popp = (x, y, s = 1, r = 0) => at(x, y, s, sh('M-8 22 C-30 30 -38 4 -24 -4 C-32 -26 -6 -34 2 -20 C18 -34 38 -16 26 0 C38 18 14 32 4 20 Q-2 26 -8 22Z', F.gradde, 7) + st('M-8 2 Q0 -8 8 4', F.sol, 7), r);
const hus = (x, c, t) => rr(x + 92, 34, 24, 50, 3, F.bark) + rr(x + 6, 100, 124, 176, 5, c) + sh(`M${x} 108 L${x + 68} 22 L${x + 136} 108Z`, t);

const gast = V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.lila, har: 'lugg', skagg: true });      // an ordinary grown-up
// somebody in a window (100 x 100, the corner at x, y) who waves; d = the side of the waving hand
const ifonster = (x, y, q, d) => rr(x, y, 100, 100, 8, F.is) + sh(`M${x + 14} ${y + 98} Q${x + 16} ${y + 76} ${x + 38} ${y + 74} H${x + 62} Q${x + 84} ${y + 76} ${x + 86} ${y + 98}Z`, q.shirt, 6)
  + ror(d > 0 ? `M${x + 80} ${y + 90} L${x + 88} ${y + 62}` : `M${x + 20} ${y + 90} L${x + 12} ${y + 62}`, q.shirt, 8) + huvud(x + 50 - d * 6, y + 46, q, 'skrattar', { blick: 8 * d, s: tofs(q) ? .44 : .52 }) + palm(q, d > 0 ? x + 88 : x + 12, y + 60, .34, d * 8, -d) + rr(x - 6, y + 94, 112, 14, 6, VIT, 7);

const kran = (x, y) => ror(`M${x} ${y} V${y - 26} Q${x} ${y - 40} ${x + 14} ${y - 40} Q${x + 26} ${y - 40} ${x + 26} ${y - 28}`, F.gra, 6);
const bank = (x, y) => at(x, y, 1, st('M-52 -40 V0 M52 -40 V0', INK, 9) + rr(-68, -86, 136, 18, 7, F.tra) + rr(-68, -62, 136, 18, 7, F.tra) + st('M-52 -90 V-40 M52 -90 V-40', INK, 7) + rr(-74, -38, 148, 18, 8, F.tra));
const blomma = (x, y, c) => st(`M${x} ${y} V${y + 22}`, F.tall, 6) + [0, 1, 2, 3, 4].map((i) => ci(+(x + 9 * Math.sin(i * 1.257)).toFixed(1), +(y - 9 * Math.cos(i * 1.257)).toFixed(1), 6.5, c, 4)).join('') + ci(x, y, 5, F.sol, 0);
const skolbank = (x, y, s = 1) => at(x, y, s, ror('M-46 6 V52 M46 6 V52', F.gra, 5) + sh('M-46 -20 H46 L60 8 H-60Z', F.ljus) + ror('M-22 30 V62 M22 30 V62', F.gra, 5) + rr(-32, 34, 64, 14, 6, F.sjo, 7) + rr(-30, 0, 60, 24, 8, F.sjo, 7)); // a pupil's desk and its chair, from behind
const lada = (x, y) => at(x, y, .88, sh('M-86 0 V-104 L-62 -156 L0 -192 L62 -156 L86 -104 V0Z', F.rod) + st('M-100 -92 L-68 -160 L0 -200 L68 -160 L100 -92', INK, 22) + st('M-100 -92 L-68 -160 L0 -200 L68 -160 L100 -92', VIT, 8)
  + rr(-20, -152, 40, 36, 4, INK, 7) + sh('M-44 0 V-88 H44 V0Z', F.rod) + st('M-44 0 V-88 H44 V0 M-42 -86 L42 -2 M42 -86 L-42 -2', INK, 18) + st('M-44 -2 V-88 H44 V-2 M-42 -86 L42 -4 M42 -86 L-42 -4', VIT, 6));

export const B = {
  mamma: (p) => inom(golv + blek(barn(p, 222, .74, () => ({ face: 'skrattar', blick: -4 }))) + vuxen(mamma, 108, 1, (q) => ({ blick: 4, h: [q(152, 188), q(196, 210)] })), .98, 270),
  pappa: (p) => inom(golv + blek(barn(p, 78, .74, () => ({ face: 'skrattar', blick: 4 }))) + vuxen(pappa, 192, 1, (q) => ({ blick: -4, v: [q(148, 188), q(104, 210)] })), .98, 270),
  syskon: (p) => { const c = inte(p, F.rod, F.sol), a = { ...p, shirt: c }, b = { ...brod(p), shirt: c, har: p.har === 'krull' ? 'tofsar' : p.har === 'tofsar' ? 'lugg' : 'krull' }, r = st('M116 196 Q150 204 184 196 M112 218 Q150 226 188 218', VIT, 8);
    return golv + barn(b, 222, .72, () => ({ face: 'skrattar', blick: -4, pa: r })) + barn(a, 98, 1, () => ({ face: 'skrattar', blick: 5, h: null, pa: r })) + armen(a, 98, 1, [125, 182], [158, 214], [202, 212]); },
  syster: (p) => { const s = syst(p); return golv + blek(barn(p, 226, .74, () => ({ blick: -5 }))) + barn(s, 106, 1, () => ({ face: 'skrattar', klanning: true, blick: 4, h: null })) + armen(s, 106, 1, [133, 182], [168, 214], [204, 208]); },
  bror: (p) => { const s = brod(p); return golv + blek(barn(p, 74, .74, () => ({ blick: 5 }))) + barn(s, 194, 1, () => ({ face: 'skrattar', blick: -4, v: null })) + armen(s, 194, 1, [167, 182], [132, 214], [96, 208]); },
  morfar: golv + figur(MORFAR, { v: [[86, 184], [126, 176]], h: [[214, 184], [174, 176]], pa: st('M128 126 L124 218 M172 126 L176 218', INK, 19) + st('M128 128 L124 216 M172 128 L176 216', F.rod, 8),
    framfor: pahuvud(sh('M-60 -18 C-82 -26 -90 12 -74 30 Q-60 26 -62 8Z M60 -18 C82 -26 90 12 74 30 Q60 26 62 8Z', GRA, 7) + mustasch(GRA) + st('M-36 -26 Q-25 -33 -14 -27 M14 -27 Q25 -33 36 -26', GRA, 8)) }),
  farmor: inom(golv + figur(FARMOR, { klanning: true, v: [[80, 172], [112, 196]], h: [[212, 172], [216, 204]],
    pa: [[134, 166], [166, 166], [150, 186], [124, 212], [176, 212], [150, 218], [106, 236], [194, 236], [130, 240], [170, 240]].map(([x, y]) => ci(x, y, 5.5, VIT, 0)).join(''), framfor: pahuvud(orhange()) }), .98, 270),
  farfar: golv + figur(FARFAR, { v: [[92, 176], [76, 196]], h: null, pa: sh('M134 122 L150 168 L166 122Z', F.gradde, 6) + st('M150 168 V222', INK, 6) + [186, 204].map((y) => ci(162, y, 4.5, F.sol, 0)).join(''),
    framfor: pahuvud(sh('M-60 -14 C-78 -16 -82 8 -72 20 Q-62 18 -62 6Z M60 -14 C78 -16 82 8 72 20 Q62 18 62 6Z', GRA, 7) + sh('M-68 -26 C-84 -66 -40 -86 6 -84 C54 -82 82 -60 70 -26Z', F.bark) + sh('M-74 -24 Q0 -44 74 -24 Q80 -10 60 -12 Q0 -26 -60 -12 Q-80 -10 -74 -24Z', F.brun)) }) + K.arm(FARFAR, [181, 146], [212, 172], [222, 196]) + ror('M222 270 V206 Q222 186 204 190', F.tra, 8) + grepp(FARFAR, 222, 200),
  moster: slakt(MOSTER, mamma, { framfor: sh('M116 124 Q150 146 184 124 Q190 142 172 148 L176 186 H156 L152 150 Q122 148 116 124Z', F.rod, 7) }, '', 1),
  faster: slakt(FASTER, pappa, { klanning: true, framfor: pahuvud(orhange(38)) }, afro(150), .92),
  morbror: slakt(MORBROR, mamma, { pa: rander(F.sjo) }),
  farbror: slakt(FARBROR, pappa, { framfor: pahuvud(platt + mustasch(FARBROR.hair)) }),
  kusin: (p) => { const k = van(p); return golv + blek(vuxen(MOSTER, 90, .97, () => ({ blick: 4 })) + vuxen(mamma, 210, .97, () => ({ blick: -4 })))
    + barn(k, 84, .62, (q) => ({ face: 'skrattar', blick: 6, h: [q(118, 238), q(134, 226)] })) + barn(p, 216, .62, (q) => ({ face: 'skrattar', blick: -6, v: [q(182, 238), q(166, 226)] })) + kloss(150, 276, F.sjo, 34) + kloss(150, 242, F.sol, 34); },
  granne: (p) => golv + hus(10, inte(p, F.sjo, F.ros), F.rod) + hus(154, inte(p, F.sol, F.ros), F.tall) + ifonster(28, 128, p, 1) + ifonster(172, 128, { ...gast, shirt: inte(p, F.lila, F.rod) }, -1),
  dagisfroken: (p) => { const b = van(p), ung = (c, x) => barn({ ...c, shirt: c.shirt === F.sol ? F.rod : c.shirt }, x, .62, (q) => ({ face: 'skrattar', pa: vast(false), ...(x < 150 ? { h: [q(88, 212), q(100, 200)], blick: 5 } : { v: [q(212, 212), q(200, 200)], blick: -5 }) }));
    return golv + ung(p, 56) + ung(b, 244) + vuxen(FROKEN, 150, .97, () => ({ face: 'skrattar', pa: vast(), v: [[104, 176], [100, 200]], h: [[196, 176], [200, 200]] })); },
  bibliotekarie: (p) => rr(14, 14, 272, 180, 10, F.tra) + rr(27, 27, 246, 160, 4, F.brun, 6) + bocker(32, 92, RAD) + bocker(32, 176, [...RAD].reverse()) + ror('M26 98 H274', F.tra, 5) + golv
    + figur(BIB, { x: 92, hals: [92, 156], hoft: [92, 230], huvud: [92, 102], vb: null, hb: null, blick: 6, v: [[46, 190], [56, 212]], h: null }) + rr(24, 214, 142, 62, 6, F.ljus) + rr(14, 202, 162, 20, 8, F.tra)
    + barn(p, 240, .7, () => ({ face: 'skrattar', blick: -7, v: null })) + at(172, 168, 1, rr(-21, -27, 42, 54, 5, F.sol) + st('M-10 -25 V25', INK, 5), 8) + K.arm(BIB, [119, 170], [128, 200], [154, 180]) + armen(p, 240, .7, [221, 209], [206, 222], [190, 188]),
  tandskoterska: (p) => inom(golv + tand(46, 58, .6) + ror('M132 12 V26', F.gra, 8) + sh('M98 26 H166 L154 50 H110Z', F.sol) + vuxen(TSK, 228, .96, () => ({ kort: true, blick: -8, v: null, h: [[204, 178], [198, 210]] }))
    + ror('M96 232 V268 M60 272 H132', F.gra, 10) + sh('M24 210 H100 L140 132 Q152 114 168 122 Q180 130 172 148 L134 234 Q128 244 118 244 H24 Q14 242 14 226 Q14 212 24 210Z', F.sjo)
    + figur(p, { hals: [104, 180], hoft: [84, 208], huvud: [116, 130], hs: tofs(p) ? .68 : .76, lut: 12, face: 'oppen', blick: 5, vb: [[62, 198], [40, 200]], hb: [[66, 206], [46, 206]], tar: [-1, -1], v: [[74, 198], [84, 214]], h: null })
    + ror('M166 174 L136 158', F.stal, 4) + ci(126, 153, 7, F.is, 5) + K.arm(TSK, [202, 158], [194, 200], [164, 178], { kort: true }), .96, 290),
  barnmorska: (p) => golv + blek(rr(12, 110, 22, 168, 10, F.tra) + rr(30, 128, 60, 92, 24, VIT) + figur({ ...mamma, shirt: F.rosa }, { hals: [92, 172], hoft: [92, 220], huvud: [82, 116], blick: 7, lut: 3, vb: null, hb: null, v: null, h: null }) + K.tacke(F.sjo, 50)
      + rr(20, 224, 200, 28, 10, F.tra) + K.arm({ ...mamma, shirt: F.rosa }, [114, 186], [120, 220], [138, 212]))
    + vuxen(BM, 222, .96, () => ({ blick: -7, face: 'skrattar', v: null, h: null, framfor: pahuvud(sh('M-68 -12 C-84 -60 -50 -90 0 -90 C50 -90 84 -60 68 -12 Q0 -40 -68 -12Z', F.is)) }))
    + ror('M202 142 C200 168 214 172 214 186 M240 142 C242 158 234 168 228 176', F.rav, 5)
    + at(176, 192, 1, sh('M-34 -8 C-36 30 -8 40 26 34 C52 28 60 4 46 -14Z', F.gradde) + huvud(-10, -12, { skin: LJUS, har: 'inget' }, 'sover', { s: .56, lut: -14 })) + K.arm(BM, [248, 156], [262, 206], [206, 218]),
  elev: (p) => tavla(16, 14, 268, 132) + kritblomma(242, 56) + K.golv(280, 14, 286) + figur(p, { hals: [150, 158], huvud: [150, 98], hoft: [150, 214], vb: null, hb: null, v: null, h: null, face: 'glad' }) + ror('M44 262 V276 M256 262 V276', F.gra, 9)
    + sh('M54 190 H246 L286 254 Q288 268 274 268 H26 Q12 268 14 254Z', F.tra) + K.bok(142, 224, .86, F.sjo) + K.arm(p, [123, 172], [66, 194], [84, 224]) + ror('M200 230 L224 192', F.sol, 7) + K.arm(p, [177, 172], [238, 192], [212, 214]),

  park: sh('M16 194 Q16 182 28 182 H272 Q284 182 284 194 V270 Q284 284 270 284 H30 Q16 284 16 270Z', F.blad) + sh('M34 284 Q90 236 190 232 Q250 228 258 184 H282 V214 Q270 264 196 268 Q150 270 128 284Z', F.ljus, 7) + K.trad(228, 196, .78) + K.trad(92, 214, 1.12)
    + bank(198, 236) + blomma(44, 230, F.rod) + blomma(262, 246, F.sjo),
  restaurang: (p) => golv + vuxen(KYPARE, 226, .96, (q) => ({ blick: -7, face: 'skrattar', v: null, h: [q(268, 178), q(256, 204)], pa: sh('M118 128 C106 146 104 196 106 214 H194 C196 196 194 146 182 128 L164 122 L150 164 L136 122Z', F.natt) + sh('M150 132 L128 122 V144Z M150 132 L172 122 V144Z', F.rod, 5) }))
    + barn(p, 74, .84, (q) => ({ hals: q(74, 174), hoft: q(74, 226), face: 'skrattar', blick: 7, vb: null, hb: null, v: [q(34, 200), q(40, 214)], h: [q(106, 200), q(104, 214)] }))
    + sh('M14 212 H190 L198 266 q-15 12 -30 0 q-15 12 -31 0 q-15 12 -31 0 q-15 12 -31 0 q-15 12 -31 0 q-15 12 -31 0Z', F.rod) + ror('M40 274 V276 M168 274 V276', F.tra, 6) + rr(10, 204, 186, 14, 7, VIT) + K.glas(38, 176, F.sjo, .7)
    + at(156, 186, 1, sh('M-28 -4 Q-24 -28 0 -28 Q24 -28 28 -4Z', F.sol, 7) + st('M-14 -10 Q-10 -18 0 -16', F.orange, 5) + sh('M-18 -20 Q-16 -36 0 -36 Q18 -36 18 -20 Q10 -12 2 -20 Q-8 -12 -18 -20Z', F.rod, 6) + sh('M-44 -6 H44 Q38 10 20 10 H-20 Q-38 10 -44 -6Z', VIT)) + K.arm(KYPARE, [200, 158], [198, 206], [196, 188]),
  forskoa: (p) => { const b = van(p); return golv + rr(24, 108, 252, 168, 6, F.sol) + sh('M8 116 L58 34 H242 L292 116Z', F.tall) + rr(110, 126, 80, 150, 6, F.gradde) + K.hjarta(150, 68, .9, F.rod) + K.fonster(38, 134, 52, 48) + K.fonster(210, 134, 52, 48)
    + kloss(108, 276, F.sjo, 28) + kloss(108, 248, F.rod, 28) + kloss(194, 276, F.lila, 28) + vuxen(FROKEN, 150, .64, () => ({ face: 'skrattar' })) + at(tofs(p) ? 66 : 54, 208, .62, liten(p, 0, -10, { blick: 5, hs: tofs(p) ? .8 : 1 })) + at(246, 208, .62, liten(b, 0, -10, { blick: -5 })); },
  bondgard: golv + sh('M18 276 V100 Q18 62 46 62 Q74 62 74 100 V276Z', F.stal) + st('M22 104 H70 M22 150 H70 M22 196 H70', INK, 6) + lada(152, 276) + at(120, 114, .6, DJUR.ko),
  bio: (p) => sh(RAM, F.natt) + rr(44, 34, 212, 126, 8, F.is) + fl('M48 122 Q92 86 134 118 Q182 80 252 120 V156 H48Z', F.blad) + st('M48 122 Q92 86 134 118 Q182 80 252 120', INK, 6) + ci(84, 68, 14, F.sol, 6) + rr(44, 34, 212, 126, 8, 'none')
    + sh('M20 28 H52 Q56 100 38 172 H20Z', F.rod) + sh('M280 28 H248 Q244 100 262 172 H280Z', F.rod) + rr(18, 18, 264, 22, 4, F.rod) + at(92, 196, .74, nacke(0, 0, p)) + at(212, 196, .74, nacke(0, 0, van(p))) + rr(40, 224, 104, 58, 20, F.rod) + rr(160, 224, 104, 58, 20, F.rod)
    + popp(132, 186, .8) + popp(152, 176, .9, 40) + popp(172, 188, .8, 80) + sh('M122 196 H182 L174 258 H130Z', VIT) + fl('M138 200 H149 L150 254 H142Z M160 200 H171 L167 254 H158Z', F.rod) + st('M122 196 H182 L174 258 H130Z') + st(RAM),
  kok: rum(
    rr(24, 66, 78, 200, 10, F.stal) + st('M28 134 H98 M86 92 V116 M86 152 V186', INK, 7)
    + rr(104, 186, 90, 80, 4, F.sjo) + rr(192, 186, 84, 80, 6, VIT) + rr(204, 214, 60, 38, 7, F.natt, 6) + [212, 234, 256].map((x) => ci(x, 201, 4.5, INK, 0)).join('') + st('M149 206 V262 M138 224 V236 M160 224 V236', INK, 6) + rr(100, 172, 180, 18, 6, F.tra)
    + kran(128, 170) + sh('M204 134 H264 V158 Q264 170 252 170 H216 Q204 170 204 158Z', F.rod) + ror('M200 132 H268', F.gra, 5) + st('M234 130 V122', INK, 8) + rr(114, 40, 74, 64, 6, F.sjo) + st('M151 42 V102 M141 78 V88 M161 78 V88', INK, 6) + sh('M220 30 H248 V56 L270 84 H198 L220 56Z', F.stal, 7)),
  badrum: rum(st('M20 76 H280 M20 126 H280 M20 176 H280 M70 20 V224 M120 20 V224 M170 20 V224 M220 20 V224', VIT, 5)
    + at(58, 0, 1, rr(-24, 138, 48, 48, 7, VIT) + rr(-29, 132, 58, 14, 6, VIT, 7) + sh('M-28 206 C-28 232 -16 236 -16 256 H16 C16 236 28 232 28 206Z', VIT) + el(0, 204, 32, 13, VIT) + el(0, 205, 19, 6, F.sjo, 5))
    + ci(138, 88, 34, F.stal) + st('M122 82 L136 68 M128 98 L150 76', VIT, 7) + kran(126, 168) + sh('M98 170 H178 Q176 204 148 206 V260 H128 V206 Q100 204 98 170Z', VIT)
    + rr(198, 232, 78, 32, 8, VIT) + ror('M264 230 V52 H234', F.stal, 6) + sh('M212 66 Q214 48 234 48 Q254 48 256 66Z', F.stal, 7) + st('M218 82 L214 100 M234 82 V102 M250 82 L254 100 M214 124 L211 142 M234 126 V146 M253 124 L257 142 M210 166 L208 184 M234 170 V190 M256 166 L259 184', F.sjo, 7), F.is, F.stal),
  sovrum: rum(K.fonster(52, 40, 76, 78, F.natt) + at(108, 62, .4, K.mane(0, 0, 1)) + sh('M36 34 H62 Q62 84 40 126 H36Z M144 34 H118 Q118 84 140 126 H144Z', F.rod, 7) + el(146, 262, 110, 13, F.ros, 7)
    + rr(222, 190, 50, 56, 6, F.tra) + ci(247, 214, 4, INK, 0) + ror('M247 180 V160', F.tra, 6) + sh('M234 118 H260 L274 158 H220Z', F.sol)
    + rr(28, 140, 18, 116, 8, F.tra) + rr(46, 172, 62, 38, 16, VIT) + sh('M92 216 Q92 176 120 174 H182 Q200 176 198 216Z', F.sjo) + rr(196, 182, 18, 74, 8, F.tra) + rr(34, 210, 174, 24, 8, F.tra)),
  klassrum: rum(tavla(42, 26, 176, 108) + at(184, 62, .85, kritblomma(0, 0)) + K.klocka(248, 56, 19) + rr(116, 156, 68, 40, 4, F.bark) + rr(104, 144, 92, 16, 6, F.bark) + skolbank(80, 214, .95) + skolbank(220, 214, .95), F.gradde, F.ljus, 176),
};
