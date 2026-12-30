// What one does with food, step by step: close to, the hands, the tool and the food large, the movement caught in the middle (relatives: 17-hander, 91-koksverb, 221-steg3).
// What is sharp or hot is held by a grown-up's hands; everything else by the child's.
import * as K from './kit.mjs';
import { ogon, kinder, tofs, nar, narm, mamma, pappa, inte, MUN } from './delar.mjs';
import { fg, ar } from './42-verb1.mjs';
import { arma, grepp, greppv, nyp, flat, anga } from './221-steg3.mjs';
import { stor } from './120-lugn2.mjs';
import { klipp } from './195-socialt4.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff', MORK = '#4a2a1a';

// ---- parts (bunke, tomat: as in 221-steg3; makaron, jordgubbe: as in 265-matbit2)
const lista = (l, f) => l.map((q, i) => f(...q, i)).join('');
const prick = (l, c = INK, w = 7) => st(l.map(([x, y]) => `M${x} ${y} h.1`).join(' '), c, w);
const skiva = (y = 256) => rr(10, y, 280, 28, 11, F.tra);
const bunke = (x, y, inne, b = 116) => el(x, y, b, 28, F.is) + inne + sh(`M${x - b} ${y} Q${x} ${y + 56} ${x + b} ${y} C${x + b - 4} ${y + 50} ${x + 74} ${y + 76} ${x + 34} ${y + 76} H${x - 34} C${x - 74} ${y + 76} ${x - b + 4} ${y + 50} ${x - b} ${y}Z`, F.sjo) + st(`M${x - b + 24} ${y + 34} Q${x - b + 34} ${y + 52} ${x - b + 54} ${y + 60}`, VIT, 8);
const jordgubbe = (x, y, s = 1, r = 0) => stor(x, y, s, sh('M0 78 C-34 68 -72 14 -64 -26 C-58 -56 -20 -60 0 -46 C20 -60 58 -56 64 -26 C72 14 34 68 0 78Z', F.rod, 7) + lista([[-38, -4], [0, 4], [38, -4], [-20, 32], [20, 32]], (a, b) => el(a, b, 5.5, 8.5, F.sol, 0)) + sh('M0 -50 Q-22 -72 -50 -56 Q-44 -34 -22 -36 Q-14 -20 0 -18 Q14 -20 22 -36 Q44 -34 50 -56 Q22 -72 0 -50Z', F.blad, 6), r);
const makaron = (x, y, r = 0, s = 1) => stor(x, y, s, st('M-26 14 C-24 -22 22 -24 26 14', INK, 37) + st('M-26 14 C-24 -22 22 -24 26 14', F.sol, 23) + el(27, 20, 15, 10, F.sol, 6, -8) + el(27, 20, 7, 4, F.bark, 0, -8), r);
const kaka = (x, y, r = 34) => ci(x, y, r, F.ljus) + lista([[-.45, -.4], [.3, -.5], [-.1, .02], [.52, .12], [-.5, .42], [.12, .55]], (a, b) => ci(x + a * r, y + b * r, r * .15, MORK, 0));
const tomat = (x, y, r) => ci(x, y, r, F.rod) + st(`M${x - r * .5} ${y} Q${x - r * .48} ${y - r * .4} ${x - r * .1} ${y - r * .55}`, VIT, 6);
const karna = (x, y, r = 0, s = 1) => stor(x, y, s, sh('M0 -15 C10 -4 10 12 0 14 C-10 12 -10 -4 0 -15Z', F.brun, 5), r);
// a slice of bread
const brodet = (x, y, s, r) => stor(x, y, s, sh('M-94 -58 C-116 -98 -74 -112 -42 -108 H42 C74 -112 116 -98 94 -58 V88 Q94 108 74 108 H-74 Q-94 108 -94 88Z', F.bark) + fl('M-76 -60 C-92 -90 -62 -96 -38 -94 H38 C62 -96 92 -90 76 -60 V82 Q76 92 66 92 H-66 Q-76 92 -76 82Z', F.ljus) + prick([[-40, -60], [10, -66], [46, -40], [-20, -20], [30, 4], [-48, 20], [-6, 36], [44, 54], [-34, 68]], F.tra, 9), r);
const vante = (x, y, r, d = 1) => at(x, y, 1, `<g transform="scale(${d} 1)">` + sh('M-26 34 V-14 Q-26 -44 -4 -44 Q16 -44 18 -26 Q30 -44 42 -34 Q48 -22 30 -4 L22 12 V34Z', F.rod) + st('M-14 6 L6 26 M-12 -20 L10 2', VIT, 6) + rr(-34, 28, 64, 22, 9, F.gradde) + '</g>', r); // an oven mitt, the fingers up
// the body goes on down to the edge under a face drawn with the scale a = [x, y, s]
const kropp = (p, [x, y, s]) => fl(`M${x + 44 * s} ${y + 300 * s} H${x + 256 * s} V320 H${x + 44 * s}Z`, p.shirt) + st(`M${x + 44 * s} ${y + 300 * s} V320 M${x + 256 * s} ${y + 300 * s} V320`, INK, 8 * s);
// a child to the left with something at the mouth: [scale, mouth x, mouth y, the drawing]
const vid = (p, mun) => { const a = tofs(p) ? [4, 20, .72] : [-34, -8, .9]; return [a, a[0] + 172 * a[2], a[1] + 172 * a[2], at(...a, nar(p, 'ingen', ogon(7, 2) + kinder(3) + mun)) + kropp(p, a)]; };
const ra = (x, y, r) => ci(x, y, r, F.gradde) + lista([[-.4, -.35], [.35, -.42], [0, .1], [.5, .2], [-.45, .4], [.14, .56]], (a, b) => ci(x + a * r, y + b * r, r * .14, MORK, 0));   // a biscuit that is not baked yet

