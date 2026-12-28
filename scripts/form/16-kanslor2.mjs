// More feelings. A face alone does not say which one it is: each picture shows what caused the feeling, in one small scene.
// grinig shares the picture of sur, skamsen the picture of skyldig.
import * as K from './kit.mjs';
const { figur, arm, F, INK, BARN, ci, el, st, sh, fl, rr, ror, at, fart, droppe, ben } = K;
import { MUN, ogon, oro, kinder, blund, nar, nh, narm, armen, van, tofs, inom, inte, palm, blek, vind, mamma } from './delar.mjs';

// ---- helpers
// A figure of size s with its middle at cx; every point in picture coordinates (as in 13-vardag). inre: a face of our own.
const fg = (p, { cx = 150, s = 1, mellan, inre, ...o } = {}) => {
  const q = ([x, y]) => [(x - cx) / s + 150, (y - 272) / s + 272], r = { ...o }, vux = p.vuxen;
  for (const k of ['hals', 'hoft', 'huvud']) if (o[k]) r[k] = q(o[k]);
  for (const k of ['v', 'h', 'vb', 'hb']) if (o[k]) r[k] = o[k].map(q);
  r.huvud ||= r.hals ? [r.hals[0], r.hals[1] - (vux ? 54 : 64)] : [150, vux ? 78 : 104];
  if (tofs(p)) { const b = 106 * s * .84 + 6, x = cx + (r.huvud[0] - 150) * s; r.hs = Math.min(.84, o.hs || 1); r.huvud = [r.huvud[0] + (Math.min(Math.max(x, b), 300 - b) - x) / s, r.huvud[1] + 4]; }
  if (inre) { r.face = 'ingen'; r.framfor = at(r.huvud[0], r.huvud[1], (r.hs || 1) * (vux ? .84 : 1), inre, o.lut || 0); }
  if (mellan) r.framfor = (r.framfor || '') + at(150 - cx / s, 272 - 272 / s, 1 / s, mellan);
  return K.figur(p, { ...r, s, dx: cx - 150 });
};
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r); // another size, the line as wide as everywhere
const golv = (a = 10, b = 290) => K.golv(278, a, b);
const le = (b = 0, c = 0, w = 17) => st(`M${-w + b} ${24 + c} Q${b} ${38 + c} ${w + b} ${24 + c}`, INK, 6.5);
const skratt = (b = 0, c = 0) => sh(`M${-19 + b} ${21 + c} H${19 + b} Q${17 + b} ${44 + c} ${b} ${44 + c} Q${-17 + b} ${44 + c} ${-19 + b} ${21 + c}Z`, MUN, 6) + fl(`M${-10 + b} ${39 + c} Q${b} ${31 + c} ${10 + b} ${39 + c} Q${b} ${44 + c} ${-10 + b} ${39 + c}Z`, F.ros);
const bagar = st('M-37 9 Q-25 -7 -13 9 M13 9 Q25 -7 37 9', INK, 6.5);                                   // eyes shut by a smile
const bryn = (a, c, b = 0) => st(`M${-38 + b} ${a} L${-14 + b} ${c} M${38 + b} ${a} L${14 + b} ${c}`, INK, 6.5);
const vag = (b = 0, c = 0) => st(`M${-17 + b} ${33 + c} q6 -9 11.5 -2 q5.5 7 11 0 q5.5 -7 11.5 2`, INK, 6.5);
const rodna = (b = 0, o = .6) => fl(`M${-52 + b} 23 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z M${28 + b} 23 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z`, F.rod, o);
const halvoga = (b = 0, c = 0) => el(-25 + b, 9 + c, 10, 7.5, INK, 0) + el(25 + b, 9 + c, 10, 7.5, INK, 0) + ci(-28 + b, 7 + c, 2.6, '#fff', 0) + ci(22 + b, 7 + c, 2.6, '#fff', 0) + st(`M${-39 + b} ${5 + c} Q${-26 + b} ${-2 + c} ${-11 + b} ${1 + c} M${11 + b} ${1 + c} Q${26 + b} ${-2 + c} ${39 + b} ${5 + c}`, INK, 6.5);
const vidoga = (b = 0, r = 6) => ci(-25, 4, 15, '#fff', 5) + ci(25, 4, 15, '#fff', 5) + ci(-25 + b, 5, r, INK, 0) + ci(25 + b, 5, r, INK, 0);
const stralar = (b = 0) => [-25, 25].map((x) => el(x + b, 4, 12.5, 15, INK, 0) + ci(x + b - 4, -2, 5, '#fff', 0) + ci(x + b + 4, 10, 2.6, '#fff', 0)).join('');

