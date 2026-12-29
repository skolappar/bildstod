// Flags. The measures and the colours are those of the countries, not ours: every flag is written in its own units and scaled to the same width.
import * as K from './kit.mjs';
const { F, INK, ci, st, sh, fl, rr, ror, golv, fart } = K;
import { barn, armen, tofs } from './delar.mjs';
const VIT = '#ffffff', SVART = '#000000';
// the flags' own colours (the one place where colours outside F are used)
const NO = ['#ba0c2f', '#00205b'], FI = '#002f6c', DK = '#c8102e', IS = ['#02529c', '#dc1e35'], DE = ['#dd0000', '#ffcc00'], FR = ['#000091', '#e1000f'], IT = ['#008c45', '#cd212a'], PL = '#dc143c', UA = ['#0057b7', '#ffd700'], GB = ['#012169', '#c8102e'],
  IE = ['#169b62', '#ff883e'], NL = ['#ad1d25', '#1e4785'], BE = ['#fdda25', '#ef3340'], JP = '#bc002d', SO = '#418fde', TR = '#e30a17', GR = '#0d5eaf', CH = '#da291c', EE = '#0072ce', LV = '#9d2235', LT = ['#fdb913', '#006a44', '#c1272d'],
  SAMI = ['#dc241f', '#007229', '#ffce00', '#0035ad'], EU = ['#003399', '#ffcc00'];

const n = (v) => +v.toFixed(3);
const ruta = (x, y, w, h, c) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${c}"/>`;
const drag = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${extra}/>`;                   // a stripe with straight ends
const rund = (x, y, r, c) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}"/>`;
const stjarna = (x, y, r, c, v0 = -90) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const v = (v0 + i * 36) * Math.PI / 180, q = i % 2 ? r * .381966 : r; return `${n(x + q * Math.cos(v))} ${n(y + q * Math.sin(v))}`; }).join(' L')}Z" fill="${c}"/>`;

// The pole with the flag at its top. b and h are the flag's own units; the outline lies outside the flag, so no stripe gets narrower.
const X = 42, Y = 46, bredd = 243;
const stang = ror('M26 38 V278', VIT, 9) + ci(26, 25, 13, F.sol, 7);
const flagga = (b, h, inre, vid = bredd) => { const s = vid / b; return stang + `<g transform="translate(${X} ${Y}) scale(${s.toFixed(4)})">${inre}</g>` + rr(X - 3.6, Y - 3.6, vid + 7.2, n(h * s) + 7.2, 3, 'none'); };
const lodrat = (b, h, ...c) => c.map((f, i) => ruta(i * b / c.length, 0, b / c.length, h, f)).join('');
const vagrat = (b, h, ...c) => c.map((f, i) => ruta(0, i * h / c.length, b, h / c.length, f)).join('');
const kors = (b, h, x, y, ...lager) => lager.map(([c, w]) => drag(`M0 ${y} H${b} M${x} 0 V${h}`, c, w)).join('');                     // a Nordic cross, the widest colour first

const uk = `<clipPath id="fgSned"><path d="M30 15 H60 V30Z M30 15 V30 H0Z M30 15 H0 V0Z M30 15 V0 H60Z"/></clipPath><clipPath id="fgDuk"><path d="M0 0 H60 V30 H0Z"/></clipPath>`
  + `<g clip-path="url(#fgDuk)">${ruta(0, 0, 60, 30, GB[0])}${drag('M0 0 L60 30 M60 0 L0 30', VIT, 6)}${drag('M0 0 L60 30 M60 0 L0 30', GB[1], 4, ' clip-path="url(#fgSned)"')}${drag('M30 0 V30 M0 15 H60', VIT, 10)}${drag('M30 0 V30 M0 15 H60', GB[1], 6)}</g>`;

// the Swedish flag as on the national day (22-hogtid), here with the pole on its right
const svensk = (x, y, w, h, b = 8) => fl(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, F.sjo) + fl(`M${x + w * .5625} ${y} h${w * .125} v${h} h${-w * .125}Z M${x} ${y + h * .4} h${w} v${h * .2} h${-w}Z`, F.sol) + sh(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, 'none', b);

