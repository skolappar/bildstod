// What the drawing files share beyond the kit: faces, close-up hands, several people, a school, arrows and marks.
import * as K from './kit.mjs';
const { figur, nara, huvud, arm, oppenhand, min, F, INK, BARN, VUXEN, ci, el, st, sh, fl, rr, ror, at } = K;
export const MUN = '#8c2f2a', { mamma, pappa } = VUXEN;


// ---- faces the kit does not have, in the head's own coordinates (used with the face 'ingen')
export const ogon = (b = 0, c = 0) => [-25, 25].map((x) => el(x + b, 4 + c, 9.5, 12, INK, 0) + ci(x + b - 3, c - .5, 3.6, '#fff', 0)).join('');
export const oro = (b = 0) => st(`M${-38 + b} -11 L${-15 + b} -20 M${38 + b} -11 L${15 + b} -20`, INK, 6.5);
export const kinder = (b = 0, c = 0) => fl(`M${-51 + b} ${24 + c} a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z M${33 + b} ${24 + c} a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z`, F.ros, .55);
export const blund = (c = 0) => st(`M-37 ${4 + c} Q-25 ${15 + c} -13 ${4 + c} M13 ${4 + c} Q25 ${15 + c} 37 ${4 + c}`, INK, 6.5);

// ---- close to (as in 4-kanslor)
export const NY = 128;
export const nar = (p, f, inre = '', { lut = 0, blick = 0 } = {}) => nara(p, f, { lut, blick }) + at(150, p.kotte ? 170 : NY, 1.4, inre, lut);
export const nh = (p, x, y, r = 0, t = 1) => at(x, y, 1, st(`M${t * 14} 6 L${t * 27} -10`, INK, 27) + st(`M${t * 14} 6 L${t * 27} -10`, p.skin, 13) + sh('M-20 14 C-28 -6 -25 -30 -14 -33 Q-8 -35 -5 -31 Q2 -37 8 -31 Q14 -34 18 -29 C26 -20 26 0 19 14 Q0 26 -20 14Z', p.skin, 7) + st('M-5 -29 V-13 M8 -29 V-13', INK, 5), r);
export const narm = (p, d) => ror(d, p.shirt, 33);
export const halv = (i) => at(-52.5, -12, 1.35, i);                                                              // half the body, larger
export const hand = (p, x, y, s = .72, r = 0, tumme = -1) => at(x, y, s, K.oppenhand(p, tumme, false), r);

// ---- several people: figures at cx with the scale s; q turns picture coordinates into the figure's own
export const barn = (p, cx, s, g = () => ({})) => {
  const o = g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272]);
  let hs = o.hs || 1, h = o.huvud || [o.hals?.[0] ?? 150, (o.hals?.[1] ?? 168) - 64];
  if (p.har === 'tofsar') {
    const halva = 108 * s * .85 + 6, [hx, hy] = h, nu = cx + (hx - 150) * s;
    hs = .85; h = [hx + (Math.min(Math.max(nu, halva), 300 - halva) - nu) / s, hy + 4];
  }
  Object.assign(o, { hs, huvud: h }, o.inre && { face: 'ingen', framfor: at(h[0], h[1], hs, o.inre, o.lut || 0) + (o.framfor || '') });
  return at(cx - 150 * s, 272 * (1 - s), s, figur(p, o));
};
export const armen = (p, cx, s, ...pt) => { const o = Array.isArray(pt.at(-1)) ? {} : pt.pop(); return at(cx - 150 * s, 272 * (1 - s), s, arm(p, ...pt.map(([x, y]) => [(x - cx) / s + 150, (y - 272) / s + 272]), o)); }; // an arm on top, in picture coordinates
const VANNER = [BARN.omar, BARN.alva, BARN.mei, BARN.nils], femman = Object.values(BARN);
export const van = (p) => (!femman.some((b) => b.skin === p.skin && b.hair === p.hair && b.har === p.har) // a child somebody made themselves (src/lib/figur.js): the friend least like it
  ? VANNER.map((b) => [b, (b.shirt !== p.shirt) * 4 + (b.skin !== p.skin) * 2 + (b.har !== p.har) * 2 + (b.hair !== p.hair)]).sort((a, b) => b[1] - a[1])[0][0]
  : p.skin === BARN.omar.skin ? BARN.alva : p.skin === BARN.alva.skin && p.hair === BARN.alva.hair ? BARN.omar : p.hair === BARN.mei.hair || p.har === 'tofsar' ? BARN.nils : BARN.mei); // a friend who looks different
