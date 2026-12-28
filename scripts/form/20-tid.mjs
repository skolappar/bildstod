// Time. A few families, each with one system:
//   parts of the day – the same child at the same window; the sun or the moon and the sky move
//   seasons – the same tree and the same child; the year is the four trees
//   weekdays – the seven colours of Swedish schools in a row, the day itself large in front
//   months – a calendar page with one Swedish scene, the band has the colour of the season
//   clock words – the same clock, the time that passes is yellow
//   today, yesterday, tomorrow, after – cards as in nu, sedan, fore (18-kropp)
import * as K from './kit.mjs';
import { barn, van, tofs, inte, ga, ryggsack, blek, skola } from './delar.mjs';
const { F, INK, BARN, st, sh, fl, el, ci, rr, ror, at, huvud, figur } = K;
const VIT = '#fff', G = K.golv(276, 14, 286);

// A part in another size with the line as wide as everywhere else (as in 18-kropp).
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);
const halvtjock = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * 1.35).toFixed(2)}"`), r);      // small things far away: a somewhat thinner line
const prickar = (l, c = F.sol, r = 5) => l.map(([x, y]) => ci(x, y, r, c, 0)).join('');
const flinga = (x, y, r = 14, c = F.sjo) => st([0, 60, 120].map((v) => { const a = v * Math.PI / 180 + Math.PI / 6, q = Math.cos(a) * r, s = Math.sin(a) * r; return `M${(x - q).toFixed(1)} ${(y - s).toFixed(1)} L${(x + q).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(' '), c, 6);
const stjarna = (x, y, r, c = F.sol, w = 7) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; return `${(x + q * Math.cos(v)).toFixed(1)} ${(y + q * Math.sin(v)).toFixed(1)}`; }).join(' L') + 'Z', c, w);
const lov = (x, y, r, c, s = 1) => at(x, y, s, st('M0 16 V26', INK, 6) + sh('M0 -20 Q22 -4 0 18 Q-22 -4 0 -20Z', c, 6), r);      // as in krafsa_lov
const blom = (x, y, c, r = 7) => [0, 1, 2, 3, 4].map((i) => ci(+(x + r * 1.35 * Math.sin(i * 1.257)).toFixed(1), +(y - r * 1.35 * Math.cos(i * 1.257)).toFixed(1), r, c, 4)).join('') + ci(x, y, r * .75, F.sol, 0);

// ---- parts of the day: a window, 30-270 x 26-170 inside
const KULLE = 'M30 148 Q92 106 156 138 Q214 116 270 140 V172 H30Z';
const fonster = (himmel, sol, mark = F.blad) => fl('M26 24 H274 V174 H26Z', himmel) + sol + fl(KULLE, mark) + st('M30 148 Q92 106 156 138 Q214 116 270 140', INK, 6)
  + ror('M150 26 V170', VIT, 3) + ror('M34 24 H266 V172 H34Z', VIT, 9) + rr(20, 166, 260, 22, 9, VIT);
const natt = (p) => { const c = inte(p, F.lila, F.sjo); return { ...p, shirt: c, pants: c }; };                    // pyjamas with dots (13-vardag)
const PRICK = prickar([[136, 196], [162, 190], [150, 216], [128, 222], [172, 218]]);
const sover = (p) => K.sang(huvud(104, 158, p, 'sover', { lut: -14, s: .8 }), K.tacke(inte(p, F.sjo, F.lila), 132));

// ---- seasons
const traden = (x, y, s, krona) => stor(x, y, s, K.trad(0, 0, 1).replace(F.tall, krona));
const SNO = 'M-58 -98 L-44 -92 M46 -96 L60 -102 M-40 -134 L-34 -128 M36 -130 L42 -138 M-6 -152 H4 M-22 -112 L-16 -106';
const kalt = (x, y, s, sno = true) => stor(x, y, s, ror('M0 -56 Q-26 -74 -34 -128 M-26 -90 L-56 -98 M0 -56 Q28 -78 36 -132 M27 -92 L58 -102 M0 -56 V-148 M0 -100 L-18 -112 M0 -114 L16 -126', F.brun, 4) + sh('M-13 0 Q-6 -34 -9 -68 H9 Q6 -34 13 0Z', F.brun)
  + (sno ? st(SNO, INK, 16) + st(SNO, VIT, 7) : ''));
const marken = (c, y = 262) => sh(`M10 ${y + 10} Q10 ${y - 2} 26 ${y - 2} Q90 ${y - 14} 150 ${y - 4} Q220 ${y - 12} 276 ${y - 2} Q290 ${y} 290 ${y + 12} V278 Q290 288 278 288 H22 Q10 288 10 278Z`, c);
const PRIDE = [[-34, -118], [2, -134], [34, -112], [-48, -84], [-12, -96], [22, -80], [52, -80]];
const varblom = (x, y, s, r = 7) => PRIDE.slice(0, 6).map(([a, b]) => blom(x + a * s, y + b * s, F.rosa, r)).join('');
const luva = (c) => (q) => at(q[0], q[1], q[2], ci(0, -104, 15, VIT) + sh('M-68 -22 C-70 -76 -38 -96 0 -96 C38 -96 70 -76 68 -22Z', c) + rr(-76, -40, 152, 28, 14, VIT));     // as in 9-fordon-fest
const slips = (c) => rr(116, 160, 68, 22, 10, c) + sh('M160 176 H182 L186 216 H162Z', c);                                             // a scarf on a figure

// ---- weekdays: the colours of Swedish schools
const DAG = [F.blad, F.sjo, VIT, F.bark, F.sol, F.rosa, F.rod];
const BLACK = [INK, INK, INK, VIT, INK, INK, VIT];
// Letters drawn with one round pen, the baseline at 0: [width, path, points]
const BOK = {
  M: [84, 'M0 0 V-110 L42 -44 L84 -110 V0'], T: [80, 'M0 -110 H80 M40 -110 V0'], O: [92, 'M46 -110 C-15 -110 -15 0 46 0 C107 0 107 -110 46 -110Z'], F: [64, 'M0 0 V-110 H64 M0 -58 H52'], L: [60, 'M0 -110 V0 H60'],
  S: [70, 'M66 -94 C54 -116 4 -116 4 -82 C4 -50 70 -62 70 -29 C70 8 12 6 0 -18'],
  a: [64, 'M64 -72 V0 M64 -36 C64 -84 0 -84 0 -36 C0 12 64 12 64 -36'], i: [0, 'M0 -72 V0'], n: [58, 'M0 -72 V0 M0 -36 C2 -84 58 -84 58 -38 V0'], o: [68, 'M34 -72 C-11 -72 -11 0 34 0 C79 0 79 -72 34 -72Z'], r: [40, 'M0 -72 V0 M0 -34 Q4 -72 40 -70'],
};
const ord = (x, y, s, c, a, b, over = '') => {                                             // two letters, centred on x, the baseline at y
  const [w1, d1] = BOK[a], [w2, d2] = BOK[b], w = w1 + 38 + w2, p = w1 + 38, m = p + w2 / 2, P = 21;
  return at(x - w * s / 2, y, s, st(d1, c, P) + at(p, 0, 1, st(d2, c, P)) + (over === 'ring' ? `<circle cx="${m}" cy="-112" r="12" fill="none" stroke="${c}" stroke-width="10"/>` : over === 'prickar' ? ci(m - 20, -106, 12, c, 0) + ci(m + 20, -106, 12, c, 0) : over === 'prick' ? ci(m, -106, 13, c, 0) : ''));
};
const NAMN = [['M', 'a', 'ring'], ['T', 'i', 'prick'], ['O', 'n'], ['T', 'o'], ['F', 'r'], ['L', 'o', 'prickar'], ['S', 'o', 'prickar']];
const RX = (i) => 12 + i * 40, RB = 36, ruta = (i, x = RX(i)) => rr(x, 14, RB, 40, 8, DAG[i], 7);
// a day: the whole week in a small row, and the day's own square grown into a large card
const flik = (i) => { const a = RX(i), b = a + RB; return sh(`M${a} 22 Q${a} 14 ${a + 8} 14 H${b - 8} Q${b} 14 ${b} 22 V70` + (i < 6 ? ' H268 Q288 70 288 90' : '') + ' V266 Q288 286 268 286 H32 Q12 286 12 266' + (i ? ` V90 Q12 70 32 70 H${a}` : '') + 'Z', DAG[i]); };
const dag = (i) => DAG.map((_, n) => (n === i ? '' : ruta(n))).join('') + flik(i) + ord(150, 234, 1.05, BLACK[i], ...NAMN[i]);
const helgkort = (i, x) => rr(x, 74, 136, 212, 20, DAG[i]) + ord(x + 68, 206, .47, BLACK[i], ...NAMN[i]);

// ---- months: a calendar page with room for a picture, 24-276 x 74-278
const sida = (band, himmel, inre) => rr(20, 26, 260, 260, 20, himmel) + inre + st('M40 26 H260 Q280 26 280 46 V266 Q280 286 260 286 H40 Q20 286 20 266 V46 Q20 26 40 26Z', INK, 8)
  + sh('M20 74 V46 Q20 26 40 26 H260 Q280 26 280 46 V74Z', band) + ror('M84 12 V46 M216 12 V46', F.stal, 9);
const MARK = (y, c) => fl(`M22 ${y} Q90 ${y - 18} 150 ${y - 4} Q214 ${y - 16} 278 ${y} V266 Q278 284 260 284 H40 Q22 284 22 266Z`, c) + st(`M22 ${y} Q90 ${y - 18} 150 ${y - 4} Q214 ${y - 16} 278 ${y}`, INK, 7);
const V_ = F.sjo, VA = F.blad, SO = F.sol, HO = F.orange;
const snodroppe = (x, y, d = 1, h = 100) => ror(`M${x} ${y} C${x - 6 * d} ${y - h * .6} ${x - 2 * d} ${y - h} ${x + 18 * d} ${y - h - 6} Q${x + 34 * d} ${y - h - 4} ${x + 34 * d} ${y - h + 12}`, F.blad, 4) + sh(`M${x} ${y} Q${x - 26 * d} ${y - 26} ${x - 24 * d} ${y - 68} Q${x - 4 * d} ${y - 44} ${x} ${y}Z`, F.blad, 6)
  + at(x + 34 * d, y - h + 12, 1, sh('M-4 6 C-34 16 -34 46 -24 54 Q-10 46 -4 6Z M4 6 C34 16 34 46 24 54 Q10 46 4 6Z', VIT, 6) + sh('M0 4 C-20 22 -16 52 0 60 C16 52 20 22 0 4Z', VIT, 6) + ci(0, 4, 8, F.tall, 5));
const tulpan = (x, y, c, h = 78) => ror(`M${x} ${y} V${y - h}`, F.blad, 5) + sh(`M${x} ${y} Q${x - 34} ${y - 14} ${x - 34} ${y - 58} Q${x - 8} ${y - 40} ${x} ${y}Z M${x} ${y} Q${x + 34} ${y - 14} ${x + 34} ${y - 52} Q${x + 8} ${y - 40} ${x} ${y}Z`, F.blad, 6)
  + at(x, y - h - 20, 1, sh('M-28 -26 Q-14 -22 -10 -10 Q-8 -30 0 -36 Q8 -30 10 -10 Q14 -22 28 -26 C36 10 22 28 0 28 C-22 28 -36 10 -28 -26Z', c, 7));
const krafta = at(0, 0, 1, st('M-14 -52 Q-26 -84 -48 -86 M14 -52 Q26 -84 48 -86', INK, 6)
  + [-1, 1].map((d) => ror(`M${24 * d} -4 L${54 * d} -14 M${26 * d} 14 L${58 * d} 14 M${24 * d} 30 L${52 * d} 42`, F.rod, 3) + ror(`M${22 * d} -26 Q${56 * d} -28 ${66 * d} -52`, F.rod, 8) + at(68 * d, -76, 1, `<g transform="scale(${d} 1)">` + sh('M-12 24 C-30 4 -26 -26 -4 -36 Q-6 -16 4 -6 Q8 -24 26 -28 C34 -2 22 22 6 28Z', F.rod, 7) + '</g>', 8 * d)).join('')
  + sh('M-17 78 Q-44 72 -48 98 Q-24 110 0 92 Q24 110 48 98 Q44 72 17 78Z', F.rod, 7) + sh('M-26 20 H26 L18 84 Q0 92 -18 84Z', F.rod, 7) + st('M-23 42 Q0 50 23 42 M-19 62 Q0 70 19 62', INK, 6) + sh('M0 -62 C24 -52 34 -22 30 22 Q0 34 -30 22 C-34 -22 -24 -52 0 -62Z', F.rod) + ci(-11, -36, 5, INK, 0) + ci(11, -36, 5, INK, 0));
const svamp = (x, y, s, c, r = 0) => stor(x, y, s, sh('M-13 34 Q-10 6 -12 -8 H12 Q10 6 13 34 Q0 42 -13 34Z', F.gradde) + sh('M-42 -4 C-42 -50 42 -50 42 -4 Q0 8 -42 -4Z', c), r);
const LONN = 'M0 -78 L14 -44 L34 -54 L32 -30 L70 -34 L56 -10 L74 4 L38 20 L42 38 L6 30 L0 34 L-6 30 L-42 38 L-38 20 L-74 4 L-56 -10 L-70 -34 L-32 -30 L-34 -54 L-14 -44Z';
const lonn = (x, y, s, c, r) => stor(x, y, s, st('M0 30 Q2 52 10 66', INK, 8) + sh(LONN, c) + st('M0 24 V-34 M0 14 L34 -14 M0 14 L-34 -14', INK, 5), r);
const semla = at(150, 176, 1, el(0, 72, 112, 22, VIT) + sh('M-88 14 C-90 62 -60 74 0 74 C60 74 90 62 88 14Z', F.tra) + sh('M-92 10 Q-98 -16 -72 -14 Q-60 -34 -40 -18 Q-20 -36 0 -18 Q20 -36 40 -18 Q60 -34 72 -14 Q98 -16 92 10 Q80 34 58 22 Q44 38 26 24 Q0 40 -22 24 Q-44 38 -58 22 Q-82 34 -92 10Z', VIT) + sh('M0 -86 C32 -84 56 -54 64 -20 Q0 -4 -64 -20 C-56 -54 -32 -84 0 -86Z', F.tra) + prickar([[-20, -50], [8, -62], [26, -38], [-2, -34], [-38, -32]], VIT, 6));
const ljusstake = (x, y) => { const l = [[-84, 28], [-56, 14], [-28, 0], [0, -14], [28, 0], [56, 14], [84, 28]];
  return sh(`M${x - 98} ${y + 44} L${x} ${y - 10} L${x + 98} ${y + 44} V${y + 62} H${x - 98}Z`, F.rod) + l.map(([a, b]) => rr(x + a - 7, y + b - 22, 14, 34, 3, VIT, 6) + sh(`M${x + a} ${y + b - 50} Q${x + a - 13} ${y + b - 30} ${x + a} ${y + b - 25} Q${x + a + 13} ${y + b - 30} ${x + a} ${y + b - 50}Z`, F.sol, 5)).join(''); };
// ---- clock: the clock of 8-saker, the time that passes in yellow
const vrid = (a, i) => at(150, 150, 1, i, a);
const sektor = (v, r = 98, x = 150, y = 150, c = F.sol) => { if (v >= 360) return ci(x, y, r, c, 0); const a = v * Math.PI / 180; return fl(`M${x} ${y} V${y - r} A${r} ${r} 0 ${v > 180 ? 1 : 0} 1 ${(x + r * Math.sin(a)).toFixed(1)} ${(y - r * Math.cos(a)).toFixed(1)}Z`, c); };
const ur = (v) => ci(150, 150, 128, F.rod) + ci(150, 150, 102, VIT) + sektor(v) + ci(150, 150, 102, 'none') + [...Array(12)].map((_, i) => vrid(i * 30, st(`M0 -${i % 3 ? 84 : 76} V-88`, INK, i % 3 ? 5 : 8))).join('')
  + st('M150 150 V56', INK, v >= 360 ? 13 : 7) + (v >= 360 ? '' : vrid(v, st('M0 0 V-88', INK, v < 30 ? 7 : 13))) + ci(150, 150, 10, INK);
// one minute: every minute of the clock marked, and the first one, exactly 6 degrees, filled
const minuten = ci(150, 150, 128, F.rod) + ci(150, 150, 106, VIT) + [...Array(60)].map((_, i) => (i < 2 ? '' : vrid(i * 6, st(`M0 -${i % 5 ? 92 : i % 15 ? 84 : 76} V-97`, INK, i % 5 ? 2.5 : i % 15 ? 5 : 8)))).join('')
  + sh(`M150 150 V44 A106 106 0 0 1 ${(150 + 106 * Math.sin(Math.PI / 30)).toFixed(2)} ${(150 - 106 * Math.cos(Math.PI / 30)).toFixed(2)}Z`, F.sol, 3.5) + ci(150, 150, 10, INK);
// a timer that counts down: the red that is left shrinks towards the top
const timer = (x, y, kvar, s = 1) => { const a = kvar * Math.PI / 180, r = 48; return at(x, y, s, rr(-68, -68, 136, 136, 24, F.stal) + ci(0, 0, 56, VIT, 7) + fl(`M0 0 V-${r} A${r} ${r} 0 ${kvar > 180 ? 1 : 0} 0 ${(-r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}Z`, F.rod)
  + st(`M0 0 L${(-40 * Math.sin(a)).toFixed(1)} ${(-40 * Math.cos(a)).toFixed(1)}`, INK, 8) + ci(0, 0, 8, INK, 0)); };

// ---- cards: now, before, after
const blad = (x, y, w, h, c, i) => rr(x, y, w, h, 16, VIT) + sh(`M${x} ${y + h * .22} V${y + 16} Q${x} ${y} ${x + 16} ${y} H${x + w - 16} Q${x + w} ${y} ${x + w} ${y + 16} V${y + h * .22}Z`, c) + ror(`M${x + w * .28} ${y - 10} V${y + 10} M${x + w * .72} ${y - 10} V${y + 10}`, F.stal, w > 100 ? 7 : 4) + i;
const pil = (x1, x2, y, c) => ror(`M${x1} ${y} H${x2} M${x2 - 17} ${y - 17} L${x2} ${y} L${x2 - 17} ${y + 17}`, c, 9);
const nattmane = (x) => stor(x, 157, .52, K.mane(0, 0));
const maten = (x, y, s = 1) => at(x, y, s, ci(0, 0, 48, VIT, 7) + [[-17, -14], [6, -20], [-5, 4]].map(([a, b]) => ci(a, b, 12.5, F.bark, 6)).join('') + sh('M9 18 Q11 -4 27 -6 Q37 6 25 22 Q15 28 9 18Z', F.sol, 6) + [[-21, 22], [-9, 30], [1, 21]].map(([a, b]) => ci(a, b, 5.5, F.blad, 4)).join(''));

// ---- soon and later: the same child, the same ice cream; the timer says how long there is left
const kula3 = (x, y) => at(x, y, 1, ci(-19, -44, 19, F.brun, 7) + ci(19, -44, 19, F.gradde, 7) + ci(0, -62, 20, F.ros, 7) + sh('M-46 -40 H46 Q42 -8 14 -8 H-14 Q-42 -8 -46 -40Z', F.sjo) + sh('M-20 0 Q-16 -10 0 -10 Q16 -10 20 0Z', F.sjo, 7));
const vantar = (p, snart) => G + ror('M176 246 V272 M260 246 V272', F.tra, 8) + rr(156, 230, 124, 18, 8, F.tra) + (snart ? kula3(218, 228) : blek(kula3(218, 228))) + timer(218, 74, snart ? 22 : 330, .86)
  + barn(p, 82, .8, () => (snart ? { face: 'skrattar', blick: 8, v: [[104, 206], [120, 232]], h: [[204, 206], [234, 196]] } : { face: 'lugn', blick: 8 }));

// ---- a queue at a door; vem: who is in colour (0 = the last, 2 = the first)
const ko = (p, vem) => { const a = van(p), b = Object.values(BARN).find((c) => c !== p && c !== a && !tofs(c) && c.har !== p.har) || BARN.omar;
  const k = (q, x) => at(0, 0, 1, figur(q, { dx: x - 150, s: .74, hs: tofs(q) ? .62 : .72, huvud: [150, 122], blick: 8, tar: [1, 1], v: [[118, 206], [118, 232]], h: [[182, 206], [182, 232]] }));
  const kvar = [0, 1, 2].filter((i) => i !== vem), x = [48, 113, 178], andra = [a, b], ut = blek(kvar.map((i, n) => k(andra[n], x[i])).join(''));
  return G + rr(212, 72, 64, 204, 8, F.ljus) + rr(224, 86, 40, 190, 4, F.rod, 7) + ci(234, 186, 5, F.sol, 5) + ut + k(p, x[vem]); };

const APPLE = st('M0 -16 Q0 -28 8 -32', INK, 6) + sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 7);
const smalt = (p) => (tofs(p) ? { ...p, har: 'lang' } : p);                       // no room for the bunches: the hair hangs down
const PARAPLY = ror('M0 -72 V44 Q0 66 -18 66 Q-34 64 -34 48', F.tra, 7) + sh('M-92 -8 C-90 -62 -48 -90 0 -90 C48 -90 90 -62 92 -8 Q72 -26 48 -8 Q24 -26 0 -8 Q-24 -26 -48 -8 Q-72 -26 -92 -8Z', F.rod) + st('M0 -90 V-98', INK, 10) + st('M0 -88 Q-42 -60 -48 -10 M0 -88 Q42 -60 48 -10', INK, 6);
// a child on a sledge, as in pulka (9-fordon-fest): the curled end and the rope in front, on the right; the runner at 150, 246
const akare = (p) => figur(p, { x: 124, face: 'skrattar', hals: [118, 160], hoft: [100, 214], vb: [[160, 178], [208, 206]], hb: [[176, 182], [228, 208]], tar: [1, 1], v: [[72, 188], [62, 214]], h: [[158, 192], [186, 164]], framfor: luva(F.sjo)([118, 96, 1]) + st('M186 164 Q230 168 262 196', INK, 6) })
  + sh('M34 208 Q34 200 44 204 L62 214 H224 Q246 212 258 186 Q266 174 276 184 Q284 246 226 246 H66 Q36 244 34 208Z', F.rod);
const KORTA = (p) => sh('M106 218 Q150 228 194 218 L197 246 Q172 252 152 246 H148 Q128 252 103 246Z', p.pants);          // shorts over the bare legs
const strut = (x, y) => at(x, y, 1, sh('M-14 -4 L0 40 L14 -4Z', F.tra, 7) + ci(0, -16, 18, F.ros, 7));
const strov = (x, y) => K.droppe(x, y, .95);
const bokstav = (i) => { const [w, d] = BOK['MTOTFLS'[i]], k = .2; return at(-w * k / 2, 11, k, st(d, BLACK[i], 27)); };

const alla = {
  // ---- parts of the day
  morgon: (p) => fonster(F.gradde, K.solen(92, 122, 26)) + G + barn(natt(p), 196, .96, () => ({ face: 'oppen', pa: PRICK, v: [[88, 146], [68, 98]], h: [[212, 146], [232, 98]] })),
  eftermiddag: (p) => rr(12, 12, 276, 276, 36, F.is) + K.solen(238, 86, 21) + fl('M16 214 Q80 196 150 206 T284 200 V254 Q284 284 254 284 H46 Q16 284 16 254Z', F.blad) + st('M12 214 Q80 196 150 206 T288 200', INK, 7)
    + fl('M60 210 H88 Q104 238 160 250 Q220 262 284 252 V262 Q280 284 254 284 H150 Q74 262 60 210Z', F.ljus) + halvtjock(88, 214, .46, skola(0, 0)) + rr(12, 12, 276, 276, 36, 'none')
    + at(0, 0, 1, figur(p, { ...ga, s: .76, dx: 10, hs: tofs(p) ? .86 : 1, v: [[104, 206], [92, 232]], h: [[196, 200], [212, 216]], framfor: ryggsack })),
  kvall: (p) => fonster(F.lila, ci(224, 132, 32, F.rav) + stjarna(196, 56, 12, F.sol, 5) + stjarna(238, 72, 10, F.sol, 5), F.tall) + G
    + barn(natt(p), 106, .96, () => ({ face: 'tander', pa: PRICK, h: [[218, 204], [208, 152]], framfor: ror('M160 136 L216 146', p.shirt === F.sjo ? F.rod : F.sjo, 6) + rr(146, 126, 26, 14, 4, VIT, 5) })),
  natt: (p) => fonster(F.natt, K.mane(226, 78, .84) + stjarna(174, 54, 10, F.sol, 5) + stjarna(178, 100, 9, F.sol, 5) + stjarna(66, 58, 12, F.sol, 5), F.tall) + sover(p),
  midnatt: (p) => fonster(F.natt, K.mane(84, 70, .7) + stjarna(118, 48, 10, F.sol, 5) + stjarna(126, 88, 8, F.sol, 5), F.tall) + ci(212, 86, 64, F.rod) + ci(212, 86, 48, VIT, 7) + st('M212 122 V126 M176 86 H172 M248 86 H252', INK, 6) + st('M212 86 V62', INK, 15) + st('M212 86 V46', INK, 7) + sover(p),
  dygn: (p) => sh('M150 12 H40 Q12 12 12 40 V260 Q12 288 40 288 H150Z', F.is) + sh('M150 12 H260 Q288 12 288 40 V260 Q288 288 260 288 H150Z', F.natt) + K.solen(70, 62, 24) + stor(226, 64, .82, K.mane(0, 0)) + stjarna(184, 46, 10, F.sol, 5) + stjarna(264, 112, 9, F.sol, 5) + stjarna(180, 108, 8, F.sol, 5)
    + sh('M12 244 Q80 232 150 242 V288 H40 Q12 288 12 260Z', F.blad) + figur(smalt(p), { dx: 81 - 150, dy: -10, s: .66, face: 'skrattar', v: [[90, 160], [70, 118]], h: [[210, 160], [230, 118]] })
    + rr(162, 158, 18, 118, 8, F.tra) + rr(174, 206, 84, 44, 20, VIT) + huvud(tofs(p) ? 216 : 214, 186, smalt(p), 'sover', { s: .58, lut: -8 }) + sh('M168 254 V236 Q170 216 192 218 H258 Q276 220 274 254Z', inte(p, F.sjo, F.lila)) + rr(166, 246, 114, 22, 8, F.tra) + rr(264, 208, 18, 68, 8, F.tra),

  // ---- seasons
  var: (p) => marken(F.blad) + traden(96, 266, 1.36, F.blad) + varblom(96, 266, 1.36, 8) + blom(34, 272, F.sol) + blom(146, 274, VIT) + blom(272, 274, F.sol)
    + barn(p, 226, .74, () => ({ blick: -7, v: [[88, 212], [66, 198]], framfor: ror('M66 220 V178', F.blad, 4) + stor(66, 166, 1.3, blom(0, 0, F.sol, 9)) })),
  sommar: (p) => marken(F.blad) + traden(96, 266, 1.36, F.tall) + K.solen(244, 42, 20) + barn(p, 226, .74, () => ({ kort: true, bar: true, pa: KORTA(p), face: 'skrattar', v: [[90, 212], [68, 188]], framfor: strut(66, 158) })),
  host: (p) => marken(F.ljus) + traden(96, 266, 1.36, F.orange) + lov(204, 52, 40, F.rav) + lov(262, 74, -30, F.sol) + lov(28, 238, 70, F.rod) + lov(150, 254, -60, F.rav) + lov(184, 100, -50, F.sol)
    + sh('M18 276 Q30 250 58 262 Q84 246 110 264 Q140 254 152 276Z', F.rav, 7) + lov(54, 270, 60, F.sol) + lov(108, 262, -60, F.rod)
    + barn(p, 230, .74, () => ({ sko: F.tall, v: [[94, 212], [70, 192]], framfor: slips(F.rod) + lov(64, 158, 0, F.rod, 1.5) })),
  vinter: (p) => marken(VIT) + kalt(92, 266, 1.42) + flinga(206, 44) + flinga(268, 62) + flinga(152, 28) + flinga(22, 52) + flinga(26, 186)
    + barn(smalt(p), 224, .74, () => ({ framfor: slips(F.rod) + luva(F.sjo)([150, 104, 1]), v: [[96, 200], [84, 172]], h: [[204, 200], [216, 172]], })) + [-1, 1].map((d) => sh(`M${224 + d * 40} 206 q${d * -4} -22 ${d * 10} -24 q${d * 14} 0 ${d * 11} 24Z`, F.rod, 6)).join(''),
  ar: [[12, 12, F.sjo, VIT, (x, y) => kalt(x, y, .72) + flinga(x - 46, y - 74, 9, VIT) + flinga(x + 48, y - 86, 9, VIT)], [154, 12, F.gradde, F.blad, (x, y) => traden(x, y, .74, F.blad) + [[-26, -78], [8, -92], [30, -66], [-4, -58]].map(([a, b]) => blom(x + a, y + b, F.rosa, 5)).join('')], [12, 154, F.is, F.blad, (x, y) => traden(x - 8, y, .74, F.tall) + ci(x + 46, y - 92, 13, F.sol, 6)], [154, 154, F.ljus, F.bark, (x, y) => traden(x, y, .74, F.orange) + lov(x - 48, y - 22, 40, F.rod, .8) + lov(x + 48, y - 30, -40, F.sol, .8)]]
    .map(([x, y, h, m, i]) => rr(x, y, 134, 134, 16, h) + fl(`M${x + 3} ${y + 112} Q${x + 67} ${y + 100} ${x + 131} ${y + 112} V${y + 118} Q${x + 131} ${y + 131} ${x + 118} ${y + 131} H${x + 16} Q${x + 3} ${y + 131} ${x + 3} ${y + 118}Z`, m) + i(x + 67, y + 118) + rr(x, y, 134, 134, 16, 'none')).join(''),

  // ---- the week
  ...Object.fromEntries(['mandag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lordag', 'sondag'].map((n, i) => [n, dag(i)])),
  helg: [0, 1, 2, 3, 4].map((i) => ruta(i, 52 + i * 40)).join('') + helgkort(5, 12) + helgkort(6, 152),
  vecka: rr(10, 34, 280, 248, 20, F.gradde) + ror('M84 18 V46 M216 18 V46', F.stal, 8) + DAG.map((_, i) => rr(24 + i * 36.4, 66, 34, 196, 8, DAG[i], 6) + at(41 + i * 36.4, 98, 1, bokstav(i))).join(''),
  manad: rr(20, 26, 260, 260, 20, VIT) + sh('M20 80 V46 Q20 26 40 26 H260 Q280 26 280 46 V80Z', F.rod) + ror('M84 12 V46 M216 12 V46', F.stal, 9) + [0, 1, 2, 3].map((r) => DAG.map((c, i) => rr(33 + i * 34.4, 96 + r * 46, 28, 36, 6, c, 5)).join('')).join(''),

  // ---- the months
  januari: (p) => sida(V_, F.is, flinga(82, 94, 10) + flinga(222, 98, 11) + flinga(256, 134, 11) + flinga(238, 186, 11) + stor(56, 200, .56, K.gran(0, 0)) + sh('M20 178 L280 270 V268 Q280 286 260 286 H40 Q20 286 20 266Z', VIT) + halvtjock(148, 223, .55, at(-150, -246, 1, akare(smalt(p))), 20)),
  februari: sida(V_, F.is, flinga(58, 98, 11) + flinga(242, 100, 11) + flinga(40, 142, 11) + flinga(262, 146, 11) + semla),
  mars: sida(VA, F.is, MARK(232, F.blad) + snodroppe(74, 262, 1, 128) + snodroppe(152, 264, 1, 96) + snodroppe(246, 264, -1, 138) + sh('M22 250 Q60 226 96 246 Q130 232 160 250 Q210 228 278 252 V264 Q278 284 260 284 H40 Q22 284 22 264Z', VIT, 7)),
  april: sida(VA, F.stal, [[52, 108], [98, 92], [252, 104], [206, 90], [44, 168], [258, 164], [56, 226], [246, 222], [108, 240], [200, 238]].map(([x, y]) => strov(x, y)).join('') + el(150, 266, 74, 12, F.sjo, 6) + at(150, 186, .96, PARAPLY)),
  maj: sida(VA, F.is, MARK(244, F.blad) + tulpan(78, 262, F.sol, 62) + tulpan(222, 262, F.lila, 62) + tulpan(150, 268, F.rod, 96) + fl('M23 262 Q90 250 150 262 Q214 252 277 262 V266 Q277 283 260 283 H40 Q23 283 23 266Z', F.blad) + st('M23 262 Q90 250 150 262 Q214 252 277 262', INK, 7)),
  juni: sida(SO, F.is, MARK(246, F.blad) + at(150, 0, 1, ror('M0 94 V262 M-72 138 H72', F.blad, 14) + ror('M-46 158 a24 24 0 1 0 .1 0 M46 158 a24 24 0 1 0 .1 0', F.blad, 10) + [[0, 94, F.rod], [-72, 138, F.ros], [72, 138, F.ros], [0, 138, VIT], [-46, 206, VIT], [46, 206, VIT], [0, 190, F.ros]].map(([x, y, c]) => ci(x, y, 9, c, 5)).join(''))),
  juli: sida(SO, F.is, K.solen(92, 128, 27) + fl('M24 206 q21 -14 42 0 t42 0 t42 0 t42 0 t42 0 t42 0 V264 Q276 282 258 282 H42 Q24 282 24 264Z', F.sjo) + at(186, 170, 1, ror('M0 -76 V34', F.tra, 6) + sh('M12 -76 Q62 -30 64 14 H12Z', VIT, 7) + sh('M-12 -56 Q-46 -18 -52 14 H-12Z', F.rod, 7) + sh('M-62 30 H66 Q58 68 30 70 H-28 Q-54 68 -62 30Z', F.sol)) + sh('M24 232 q21 -16 42 0 t42 0 t42 0 t42 0 t42 0 t42 0 V264 Q276 282 258 282 H42 Q24 282 24 264Z', F.sjo, 7)),
  augusti: sida(SO, VIT, el(150, 182, 112, 92, F.is) + el(150, 182, 88, 72, VIT, 5) + at(150, 184, .88, krafta)),
  september: sida(HO, F.gradde, svamp(92, 160, 1.12, F.tra, -14) + svamp(208, 160, 1.12, F.sol, 14) + svamp(150, 138, 1.3, F.bark) + sh('M46 184 H254 L234 268 H66Z', F.bark) + rr(38, 174, 224, 24, 12, F.tra) + st('M58 224 H242 M102 200 L108 266 M150 200 V266 M198 200 L192 266', INK, 5)),
  oktober: sida(HO, F.is, lonn(98, 142, .84, F.rod, -18) + lonn(206, 156, .84, F.sol, 20) + lonn(136, 226, .7, F.orange, 8)),
  november: sida(HO, F.gra, MARK(250, F.bark) + kalt(150, 264, 1.12, false) + K.moln(78, 116, .8, F.stal) + K.moln(222, 116, .8, F.stal) + [[48, 164], [84, 176], [54, 214], [96, 226], [214, 172], [250, 162], [206, 224], [246, 214]].map(([x, y]) => strov(x, y)).join('')),
  december: sida(V_, F.natt, prickar([[50, 104], [92, 128], [58, 158], [246, 100], [210, 124], [250, 152], [98, 92], [196, 88]], VIT, 6) + stjarna(150, 112, 26) + ljusstake(150, 214)),

  // ---- the clock
  timme: ur(360), halvtimme: ur(180), kvart: ur(90), minut: minuten,

  // ---- order and near time
  igar: blad(8, 44, 142, 226, F.sjo, K.solen(79, 184, 30)) + nattmane(181) + blek(blad(208, 96, 84, 122, F.sol, stor(250, 172, .56, K.solen(0, 0, 30)))),
  idag: blek(blad(8, 96, 84, 122, F.sjo, stor(50, 172, .56, K.solen(0, 0, 30))) + blad(208, 96, 84, 122, F.rav, stor(250, 172, .56, K.solen(0, 0, 30)))) + blad(68, 44, 164, 226, F.sol, K.solen(150, 184, 34)),
  imorgon: blek(blad(8, 96, 84, 122, F.sol, stor(50, 172, .56, K.solen(0, 0, 30)))) + nattmane(125) + blad(150, 44, 142, 226, F.rav, K.solen(221, 184, 30)),
  efter: (p) => blek(rr(8, 92, 92, 130, 16, F.gradde) + maten(54, 157, .74)) + rr(142, 24, 150, 252, 16, F.is) + figur(smalt(p), { dx: 217 - 150, dy: -10, s: .8, hs: .84, huvud: [150, 116], face: 'tander', h: [[214, 206], [204, 156]], framfor: ror('M160 142 L212 150', F.rod, 6) + rr(146, 132, 26, 14, 4, VIT, 5) }) + pil(108, 134, 157, F.tall),
  snart: (p) => vantar(p, true),
  senare: (p) => vantar(p, false),
  forst: (p) => ko(p, 2),
  sist: (p) => ko(p, 0),
  termin: G + skola(150, 276, .8) + [[F.sol, ci(0, 0, 13, F.sol, 6)], [F.orange, lov(0, -2, 20, F.rav)], [F.orange, K.droppe(0, -1, .9)], [F.sjo, stjarna(0, 0, 16, F.sol, 5)]].map(([c, i], n) => { const x = 14 + n * 70; return rr(x, 20, 62, 72, 9, VIT, 7) + sh(`M${x} 40 V29 Q${x} 20 ${x + 9} 20 H${x + 53} Q${x + 62} 20 ${x + 62} 29 V40Z`, c, 7) + at(x + 31, 67, 1, i); }).join(''),
};

// Everything inside its surface: [dx, dy, scale]
const SIDOR = 'januari februari mars april maj juni juli augusti september oktober november december manad'.split(' '), FONSTER = 'morgon kvall natt midnatt'.split(' ');
const plats = { ...Object.fromEntries(SIDOR.map((k) => [k, [0, 5, .97]])), ...Object.fromEntries(FONSTER.map((k) => [k, [0, 2, .97]])), idag: [0, 2, .95], igar: [0, 2, .95], imorgon: [0, 2, .95], efter: [0, 0, .94], sommar: [0, 4, .95], var: [0, 0, .95], vinter: [3, 0, .95], host: [4, 0, .93], forst: [4, -8, .95], sist: [4, -8, .95], vecka: [0, 0, .97] };
export const B = Object.fromEntries(Object.entries(alla).map(([id, b]) => { const [x, y, s] = plats[id] || [0, 0, 1], i = (v) => (plats[id] ? at(x + 150 * (1 - s), y + 150 * (1 - s), s, v) : v); return [id, typeof b === 'function' ? (p) => i(b(p)) : i(b)]; }));