export const B = {
  norges_flagga: flagga(22, 16, ruta(0, 0, 22, 16, NO[0]) + kors(22, 16, 8, 8, [VIT, 4], [NO[1], 2])),
  finlands_flagga: flagga(18, 11, ruta(0, 0, 18, 11, VIT) + kors(18, 11, 6.5, 5.5, [FI, 3])),
  danmarks_flagga: flagga(37, 28, ruta(0, 0, 37, 28, DK) + kors(37, 28, 14, 14, [VIT, 4])),
  islands_flagga: flagga(25, 18, ruta(0, 0, 25, 18, IS[0]) + kors(25, 18, 9, 9, [VIT, 4], [IS[1], 2])),
  tysklands_flagga: flagga(5, 3, vagrat(5, 3, SVART, ...DE)),
  frankrikes_flagga: flagga(3, 2, lodrat(3, 2, FR[0], VIT, FR[1])),
  italiens_flagga: flagga(3, 2, lodrat(3, 2, IT[0], VIT, IT[1])),
  polens_flagga: flagga(8, 5, vagrat(8, 5, VIT, PL)),
  ukrainas_flagga: flagga(3, 2, vagrat(3, 2, ...UA)),
  storbritanniens_flagga: flagga(60, 30, uk),
  irlands_flagga: flagga(6, 3, lodrat(6, 3, IE[0], VIT, IE[1])),
  nederlandernas_flagga: flagga(3, 2, vagrat(3, 2, NL[0], VIT, NL[1])),
  belgiens_flagga: flagga(15, 13, lodrat(15, 13, SVART, ...BE)),
  japans_flagga: flagga(30, 20, ruta(0, 0, 30, 20, VIT) + rund(15, 10, 6, JP)),
  somalias_flagga: flagga(150, 100, ruta(0, 0, 150, 100, SO) + stjarna(75, 50, 24.07, VIT)),
  // after the Turkish flag law: G = 60; the star has one point towards the crescent
  turkiets_flagga: flagga(90, 60, ruta(0, 0, 90, 60, TR) + rund(30, 30, 15, VIT) + rund(33.75, 30, 12, TR) + stjarna(49.25, 30, 7.5, VIT, 180)),
  greklands_flagga: flagga(27, 18, ruta(0, 0, 27, 18, VIT) + [0, 4, 8, 12, 16].map((y) => ruta(0, y, 27, 2, GR)).join('') + ruta(0, 0, 10, 10, GR) + drag('M5 0 V10 M0 5 H10', VIT, 2)),
  schweiz_flagga: flagga(32, 32, ruta(0, 0, 32, 32, CH) + ruta(6, 13, 20, 6, VIT) + ruta(13, 6, 6, 20, VIT), 214),
  estlands_flagga: flagga(11, 7, vagrat(11, 7, EE, SVART, VIT)),
  lettlands_flagga: flagga(10, 5, ruta(0, 0, 10, 5, LV) + ruta(0, 2, 10, 1, VIT)),
  litauens_flagga: flagga(5, 3, vagrat(5, 3, ...LT)),
  // red at the pole, a green and a yellow stripe, blue; the ring is blue over the red and red over the blue
  samernas_flagga: flagga(808, 600, ruta(0, 0, 258, 600, SAMI[0]) + ruta(258, 0, 56, 600, SAMI[1]) + ruta(314, 0, 56, 600, SAMI[2]) + ruta(370, 0, 438, 600, SAMI[3]) + drag('M314 124 A176 176 0 0 0 314 476', SAMI[3], 32) + drag('M314 124 A176 176 0 0 1 314 476', SAMI[0], 32)),
  eu_flaggan: flagga(54, 36, ruta(0, 0, 54, 36, EU[0]) + Array.from({ length: 12 }, (_, i) => stjarna(27 + 12 * Math.sin(i * Math.PI / 6), 18 - 12 * Math.cos(i * Math.PI / 6), 2, EU[1])).join('')),

  // half way up, the line in both hands
  hissa_flaggan: (p) => { const c = tofs(p) ? 227 : 233, s = .76; return golv(280) + ror('M150 38 V278', VIT, 9) + ci(150, 25, 13, F.sol, 7) + st('M136 46 V262', INK, 5) + svensk(10, 86, 128, 80) + st('M164 46 L174 178 V262', INK, 5)
    + barn(p, c, s, () => ({ blick: -8, face: 'glad', v: null, h: null, lut: -5 })) + armen(p, c, s, [c + 20, 202], [c + 2, 238], [175, 234]) + armen(p, c, s, [c - 20, 202], [c - 32, 220], [174, 188]) + fart('M34 208 V186 M74 214 V186 M114 208 V186'); },
  // long and narrow, blue above yellow, on the pole by a red cottage
  vimpel: golv(280) + ror('M40 38 V278', VIT, 9) + fl('M46 42 C104 14 140 74 192 80 S264 98 291 146 C250 124 226 134 186 128 S104 72 46 98Z', F.sol) + fl('M46 42 C104 14 140 74 192 80 S264 98 291 146 C258 110 230 116 190 104 S104 44 46 70Z', F.sjo) + sh('M50 40 C104 14 140 74 192 80 S264 98 291 146 C250 124 226 134 186 128 S104 72 50 96Z', 'none')
    + ci(40, 25, 13, F.sol, 7) + K.hus(178, 278, .74, F.rod, F.gra) + K.fonster(140, 226, 32, 28) + rr(188, 228, 26, 48, 3, VIT, 6),
};