// ---- things
const skon = (x, y, s = .5, r = 0) => at(x, y, 1, `<g transform="scale(${s})">` + (sh('M-72 38 V-42 Q-72 -56 -58 -54 Q-32 -46 -10 -56 Q0 -58 4 -46 Q16 -18 48 -10 Q78 -2 78 38Z', F.rod, 7 / s) + rr(-78, 28, 160, 26, 10, '#fff', 6 / s) + st('M-4 -14 L16 -28 M16 0 L34 -16', '#fff', 5 / s)) + '</g>', r);
const papper = (x, y, r = 0, s = 1) => stor(x, y, s, rr(-20, -26, 40, 52, 4, '#fff', 7) + st('M-9 -10 H9 M-9 1 H9 M-9 12 H3', F.sjo, 5), r);
const strut = (x, y, s = 1, i = '', r = 0) => at(x, y, s, i + sh('M-22 -4 L-4 52 Q0 58 4 52 L22 -4Z', F.tra, 7) + st('M-11 8 L8 34 M11 8 L-8 34', INK, 4), r);
const tomstrut = (x, y, r = 0) => strut(x, y, 1, '', r) + at(x, y, 1, el(0, -5, 23, 9, F.brun, 7), r);
const vas = (x, y, r = 0, s = 1) => at(x, y, s, sh('M-16 -58 H16 V-42 Q34 -30 30 -8 Q28 12 14 14 H-14 Q-28 12 -30 -8 Q-34 -30 -16 -42Z', F.sjo) + st('M-24 -16 H24', '#fff', 6), r);
const sock = (c) => sh('M-28 -92 H28 V10 Q30 24 52 34 Q76 46 64 72 Q56 88 30 82 Q-28 68 -28 20Z', c) + fl('M-24 -44 H24 V-26 H-24Z M-24 -8 H24 V10 H-24Z', '#fff') + sh('M-32 -98 H32 V-68 H-32Z', '#fff'); // as in 2-hemma
const kloss = (x, y, c, w = 40, h = w) => rr(x - w / 2, y - h, w, h, 6, c, 7);
const boll = (x, y, r) => ci(x, y, r, '#fff') + sh([0, 1, 2, 3, 4].map((i) => { const v = -Math.PI / 2 + i * 1.2566; return `${i ? 'L' : 'M'}${(x + r * .4 * Math.cos(v)).toFixed(1)} ${(y + r * .4 * Math.sin(v)).toFixed(1)}`; }).join(' ') + 'Z', F.natt, 5) + st([0, 1, 2, 3, 4].map((i) => { const v = -Math.PI / 2 + i * 1.2566, c = Math.cos(v), s = Math.sin(v); return `M${(x + r * .4 * c).toFixed(1)} ${(y + r * .4 * s).toFixed(1)} L${(x + r * .92 * c).toFixed(1)} ${(y + r * .92 * s).toFixed(1)}`; }).join(' '), INK, 5);
const skrynkel = (x, y, s = 1, r = 0) => at(x, y, s, sh('M-20 8 L-23 -8 L-10 -20 L6 -17 L19 -21 L24 -3 L18 14 L3 20 L-11 17Z', '#fff', 7) + st('M-12 -6 L0 2 L-4 11 M8 -8 L0 2 L13 5', INK, 4), r);

const mam = (p) => ({ ...mamma, shirt: inte(p, F.tall, F.ros) });                                          // the mother, never in the child's own colour

const van2 = (p) => { const a = van(p); return Object.values(BARN).find((c) => c !== a && c.shirt !== p.shirt && c.hair !== p.hair && c.har !== 'tofsar' && c.hair !== a.hair) || BARN.nils; }; // one more child
const hander = (p, x, y, s = 1) => at(x, y, s, [-1, 1].map((d) => `<g transform="scale(${d} 1)">${sh('M0 8 V-80 Q6 -92 14 -84 Q22 -66 25 -40 Q28 -10 18 8Z', p.skin, 7 / Math.max(s, .75))}</g>`).join('')); // palms together, as in 12-prata
const jordgubbe = (x, y, r = 0) => at(x, y, 1, sh('M-12 -6 Q0 -14 12 -6 Q12 8 0 15 Q-12 8 -12 -6Z', F.rod, 6) + st('M-7 -9 L0 -5 L7 -9', F.tall, 5), r);

