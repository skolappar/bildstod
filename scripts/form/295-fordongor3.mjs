// What vehicles do, the third part (248-fordongor1.mjs, 272-fordongor2.mjs): sentences with a train, a car, an aeroplane … Each vehicle large and side on, caught
// in the middle of what happens; the same train, aeroplane and car in every picture, so that only what happens differs. No text, no arrows; nobody is hurt.
import * as K from './kit.mjs';
import { barn, armen, palm, pek, hand, nh, tofs, inom } from './delar.mjs';
import { fg, arma, lem, le, stor } from './225-lek3.mjs';
import { B as B9 } from './9-fordon-fest.mjs';
import { B as B8 } from './8-saker.mjs';
const { INK, F, BARN, VUXEN, st, sh, fl, el, ci, rr, ror, at, arm, figur, huvud } = K, VIT = '#fff';

// ---- parts, as in 272-fordongor2.mjs
const hjul = (x, y, r = 32, nav = F.stal) => ci(x, y, r, INK, 0) + ci(x, y, r * .46, nav, 0);
const ruta = (x, y, w, h, r = 10) => rr(x, y, w, h, r, F.is, 7);
const glas = (d) => sh(d, F.is, 7);
const lykta = (x, y) => el(x, y, 7, 11, F.sol, 6);
const linje = (i, k) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`);
const lit = (i, s, x, y, { ax = 150, ay = 250, w = .85, r = 0 } = {}) => at(x, y, 1, `<g transform="scale(${s}) translate(${-ax} ${-ay})">${linje(i, w / s)}</g>`, r);   // a drawing made small: its point ax, ay lands on x, y
let nr = 0;
const klipp = (d, i) => { const n = `f95${nr++}`; return `<clipPath id="${n}"><path d="${d}"/></clipPath><g clip-path="url(#${n})">${i}</g>`; };
const RAM = 'M36 10 H264 Q290 10 290 36 V264 Q290 290 264 290 H36 Q10 290 10 264 V36 Q10 10 36 10Z';
const tavla = (bg, i) => klipp(RAM, fl(RAM, bg) + i) + st(RAM);                                           // a framed picture; nothing runs over the frame
const vag = (y, x1 = 0, x2 = 300, n = 6, h = 18, c = F.sjo) => { const b = (x2 - x1) / n; return sh(`M${x1} ${y} ` + Array.from({ length: n }, () => `q${b / 2} ${-h} ${b} 0`).join(' ') + ` V310 H${x1}Z`, c); };
const krus = (x, y) => st(`M${x} ${y} q10 -9 20 0 t20 0`, VIT, 6);
const V = (o) => ({ ...VUXEN.mamma, ...o });
const FOR = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.sjo, har: 'lugg' }), KVINNA = V({ skin: '#f4c9a0', hair: '#7a4322', shirt: F.tall, har: 'page' }), BONDE = V({ skin: '#f4c9a0', hair: '#7a4322', shirt: F.rod, har: 'lugg' });
const sitter = (p, x, y, s, o = {}) => at(x, y, s, linje(figur(p, { x: 0, hals: [0, 54], huvud: [0, 0], hoft: [0, 100], vb: null, hb: null, v: null, h: null, face: 'glad', blick: 7, ...o }), Math.max(1, .72 / s)));
const stralar = (x, y, r1, r2, v, c, w = 8) => st(v.map((g) => { const a = g * Math.PI / 180; return `M${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)} L${(x + Math.cos(a) * r2).toFixed(1)} ${(y + Math.sin(a) * r2).toFixed(1)}`; }).join(' '), c, w);
const puffar = (l, c = F.stal, w = 7) => l.map(([x, y, r]) => ci(x, y, r, c, w)).join('') + l.map(([x, y, r]) => ci(x, y, r - w / 2 + .5, c, 0)).join('');   // balls that melt together
const fartg = (d, c = INK) => st(d, c, 7);
const gata = (y = 250) => fl(`M0 ${y} H300 V300 H0Z`, F.gra) + st(`M0 ${y} H300`, INK, 7);

// the car of the bank, and the same with a higher roof so that whoever drives is seen; the wheels stand on y 250
const KAROSS = 'M34 212 Q18 212 18 194 V170 Q18 144 46 140 L72 136 Q88 78 130 76 H172 Q212 78 232 136 Q282 142 282 176 V194 Q282 212 266 212Z';
const bilen = (c, band = '') => sh(KAROSS, c) + band + st(KAROSS) + glas('M92 136 Q102 98 130 97 H142 V136Z') + glas('M162 97 H170 Q198 99 211 136 H162Z') + st('M164 158 H182', INK, 6) + lykta(278, 172) + hjul(80, 214, 36) + hjul(220, 214, 36);
const bil = (c, q, o = {}, fram = hjul(220, 214, 36)) => { const d = 'M34 212 Q18 212 18 194 V170 Q18 144 46 140 L62 136 Q78 48 128 46 H176 Q220 50 238 136 Q282 142 282 176 V194 Q282 212 266 212Z', g = 'M82 138 Q96 66 130 66 H174 Q204 70 218 138Z';
  return sh(d, c) + fl(g, F.is) + sitter(q, 150, 104, .52, o) + fl('M70 138 H230 V168 H70Z', c) + st(g, INK, 7) + st('M150 158 H172', INK, 6) + lykta(278, 172) + hjul(80, 214, 36) + fram; };
// the train without its rails and smoke: the wheels stand on y 247, from x 18 to 290
const TAG = B9.tag.replace(/^<path[^>]*><path[^>]*>/, '').replace(K.moln(204, 44, .8), '').replace(ci(246, 64, 11, '#fff'), '');
const spar = (y, x1 = 0, x2 = 300) => st(`M${x1} ${y} H${x2}`, INK, 8) + st(Array.from({ length: Math.ceil((x2 - x1) / 44) }, (_, i) => `M${x1 + 20 + i * 44} ${y + 4} V${y + 14}`).join(' '), INK, 11);
// a child on a platform, the slab under its feet
const plattform = (x1, x2, y) => sh(`M${x1} ${y} H${x2} V310 H${x1}Z`, F.stal) + fl(`M${x1 + 4} ${y + 8} H${x2 - 4} V${y + 18} H${x1 + 4}Z`, F.sol);

// the aeroplane from the side, the wheels on y 250, the door behind the wing
const flygplan = (dorr = '') => sh('M36 150 L14 72 Q12 60 24 60 H50 Q60 60 64 70 L98 144Z', F.rod) + ror('M170 196 V232 M240 194 V234', F.gra, 7) + sh('M18 160 Q14 140 44 138 H212 Q272 140 288 176 Q288 202 234 204 H100 Q42 200 18 160Z', VIT) + glas('M232 148 Q258 152 270 170 H238 Q230 168 230 160Z') + [126, 152, 178, 204].map((x) => ci(x, 164, 8, F.is, 6)).join('') + dorr
  + sh('M136 184 L92 232 Q88 242 98 242 H124 Q132 242 138 234 L194 184Z', F.rod) + hjul(170, 236, 15) + hjul(240, 238, 12);
const torn = at(0, 0, 1, sh('M206 150 L214 76 H246 L254 150Z', F.gradde) + rr(202, 18, 56, 14, 6, F.rod) + st('M230 16 V8', INK, 7) + sh('M184 34 H276 L262 78 H198Z', F.is) + st('M216 36 L220 76 M244 36 L240 76', INK, 6));

// faces in a crowded window: [x, y, scale, who]
const folk = [...Object.values(BARN), { ...VUXEN.pappa }, VUXEN.mormor, V({ skin: '#f8d3b0', hair: '#c4622d', har: 'page' }), V({ skin: '#9a5f3a', hair: '#2a1a14', har: 'knut' })];
const ansikte = (q, x, y, s, f = 'lugn', o = {}) => at(x, y, s, linje(huvud(0, 0, q.har === 'tofsar' ? { ...q, har: 'lang' } : q, f, o), .72 / s));

// a car from in front, the wheels on y 0, 176 wide; somebody at the wheel
const framifran = (c, q, f = 'lugn') => rr(-78, -26, 32, 26, 7, INK, 0) + rr(46, -26, 32, 26, 7, INK, 0) + sh('M-56 -78 Q-50 -134 -36 -134 H36 Q50 -134 56 -78Z', c) + fl('M-42 -80 Q-36 -121 -28 -121 H28 Q36 -121 42 -80Z', F.is) + klipp('M-42 -80 Q-36 -121 -28 -121 H28 Q36 -121 42 -80Z', ansikte(q, 0, -90, .4, f)) + st('M-42 -80 Q-36 -121 -28 -121 H28 Q36 -121 42 -80Z', INK, 6)
  + rr(-84, -80, 168, 60, 20, c) + ci(-58, -54, 13, F.gradde, 6) + ci(58, -54, 13, F.gradde, 6) + rr(-30, -58, 60, 12, 6, F.natt, 5) + rr(-88, -34, 176, 16, 8, F.stal, 6);
const bakbil = rr(-41, -20, 20, 20, 5, INK, 0) + rr(21, -20, 20, 20, 5, INK, 0) + sh('M-45 -10 V-40 Q-45 -52 -36 -56 L-27 -86 Q-25 -92 -17 -92 H17 Q25 -92 27 -86 L36 -56 Q45 -52 45 -40 V-10Z', F.sjo) + sh('M-27 -56 L-19 -80 H19 L27 -56Z', F.is, 6) + rr(-38, -44, 17, 14, 3, F.rod, 5) + rr(21, -44, 17, 14, 3, F.rod, 5) + rr(-15, -30, 30, 12, 2, VIT, 5);   // from behind, as in 248
const hjalm = sh('M-70 -26 C-76 -72 -42 -98 0 -98 C42 -98 76 -72 70 -26Z', F.rod) + st('M0 -96 V-76', INK, 6) + rr(-82, -36, 164, 20, 10, F.rod) + sh('M-17 -70 H17 V-52 Q17 -38 0 -32 Q-17 -38 -17 -52Z', F.sol, 6);   // as in 234-yrkengor1
const keps = sh('M-68 -22 C-72 -78 -34 -96 0 -96 C34 -96 72 -78 68 -22Z', F.natt) + sh('M-70 -30 Q0 -48 70 -30 Q74 -14 60 -12 Q0 -26 -60 -12 Q-74 -14 -70 -30Z', INK, 4);
const flack = (d) => fl(d, F.brun);                                                                        // mud

const alla = {
  // the engine in front, on its way in from the left; the child on the platform points at it
  taget_kommer: (p) => { const s = .56, x = tofs(p) ? 240 : 248; return tavla(F.is, spar(238) + puffar([[118, 66, 15], [90, 50, 21], [52, 44, 25], [12, 42, 28]], VIT) + lit(TAG, .92, 174, 236, { ax: 290, ay: 247 }) + plattform(204, 310, 226))
    + at(0, -44, 1, barn(p, x, s, (q) => ({ blick: -9, face: 'skrattar', v: null })) + armen(p, x, s, [x - 15, 222], [x - 26, 226], [x - 36, 214], { handen: false }) + at(x - 37, 213, .72, pek(p, 0, 0, 200, 32))); },
  // the same train, now its last carriage nearest; the smoke lies behind it, the child waves
  taget_aker_ivag: (p) => { const s = .6, x = tofs(p) ? 64 : 56; return tavla(F.is, spar(238) + puffar([[262, 74, 13], [236, 62, 17], [204, 56, 19], [168, 56, 17]], VIT) + lit(TAG, .74, 124, 236, { ax: 18, ay: 247 }) + plattform(-10, 108, 226)) + fartg('M116 158 H96 M116 182 H88 M116 206 H98')
    + at(0, -44, 1, barn(p, x, s, () => ({ blick: 9, face: 'glad', h: null })) + armen(p, x, s, [x + 17, 218], [x + 44, 212], [x + 50, 184], { handen: false }) + palm(p, x + 50, 184, .4, 12, -1)); },
  // no smoke and no strokes: the train stands still with its door open, close to the edge
  taget_star_vid_perrongen: tavla(F.is, ror('M34 52 V230 M268 52 V230', F.gra, 9) + rr(-10, 24, 320, 28, 0, F.rod) + lit(TAG, .92, 152, 240, { ax: 154, ay: 247 }) + rr(58, 128, 34, 88, 5, F.natt, 7) + plattform(-10, 310, 222)),
  // over the arches, water under them
  taget_kor_over_bron: tavla(F.is, puffar([[196, 40, 11], [172, 34, 15], [140, 32, 18], [104, 34, 16]], VIT) + lit(TAG, .8, 158, 164, { ax: 154, ay: 247 }) + fartg('M18 84 H40 M16 110 H34') + sh('M-10 168 H310 V310 H-10Z', F.gra) + [-2, 98, 198].map((x) => sh(`M${x + 10} 310 V242 Q${x + 10} 200 ${x + 52} 200 Q${x + 94} 200 ${x + 94} 242 V310Z`, F.is)).join('') + rr(-10, 164, 320, 20, 0, F.stal) + vag(256, 0, 300, 6, 14) + krus(38, 276) + krus(136, 276) + krus(236, 276)),

  // the bin upside down over the back of the lorry, its lid open, the rubbish falls in
  sopbilen_tommer_soptunnan: K.golv(282, 8, 292) + rr(112, 216, 168, 22, 8, F.gra) + sh('M150 108 H198 Q212 108 212 122 V224 H98 L92 182 H150Z', F.blad) + sh('M150 108 V178 L60 160 L76 178 L98 224 H150Z', F.gra) + sh('M216 228 V140 Q216 124 232 124 H254 Q268 124 273 138 L282 170 Q294 174 294 190 V216 Q294 228 282 228Z', F.rav) + glas('M230 142 H250 Q256 142 259 150 L266 172 H230Z') + lykta(290, 202) + hjul(136, 244, 34) + hjul(248, 244, 34)
    + at(96, 124, 1, sh('M-18 -6 Q-20 -22 -4 -22 Q12 -26 18 -10 Q26 8 8 16 Q-14 18 -18 -6Z', VIT, 6) + st('M-6 -8 L4 -2 L-2 6 M8 -12 L12 0', INK, 4.5)) + at(128, 134, 1, sh('M0 -18 L-4 -26 H6 L4 -16 Q8 6 24 12 Q12 18 2 6 Q0 20 -10 24 Q-10 8 -8 0 Q-16 8 -26 6 Q-14 -2 0 -18Z', F.sol, 6)) + at(124, 92, 1, rr(-9, -14, 18, 28, 4, F.rod, 6) + st('M-6 -4 H6', INK, 4)) + sh('M56 158 Q92 176 150 172 V184 H78 Z', F.gra, 0).replace(/stroke="[^"]*"/, '') + st('M58 160 L150 180', INK, 8)
    + ror('M112 202 L46 96', F.stal, 8) + at(74, 68, 1.12, sh('M-26 -30 H26 L20 34 Q19 42 10 42 H-10 Q-19 42 -20 34Z', F.tall, 7) + st('M-10 -14 V24 M10 -14 V24', INK, 5) + ci(-20, 40, 9, INK, 0) + sh('M-28 -30 Q-48 -34 -50 -58 L-38 -60 Q-32 -44 -24 -42Z', F.tall, 6), 146) + fartg('M130 26 Q144 34 150 48 M150 14 Q166 24 174 42'),
  // the ground cut open: the bucket is down in the hole, full of earth
  gravskopan_graver: sh('M8 200 H172 Q176 268 226 268 Q268 266 270 200 H292 V274 Q292 290 276 290 H24 Q8 290 8 274Z', F.brun) + [[40, 236], [92, 262], [140, 232], [60, 270], [280, 246], [128, 272]].map(([x, y]) => el(x, y, 8, 6, F.tra, 0)).join('')
    + ror('M104 116 L160 36', F.sol, 24) + ror('M160 36 L240 104', F.sol, 19) + ror('M236 100 L226 184', F.sol, 15) + ci(160, 36, 9, F.stal, 6) + ci(238, 102, 8, F.stal, 6) + rr(14, 152, 146, 48, 24, INK) + [40, 72, 104, 134].map((x) => ci(x, 176, 12, F.stal, 0)).join('') + sh('M14 146 V100 Q14 86 28 86 H84 V146Z', F.sol) + st('M30 106 H60 M30 122 H60', INK, 6)
    + rr(68, 20, 78, 126, 14, F.sol) + fl('M82 34 H132 V96 H82Z', F.is) + sitter(BONDE, 107, 72, .42) + fl('M82 96 H132 V120 H82Z', F.sol) + rr(82, 34, 50, 62, 6, 'none', 7)
    + sh('M190 214 Q194 184 214 190 Q230 176 244 196 Q256 198 254 214Z', F.tra) + st('M188 210 L172 220 M192 230 L176 240 M202 246 L190 258', INK, 11) + sh('M184 206 H256 Q262 262 222 262 Q190 256 184 206Z', F.gra) + ci(226, 186, 9, F.stal, 6) + [[186, 170, 8], [170, 186, 6], [268, 178, 8], [280, 160, 6]].map(([x, y, r]) => ci(x, y, r, F.brun, 5)).join(''),
  // halfway up; the wall and the window above him
  brandmannen_klattrar_pa_stegen: (() => { const q = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.natt, pants: F.natt, har: 'lugg' }), s = .86, o = { cx: 96, s, hals: [108, 152], hoft: [96, 212] }, L = (y) => 112 + (284 - y) * .27;
    return rr(184, 8, 108, 272, 5, F.ros) + st('M200 158 H226 M250 180 H276 M244 224 H272 M206 254 H232 M252 146 H278 M262 262 H280', F.rod, 6) + rr(214, 34, 58, 82, 6, F.is) + st('M243 34 V116 M214 74 H272', INK, 7) + rr(206, 112, 74, 14, 5, F.stal, 7) + K.golv(280, 8, 292)
      + ror('M110 282 L178 24 M176 282 L240 24', F.stal, 12) + ror([262, 224, 186, 148, 110, 72, 40].map((y) => `M${L(y) + 2} ${y} H${L(y) + 64}`).join(' '), F.stal, 7)
      + lem(q, s, [110, 212], [154, 190], [152, 214]) + fg(q, { ...o, vb: null, hb: null, v: null, h: null, blick: 7, lut: 5, face: 'glad', pa: st('M112 200 H188', F.sol, 11) + st('M150 128 V200', F.sol, 6), hatt: hjalm }) + lem(q, s, [88, 214], [102, 244], [130, 252]) + arma(q, o, 1, [156, 156], [180, 100]) + arma(q, o, -1, [104, 202], [144, 176]); })(),
  // the stretcher is on its way to the open back of the ambulance
  ambulansen_hamtar_nagon: (() => { const A = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.sol, pants: F.tall, har: 'krull' }), P = V({ skin: '#f4c9a0', hair: '#e3e1dd', shirt: F.lila, har: 'knut', glasogon: true }), s = .68, x = 52;
    return K.golv(282, 8, 292) + lit(B9.ambulans, .84, 298, 240, { ax: 284, ay: 254 }) + fg(A, { cx: x, s, v: null, h: null, face: 'glad', blick: 8, pa: st('M114 176 H186', F.tall, 11) + st('M114 192 H186', VIT, 6) })
      + rr(98, 184, 56, 28, 14, VIT) + sh('M138 214 Q140 180 164 178 H234 Q256 182 256 214Z', F.rod) + ansikte(P, 124, 182, .38, 'glad') + rr(70, 208, 194, 16, 7, F.rav) + ror('M100 226 L222 262 M230 226 L112 262', F.stal, 6) + ror('M94 262 H240', F.stal, 6) + hjul(108, 272, 13) + hjul(226, 272, 13)
      + armen(A, x, s, [x - 21, 186], [x - 24, 206], [x + 10, 214]) + armen(A, x, s, [x + 21, 186], [x + 34, 200], [x + 22, 214]); })(),

  // the wheels in the middle of the puddle, the water flies up on both sides
  bilen_kor_genom_vattenpolen: (() => { const plask = sh('M112 268 Q60 270 34 236 Q18 212 16 176 Q30 200 44 202 Q36 168 44 134 Q58 172 70 184 Q74 158 88 144 Q88 190 104 214 Q116 236 124 258Z', F.sjo) + st('M50 222 Q64 244 90 252 M72 210 Q80 226 94 234', VIT, 7);
    return tavla(F.is, gata(232) + lit(bil(F.rod, FOR, { face: 'skrattar' }), .82, 150, 256) + sh('M14 268 Q20 250 70 252 H232 Q280 250 288 268 Q280 284 210 281 H90 Q22 284 14 268Z', F.sjo) + st('M132 266 H170', VIT, 7) + plask + K.spegla(plask) + [[26, 142, -14], [66, 110, -8], [102, 118, -4], [274, 142, 14], [234, 110, 8], [198, 118, 4]].map(([x, y, r], i) => (i % 3 === 2 ? '' : at(x, y, 1, K.droppe(0, 0, 1), r))).join('')); })(),
  // a nail in the front wheel: it is flat, the air rushes out, the nose hangs
  bilen_far_punktering: K.golv(280, 8, 292) + `<g transform="translate(-4 24) rotate(7 80 250)">` + bil(F.rod, FOR, { face: 'forvanad', blick: 6 }, '') + '</g>' + at(204, 238, 1, ci(0, -4, 34, INK, 0) + sh('M-28 10 Q-56 16 -56 28 Q-56 38 -42 38 H42 Q56 38 56 28 Q56 16 28 10Z', INK, 4) + st('M-38 27 H38', F.gra, 5) + ci(0, -4, 17, F.stal, 0)) + at(262, 246, 1, ror('M-12 0 H18', F.stal, 5) + ror('M20 -11 V11', F.stal, 6), 16) + st('M150 250 H120 M152 264 H112 M150 236 L128 224', INK, 7),
  // mud over the doors and the panes, drops of it running down
  bilen_ar_smutsig: at(0, 12, 1, sh(KAROSS, F.rod) + glas('M92 136 Q102 98 130 97 H142 V136Z') + glas('M162 97 H170 Q198 99 211 136 H162Z') + klipp(KAROSS, [[52, 158, 20], [40, 188, 24], [112, 162, 22], [138, 176, 16], [186, 178, 25], [212, 158, 16], [260, 150, 15], [264, 196, 20], [118, 86, 14], [190, 104, 17], [84, 132, 13], [150, 206, 22]].map(([x, y, r]) => flack(`M${x - r} ${y} q${r * .1} ${-r * .9} ${r * .8} ${-r * .8} q${r * .9} ${-r * .3} ${r * 1.1} ${r * .6} q${r * .4} ${r * .9} ${-r * .6} ${r} q${-r * 1.2} ${r * .5} ${-r * 1.3} ${-r * .8}Z`)).join('')
      + st('M46 196 V212 M112 174 V198 M132 182 V196 M184 190 V210 M200 186 V200 M214 166 V184 M262 158 V172 M186 112 V130 M196 114 V126 M118 92 V112', F.brun, 9)) + st(KAROSS) + st('M92 136 Q102 98 130 97 H142 V136Z M162 97 H170 Q198 99 211 136 H162Z', INK, 7) + lykta(278, 172) + hjul(80, 214, 36) + hjul(220, 214, 36) + [[80, 214], [220, 214]].map(([x, y]) => st(`M${x - 26} ${y + 10} A28 28 0 0 1 ${x - 6} ${y - 26} M${x + 10} ${y - 25} A28 28 0 0 1 ${x + 27} ${y + 4}`, F.brun, 11)).join('')
    + sh('M20 254 Q30 240 62 246 Q104 238 150 246 Q206 238 240 246 Q276 240 284 256 Q272 268 150 266 Q28 268 20 254Z', F.brun) + [[14, 126, 7], [26, 108, 5], [288, 128, 6]].map(([x, y, r]) => ci(x, y, r, F.brun, 5)).join('')),
  // night, the lamps light up the road ahead
  bilen_kor_i_morkret: tavla(F.natt, K.mane(238, 62, .8) + [[40, 48, 5], [92, 30, 4], [140, 62, 5], [186, 34, 4], [62, 92, 4], [270, 116, 4]].map(([x, y, r]) => ci(x, y, r, F.sol, 0)).join('') + fl('M0 244 H300 V300 H0Z', F.gra) + st('M0 244 H300', INK, 7) + st('M20 272 H62 M96 272 H138 M172 272 H214 M248 272 H300', VIT, 8) + fl('M194 194 L310 146 V262 H214Z', F.sol) + lit(bil(F.rod, FOR), .7, 112, 256)),
  // the nose out in the light, the tail still in there; no arrow, the smoke lies behind
  bilen_kor_ut_ur_garaget: rr(8, 262, 284, 22, 8, F.gra) + sh('M14 262 V70 H168 V262Z', F.natt) + rr(22, 74, 138, 22, 3, F.stal, 6) + sh('M4 72 L91 14 L178 72Z', F.rav) + puffar([[44, 236, 12], [32, 222, 11]], F.stal, 6) + at(0, 0, 1, lit(bil(F.rod, FOR, { face: 'glad' }), .84, 172, 262)) + rr(8, 70, 16, 194, 4, F.gradde, 7) + fartg('M48 122 H76 M42 146 H66 M48 170 H60'),
  // one bumps into the other from behind: a dent, a fallen bumper; both drivers sit safe and look up
  bilarna_krockar: K.golv(262, 6, 294) + at(150, 156, 1, sh('M0 -104 L18 -56 L56 -86 L50 -38 L98 -44 L62 -6 L84 40 H-84 L-62 -6 L-98 -44 L-50 -38 L-56 -86 L-18 -56Z', F.rav) + sh('M0 -58 L12 -28 L36 -42 L30 -12 L52 4 L36 40 H-36 L-52 4 L-30 -12 L-36 -42 L-12 -28Z', F.sol, 6)) + lit(bil(F.sjo, KVINNA, { face: 'forvanad', blick: 0 }), .53, 222, 260, { r: -5, w: .82 }) + lit(bil(F.rod, FOR, { face: 'forvanad', blick: 5 }), .53, 77, 260, { r: 5, w: .82 })
    + st('M146 194 L156 206 L144 216 L156 228 L146 238', INK, 7) + at(152, 256, 1, rr(-20, -5, 40, 11, 5, F.stal, 6), -10),
  // from in front: one close behind the other as far as one can see, and the light is red
  bilarna_star_i_ko: tavla(F.blad, sh('M96 -10 H176 L262 310 H-10 V290Z', F.gra) + [[142, 70, .46, F.sol, folk[3]], [134, 128, .6, F.tall, folk[5]], [124, 196, .78, F.sjo, folk[7]], [110, 284, 1.02, F.rod, FOR]].map(([x, y, s, c, q]) => at(x, y, s, linje(framifran(c, q, 'trott'), .85 / s))).join('') + ror('M252 160 V310', F.gra, 12) + rr(218, 28, 68, 146, 16, F.natt) + ci(252, 56, 18, F.rod, 6) + ci(252, 101, 15, F.gra, 6) + ci(252, 144, 15, F.gra, 6)),
  // seen through every pane: no room for anyone else
  bussen_ar_full: (() => { const inne = 'M22 72 H210 V160 H22Z', dorr = 'M224 72 H280 V226 H224Z', tun = (q, x, y, s, f) => at(x, y, s, linje(huvud(0, 0, q.har === 'tofsar' ? { ...q, har: 'lang' } : q, f), .56 / s)), rad = [folk[4], folk[0], folk[3], folk[1]];
    return rr(6, 38, 288, 200, 32, F.sjo) + klipp(inne, fl(inne, F.is) + [[46, 100, 6], [94, 98, 7], [142, 98, 3], [190, 98, 5]].map(([x, y, i]) => tun(folk[i], x, y, .38, 'lugn')).join('') + rad.map((q, i) => { const x = 40 + i * 51; return sh(`M${x - 26} 180 Q${x - 24} 156 ${x} 156 Q${x + 24} 156 ${x + 26} 180Z`, q.shirt, 6) + tun(q, x, 138, .42, ['ont', 'lugn', 'forvanad', 'lugn'][i]); }).join('')) + rr(20, 70, 192, 92, 10, 'none') + st('M116 72 V160', INK, 8) + fl('M10 180 H214 V196 H10Z', VIT)
      + klipp(dorr, fl(dorr, F.is) + tun(folk[8], 252, 98, .42, 'lugn') + ror('M240 190 V234 M264 190 V234', folk[2].pants, 14) + sh('M226 226 V182 Q230 160 252 160 Q276 160 280 182 V200 H232Z', folk[2].shirt, 7) + tun(folk[2], 252, 146, .44, 'ont')) + rr(222, 70, 60, 158, 8, 'none', 8) + hjul(70, 240, 34) + hjul(178, 240, 34) + K.golv(276, 6, 294); })(),
  // from above at a slant, round the bend: the wheels turned, the indicator on (the box as in sparvagnen_svanger)
  bussen_svanger: (() => { const H = 92, B = 40, K0 = .56, C = [2, 306], R = 218, g3 = (v) => { const a = v * Math.PI / 180; return [C[0] + R * Math.sin(a), C[1] - K0 * R * Math.cos(a)]; };
    const pt = (q) => q.map((v) => v.toFixed(1)).join(' '), poly = (l, c, w) => sh('M' + l.map(pt).join(' L') + 'Z', c, w), [x1, y1] = g3(8), [x2, y2] = g3(66), D = [x2 - x1, (y2 - y1) / K0], L = Math.hypot(...D), v = [-D[1] / L, D[0] / L * K0];
    const g = (t, b, h) => [x1 + (x2 - x1) * t + v[0] * b * B, y1 + (y2 - y1) * t + v[1] * b * B - h * H], sida = (a, b, c, d) => [g(a, 1, c), g(b, 1, c), g(b, 1, d), g(a, 1, d)], nos = (a, b, c, d) => [g(1, a, c), g(1, b, c), g(1, b, d), g(1, a, d)];
    const kant = (r) => `M-20 ${C[1] - K0 * r} H${C[0]} A${r} ${K0 * r} 0 0 1 ${C[0] + r} ${C[1]} V330`, h = (t, r) => { const [a, b] = g(t, 1.02, .03); return at(a, b, 1, el(0, 0, 16, 21, INK, 0) + el(0, 0, 7, 10, F.stal, 0), r); };
    return tavla(F.blad, sh(kant(R + 196) + ' H-20Z', F.gra) + sh(kant(R - 74) + ' H-20Z', F.blad) + st(`M${C[0]} ${C[1] - K0 * 366} A366 ${K0 * 366} 0 0 1 ${C[0] + 366} ${C[1]}`, VIT, 7).replace('stroke-linecap="round"', 'stroke-dasharray="24 20" stroke-linecap="round"')
      + poly(sida(0, 1, 0, 1), F.sjo) + fl('M' + sida(0, 1, .3, .42).map(pt).join(' L') + 'Z', VIT) + st('M' + sida(0, 1, 0, 1).map(pt).join(' L') + 'Z') + [0, 1, 2, 3].map((i) => poly(sida((i + .16) / 4, (i + .86) / 4, .52, .86), F.is, 6)).join('') + poly(nos(1, -1, 0, 1), F.sjo) + poly(nos(.8, -.8, .44, .88), F.is, 6) + [.62, -.62].map((b) => ci(...g(1, b, .22).map((q) => +q.toFixed(1)), 8, F.sol, 5)).join('')
      + poly([g(0, 1, 1), g(1, 1, 1), g(1, -1, 1), g(0, -1, 1)], F.sjo) + h(.2, 12) + h(.8, 30) + st('M246 232 L262 226 M246 248 H264', F.orange, 7)); })(),
  // the driver beside it looks at his watch; nobody has come yet
  taxin_vantar: (() => { const q = { ...VUXEN.pappa, skagg: false, shirt: F.lila, pants: F.natt }, s = .84, x = 230, o = { cx: x, s, hals: [x, 272 - 140 * s] }, rutor = [...Array(17)].map((_, i) => fl(`M${20 + i * 15.6} ${i % 2 ? 158 : 173} h15.6 v15 h-15.6Z`, INK)).join('');
    return K.golv(276, 8, 292) + lit(rr(112, 44, 76, 34, 10, F.gradde) + bilen(F.sol, fl('M20 158 H280 V188 H20Z', VIT) + rutor + st('M20 158 H280 M20 188 H282', INK, 5)), .78, 8, 274, { ax: 18 }) + fg(q, { cx: x, s, v: null, h: null, face: 'lugn', blick: 6, lut: 9 })
      + arma(q, o, -1, [x - 48, 206], [x - 32, 228]) + arma(q, o, 1, [x + 58, 222], [x + 40, 186], { handen: false }) + at(x + 38, 184, 1, ci(0, -20, 15, q.skin, 7) + rr(-13, -9, 26, 14, 4, F.brun, 5) + ci(0, -2, 17, VIT, 7) + st('M0 -2 V-11 M0 -2 H7', INK, 4.5)); })(),
  // both in colour, coupled together on the road
  husvagnen_dras_av_bilen: rr(6, 252, 288, 30, 9, F.gra) + st('M28 268 H64 M100 268 H136 M172 268 H208 M242 268 H274', VIT, 6) + st('M150 226 H184', INK, 15) + st('M150 226 H184', F.stal, 5) + lit(bilen(F.rod), .49, 294, 256, { ax: 284, w: .86 }) + at(-2, 48, .88, sh('M12 206 V88 Q12 50 50 48 H142 Q174 50 178 92 V206Z', VIT) + fl('M16 158 H174 V178 H16Z', F.sjo) + st('M12 206 V88 Q12 50 50 48 H142 Q174 50 178 92 V206Z') + ruta(32, 78, 66, 52) + sh('M32 80 Q52 90 40 128 H34Z M98 80 Q78 90 90 128 H96Z', F.sol, 5) + rr(116, 74, 44, 130, 8, F.rav, 7) + ruta(125, 86, 26, 30, 6) + ci(126, 146, 4, INK, 0) + hjul(70, 206, 30))
    + fartg('M176 120 H214 M184 144 H206'),
  // the barrier right across the road, the round sign; the car has to stop
  vagen_ar_avstangd: tavla(F.blad, sh('M112 60 H188 L300 310 H0Z', F.gra) + st('M150 76 V92', VIT, 8) + ror('M58 128 V226 M242 128 V226 M36 226 H80 M220 226 H264', F.stal, 9) + [120, 168].map((y) => rr(20, y, 260, 32, 6, VIT) + klipp(`M24 ${y + 4} H276 V${y + 28} H24Z`, st([40, 96, 152, 208, 264].map((x) => `M${x - 14} ${y + 44} L${x + 16} ${y - 12}`).join(' '), F.rod, 24)) + rr(20, y, 260, 32, 6, 'none')).join('') + [58, 242].map((x) => ci(x, 100, 17, F.orange) + rr(x - 12, 112, 24, 10, 3, F.natt, 5)).join('') + ci(150, 72, 50, F.rod) + rr(116, 60, 68, 24, 5, F.sol, 0)
    + stor(150, 286, .98, bakbil)),
  // the bow high out of the water, foam in a big arc behind
  motorbaten_kor_fort: (() => { const q = V({ skin: '#f4c9a0', hair: '#e5a93c', shirt: F.rav, har: 'lugg' }), hav = (y, h) => vag(y, 8, 292, 6, h).replace(/V310 H8Z/, 'V272 Q292 288 276 288 H24 Q8 288 8 272Z'); return hav(232, 14) + '<g transform="translate(20 4) rotate(-17 70 232)">' + ror('M46 196 V244', F.gra, 13) + sh('M22 138 Q22 120 42 120 H58 Q72 120 72 138 V188 H26Z', F.natt) + st('M34 148 H58', F.rod, 8) + ror('M66 158 L92 150', F.gra, 6)
      + sitter(q, 130, 106, .56, { face: 'skrattar', lut: 6 }) + arm(q, [140, 144], [152, 162], [174, 152]) + sh('M172 170 L190 124 H202 L226 172Z', F.is) + sh('M72 170 H270 Q288 172 280 186 Q250 238 200 240 H88 Q74 236 72 170Z', VIT) + fl('M76 196 H270 L256 212 H78Z', F.rod) + st('M72 170 H270 Q288 172 280 186 Q250 238 200 240 H88 Q74 236 72 170Z') + '</g>'
      + hav(256, 14) + puffar([[26, 204, 11], [16, 232, 9], [40, 232, 17], [68, 246, 18], [98, 254, 16], [128, 256, 14], [156, 254, 11]], VIT) + [[14, 178, 6], [40, 184, 5]].map(([x, y, r]) => ci(x, y, r, VIT, 6)).join('') + krus(196, 274) + krus(90, 278) + fartg('M20 52 H70 M12 80 H54 M26 26 H54'); })(),

  // on its wheels at the terminal, the stairs up to the open door
  flygplanet_star_pa_flygplatsen: tavla(F.is, at(6, 4, 1, torn) + gata(246) + st('M24 272 H66 M104 272 H146 M184 272 H226 M262 272 H300', VIT, 7) + at(10, 22, .92, flygplan(rr(76, 150, 26, 44, 6, F.natt, 7)) + sh('M80 196 H104 V210 H88 V222 H72 V234 H56 V250 H34 V240 H40 V228 H56 V214 H72 V196Z', F.stal, 7) + ror('M30 208 L72 164', F.stal, 5) + st('M34 206 V238', INK, 6))),
  // the wheels have just left the runway, the nose points up
  flygplanet_lyfter: tavla(F.is, gata(236) + st('M20 264 H74 M116 264 H170 M212 264 H266', VIT, 10) + at(34, 8, .84, '<g transform="rotate(-20 120 220)">' + flygplan() + '</g>') + fartg('M22 226 H60 M96 222 H124')),

  // the chain goes round the front wheel and the bar of the rack, the hand turns the key
  lasa_fast_cykeln: (p) => { const bage = 'M188 276 V152 Q188 126 213 126 Q238 126 238 152 V276', ked = 'M218 176 C184 176 184 208 218 208 C256 208 256 176 218 176Z', bygel = 'M206 216 V202 Q206 188 220 188 Q234 188 234 202 V216';
    return at(0, -36, 1, K.golv(278, 8, 292) + st(bage, INK, 22) + st(bage, F.stal, 9) + at(-1, 83, .74, B8.cykel) + st('M238 152 V276', INK, 22) + st('M238 152 V276', F.stal, 9) + st(ked, INK, 21) + st(ked, F.sjo, 10) + st(bygel, INK, 15) + st(bygel, F.stal, 5) + rr(194, 212, 52, 44, 8, F.sol) + ci(216, 230, 6, INK, 0) + st('M216 230 V243', INK, 6)
      + ror('M340 306 L280 252', p.shirt, 32) + ror('M220 232 L266 240', F.stal, 5) + at(274, 246, .84, nh(p, 0, 0, 0, 1), -62)); },
  // just pushed: the arrows show the way round, the spokes are only a blur
  hjulet_snurrar: (p) => { const x = 138, y = 164, P = (v, r) => `${(x + Math.cos(v * Math.PI / 180) * r).toFixed(1)} ${(y + Math.sin(v * Math.PI / 180) * r).toFixed(1)}`, bage = (a, b, r) => `M${P(a, r)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b, r)}`, pil = (a, b, r) => { const d = `${bage(a, b, r)} M${P(b - 11, r - 19)} L${P(b, r)} L${P(b - 13, r + 17)}`; return st(d, INK, 23) + st(d, F.sjo, 10); };
    return ci(x, y, 92, VIT, 0) + ci(x, y, 84, 'none', 22) + ci(x, y, 70, 'none', 7).replace(INK, F.gra) + [0, 60, 120, 180, 240, 300].map((v) => fl(`M${P(v, 14)} L${P(v, 66)} A66 66 0 0 1 ${P(v + 34, 66)}Z`, F.stal, .75)).join('') + st([[20, 70, 54], [140, 190, 54], [260, 310, 54], [70, 130, 38], [190, 250, 38], [310, 370, 38]].map(([a, b, r]) => bage(a, b, r)).join(' '), F.gra, 5)
      + ror(`M${x} ${y} V22`, F.rod, 15) + ci(x, y, 15, F.stal) + pil(184, 254, 118) + pil(284, 346, 118) + pil(80, 156, 118)
      + ror('M340 262 L272 226', p.shirt, 36) + hand(p, 268, 224, .86, -64, 1); },
};

// a little smaller where something would reach the edge
const MINDRE = { sopbilen_tommer_soptunnan: .97, ambulansen_hamtar_nagon: .95, bilen_kor_ut_ur_garaget: .97, bilarna_krockar: .98, bussen_ar_full: .98, taxin_vantar: .96, husvagnen_dras_av_bilen: .98 };
export const B = Object.fromEntries(Object.entries(alla).map(([k, b]) => [k, !MINDRE[k] ? b : typeof b === 'function' ? (p) => inom(b(p), MINDRE[k]) : inom(b, MINDRE[k])]));
