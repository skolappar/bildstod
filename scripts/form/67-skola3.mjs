// More school: the signs of arithmetic, letters and figures, the rooms, the papers and the grown-ups who help.
// A sign that is itself the word is drawn large, with a tray under it that shows what it does.
import * as K from './kit.mjs';
import { nacke, barn, armen, van, tofs, inte, apple, skola, blek, hand, pek, vrid, nh, narm, mamma, pappa } from './delar.mjs';
const { figur, huvud, F, INK, BARN, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff', golv = K.golv(280, 10, 290);

// ---- helpers
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);   // another size, the line as wide as everywhere else
const klipp = (n, form, i) => `<clipPath id="${n}">${form}</clipPath><g clip-path="url(#${n})">${i}</g>`;
const V = (o) => ({ ...mamma, ...o });
const LARARE = V({ skin: '#c98a5c', hair: '#4a2a18', shirt: F.lila, pants: '#6b4a7a', har: 'knut', glasogon: true });      // the teacher of 5-skola-platser
const LARARE2 = V({ skin: '#f8d3b0', hair: '#e5a93c', shirt: F.rav, pants: F.natt, har: 'lugg', skagg: true });            // 51-skola2
const RESURS = V({ skin: '#f8d3b0', hair: '#c4622d', shirt: F.tall, pants: F.natt, har: 'page' });
const vuxen = (p, cx, s, g = () => ({})) => at(cx - 150 * s, 272 * (1 - s), s, figur(p, g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272])));
const sitt = (o = {}) => ({ vb: null, hb: null, v: null, h: null, ...o });
const andra = (p, n) => { const v = van(p); return [v, ...Object.values(BARN).filter((b) => b !== v && b !== p && b.har !== 'tofsar' && b.hair !== p.hair), ...Object.values(BARN)].filter((b, i, a) => a.indexOf(b) === i && b !== p).slice(0, n); };
const penna = (x, y, r, L = 120, c = F.sol) => vrid(r, x, y, sh('M0 0 L30 -14 V14Z', F.ljus, 7) + fl('M-1 0 L14 -6 V6Z', INK) + rr(30, -14, L - 30, 28, 4, c) + rr(L - 5, -14, 13, 28, 2, F.stal, 6) + sh(`M${L + 8} -14 H${L + 16} Q${L + 27} -14 ${L + 27} 0 Q${L + 27} 14 ${L + 16} 14 H${L + 8}Z`, F.ros, 7));
const krita = (x, y, r, c, L = 30) => at(x, y, 1, st(`M4 0 H${L}`, INK, 17) + st(`M4 0 H${L}`, c, 6), r);                  // a small pencil in a child's hand
const vag = (x, y, n, a = 9) => `M${x} ${y} q${a} -13 ${2 * a} 0` + ` t${2 * a} 0`.repeat(n - 1) + ' ';                    // writing without letters
const tavla = (x, y, w, h) => rr(x, y, w, h, 10, F.tra) + rr(x + 13, y + 13, w - 26, h - 26, 5, F.tall, 6);
const bank = (x1, x2, y = 214, c = F.tra) => ror(`M${x1 + 16} ${y + 16} V278 M${x2 - 16} ${y + 16} V278`, c, 7) + rr(x1, y, x2 - x1, 20, 8, c);
const RAM = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';
const rum = (inre, vagg = F.gradde, g = F.ljus, y = 226) => sh(RAM, vagg) + sh(`M16 ${y} H284 V264 Q284 284 264 284 H36 Q16 284 16 264Z`, g) + inre + st(RAM);
const stjarna = (x, y, r, c = F.sol) => sh([...Array(10)].map((_, i) => { const v = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .52 : r; return (i ? 'L' : 'M') + (x + Math.cos(v) * q).toFixed(1) + ' ' + (y + Math.sin(v) * q).toFixed(1); }).join(' ') + 'Z', c, 6);

