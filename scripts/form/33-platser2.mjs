// More places: each is a room, a building or a ground WITH the one thing that only is there, large.
// Cars, the bicycle, the washing machine, the dog and the cat are the finished pictures, made smaller with the same line (lit).
import * as K from './kit.mjs';
import { van, tofs, inte, mamma, inom } from './delar.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as SAKER } from './8-saker.mjs';
import { B as HEM } from './14-hemsaker.mjs';
import { B as HEMMA } from './2-hemma.mjs';
const { figur, huvud, F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff';

// ---- helpers
const linje = (i, k) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(2)}"`);
// a finished picture made smaller: its point ax, ay ends up at x, y; the line is w times the ordinary one
const lit = (i, s, x, y, { ax = 150, ay = 250, w = .75, sp = false } = {}) => at(x, y, 1, `<g transform="scale(${sp ? -s : s} ${s}) translate(${-ax} ${-ay})">${linje(i, w / s)}</g>`);
// a person whose feet stand at fy; everything in o in the figure's own coordinates; the line never gets thin
const fig = (p, x, fy, s, o = {}) => { const t = tofs(p), h = o.huvud || [o.hals?.[0] ?? 150, (o.hals?.[1] ?? (p.vuxen ? 132 : 168)) - (p.vuxen ? 54 : 64)];
  return at(x - 150 * s, fy - 274 * s, s, linje(figur(p, { ...o, huvud: t ? [h[0], h[1] + 4] : h, hs: t ? .84 : o.hs }), Math.max(1, .72 / s))); };
const V = (o) => ({ ...mamma, skagg: false, glasogon: false, ...o });
const RAM = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';
const rum = (inre, vagg = F.gradde, g = F.ljus, y = 226) => sh(RAM, vagg) + sh(`M16 ${y} H284 V264 Q284 284 264 284 H36 Q16 284 16 264Z`, g) + inre + st(RAM);
const mark = (y, c = F.blad, y2 = 286) => sh(`M12 ${y + 10} Q12 ${y} 22 ${y} H278 Q288 ${y} 288 ${y + 10} V${y2 - 12} Q288 ${y2} 276 ${y2} H24 Q12 ${y2} 12 ${y2 - 12}Z`, c);
const golv = K.golv(278, 10, 290);
const bil = (c) => FORDON.bil.replaceAll(F.rod, c);
const P = (x, y, s = 1) => at(x, y, s, rr(-42, -42, 84, 84, 16, F.sjo) + st('M-13 25 V-25 H4 a15.500 15.500 0 0 1 0 31 H-13', VIT, 13));
const mossa = (c, x = 150, y = 104) => at(x, y, 1, ci(0, -104, 15, VIT) + sh('M-68 -22 C-70 -76 -38 -96 0 -96 C38 -96 70 -76 68 -22Z', c) + rr(-76, -40, 152, 28, 14, VIT)); // the winter hat of 9-fordon-fest
const hjalm = (c, x = 150, y = 104, s = 1) => at(x, y, s, sh('M-70 -14 C-76 -72 -40 -96 0 -96 C40 -96 76 -72 70 -14 Q88 -14 92 -4 Q40 -20 -70 -14Z', c));
const kockhatt = sh('M-50 -50 C-98 -58 -94 -114 -54 -108 C-46 -142 -8 -146 2 -126 C26 -148 62 -132 56 -108 C98 -110 94 -58 50 -50Z', VIT) + rr(-56, -56, 112, 32, 8, VIT) + st('M-22 -92 V-74 M20 -92 V-74', INK, 5);
const keps = (c) => sh('M-62 -24 C-68 -74 -34 -92 2 -92 C40 -92 70 -70 62 -24Z', c) + sh('M20 -34 H78 Q92 -32 90 -20 Q52 -26 20 -20Z', c);
const kula = (x, y, r, c) => ci(x, y, r, c, 7) + ci(x - r * .15, y - r * .45, 3, INK, 0) + ci(x + r * .3, y - r * .4, 3, INK, 0) + ci(x + r * .1, y - r * .08, 3, INK, 0);
const lapp = (x, y, r = 14) => st(`M${x} ${y} L${x + 3} ${y + 9}`, INK, 4) + at(x + 5, y + 17, 1, sh('M-9 -6 L0 -13 L9 -6 V15 H-9Z', F.sol, 5) + ci(0, -4, 1.8, INK, 0), r);     // a price tag on a string
const tshirt = (c) => sh('M-24 -46 Q0 -30 24 -46 L58 -26 L44 4 L30 -4 V58 H-30 V-4 L-44 4 L-58 -26Z', c);
const lillbil = (c) => sh('M-40 12 V-4 Q-38 -12 -26 -12 L-18 -28 H14 L26 -12 Q40 -10 40 2 V12Z', c) + fl('M-12 -14 L-8 -23 H8 L14 -14Z', F.is) + ci(-20, 13, 9, F.gra, 7) + ci(20, 13, 9, F.gra, 7);
const talt = (x, y, s, c) => at(x, y, s, sh('M-84 0 L0 -132 L84 0Z', c) + sh('M-30 0 L0 -92 L30 0Z', F.natt) + st('M0 -132 L-10 -148 M0 -132 L10 -148', INK, 7));   // the tent of lagerskola
const dack = (x, y, r) => ci(x, y, r, INK, 0) + ci(x, y, r * .5, F.stal, 0);
const SK = 'M0 10 V-10 M-8 -22 V-14 Q-8 -8 0 -8 Q8 -8 8 -14 V-22', skift = st(SK, INK, 13) + st(SK, F.stal, 4);                         // a small spanner
const tass = (x, y, s = 1, c = VIT) => at(x, y, s, el(0, 9, 14, 11, c, 0) + ci(-17, -4, 5.5, c, 0) + ci(-6, -13, 6, c, 0) + ci(6, -13, 6, c, 0) + ci(17, -4, 5.5, c, 0));
const bez = (a, b, c, d) => (t) => { const u = 1 - t, q = (i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], v = (i) => u * u * (b[i] - a[i]) + 2 * u * t * (c[i] - b[i]) + t * t * (d[i] - c[i]); return [q(0), q(1), Math.atan2(v(1), v(0)) * 180 / Math.PI].map((n) => +n.toFixed(1)); };
// a leg in a skate: the shoe of the figure with a blade under it
const skena = ([x, y], t = 1, r = 0) => at(x, y, 1, st(`M${-6 * t} 14 V22 M${15 * t} 14 V22`, INK, 7) + ror(`M${-15 * t} 25 H${24 * t} Q${31 * t} 25 ${31 * t} 17`, F.stal, 4), r);
const akare = (p, x, fy, s, o = {}) => fig(p, x, fy - 16 * s, s, { hals: [156, 168], hoft: [142, 220], blick: 8, sko: F.sjo, vb: [[116, 238], [84, 240]], hb: [[172, 236], [164, 262]], tar: [1, 1], v: [[108, 190], [80, 170]], h: [[204, 190], [232, 168]], ...o,
  framfor: skena(o.vb?.[1] || [84, 240]) + skena(o.hb?.[1] || [164, 262]) + (o.framfor || '') });
