// Numbers beyond ten: the figures large and under them the amount to count. Red is tens, blue is ones.
import * as K from './kit.mjs';
import { barn, van, blek } from './delar.mjs';
const { F, INK, BARN, st, ci, rr, el, sh, at } = K;
const VIT = '#fff';

// ---- figures, drawn with one round pen: 28 high; [width, path]
const SIFFRA = {
  0: [20, 'M10 0 C-2 0 -2 28 10 28 C22 28 22 0 10 0Z'], 1: [10, 'M0 8 L9 0 V28'], 2: [19, 'M1 8 C1 -3 18 -3 18 8 C18 15 7 20 1 28 H19'], 3: [19, 'M2 0 H17 L8 11 C21 10 21 28 9 28 Q4 28 0 24'], 4: [20, 'M14 28 V0 L0 19 H20'],
  5: [19, 'M17 0 H4 L2 12 C10 7 19 11 19 19 C19 30 6 31 0 24'], 6: [20, 'M15 0 C6 4 0 12 0 19 C0 31 20 31 20 19 C20 8 4 8 0 18'], 7: [19, 'M0 0 H19 L7 28'], 8: [19, 'M9.5 13 C-2 13 -1 0 9.5 0 C20 0 21 13 9.5 13 C-3 13 -3 28 9.5 28 C22 28 22 13 9.5 13Z'], 9: [20, 'M5 28 C14 24 20 16 20 9 C20 -3 0 -3 0 9 C0 20 16 20 20 10'],
};
// A number with its middle at x, y, h high; farg: one colour, or one for every figure; w: the width of the coloured line (kant 0: only the line).
export const tal = (s, x, y, h, farg = F.rod, w = 20, kant = 12, luft = 10) => {
  const t = String(s).split(''), k = (h - w - kant) / 28, bredd = t.map((c) => SIFFRA[c][0] * k + w + kant), hela = bredd.reduce((a, b) => a + b, 0) + luft * (t.length - 1);
  let v = x - hela / 2;
  const del = t.map((c, i) => { const d = [v + (w + kant) / 2, i]; v += bredd[i] + luft; return d; });
  const rita = (c, i, b, x0) => at(x0, y - 14 * k, k, st(SIFFRA[c][1], b[0], b[1] / k));
  return (kant ? del.map(([x0, i]) => rita(t[i], i, [INK, w + kant], x0)).join('') : '') + del.map(([x0, i]) => rita(t[i], i, [Array.isArray(farg) ? farg[i] : farg, w], x0)).join('');
};

// ---- the amounts
const R = 38, ram = (x, y, n = 10) => rr(x, y, 5 * R + 10, 2 * R + 10, 12, VIT, 7) + [...Array(n)].map((_, i) => ci(x + 5 + R * (i % 5 + .5), y + 5 + R * ((i / 5 | 0) + .5), 14, F.rod, 6)).join('');   // a full ten-frame
const losa = (y, n) => [...Array(n)].map((_, i) => ci(55 + R * (i % 5 + .5), y + R * ((i / 5 | 0) + .5), 14, F.sjo, 6)).join('');
const ton = (n) => { const e = n - 10, lag = e > 5 ? 0 : 16; return n === 20 ? tal(20, 150, 50, 90) + ram(50, 103) + ram(50, 199) : tal(n, 150, 58 + lag, 104 + lag * .5, [F.rod, F.sjo]) + ram(50, 116 + lag * 1.4) + losa(212 + lag * 1.4, e); };
const stav = (x, y, c = F.rod, k = 15.5, b = 22) => rr(x - b / 2, y, b, 10 * k, 4, c, 5) + st([1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `M${x - b / 2} ${y + i * k} H${x + b / 2}`).join(' '), INK, 3.5);   // a rod of ten
const tior = (n) => { const d = 28, x0 = 150 - ((n - 1) * d + (n > 5 ? 12 : 0)) / 2; return tal(n * 10, 150, 64, 116) + [...Array(n)].map((_, i) => stav(x0 + i * d + (i > 4 ? 12 : 0), 134)).join(''); };
const rutor = (x, y, s, n, d = '') => { const k = s / n; return st([...Array(n - 1)].map((_, i) => `M${x} ${(y + (i + 1) * k).toFixed(1)} H${x + s} M${(x + (i + 1) * k).toFixed(1)} ${y} V${y + s}`).join(' ') + d, INK, 3.5); };

// ---- the winners' stand: the place meant in full colour
const PALL = [[52, 206, F.stal, 2], [150, 182, F.sol, 1], [248, 228, F.tra, 3]];
const pall = (plats) => (p) => {
  const v = van(p), t = Object.values(BARN).find((b) => b !== v && b.hair !== p.hair && b.hair !== v.hair && b.har !== 'tofsar'), andra = [v, t];
  const del = PALL.map(([x, y, c, n]) => { const jag = n === plats, k = jag ? p : andra.pop(), i = rr(x - 48, y, 96, 288 - y, 6, c) + at(0, y - 280, 1, barn(k, x, .62, () => (jag ? { face: 'skrattar', v: [[88, 146], [88, 64]], h: [[212, 146], [212, 64]] } : { face: 'lugn' }))) + tal(n, x, (y + 288) / 2, 50, jag ? F.rod : VIT, 9, 9); return [jag, i]; });
  return at(7, 5, .95, del.filter((d) => !d[0]).map((d) => blek(d[1])).join('') + del.find((d) => d[0])[1]);
};

// ---- odd and even: 1 3 5 and 2 4 6, the dots two and two
const par = (tals, udda) => tals.map((n, i) => { const x = 52 + i * 98, rader = n >> 1; return tal(n, x, 58, 92, udda ? F.rod : F.sjo, 15, 11)
  + [...Array(rader)].map((_, r) => rr(x - 43, 240 - r * 50, 86, 46, 23, F.is, 6) + ci(x - 20, 263 - r * 50, 13, F.sjo, 6) + ci(x + 20, 263 - r * 50, 13, F.sjo, 6)).join('') + (udda ? ci(x, 263 - rader * 50, 19, F.rod, 7) : ''); }).join('');

const ord = (namn, f, n) => namn.split(' ').map((k, i) => [k, f(n + i)]);
export const B = {
  noll: tal(0, 150, 84, 156, F.rod, 26) + el(150, 236, 132, 48, VIT) + el(150, 230, 88, 27, F.gradde, 6),
  ...Object.fromEntries(ord('elva tolv tretton fjorton femton sexton sjutton arton nitton tjugo', ton, 11)),
  ...Object.fromEntries(ord('trettio fyrtio femtio sextio sjuttio attio nittio', tior, 3)),
  hundra: tal(100, 150, 52, 90) + rr(61, 108, 180, 180, 5, F.rod) + rutor(61, 108, 180, 10),
  // ten plates of a hundred on top of each other
  tusen: tal(1000, 150, 46, 78, F.rod, 16, 11, 8) + sh('M56 136 L104 98 H252 L204 136Z', F.rod) + sh('M204 136 L252 98 V246 L204 284Z', F.rod) + rr(56, 136, 148, 148, 4, F.rod) + rutor(56, 136, 148, 10)
    + st([1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `M${56 + i * 14.8} 136 l48 -38 M204 ${136 + i * 14.8} l48 -38`).join(' '), INK, 3.5) + st('M56 136 L104 98 H252 V246 L204 284 M56 136 H204 V284 M204 136 L252 98'),
  forsta: pall(1), andra: pall(2), tredje: pall(3),
  udda_tal: par([1, 3, 5], true), jamna_tal: par([2, 4, 6], false),
};
