// Feelings, what the body feels, and being together.
import * as K from './kit.mjs';
const { figur, nara, huvud, arm, F, INK, BARN, VUXEN, ci, el, st, sh, fl, rr, ror, at } = K;
const MUN = '#8c2f2a', { mamma, pappa, mormor } = VUXEN;

// ---- faces the kit does not have, in the head's own coordinates (used with the face 'ingen')
const ogon = (b = 0, c = 0) => [-25, 25].map((x) => el(x + b, 4 + c, 9.5, 12, INK, 0) + ci(x + b - 3, c - .5, 3.6, '#fff', 0)).join('');
const halvoga = el(-25, 8, 10, 7, INK, 0) + el(25, 8, 10, 7, INK, 0) + st('M-38 1 H-12 M12 1 H38', INK, 6.5);
const oro = (b = 0) => st(`M${-38 + b} -11 L${-15 + b} -20 M${38 + b} -11 L${15 + b} -20`, INK, 6.5);
const knip = st('M-39 -5 L-17 4 L-39 13 M39 -5 L17 4 L39 13', INK, 6.5);
const kinder = (c = F.ros, o = .55, r = 11) => fl(`M${-42 - r} 24 a${r} ${r * .8} 0 1 0 ${2 * r} 0 a${r} ${r * .8} 0 1 0 ${-2 * r} 0Z M${42 - r} 24 a${r} ${r * .8} 0 1 0 ${2 * r} 0 a${r} ${r * .8} 0 1 0 ${-2 * r} 0Z`, c, o);
const gap = (b = 0, rx = 12, ry = 13, y = 32) => el(b, y, rx, ry, MUN, 6);
const tunga = (b = 0) => sh(`M${-16 + b} 24 H${16 + b} Q${15 + b} 36 ${b} 36 Q${-15 + b} 36 ${-16 + b} 24Z`, MUN, 6) + sh(`M${-8 + b} 30 H${8 + b} V42 Q${8 + b} 50 ${b} 50 Q${-8 + b} 50 ${-8 + b} 42Z`, F.ros, 5);

// ---- close to: hy = the height of the head; x = moves everything
const NY = 128;
const nar = (p, f, inre = '', { lut = 0, y = NY, blick = 0 } = {}) => (y === NY ? nara(p, f, { lut, blick }) : nara(p, f, { lut, blick }).replace('translate(150 128)', `translate(150 ${y})`)) + at(150, p.kotte ? 170 : y, 1.4, inre, lut);
// a hand close to: fingers point the way r says (0 = up), t = the side of the thumb
const nh = (p, x, y, r = 0, t = 1) => at(x, y, 1, st(`M${t * 14} 6 L${t * 27} -10`, INK, 27) + st(`M${t * 14} 6 L${t * 27} -10`, p.skin, 13) + sh('M-20 14 C-28 -6 -25 -30 -14 -33 Q-8 -35 -5 -31 Q2 -37 8 -31 Q14 -34 18 -29 C26 -20 26 0 19 14 Q0 26 -20 14Z', p.skin, 7) + st('M-5 -29 V-13 M8 -29 V-13', INK, 5), r);
const nav = (p, x, y) => ci(x, y, 23, p.skin, 7) + st(`M${x - 8} ${y - 21} V${y - 5} M${x + 5} ${y - 22} V${y - 6}`, INK, 5); // a fist
const narm = (p, d) => ror(d, p.shirt, 33);
// half the body: a figure drawn larger and cut at the hip; the face where nara has it
const halv = (i) => at(-52.5, -12, 1.35, i);

