// The clock, every hour and every half hour: the short hand is the red one and is what the child reads.
import * as K from './kit.mjs';
const { F, INK, ci, st, ror } = K;

const punkt = (h, r) => { const v = (h / 12) * 2 * Math.PI; return [150 + Math.sin(v) * r, 150 - Math.cos(v) * r]; };
const n = (x) => Math.round(x * 10) / 10;
// Digits as strokes in a box 20 wide and 28 high, never as text: the picture looks the same everywhere.
const SIFFRA = {
  0: 'M10 1 C-1 1 -1 27 10 27 C21 27 21 1 10 1Z', 1: 'M4 7 L12 1 V27', 2: 'M2 8 C2 -2 19 -2 18 8 C17 15 6 19 2 27 H19',
  3: 'M2 4 C8 -2 18 0 17 7 C16 13 11 13 8 13 C13 13 19 15 18 21 C16 29 5 29 1 23', 4: 'M14 27 V1 L1 19 H20', 5: 'M17 1 H4 L3 12 C10 8 19 10 18 19 C17 28 6 29 1 23',
  6: 'M15 1 C5 5 1 14 2 20 C4 29 17 29 18 19 C18 10 6 10 2 18', 7: 'M1 1 H18 L7 27', 8: 'M10 13 C1 11 2 1 10 1 C18 1 19 11 10 13 C-1 15 0 27 10 27 C20 27 21 15 10 13Z',
  9: 'M17 9 C15 17 3 17 2 9 C2 -1 16 -2 17 8 C18 16 13 24 6 27',
};
const tal = (t, x, y, s = .92) => String(t).split('').map((c, i, a) => `<g transform="translate(${n(x - (a.length * 23 - 3) * s / 2 + i * 23 * s)} ${n(y - 14 * s)}) scale(${s})">${st(SIFFRA[c], INK, 5.5)}</g>`).join('');
const tavla = ci(150, 150, 138, '#fff', 11) + [...Array(12)].map((_, i) => tal(i + 1, ...punkt(i + 1, 107))).join('');
const visare = (h, r) => { const [x, y] = punkt(h, r); return `M150 150 L${n(x)} ${n(y)}`; };
export const klocka = (tim, minut) => tavla + st(visare(minut, 82), INK, 11) + ror(visare(tim, 54), F.rod, 13) + ci(150, 150, 11, F.sol, 6);

export const B = Object.fromEntries([...Array(12)].flatMap((_, i) => [[`klockan_${i + 1}`, klocka(i + 1, 12)], [`halv_${i + 1}`, klocka(i + .5, 6)]]));
