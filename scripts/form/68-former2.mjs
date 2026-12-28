// Shapes, solids, patterns and the words that compare. Flat shapes have the colour of 22-hogtid (cirkel, kvadrat …); a solid is the same blue with a light and a dark side.
import * as K from './kit.mjs';
import { apple, narm, vrid, blek, hand } from './delar.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff', FORM = F.sjo;
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);   // another size, the line as wide as everywhere else
const horn = (n, r, x = 150, y = 150, v0 = -Math.PI / 2) => Array.from({ length: n }, (_, i) => [+(x + r * Math.cos(v0 + i * 2 * Math.PI / n)).toFixed(1), +(y + r * Math.sin(v0 + i * 2 * Math.PI / n)).toFixed(1)]);
const mang = (p, c) => sh('M' + p.map((q) => q.join(' ')).join(' L') + 'Z', c);
const klipp = (n, form, i) => `<clipPath id="${n}">${form}</clipPath><g clip-path="url(#${n})">${i}</g>`;
const rakna = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

// ---- drawn with a pencil: the tip of the pencil is where the line ends
const papper = rr(14, 14, 272, 272, 12, VIT);
const penna = (x, y, c, r = -52, L = 150) => vrid(r, x, y, sh(`M0 0 L34 -16 V16Z`, F.ljus) + fl('M-1 0 L15 -7 V7Z', c) + st('M15 -7 L0 0 L15 7', INK, 6) + rr(34, -16, L - 34, 32, 4, F.sol) + rr(L - 6, -16, 14, 32, 2, F.stal, 6) + sh(`M${L + 8} -16 H${L + 18} Q${L + 30} -16 ${L + 30} 0 Q${L + 30} 16 ${L + 18} 16 H${L + 8}Z`, F.ros));
const SNURRA = 'M' + Array.from({ length: 100 }, (_, i) => { const v = i / 99 * 3.12 * 2 * Math.PI, r = 5 + 94 * i / 99; return `${(122 + r * Math.cos(v)).toFixed(1)} ${(164 + r * Math.sin(v)).toFixed(1)}`; }).join(' L');

// ---- solids: base colour, dark side, light top
const skugga = (d) => fl(d, F.natt, .5);
const kon = 'M150 18 L258 236 C258 292 42 292 42 236Z', cyl = 'M58 58 V240 C58 292 242 292 242 240 V58Z';

// ---- patterns: always the same T-shirt (46-klader) and a mug, so that what they share is the pattern
const TROJA = 'M106 34 Q150 84 194 34 L224 44 Q240 50 248 62 L290 122 L246 158 L222 134 V252 Q222 266 208 266 H92 Q78 266 78 252 V134 L54 158 L10 122 L52 62 Q60 50 76 44Z', MUGG = 'M-46 -48 H46 V32 Q46 50 28 50 H-28 Q-46 50 -46 32Z';
const monstrad = (id, bas, pa, pamugg = pa) => stor(0, 0, .86, klipp(id + '_t', `<path d="${TROJA}"/>`, fl('M0 0 H300 V300 H0Z', bas) + pa) + sh('M104 32 Q150 84 196 32 L212 38 Q150 110 88 38Z', bas, 6) + st('M78 136 L72 84 M222 136 L228 84', INK, 6) + `<path d="${TROJA}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`)
  + at(213, 234, 1, st('M44 -26 q30 0 26 28 q-4 22 -30 20', INK, 23) + st('M44 -26 q30 0 26 28 q-4 22 -30 20', bas, 9) + klipp(id + '_m', `<path d="${MUGG}"/>`, fl('M-60 -60 H60 V60 H-60Z', bas) + at(-150, -160, 1, pamugg)) + `<path d="${MUGG}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`);
