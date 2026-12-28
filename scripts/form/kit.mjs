// The form of Kottens bildstöd: a soft bark-brown line, wide heads with a tip like a pine cone, shining eyes and
// one palette. Every picture is made with these parts, so a thousand pictures look drawn by one hand.
// The surface is 300 × 300. Read BILDFORM.md first.
export const INK = '#3a2418', W = 8;
export const F = {
  rod: '#e2453c', rav: '#f2703f', orange: '#f7953a', sol: '#ffc53d', tall: '#2f8f6b', blad: '#7cc05a', sjo: '#4aa3df', is: '#cfeaf7', natt: '#33507e', lila: '#8b6cc9', ros: '#f08c86', rosa: '#f7c1c4',
  bark: '#a86a37', tra: '#c98d55', ljus: '#e6bb85', gradde: '#fff3dc', vit: '#ffffff', stal: '#cfd8dc', gra: '#8d99a3', brun: '#7a4a2a',
};
const pts = (p) => p.map((q, i) => (i ? 'L' : 'M') + q.join(' ')).join(' ');
const vag = (d) => (Array.isArray(d) ? pts(d) : d);
// ---- strokes and shapes
export const st = (d, c = INK, w = W) => `<path d="${vag(d)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;       // a line
export const sh = (d, f, w = W) => `<path d="${vag(d)}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;                 // a filled shape with outline
export const fl = (d, f, o = 1) => `<path d="${vag(d)}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;                                                              // a filled shape without outline
export const el = (x, y, rx, ry, f, w = W, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${w ? ` stroke="${INK}" stroke-width="${w}"` : ''}${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`;
export const ci = (x, y, r, f, w = W) => el(x, y, r, r, f, w);
export const rr = (x, y, w, h, r, f, s = W) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${INK}" stroke-width="${s}"` : ''}/>`;
export const ror = (d, c, w = 14) => st(d, INK, w + 13) + st(d, c, w);                                                                                               // a tube: a coloured line with an outline
export const at = (x, y, s, i, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${i}</g>`;                                                     // move, turn, scale (keep s between .7 and 1.4, or the line gets another width)
export const spegla = (i, x = 150) => `<g transform="translate(${2 * x} 0) scale(-1 1)">${i}</g>`;
// Coordinates with one decimal are plenty on a surface of 300; a scale needs three (0.96 must not become 1).
export const kort = (s) => s.replace(/scale\([^)]*\)|-?\d*\.\d{2,}/g, (n) => (n[0] === 's' ? n.replace(/-?\d*\.\d{4,}/g, (m) => String(+(+m).toFixed(3))) : String(+(+n).toFixed(1))));
export const svg = (i) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${i}</svg>`;

// ---- people
export const BARN = {
  alva: { skin: '#f4c9a0', hair: '#8a4f24', shirt: F.rav, pants: '#2c6e8f', har: 'lugg' },
  omar: { skin: '#9a5f3a', hair: '#2a1a14', shirt: F.sol, pants: F.tall, har: 'krull' },
  mei: { skin: '#efc396', hair: '#1f1a1c', shirt: F.tall, pants: '#4b4a86', har: 'page' },
  nils: { skin: '#f8d3b0', hair: '#e5a93c', shirt: F.sjo, pants: '#7a4a2a', har: 'lugg' },
  sara: { skin: '#c98a5c', hair: '#4a2a18', shirt: F.lila, pants: '#33507e', har: 'tofsar' },
};
export const VUXEN = {
  mamma: { skin: '#f4c9a0', hair: '#7a4322', shirt: '#2f8f6b', pants: '#33507e', har: 'lang', vuxen: true },
  pappa: { skin: '#9a5f3a', hair: '#2a1a14', shirt: F.sjo, pants: '#5a4a3f', har: 'krull', skagg: true, vuxen: true },
  mormor: { skin: '#f4c9a0', hair: '#e3e1dd', shirt: F.lila, pants: '#6b4a7a', har: 'knut', glasogon: true, vuxen: true },
};
export const KOTTEN = { kotte: true, skin: '#d9b07a', shirt: '#d9b07a', pants: '#d9b07a' };

const oga = (x, y, k) => (k ? el(x, y, 17, 19, '#fff', 0) + el(x, y, 13.5, 16, '#74bf52', 0) + el(x, y, 7.5, 12.5, '#1c1408', 0) + ci(x - 5, y - 6.5, 4.4, '#fff', 0) + st(`M${x - 18} ${y - 9} Q${x} ${y - 28} ${x + 18} ${y - 9}`, INK, 5)
  : el(x, y, 9.5, 12, INK, 0) + ci(x - 3, y - 4.5, 3.6, '#fff', 0));
const kinder = fl('M-51 24 a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z M33 24 a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z', F.ros, .55);
export const MINER = ['glad', 'lugn', 'skrattar', 'oppen', 'tander', 'ledsen', 'grater', 'arg', 'radd', 'sover', 'ont', 'trott', 'forvanad', 'blaser', 'ingen'];
// blick: -9 … 9, where the eyes look
export function min(f, k = false, blick = 0) {
  const e = oga(-25 + blick, 4, k) + oga(25 + blick, 4, k), b = blick, y = k ? -9 : 0;
  const bryn = (a, c) => st(`M${-38 + b} ${a + y} L${-15 + b} ${c + y} M${38 + b} ${a + y} L${15 + b} ${c + y}`, INK, 6.5);
  return ({
    glad: e + kinder + st(`M${-15 + b} 23 Q${b} 40 ${15 + b} 23`, INK, 6.5),
    lugn: e + kinder + st(`M${-12 + b} 28 Q${b} 35 ${12 + b} 28`, INK, 6.5),
    skrattar: e + kinder + sh(`M${-19 + b} 21 H${19 + b} Q${17 + b} 44 ${b} 44 Q${-17 + b} 44 ${-19 + b} 21Z`, '#8c2f2a', 6) + fl(`M${-10 + b} 39 Q${b} 31 ${10 + b} 39 Q${b} 44 ${-10 + b} 39Z`, F.ros),
    oppen: e + kinder + el(b, 30, 11, 11, '#8c2f2a', 6),
    tander: e + kinder + sh(`M${-23 + b} 19 Q${b} 24 ${23 + b} 19 Q${21 + b} 43 ${b} 43 Q${-21 + b} 43 ${-23 + b} 19Z`, '#fff', 6) + st(`M${-20 + b} 31 H${20 + b}`, INK, 3.5),
    ledsen: e + bryn(-11, -20) + st(`M${-14 + b} 37 Q${b} 23 ${14 + b} 37`, INK, 6.5),
    grater: e + bryn(-11, -20) + st(`M${-14 + b} 38 Q${b} 24 ${14 + b} 38`, INK, 6.5) + fl(`M${-33 + b} 20 q-11 19 0 23 q11 -4 0 -23Z M${35 + b} 24 q-10 17 0 21 q10 -4 0 -21Z`, F.sjo),
    arg: e + bryn(-22, -9) + st(`M${-15 + b} 36 Q${b} 24 ${15 + b} 36`, INK, 7),
    radd: ci(-25 + b, 4, 14, '#fff', 5) + ci(25 + b, 4, 14, '#fff', 5) + ci(-25 + b, 5, 5.5, INK, 0) + ci(25 + b, 5, 5.5, INK, 0) + bryn(-17, -26) + sh(`M${-17 + b} 38 q5.7 -13 11.3 -4 q5.7 -9 11.4 0 q5.6 -9 11.3 4Z`, '#8c2f2a', 5.5),
    sover: st('M-37 6 Q-25 17 -13 6 M13 6 Q25 17 37 6', INK, 6.5) + kinder + st('M-8 29 Q0 35 8 29', INK, 6),
    ont: st('M-39 -5 L-17 4 L-39 13 M39 -5 L17 4 L39 13', INK, 6.5) + bryn(-14, -20) + st('M-17 35 q6 -11 11.5 -3 q5.5 8 11 0 q5.5 -8 11.5 3', INK, 6.5),
    trott: el(-25, 8, 10, 7, INK, 0) + el(25, 8, 10, 7, INK, 0) + st('M-38 1 H-12 M12 1 H38', INK, 6.5) + st('M-10 32 H10', INK, 6.5),
    forvanad: e + st(`M${-36 + b} -20 Q${-25 + b} -29 ${-14 + b} -20 M${14 + b} -20 Q${25 + b} -29 ${36 + b} -20`, INK, 6) + el(b, 32, 9, 12, '#8c2f2a', 6),
    blaser: e + kinder + ci(b, 30, 7, '#8c2f2a', 6),
    ingen: '',
  })[f];
}
const HAR = {
  lugg: ['', 'M-65 4 C-72 -40 -34 -58 6 -84 C18 -64 72 -46 65 4 C54 -6 48 -16 42 -27 C16 -14 -20 -14 -42 -27 C-46 -16 -54 -4 -65 4Z'],
  page: ['M-66 -6 C-78 30 -74 50 -60 58 H60 C74 50 78 30 66 -6Z', 'M-66 14 C-74 -44 -34 -60 4 -84 C20 -64 74 -44 66 14 C56 8 50 -8 47 -23 H-47 C-50 -8 -56 8 -66 14Z'],
  lang: ['M-66 -6 C-86 40 -84 82 -66 94 Q-50 100 -38 90 C-44 74 -44 58 -40 40 H40 C44 58 44 74 38 90 Q50 100 66 94 C84 82 86 40 66 -6Z', 'M-66 14 C-74 -44 -34 -60 4 -84 C20 -64 74 -44 66 14 C54 2 40 -14 8 -34 C-20 -14 -52 -4 -66 14Z'],
  tofsar: ['M-60 -8 C-97 -26 -105 26 -82 48 C-72 40 -66 20 -58 10Z M60 -8 C97 -26 105 26 82 48 C72 40 66 20 58 10Z', 'M-65 4 C-72 -40 -34 -58 6 -84 C18 -64 72 -46 65 4 C54 -6 40 -14 4 -34 C-24 -12 -50 -6 -65 4Z'],
  knut: ['', 'M-65 4 C-72 -40 -40 -54 -20 -62 C-34 -92 40 -96 22 -62 C44 -54 72 -40 65 4 C54 -6 40 -14 4 -34 C-24 -12 -50 -6 -65 4Z'],
  krull: ['', 'M-64 6 C-80 0 -80 -18 -68 -24 C-76 -42 -58 -56 -44 -52 C-42 -68 -18 -74 -8 -66 C0 -84 6 -88 10 -84 C14 -76 14 -72 18 -66 C34 -72 46 -62 46 -52 C62 -54 76 -40 68 -24 C80 -18 80 0 64 6 C56 -2 50 -14 44 -26 C16 -16 -18 -16 -44 -26 C-50 -14 -56 -2 -64 6Z'],
  sjal: ['', 'M-74 10 C-82 -48 -40 -80 0 -80 C40 -80 82 -48 74 10 C76 42 68 62 50 76 Q0 90 -50 76 C-68 62 -76 42 -74 10Z M-56 8 C-56 34 -34 50 0 50 C34 50 56 34 56 8 C56 -22 38 -42 0 -42 C-38 -42 -56 -22 -56 8Z'],
  inget: ['', ''],
};
const HORAPPARAT = sh('M58 -8 C66 -18 82 -12 80 6 Q79 20 68 24 Q74 6 58 -8Z', F.sjo, 5) + st('M68 22 Q62 26 58 16', INK, 5);
// A head on its own, centred on the face. lut = degrees, blick = where the eyes look, s = scale.
export const huvud = (x, y, p, f = 'glad', { lut = 0, blick = 0, s = 1 } = {}) => {
  if (p.kotte) return at(x, y, s, sh('M0 -128 C34 -106 80 -56 80 -4 C80 45 42 72 0 72 C-42 72 -80 45 -80 -4 C-80 -56 -34 -106 0 -128Z', F.bark)
    + st('M-31 -92 Q-16 -74 0 -92 Q16 -74 31 -92 M-56 -62 Q-38 -42 -19 -62 Q0 -42 19 -62 Q38 -42 56 -62', '#6b3f1c', 6) + fl('M0 -48 C44 -48 62 -20 62 8 C62 42 34 58 0 58 C-34 58 -62 42 -62 8 C-62 -20 -44 -48 0 -48Z', F.ljus) + min(f, true, blick), lut);
  const [bak, fram] = HAR[p.har || 'lugg'];
  return at(x, y, s, (bak && sh(bak, p.hair)) + (p.har === 'sjal' ? '' : ci(-65, 10, 10, p.skin) + ci(65, 10, 10, p.skin)) + sh('M0 -56 C44 -56 64 -26 64 4 C64 38 38 56 0 56 C-38 56 -64 38 -64 4 C-64 -26 -44 -56 0 -56Z', p.skin)
    + (p.skagg ? sh('M-63 10 C-62 40 -38 57 0 57 C38 57 62 40 63 10 C52 22 36 18 26 17 Q0 10 -26 17 C-36 18 -52 22 -63 10Z', p.hair, 6) : '') + (fram && sh(fram, p.hair))
    + (p.skagg ? fl('M-20 24 Q0 20 20 24 Q18 44 0 44 Q-18 44 -20 24Z', p.skin) : '') + (p.skagg ? min(f, false, blick).replace(kinder, '') : min(f, false, blick)) // a blush on top of a beard looks like a mask
    + (p.glasogon ? ci(-25, 4, 19, 'none', 5.5) + ci(25, 4, 19, 'none', 5.5) + st('M-6 2 Q0 -3 6 2', INK, 5.5) : '') + (p.horapparat && p.har !== 'sjal' ? HORAPPARAT : ''), lut);
};
const mitt = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// An arm from shoulder over elbow to hand: sleeve to the wrist, a round hand. kort: a short sleeve.
export const arm = (p, axel, armbage, hand, { kort = false, handen = true } = {}) => {
  const w = p.kotte ? 10 : p.vuxen ? 17 : 15;
  const h = handen ? ci(hand[0], hand[1], 12, p.skin, 7) : '';
  return kort && !p.kotte ? ror([axel, armbage, hand], p.skin, w - 2) + ror([axel, mitt(axel, armbage, .8)], p.shirt, w + 2) + h : ror([axel, armbage, hand], p.shirt, w) + h;
};
// A wheelchair from the front, under a figure with its hips at x,y: [behind the body, in front of the legs]. Feet and floor as when standing.
export const rullstol = (x, y) => [st(`M${x - 40} ${y - 46} H${x - 54} M${x + 40} ${y - 46} H${x + 54}`, INK, 14) + rr(x - 48, y - 52, 96, 76, 12, F.natt)
  + [-1, 1].map((d) => el(x + d * 61, 230, 12, 44, INK, 0) + el(x + d * 61, 230, 5, 34, F.stal, 0)).join('') + rr(x - 54, y + 8, 108, 15, 7, F.natt), rr(x - 36, 268, 72, 10, 5, F.stal, 5)];
export const ben = (p, hoft, kna, fot, tar = 1, { sko = F.rav, bar = false } = {}) => ror([hoft, kna, fot], bar ? p.skin : p.pants, p.kotte ? 10 : 19)
  + at(fot[0], fot[1], 1, sh(`M${-12 * tar} 12 V-4 Q${-12 * tar} -10 ${-4 * tar} -10 Q${22 * tar} -10 ${24 * tar} 12Z`, p.kotte ? p.skin : bar ? p.skin : sko, 7));
// The whole figure. Everything is in picture coordinates; leave out what should be as when standing.
//   figur(p, { x, face, blick, lut, huvud:[x,y], hals:[x,y], hoft:[x,y], v:[elbow,hand], h:[elbow,hand], vb/hb:[knee,foot], tar:[left,right], bakom:'v'|'h'|'', s, sko, bar })
// v = the arm on the left of the picture, h = on the right. Arms are in front of the body unless named in bakom ('vh' = both).
// A standing child: feet at y 272, face at y 104, mouth at y 134 (Kotten: face 150, mouth 180; an adult: face 78, mouth 100).
export const mun = (p) => (p.kotte ? 180 : p.vuxen ? 100 : 134);
// Does this body stand or walk? Then a wheelchair fits under it.
export const star = (hals, hoft, vf, hf) => hoft[1] > 196 && hoft[1] < 240 && Math.abs(hoft[0] - hals[0]) < 26 && hoft[1] - hals[1] > 34 && [vf, hf].every((f) => f[1] > 244 && f[1] < 284 && Math.abs(f[0] - hoft[0]) < 84);
export function figur(p, o = {}) {
  const x = o.x ?? 150, vux = p.vuxen, hals = o.hals || [x, vux ? 132 : 168], hoft = o.hoft || [x, vux ? 206 : 222], hu = o.huvud || [hals[0], hals[1] - (vux ? 54 : p.kotte ? 18 : 64)];
  const br = vux ? 40 : 36, ut = [hoft[0] - hals[0], hoft[1] - hals[1]], L = Math.hypot(...ut) || 1, n = [-ut[1] / L, ut[0] / L]; // n points to the left of the body
  const pu = (c, a, b = 0) => [c[0] + n[0] * a + (ut[0] / L) * b, c[1] + n[1] * a + (ut[1] / L) * b].map((v) => Math.round(v * 10) / 10);
  const av = pu(hals, p.kotte ? 66 : br - 9, p.kotte ? 6 : 14), ah = pu(hals, p.kotte ? -66 : -(br - 9), p.kotte ? 6 : 14);
  const a = (namn, axel, d) => { const q = o[namn] || [[axel[0] + d * (p.kotte ? 26 : 20), axel[1] + 30], [axel[0] + d * 16, axel[1] + 56]]; return arm(p, axel, q[0], q[1], { kort: o.kort }); };
  const va = o.v === null ? '' : a('v', av, -1), ha = o.h === null ? '' : a('h', ah, 1), bak = o.bakom ?? (p.kotte ? 'vh' : '');
  const t = o.tar || [-1, 1], hv = pu(hoft, 16, -2), hh = pu(hoft, -16, -2), fy = 262, bo = { sko: o.sko, bar: o.bar };
  const vb = o.vb || [[hv[0] - 1, (hv[1] + fy) / 2], [hv[0] - 2, fy]], hb = o.hb || [[hh[0] + 1, (hh[1] + fy) / 2], [hh[0] + 2, fy]];

  // In a wheelchair where one would stand, walk or run; in bed, in the bath, on a chair or in the air without it.
  const rull = p.rullstol && !vux && o.vb !== null && o.hb !== null && star(hals, hoft, vb[1], hb[1]);
  const [stolB, stolF] = rull ? rullstol(hoft[0], hoft[1]) : ['', ''], sitt = (h, d) => ben(p, h, [h[0] + d * 2, 240], [h[0] + d, 256], d, bo);
  const c = [pu(hals, 17, -10), pu(hals, br, 6), pu(hoft, br + 5, -14), pu(hoft, br + 3, 10), pu(hoft, 0, 20), pu(hoft, -(br + 3), 10), pu(hoft, -(br + 5), -14), pu(hals, -br, 6), pu(hals, -17, -10)].map((q) => q.join(' '));
  const bal = p.kotte ? '' : o.klanning ? sh(`M${c[0]} Q${c[1]} ${c[2]} L${pu(hoft, br + 22, 34).join(' ')} Q${pu(hoft, 0, 48).join(' ')} ${pu(hoft, -(br + 22), 34).join(' ')} L${c[6]} Q${c[7]} ${c[8]}Z`, p.shirt) : sh(`M${c[0]} C${c[1]} ${c[2]} ${c[3]} Q${c[4]} ${c[5]} C${c[6]} ${c[7]} ${c[8]}Z`, p.shirt);
  const hd = huvud(hu[0], hu[1], p, o.face || 'glad', { lut: o.lut || 0, blick: o.blick || 0, s: (o.hs || 1) * (vux ? .84 : 1) });
  const benen = rull ? stolB + sitt(hv, -1) + sitt(hh, 1) + stolF : (o.vb === null ? '' : ben(p, hv, vb[0], vb[1], t[0], bo)) + (o.hb === null ? '' : ben(p, hh, hb[0], hb[1], t[1], bo));
  const inre = (bak.includes('v') ? va : '') + (bak.includes('h') ? ha : '') + (o.bakhuvud ? hd : '') + benen + bal + (rull ? el(hv[0] - 2, hv[1] + 10, 19, 14, p.pants, 7) + el(hh[0] + 2, hh[1] + 10, 19, 14, p.pants, 7) : '') + (o.pa || '') + (o.bakhuvud ? '' : hd) + (o.framfor || '') + (bak.includes('v') ? '' : va) + (bak.includes('h') ? '' : ha);
  return o.s ? at(150 * (1 - o.s) + (o.dx || 0), 272 * (1 - o.s) + (o.dy || 0), o.s, inre) : inre;
}
// Sara's bunches (har 'tofsar') are wide: a standing Sara needs x between 114 and 186, or hs .85.
// Close to: head and shoulders, for what happens in the face. Face at y 128, mouth at about y 172.
export const nara = (p, f, o = {}) => (p.kotte ? '' : ror('M150 196 V232', p.skin, 34) + sh('M44 306 C44 246 84 226 122 222 Q150 246 178 222 C216 226 256 246 256 306Z', p.shirt)) + huvud(150, p.kotte ? 170 : 130, p, f, { s: 1.37, ...o });
// An open hand, wrist at 0,0, fingers up, thumb to the left (tumme 1: right).
export const oppenhand = (p, tumme = -1, arm_ = true) => { const f = 'M-24 -58 L-32 -98 M-8 -62 L-10 -112 M9 -62 L12 -110 M25 -58 L34 -92' + ` M${tumme * 22} -30 L${tumme * 48} -46 L${tumme * 60} -68`, h = 'M-19 -54 H19 V-22 H-19Z M0 -30 V6'; return (arm_ ? ror('M0 22 V64', p.shirt, 34) : '') + st(f, INK, 33) + st(h, INK, 47) + st(f, p.skin, 19) + st(h, p.skin, 33); };

// ---- things that come back in many pictures: always these
export const golv = (y = 276, x1 = 20, x2 = 280) => st(`M${x1} ${y} H${x2}`, INK, W);
export const bord = (y = 214, x1 = 18, x2 = 282) => ror(`M${x1 + 30} ${y + 26} V280 M${x2 - 30} ${y + 26} V280`, F.tra, 8) + rr(x1, y, x2 - x1, 22, 10, F.tra);
export const stol = (x = 110, y = 214, d = 1) => ror(`M${x - 34 * d} ${y - 84} V274 M${x + 34 * d} ${y + 14} V274`, F.tra, 9) + rr(x - 44, y, 88, 18, 9, F.tra);               // seen from the side, d = the way you face
export const sang = (inre = '', tacke = '') => rr(16, 120, 22, 158, 10, F.tra) + rr(36, 170, 96, 56, 24, '#fff') + inre + tacke + rr(262, 172, 22, 106, 10, F.tra) + rr(24, 224, 252, 28, 10, F.tra); // side view, the pillow on the left
export const tacke = (c = F.sjo, x = 128) => sh(`M${x} 228 Q${x} 174 ${x + 42} 172 H246 Q266 174 264 228Z`, c);
export const dorr = (x, y, w, h, c = F.rav) => rr(x, y, w, h, 8, c) + ci(x + w - 18, y + h * .54, 6, F.sol, 5);
export const fonster = (x, y, w, h, c = F.is) => rr(x, y, w, h, 10, c) + st(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, INK, 7);
export const skal = (x = 150, y = 180, mat = F.sol) => sh(`M${x - 46} ${y + 2} q12 -20 28 -10 q14 -16 32 -2 q20 -6 32 12Z`, mat, 6) + sh(`M${x - 52} ${y} H${x + 52} Q${x + 48} ${y + 42} ${x + 16} ${y + 42} H${x - 16} Q${x - 48} ${y + 42} ${x - 52} ${y}Z`, F.is);
export const tallrik = (x = 150, y = 200, rx = 62) => el(x, y, rx, rx * .26, '#fff') + el(x, y, rx * .66, rx * .15, '#fff', 5);                                                   // from the side, on a table
export const tallrikupp = (x = 150, y = 150, r = 112) => ci(x, y, r, '#fff') + ci(x, y, r * .7, F.gradde, 5);                                                                 // from above
export const glas = (x, y, c = F.sjo, s = 1) => at(x, y, s, sh('M-24 -40 H24 L18 40 H-18Z', '#fff') + fl('M-18.5 -10 H18.5 L14.5 36 H-14.5Z', c) + st('M-18 -10 H18', INK, 5));
export const mugg = (x, y, c = F.rav, s = 1) => at(x, y, s, st('M26 -14 q26 0 22 22 q-4 16 -26 14', INK, 8) + sh('M-28 -30 H28 V20 Q28 34 14 34 H-14 Q-28 34 -28 20Z', c));
export const sked = (x1, y1, x2, y2) => { const r = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return ror(`M${x1} ${y1} L${x2} ${y2}`, F.stal, 4) + el(x2, y2, 16, 10, F.stal, 6, r); };                // the bowl of the spoon at x2,y2
export const boll = (x, y, r = 30, c = F.rod) => ci(x, y, r, c) + st(`M${x - r * .8} ${y - r * .35} Q${x} ${y + r * .25} ${x + r * .8} ${y - r * .35}`, '#fff', 6);
export const bok = (x, y, s = 1, c = F.rod) => at(x, y, s, sh('M0 -26 Q-34 -46 -70 -32 V34 Q-34 20 0 40 Q34 20 70 34 V-32 Q34 -46 0 -26Z', c) + sh('M0 -26 Q-30 -42 -60 -32 V22 Q-28 12 0 28 Q28 12 60 22 V-32 Q30 -42 0 -26Z', '#fff', 6) + st('M0 -24 V26 M-46 -14 Q-30 -18 -16 -10 M-46 2 Q-30 -2 -16 6 M46 -14 Q30 -18 16 -10 M46 2 Q30 -2 16 6', INK, 5)); // open, from the front
export const vaska = (x, y, s = 1, c = F.rod) => at(x, y, s, st('M-18 -46 Q-18 -66 0 -66 Q18 -66 18 -46', INK, 8) + rr(-42, -48, 84, 94, 26, c) + rr(-28, 2, 56, 32, 10, F.sol, 6) + st('M-20 -20 H20', INK, 6)); // a school bag from the front
export const klocka = (x, y, r = 40, tim = [0, -.5], minut = [.5, .1]) => ci(x, y, r, '#fff') + st(`M${x + minut[0] * r} ${y + minut[1] * r} L${x} ${y} L${x + tim[0] * r} ${y + tim[1] * r}`, INK, 7);
export const trad = (x, y, s = 1) => at(x, y, s, sh('M-12 0 L-10 -60 H10 L12 0Z', F.brun) + sh('M0 -156 C38 -156 52 -128 48 -112 C74 -98 64 -54 32 -54 H-32 C-64 -54 -74 -98 -48 -112 C-52 -128 -38 -156 0 -156Z', F.tall)); // the foot of the trunk at x,y
export const gran = (x, y, s = 1) => at(x, y, s, rr(-10, -26, 20, 26, 3, F.brun) + sh('M0 -160 L34 -112 H20 L48 -68 H30 L60 -22 H-60 L-30 -68 H-48 L-20 -112 H-34Z', F.tall));
export const hus = (x, y, s = 1, vagg = F.gradde, tak = F.rod) => at(x, y, s, rr(-70, -90, 140, 90, 6, vagg) + sh('M-88 -84 L0 -156 L88 -84Z', tak)); // the foot at x,y; draw doors and signs on top
export const solen = (x, y, r = 30) => st([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const v = i * Math.PI / 4, c = Math.cos(v), s = Math.sin(v); return `M${(x + c * r * 1.42).toFixed(1)} ${(y + s * r * 1.42).toFixed(1)} L${(x + c * r * 1.8).toFixed(1)} ${(y + s * r * 1.8).toFixed(1)}`; }).join(' '), INK, 7) + ci(x, y, r, F.sol);
export const mane = (x, y, s = 1) => at(x, y, s, sh('M-4 -40 a40 40 0 1 0 32 60 a33 33 0 0 1 -32 -60Z', F.sol));
export const moln = (x, y, s = 1, c = '#fff') => at(x, y, s, sh('M-50 26 C-80 26 -80 -10 -50 -10 C-50 -44 -4 -50 6 -24 C28 -40 56 -22 48 -2 C74 0 72 26 48 26Z', c));
export const droppe = (x, y, s = 1, c = F.sjo) => at(x, y, s, sh('M0 -18 Q-15 6 -10 12 Q0 22 10 12 Q15 6 0 -18Z', c, 5));
export const blixt = (x, y, s = 1) => at(x, y, s, sh('M6 -30 L-18 6 H-3 L-8 30 L18 -8 H3Z', F.rod, 6));   // where it hurts
export const fart = (d) => st(d, INK, 6);                                                               // two or three short lines, never more
export const pratbubbla = (x, y, w, h, d = -1) => sh(`M${x + 18} ${y} H${x + w - 18} q18 0 18 18 V${y + h - 18} q0 18 -18 18 H${d < 0 ? x + 52 : x + w - 26} L${d < 0 ? x + 18 : x + w - 18} ${y + h + 24} L${d < 0 ? x + 26 : x + w - 52} ${y + h} H${x + 18} q-18 0 -18 -18 V${y + 18} q0 -18 18 -18Z`, '#fff');
export const hjarta = (x, y, s = 1, c = F.rod) => at(x, y, s, sh('M0 28 C-46 -2 -30 -34 -10 -29 Q-2 -26 0 -17 Q2 -26 10 -29 C30 -34 46 -2 0 28Z', c, 7));
export const paket = (x, y, s = 1, c = F.sjo) => at(x, y, s, rr(-34, -26, 68, 58, 6, c) + st('M0 -26 V32 M-34 -2 H34', INK, 16) + st('M0 -24 V30 M-32 -2 H32', F.sol, 7) + sh('M0 -28 Q-30 -60 -30 -34 Q-26 -24 0 -28 Q30 -60 30 -34 Q26 -24 0 -28Z', F.sol, 6));