export const tofs = (p) => p.har === 'tofsar';
export const liten = (p, x, y, o = {}) => at(x, y, 1, figur(p, { x: 0, hals: [0, 58], huvud: [0, 0], hoft: [0, 96], hb: [[40, 112], [2, 120]], vb: [[-40, 112], [-2, 120]], tar: [-1, 1], v: [[-34, 94], [-24, 106]], h: [[34, 94], [24, 106]], ...o })); // cross-legged
export const inom = (i, s = .96, y = 150) => at(150 * (1 - s), y * (1 - s), s, i);
export const ga = { blick: 9, hoft: [146, 222], vb: [[122, 246], [98, 260]], hb: [[172, 238], [186, 262]], tar: [1, 1] };
export const ryggsack = rr(84, 164, 42, 66, 17, F.rod) + st('M96 206 H114', INK, 6) + st('M122 172 Q142 170 140 204', INK, 13) + st('M122 172 Q142 170 140 203', F.rod, 4); // on a figure walking right, x 146

// ---- things
export const not = (x, y, s = 1, c = F.lila) => at(x, y, s, st('M10 22 V-34 L48 -44 V12', INK, 9) + st('M10 -30 L48 -40', INK, 15) + el(-2, 24, 15, 11, c, 7, -18) + el(36, 14, 15, 11, c, 7, -18));
export const skola = (x, y, s = 1, oppen = false) => at(x, y, s, st('M0 -168 V-212', INK, 7) + sh('M2 -212 H46 V-186 H2Z', F.sjo, 6) + st('M18 -210 V-188 M4 -199 H44', F.sol, 5)
  + rr(-122, -96, 244, 96, 5, F.sol) + sh('M-134 -92 L-112 -128 H112 L134 -92Z', F.rod) + sh('M-46 0 V-120 L0 -166 L46 -120 V0Z', F.sol) + st('M-56 -112 L0 -168 L56 -112', INK, 20) + st('M-56 -112 L0 -168 L56 -112', F.rod, 7)
  + K.klocka(0, -102, 21) + (oppen ? sh('M-24 0 V-60 H24 V0Z', INK) + sh('M-24 -60 L-42 -52 V8 L-24 0Z', F.brun) : sh('M-24 0 V-52 Q-24 -60 -16 -60 H16 Q24 -60 24 -52 V0Z', F.brun) + st('M0 -58 V0', INK, 6)) + K.fonster(-106, -72, 42, 42) + K.fonster(64, -72, 42, 42));
export const apple = (x, y, s = 1) => at(x, y, s, st('M0 -16 Q0 -28 8 -32', INK, 6) + sh('M0 -14 C-18 -26 -30 -8 -22 12 Q-14 28 0 21 Q14 28 22 12 C30 -8 18 -26 0 -14Z', F.rod, 7));
export const pil2 = (x1, y1, x2, y2, c) => { const L = Math.hypot(x2 - x1, y2 - y1), u = [(x2 - x1) / L * 26, (y2 - y1) / L * 26], n = [-u[1], u[0]], t = (x, y, d) => `M${x + d * u[0] + n[0]} ${y + d * u[1] + n[1]} L${x} ${y} L${x + d * u[0] - n[0]} ${y + d * u[1] - n[1]}`; return ror(`M${x1} ${y1} L${x2} ${y2} ${t(x1, y1, 1)} ${t(x2, y2, -1)}`, c, 12); }; // an arrow with two heads
export const bock = (x, y, s = 1) => at(x, y, s, ror('M-34 2 L-10 28 L36 -30', F.blad, 15));
export const kryss = (x, y, s = 1) => at(x, y, s, ror('M-24 -24 L24 24 M24 -24 L-24 24', F.rod, 15));
export const kloss = (x, y, c, w = 40) => rr(x - w / 2, y - w, w, w, 7, c, 7);
export const vind = (d) => st(d, INK, 19) + st(d, F.sjo, 8);
export const frag = (x, y, s = 1) => at(x, y, s, st('M-15 -18 Q-14 -36 2 -36 Q19 -35 18 -19 Q16 -6 1 0 V10', INK, 10) + ci(1, 28, 6.5, INK, 0));

export const pusselbild = (x, y) => at(x, y, 1, sh('M-74 -30 H74 L86 30 H-86Z', F.is, 7) + fl('M-81 6 Q-40 -14 0 4 Q40 -12 81 8 L85 28 H-85Z', F.blad) + ci(48, -14, 9, F.sol, 0) + sh('M-24 14 V-8 L-6 -22 L12 -8 V14Z', F.rod, 5)
  + st('M-27 -30 V-22 q14 -2 12 8 q-2 10 -14 6 V30 M28 -30 V-10 q-14 0 -12 10 q2 10 14 6 V30 M-80 0 H-60 q0 -12 10 -10 q10 2 6 10 H50 q0 12 10 10 q8 -2 4 -10 H80', INK, 5)); // a finished puzzle on a table
export const inte = (p, a, b) => (p.shirt === a ? b : a);                                   // a colour that is not the child's shirt
export const FROKEN = { ...mamma, shirt: F.ros, hair: '#1f1a1c', skin: '#efc396', har: 'knut' };
export const ben2 = (p, hoft, kna, fot, r = 0, t = 1) => ror([hoft, kna, fot], p.pants, p.kotte ? 10 : 19) + at(fot[0], fot[1], 1, sh(`M${-12 * t} 12 V-4 Q${-12 * t} -10 ${-4 * t} -10 Q${22 * t} -10 ${24 * t} 12Z`, p.kotte ? p.skin : F.rav, 7), r); // a leg whose shoe can turn


