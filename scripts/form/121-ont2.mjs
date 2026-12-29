// Where it hurts, and what a body can do. One language of pain, as in 4-kanslor and 49-kropp2: the squeezed face, the red mark, the bolts, the hand.
import * as K from './kit.mjs';
import { MUN, ogon, oro, kinder, nacke, nar, nh, narm, palm, barn, tofs, vrid, inte, blek } from './delar.mjs';
import { B as VARD } from './37-varden.mjs';
const { figur, arm, huvud, F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

// ---- helpers
const blanda = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r); // another size, the line as wide as everywhere else
const plats = (p, a, b, i) => at(...(tofs(p) ? b : a), i);                             // Sara's bunches need another place
const kinna = { v: null, h: null }, benlos = { vb: null, hb: null };
const knip = st('M-39 -5 L-17 4 L-39 13 M39 -5 L17 4 L39 13', INK, 6.5), krus = st('M-17 35 q6 -11 11.5 -3 q5.5 8 11 0 q5.5 -8 11.5 3', INK, 6.5);
const ont = (...q) => q.map(([x, y, s = 1]) => K.blixt(x, y, s)).join('');
const is = (x, y, s, r, c = F.sjo) => at(x, y, s, sh('M-46 -34 Q0 -46 46 -34 Q56 0 46 34 Q0 46 -46 34 Q-56 0 -46 -34Z', c) + st('M21 0 H-21 M10.5 18.2 L-10.5 -18.2 M-10.5 18.2 L10.5 -18.2', VIT, 7), r); // the cold pack of stukad_fot
const FINGRAR = [['M112 226 L46 158', 42], ['M138 172 L132 48', 40], ['M170 174 L178 62', 40], ['M200 186 L226 108', 34]], PEK = 'M106 178 L88 84'; // the hand of 116-kropp3
const HAND = 'M90 174 Q90 166 98 166 H206 Q214 166 214 178 C214 214 206 236 192 252 V312 H112 V256 C94 236 90 208 90 174Z';
const FOT = 'M-34 -160 V40 Q-36 92 4 92 H76 Q112 92 110 66 Q106 46 74 40 Q36 30 34 -10 V-160Z';                                     // the leg and foot of stukad_fot
const pincett = (x, y, r) => at(x, y, 1, st('M0 0 C-22 -40 -18 -90 -4 -128 M0 0 C22 -40 18 -90 4 -128', INK, 20) + st('M0 0 C-22 -40 -18 -90 -4 -128 M0 0 C22 -40 18 -90 4 -128', F.stal, 7), r); // the tip at x,y

const ned = (p) => fl('M48 296 H252 V470 H48Z', p.shirt) + st('M44 304 V470 M256 304 V470', INK);   // the body further down, under a close-up that is made smaller
const nara2 = (p, a, b, f, i = '', o = {}) => plats(p, a, b, nar(p, f, i, o) + ned(p));

// The same child twice with a sore knee: a little to the left, a lot to the right; the other one is pale.
const smarta = (p, mycket) => { const T = tofs(p), s = T ? .74 : .92, b = { ...p, pants: p.skin }, sma = (x, m) => barn(b, x, s, (q) => ({ face: 'ingen', bar: true, ...kinna, sko: F.rav,
    inre: m ? knip + oro() + sh('M-22 24 Q0 16 22 24 Q22 46 0 46 Q-22 46 -22 24Z', MUN, 6) + fl('M-46 18 q-11 19 0 25 q11 -6 0 -25Z M46 18 q-11 19 0 25 q11 -6 0 -25Z', F.sjo) : ogon() + kinder() + st('M-13 34 Q0 27 13 34', INK, 6.5),
    pa: sh('M112 206 Q150 214 188 206 L191 230 Q170 237 150 236 Q130 237 109 230Z', p.pants === p.skin ? F.natt : p.pants, 7) }))
    + (m ? el(x + 17 * s, 244, 17, 15, F.rod, 0) + ont([x + 58, 206, 1], [x - 46, 236, .95], [x + 58, 262, .8]) : el(x + 17 * s, 245, 8.5, 7.5, F.rod, 0) + ont([x + 46, 240, .7]));
  const V = sma(77, false), H = sma(216, true); return at(0, T ? -42 : -10, 1, mycket ? blek(V) + H : blek(H) + V); };