// ---- two people: figures at cx with the scale s; q turns picture coordinates into the figure's own
// (hair in bunches is wide: the head is then a little smaller and moved in from the edge)
const barn = (p, cx, s, g = () => ({})) => {
  const o = g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272]);
  let hs = 1, h = o.huvud || [o.hals?.[0] ?? 150, (o.hals?.[1] ?? 168) - 64];
  if (p.har === 'tofsar') {
    const halva = 108 * s * .85 + 6, [hx, hy] = h, nu = cx + (hx - 150) * s;
    hs = .85; h = [hx + (Math.min(Math.max(nu, halva), 300 - halva) - nu) / s, hy + 4];
  }
  Object.assign(o, { hs, huvud: h }, o.inre && { face: 'ingen', framfor: at(h[0], h[1], hs, o.inre, o.lut || 0) }); // inre: a face of our own
  return at(cx - 150 * s, 272 * (1 - s), s, figur(p, o));
};
const van = (p) => (p.skin === BARN.omar.skin ? BARN.alva : p.skin === BARN.alva.skin && p.hair === BARN.alva.hair ? BARN.omar : p.hair === BARN.mei.hair || p.har === 'tofsar' ? BARN.nils : BARN.mei); // a friend who looks different

const blanda = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');

const inom = (i, s = .96, y = 150) => at(150 * (1 - s), y * (1 - s), s, i); // a little smaller, away from the edge

// ---- things
const prickar = (l) => l.map(([x, y]) => ci(x, y, 5, '#fff', 0)).join('');
const flinga = (x, y, r = 20) => st([0, 60, 120].map((v) => { const a = v * Math.PI / 180, c = Math.cos(a) * r, s = Math.sin(a) * r; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)} L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(' '), F.sjo, 7);
const toa = (x, y) => at(x, y, 1, rr(32, -122, 40, 74, 10, '#fff') + sh('M-6 -40 H50 V-2 H6 Q8 -18 -6 -40Z', '#fff') + sh('M-40 -58 H42 Q44 -22 2 -22 Q-34 -24 -40 -58Z', '#fff') + rr(-46, -68, 88, 15, 7, F.sjo) + ci(52, -104, 4, INK, 0));
const ljus = (x, y, c) => rr(x - 7, y - 32, 14, 34, 4, c, 6) + sh(`M${x} ${y - 62} Q${x - 13} ${y - 44} ${x} ${y - 38} Q${x + 13} ${y - 44} ${x} ${y - 62}Z`, F.sol, 5);
const kloss = (x, y, c, w = 44) => rr(x - w / 2, y - 40, w, 40, 7, c, 7);