const skolan = (x, y, s, w = .6) => at(x, y, s, skola(0, 0, 1).replace(/(<path[^>]*\/>){3}/, '').replace(/stroke-width="([\d.]+)"/g, (_, b) => `stroke-width="${+(b * w / s).toFixed(2)}"`));   // the school small, without its flag

// ---- signs
const tecken = (d, c = F.sjo) => ror(d, c, 26), brick = (i) => rr(10, 196, 280, 90, 20, VIT) + i, ap = (x, y = 246, s = 1.15) => stor(x, y, s, apple(0, 0));
const kub = (x, y, s, c, d = 24) => sh(`M${x} ${y} L${x + d} ${y - d} H${x + s + d} L${x + s} ${y}Z`, c) + sh(`M${x + s} ${y} L${x + s + d} ${y - d} V${y + s - d} L${x + s} ${y + s}Z`, c) + rr(x, y, s, s, 5, c); // a block of 8-saker
const kloss = (x, y, c, d) => kub(x, y, 108, c) + at(x + 54, y + 54, 1, st(d, INK, 27) + st(d, VIT, 14));
const hylla = (x) => K.tallrik(x, 270, 64) + ap(x - 29, 240) + ap(x + 29, 240);
const klossar = (a, b, c) => kloss(18, 172, F.sjo, b) + kloss(144, 172, F.sol, c) + kloss(82, 40, F.rod, a);

// ---- a pizza from above and a part of it
const PIZZA = ci(0, 0, 132, F.tra) + ci(0, 0, 108, F.sol, 6) + [[-34, -68], [-72, -20], [-30, 0], [-68, 34], [-32, 72], [34, -74], [74, -34], [32, -26], [34, 26], [76, 28], [44, 72]].map(([x, y]) => ci(x, y, 17, F.rod, 6)).join('');
const bit = (n, d) => klipp(n, `<path d="${d}"/>`, PIZZA) + st(d);
const smiley = (x, y, c, min, r = 19) => ci(x, y, r, c, 6) + ci(x - 6.5, y - 4, 2.8, INK, 0) + ci(x + 6.5, y - 4, 2.8, INK, 0) + st(`M${x - 8} ${y + 7} Q${x} ${y + 7 + min} ${x + 8} ${y + 7}`, INK, 4);
const flagga = (x, y, w, h) => rr(x, y, w, h, 3, F.sjo, 0) + fl(`M${x + w * .3} ${y} h${w * .16} v${h} h${-w * .16}Z M${x} ${y + h * .4} h${w} v${h * .2} h${-w}Z`, F.sol) + rr(x, y, w, h, 3, 'none', 7);
const LAR3 = V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.lila, har: 'lang' }), LAR4 = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.rav, har: 'krull' });   // two teachers in their own room
const EXP = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.rav, har: 'lang', glasogon: true });                             // in the school office
const hemflagga = (x, y, w, h) => rr(x, y, w, h, 4, F.orange, 0) + fl(`M${x} ${y} h${w / 2} v${h / 2} h${-w / 2}Z M${x + w / 2} ${y + h / 2} h${w / 2} v${h / 2} h${-w / 2}Z`, F.lila) + rr(x, y, w, h, 4, 'none', 6);   // a flag that no country has
const huset = (x, y, s) => stor(x, y, s, K.hus(0, 0, 1, F.gradde, F.rod) + rr(-20, -56, 40, 56, 3, F.brun));
const lur = (x, y, r, s = 1) => at(x, y, s, ror('M0 -30 Q-20 0 0 30', F.rod, 11) + ror('M0 -30 H9 M0 30 H9', F.rod, 15), r);