// a car seen from the front, the wheels at y 0
const framifran = (x, y, c, s = 1) => at(x, y, s, rr(-41, -20, 20, 20, 5, INK, 0) + rr(21, -20, 20, 20, 5, INK, 0) + sh('M-45 -10 V-40 Q-45 -52 -36 -56 L-27 -86 Q-25 -92 -17 -92 H17 Q25 -92 27 -86 L36 -56 Q45 -52 45 -40 V-10Z', c) + sh('M-27 -56 L-19 -80 H19 L27 -56Z', F.is, 6) + ci(-30, -36, 7.5, F.sol, 5.5) + ci(30, -36, 7.5, F.sol, 5.5) + rr(-15, -30, 30, 12, 2, VIT, 5));
const limpa = (x, y, s = 1, c = F.tra) => at(x, y, s, sh('M-32 0 Q-38 -30 -12 -32 H12 Q38 -30 32 0Z', c, 7 / s) + st('M-14 -24 L-6 -10 M2 -24 L10 -10', INK, 5 / s));
const bulle = (x, y, r = 15) => sh(`M${x - r} ${y} Q${x - r - 2} ${y - r * 1.5} ${x} ${y - r * 1.5} Q${x + r + 2} ${y - r * 1.5} ${x + r} ${y}Z`, F.tra, 6) + st(`M${x - r * .4} ${y - r * .5} Q${x - r * .4} ${y - r} ${x + r * .1} ${y - r} Q${x + r * .55} ${y - r * .85} ${x + r * .4} ${y - r * .35}`, F.brun, 4.5);
const apple = (x, y, c = F.rod, r = 13) => ci(x, y, r, c, 6);
const hog = (x, y, c, r = 13, f = apple) => [[-2, 0], [0, 0], [2, 0], [-1, 1], [1, 1], [0, 2]].map(([a, b]) => f(x + a * r * .92, y - b * r * 1.35, c, r)).join('');
const morot = (x, y, r) => at(x, y, 1, sh('M-5 -14 Q-16 -30 -8 -34 Q0 -28 0 -16 Q0 -30 9 -34 Q16 -28 5 -14Z', F.tall, 5) + sh('M-11 -14 Q0 -20 11 -14 Q9 16 0 28 Q-9 16 -11 -14Z', F.orange, 6), r);
const gurka = (x, y, r) => at(x, y, 1, rr(-10, -30, 20, 60, 10, F.tall, 6) + st('M-2 -16 V2', F.blad, 5), r);