// ---- hands and heads from the other files
// An open hand at the wrist of an arm (never on top of a round hand), with a line that keeps its width when small.
export const palm = (p, x, y, s = .58, r = 0, tumme = -1) => at(x, y, s, st('M-24 -58 L-32 -98 M-8 -62 L-10 -112 M9 -62 L12 -110 M25 -58 L34 -92' + ` M${tumme * 22} -30 L${tumme * 48} -46 L${tumme * 60} -68`, INK, 40) + st('M-19 -54 H19 V-22 H-19Z M0 -30 V6', INK, 54) + oppenhand(p, tumme, false), r);
// A hand from the side, slightly cupped: the wrist at 0,0, the fingers up, the inside to the right (d -1: to the left).
export const kupa = (p, x, y, s = 1, r = 0, d = 1) => at(x, y, 1, `<g transform="scale(${d * s} ${s})">` + sh('M-15 6 C-26 -14 -28 -40 -18 -62 Q-10 -82 6 -84 Q18 -82 12 -68 Q4 -54 6 -40 Q12 -48 20 -46 Q28 -40 20 -28 Q12 -14 15 6Z', p.skin, 7) + '</g>', r);
export const skuldra = (p, hals, d) => [hals[0] + d * (p.kotte ? 66 : 27), hals[1] + (p.kotte ? 6 : 14)];   // where an arm begins on a figure with this neck
export const vrid = (a, x, y, i) => at(x, y, 1, i, a);
// A pointing hand: the fist at x, y, the finger in the direction v.
export const pek = (p, x, y, v, l = 38) => vrid(v, x, y, ror(`M6 -5 H${l}`, p.skin, 10) + ci(0, 0, 17, p.skin, 7) + st('M-2 6 H9', INK, 5));
// A head from behind.
export const nacke = (x, y, p, s = 1) => at(x, y, s, (tofs(p) ? sh('M-60 -8 C-104 -26 -112 26 -86 48 C-74 40 -66 20 -58 10Z M60 -8 C104 -26 112 26 86 48 C74 40 66 20 58 10Z', p.hair) : '') // a head from behind
  + ci(-64, 10, 10, p.skin) + ci(64, 10, 10, p.skin) + (p.har === 'page' ? '' : sh('M0 -56 C44 -56 64 -26 64 4 C64 38 38 58 0 58 C-38 58 -64 38 -64 4 C-64 -26 -44 -56 0 -56Z', p.skin))
  + (p.har === 'sjal' ? sh('M0 -74 C48 -74 76 -40 76 2 C76 36 66 58 50 70 Q0 82 -50 70 C-66 58 -76 36 -76 2 C-76 -40 -48 -74 0 -74Z', p.hair) + st('M-14 -48 Q6 -30 26 -44 M-30 52 Q0 62 30 52', INK, 5)
    : p.har === 'inget' ? st('M-12 -34 Q0 -40 12 -34', INK, 5) : sh(p.har === 'krull' ? 'M-60 22 C-80 16 -84 -2 -72 -10 C-82 -30 -64 -48 -48 -48 C-44 -66 -20 -74 -8 -66 C0 -84 6 -88 10 -84 C14 -76 14 -72 18 -66 C34 -72 48 -62 50 -48 C66 -46 80 -28 72 -10 C84 -2 80 16 60 22 C54 38 40 32 34 34 C22 44 12 34 0 38 C-12 34 -22 44 -34 34 C-40 32 -54 38 -60 22Z'
    : p.har === 'page' ? 'M-62 56 C-78 30 -74 -20 -50 -44 C-36 -60 -14 -66 4 -84 C20 -64 40 -58 52 -44 C76 -20 78 30 62 56 Q0 66 -62 56Z' : 'M-63 12 C-72 -40 -34 -58 6 -84 C18 -64 72 -46 63 12 C58 24 50 30 40 36 L26 28 L14 40 L0 30 L-14 40 L-26 28 L-40 36 C-50 30 -58 24 -63 12Z', p.hair)));

// The body: the part in full colour, the same drawing around it pale. blek washes a drawing out: every colour first towards its own grey, then towards white.
export const blekt = (hex) => { const h = hex.length === 4 ? '#' + [...hex.slice(1)].map((c) => c + c).join('') : hex, c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), g = c[0] * .3 + c[1] * .59 + c[2] * .11;
  return '#' + c.map((v) => Math.round(255 - (255 - (v * .6 + g * .4)) * .29).toString(16).padStart(2, '0')).join(''); };
export const blek = (i) => i.replaceAll(INK, '#a69e98').replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi, (h) => (h === '#a69e98' ? h : blekt(h)));