// A head and a knee in a panel.
const panel = (y, c, p, ondt) => { const k = [204, 62]; return rr(8, y, 284, 140, 16, c) + at(0, y, 1,
  sh('M34 136 C34 116 52 108 84 108 C118 108 132 118 134 136Z', p.shirt, 7) + ror(`M134 110 L${k} L248 112`, p.skin, 36) + ror('M132 110 L158 94', p.pants, 38) + sh('M232 136 V122 Q232 112 244 112 H258 Q276 116 278 136Z', F.rav, 7)
  + huvud(82, 66, tofs(p) ? { ...p } : p, ondt ? 'grater' : 'skrattar', { s: tofs(p) ? .58 : .7, blick: ondt ? 5 : 0 }) + (ondt ? el(k[0], k[1] - 2, 29, 25, F.rod, 0) + ont([254, 34, .95], [152, 34, .8]) : '')
  + at(k[0] + 1, k[1] - 4, 1, rr(-30, -12, 60, 24, 12, F.ljus, 6) + rr(-11, -12, 22, 24, 3, F.gradde, 5), 40)); };

export const B = {
  // ---- where it hurts
  ont_i_ogat: (p) => nara2(p, [-10, 6, .98], [4, 34, .86], 'ingen', el(-25, 4, 9.5, 12, INK, 0) + ci(-28, -.5, 3.6, VIT, 0) + oro() + el(30, 7, 25, 18, F.rod, 0) + st('M41 -4 L18 6 L41 16', INK, 6.5) + krus) + narm(p, 'M236 312 L256 256') + nh(p, 226, 196, -28, -1) + ont([272, 112, 1.2], [246, 48, 1.2]),
  ont_i_nacken: (p) => { const s = 1.02; return sh('M26 306 C26 256 66 238 108 226 H192 C234 238 274 256 274 306Z', p.shirt) + ror('M150 150 V226', p.skin, 78) + fl('M106 216 H194 V232 Q150 250 106 232Z', p.skin) + st('M104 232 Q150 252 196 232', INK) + el(146, 206, 27, 23, F.rod, 0) + nacke(150, 96, p, tofs(p) ? 1 : s)
      + narm(p, 'M284 312 L270 258 L226 234') + nh(p, 196, 216, -74, 1) + ont([46, 200, 1.2], [88, 214, .95]); },
  ont_i_knat: (p) => { const T = tofs(p); return figur(p, { hals: [84, 178], hoft: [78, 262], huvud: [T ? 98 : 90, T ? 122 : 104], hs: T ? .82 : 1, face: 'ont', ...kinna, ...benlos }) + ror('M92 268 L194 184 L220 300', p.skin, 48) + ror('M88 272 L134 234', p.pants, 56) + el(200, 184, 28, 26, F.rod, 0)
      + arm(p, [104, 192], [136, 208], [166, 186]) + arm(p, [64, 200], [96, 262], [176, 236]) + ont([254, 130, 1.3], [214, 116, 1], [272, 190, 1.1]); },
  ont_i_handen: (p) => nara2(p, [-30, 42, .72], [-2, 78, .6], 'ont', '', { lut: -5 }) + ror('M214 318 V262', p.shirt, 52) + at(214, 214, 1.06, K.oppenhand(p, -1, false)) + el(214, 174, 22, 20, F.rod, 0) + narm(p, 'M96 312 L150 276') + nh(p, 188, 252, 64, -1) + ont([268, 60, 1.2], [276, 128, 1.1]),
  ont_i_axeln: (p) => at(-14, 0, 1, sh('M22 312 C22 250 60 222 112 214 Q138 232 164 214 C220 218 262 236 268 312Z', p.shirt) + ror('M138 186 V220', p.skin, 34) + fl('M121 206 H155 V222 Q138 230 121 222Z', p.skin)) + el(212, 240, 28, 19, F.rod, 0) + huvud(tofs(p) ? 116 : 108, 114, p, 'ont', { s: tofs(p) ? .96 : 1.2, lut: -8 })
      + ror('M22 330 L70 282 L160 268', p.shirt, 33) + nh(p, 178, 264, 80, -1) + ont([268, 196, 1.25], [224, 186, 1.1]),
  ont_i_fingret: (p) => nara2(p, [-30, 42, .72], [-2, 78, .6], 'ont', '', { lut: -5 }) + ror('M222 320 V272', p.shirt, 58) + ror('M200 206 V94', p.skin, 34) + st('M200 116 V94', F.rod, 34) + st('M191 146 H209', INK, 5) + sh('M178 200 Q176 184 194 184 H252 Q272 184 272 206 V232 Q270 264 240 266 H204 Q178 262 178 230Z', p.skin) + st('M226 186 V212 M250 188 V212', INK, 5) + ror('M182 236 L222 226', p.skin, 22)
      + ont([254, 60, 1.25], [258, 122, 1.05], [152, 40, 1]),
  ont_i_brostet: (p) => { const T = tofs(p); return ror('M150 130 V180', p.skin, 34) + sh('M22 330 C22 232 56 190 120 176 Q150 198 180 176 C244 190 278 232 278 330Z', p.shirt) + [0, 1, 2].map((i) => st(`M${112 - i * 5} ${212 + i * 27} Q${84 - i * 5} ${212 + i * 27} ${72 - i * 5} ${230 + i * 27} M${188 + i * 5} ${212 + i * 27} Q${216 + i * 5} ${212 + i * 27} ${228 + i * 5} ${230 + i * 27}`, VIT, 7)).join('') // pale ribs: this is the chest, not the belly
      + el(144, 230, 33, 29, F.rod, 0) + huvud(150, 98, p, 'ont', { s: T ? .9 : 1.03 }) + ror('M288 338 L278 298 L246 280', p.shirt, 33) + palm(p, 236, 276, .66, -74, 1) + ont([42, 172, 1.2], [262, 172, 1.2]); },
  ont_i_rumpan: (p) => { const T = tofs(p); return K.golv(282, 24, 276) + K.ben(p, [118, 224], [140, 244], [136, 268]) + K.ben(p, [104, 224], [102, 246], [94, 268]) + sh('M150 206 C152 236 130 246 106 244 C72 242 60 216 72 194 C82 176 110 172 138 178Z', p.pants) + el(92, 212, 23, 22, F.rod, 0)
      + sh('M196 142 C160 134 122 146 106 178 Q130 198 154 208 C166 196 196 190 208 178Z', p.shirt) + huvud(T ? 206 : 208, 96, p, 'ont', { lut: 8, s: T ? .78 : .96 }) + arm(p, [184, 166], [206, 206], [192, 236]) + arm(p, [160, 158], [112, 146], [84, 188]) + ont([34, 172, 1.25], [36, 236, 1.2]); },
  ont_i_tan: (p) => at(10, 0, 1, sh('M104 -8 V96 C100 130 74 160 72 206 Q84 244 150 244 Q222 240 226 200 C222 160 196 130 196 96 V-8Z', p.skin) + rr(84, -20, 132, 60, 16, p.pants) + [[150, 236, 19, 25], [182, 228, 17, 23], [210, 216, 15, 20], [232, 200, 13, 17]].map(([x, y, a, b]) => el(x, y, a, b, p.skin) + el(x, y + b * .35, a * .42, b * .32, F.gradde, 5)).join('')
      + sh('M66 186 C34 206 34 288 92 288 C148 288 146 214 124 190', F.rod) + fl('M68 172 Q100 160 124 176 L124 192 Q96 214 66 190Z', p.skin) + sh('M71 256 Q71 236 92 236 Q113 236 113 256 V262 Q112 277 92 277 Q72 277 71 262Z', F.gradde, 6)) + ont([36, 150, 1.4], [34, 222, 1.1], [66, 96, 1.1]),
  ont_lite: (p) => smarta(p, false),
  ont_mycket: (p) => smarta(p, true),
  gor_inte_ont_langre: (p) => panel(6, F.stal, p, true) + panel(154, F.gradde, p, false),
  // ---- what is seen on the body
  svullen: (p) => { const r = blanda(p.skin, F.rod, .42); return FINGRAR.map(([d, w]) => st(d, INK, w)).join('') + sh(HAND, p.skin) + FINGRAR.map(([d, w]) => st(d, p.skin, w - 14)).join('') + st('M124 86 H144 M127 130 H146 M165 98 L186 100 M163 138 L182 140 M206 134 L226 141 M198 162 L216 168', INK, 4.5)
      + sh('M76 196 C62 170 48 130 48 88 C46 34 118 26 124 78 C132 122 134 160 132 190 Q104 208 76 196Z', r) + fl('M80 186 H128 V200 Q104 214 80 200Z', p.skin) + st('M62 122 Q86 132 110 118 M76 160 Q98 166 118 156', INK, 5) + st('M64 84 Q66 64 80 60', F.rosa, 8); },
  utslag: (p) => ror('M-20 290 L76 226', p.shirt, 88) + ror('M92 214 L196 144', p.skin, 72) + at(222, 126, 1.02, K.oppenhand(p, -1, false), 56)
      + [[86, 192], [104, 214], [120, 176], [126, 200], [100, 238], [142, 164], [148, 190], [130, 222], [166, 174], [160, 148], [178, 156], [184, 132], [176, 186], [112, 194], [154, 208], [196, 160]].map(([x, y], i) => ci(x, y, 5 + (i % 3) * 1.5, F.rod, 0)).join('')
      + narm({ ...p }, 'M46 -20 L70 40') + at(92, 102, 1.05, st('M-14 6 L-8 44 M4 4 L10 48 M20 0 L28 42', INK, 25) + st('M-14 6 L-8 44 M4 4 L10 48 M20 0 L28 42', p.skin, 12) + sh('M-28 -30 Q-6 -46 20 -32 Q38 -18 30 10 Q4 22 -22 14 Q-34 -8 -28 -30Z', p.skin, 7) + st('M-14 6 L-8 44 M4 4 L10 48 M20 0 L28 42', p.skin, 12), -8) + K.fart('M58 128 Q48 142 52 158 M150 98 Q162 104 166 116'),
  skavsar: (p) => at(84, 96, .98, sh(FOT, p.skin) + st('M92 62 V74 M76 56 V66', INK, 5) + rr(-44, -112, 88, 50, 10, p.pants)) + ci(58, 148, 21, F.ros, 6) + ci(57, 148, 11, F.rod, 0) + ont([22, 104, 1], [22, 186, 1])
      + at(196, 244, 1, sh('M-84 34 V-34 Q-82 -48 -66 -44 Q-54 -30 -30 -30 L-12 -34 Q16 -6 60 -2 Q90 4 88 34Z', F.sjo) + sh('M-88 28 H92 V38 Q92 46 82 46 H-78 Q-88 46 -88 38Z', VIT, 7) + st('M-14 -24 L-26 -10 M4 -14 L-8 0 M22 -8 L12 6', VIT, 6) + st('M-62 -40 Q-52 -14 -62 14', INK, 6)),
  kramp: (p) => at(6, 0, 1, sh('M92 -30 C86 30 52 70 52 124 C52 176 96 200 98 240 C98 276 112 286 138 286 H222 C262 286 262 246 224 238 C196 232 182 216 182 186 C184 150 200 90 196 -30Z', p.skin) + st('M206 252 V264 M224 254 V266', INK, 5) + rr(76, -20, 138, 56, 12, p.pants)
      + st('M78 128 L106 100 L100 140 L136 106 L126 156 L162 124', INK, 21) + st('M78 128 L106 100 L100 140 L136 106 L126 156 L162 124', F.rod, 10)) + narm(p, 'M-14 264 L46 196') + stor(64, 176, 1.25, nh(p, 0, 0, 42, 1)) + narm(p, 'M322 232 L232 182') + stor(208, 168, 1.25, nh(p, 0, 0, -62, -1)) + ont([30, 70, 1.35], [34, 126, 1], [244, 60, 1.15]),
  // ---- throat, nose and breath
  hes: (p) => nara2(p, [-32, 24, .86], [2, 62, .7], 'ingen', ogon(4) + oro(3) + kinder() + el(6, 32, 13, 12, MUN, 6)) + at(...(tofs(p) ? [10, 44, .84] : [-14, 8, .92]), sh('M84 208 Q150 236 216 208 Q230 222 222 244 Q150 274 78 244 Q70 222 84 208Z', F.rod) + sh('M170 246 L176 304 H212 L204 238Z', F.rod) + st('M104 218 L100 246 M134 226 L132 256 M166 226 L168 256 M196 218 L200 246 M178 276 H206', F.sol, 7))
      + at(tofs(p) ? 8 : 0, tofs(p) ? 34 : 0, 1, st('M194 188 l8 -26 l9 40 l8 -32 l7 22 M242 180 l7 -20 l9 34 l6 -16 M277 178 l5 -12 l5 18', INK, 7)),
  nastappt: (p) => nara2(p, [-30, 10, .94], [-2, 46, .8], 'ingen', el(-25, 3, 10, 8, INK, 0) + el(25, 3, 10, 8, INK, 0) + st('M-38 -4 H-12 M12 -4 H38', INK, 6.5) + oro() + kinder(0, 2) + el(0, 17, 14, 11, F.rod, 6) + el(0, 42, 15, 12, MUN, 6))
      + at(tofs(p) ? -4 : 0, tofs(p) ? 8 : 0, 1, [[INK, 19], [F.sjo, 8]].map(([c, w]) => st('M140 182 H204 q20 -2 18 -20 q-4 -14 -18 -8 M140 198 H222', c, w)).join(''))
      + at(248, 290, .92, sh('M-26 -24 L-34 -62 L-12 -52 L2 -74 L16 -54 L38 -60 L30 -22Z', VIT, 7) + st('M-8 -32 L-10 -44 M12 -32 L14 -46', INK, 5)) + narm(p, 'M284 360 L262 326') + nh(p, 250, 292, -10, -1),
  svart_att_andas: (p) => { const T = tofs(p), s = T ? .84 : .94, band = (d, c) => st(d, INK, 24) + st(d, c, 11); return ror('M150 130 V176', p.skin, 32) + sh('M34 312 C34 292 58 284 60 268 C60 250 34 246 36 226 C44 190 82 176 122 168 Q150 188 178 168 C218 176 256 190 264 226 C266 246 240 250 240 268 C242 284 266 292 266 312Z', p.shirt) + huvud(150, 88, p, 'ingen', { s }) + at(150, 88, s, ogon() + oro() + el(0, 33, 14, 13, MUN, 6)) + K.droppe(T ? 88 : 78, T ? 50 : 46, 1.1)
      + ror('M150 194 V220 M150 220 L134 236 M150 220 L166 236', F.is, 7) + sh('M136 222 C122 200 98 206 90 234 C86 250 104 256 102 268 C100 280 84 288 92 300 Q116 304 134 292Z M164 222 C178 200 202 206 210 234 C214 250 196 256 198 268 C200 280 216 288 208 300 Q184 304 166 292Z', F.ros)
      + band('M54 266 Q150 282 246 266', F.rod) + st('M194 134 h9 M216 140 h5', F.sjo, 8) + narm(p, 'M18 330 L16 270 L48 226') + nh(p, 74, 214, 70, -1); },
  hicka: (p) => nara2(p, [-36, 34, .9], [-6, 66, .76], 'ingen', ogon(4) + st('M-34 -20 Q-21 -30 -8 -20 M16 -20 Q29 -30 42 -20', INK, 6) + kinder() + el(6, 31, 9, 10, MUN, 6)) + at(...(tofs(p) ? [-6, 30, .98] : [-20, 0, 1]), narm(p, 'M56 330 L74 276') + nh(p, 122, 258, 74, -1)) + K.pratbubbla(186, 10, 104, 92, -1) + at(238, 56, 1.1, sh('M0 -32 L8 -12 L28 -18 L16 0 L30 16 L9 13 L0 32 L-9 13 L-30 16 L-16 0 L-28 -18 L-8 -12Z', F.sol, 6)) + K.fart('M238 236 Q254 226 252 206 M262 246 Q282 232 278 204'),
  // ---- small accidents
  flisa_i_fingret: (p) => at(-46, 14, 1.22, sh('M94 176 V226 Q96 272 140 274 H204 Q252 272 256 226 V176Z', p.skin) + rr(218, 140, 40, 78, 20, p.skin) + rr(182, 128, 42, 88, 21, p.skin) + rr(144, 122, 44, 92, 22, p.skin) + sh('M88 206 V52 C88 -2 154 -2 154 52 V206', p.skin) + fl('M92 194 H150 V206 Q121 218 92 206Z', p.skin) + st('M108 112 H134 M108 158 H134', INK, 5) + ror('M112 238 L184 220', p.skin, 28))
      + ci(104, 74, 21, F.rod, 0) + sh('M100 82 L156 28 L166 40 L106 80Z', F.bark, 6) + pincett(160, 34, 74) + ont([32, 60, 1.2], [36, 124, 1]),
  getingstick: (p) => ror('M-20 238 H92', p.shirt, 86) + ror('M100 238 H320', p.skin, 66) + sh('M126 204 C132 160 206 160 212 204', F.ros) + fl('M124 202 Q168 192 214 202 V220 Q168 226 124 220Z', p.skin) + el(169, 194, 26, 13, F.ros, 0) + ci(169, 184, 8, F.rod, 0) + stor(150, 2, .47, VARD.geting) + st('M172 158 C158 138 128 136 128 112 C128 94 142 86 152 92', INK, 6).replace('/>', ' stroke-dasharray="2 13"/>') + ont([96, 150, 1.3], [66, 112, 1]),
  fastingbett: (p) => ror('M-20 200 H320', p.skin, 128) + rr(-30, 116, 84, 168, 16, p.pants) + ci(140, 202, 57, F.ros, 0) + ci(140, 202, 43, p.skin, 0) + stor(140, 206, .5, at(-150, -150, 1, VARD.fasting)) + pincett(142, 146, 32),
  bula: (p) => plats(p, [-26, 32, .9], [-4, 66, .76], nara0(p) + ned(p) + at(150, 130, 1.37, ogon(4, 10) + oro(4).replace(/-11/g, '-1').replace(/-20/g, '-10') + kinder(0, 8) + st('M-10 40 Q4 33 18 40', INK, 6.5) + at(38, -40, 1, fl('M-22 16 C-34 -14 -14 -36 4 -34 C26 -32 36 -8 24 18 Q0 26 -22 16Z', blanda(p.skin, F.rod, .5)) + st('M-24 8 C-32 -16 -14 -36 4 -34 C26 -32 34 -8 26 12', INK, 6) + st('M-10 -14 Q-6 -23 4 -23', VIT, 5), 28))) + is(tofs(p) ? 240 : 246, tofs(p) ? 66 : 54, .8, 24) + narm(p, 'M306 250 L286 126') + nh(p, tofs(p) ? 264 : 272, tofs(p) ? 98 : 92, -30, -1) + ont(tofs(p) ? [106, 38, 1] : [84, 40, 1]),
  klamma_fingret: (p) => rr(4, 8, 92, 284, 6, F.rav) + rr(18, 34, 56, 92, 6, F.orange, 6) + rr(18, 160, 56, 104, 6, F.orange, 6) + fl('M100 8 H116 V292 H100Z', INK) + nara2(p, [106, 6, .72], [116, 26, .58], 'ont', '', { lut: 6 }) + rr(114, 8, 34, 284, 4, F.tra)
      + ror('M250 320 L222 262', p.shirt, 34) + ror('M178 236 H108', p.skin, 19) + st('M130 236 H108', F.rod, 19) + rr(88, 214, 14, 44, 3, F.rav, 0) + st('M98 206 V266', INK, 8) + sh('M176 218 Q176 208 188 208 H214 Q232 210 232 230 V246 Q230 264 210 264 H190 Q176 262 176 250Z', p.skin, 7) + st('M178 236 H200 M180 250 H200', INK, 5) + ont([128, 186, 1.15], [172, 182, 1], [128, 282, .7]),
};
// Close to, with the hair combed back so that the forehead is seen (as in 18-kropp).
function nara0(p) { return ror('M150 196 V232', p.skin, 34) + sh('M44 306 C44 246 84 226 122 222 Q150 246 178 222 C216 226 256 246 256 306Z', p.shirt) + at(150, 130, 1.37, (tofs(p) ? sh('M-60 -8 C-97 -26 -105 26 -82 48 C-72 40 -66 20 -58 10Z M60 -8 C97 -26 105 26 82 48 C72 40 66 20 58 10Z', p.hair) : p.har === 'page' ? sh('M-66 -6 C-78 30 -74 50 -60 58 H60 C74 50 78 30 66 -6Z', p.hair) : '')
  + sh('M-66 6 C-74 -46 -38 -66 6 -88 C20 -68 74 -50 66 6Z', p.hair) + ci(-65, 14, 10, p.skin) + ci(65, 14, 10, p.skin) + sh('M0 -58 C46 -58 64 -28 64 4 C64 38 38 60 0 60 C-38 60 -64 38 -64 4 C-64 -28 -46 -58 0 -58Z', p.skin)); }