// ---- people who work here
const HANDLARE = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.lila, pants: F.natt, har: 'knut' });
const GUBBE = V({ skin: '#f8d3b0', hair: '#e3e1dd', shirt: F.sjo, pants: '#5a4a3f', har: 'lugg', skagg: true });
const BAGARE = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: VIT, pants: F.natt, har: 'page' });
const MEKANIKER = V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.sjo, pants: F.sjo, har: 'page' });
const CYKEL = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.tall, pants: F.natt, har: 'krull', skagg: true });
const VET = V({ skin: '#f8d3b0', hair: '#c4622d', shirt: F.tall, pants: F.tall, har: 'knut' });
const LOPARE = V({ skin: '#c98a5c', hair: '#4a2a18', shirt: F.rav, pants: F.natt, har: 'knut' });
const LYFTARE = V({ skin: '#f4c9a0', hair: '#7a4322', shirt: F.tall, pants: F.natt, har: 'lugg', skagg: true });

// a market stall, its middle at x, 138 wide
const stand = (x, c, q, varor) => { const w = 23; return ror(`M${x - 58} 70 V274 M${x + 58} 70 V274`, F.tra, 8) + q + rr(x - 66, 190, 132, 86, 6, F.ljus) + varor + rr(x - 66, 188, 132, 18, 6, F.tra, 7) + st(`M${x - 62} 232 H${x + 62} M${x - 62} 254 H${x + 62}`, INK, 5)
  + [0, 1, 2, 3, 4, 5].map((i) => sh(`M${x - 69 + i * w} 28 h${w} v44 q0 ${w * .52} ${-w / 2} ${w * .52} q${-w / 2} 0 ${-w / 2} ${-w * .52}Z`, i % 2 ? VIT : c, 7)).join('') + rr(x - 72, 18, 144, 16, 7, c, 7); };
const container = (x, c, bild) => at(x, 276, 1, rr(-34, -12, 14, 14, 3, INK, 0) + rr(20, -12, 14, 14, 3, INK, 0) + st('M0 -160 V-172 M-10 -172 H10', INK, 8) + sh('M-48 -8 V-104 Q-46 -160 0 -160 Q46 -160 48 -104 V-8Z', c) + ci(0, -118, 19, INK, 0) + ci(0, -118, 19, 'none', 7).replace(INK, F.stal) + rr(-31, -80, 62, 58, 8, VIT, 6) + bild);
const flaska = (x, y, s = 1, r = 0, c = F.tall) => at(x, y, s, sh('M-7 -36 H7 V-18 Q18 -10 18 2 V32 H-18 V2 Q-18 -10 -7 -18Z', c, 7) + rr(-10, -44, 20, 12, 4, F.sol, 6), r); // as in kallsortera
const tidning = (x, y, s = 1, r = 0) => at(x, y, s, rr(-23, -28, 46, 56, 5, VIT, 7) + fl('M-15 -19 H15 V-9 H-15Z', INK) + st('M-13 2 H13 M-13 14 H13', F.gra, 5), r);
const kagla = (x, y, s = 1) => at(x, y, s, sh('M-9 0 C-16 -18 -14 -30 -7 -42 Q-12 -62 0 -64 Q12 -62 7 -42 C14 -30 16 -18 9 0Z', VIT, 6 / s) + st('M-5 -44 H5', F.rod, 5 / s));
const hantel = (x, y, c, s = 1) => at(x, y, s, ror('M-12 0 H12', F.stal, 5) + rr(-24, -13, 14, 26, 5, c, 6) + rr(10, -13, 14, 26, 5, c, 6));