const band = (d, c, w, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
const vagratt = rakna(8, (i) => `M0 ${22 + i * 40} H300 `), lodratt = rakna(8, (i) => `M${10 + i * 40} 0 V300 `);
const prickar = rakna(48, (i) => ci(10 + (i % 6) * 52 + (Math.floor(i / 6) % 2) * 26, 14 + Math.floor(i / 6) * 38, 12.5, VIT, 0));
const blom = (x, y, c, r = 10) => rakna(5, (i) => ci(+(x + r * 1.15 * Math.sin(i * 1.257)).toFixed(1), +(y - r * 1.15 * Math.cos(i * 1.257)).toFixed(1), r, c, 0)) + ci(x, y, r * .75, F.sol, 0);
const blommor = [[44, 92, F.rod], [110, 130, F.rod], [172, 104, F.lila], [256, 96, F.rod], [146, 172, F.rod], [196, 158, F.rod], [102, 188, F.lila], [190, 218, F.lila], [140, 238, F.rod], [96, 246, F.rod], [30, 128, F.lila], [270, 130, F.lila]].map(([x, y, c]) => blom(x, y, c, 11)).join('') + st('M126 90 l8 6 M72 116 l8 -6 M160 206 l10 -4 M206 190 l8 6 M108 160 l6 8 M234 72 l8 6 M116 218 l6 6 M168 250 l8 -6', F.tall, 8);

// ---- comparing: two rows, one straight above the other
const stort = (x, y, s) => stor(x, y, s, apple(0, 0)), tre = [58, 150, 242];
const lada = (y, i) => rr(10, y, 280, 126, 22, VIT) + i, fyra = [48, 116, 184, 252];
const manga = lada(12, fyra.map((x) => stort(x, 78, 1.18)).join('')), fa = lada(162, fyra.slice(0, 2).map((x) => stort(x, 228, 1.18)).join(''));
const strumpa = (c) => sh('M-32 -86 H32 V4 L64 38 C82 58 64 90 34 80 L-18 50 Q-32 42 -32 24Z', c);

export const B = {
  // ---- flat shapes
  stjarna_form: mang(horn(10, 1).map(([x, y], i) => { const v = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 62 : 136; return [+(150 + r * Math.cos(v)).toFixed(1), +(160 + r * Math.sin(v)).toFixed(1)]; }), FORM),
  femhorning: mang(horn(5, 134, 150, 162), FORM),
  sexhorning: mang(horn(6, 134, 150, 150, 0), FORM),
  halvcirkel: sh('M18 214 A132 132 0 0 1 282 214Z', FORM),

  // ---- lines and marks
  linje: papper + st('M42 226 H196', F.sjo, 16) + penna(198, 224, F.sjo, -68, 150),
  vagig_linje: papper + st('M40 204 q20 -60 40 0 t40 0 t40 0 t40 0', F.sjo, 16) + penna(202, 200, F.sjo, -70, 126),
  prick: papper + ci(112, 192, 40, F.rod, 0) + penna(143, 168, F.rod, -52, 140),
  kryss: ror('M56 56 L244 244 M244 56 L56 244', F.rod, 38),
  bock_ratt: ror('M36 164 L112 240 L264 62', F.blad, 38),
  spiral: papper + st(SNURRA, F.sjo, 13) + penna(...SNURRA.split('L').at(-1).trim().split(' ').map(Number), F.sjo, -64, 118),

  // ---- solids
  kub: sh('M24 100 L94 28 H278 L208 100Z', F.is) + sh('M208 100 L278 28 V204 L208 276Z', FORM) + skugga('M208 100 L278 28 V204 L208 276Z') + st('M208 100 L278 28 V204 L208 276Z') + rr(24, 100, 184, 176, 4, FORM),
  klot: ci(150, 150, 128, FORM) + skugga('M236 56 A128 128 0 0 1 56 236 A172 172 0 0 0 236 56Z') + el(100, 92, 30, 18, F.is, 0, -40) + ci(150, 150, 128, 'none'),
  kon: sh(kon, FORM) + skugga('M150 18 L258 236 Q256 266 188 275 Q190 160 150 18Z') + st(kon) + st('M112 146 L92 206', F.is, 13),
  cylinder: sh(cyl, FORM) + skugga('M186 60 H242 V240 Q240 268 186 277Z') + st(cyl) + el(150, 58, 92, 34, F.is) + st('M88 124 V214', F.is, 13),
  pyramid: sh('M150 24 L18 216 L174 276Z', FORM) + sh('M150 24 L174 276 L284 200Z', FORM) + skugga('M150 24 L174 276 L284 200Z') + st('M150 24 L174 276 L284 200Z M150 24 L18 216 L174 276'),

  // ---- patterns
  randigt: monstrad('randigt', VIT, band(vagratt, F.sjo, 21)),
  prickigt: monstrad('prickigt', F.rod, prickar),
  rutigt: monstrad('rutigt', VIT, band(vagratt, F.tall, 20, .55) + band(lodratt, F.tall, 20, .55)),
  blommigt: monstrad('blommigt', F.rosa, blommor),
  // two rows of circle, square, triangle; the last piece is just being put where it belongs
  monster_form: (p) => { const s = [(x, y) => ci(x, y, 18, F.rod, 7), (x, y) => rr(x - 17, y - 17, 34, 34, 4, F.sjo, 7), (x, y) => sh(`M${x} ${y - 21} L${x + 21} ${y + 17} H${x - 21}Z`, F.sol, 7)];
    return rr(8, 10, 284, 232, 18, VIT) + [54, 126].map((y) => rakna(6, (i) => s[i % 3](40 + i * 44, y))).join('') + rakna(5, (i) => s[i % 3](40 + i * 44, 198)) + narm(p, 'M232 340 L248 284') + hand(p, 249, 290, .6, 0, 1) + s[2](260, 203); },

  // ---- comparing
  storre_an: stort(92, 164, 3.4) + blek(stort(260, 212, 1.05)) + ror('M190 128 L224 154 L190 180', F.sol, 11), // the sign that is called "större än", open towards the large one
  lika_manga: lada(12, tre.map((x) => stort(x, 77, 1.4)).join('')) + lada(162, tre.map((x) => K.boll(x, 226, 35, F.sjo)).join('')) + ror(tre.map((x) => `M${x} 120 V178`).join(' '), F.blad, 6),
  fler: manga + blek(fa),
  farre: blek(manga) + fa,
  olika: at(66, 118, 1.12, strumpa(F.rod) + klipp('olika_a', '<path d="M-28 -82 H28 V4 L60 40 C76 58 62 84 36 76 L-16 46 Q-28 40 -28 24Z"/>', st('M-40 -52 H40 M-40 -20 H40 M-40 12 H50 M-10 62 L50 20', VIT, 13))) + at(212, 188, 1.12, strumpa(F.sjo) + [[-12, -62], [14, -36], [-12, -10], [12, 18], [-8, 34], [26, 52], [50, 54]].map(([x, y]) => ci(x, y, 8, F.sol, 0)).join('')),
};