export const B = {
  // ---- signs
  plus: (p) => tecken('M150 24 V164 M80 94 H220') + brick(ap(48) + ap(110)) + ap(204) + ror('M272 330 L252 276', p.shirt, 24) + nh(p, 240, 256, -38, 1),
  minus: tecken('M72 100 H228') + brick(ap(48) + ap(116) + blek(ap(240))),
  ganger: tecken('M100 48 L200 148 M200 48 L100 148') + [54, 150, 246].map((x) => rr(x - 44, 196, 88, 90, 16, VIT) + ap(x - 17, 252, .8) + ap(x + 17, 232, .8)).join(''),
  delat_med: tecken('M72 96 H228') + ci(150, 38, 20, F.sjo) + ci(150, 154, 20, F.sjo) + hylla(78) + hylla(222),
  lika_med: tecken('M72 68 H228 M72 134 H228') + [80, 220].map((x) => rr(x - 66, 196, 132, 90, 16, VIT) + [[-34, 262], [0, 224], [34, 262]].map(([a, y]) => ci(x + a, y - 2, 15, F.rod, 7)).join('')).join(''),

  // ---- parts
  halften: at(156, 150, 1, blek(bit('halva_b', 'M0 -132 A132 132 0 0 1 0 132Z'))) + at(140, 150, 1, bit('halva_a', 'M0 -132 A132 132 0 0 0 0 132Z')),
  fjardedel: at(142, 158, 1, blek(bit('kvart_b', 'M0 0 V-132 A132 132 0 1 0 132 0Z'))) + at(158, 142, 1, bit('kvart_a', 'M0 0 V-132 A132 132 0 0 1 132 0Z')),
  dubbelt: (() => { const glass = (x, kulor) => sh(`M${x - 42} 170 L${x - 8} 276 Q${x} 286 ${x + 8} 276 L${x + 42} 170Z`, F.tra) + st(`M${x - 18} 176 L${x + 14} 240 M${x + 18} 176 L${x - 14} 240`, INK, 5) + kulor.map((c, i) => ci(x, 142 - i * 70, 48, c)).join(''); return blek(glass(76, [F.ros])) + glass(212, [F.ros, F.ros]); })(),
  bokstaver: klossar('M-24 32 L0 -32 L24 32 M-14 12 H14', 'M-18 -32 V32 H2 C28 32 28 -2 2 -2 H-18 M-18 -32 H0 C22 -32 22 -2 0 -2', 'M22 -20 C6 -42 -24 -30 -24 0 C-24 30 6 42 22 20'),
  siffror: klossar('M-14 -16 L6 -32 V32', 'M-20 -16 C-18 -40 20 -38 20 -14 C20 4 -8 16 -20 32 H22', 'M-18 -32 H18 L-2 -8 C26 -8 26 32 -2 32 Q-14 32 -20 22'),

  // ---- papers and things
  omdome: (p) => rr(24, 10, 252, 280, 10, VIT) + huvud(tofs(p) ? 88 : 84, 68, p, 'glad', { s: tofs(p) ? .48 : .56 }) + st(vag(140, 52, 6) + vag(140, 80, 4), F.sjo, 7)
    + [142, 194, 246].map((y, r) => [0, 1, 2].map((i) => { const q = smiley(126 + i * 54, y, [F.blad, F.sol, F.rav][i], [10, 0, -10][i], 21); return i === [0, 1, 0][r] ? q : blek(q); }).join('')).join('') + rr(48, 122, 36, 40, 4, F.rod, 7) + st('M58 124 V160', INK, 5) + K.boll(66, 194, 18, F.sjo) + vrid(-45, 53, 260, st('M0 0 H36', INK, 19) + st('M0 0 H36', F.sol, 7)) + penna(150, 256, 14, 104),
  elevrad: (p) => { const [a, b, c, d] = andra(p, 4), s = .56, sida = (k, x, d) => barn(k, x, s, (q) => sitt({ hals: q(x, 178), hoft: q(x, 230), huvud: q(x, 140), hs: tofs(k) ? .78 : 1, blick: -d * 7, face: 'glad' })) + armen(k, x, s, [x + d * 15, 188], [x + d * 45, 184], [x + d * 47, 138], { handen: false }) + hand(k, x + d * 47, 136, .36, d * 4, -d) + armen(k, x, s, [x - d * 15, 188], [x - d * 26, 208], [x - d * 12, 220]),
      rygg = (k, x) => sh(`M${x - 42} 292 C${x - 42} 268 ${x - 22} 262 ${x} 262 C${x + 22} 262 ${x + 42} 268 ${x + 42} 292Z`, k.shirt) + nacke(x, 234, k, tofs(k) ? .46 : .54);   // pupils only: the one in the middle leads with the gavel, two vote
    return skolan(150, 99, .52, .8) + barn(p, 150, s, (q) => sitt({ hals: q(150, 178), hoft: q(150, 230), huvud: q(150, 140), hs: tofs(p) ? .74 : 1, face: 'oppen' })) + sida(a, 72, -1) + sida(b, 228, 1) + rr(14, 206, 272, 48, 24, F.tra)
      + el(172, 240, 27, 9, F.brun, 7) + vrid(-20, 172, 212, ror('M0 0 H-44', F.ljus, 7) + rr(-15, -20, 30, 40, 7, F.brun)) + armen(p, 150, s, [135, 188], [114, 208], [131, 227]) + rygg(c, 58) + rygg(d, 242); },
  skolskylt: sh('M8 214 Q8 204 18 204 H282 Q292 204 292 214 V274 Q292 286 280 286 H20 Q8 286 8 274Z', F.blad) + stor(186, 212, .78, skola(0, 0, 1)) + ror('M44 220 V270 M158 220 V270', F.gra, 10) + rr(12, 108, 182, 122, 14, F.natt) + K.vaska(62, 176, .76, F.rod) + penna(108, 208, -50, 76),
  skoluppsats: vrid(5, 160, 160, rr(-92, -126, 196, 242, 8, F.is)) + rr(26, 26, 206, 260, 8, VIT) + st(vag(112, 64, 5), F.rod, 9) + [106, 138, 170, 202, 234].map((y, i) => st(vag(50, y, i === 4 ? 4 : 8), INK, 6)).join('') + ror('M56 58 V26 Q56 12 70 12 Q84 12 84 26 V74 Q84 86 74 86 Q66 86 66 76 V38', F.sjo, 4) + penna(150, 238, -38, 118),
  skolnyckel: st('M76 98 Q76 158 150 166', INK, 17) + skolan(150, 284, .76, .95) + st('M76 98 Q76 158 150 172', F.rod, 6) + ci(150, 172, 6, INK, 0) + ror('M100 74 H276', F.sol, 18) + ror('M228 88 V116 M264 88 V116', F.sol, 14) + st('M100 74 H276', F.sol, 18) + ci(76, 74, 54, F.sol) + ci(76, 74, 23, VIT),
  nationella_prov: rr(18, 14, 198, 272, 8, VIT) + flagga(62, 38, 110, 68) + [142, 184, 226].map((y, i) => rr(42, y - 13, 28, 28, 4, i < 2 ? F.is : VIT, 6) + st(vag(88, y, i === 2 ? 3 : 5, 10), INK, 6)).join('') + st('M48 140 L55 148 L68 128 M48 182 L55 190 L68 170', F.tall, 7) + K.klocka(236, 72, 54) + penna(142, 250, -34, 116),
  loggbok: sh('M150 62 Q82 34 12 50 V262 Q82 246 150 274 Q218 246 288 262 V50 Q218 34 150 62Z', F.rod) + sh('M150 60 Q88 34 28 46 V238 Q88 226 150 252 Q212 226 272 238 V46 Q212 34 150 60Z', VIT, 7) + st('M150 62 V250', INK, 7) + huset(88, 156, .62) + skolan(212, 158, .42, .7) + st(vag(46, 186, 5) + vag(46, 212, 3), F.sjo, 7) + st(vag(166, 194, 5) + vag(166, 218, 3), F.lila, 7),

  // ---- people and rooms
  modersmal: (p) => { const m = V({ skin: p.skin, hair: p.hair, shirt: inte(p, F.tall, F.ros), har: p.har === 'sjal' ? 'sjal' : 'lang' }), q0 = van(p), s = .64, x = 142;   // at home we speak our own language: one bubble for the two of them; the classmate's is another
    return golv + blek(barn(q0, 246, .6, () => ({ face: 'skrattar' })) + K.pratbubbla(204, 40, 88, 64, -1) + flagga(219, 53, 58, 38))
      + sh('M30 8 H162 Q180 8 180 26 V72 Q180 90 162 90 H154 L142 110 L128 90 H92 L72 104 L66 90 H30 Q12 90 12 72 V26 Q12 8 30 8Z', VIT) + fl('M34 22 H76 V76 H34Z', F.blad) + fl('M75 22 H117 V76 H75Z', F.sol) + fl('M116 22 H158 V76 H116Z', F.lila) + rr(34, 22, 124, 54, 4, 'none', 7) + K.hjarta(96, 50, .62, VIT)
      + vuxen(m, 62, .72, () => ({ face: 'skrattar', blick: 7, h: null })) + armen(m, 62, .72, [82, 182], [112, 200], [150, 204], { handen: false }) + barn(p, x, s, () => ({ face: 'skrattar', blick: -6 })) + ci(x + 20, 214, 9, m.skin, 7); },
  slojdsal: rum(rr(40, 34, 220, 104, 8, F.ljus) + ci(68, 50, 4, INK, 0) + at(66, 66, 1, sh('M22 -10 L104 4 V22 H22Z', F.stal, 7) + st('M30 22 l6 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7', INK, 5) + sh('M-14 -14 H26 V30 H-14 Q-22 8 -14 -14Z', F.lila, 7) + ci(4, 8, 8, F.ljus, 6))
    + at(208, 54, 1, rr(-7, 0, 14, 70, 5, F.tra, 7) + sh('M-28 -8 H20 Q34 -6 36 10 H20 V14 H-28Z', F.gra, 7)) + ror('M76 118 H142', F.sol, 7) + ror('M118 118 H142', F.stal, 6), F.gradde, F.gra, 232)
    + ror('M74 208 V262 M242 208 V262', F.tra, 16) + rr(66, 236, 184, 16, 5, F.tra, 7) + rr(50, 184, 220, 32, 6, F.tra) + rr(28, 176, 26, 48, 5, F.bark) + rr(58, 166, 160, 20, 3, F.ljus) + sh('M104 166 V148 Q104 140 112 140 H190 Q200 140 200 150 V166Z', F.bark) + sh('M122 140 Q116 118 132 114 Q140 120 138 140Z', F.bark, 7) + sh('M160 140 L172 116 L184 120 L176 140Z', F.stal, 7) + st('M84 160 q-12 -16 4 -20 q12 0 6 12', F.tra, 6),
  lararrum: (() => { const x = 106, y = 216, hylla = [0, 1].map((r) => [0, 1, 2, 3].map((k) => rr(28 + k * 25, 28 + r * 28, 25, 28, 2, F.ljus, 5) + rr(32 + k * 25, 43 + r * 28 - (r + k) % 2 * 5, 17, 10 + (r + k) % 2 * 5, 1, [VIT, F.sol, VIT, F.rosa][(r + k) % 4], 4)).join('')).join('');   // pigeonholes with papers
    return rum(hylla + rr(206, 22, 72, 204, 4, F.natt) + sh('M206 22 L272 30 V240 L206 226Z', F.rav) + rr(212, 36, 56, 46, 4, VIT, 5) + skolan(240, 77, .19, .4)
      + rr(142, 108, 58, 118, 4, F.tra) + rr(136, 98, 70, 13, 4, F.brun, 6) + sh('M146 98 V38 Q146 32 152 32 H196 V52 H164 V88 H196 V98Z', F.gra, 7) + ci(180, 42, 4, F.rod, 0) + st('M180 54 V60', INK, 6) + sh('M169 66 H193 L189 88 H173Z', VIT, 5) + fl('M173 74 H189 L187 85 H175Z', F.brun))
      + [[LAR3, x, -4, 'glad'], [LAR4, y, -7, 'skrattar']].map(([k, u, b, f]) => vuxen(k, u, .7, (q) => sitt({ hals: q(u, 180), hoft: q(u, 226), huvud: q(u, 142), blick: b, face: f }))).join('') + ror('M40 254 V276 M260 254 V276', F.tra, 8) + sh('M36 208 H264 L286 256 H14Z', F.tra)
      + [F.sjo, F.rod, F.blad, F.sol, F.lila].map((c, i) => rr(20 + (i % 2) * 5, 236 - i * 13, 48, 13, 3, c, 6)).join('') + sh('M88 216 H146 L152 246 H80Z', VIT, 6) + st('M92 232 l6 7 l12 -15', F.rod, 6) + armen(LAR3, x, .7, [86, 192], [76, 212], [92, 226]) + armen(LAR3, x, .7, [126, 192], [160, 212], [139, 226], { handen: false }) + st('M120 238 L146 188', INK, 18) + st('M122 234 L146 188', F.rod, 8) + ci(135, 217, 9, LAR3.skin, 6)
      + at(204, 212, 1, st('M-20 -12 q-22 0 -18 18 q4 12 19 11', INK, 7) + sh('M-24 -26 H24 V14 Q24 24 14 24 H-14 Q-24 24 -24 14Z', F.sjo) + el(0, -25, 24, 7, F.brun, 6)) + armen(LAR4, y, .7, [236, 192], [256, 214], [228, 214]); })(),
  expedition: (p) => { const x = 104, c = 214; return rr(10, 10, 280, 276, 14, F.sol) + rr(30, 86, 240, 122, 8, F.is) + rr(186, 96, 70, 80, 4, F.tra, 7) + [F.rod, F.sjo, F.blad, F.lila].map((k, i) => rr(194 + i * 13.5, 102, 13.5, 32, 2, k, 5)).join('') + klipp('exped', '<path d="M30 86 H270 V208 H30Z"/>', vuxen(EXP, x, .84, (q) => sitt({ hals: q(x, 184), hoft: q(x, 250), huvud: q(x, 144), face: 'glad', blick: 6 }))) + lur(156, 146, -8, .86) + armen(EXP, x, .84, [128, 196], [172, 204], [156, 158]) + rr(30, 86, 240, 122, 8, 'none')
    + rr(18, 202, 264, 24, 8, F.tra) + rr(38, 184, 56, 11, 2, VIT, 6) + rr(34, 194, 56, 11, 2, VIT, 6) + sh('M112 204 Q112 184 130 184 Q148 184 148 204Z', F.stal, 7) + ci(130, 180, 5, INK, 0) + rr(76, 16, 148, 66, 8, VIT, 7) + skolan(150, 76, .34, .65) + sh(`M${c - 48} 286 C${c - 48} 254 ${c - 26} 246 ${c} 246 C${c + 26} 246 ${c + 48} 254 ${c + 48} 286Z`, p.shirt) + nacke(c, 212, p, tofs(p) ? .54 : .6); },
  resurslarare: (p) => { const x = tofs(p) ? 100 : 88; return blek(tavla(84, 8, 206, 118) + vuxen(LARARE2, 50, .5, (q) => sitt({ hals: q(50, 78), hoft: q(50, 130), huvud: q(50, 46), h: [q(84, 84), q(104, 62)] })) + st(vag(170, 52, 5) + vag(170, 80, 4), VIT, 7)) + vuxen(RESURS, 208, .92, (q) => sitt({ hals: q(208, 172), hoft: q(216, 240), huvud: q(196, 126), lut: -8, blick: -8, face: 'glad' })) + armen(RESURS, 208, .92, [184, 186], [150, 196], [128, 206], { handen: false })
      + barn(p, x, .84, (q) => sitt({ hals: q(x, 192), hoft: q(x, 240), huvud: q(x, 142), hs: tofs(p) ? .8 : .94, blick: 3, face: 'glad' })) + bank(16, 284, 230) + sh('M72 220 H164 L172 243 H64Z', VIT, 7) + st(vag(84, 233, 3), F.sjo, 5) + armen(p, x, .84, [x - 23, 204], [x - 44, 226], [x - 20, 240]) + krita(x + 38, 238, -48, F.rod) + armen(p, x, .84, [x + 23, 204], [x + 48, 214], [x + 48, 228]) + armen(RESURS, 208, .92, [234, 186], [246, 226], [194, 234], { handen: false }) + pek(RESURS, 188, 232, 174, 28); },
  diktamen: (p) => { const x = tofs(p) ? 84 : 74; return golv + K.pratbubbla(66, 8, 116, 66, 1) + st(vag(84, 32, 4, 10) + vag(84, 54, 4, 10), F.sjo, 7) + vuxen(LARARE, 228, .92, () => ({ face: 'oppen', blick: -6, v: null, h: null })) + barn(p, x, .78, (q) => sitt({ hals: q(x, 176), hoft: q(x, 226), huvud: q(x, 128), hs: tofs(p) ? .82 : .95, blick: 3, face: 'lugn' }))
      + bank(8, 158, 214) + sh('M44 204 H128 L138 232 H36Z', VIT, 7) + st(vag(56, 220, 3, 9), F.sjo, 7) + armen(p, x, .78, [x - 21, 188], [x - 44, 208], [x - 26, 228]) + krita(112, 220, -48, F.rod) + armen(p, x, .78, [x + 21, 188], [x + 54, 208], [124, 204]) + K.bok(224, 178, .74, F.rod) + armen(LARARE, 228, .92, [201, 156], [172, 178], [176, 198]) + armen(LARARE, 228, .92, [255, 156], [284, 178], [272, 198]); },
  tangentbordstraning: (p) => { const C = [F.ros, F.sol, F.blad, F.sjo, F.sjo, F.blad, F.sol, F.ros]; return rr(8, 10, 284, 176, 18, F.gra) + [0, 1, 2, 3].map((r) => C.map((c, i) => rr(20 + i * 33, 22 + r * 39, 29, 33, 6, c, 6)).join('')).join('')
      + narm(p, 'M62 330 L80 262') + narm(p, 'M238 330 L220 262') + hand(p, 84, 236, 1.14, -3, 1) + hand(p, 216, 236, 1.14, 3, -1); },
  skolbuss: stor(206, 128, .56, skola(0, 0, 1)) + K.golv(284, 8, 292) + rr(12, 104, 268, 142, 30, F.sol) + fl('M16 196 H222 V210 H16Z', INK) + [[32, BARN.nils], [92, BARN.mei], [152, BARN.omar]].map(([x, b], i) => klipp('skolbuss' + i, `<rect x="${x}" y="124" width="54" height="58" rx="8"/>`, fl(`M${x} 124 h54 v58 h-54Z`, F.is) + huvud(x + 27, 160, b, ['glad', 'skrattar', 'glad'][i], { s: .42 })) + rr(x, 124, 54, 58, 8, 'none')).join('') + rr(222, 126, 42, 108, 8, F.is, 7) + st('M243 128 V232', INK, 6) + ci(278, 214, 9, VIT, 6)
    + [76, 184].map((x) => ci(x, 248, 32, F.natt) + ci(x, 248, 12, F.stal, 6)).join(''),
};