const alla = {
  // ---- out of doors
  parkeringsplats: ror('M150 90 V160', F.stal, 9) + P(150, 56, 1.02) + sh('M44 126 H256 Q264 126 266 134 L290 270 Q292 284 278 284 H22 Q8 284 10 270 L34 134 Q36 126 44 126Z', F.gra) + st('M109 136 L97 274 M191 136 L203 274', VIT, 9) + framifran(55, 256, F.rod, .98) + framifran(245, 256, F.sol, .98),
  skridskobana: (p) => { const q = van(p); return K.gran(58, 150, .8) + K.gran(242, 150, .8) + K.gran(112, 132, .62) + K.gran(190, 132, .62) + el(150, 204, 142, 78, VIT) + el(150, 206, 122, 60, F.is, 6) + st('M62 214 Q110 250 176 238 M196 176 Q226 186 240 206 M120 164 Q150 156 172 162', VIT, 6)
    + akare(q, 206, 218, .5, { blick: -8, hals: [144, 168], hoft: [158, 220], vb: [[128, 236], [136, 262]], hb: [[184, 238], [216, 240]], tar: [-1, -1], framfor: mossa(inte(q, F.rod, F.lila), 144, 104) }) + akare(p, 104, 250, .62, { framfor: mossa(inte(p, F.sjo, F.rod), 156, tofs(p) ? 108 : 104), face: 'skrattar' }); },
  skatepark: (p) => { const [x, y, r] = bez([150, 252], [190, 252], [230, 222], [236, 132])(.34); return ror('M22 128 V84 H56 V128 M278 128 V84 H244 V128', F.stal, 5)
    + sh('M12 282 V132 H64 C70 222 110 252 150 252 C190 252 230 222 236 132 H288 V282Z', F.ljus) + st('M36 136 V278 M62 200 V278 M94 244 V278 M206 244 V278 M238 200 V278 M264 136 V278', F.bark, 7) + st('M12 282 V132 H64 C70 222 110 252 150 252 C190 252 230 222 236 132 H288 V282Z') + ci(64, 132, 8, F.stal, 6) + ci(236, 132, 8, F.stal, 6)
    + at(x, y, 1, ci(-22, -10, 8, F.sol, 6) + ci(22, -10, 8, F.sol, 6) + ror('M-46 -30 L-34 -22 H34 L46 -30', F.rod, 7) + fig(p, 0, -28, .62, { hals: [150, 172], hoft: [146, 224], face: 'skrattar', blick: 6, vb: [[112, 240], [112, 262]], hb: [[186, 238], [184, 262]], tar: [-1, 1], v: [[102, 172], [74, 146]], h: [[200, 178], [232, 164]], framfor: hjalm(inte(p, F.sjo, F.rod), 150, tofs(p) ? 112 : 108, .98) }), r); },
  hundpark: (() => { const h2 = DJUR.hund.replaceAll(F.rod, F.sjo).replaceAll(F.tra, VIT).replaceAll(F.bark, F.gra), stolpe = (x, y1, y2) => ror(`M${x} ${y1} V${y2}`, F.tra, 9);
    return K.trad(68, 150, .88) + mark(140) + ror('M22 104 H278 M22 134 H278', F.tra, 7) + [22, 86, 150, 214, 278].map((x) => stolpe(x, 88, 158)).join('') + rr(178, 14, 88, 62, 12, F.sjo) + st('M222 78 V100', INK, 10) + tass(222, 46, 1.25)
      + lit(DJUR.hund, .44, 80, 250, { ay: 266 }) + lit(h2, .44, 220, 250, { ay: 266, sp: true }) + K.boll(150, 236, 15) ; })(),
  loppis: (() => { const bord = rr(14, 196, 272, 20, 8, F.tra) + sh('M22 214 H278 V262 Q262 274 246 262 T214 262 T182 262 T150 262 T118 262 T86 262 T54 262 T22 262Z', F.sjo) + fl('M44 218 h14 v42 h-14z M98 218 h14 v42 h-14z M152 218 h14 v42 h-14z M206 218 h14 v42 h-14z M254 218 h14 v42 h-14z', VIT, .7);
    return ror('M20 30 V272 M140 30 V272 M20 30 H140', F.stal, 7) + [[46, F.rod], [80, F.sol], [114, F.blad]].map(([x, c]) => st(`M${x} 34 Q${x + 6} 42 ${x} 48`, INK, 5) + at(x, 92, 1, sh('M-14 -40 Q0 -30 14 -40 L34 -26 L26 -4 L19 -8 V42 H-19 V-8 L-26 -4 L-34 -26Z', c, 7))).join('') + st('M38 274 V280 M262 274 V280', INK, 10)
      + fig(HANDLARE, 208, 284, .86, { vb: null, hb: null, face: 'skrattar', blick: -5, v: [[104, 180], [112, 204]], h: [[196, 180], [188, 204]] }) + bord + lit(HEMMA.lampa, .36, 56, 194, { ay: 286 }) + lapp(80, 146, -10)
      + at(130, 176, 1, linje(lillbil(F.rod), .9)) + lapp(150, 176) + at(204, 196, 1, rr(-24, -14, 48, 14, 3, F.tall, 6) + rr(-20, -28, 44, 14, 3, F.rav, 6)) + at(260, 195, .9, sh('M-12 0 Q-26 -14 -14 -34 L-16 -46 H14 L12 -34 Q26 -14 12 0Z', F.lila, 7) + st('M16 -36 Q34 -34 18 -12', INK, 6)) + lapp(214, 178); })(),
  marknad: golv + stand(78, F.rod, fig(HANDLARE, 78, 246, .64, { vb: null, hb: null, face: 'skrattar', v: null, h: null }), hog(40, 178, F.rod, 11.5) + hog(116, 178, F.orange, 11.5) + apple(66, 180, F.rod, 11.5) + apple(90, 180, F.orange, 11.5)) + stand(222, F.tall, fig(GUBBE, 222, 246, .64, { vb: null, hb: null, v: null, h: null }), morot(172, 174, -10) + morot(190, 178, 4) + morot(209, 174, -4) + gurka(234, 165, -6) + gurka(252, 163, 4) + gurka(270, 162, 8))
    ,
  nojespark: (() => { const v = (x, y, r, q) => at(x, y, 1, linje(at(0, 0, .94, ror('M-14 -32 L-34 -60 L-33 -92 M14 -32 L34 -60 L33 -92', q.shirt, 6) + ci(-33, -96, 6, q.skin, 5) + ci(33, -96, 6, q.skin, 5) + linje(huvud(0, -58, q, 'skrattar', { s: .4 }), 1.7) + sh('M-31 -36 H31 V-14 Q31 -5 21 -5 H-21 Q-31 -5 -31 -14Z', F.rod, 7)), 1.1), r);
    const a = bez([24, 214], [38, 148], [84, 128], [142, 128]), b = bez([142, 128], [222, 128], [204, 208], [240, 208]), B3 = Object.values(K.BARN);   // a closed track: over the hill, through the valley, round the bend and back along the ground
    const rygg = [...Array(101)].map((_, i) => a(i / 100)).concat([...Array(100)].map((_, i) => b((i + 1) / 100))), vid = (d) => { let s = 0; for (let i = 1; i < rygg.length; i++) { s += Math.hypot(rygg[i][0] - rygg[i - 1][0], rygg[i][1] - rygg[i - 1][1]); if (s >= d) return rygg[i]; } }, T = [97, 160, 223].map(vid);
    return golv + ror('M48 172 V274 M84 142 V274 M122 130 V274 M160 130 V274 M200 158 V274 M266 184 V274', F.stal, 7) + ror('M24 214 C38 148 84 128 142 128 C222 128 204 208 240 208 C256 208 252 180 268 180 C290 180 290 248 262 248 H36 Q16 248 24 214Z', F.sjo, 10) + st(T.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y - 14}`).join(' '), INK, 7) + v(...T[0], B3[1]) + v(...T[1], B3[4]) + v(...T[2], B3[3]); })(),
  camping: K.solen(40, 42, 17) + K.gran(110, 140, .74) + K.gran(246, 150, .74) + mark(136) + sh('M116 194 V100 Q116 72 146 70 H244 Q268 72 272 104 V194Z', VIT) + fl('M120 156 H268 V170 H120Z', F.sjo) + st('M116 194 V100 Q116 72 146 70 H244 Q268 72 272 104 V194Z') + rr(136, 92, 54, 38, 8, F.is, 7) + rr(212, 92, 38, 100, 8, F.rav, 7) + ci(222, 146, 3.5, INK, 0)
    + dack(194, 196, 22) + linje(talt(226, 274, .5, F.sol), 1.5) + talt(92, 270, .84, F.rav),
  stuga: K.gran(58, 214, .84) + K.gran(246, 214, .84) + mark(206) + rr(186, 30, 26, 60, 4, F.bark) + rr(66, 128, 172, 112, 4, F.rod) + rr(64, 126, 18, 114, 3, VIT, 6) + rr(222, 126, 18, 114, 3, VIT, 6) + sh('M42 134 L152 44 L262 134Z', F.gra) + sh('M84 126 L152 70 L220 126Z', F.rod, 7) + ci(152, 104, 11, F.is, 6)
    + rr(130, 160, 44, 80, 4, VIT, 7) + rr(140, 170, 24, 66, 3, F.tall, 5) + ci(158, 206, 3, INK, 0) + [106, 200].map((x) => rr(x - 18, 160, 36, 42, 3, VIT, 6) + rr(x - 10, 168, 20, 26, 1, F.is, 4) + st(`M${x} 168 V194`, INK, 4)).join('') + sh('M124 242 H180 L196 284 H108Z', F.ljus, 7) + [[44, 254, F.sol], [66, 268, VIT], [232, 266, F.sol], [258, 252, VIT]].map(([x, y, c]) => ci(x, y, 7, c, 5)).join(''),
  parkeringshus: golv + rr(20, 92, 260, 184, 4, F.stal) + st('M108 94 V272 M192 94 V272', F.gra, 13) + lit(bil(F.sjo), .31, 74, 146) + lit(bil(F.sol), .31, 160, 146) + lit(bil(F.tall), .31, 226, 210) + lit(bil(F.rav), .31, 134, 210) + lit(bil(VIT), .31, 74, 274) + lit(bil(F.rod), .31, 208, 84)
    + [86, 148, 212].map((y) => rr(12, y, 276, 15, 5, F.gradde, 7)).join('') + ror('M276 250 H176', F.rod, 6) + st('M200 250 h12 M232 250 h12', VIT, 6) + rr(266, 236, 16, 40, 4, F.sol, 6) + P(70, 46, .86),
  atervinningsstation: (() => { const q = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.rav, pants: F.natt, har: 'page' }); return K.trad(110, 176, .8) + golv + container(56, F.sjo, tidning(0, -51, .72)) + container(158, F.tall, flaska(0, -47, .62)) + fig(q, 248, 278, .72, { blick: -8, face: 'glad', v: null, h: [[202, 182], [196, 208]], framfor: '' })
    + at(258, 246, 1, st('M-14 -28 Q-12 -46 0 -46 Q12 -46 14 -28', INK, 6) + flaska(-10, -22, .6, -10) + flaska(10, -22, .6, 12, F.blad) + sh('M-24 -26 H24 L20 28 H-20Z', F.sol, 7)) + ci(259, 200, 9, q.skin, 6)
    + flaska(186, 158, .74, -72) + linje(K.arm(q, [229, 181], [212, 194], [200, 166]), .72); })(),
  skidbacke: (p) => { const q = van(p), L = (x) => 14 + x * .1, [x, y, r] = bez([150, 182], [200, 218], [240, 242], [290, 248])(.3), hatt = (a) => mossa(a, 150, 104), skida = (a, b) => at(a, b, 1, ror('M-46 0 H46 Q56 0 60 -9', F.rav, 5), r);
    return ror(`M30 120 V${L(30)} M272 250 V${L(272)}`, F.stal, 8) + st(`M14 ${L(30)} H46 M256 ${L(272)} H288`, INK, 9) + sh('M10 100 C70 104 100 146 150 182 S240 242 290 248 V274 Q290 286 278 286 H22 Q10 286 10 274Z', VIT) + K.gran(52, 246, .66) + K.gran(106, 274, .68)
      + st('M160 222 h.1 M196 262 h.1 M150 266 h.1 M252 268 h.1 M26 126 h.1 M22 268 h.1', F.sjo, 9) + st(`M8 ${L(8)} L292 ${L(292)}`, INK, 6) + st(`M84 ${L(84)} V60`, INK, 6) + ror('M66 58 V104 H102', F.sjo, 6)
      + fig(q, 88, 142, .36, { hoft: [150, 222], hb: [[188, 212], [192, 250]], vb: [[176, 214], [178, 252]], tar: [1, 1], blick: 7, framfor: hatt(inte(q, F.rod, F.sol)) })
      + skida(x - 8, y - 18) + at(x, y - 8, 1, fig(p, 0, 0, .54, { hals: [154, 160], hoft: [140, 210], huvud: [160, 98], blick: 7, face: 'skrattar', vb: [[150, 232], [122, 250]], hb: [[184, 230], [172, 262]], tar: [1, 1], v: [[108, 184], [104, 212]], h: [[196, 192], [220, 178]], framfor: mossa(inte(p, F.sjo, F.rod), 160, tofs(p) ? 102 : 98) + ror('M108 206 L40 226 M222 168 L214 270', F.gra, 5) }), 8) + skida(x + 6, y - 5); },
  // ---- halls: the building is cut open, as in simhall
  ishall: (p) => sh('M22 280 V104 Q150 -8 278 104 V280Z', VIT) + st('M18 108 Q150 -10 282 108', INK, 22) + st('M18 108 Q150 -10 282 108', F.sjo, 8) + [92, 150, 208].map((x) => st(`M${x} 66 V74`, INK, 6) + sh(`M${x - 16} 88 Q${x - 14} 74 ${x} 74 Q${x + 14} 74 ${x + 16} 88Z`, F.sol, 6)).join('')
    + rr(26, 140, 248, 46, 0, F.is, 6) + st('M88 140 V184 M212 140 V184', INK, 5) + rr(26, 180, 248, 26, 0, VIT, 6) + fl('M29 194 H271 V203 H29Z', F.sjo) + sh('M26 206 H274 V276 H26Z', F.is) + st('M150 210 V272', F.rod, 8) + st('M22 104 V280 H278 V104')
    + st('M218 172 V244 M232 172 V244 M246 172 V244 M208 190 H258 M208 208 H258 M208 226 H258', F.gra, 3.5) + ror('M206 250 V168 H258 V250', F.rod, 7)
    + akare(p, 104, 268, .72, { face: 'skrattar', v: [[112, 206], [140, 214]], h: [[206, 196], [186, 226]], framfor: ror('M128 204 L228 280 H254', F.tra, 7) + hjalm(inte(p, F.rod, F.natt), 156, tofs(p) ? 108 : 104) }) + el(208, 262, 11, 6, INK, 0),
  bowlinghall: sh(RAM, F.gradde) + [0, 1, 2].map((i) => { const a = 48 + i * 68, c = 16 + i * 89.3; return sh(`M${a} 128 H${a + 68} L${c + 89.3} 284 H${c}Z`, i % 2 ? F.ljus : F.tra, 7); }).join('') + rr(38, 34, 224, 24, 6, F.lila, 7) + [82, 150, 218].map((x, i) => rr(x - 31, 58, 62, 74, 4, F.natt, 7)
      + (i === 1 ? '' : [-18, 18, 0].map((d, k) => kagla(x + d, k === 2 ? 130 : 124, .82)).join(''))).join('') + kagla(131, 124, .82) + at(0, 0, 1, kagla(150, 130, .82)) + kagla(169, 124, .82) + st(RAM)
    + kula(150, 196, 25, F.rod) + K.fart('M134 236 L130 252 M150 238 V256 M166 236 L170 252') + kula(54, 250, 23, F.sjo) + kula(246, 250, 23, F.tall),
  // ---- rooms
  tvattstuga: rum(st('M20 60 H280', INK, 6) + at(74, 92, .8, linje(tshirt(F.rod), 1.1)) + at(150, 62, 1, sh('M-24 -4 H24 L28 62 H6 L0 22 L-6 62 H-28Z', F.sjo, 7)) + at(220, 92, .8, linje(tshirt(F.sol), 1.1)) + [54, 94, 132, 168, 200, 240].map((x) => rr(x - 4, 50, 8, 20, 3, F.tra, 4)).join('')
    + lit(HEM.tvattmaskin, .4, 72, 262, { ay: 286 }) + lit(HEM.tvattmaskin, .4, 174, 262, { ay: 286 }) + sh('M220 212 q2 -22 20 -18 q12 -14 26 0 q12 2 12 18Z', F.lila, 6) + sh('M224 214 H280 L274 264 H230Z', F.sol, 7) + st('M230 232 H275 M232 248 H273', INK, 5)),
  bageri: rum(rr(30, 88, 76, 14, 4, F.tra, 7) + rr(194, 88, 76, 14, 4, F.tra, 7) + rr(30, 146, 76, 14, 4, F.tra, 7) + rr(194, 146, 76, 14, 4, F.tra, 7) + limpa(50, 84, .62) + limpa(86, 84, .62, F.bark) + limpa(214, 84, .62, F.bark) + limpa(250, 84, .62) + limpa(50, 142, .62, F.bark) + limpa(86, 142, .62) + limpa(214, 142, .62) + limpa(250, 142, .62, F.bark)
    + fig(BAGARE, 150, 268, .74, { vb: null, hb: null, face: 'skrattar', v: null, h: null, framfor: at(150, 78, .84, kockhatt) }) + rr(22, 182, 256, 92, 8, F.is) + st('M26 228 H274', INK, 6) + [50, 90, 130, 170, 210, 250].map((x) => bulle(x, 225, 16)).join('') + [62, 121, 180, 239].map((x) => limpa(x, 270, .76, F.tra)).join('') + rr(14, 172, 272, 18, 6, F.rav)),
  bilverkstad: rum(sh('M16 46 V36 Q16 16 36 16 H264 Q284 16 284 36 V46Z', F.stal, 7) + st('M40 60 V222 M260 60 V222', INK, 24) + st('M40 60 V222 M260 60 V222', F.sol, 10) + lit(FORDON.bil, .7, 150, 146) + ror('M44 152 H256', F.gra, 7) + dack(236, 252, 25) + dack(228, 208, 25)
    + rr(48, 206, 60, 62, 6, F.rod) + st('M50 226 H106 M50 246 H106', INK, 5) + st('M70 236 H86 M70 257 H86 M70 216 H86', F.stal, 5) + fig(MEKANIKER, 158, 274, .46, { face: 'glad', h: [[206, 146], [204, 78]], framfor: at(150, 78, .84, keps(F.sjo)) }) + at(184, 178, 1, skift), F.is, F.stal, 236),
  cykelverkstad: rum(rr(98, 28, 172, 62, 8, F.tra, 7) + lit(SAKER.hammare, .2, 124, 59, { ay: 150 }) + ci(238, 60, 19, 'none', 11) + at(164, 60, 1, ror('M0 -18 V18', F.stal, 6) + ci(0, -18, 5, F.stal, 6) + ci(0, 18, 5, F.stal, 6)) + at(196, 58, 1, ror('M0 -14 V-2', F.rod, 9) + ror('M0 4 V20', F.stal, 3))
    + ror('M190 268 V150 M162 270 H218', F.gra, 9) + lit(SAKER.cykel, .7, 184, 212, { ay: 258 }) + fig(CYKEL, 66, 276, .74, { blick: 8, v: null, h: [[196, 200], [216, 172]] }) + at(116, 188, 1, skift, 60) + ci(110, 201, 9, CYKEL.skin, 6)),
  veterinarklinik: rum(rr(24, 26, 74, 70, 10, F.tall, 7) + tass(61, 62, 1.35) + rr(48, 206, 176, 16, 6, F.stal) + ror('M70 224 V268 M202 224 V268', F.gra, 7) + st('M118 232 Q118 226 136 226 Q154 226 154 232', INK, 7) + rr(86, 232, 100, 42, 11, F.rav, 7) + rr(104, 240, 64, 30, 6, F.natt, 6) + st('M120 244 V266 M136 244 V266 M152 244 V266', F.stal, 5) + lit(DJUR.hund, .5, 130, 206, { ay: 266 }) + rr(130, 180, 23, 17, 4, VIT, 5) + st('M141.500 184 V193 M137 188.500 H146', F.rod, 4)
    + fig(VET, 231, 276, .84, { blick: -8, face: 'glad', v: [[92, 164], [72, 150]], h: null, pa: '', framfor: ror('M124 120 C120 158 136 168 150 168 C164 168 180 158 176 120', F.natt, 4) }) , F.is, F.gradde, 236),
  gym: rum(rr(28, 66, 244, 14, 5, F.tra, 7) + [[60, F.rod], [120, F.sol], [180, F.sjo], [240, F.blad]].map(([x, c]) => hantel(x, 50, c)).join('')
    + ror('M150 256 L160 164 H136', F.gra, 8) + rr(24, 250, 146, 20, 9, F.natt) + fig(LOPARE, 84, 252, .56, { blick: 8, lut: 4, hals: [156, 132], hoft: [146, 206], vb: [[120, 232], [84, 222]], hb: [[180, 222], [178, 260]], tar: [1, 1], v: [[116, 176], [136, 196]], h: [[190, 178], [214, 156]] })
    + fig(LYFTARE, 220, 274, .56, { face: 'tander', v: null, h: null }) + ror('M162 118 H274', F.stal, 6) + rr(168, 94, 14, 48, 5, F.rod, 7) + rr(256, 94, 14, 48, 5, F.rod, 7)
    + linje(K.arm(LYFTARE, [203, 202], [192, 170], [197, 122]), .72) + linje(K.arm(LYFTARE, [237, 202], [248, 170], [243, 122]), .72), F.is, F.stal, 236),
};
// a few reach out to the very edge: a little smaller
const MINDRE = { skridskobana: .98, loppis: .98, marknad: .97, nojespark: .96, stuga: .96, atervinningsstation: .98, skidbacke: .98 };
export const B = Object.fromEntries(Object.entries(alla).map(([k, b]) => [k, !MINDRE[k] ? b : typeof b === 'function' ? (p) => inom(b(p), MINDRE[k], 270) : inom(b, MINDRE[k], 270)]));