export const B = {
  // late: running with one shoe on, the other in the hand, papers falling out of the bag, the clock on the wall
  stressad: (p) => K.klocka(248, 52, 38) + golv()
    + ror('M118 214 L82 226 L44 214', p.pants, 18) + ror('M62 220 L44 214', '#fff', 16) + at(42, 214, 1, sh('M-12 12 V-4 Q-12 -10 -4 -10 Q22 -10 24 12Z', '#fff', 7), 80)
    + papper(34, 164, -24, .9) + papper(60, 118, 14, .8)
    + fg(p, { cx: 130, s: .92, hals: [136, 158], hoft: [120, 210], huvud: [144, 102], hs: .95, lut: 6, inre: ogon(8) + oro(6) + vag(7), v: null, h: null, vb: null, hb: [[158, 232], [162, 264]], tar: [1, 1] })
    + arm(p, [160, 170], [196, 196], [226, 168]) + skon(240, 150, .42, -10) + arm(p, [114, 172], [92, 200], [118, 214]) + droppe(56, 62, 1.2),
  stolt: (p) => at(-30, 10, 1.2, figur(p, { hals: [150, 152], hoft: [150, 232], huvud: [150, 92], hs: tofs(p) ? .84 : .95, face: 'ingen', vb: null, hb: null, v: [[90, 190], [118, 214]], h: null, framfor: at(150, 92, tofs(p) ? .84 : .95, bagar + kinder(0, -2) + le(0, -3, 20)) })
    + st('M132 152 L150 190 L168 152', INK, 20) + st('M132 152 L150 190 L168 152', F.rod, 8) + ci(150, 200, 24, F.sol) + ci(150, 200, 12, F.orange, 0) + arm(p, [177, 166], [212, 206], [180, 214])),
  karlek: (p) => stor(150, 128, 4, K.hjarta(0, 0, 1))
    + fg(mam(p), { cx: 98, s: 1, hals: [98, 206], hoft: [98, 290], huvud: [100, 146], hs: 1, lut: 9, inre: blund() + kinder() + le(), v: null, h: null, vb: null, hb: null })
    + fg(p, { cx: 204, s: 1, hals: [204, 222], hoft: [204, 296], huvud: [200, 162], hs: .8, lut: -9, inre: blund() + kinder() + le(), v: null, h: null, vb: null, hb: null })
    + arm(p, [230, 240], [228, 288], [134, 268]) + ci(246, 262, 15, mamma.skin, 7) + st('M236 256 H248 M236 266 H248', INK, 5),
  forvanad: (p) => golv() + fg(p, { cx: 94, s: .92, lut: -7, blick: 8, inre: vidoga(4, 8.5) + el(6, 34, 11, 14, MUN, 6), v: null, h: null })
    + armen(p, 94, .92, [69, 189], [40, 208], [32, 178], { handen: false }) + palm(p, 32, 180, .36, -14, 1) + armen(p, 94, .92, [119, 189], [148, 212], [160, 182], { handen: false }) + palm(p, 160, 184, .36, 14, -1)
    + rr(262, 118, 18, 100, 6, F.rod) + st('M230 206 l-18 -10 l36 -14 l-34 -14 l34 -14 l-30 -14 l24 -12', INK, 16) + st('M230 206 l-18 -10 l36 -14 l-34 -14 l34 -14 l-30 -14 l24 -12', F.stal, 5) + ci(238, 94, 26, F.sol)
    + rr(192, 206, 88, 72, 7, F.rod) + st('M236 208 V276', INK, 20) + st('M236 208 V274', F.sol, 8) + fart('M204 62 L192 50 M238 54 V38 M272 62 L284 50'),
  pigg: (p) => rr(14, 12, 72, 72, 10, F.is) + K.solen(50, 48, 15) + golv() + at(26, 47, .83, K.sang('', sh('M130 228 Q128 184 160 188 Q190 172 214 190 Q252 186 256 228Z', F.sjo) + st('M168 208 Q196 198 220 210', INK, 6)))
    + fg(p, { cx: 176, s: .78, hals: [176, 112], hoft: [176, 150], huvud: [176, 72], hs: .84, inre: stralar() + kinder() + skratt(), v: [[132, 106], [110, 50]], h: [[220, 106], [242, 50]], vb: [[142, 152], [146, 176]], hb: [[210, 152], [206, 176]] }),
  generad: (p) => { const a = van(p), b = van2(p), g = { s: .64, inre: bagar + kinder() + skratt() }; return golv() + blek(fg(a, { cx: 56, ...g, lut: 6 }) + fg(b, { cx: 244, ...g, lut: -6 }))
    + fg(p, { cx: 150, s: 1.02, hals: [150, 170], huvud: [150, 116], hs: .96, lut: 6, inre: rodna(0, .8) + fl('M-22 15 Q-20 3 -9 5 Q3 3 5 14 Q7 27 -4 27 Q-8 32 -13 27 Q-23 27 -22 15Z', F.sjo) + ogon(-9, 5) + oro(-5) + st('M-26 39 q7 8 13 0 q6 -7 12 1 q4 5 9 -3', INK, 6.5), v: [[104, 214], [140, 230]], h: [[196, 214], [160, 230]] }); },
  nyfiken: (p) => golv() + fl('M174 206 L176 166 L276 204Z', F.sol) + rr(168, 204, 112, 74, 6, F.tra) + st('M172 226 H276', INK, 5) + sh('M284 196 L172 148 L166 164 L276 208Z', F.ljus)
    + fg(p, { cx: 84, s: .9, hals: [78, 186], hoft: [62, 232], huvud: [96, 134], hs: .92, lut: 14, inre: stralar(10) + kinder(4) + el(10, 32, 8, 7, MUN, 6), v: null, h: null, vb: [[78, 250], [58, 266]], hb: [[96, 244], [88, 266]], tar: [1, 1] })
    + arm(p, [100, 202], [140, 210], [170, 162]) + arm(p, [58, 200], [96, 238], [164, 216]),
  avundsjuk: (p) => { const q = van(p); return golv() + blek(fg(q, { cx: 231, s: .8, blick: -5, face: 'skrattar', v: null, h: null }) + armen(q, 231, .8, [253, 200], [269, 222], [261, 244])) + fg(p, { cx: 68, s: .84, hs: .94, inre: ogon(13, 2) + st('M-22 -14 L4 -11 M46 -16 L24 -11', INK, 6.5) + st('M-4 34 Q10 24 24 35', INK, 6.5), v: null, h: null })
    + strut(176, 200, 1.05, ci(-15, -18, 20, F.brun, 7) + ci(16, -18, 20, F.gradde, 7) + ci(-1, -46, 21, F.ros, 7) + ci(1, -82, 19, F.blad, 7)) + blek(armen(q, 231, .8, [209, 200], [210, 240], [184, 226]))
    + tomstrut(126, 210) + armen(p, 68, .84, [45, 196], [26, 222], [34, 244]) + armen(p, 68, .84, [91, 196], [94, 238], [122, 240]); },
  forvirrad: (p) => golv() + ror('M236 50 V272', F.tra, 11) + at(236, 58, 1, sh('M-36 -20 H26 L50 0 L26 20 H-36Z', F.sol), -8) + at(236, 108, 1, sh('M36 -20 H-26 L-50 0 L-26 20 H36Z', F.sjo), 7) + at(236, 158, 1, sh('M-36 -20 H26 L50 0 L26 20 H-36Z', F.rod), 12)
    + fg(p, { cx: 90, s: .94, lut: -8, inre: ogon(6, 0) + st('M-32 -10 L-8 -14 M20 -16 Q32 -25 44 -15', INK, 6.5) + vag(5, 1), v: null, h: null }) + arm(p, [115, 189], [146, 224], [166, 206], { handen: false }) + palm(p, 164, 208, .36, 28, -1)
    + arm(p, [65, 189], [20, 152], [44, 76], { handen: false }) + nh(p, 48, 64, 40, 1).replace('translate(48 64)', 'translate(48 64) scale(.85)'),
  uttrakad: (p) => at(0, 6, 1, nar(p, 'ingen', halvoga(5) + st('M-12 36 H16', INK, 6.5), { lut: 9 })) + rr(-20, 252, 340, 70, 10, F.tra) + narm(p, 'M40 276 L82 280 L126 276') + nh(p, 148, 276, 84, -1) + narm(p, 'M246 310 L262 278 L214 238') + nh(p, 196, 222, -34, -1),
  peppad: (p) => { const a = van(p), b = Object.values(BARN).find((c) => c !== a && c.skin !== p.skin && c.hair !== p.hair && c.hair !== a.hair && c.har !== 'tofsar') || BARN.nils, x = 150, nave = (hx, hy, d) => ci(hx, hy, 15, p.skin, 7) + st(`M${hx - 7 * d} ${hy - 4} H${hx + 6 * d} M${hx - 7 * d} ${hy + 5} H${hx + 6 * d}`, INK, 4.5); // off to the match: the ball under the arm, a knee up, a fist that pumps; the pale friends do the same
    const van3 = (q, cx, d) => fg(q, { cx, s: .56, blick: -8 * d, face: 'skrattar', v: null, h: null, [d < 0 ? 'vb' : 'hb']: [[cx + d * 24, 238], [cx + d * 20, 254]] }) + armen(q, cx, .56, [cx - d * 15, 222], [cx - d * 28, 236], [cx - d * 22, 250]) + armen(q, cx, .56, [cx + d * 15, 222], [cx + d * 36, 238], [cx + d * 33, 212]);
    return golv() + blek(van3(a, 51, -1) + van3(b, 250, 1))
      + fg(p, { cx: x, s: .98, hals: [x, 152], hoft: [x, 208], huvud: [x, 92], hs: .92, lut: 5, inre: stralar() + st('M-39 -19 Q-26 -30 -13 -21 M13 -21 Q26 -30 39 -19', INK, 5.5) + kinder() + skratt() + sh('M-60 -44 Q0 -68 60 -44 L65 -28 Q0 -52 -65 -28Z', F.sol, 6), pa: st('M128 178 L166 210', '#fff', 12), v: null, h: null, vb: [[134, 236], [134, 262]], hb: [[192, 206], [186, 238]], tar: [-1, 1] })
      + arm(p, [x - 27, 166], [82, 186], [84, 220], { handen: false }) + boll(100, 214, 26) + ci(98, 238, 12, p.skin, 7) + arm(p, [x + 27, 166], [x + 60, 196], [x + 30, 176], { handen: false }) + nave(x + 30, 172, 1) + fart('M206 146 L217 137 M212 164 H226 M198 132 L203 118'); },
  irriterad: (p) => { const q = van(p); return golv() + blek(at(238 - 222 * .8, 272 * .2, .8, fg(q, { cx: 222, s: .82, face: 'skrattar', v: null, h: null, blick: -4 }) + sh('M186 218 H258 V256 Q222 270 186 256Z', F.rod) + el(222, 218, 36, 11, '#fff') + st('M190 236 L206 256 L222 238 L238 256 L254 236', F.sol, 5)
    + ror('M182 186 L208 212', F.tra, 5) + ror('M270 180 L238 212', F.tra, 5) + armen(q, 222, .82, [200, 198], [172, 210], [184, 186]) + armen(q, 222, .82, [244, 198], [276, 206], [268, 182]))) + fart('M190 224 L174 216 M188 242 H170 M192 260 L178 268')
    + fg(p, { cx: 92, s: 1.06, hals: [90, 168], hoft: [90, 230], huvud: [90, 98], inre: ogon(12, 1) + bryn(-19, -9, 4) + st('M-10 36 Q6 26 22 32', INK, 7), vb: null, hb: null, v: null, h: null }) + ror('M64 244 L30 260 L92 266 M116 244 L150 260 L92 266', p.pants, 19) + K.bok(90, 216, .74, F.lila) + arm(p, [62, 184], [22, 208], [40, 230]) + arm(p, [118, 184], [158, 208], [140, 230]); },
  tacksam: (p) => { const q = van(p); return golv() + blek(fg(q, { cx: 232, s: .8, blick: -7, lut: -5, face: 'glad', v: null, h: null }) + armen(q, 232, .8, [212, 200], [200, 222], [172, 214]) + armen(q, 232, .8, [252, 200], [250, 238], [180, 242]))
    + fg(p, { cx: 90, s: 1, lut: 10, inre: bagar + kinder() + le(0, 0, 21), v: null, h: null }) + K.paket(90, 224, 1.1, inte(p, F.sjo, F.rod)) + arm(p, [63, 184], [26, 208], [54, 236]) + arm(p, [117, 184], [154, 208], [126, 236]); },
  hoppfull: (p) => rr(12, 12, 276, 276, 34, F.natt) + [[40, 60], [120, 36], [256, 180], [262, 118]].map(([x, y]) => ci(x, y, 4, F.sol, 0)).join('')
    + at(222, 74, 1, sh([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const v = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 19 : 40; return `${i ? 'L' : 'M'}${(r * Math.cos(v)).toFixed(1)} ${(r * Math.sin(v)).toFixed(1)}`; }).join(' ') + 'Z', F.sol), 8)
    + at(0, 14, 1, fg(p, { cx: 112, s: 1.12, hals: [112, 200], hoft: [112, 240], huvud: [116, 134], hs: .92, lut: -12, inre: [-25, 25].map((x) => el(x + 8, 0, 12.5, 15, INK, 0) + ci(x + 12, -7, 5, '#fff', 0) + ci(x + 4, 6, 2.6, '#fff', 0)).join('') + kinder(4) + le(9, -3, 19), v: null, h: null, vb: null, hb: null }) + arm(p, [82, 218], [62, 262], [106, 252], { handen: false }) + arm(p, [142, 218], [162, 262], [118, 252], { handen: false }) + hander(p, 112, 250, .62)) + rr(8, 268, 284, 22, 9, F.tra),
  rastlos: (p) => { const q = van(p), b = (x1, y1, x2, y2, t) => ror([[t < 0 ? 184 : 212, 208], [x1, y1], [x2, y2]], p.pants, 17) + at(x2, y2, 1, sh(`M${-12 * t} 12 V-4 Q${-12 * t} -10 ${-4 * t} -10 Q${22 * t} -10 ${24 * t} 12Z`, F.rav, 7), t < 0 ? 28 : -28); return golv() + blek(ror('M36 226 V272 M264 226 V272', F.tra, 10) + rr(12, 208, 276, 20, 9, F.tra)
    + fg(q, { cx: 64, s: .72, hals: [64, 172], hoft: [60, 206], face: 'lugn', vb: [[50, 228], [48, 263]], hb: [[70, 228], [72, 263]], v: [[34, 192], [46, 210]], h: [[86, 192], [74, 210]] }) )
    + b(166, 224, 134, 236, -1) + b(232, 224, 262, 236, 1) + fg(p, { cx: 200, s: .96, hals: [204, 152], hoft: [198, 202], huvud: [212, 92], hs: .92, lut: 14, inre: ogon(9, -3) + bryn(-12, -15, 6) + vag(6, -1), v: [[156, 160], [132, 128]], h: [[250, 178], [264, 204]], vb: null, hb: null }) + fart('M136 260 Q148 274 164 272 M234 272 Q250 274 262 260 M116 146 q-8 -14 0 -28'); },
  frustrerad: (p) => fg(p, { cx: 150, s: 1.04, hals: [150, 172], hoft: [150, 232], huvud: [150, 112], inre: st('M-39 -3 L-17 5 L-39 13 M39 -3 L17 5 L39 13', INK, 6.5) + bryn(-22, -10) + sh('M-23 21 Q0 17 23 21 Q21 43 0 43 Q-21 43 -23 21Z', '#fff', 6) + st('M-20 32 H20 M-7 21 V42 M7 21 V42', INK, 3.5), v: null, h: null, vb: null, hb: null })
    + arm(p, [122, 188], [48, 176], [84, 82], { handen: false }) + arm(p, [178, 188], [252, 176], [216, 82], { handen: false }) + nh(p, 92, 66, 28, 1) + nh(p, 208, 66, -28, -1)
    + K.bord(232) + at(150, 226, 1, sh('M-52 14 L-40 -14 H40 L52 14Z', '#fff', 7) + st('M-26 4 Q-20 -14 -10 0 Q0 12 4 -4 Q12 -14 16 4 Q24 8 26 -6 M-20 -4 Q0 -8 22 2', INK, 5)) + skrynkel(48, 216, 1) + skrynkel(256, 214, 1.05, 60),
  skyldig: (p) => golv() + K.boll(48, 250, 27) + sh('M200 276 Q188 262 192 244 L206 232 L214 244 L228 230 L238 246 L250 240 Q250 266 240 276Z', F.sjo) + st('M200 258 H242', '#fff', 6) + sh('M258 276 L262 258 L278 264 L284 276Z', F.sjo, 7) + sh('M172 276 L178 264 L190 276Z', F.sjo, 7)
    + fg(p, { cx: 126, s: .98, lut: 9, bakom: 'vh', inre: rodna(0, .5) + ogon(9, 8) + oro(6) + st('M-4 38 Q8 28 20 38', INK, 6.5), v: [[82, 214], [112, 232]], h: [[170, 214], [140, 232]] }),
  modig: (p) => golv() + sh('M74 176 Q24 200 12 262 Q30 252 44 264 Q60 252 78 262 Q98 252 116 262 L128 176Z', F.rod)
    + fg(p, { cx: 94, s: .96, hals: [94, 172], hoft: [94, 224], huvud: [94, 110], hs: .96, lut: -4, inre: ogon(8, -1) + bryn(-16, -11, 6) + le(9, 2), v: [[48, 214], [76, 228]], h: null }) + st('M72 174 Q94 190 116 174', INK, 17) + st('M72 174 Q94 190 116 174', F.rod, 6)
    + st('M230 11 V110', INK, 5) + [1, -1].map((d) => `<g transform="translate(230 140) scale(${d} 1)">${st('M22 -14 Q40 -44 56 -18 M28 -2 Q50 -22 62 10 M26 10 Q46 0 52 34 M18 20 Q32 22 34 46', INK, 7)}</g>`).join('') + ci(230, 140, 31, F.lila) + ci(219, 136, 8, '#fff', 0) + ci(241, 136, 8, '#fff', 0) + ci(217, 137, 4.5, INK, 0) + ci(239, 137, 4.5, INK, 0)
    + arm(p, [120, 190], [164, 244], [212, 232], { handen: false }) + palm(p, 212, 232, .5, 62, -1),
  blyg: (p) => inom(golv() + fg(p, { cx: 106, s: .8, hals: [126, 196], hoft: [150, 232], huvud: [94, 150], lut: -10, inre: rodna(0) + ogon(-6, 5) + oro(-4) + le(-6, 2, 11), v: null, h: null, vb: [[140, 250], [132, 264]], hb: [[158, 250], [160, 264]] })
    + fg(mam(p), { cx: 200, s: 1.02, face: 'glad', blick: -7, lut: -7, v: null, h: [[244, 184], [240, 214]] }) + arm(mam(p), [174, 152], [148, 186], [152, 212]) + arm(p, [110, 212], [120, 244], [164, 236]), 0.96, 285),
  lattad: (p) => golv() + blek(ror('M234 100 V268 M278 100 V268', F.tra, 8) + rr(218, 90, 72, 18, 8, F.tra)) + ben(p, [72, 226], [50, 262], [22, 262])
    + fg(p, { cx: 90, s: .96, hals: [102, 172], hoft: [72, 222], huvud: [tofs(p) ? 104 : 106, 112], hs: .92, lut: 8, inre: blund(0) + kinder() + ci(10, 32, 8.5, MUN, 6), v: null, h: null, vb: null, hb: [[116, 236], [104, 264]], tar: [1, 1] })
    + vas(204, 246, 24, 1) + arm(p, [116, 186], [148, 196], [184, 216]) + arm(p, [90, 190], [120, 244], [184, 252]) + vind('M170 142 H194 q14 -2 12 -15 q-4 -9 -12 -3 M172 163 H192 q10 2 8 12'),
  nojd: (p) => golv() + fg(p, { cx: 104, s: .98, bakom: 'vh', hals: [102, 178], hoft: [96, 236], huvud: [106, 116], lut: -8, inre: bagar + kinder() + le(0, 0, 20), v: [[24, 148], [52, 112]], h: [[178, 150], [156, 112]], vb: [[74, 256], [66, 264]], hb: [[128, 250], [160, 264]], tar: [-1, 1] })
    + kloss(208, 276, F.sjo, 42) + kloss(254, 276, F.rod, 42) + kloss(208, 234, F.blad, 42) + kloss(254, 234, F.sol, 42) + kloss(231, 192, F.lila, 42) + sh('M206 150 L231 116 L256 150Z', F.rod),
  missnojd: (p) => golv() + fg(p, { cx: 96, s: .96, lut: -4, hs: .96, inre: halvoga(8) + st('M-10 36 Q6 24 26 38', INK, 6.5), v: null, h: null })
    + rr(188, 224, 84, 54, 6, F.sjo) + st('M230 226 V276', INK, 19) + st('M230 227 V274', F.sol, 7) + sh('M190 224 L176 206 L206 212 L216 198 L232 212 L250 198 L258 212 L286 206 L270 224Z', '#fff', 6)
    + [[228, 152, -8], [192, 150, 5]].map(([x, y, v]) => stor(x, y, .5, sock(F.gra), v)).join('') + arm(p, [122, 188], [160, 182], [208, 108]),
  sur: (p) => golv() + fg(p, { cx: 150, s: 1.04, hals: [150, 168], hoft: [150, 232], huvud: [150, 106], lut: -7, inre: ogon(-9, 3) + bryn(-14, -8, -6) + st('M-25 36 Q-8 20 9 36', INK, 7), v: null, h: null, vb: null, hb: null })
    + ror('M112 240 L58 260 L150 264 M188 240 L242 260 L150 264', p.pants, 20) + arm(p, [122, 184], [92, 228], [186, 212]) + arm(p, [178, 184], [208, 228], [116, 214]),
  fnissig: (p) => { const q = van(p); return fg(q, { cx: 210, s: 1.05, hals: [214, 214], hoft: [218, 290], huvud: [206, 148], hs: .86, lut: -10, inre: bagar + kinder() + skratt(0, 0), v: null, h: null, vb: null, hb: null }) + fg(p, { cx: 90, s: 1.05, hals: [86, 218], hoft: [82, 290], huvud: [94, 152], hs: .86, lut: 10, inre: bagar + kinder() + skratt(0, 0), v: null, h: null, vb: null, hb: null })
    + arm(p, [58, 236], [44, 284], [96, 222], { handen: false }) + at(104, 208, .8, nh(p, 0, 0, 24, 1)) + arm(q, [242, 236], [256, 284], [204, 218], { handen: false }) + at(197, 204, .8, nh(q, 0, 0, -24, -1)) + fart('M22 192 q-10 10 0 20 M278 188 q10 10 0 20'); },
  allvarlig: (p) => { const q = van(p); return golv() + blek(fg(q, { cx: 232, s: .78, lut: 9, inre: bagar + kinder() + sh('M-24 19 Q0 23 24 19 Q23 47 0 47 Q-23 47 -24 19Z', MUN, 6), v: null, h: null }) + armen(q, 234, .78, [213, 202], [194, 226], [223, 236]) + armen(q, 234, .78, [255, 202], [278, 226], [245, 236]))
    + fg(p, { cx: 92, s: 1.04, hals: [92, 168], huvud: [92, 102], inre: ogon() + st('M-38 -11 H-13 M13 -11 H38', INK, 7) + st('M-15 32 H15', INK, 7) }); },
  foralskad: (p) => { const q = van(p); return golv() + fg(p, { cx: 78, s: .86, lut: 6, inre: K.hjarta(-20, 5, .5) + K.hjarta(30, 5, .5) + rodna(2, .45) + le(6, 2), v: null, h: null }) + fg(q, { cx: 226, s: .84, blick: -6, lut: -6, face: 'glad', v: null, h: null })
    + st('M150 242 V186', INK, 14) + st('M150 242 V186', F.tall, 5) + [0, 72, 144, 216, 288].map((a) => at(150, 178, 1, ci(0, -15, 11, F.rod, 6), a)).join('') + ci(150, 178, 9, F.sol, 6) + armen(p, 80, .88, [104, 194], [120, 236], [148, 222]) + armen(p, 80, .88, [56, 194], [34, 216], [40, 240]) + armen(q, 224, .88, [200, 194], [188, 236], [156, 240]) + armen(q, 224, .88, [248, 194], [270, 216], [264, 240])
    + K.hjarta(151, 88, .75) + K.hjarta(130, 46, .6) + K.hjarta(172, 38, .6); },
  forvantansfull: (p) => inom(golv() + at(220, 211, 1, stor(0, 0, 1.95, K.paket(0, 0, 1, inte(p, F.rod, F.sjo)))) + fg(p, { cx: 76, s: .9, lut: 6, inre: stralar(8) + kinder(4) + skratt(7), v: null, h: null }) + arm(p, [52, 191], [32, 228], [72, 204]) + arm(p, [100, 191], [122, 228], [84, 204]), 0.97, 290),
  otalig: (p) => inom(golv() + fg(mam(p), { cx: 214, s: 1, face: 'skrattar', blick: 6, lut: 5, v: null, h: null }) + rr(254, 50, 22, 54, 7, F.natt, 7) + arm(mam(p), [241, 146], [280, 162], [264, 92]) + arm(mam(p), [187, 146], [168, 186], [140, 206])
    + fg(p, { cx: 80, s: .86, hals: [70, 190], hoft: [80, 238], huvud: [66, 136], lut: -10, inre: ogon(9, -3) + bryn(-22, -11, 6) + el(8, 32, 14, 12, MUN, 6), v: null, h: null, vb: [[108, 246], [126, 264]], hb: [[86, 254], [94, 264]], tar: [1, 1] }) + arm(p, [92, 204], [112, 214], [136, 200]) + arm(p, [52, 206], [84, 234], [140, 216]), 0.93, 290),
  overvaldigad: (p) => golv() + [[52, 278, 84, F.sjo], [46, 236, 72, F.rod], [58, 194, 80, F.sol], [44, 152, 64, F.blad], [58, 110, 72, F.lila], [50, 68, 60, F.rav]].map(([x, y, w, c]) => rr(x - w / 2, y - 40, w, 38, 6, c)).join('')
    + [[250, 278, 80, F.blad], [256, 236, 70, F.sol], [244, 194, 82, F.rod], [256, 152, 66, F.sjo], [242, 110, 74, F.rav], [252, 68, 58, F.lila]].map(([x, y, w, c]) => rr(x - w / 2, y - 40, w, 38, 6, c)).join('')
    + fg(p, { cx: 150, s: .8, hals: [150, 204], hoft: [150, 246], huvud: [150, 156], inre: ogon() + st('M-40 -8 L-15 -16 M40 -8 L15 -16', INK, 6.5) + vag(), v: null, h: null, vb: [[124, 222], [128, 264]], hb: [[176, 222], [172, 264]] }) + armen(p, 150, .8, [128, 216], [90, 196], [100, 134]) + armen(p, 150, .8, [172, 216], [210, 196], [200, 134]),
  chockad: (p) => golv() + fg(p, { cx: 92, s: .96, inre: vidoga(4) + el(2, 37, 13, 18, MUN, 6), v: null, h: null }) + arm(p, [66, 188], [24, 206], [34, 150]) + arm(p, [118, 188], [160, 206], [150, 150])
    + sh('M170 276 Q168 264 182 266 Q188 252 204 260 H280 Q294 262 290 276Z', F.gradde) + stor(238, 226, .84, el(0, 34, 56, 10, '#fff') + sh('M-42 -20 V26 Q0 40 42 26 V-20Z', F.ljus) + st('M-40 8 Q0 20 40 8', INK, 14) + st('M-41 8 Q0 20 41 8', F.rod, 6) + sh('M-42 -20 Q0 -36 42 -20 V-6 q-10 14 -21 0 q-10 14 -21 0 q-11 14 -21 0 q-11 14 -21 0Z', F.gradde) + jordgubbe(-20, -30) + jordgubbe(20, -30) + jordgubbe(0, -36), 38) + jordgubbe(186, 262, 70),
  bestamd: (p) => inom(golv(40, 260) + fg(p, { cx: 150, s: 1.06, hals: [150, 164], hoft: [150, 216], huvud: [150, 98], inre: ogon() + bryn(-15, -11) + st('M-16 30 Q0 34 16 30', INK, 7), v: [[84, 206], [118, 218]], h: [[216, 206], [182, 218]], vb: [[124, 240], [116, 262]], hb: [[176, 240], [184, 262]] }), 0.98, 290),
};