// what barn() does with a figure, for an arm drawn later (in front of the other one); q as in barn
const med = (cx, s, i) => at(cx - 150 * s, 272 * (1 - s), s, i(((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272])));
// two hands that hold each other: p's round hand, q's fingers around it; r = the direction q's arm comes from
const grepp = (p, q, x, y, r = 0) => at(x, y, 1, ci(-9, 0, 12, p.skin, 7) + sh('M16 -13 C4 -17 -9 -16 -12 -10 Q-14 -5 -9 -4 Q-15 0 -9 4 Q-13 10 -6 11 C4 16 12 14 17 11Z', q.skin, 6) + st('M-8 -4 H1 M-8 4 H0', INK, 4.5), r);
const burk = (x, y, s = 1) => at(x, y, s, rr(-27, -22, 54, 56, 13, F.is, 7) + fl('M-23.5 -6 H23.5 V20 Q23.5 30.5 13 30.5 H-13 Q-23.5 30.5 -23.5 20Z', F.rod) + rr(-31, -38, 62, 19, 6, F.sol, 7)); // the jar of jam that 'kan_inte' cannot open
export const B = {
  glad: (p) => narm(p, 'M84 270 L34 246 L32 196') + narm(p, 'M216 270 L266 246 L268 196') + nav(p, 32, 172) + nav(p, 268, 172) + nar(p, 'skrattar'),
  ledsen: (p) => nar(p, 'ledsen', '', { lut: -7 }) + K.droppe(110, 184, 1.35) + K.droppe(196, 172, 1.35),
  arg: (p) => nar(p, 'arg', kinder(F.rod, .55, 14)) + nav(p, 66, 244) + nav(p, 234, 244) + narm(p, 'M44 306 L62 282') + narm(p, 'M256 306 L238 282'),
  radd: (p) => nar(p, 'ingen', ci(-25, 4, 14, '#fff', 5) + ci(25, 4, 14, '#fff', 5) + ci(-25, 5, 5.5, INK, 0) + ci(25, 5, 5.5, INK, 0) + st('M-40 -17 L-17 -26 M40 -17 L17 -26', INK, 6.5) + sh('M-18 41 C-20 20 20 20 18 41 q-6 -8 -12 0 q-6 -8 -12 0 q-6 -8 -12 0Z', MUN, 6)) + narm(p, 'M70 300 L104 256') + narm(p, 'M230 300 L196 256') + nh(p, 118, 232, 12, 1) + nh(p, 182, 232, -12, -1) + K.fart('M36 176 q-14 14 0 28 q14 14 0 28 M264 176 q14 14 0 28 q-14 14 0 28'),
  trott: (p) => nar(p, 'ingen', st('M-37 6 Q-25 17 -13 6 M13 6 Q25 17 37 6', INK, 6.5) + gap(-4, 15, 18, 33) + fl('M-14 43 Q-4 34 6 43 Q-4 52 -14 43Z', F.ros), { lut: 9 }) + narm(p, 'M222 286 L262 226 L218 166') + nav(p, 196, 146),
  hungrig: (p) => figur(p, { hals: [150, 158], hoft: [150, 206], vb: null, hb: null, v: null, h: null, face: 'ingen' }) + at(150, 94, 1, ogon(0, 5) + kinder() + st('M-17 24 Q0 38 17 24', INK, 6.5) + sh('M2 32 Q16 28 16 38 Q14 48 6 46 Q0 42 2 32Z', F.ros, 5))
    + K.bord(218) + el(150, 206, 62, 19, '#fff') + el(150, 204, 40, 10, '#fff', 5) + ror('M44 212 V150', F.stal, 6) + st('M32 118 V136 Q32 150 44 150 Q56 150 56 136 V118 M44 118 V150', INK, 17) + st('M32 118 V136 Q32 150 44 150 Q56 150 56 136 V118 M44 118 V150', F.stal, 6)
    + K.sked(256, 212, 256, 130) + arm(p, [124, 172], [86, 194], [46, 182]) + arm(p, [176, 172], [214, 194], [254, 182]),
  torstig: (p) => figur(p, { x: 112, hals: [112, 158], hoft: [106, 206], vb: null, hb: null, v: [[66, 198], [92, 204]], h: null, face: 'ingen', lut: 4 }) + at(112, 94, 1, ogon(8, 2) + oro(5) + tunga(6), 4)
    + K.bord(218) + K.glas(240, 158, F.sjo, 1.35) + arm(p, [138, 174], [164, 196], [204, 176]),
  sjuk: (p) => rr(14, 66, 272, 176, 56, '#fff') + nar(p, 'ingen', halvoga + kinder(F.rod, .6, 15) + st('M-12 34 Q0 26 12 34', INK, 6.5) + rr(-40, -44, 80, 24, 9, F.is, 6), { lut: -5 })
    + ror('M160 172 L238 196', F.is, 18) + st('M160 172 L206 186', F.rod, 7) + st('M214 181 L212 188 M225 184 L223 191 M236 188 L234 195', INK, 4) + sh('M10 306 V264 Q150 212 290 264 V306Z', F.sjo) + st('M12 284 Q150 234 288 284', '#fff', 9),
  ont: (p) => { const b = { ...p, pants: p.skin }; return figur(b, { hals: [106, 178], hoft: [92, 234], huvud: [112, 112], face: 'ont', v: null, h: null, vb: [[160, 250], [226, 262]], hb: [[184, 188], [216, 262]], tar: [1, 1] })
    + ror('M112 238 L144 218', p.pants, 21) + ci(186, 186, 11, F.rod, 6) + arm(p, [88, 194], [118, 232], [170, 216]) + arm(p, [128, 192], [146, 204], [160, 188]) + K.blixt(220, 146, 1.2) + K.blixt(256, 186, 1) + K.golv(280); },
  kissnodig: (p) => toa(216, 274) + barn(p, 100, .96, () => ({ hals: [148, 158], huvud: [146, 94], hoft: [150, 204], v: [[104, 200], [143, 222]], h: [[196, 200], [158, 222]], vb: [[154, 238], [178, 262]], hb: [[146, 238], [122, 262]], tar: [1, -1], face: 'ont' })) + K.golv(280),
  illamaende: (p) => nar({ ...p, skin: blanda(p.skin, F.blad, .6) }, 'ingen', halvoga + oro() + st('M-19 34 q6 -11 12.5 -3 q6.5 8 13 0 q6.5 -8 12.5 3', INK, 7)) + sh('M80 240 H220 L206 306 H94Z', F.stal) + el(150, 240, 72, 16, F.gra)
    + narm(p, 'M40 304 L62 284') + narm(p, 'M260 304 L238 284') + nav(p, 82, 266) + nav(p, 218, 266),
  ont_i_magen: (p) => halv(figur(p, { hals: [150, 166], huvud: [146, 104], lut: -5, face: 'ont', vb: null, hb: null, hoft: [150, 226], v: [[96, 208], [124, 212]], h: [[204, 208], [176, 212]] }) + K.blixt(150, 205, 1)),
  ont_i_huvudet: (p) => narm(p, 'M84 284 L31 236 L44 128') + narm(p, 'M216 284 L269 236 L256 128') + nar(p, 'ont') + nh(p, 62, 96, 32, 1) + nh(p, 238, 96, -32, -1) + K.blixt(60, 40, 1) + K.blixt(240, 40, 1),
  ont_i_halsen: (p) => ror('M150 170 V240', p.skin, 48) + sh('M36 306 C36 262 84 246 116 244 Q150 268 184 244 C216 246 264 262 264 306Z', p.shirt) + el(152, 218, 19, 19, F.rod, 0) + huvud(150, 118, p, 'ont', { s: 1.2 }) + narm(p, 'M52 300 L36 262 L84 238') + nh(p, 104, 226, 70, -1) + K.blixt(212, 210, 1.1) + K.blixt(248, 232, 1),
  ont_i_orat: (p) => nar(p, 'ont', '', { lut: -7 }) + narm(p, 'M88 288 L36 270 L40 232') + nh(p, 46, 206, 8, 1) + sh('M78 126 C60 100 24 112 24 142 C24 168 48 188 72 172', p.skin) + el(52, 143, 14, 17, F.rod, 6) + K.blixt(38, 62, 1.35),
  ont_i_tanden: (p) => nar(p, 'ingen', knip + oro() + fl('M28 26 a17 15 0 1 0 34 0 a17 15 0 1 0 -34 0Z', F.rod, .6) + sh('M-34 17 Q-8 12 18 17 Q20 48 -8 48 Q-36 48 -34 17Z', MUN, 6) + sh('M-31 17 Q-8 12 15 17 V28 Q-8 32 -31 28Z', '#fff', 4) + sh('M2 15 H16 V31 Q9 35 2 31Z', F.rod, 4) + st('M-20 16 V29 M-9 15 V30', INK, 3.5), { lut: 8 }) + narm(p, 'M218 288 L272 252 L250 212') + nh(p, 238, 192, -30, -1) + K.blixt(272, 140, 1.1),
  varm_om: (p) => K.solen(248, 52, 24) + nar(p, 'ingen', ogon() + oro() + kinder(F.rod, .65, 16) + tunga()) + K.droppe(80, 112, 1.3) + K.droppe(112, 66, 1.1) + K.droppe(222, 188, 1.3),
  kall_om: (p) => halv(figur(p, { hals: [150, 166], huvud: [150, 104], face: 'ingen', vb: null, hb: null, hoft: [150, 226], v: [[104, 224], [172, 196]], h: [[196, 224], [128, 196]] }) + at(150, 104, 1, ogon() + oro() + kinder(F.sjo, .55, 13) + sh('M-21 24 H21 V42 H-21Z', '#fff', 6) + st('M-20 33 l7 -4 l7 6 l6 -6 l7 6 l6 -6 l7 4', INK, 4)))
    + flinga(32, 48) + flinga(266, 60) + K.fart('M44 212 q-12 12 0 24 q12 12 0 24 M256 212 q12 12 0 24 q-12 12 0 24'),
  kliar: (p) => at(-12, 4, 1.08, figur(p, { hals: [150, 160], huvud: [150, 94], hs: .96, lut: -4, face: 'ingen', hoft: [150, 226], v: null, h: null }) + at(150, 94, .96, ogon(-7, 5) + oro(-4) + st('M-14 32 q7 -9 14 0 q7 9 14 0', INK, 6.5), -4)
    + ror([[122, 174], [70, 216], [178, 254]], p.skin, 17) + ci(184, 256, 14, p.skin, 7) + ror([[122, 174], [98, 193]], p.shirt, 18) + [[78, 214], [92, 228], [148, 240], [158, 252]].map(([x, y]) => ci(x, y, 5, F.rod, 0)).join('') // the sleeve is rolled up
    + arm(p, [178, 174], [226, 208], [146, 216], { handen: false }) + at(134, 219, .66, nh(p, 0, 0, -72, -1)) + K.fart('M70 184 L58 176 M54 198 L41 194')),
  saga_hej: (p) => at(0, 37, .88, nar(p, 'skrattar', '', { lut: -5 })) + ror('M186 284 L238 254 L244 210', p.shirt, 30) + at(244, 184, .82, K.oppenhand(p, -1, false), 8) + K.fart('M272 66 Q283 76 285 92'),
  ge_present: (p) => { const s = .8, a = 82, b = 218, r = van(p); return K.golv(280) + barn(p, a, s, (q) => ({ blick: 7, face: 'glad', v: null, h: null })) + barn(r, b, s, (q) => ({ blick: -7, face: 'skrattar', v: null, h: null })) + K.paket(150, 212, .94)
    + med(a, s, (q) => arm(p, q(60, 200), q(66, 240), q(122, 232)) + arm(p, q(103, 200), q(112, 216), q(120, 204))) + med(b, s, (q) => arm(r, q(240, 200), q(234, 240), q(178, 232)) + arm(r, q(197, 200), q(188, 216), q(180, 204))); },
  leka_tillsammans: (p) => inom(K.golv(280) + barn(p, 72, .84, () => ({ blick: 8, face: 'skrattar', hals: [146, 180], hoft: [134, 232], vb: [[170, 262], [116, 266]], hb: [[184, 264], [136, 266]], tar: [-1, -1], v: null, h: null })) + barn(van(p), 228, .84, () => ({ blick: -8, face: 'skrattar', hals: [154, 180], hoft: [166, 232], vb: [[116, 264], [164, 266]], hb: [[130, 262], [184, 266]], tar: [1, 1], v: null, h: null }))
    + kloss(127, 276, F.sjo) + kloss(173, 276, F.sol) + kloss(150, 236, F.rod) + kloss(150, 196, F.blad) + at(72 - 126, 272 * .16, .84, arm(p, [170, 196], [190, 232], [212, 222])) + at(228 - 126, 272 * .16, .84, arm(van(p), [130, 196], [104, 206], [87, 184])), .96),
  trosta: (p) => figur(mamma, { hals: [98, 158], hoft: [96, 224], face: 'lugn', blick: 7, lut: 6, huvud: [100, 104], vb: [[124, 262], [62, 264]], hb: [[138, 264], [84, 266]], tar: [-1, -1], h: null, v: null }) + barn(p, 208, .84, () => ({ face: 'grater', lut: -12, huvud: [140, 106], v: null })) + arm(mamma, [74, 176], [112, 236], [186, 226]) + arm(mamma, [122, 172], [176, 206], [234, 200]) + K.golv(280),
  halla_hand: (p) => barn(p, 84, .94, (q) => ({ blick: 4, h: [q(130, 206), q(147, 230)] })) + barn(van(p), 216, .94, (q) => ({ blick: -4, face: 'skrattar', v: [q(170, 206), q(155, 232)] })),
  vanta_pa_sin_tur: (p) => K.golv(280) + ror('M32 44 L18 274 M150 44 L164 274', F.tra, 9) + ror('M24 40 H158', F.tra, 10) + st('M46 46 V222 M136 46 V222', INK, 6) + rr(34, 220, 114, 14, 6, F.rod, 7)
    + barn(van(p), 91, .66, (q) => ({ face: 'skrattar', hals: q(91, 164), hoft: q(91, 206), v: [q(58, 196), q(46, 172)], h: [q(124, 196), q(136, 172)], vb: [q(78, 226), q(74, 252)], hb: [q(104, 226), q(108, 252)] }))
    + barn(p, 230, .74, () => ({ face: 'lugn', blick: -9, v: [[118, 214], [142, 214]], h: [[182, 214], [158, 214]] })),
  be_om_hjalp: (p) => { const s = .72, m = 239, c = p.har === 'tofsar' ? 82 : 80; // the ball lies too high up: one hand stretches for it, the other asks the grown-up who is on the way
    return K.golv(280, 10, 290) + rr(11, 66, 93, 16, 7, F.tra) + st('M22 84 V100 L40 84', INK, 7) + K.boll(48, 39, 26, p.shirt === F.rod ? F.sjo : F.rod)
      + barn(mamma, m, .84, (q) => ({ hals: q(233, 162), huvud: q(229, 110), hoft: q(243, 222), lut: -7, blick: -8, face: 'glad', v: null, h: null, vb: [q(221, 246), q(207, 264)], hb: [q(261, 244), q(269, 262)], tar: [-1, -1] }))
      + barn(p, c, s, (q) => ({ hals: q(c, 200), huvud: q(c + 8, 152), hoft: q(c, 238), lut: 8, inre: ogon(9, -4) + kinder() + gap(8, 11, 12), v: null, h: null }))
      + med(m, .84, (q) => arm(mamma, q(211, 176), q(200, 208), q(181, 204)) + arm(mamma, q(257, 176), q(240, 222), q(190, 230)))
      + med(c, s, (q) => arm(p, q(c - 20, 210), q(c - 58, 184), q(c - 54, 118))) + ror([[c + 20, 210], [c + 32, 232], [c + 46, 226]], p.shirt, 11) + at(c + 47, 226, .36, K.oppenhand(p, -1, false), 62); },
  hjalp_mig: (p) => K.golv(280) + barn(mamma, 226, .9, (q) => ({ hals: q(220, 154), huvud: q(230, 100), hoft: q(228, 218), lut: -7, blick: -8, face: 'lugn', v: null, h: [q(266, 196), q(262, 222)] }))
    + barn(p, 84, .86, (q) => ({ hals: q(80, 196), hoft: q(66, 246), lut: 5, inre: ogon(8, -3) + oro(6) + gap(8, 14, 14, 33), v: [q(38, 230), q(28, 262)], h: null, vb: [q(110, 252), q(150, 265)], hb: [q(128, 226), q(168, 265)], tar: [1, 1] }))
    + med(84, .86, (q) => arm(p, q(102, 214), q(130, 218), q(150, 198), { handen: false })) + med(226, .9, (q) => arm(mamma, q(196, 170), q(188, 198), q(164, 194), { handen: false })) + grepp(p, mamma, 156, 195, 10),
  sla_in_present: (p) => inom(figur(p, { hals: [150, 150], hoft: [150, 200], vb: null, hb: null, v: null, h: null, huvud: [150, 90] }) + K.bord(240) + rr(106, 178, 88, 62, 7, F.rod) + prickar([[120, 192], [180, 192], [120, 226], [180, 226]]) + st('M150 178 V240 M106 209 H194', INK, 18) + st('M150 180 V237 M109 209 H191', F.sol, 8)
    + ror('M150 175 Q122 142 106 178 M150 175 Q178 142 194 178', F.sol, 7) + ci(150, 175, 9, F.sol, 6) + arm(p, [123, 166], [78, 184], [102, 182]) + arm(p, [177, 166], [222, 184], [198, 182])
    + sh('M36 224 H84 V268 q-12 8 -24 0 q-12 -8 -24 0Z', F.rod, 7) + prickar([[50, 256], [70, 258]]) + rr(24, 212, 66, 26, 13, F.rod, 7) + prickar([[42, 225], [60, 225]]) + ci(78, 225, 6, '#fff', 5) + ror('M246 236 H272 V262', F.sol, 7) + ci(242, 218, 21, F.sol, 7) + ci(242, 218, 8, '#fff', 6), .97, 290),
  familj: (p) => inom(barn(mamma, 66, .94, (q) => ({ h: [q(104, 200), q(116, 222)], blick: 4 })) + barn(pappa, 234, .94, (q) => ({ v: [q(196, 200), q(184, 222)], blick: -4 })) + barn(p, 150, .7, (q) => ({ face: 'skrattar', v: [q(122, 226), q(112, 214)], h: [q(178, 226), q(188, 214)] })), .96),
  kompis: (p) => barn(p, 98, .95, () => ({ face: 'skrattar', lut: 5, h: null })) + barn(van(p), 204, .95, () => ({ face: 'skrattar', lut: -5, v: null })) + arm(p, [124, 190], [160, 176], [226, 188]),
  bebis: (p) => at(150, 3, 1, sh('M-46 160 C-74 190 -78 262 -40 270 H40 C78 262 74 190 46 160Z', F.sol) + ror('M-44 184 L-78 214 L-84 232 M44 184 L78 214 L84 232', F.sol, 20) + ci(-86, 240, 15, p.skin, 7) + ci(86, 240, 15, p.skin, 7) + ror('M-30 254 L-62 264 M30 254 L62 264', F.sol, 26) + el(-84, 262, 16, 21, p.skin, 7, -12) + el(84, 262, 16, 21, p.skin, 7, 12))
    + huvud(150, 109, { ...p, har: 'inget' }, 'ingen', { s: 1.4 }) + at(150, 109, 1.4, ogon(0, 4) + kinder() + st('M0 -56 C-4 -74 20 -72 12 -60 C8 -54 0 -60 6 -64', p.hair, 7) + sh('M-19 23 H19 Q17 46 0 46 Q-17 46 -19 23Z', MUN, 6) + rr(-7, 23, 14, 10, 3, '#fff', 4)),
  mormor: inom(figur(mormor, { klanning: true, v: [[98, 180], [84, 196]], h: [[212, 160], [220, 116]], face: 'glad' }) + ror('M84 268 V204 Q84 182 64 186', F.tra, 8) + ci(84, 200, 12, mormor.skin, 7) + [[-17, 133], [-6, 139], [6, 139], [17, 133]].map(([x, y]) => ci(150 + x, y, 5, '#fff', 4)).join(''), .98, 290),
  fodelsedag: (p) => at(150, 106, .9, figur(p, { hals: [0, 64], huvud: [0, 0], hoft: [0, 120], vb: null, hb: null, face: 'skrattar', v: [[-74, 92], [-104, 46]], h: [[74, 92], [104, 46]] }) + sh('M-32 -56 L5 -94 L38 -52 Q4 -40 -32 -56Z', F.lila) + ci(5, -94, 9, F.sol, 6)) 
    + sh('M28 256 H272 Q284 256 286 270 L288 290 H12 L14 270 Q16 256 28 256Z', F.is) + st('M44 274 H256', '#fff', 7) + at(0, 8, 1, rr(72, 196, 156, 54, 10, F.gradde) + sh('M72 212 V206 Q72 192 86 192 H214 Q228 192 228 206 V212 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0 q-13 16 -26 0Z', F.ros, 7) + ljus(92, 194, F.sjo) + ljus(126, 194, F.blad) + ljus(174, 194, F.sjo) + ljus(208, 194, F.blad)),
};