export const B = {
  halla_mjol_i_bunken: (p) => bunke(142, 206, sh('M44 212 C52 176 96 184 112 160 C130 142 158 142 176 162 C196 184 232 178 240 212 Q142 250 44 212Z', VIT) + prick([[84, 206], [112, 190], [170, 194], [202, 208], [140, 214]], F.stal, 7), 124)
    + sh('M124 76 C102 100 108 130 98 176 Q140 196 182 174 C172 140 184 116 176 92Z', VIT) + prick([[134, 112], [150, 134], [130, 150], [160, 158], [142, 168]], F.stal, 7) + lista([[78, 150, 7], [204, 142, 7], [62, 122, 5], [218, 118, 5]], (x, y, r) => ci(x, y, r, VIT, 5))
    + at(206, 66, 1, sh('M-86 -62 L-72 -50 L-86 -36 L-72 -22 L-86 -8 L-72 6 L-86 20 L-72 34 L-86 48 L-78 62 H78 V-62Z', F.gradde) + rr(-44, -40, 90, 80, 10, F.sjo, 7) + ror('M-30 0 H18', F.sol, 5) + lista([[22, 0, 90], [10, -12, 58], [10, 12, 122], [-7, -12, 58], [-7, 12, 122]], (x, y, r) => el(x, y, 7, 11, F.sol, 5, r)), -34)
    + arma(p, 'M326 176 L286 134') + grepp(p, 254, 104, -34, 1.25),

  // the lump half melted in the pan, the thin golden stream
  halla_smalt_smor: (p) => bunke(130, 208, el(130, 212, 100, 19, VIT, 6) + el(110, 210, 38, 9, F.sol, 5), 122) + st('M100 96 Q96 104 96 118 V206', INK, 27) + st('M106 88 Q96 100 96 118 V208', F.sol, 13)
    + ror('M222 54 L292 26', F.natt, 17) + at(164, 74, 1, sh('M-72 -10 H72 V24 Q72 52 44 52 H-44 Q-72 52 -72 24Z', F.gra) + el(0, -10, 72, 24, F.stal) + el(-6, -6, 58, 16, F.sol, 6) + sh('M-24 -14 L-6 -34 H34 L28 -4 Q2 4 -24 -4Z', F.gradde, 6) + st('M-24 -14 H20 L34 -34 M20 -14 V-2', INK, 5), -22) + sh('M110 78 Q92 82 90 100 H104 Q106 90 120 90Z', F.sol, 0)
    + arma(p, 'M330 74 L300 54', 40) + grepp(p, 262, 40, -22, 1.2) + anga(196, 42) + anga(140, 52),

  // the thick brown sauce in the pan on the stove, a little of it on the tip of the wooden spoon
  smaka_pa_sasen: (p) => { const T = tofs(p), s = 1.12, h = [T ? 104 : 98, 173], hx = h[0], hy = 106; return fg(p, { cx: hx, s, hals: h, hoft: [hx, 250], huvud: [hx, hy], inre: ogon(5, -7) + kinder(2) + st('M-39 -22 Q-27 -28 -15 -22 M13 -32 Q26 -42 39 -31', INK, 6) + el(10, 31, 9, 7, MUN, 6), vb: null, hb: null })
    + rr(10, 268, 280, 24, 8, F.stal) + rr(148, 258, 128, 12, 5, F.rod, 7) + ror('M146 222 L108 216', F.brun, 15) + sh('M138 200 H286 V234 Q286 258 262 258 H162 Q138 258 138 234Z', F.stal) + el(212, 200, 74, 22, F.stal) + el(212, 203, 59, 14, F.bark, 5) + st('M158 228 V240', VIT, 8) + anga(236, 172) + anga(262, 178)
    + ror(`M${hx + 26} ${hy + 36} L250 120`, F.tra, 8) + el(hx + 36, hy + 36, 21, 13, F.tra, 7, -4) + el(hx + 34, hy + 34, 13, 7, F.bark, 0) + sh(`M${hx + 40} ${hy + 48} q-9 14 0 18 q9 -4 0 -18Z`, F.bark, 4.5) + ar(p, s, h, 1, [196, 172], [212, 124]) + ar(p, s, h, -1, [30, 226], [112, 216]); },
  // a spoon of sugar tipped over the strawberries
  stro_over_socker: (p) => { const korn = (l) => lista(l, (x, y, r) => at(x, y, 1, rr(-5.5, -5.5, 11, 11, 3, VIT, 4.5), r || 0));
    return bunke(150, 210, jordgubbe(70, 186, .66, -24) + jordgubbe(230, 186, .66, 22) + jordgubbe(112, 158, .72, -10) + jordgubbe(188, 158, .72, 12) + jordgubbe(150, 194, .74, 2), 126)
      + korn([[84, 170, 20], [106, 152, 40], [126, 142, 10], [150, 172, 30], [176, 146, 5], [196, 162, 50], [222, 174, 15], [138, 194, 25], [166, 200, 60], [116, 176, 70], [204, 140, 35], [62, 190, 30]]) + korn([[112, 100, 20], [134, 116, 50], [154, 98, 10], [128, 84, 35], [172, 118, 60], [98, 122, 5], [148, 126, 25], [176, 90, 40]])
      + ror('M168 52 L282 20', F.stal, 12) + el(136, 60, 46, 27, F.stal, 8, -24) + sh('M100 78 C96 48 118 26 144 28 C166 26 180 40 176 58 C160 76 128 88 100 78Z', VIT) + prick([[122, 58], [142, 46], [158, 56], [134, 70]], F.gra, 6) + arma(p, 'M326 58 L286 38') + grepp(p, 248, 30, -14, 1.2); },

  // shreds of cheese from the hand, the first already on the pizza
  stro_ost_pa_pizzan: (p) => { const strimla = (l) => l.map(([x, y, r]) => at(x, y, 1, ror('M-14 1 Q0 -4 14 2', F.sol, 6), r)).join('');
    return el(150, 212, 142, 76, F.tra) + el(150, 206, 116, 56, F.rod, 7) + lista([[76, 196], [228, 200], [150, 238], [196, 232]], (x, y) => el(x, y, 20, 13, F.brun, 6)) + strimla([[108, 180, 10], [146, 172, -20], [184, 178, 30], [126, 200, 40], [164, 198, -10], [116, 224, -30], [152, 214, 12], [200, 206, 50], [92, 212, 20], [178, 218, -40], [146, 190, 80]])
      + strimla([[108, 122, 30], [150, 130, -40], [186, 116, 60], [134, 102, -10], [168, 96, 20], [122, 146, 70], [178, 146, 0], [206, 138, -30], [92, 142, -20]]) + arma(p, 'M330 -4 L262 24') + at(226, 42, 1, flat(p, 0, 0, 0, -1, -1), -8) + strimla([[126, 74, 20], [158, 76, -30], [188, 78, 40]]); },
  // a grown-up's hand on the knife, the two halves falling apart
  dela_applet_pa_mitten: () => { const halva = sh('M0 -88 C-28 -106 -86 -104 -106 -58 C-128 0 -86 82 -38 94 Q-16 98 0 86Z', F.rod) + sh('M0 -88 C26 -70 34 -40 34 0 C34 42 24 72 0 86 C-22 70 -32 42 -32 0 C-32 -40 -24 -72 0 -88Z', F.gradde) + karna(2, 0, 8, 1.3) + st('M-88 -28 Q-86 -56 -64 -68', VIT, 9);
    return skiva(264) + stor(108, 178, .86, ror('M-10 -86 Q-14 -106 -26 -118', F.brun, 6) + halva, -13) + stor(192, 178, .86, K.spegla(halva, 0), 13) + at(150, 156, 1, sh('M-16 -70 H20 V104 Q-6 98 -14 64Z', F.stal) + st('M4 -52 V60', VIT, 6) + rr(-17, -150, 38, 84, 14, F.natt)) + arma(pappa, 'M330 -6 L230 28') + grepp(pappa, 168, 44, 6, 1.3); },
  // the corer lifted, the core in it with its pips; the hole left in the apple
  karna_ur_applet: () => at(0, 6, 1, sh('M150 176 C124 154 72 156 56 192 C40 234 76 284 118 287 Q136 289 150 283 Q164 289 182 287 C224 284 260 234 244 192 C228 156 176 154 150 176Z', F.rod) + el(150, 182, 36, 16, F.gradde) + el(150, 184, 24, 9, INK, 0) + st('M76 226 Q72 202 90 188', VIT, 9)
    + sh('M129 60 H171 V146 Q150 158 129 146Z', F.gradde) + karna(141, 104, 8, 1.2) + karna(160, 110, -8, 1.2) + karna(149, 134, 0, 1.1) + sh('M108 44 H128 V132 L118 146 L108 132Z', F.stal, 7) + sh('M172 44 H192 V132 L182 146 L172 132Z', F.stal, 7) + rr(104, 40, 92, 26, 9, F.stal) + rr(72, 14, 156, 32, 16, F.natt)
    + arma(pappa, 'M330 16 L240 26') + grepp(pappa, 158, 28, 4, 1.25) + K.fart('M82 130 V98 M62 122 V104 M218 130 V98 M238 122 V104')),
  // the half squeezed in the fist, the juice running down in the glass
  pressa_citronen: (p) => { const g = 'M66 176 H206 L190 284 Q188 292 178 292 H94 Q84 292 82 284Z';
    return sh(g, F.is) + fl('M74 226 H198 L188 284 Q186 288 178 288 H94 Q86 288 84 284Z', F.sol) + st('M74 226 H198', INK, 6) + st('M124 120 V226', INK, 26) + st('M124 112 V228', F.sol, 13) + st(g) + st('M96 246 L100 272', VIT, 8) + K.droppe(92, 152, 1.1, F.sol) + K.droppe(158, 150, 1.1, F.sol) + K.droppe(152, 194, .9, F.sol)
      + arma(p, 'M330 30 L246 62', 44) + sh('M196 34 C236 40 236 100 196 110 C184 120 160 118 156 96 V48 C160 28 184 24 196 34Z', p.skin) + at(116, 74, 1, sh('M-14 -66 C28 -70 66 -52 88 -22 Q104 0 88 22 C66 52 28 70 -14 62Z', F.sol) + el(-12, -2, 38, 64, F.sol) + el(-12, -2, 28, 51, VIT, 0) + lista([[0], [60], [120], [180], [240], [300]], (v) => { const a = v * Math.PI / 180, q = (d, r) => `${(-12 + Math.cos(a + d) * r * .52).toFixed(1)} ${(-2 + Math.sin(a + d) * r).toFixed(1)}`; return fl(`M${q(0, 9)} L${q(-.4, 46)} L${q(.4, 46)}Z`, F.sol); }), 0)
      + lista([[156, 20, 52], [170, 44, 60], [172, 70, 60], [164, 96, 52]], (x, y, L) => ror(`M${x + 44} ${y + 4} Q${x + 4} ${y - 6} ${x - 16} ${y + 6}`, p.skin, 17)) + at(246, 252, 1, el(0, 0, 40, 38, F.sol) + el(0, 0, 28, 26, VIT, 0) + lista([[0], [60], [120], [180], [240], [300]], (v) => at(0, 0, 1, fl('M0 -4 L-9 -22 Q0 -27 9 -22Z', F.sol), v))); },

  // the peel beside, the masher pressed down in the bowl
  mosa_bananen: (p) => sh('M212 92 C250 104 288 150 290 206 C268 196 254 176 246 160 C252 196 246 236 224 266 C214 240 210 210 214 178 C198 206 180 214 164 216 C176 170 180 124 212 92Z', F.sol) + sh('M206 98 L212 70 L228 74 L224 102Z', F.brun, 7) + bunke(118, 196, sh('M20 200 C28 172 58 172 76 176 C84 160 110 164 120 174 C140 162 160 168 168 180 C190 172 212 184 216 200 Q118 240 20 200Z', F.gradde) + lista([[48, 192, -14], [190, 192, 12]], (x, y, r) => el(x, y, 22, 14, F.gradde, 6, r) + prick([[x - 4, y], [x + 5, y - 2]], F.brun, 5)), 108)
    + ror('M94 60 V166 M142 60 V166', F.stal, 8) + rr(66, 160, 104, 26, 10, F.stal) + sh('M54 192 C70 180 84 190 96 182 C112 192 130 180 146 190 C162 182 176 188 182 196 Q118 218 54 192Z', F.gradde, 7) + rr(68, 42, 100, 30, 15, F.rod) + arma(p, 'M122 -40 L120 8', 44) + at(118, 56, 1, grepp(p, 0, 0, 90, 1.25)) + K.fart('M36 92 V122 M54 80 V106 M186 60 V90 M170 72 V98'),

  // out of the hot oven: golden, steaming, on its way towards us
  ta_ut_brodet_ur_ugnen: () => { const q = mamma, limpa = sh('M58 220 C40 214 34 186 48 172 C44 140 76 122 104 126 C122 112 178 112 196 126 C224 122 256 140 252 172 C266 186 260 214 242 220Z', F.tra) + st('M98 146 L118 178 M140 136 L158 172 M182 140 L200 174', F.ljus, 11) + st('M64 180 Q66 156 84 146', F.ljus, 8);
    return rr(34, 6, 232, 190, 16, F.stal) + lista([[74], [125], [175], [226]], (x) => ci(x, 26, 8, F.natt, 5)) + rr(54, 46, 192, 118, 8, MORK) + fl('M62 54 H238 V156 H62Z', F.orange) + st('M60 104 H240', INK, 6) + st('M104 92 q-10 -10 0 -20 M196 92 q-10 -10 0 -20', F.sol, 7) + limpa + sh('M40 214 H260 L250 268 Q248 278 236 278 H64 Q52 278 50 268Z', F.gra) + st('M72 240 H228', F.stal, 7)
      + sh('M-14 262 L20 246 L34 290 L-14 316Z', q.shirt) + sh('M314 262 L280 246 L266 290 L314 316Z', q.shirt) + vante(42, 244, 60) + vante(258, 244, -60, -1) + anga(112, 104) + anga(150, 96) + anga(188, 104); },

  // the slice stands in the soup, what is under the surface is gone from sight
  doppa_brodet_i_soppan: (p) => el(150, 186, 134, 40, F.is) + el(150, 190, 112, 28, F.rav, 6) + brodet(142, 116, .84, -10) + klipp('dopp285', 'M66 170 L228 142 L240 240 H60Z', stor(142, 116, .84, sh('M-94 -58 V88 Q-94 108 -74 108 H74 Q94 108 94 88 V-58', F.rav), -10)) + st('M70 172 Q92 158 112 168 T152 158 T190 156 T222 144', INK, 6) + fl('M42 194 Q150 176 258 194 Q230 215 150 215 Q70 215 42 194Z', F.rav) + st('M64 192 Q90 184 116 190 T170 190 T236 188', INK, 6)
    + lista([[88, 204], [214, 203]], (x, y) => el(x, y, 13, 7, F.sol, 5)) + lista([[128, 206], [172, 204]], (x, y) => ci(x, y, 5.5, F.blad, 4.5)) + sh('M16 188 Q30 226 150 228 Q270 226 284 188 C284 246 230 292 188 292 H112 C70 292 16 246 16 188Z', F.is) + st('M54 240 Q68 262 92 274', VIT, 9) + arma(p, 'M330 -14 L268 32') + nyp(p, 204, 74, -36, 1) + K.fart('M44 96 V126 M28 110 V130'),
  doppa_moroten_i_dippen: (p) => at(138, 134, 1, stor(0, 0, .88, sh('M-26 -106 C-60 -110 -84 -124 -84 -146 C-58 -146 -34 -132 -20 -110Z M10 -108 C20 -136 48 -146 70 -142 C66 -120 44 -104 18 -102Z', F.tall) + sh('M-6 -100 C-34 -122 -30 -144 -8 -154 C14 -142 18 -122 4 -100Z', F.blad) + sh('M0 -112 C34 -118 52 -100 46 -70 C38 -10 24 60 8 92 Q0 104 -8 92 C-24 60 -38 -10 -46 -70 C-52 -100 -34 -118 0 -112Z', F.orange) + st('M-42 -66 H-18 M40 -44 H18 M-30 -14 H-10', INK, 6)), 10)
    + el(140, 214, 120, 34, F.sjo) + el(140, 218, 98, 23, VIT, 6) + prick([[70, 216], [92, 226], [196, 212], [214, 222], [176, 230], [60, 224]], F.blad, 8) + klipp('moro285', 'M70 100 H200 V222 Q132 238 70 222Z', at(138, 134, 1, stor(0, 0, .88, sh('M37 8 C28 48 18 74 8 92 Q0 104 -8 92 C-20 70 -30 38 -37 2 Q-20 18 -8 8 Q8 -2 18 12 Q26 20 37 8Z', VIT, 7) + prick([[-14, 32], [10, 38], [0, 62]], F.blad, 8)), 10)) + st('M96 222 Q122 236 150 222', INK, 6)
    + sh('M20 214 Q34 248 140 249 Q246 248 260 214 C258 260 214 290 182 290 H98 C66 290 22 260 20 214Z', F.sjo) + st('M50 254 Q62 270 84 278', VIT, 8) + arma(p, 'M330 62 L256 76') + grepp(p, 184, 72, 10, 1.25) + K.fart('M80 98 V128 M62 108 V130'),
  // the two sticks hold the piece at the mouth, the bowl of rice below
  ata_med_pinnar: (p) => { const [a, mx, my, bild] = vid(p, sh('M-8 18 H28 Q30 44 10 44 Q-10 44 -8 18Z', MUN, 6));
    return bild + ror(`M${mx + 34} ${my - 16} L286 ${my - 58}`, F.rod, 8) + stor(mx + 32, my + 4, .62, sh('M-48 0 V30 C-48 66 48 66 48 30 V0Z', F.natt) + el(0, 0, 48, 36, F.natt) + el(0, 0, 35, 25, VIT, 0) + el(0, 0, 16, 11, F.orange, 5)) + ror(`M${mx + 28} ${my + 32} L286 ${my - 22}`, F.rod, 8) + narm(p, `M320 ${my + 60} L276 ${my + 6}`) + grepp(p, 250, my - 26, -14, 1.15)
      + at(154, 236, 1, sh('M-66 -10 C-62 -44 -22 -54 0 -52 C26 -54 60 -44 66 -10Z', VIT) + prick([[-36, -24], [-14, -38], [10, -28], [34, -26], [-6, -18], [22, -42]], F.stal, 7) + sh('M-84 -14 H84 C82 32 52 56 30 56 H-30 C-52 56 -82 32 -84 -14Z', F.rod) + st('M-62 8 H62', F.sol, 8)); },
  // a glass jar with holes in its lid, red and green falling on the plate of food
  krydda_maten: (p) => { const korn = (l) => l.map(([x, y], i) => ci(x, y, 5.5, [F.tall, F.rav, F.tall, F.brun][i % 4], 0)).join(''); return el(140, 230, 132, 60, VIT) + el(140, 226, 106, 42, F.gradde, 5) + ror('M182 208 L232 180', VIT, 18) + ci(236, 166, 14, VIT) + ci(248, 184, 14, VIT) + ror('M190 204 L234 179', VIT, 18)
      + sh('M34 214 C24 168 72 144 116 156 C150 164 172 186 200 190 Q210 200 200 212 C176 220 166 248 126 254 C80 262 40 250 34 214Z', F.tra) + st('M56 206 Q58 184 80 176', F.ljus, 10) + lista([[182, 246], [204, 236], [160, 256]], (x, y) => ci(x, y, 11, F.blad, 6))
      + korn([[74, 200], [92, 184], [114, 192], [134, 182], [104, 214], [130, 212], [152, 200], [82, 226], [146, 226], [112, 236]]) + korn([[92, 104], [112, 120], [76, 122], [102, 140], [124, 142], [84, 144], [118, 100], [142, 126]])
      + at(158, 72, 1, rr(-36, -62, 72, 84, 12, F.is) + fl('M-31 -46 H31 V18 H-31Z', F.rav) + prick([[-18, -30], [6, -34], [20, -16], [-10, -10], [10, 2], [-22, 6]], F.tall, 8) + rr(-36, -62, 72, 84, 12, 'none') + rr(-40, 18, 80, 28, 8, F.natt) + prick([[-20, 32], [0, 32], [20, 32]], VIT, 7), 42) + arma(p, 'M330 74 L262 52') + at(206, 46, 1, grepp(p, 0, 0, 16, 1.25)) + K.fart('M66 54 Q56 70 62 88 M88 46 Q80 58 82 72'); },
  // the bowl tipped to the face, the tongue in the last of the batter
  slicka_ur_skalen: (p) => { const T = tofs(p), a = T ? [2, 26, .72] : [-34, -4, .9], x = T ? 206 : 208, y = T ? 178 : 172, s = .92;
    return at(...a, nar(p, 'ingen', ogon(8, 2) + kinder(4) + sh('M-16 20 Q8 24 36 16 Q38 42 12 43 Q-12 42 -16 20Z', MUN, 6) + fl('M-36 30 q8 -8 14 2 q-2 9 -14 6Z M-10 46 q10 -4 14 3 q-6 7 -14 4Z', F.brun), { lut: 6 })) + kropp(p, a)
      + at(x, y, s, sh('M-88 0 C-88 62 -48 90 -22 90 H22 C48 90 88 62 88 0Z', F.sjo) + el(0, 0, 88, 42, F.is) + sh('M-76 6 C-66 -6 -46 2 -34 -14 C-20 -26 -6 -6 12 -20 C34 -30 40 -4 58 -10 C80 -12 80 10 62 20 C36 38 -34 40 -60 24 Q-78 18 -76 6Z', F.brun, 6) + st('M-40 14 Q-10 24 20 16', F.bark, 7), -58)
      + at(...a, at(150, 128, 1.4, sh('M8 24 Q34 16 60 16 Q80 16 80 30 Q78 42 60 42 Q34 46 10 38Z', F.ros, 6) + st('M22 32 L56 29', MUN, 4), 6))
      + narm(p, `M${x - 10} 344 L${x + 2} 286`) + at(x + 20, 252, 1, grepp(p, 0, 0, 60, 1.2)); },
  // the cutter pressed down in the dough; beside it the hole after the last one
  trycka_ut_pepparkakor: (p) => { const g = (x, y, s, ...l) => at(x, y, s, l.map(([c, w]) => st('M0 -30 V30 M-58 -6 H58 M-6 26 L-34 82 M6 26 L34 82', c, w) + ci(0, -56, 14 + w / 2, c, 0)).join(''));
    return rr(8, 40, 284, 250, 16, F.ljus) + sh('M30 86 C60 56 130 68 176 60 C230 54 268 76 272 120 C286 168 276 220 256 252 C200 278 96 282 50 260 C18 236 22 186 26 146 Q20 108 30 86Z', F.bark) + g(222, 186, .72, [INK, 62], [F.ljus, 46]) + g(108, 170, 1.04, [INK, 72], [F.stal, 58], [INK, 40], [F.bark, 28])
      + arma(p, 'M112 -40 L110 6', 44) + at(108, 60, 1, grepp(p, 0, 0, 90, 1.3)) + K.fart('M46 52 V82 M28 62 V84 M170 52 V82 M188 62 V84'); },
  // raw and pale: from the bowl of dough to the empty places on the tray
  lagga_kakor_pa_platen: (p) => el(74, 46, 60, 16, F.is) + sh('M22 46 C26 18 52 12 76 14 C104 12 124 24 126 46 Q74 62 22 46Z', F.gradde, 7) + lista([[48, 34], [72, 26], [98, 34], [70, 44], [110, 44]], (x, y) => ci(x, y, 5, MORK, 0)) + sh('M14 46 Q74 74 134 46 C132 80 112 102 90 102 H58 C36 102 16 80 14 46Z', F.sjo)
    + rr(8, 124, 284, 166, 18, F.gra) + rr(24, 138, 252, 138, 8, VIT, 6) + lista([[68, 174], [150, 174], [68, 240]], (x, y) => ra(x, y, 29)) + lista([[232, 174], [150, 240], [232, 240]], (x, y) => st(`M${x - 27} ${y} a27 27 0 1 0 54 0 a27 27 0 1 0 -54 0`, F.gra, 6).replace('stroke-linecap', 'stroke-dasharray="9 12" stroke-linecap'))
    + ror('M232 116 V168 M214 150 L232 170 L250 150', F.blad, 11) + arma(p, 'M330 -20 L296 14') + ra(228, 62, 31) + nyp(p, 244, 42, -42),

  // both hands roll it towards us, the jam still seen on what is flat
  rulla_ihop_pannkakan: (p) => el(150, 158, 143, 104, VIT) + sh('M36 206 C18 112 70 50 150 48 C230 50 282 112 264 206Z', F.ljus) + lista([[86, 84, 14, 8], [214, 82, 14, 8], [150, 64, 12, 6], [52, 138, 8, 11], [248, 136, 8, 11]], (x, y, a, b) => el(x, y, a, b, F.tra, 0))
    + sh('M72 206 C60 178 74 160 70 144 C78 124 96 126 104 110 C122 94 138 106 154 96 C174 92 184 106 200 108 C218 114 216 132 228 142 C234 160 226 180 230 206Z', F.rod, 7) + jordgubbe(112, 146, .42, -20) + jordgubbe(188, 146, .42, 16) + jordgubbe(150, 134, .42, 4)
    + rr(14, 168, 262, 70, 35, F.ljus) + lista([[92, 188, 14, 7], [140, 218, 18, 7], [190, 188, 14, 7]], (x, y, a, b) => el(x, y, a, b, F.tra, 0)) + el(256, 203, 26, 35, F.ljus) + st('M256 204 q3 -8 8 0 q2 14 -10 13 q-12 -4 -9 -20 q8 -16 22 -4', F.rod, 6)
    + arma(p, 'M40 340 L78 272', 42) + arma(p, 'M260 340 L212 272', 42) + greppv(p, 88, 240, -60, 1.15) + grepp(p, 200, 240, 60, 1.15),
  // the pot tipped, the water through the holes, the pasta left
  halla_av_pastavattnet: () => { const q = mamma; return lista([[104, 258], [150, 264], [196, 258]], (x, y) => st(`M${x} 244 V${y}`, F.sjo, 9) + K.droppe(x, y + 20, .75)) + lista([[66, 178, 170], [234, 176, 150], [104, 174, 190], [212, 168, 10], [140, 180, 170]], (x, y, r) => makaron(x, y, r, .95))
      + st('M160 92 C170 104 170 120 170 172', INK, 44) + st('M156 88 C170 104 170 120 170 176', F.sjo, 30) + st('M164 112 V160', F.is, 6)
      + sh('M40 200 H260 C258 232 222 248 194 250 H106 C78 248 42 232 40 200Z', F.stal) + rr(24, 188, 252, 22, 11, F.stal) + prick([[76, 220], [106, 220], [136, 220], [166, 220], [196, 220], [226, 220], [94, 236], [122, 236], [150, 236], [178, 236], [206, 236]], INK, 10)
      + at(92, 82, 1, ror('M-52 -48 H-68 V-26 H-54', F.natt, 8) + sh('M-60 -58 H50 V58 H-46 Q-60 58 -60 44Z', F.rod) + el(50, 0, 20, 58, F.stal) + el(54, 14, 11, 36, F.sjo, 5) + st('M-42 -36 V20', VIT, 9), 38) + sh('M112 104 Q138 82 158 88 L160 104 Q140 106 128 122Z', F.sjo, 0)
      + arma(q, 'M330 16 L218 26', 42) + grepp(q, 152, 34, 10, 1.2) + arma(q, 'M-30 180 L4 132', 42) + greppv(q, 34, 112, -40, 1.15) + anga(232, 128) + anga(262, 112); },
  // the skewer through one after another, the tomato on its way on
  tra_gronsaker_pa_spett: (p) => { const m = { ...mamma, shirt: inte(p, F.tall, F.sjo) };
    return at(142, 168, 1, ror('M-160 0 H150', F.ljus, 9) + el(-48, 0, 25, 48, F.tall) + el(-48, 0, 14, 33, F.gradde, 0) + el(-48, 0, 7, 18, F.blad, 0) + rr(-20, -44, 46, 88, 14, F.sol) + st('M-5 -28 V8', VIT, 7) + el(46, 0, 19, 42, F.gradde) + st('M43 -24 Q53 0 43 24', F.lila, 7) + sh('M140 -9 L168 0 L140 9Z', F.ljus, 7) + tomat(116, 0, 37), -22)
      + arma(m, 'M-34 290 L4 248', 42) + greppv(m, 14, 222, -22, 1.1) + arma(p, 'M330 30 L300 58') + nyp(p, 268, 96, -36) + K.fart('M196 66 L176 74 M188 46 L174 52'); },
  // from the jug into the tray: some full, some still empty
  fylla_isformen: (p) => { const ruta = (x, y, w, full) => sh(`M${x - w} ${y} H${x + w} L${x + w * .82} ${y + 36} H${x - w * .82}Z`, full ? F.sjo : MUN, 6) + (full ? st(`M${x - w * .5} ${y + 12} H${x}`, VIT, 6) : st(`M${x - w * .5} ${y + 28} H${x + w * .5}`, F.rav, 6));
    return sh('M44 168 H256 L290 278 Q292 290 280 290 H20 Q8 290 10 278Z', F.rav) + lista([[76, 1], [125, 1], [175, 0], [224, 0]], (x, f) => ruta(x, 182, 21, f)) + lista([[62, 1], [120, 1], [180, 0], [238, 0]], (x, f) => ruta(x, 236, 25, f))
      + st('M120 94 V236', INK, 26) + st('M126 84 Q120 100 120 124 V240', F.sjo, 14) + el(120, 246, 17, 6, VIT, 4) + at(196, 70, 1, ror('M52 -36 Q92 -40 88 0 Q84 34 48 34', F.is, 10) + sh('M-78 -52 L-52 -42 H54 V44 Q54 58 40 58 H-34 Q-48 58 -50 44 L-54 -14Z', F.is) + fl('M-68 -34 L46 6 V44 Q46 54 38 54 H-34 Q-44 54 -46 44 L-50 -14Z', F.sjo) + st('M-66 -34 L52 8', INK, 6) + sh('M-78 -52 L-52 -42 H54 V44 Q54 58 40 58 H-34 Q-48 58 -50 44 L-54 -14Z', 'none'), -24) + arma(p, 'M332 110 L300 64') + grepp(p, 268, 34, -30, 1.15); },
  // from the pot, over the edge of the ladle, into the bowl
  osa_upp_soppa: (p) => sh('M6 206 H118 V262 Q118 288 92 288 H32 Q6 288 6 262Z', F.rod) + el(62, 206, 56, 18, F.stal) + el(62, 208, 42, 10, F.orange, 5) + at(204, 220, 1, el(0, 0, 88, 25, F.is) + el(0, 4, 70, 15, F.orange, 6) + lista([[-32, 4], [30, 6]], (x, y) => ci(x, y, 7, F.blad, 4.5)) + sh('M-88 0 Q0 42 88 0 C86 42 52 68 26 68 H-26 C-52 68 -86 42 -88 0Z', F.is) + st('M-62 30 Q-52 46 -36 52', VIT, 8))
    + st('M192 136 Q200 148 200 164 V218', INK, 32) + st('M186 126 Q200 146 200 164 V220', F.orange, 19) + ci(200, 176, 6.5, F.blad, 4.5) + ror('M82 86 L66 8', F.stal, 14) + at(136, 112, 1, sh('M-66 0 H66 C64 42 38 60 0 60 C-38 60 -64 42 -66 0Z', F.stal) + el(0, 0, 66, 22, F.stal) + el(4, 3, 52, 14, F.orange, 6) + ci(-14, 2, 8, F.rod, 5) + ci(14, 6, 8, F.blad, 5) + st('M-46 22 Q-38 40 -20 48', VIT, 8), 20) + arma(p, 'M-30 -14 L22 14') + greppv(p, 62, 32, -8, 1.2) + anga(34, 180) + anga(258, 186),
  // from above: some already shining, the brush on the next
  pensla_bullarna: (p) => { const bulle = (x, y, r, k) => ci(x, y, r, k ? F.orange : F.gradde) + st('M' + Array.from({ length: 40 }, (_, i) => { const v = i / 39 * 4 * Math.PI, q = 3 + (r - 15) * i / 39; return `${(x + q * Math.cos(v)).toFixed(1)} ${(y + q * Math.sin(v)).toFixed(1)}`; }).join(' L'), k ? F.brun : F.tra, 8) + (k ? st(`M${x - r * .66} ${y - r * .1} Q${x - r * .6} ${y - r * .56} ${x - r * .16} ${y - r * .66}`, VIT, 7) : '');
    return rr(8, 60, 236, 230, 18, F.gra) + rr(22, 74, 208, 202, 10, VIT, 6) + bulle(74, 126, 46, 1) + bulle(74, 226, 46, 1) + bulle(178, 226, 46, 0) + bulle(178, 126, 46, 0) + klipp('pens285', 'M130 76 H196 L160 176 H130Z', bulle(178, 126, 46, 1)) + el(262, 240, 32, 30, F.sjo) + el(262, 238, 21, 18, F.sol, 6)
      + at(174, 116, 1, sh('M-24 -34 H24 Q30 -10 20 8 Q0 18 -20 8 Q-30 -10 -24 -34Z', F.gradde) + sh('M-25 -12 Q0 -4 25 -12 Q28 -2 20 8 Q0 18 -20 8 Q-28 -2 -25 -12Z', F.sol, 5) + rr(-27, -52, 54, 22, 5, F.stal) + rr(-12, -124, 24, 74, 11, F.rod), 48) + arma(p, 'M330 100 L286 66') + grepp(p, 244, 48, 20, 1.2) + K.fart('M120 44 Q134 32 152 32 M112 24 Q132 10 156 12'); },

  // the hollow is empty, the large stone just above it
  plocka_ur_karnan: (p) => { const D = 'M0 -104 C28 -104 36 -74 42 -48 C50 -16 78 4 78 44 C78 84 42 104 0 104 C-42 104 -78 84 -78 44 C-78 4 -50 -16 -42 -48 C-36 -74 -28 -104 0 -104Z';
    return at(152, 194, 1, stor(0, 0, 1.18, sh(D, F.tall) + at(0, 2, .85, fl(D, F.blad)) + at(0, 4, .7, fl(D, F.gradde)) + ci(0, 40, 37, F.gradde, 6) + fl('M0 73.5 A33.5 33.5 0 0 1 0 6.5 A46 46 0 0 0 0 73.5Z', F.tra)), 90) + arma(p, 'M330 -10 L206 26') + ci(104, 54, 39, F.brun) + st('M82 50 Q84 34 98 28', F.ljus, 9) + nyp(p, 128, 40, -22) + K.fart('M52 82 V102 M156 84 V102'); },

  // the bread lies before us, a block of butter behind, the wooden knife in the middle of its stroke
  bre_smor_pa_mackan: (p) => at(74, 74, 1, sh('M-58 -8 L-28 -36 H64 L36 -8Z', F.sol) + sh('M36 -8 L64 -36 V14 L36 44Z', F.orange) + sh('M-58 -8 H36 V44 H-58Z', F.sol) + st('M-42 8 V28', VIT, 7)) + sh('M20 224 Q16 196 40 188 L60 160 Q68 148 90 148 H216 Q236 148 244 160 L264 188 Q288 196 282 224 V244 Q278 270 248 270 H54 Q22 270 20 244Z', F.bark) + sh('M20 222 Q16 196 40 188 L60 160 Q68 148 90 148 H216 Q236 148 244 160 L264 188 Q288 196 282 222 Q278 248 248 248 H54 Q22 248 20 222Z', F.ljus)
    + sh('M48 214 C52 186 78 170 104 168 H178 C190 184 178 200 188 212 C182 230 160 230 140 226 C110 236 50 236 48 214Z', F.sol, 7) + st('M76 206 Q90 188 112 186 M104 214 Q124 198 148 198', VIT, 7) + prick([[218, 178], [240, 202], [220, 228], [254, 222]], F.tra, 9)
    + at(174, 188, 1, ror('M52 0 H140', F.tra, 16) + sh('M-56 -10 Q-34 -24 60 -13 V13 Q-10 26 -48 16 Q-64 6 -56 -10Z', F.tra) + sh('M-60 4 Q-56 -30 -20 -30 Q14 -34 24 -18 Q0 -14 -20 -12 Q-44 -8 -60 4Z', F.sol, 6), -34) + arma(p, 'M330 90 L284 118') + grepp(p, 250, 130, -28, 1.25) + K.fart('M136 124 Q156 118 176 126 M130 104 Q156 94 182 104'),
};
