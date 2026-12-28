// The feasts of the Swedish year, the eight colours and the eight shapes.
// Colours: the same stroke of paint on the same sheet, only the paint is another. Shapes: the shape alone, all in one blue (the heart is red).
import * as K from './kit.mjs';
import { barn, armen, van, nacke, inte, tofs, mamma, pappa } from './delar.mjs';
const { figur, F, INK, VUXEN, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff', SVART = '#17161a';

// ---- helpers
const golv = K.golv(278, 14, 286);
const vuxen = (p, cx, s, g = () => ({})) => at(cx - 150 * s, 272 * (1 - s), s, figur(p, g((x, y) => [(x - cx) / s + 150, (y - 272) / s + 272])));   // as in 19-familj
const vuxarm = (p, cx, s, ...pt) => armen(p, cx, s, ...pt);
const grepp = (p, x, y, s = 1) => ci(x, y, 12 * s, p.skin, 7 * s);
const laga = (x, y, s = 1) => at(x, y, s, sh('M0 0 C-30 -4 -26 -34 -4 -62 C2 -44 26 -30 20 -10 Q14 0 0 0Z', F.sol, 7 / Math.max(s, .8)) + fl('M0 -6 C-12 -8 -10 -20 -1 -32 C4 -22 12 -16 9 -10 Q6 -6 0 -6Z', F.orange));   // a flame, its foot at x,y
const stearin = (x, y, w, h, c = VIT) => rr(x - w / 2, y - h, w, h, 5, c, 7);
const blomma = (x, y, c, s = 1) => at(x, y, s, [0, 1, 2, 3, 4].map((i) => { const v = -Math.PI / 2 + i * 1.2566; return ci(+(10 * Math.cos(v)).toFixed(1), +(10 * Math.sin(v)).toFixed(1), 8, c, 5); }).join('') + [0, 1, 2, 3, 4].map((i) => { const v = -Math.PI / 2 + i * 1.2566; return ci(+(9 * Math.cos(v)).toFixed(1), +(9 * Math.sin(v)).toFixed(1), 6.5, c, 0); }).join('') + ci(0, 0, 6, c === F.sol ? F.rav : F.sol, 0)); // as in 9-fordon-fest
const natt = (inre) => rr(12, 12, 276, 276, 28, F.natt) + inre;
const small = (x, y, r, c, n = 10, c2 = c) => Array.from({ length: n }, (_, i) => { const v = i * 2 * Math.PI / n, a = Math.cos(v), b = Math.sin(v), q = (k) => `${(x + a * r * k).toFixed(1)} ${(y + b * r * k).toFixed(1)}`; const e = q(1.04).split(' '); return st(`M${q(.28)} L${q(.76)}`, c, 7) + ci(+e[0], +e[1], 5.5, c2, 0); }).join('');   // one burst of a firework
const flagga = (x, y, w, h, b = 8) => fl(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, F.sjo) + fl(`M${x + w * .3} ${y} H${x + w * .43} V${y + h * .4} H${x + w} V${y + h * .6} H${x + w * .43} V${y + h} H${x + w * .3} V${y + h * .6} H${x} V${y + h * .4} H${x + w * .3}Z`, F.sol) + sh(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, 'none', b);
const krans = (inre = '') => st('M-58 -18 Q0 -44 58 -18', INK, 25) + st('M-58 -18 Q0 -44 58 -18', F.blad, 12) + inre;                       // a wreath on a head, in the head's own coordinates
const blomkrans = krans([[-50, -22, VIT], [-26, -31, F.ros], [0, -34, VIT], [26, -31, F.ros], [50, -22, VIT]].map(([x, y, c]) => blomma(x, y, c, 1)).join(''));
const fjader = (x, y, r, c, d = 1, s = 1) => at(x, y, 1, `<g transform="scale(${d * s} ${s})">` + st('M0 16 V-8', INK, 7) + sh('M0 0 C-16 -4 -24 -22 -23 -38 L-13 -36 L-23 -48 C-20 -72 -4 -88 20 -92 C30 -74 30 -56 25 -42 L14 -42 L22 -32 C18 -14 10 -4 0 0Z', c, 7) + st('M0 -6 Q0 -44 11 -70', VIT, 5) + '</g>', r); // a feather that bends, with a nick in each side
const aggform = 'M150 18 C206 18 250 104 250 172 C250 238 206 282 150 282 C94 282 50 238 50 172 C50 104 94 18 150 18Z';

// a stroke of paint on a sheet: the same brush, the same hand, eight paints
const farg = (c, ljus) => { const d = 'M70 94 L218 70 L82 154 L220 136 L84 220 L190 212', e = 'M184 192 L246 186 M184 212 L232 208 M184 229 L250 225';
  return rr(14, 14, 272, 272, 26, PAPPER) + st(d, INK, 64) + st(e, INK, 27) + st(d, c, 48) + st(e, c, 11) + st('M88 82 L190 65 M124 142 L200 132 M122 210 L186 205', ljus, 7); };
const PAPPER = F.stal;
const FORM = F.sjo;

const fest = [F.rod, F.sol, F.sjo, F.blad, F.lila, F.orange];

export const B = {
  // ---- feasts
  ljus: el(150, 256, 118, 26, F.sol) + ror('M256 252 Q286 240 280 216 Q268 200 246 214', F.sol, 7) + sh('M106 128 Q106 118 118 118 H182 Q194 118 194 128 V236 Q194 254 150 254 Q106 254 106 236Z', VIT) + sh('M106 130 Q106 116 120 116 H180 Q194 116 194 130 V150 Q188 166 180 150 Q174 138 168 152 V172 Q160 186 152 172 V150 Q142 136 132 150 Q120 164 106 146Z', F.gradde, 7)
    + st('M150 114 V96', INK, 7) + laga(150, 102, 1.32) + st('M76 78 L56 72 M88 38 L74 24 M224 78 L244 72 M212 38 L226 24', F.orange, 8),
  konfetti: at(62, 238, 1, sh('M-34 40 L-28 -66 Q28 -74 62 -16 Z', F.rod) + st('M-31 -8 Q-4 -6 16 6 M-29 -38 Q18 -36 38 -8', F.sol, 10) + sh('M-34 40 L-28 -66 Q28 -74 62 -16 Z', 'none') + el(18, -42, 52, 17, F.natt, 8, 29))
    + ror('M112 150 q-22 -20 -4 -40 t-4 -40 t4 -40', F.sjo, 8) + ror('M150 186 q22 14 38 -4 t38 0 t38 -4', F.blad, 8)
    + [[150, 128, 20, 0], [196, 92, -15, 1], [150, 62, 40, 2], [236, 140, 30, 4], [246, 60, 10, 0], [196, 30, 25, 3], [60, 66, -20, 5], [262, 214, -20, 1], [204, 238, 20, 4], [60, 24, 15, 1], [272, 106, 5, 5], [160, 268, 40, 2]].map(([x, y, r, i]) => at(x, y, 1, i % 2 ? ci(0, 0, 11, fest[i], 6) : rr(-11, -11, 22, 22, 3, fest[i], 6), r)).join(''),
  pepparkaka: ['M150 82 V180 M70 140 L230 140 M144 180 L104 252 M156 180 L196 252'].map((d) => st(d, INK, 74) + ci(150, 74, 60, INK, 0) + st(d, F.bark, 58) + ci(150, 74, 52, F.bark, 0)).join('')
    + ci(130, 66, 7, VIT, 0) + ci(170, 66, 7, VIT, 0) + st('M126 88 Q150 110 174 88', VIT, 7) + [138, 168, 198].map((y) => ci(150, y, 9, F.rod, 5)).join('')
    + st('M72 116 q10 8 0 16 t0 16 t0 16 M228 116 q-10 8 0 16 t0 16 t0 16 M78 236 q12 -4 16 8 t16 8 t14 8 M222 236 q-12 -4 -16 8 t-16 8 t-14 8', VIT, 7),
  advent: [62, 121, 180, 239].map((x, i) => stearin(x, 206, 34, i ? 126 : 104) + st(`M${x} ${i ? 78 : 100} V${i ? 66 : 88}`, INK, 6)).join('') + laga(62, 94, 1.15)
    + sh('M26 214 Q18 188 42 186 Q52 170 74 182 Q90 168 108 182 Q126 170 144 182 Q160 170 178 182 Q194 168 212 182 Q232 168 250 182 Q282 184 274 214Z', F.blad) + [[50, 202], [92, 198], [150, 201], [208, 198], [252, 203]].map(([x, y]) => ci(x, y, 8, F.rod, 5)).join('') + rr(18, 212, 264, 62, 14, F.tra) + st('M44 244 H256', F.ljus, 7),
  pask: golv + st('M150 210 V104 M146 200 C138 160 124 132 104 108 M154 200 C162 160 176 132 196 108 M142 200 C130 178 112 166 84 156 M158 200 C170 178 188 166 216 156', F.brun, 8)
    + fjader(150, 104, 0, F.sol) + fjader(106, 110, -28, F.rod, -1) + fjader(194, 110, 28, F.lila) + fjader(90, 159, -57, F.sjo, -1, .9) + fjader(212, 158, 58, F.rav, 1, .9)
    + sh('M112 184 H188 Q182 206 194 232 Q198 274 172 274 H128 Q102 274 106 232 Q118 206 112 184Z', F.is) + at(56, 238, 1, sh('M0 -36 C20 -36 30 -6 30 8 Q28 36 0 36 Q-28 36 -30 8 C-30 -6 -20 -36 0 -36Z', F.rod, 7) + st('M-24 6 l12 -9 l12 9 l12 -9 l12 9', F.sol, 7))
    + at(240, 226, 1, st('M-9 38 V48 M9 38 V48', INK, 7) + sh('M0 -42 C24 -42 26 -20 28 -8 C40 10 34 40 0 40 C-34 40 -40 10 -28 -8 C-26 -20 -24 -42 0 -42Z', F.sol, 7) + el(-11, -18, 4.5, 6, INK, 0) + el(11, -18, 4.5, 6, INK, 0) + ci(-12.5, -20, 1.8, VIT, 0) + ci(9.5, -20, 1.8, VIT, 0) + sh('M-8 -10 H8 L0 0Z', F.rav, 5) + st('M-28 8 Q-16 12 -18 24 M28 8 Q16 12 18 24', INK, 5)),
  paskagg: (() => { const x = (y) => (y < 172 ? 100 * Math.sqrt(1 - ((172 - y) / 154) ** 1.86) : 100 * Math.sqrt(1 - ((y - 172) / 110) ** 2)), zick = (y, n, d) => Array.from({ length: n + 1 }, (_, i) => { const b = x(y) - 2; return `${(150 - b + (2 * b * i) / n).toFixed(1)} ${y + (i % 2 ? -d : d)}`; });
    const over = zick(106, 6, 9), under = zick(214, 8, 11);
    return sh(aggform, F.sol) + fl(`M150 22 C104 22 70 74 ${over[0]} L${over.join(' L')} C230 74 196 22 150 22Z`, F.rod) + fl(`M${under.join(' L')} C236 250 196 279 150 279 C104 279 64 250 ${under[0]}Z`, F.sjo)
      + st(`M${over.join(' L')} M${under.join(' L')}`, INK, 6) + [[82, 160], [116, 160], [150, 160], [184, 160], [218, 160]].map(([a, b], i) => (i % 2 ? ci(a, b, 12, F.rod, 6) : ci(a, b, 12, F.blad, 6))).join('') + [[150, 56], [122, 76], [178, 76]].map(([a, b]) => ci(a, b, 7, VIT, 0)).join('') + [[104, 240], [150, 252], [196, 240]].map(([a, b]) => ci(a, b, 7, VIT, 0)).join('') + sh(aggform, 'none'); })(),
  midsommar: (p) => { const v = van(p); // the pole stands in the grass a little behind; the children dance in front of it, one on each side
    return at(39, 1, .74, ror('M150 34 V346', F.blad, 22) + ror('M36 92 H264', F.blad, 22) + ror('M74 120 a36 36 0 1 0 .1 0 M226 120 a36 36 0 1 0 .1 0', F.blad, 16)
      + st('M150 124 l-8 -8 M150 124 l8 -8 M150 206 l-8 -8 M150 206 l8 -8 M108 92 l-8 -8 M108 92 l-8 8 M192 92 l8 -8 M192 92 l8 8 M150 250 l-8 -8 M150 250 l8 -8 M150 290 l-8 -8 M150 290 l8 -8', F.tall, 6) + blomma(150, 30, F.rod) + blomma(36, 92, F.ros) + blomma(264, 92, F.ros) + blomma(150, 92, VIT) + blomma(150, 166, F.ros) + blomma(74, 192, VIT) + blomma(226, 192, VIT))
      + sh('M10 284 V262 Q80 250 128 250 Q134 236 142 246 Q150 230 158 246 Q166 236 172 250 Q220 250 290 262 V284 Q290 288 284 288 H16 Q10 288 10 284Z', F.tall) + dansar(p, 66, 1) + dansar(v, 234, -1); },
  halloween: natt(K.mane(230, 70, .9) + sh('M86 66 Q76 46 54 50 Q62 58 58 72 Q70 68 76 78 Q82 72 86 82 Q90 72 96 78 Q102 68 114 72 Q110 58 118 50 Q96 46 86 66Z', SVART, 5) + at(27, 60, .82,
    sh('M138 88 Q142 52 122 34 L152 22 Q172 48 166 88Z', F.tall) + el(72, 176, 54, 78, F.orange) + el(228, 176, 54, 78, F.orange) + el(108, 178, 56, 92, F.orange) + el(192, 178, 56, 92, F.orange) + el(150, 180, 44, 98, F.orange)
    + sh('M78 162 L108 120 L132 166Z M222 162 L192 120 L168 166Z M150 172 L138 192 H162Z', F.sol, 8) + sh('M62 198 Q84 212 104 210 L112 226 L126 212 H174 L188 226 L196 210 Q216 212 238 198 Q222 256 150 256 Q78 256 62 198Z', F.sol, 8))),
  alla_hjartans_dag: (p) => { const v = van(p);
    return golv + st('M14 22 Q150 74 286 22', INK, 6) + [[46, 48, F.rod], [98, 62, F.ros], [150, 66, F.rod], [202, 62, F.ros], [254, 48, F.rod]].map(([x, y, c]) => K.hjarta(x, y, .72, c)).join('')
      + barn(p, 72, .76, () => ({ blick: 7, h: null })) + barn(v, 228, .76, () => ({ blick: -7, face: 'skrattar', v: null })) + K.hjarta(150, 206, 1.4) + armen(p, 72, .76, [92, 206], [104, 232], [128, 218]) + armen(v, 228, .76, [208, 206], [196, 232], [172, 218]); },
  nyar: natt(small(62, 62, 36, F.sol, 10, F.rod) + small(238, 62, 36, F.ros, 10, F.sol) + small(56, 246, 26, F.blad, 8) + small(244, 246, 26, F.sjo, 8) + ci(150, 160, 88, VIT) + st(Array.from({ length: 12 }, (_, i) => { const v = i * Math.PI / 6, a = Math.sin(v), b = -Math.cos(v), k = i % 3 ? 66 : 60; return `M${(150 + a * k).toFixed(1)} ${(160 + b * k).toFixed(1)} L${(150 + a * 72).toFixed(1)} ${(160 + b * 72).toFixed(1)}`; }).join(' '), INK, 6)
    + st('M150 160 V122', INK, 17) + st('M150 160 V102', INK, 8) + ci(150, 160, 10, F.rod, 6)),
  fyrverkeri: (p) => { const v = van(p);
    return natt(small(98, 88, 60, F.sol, 12, F.rod) + small(212, 78, 48, F.ros, 10, VIT) + small(160, 158, 34, F.blad, 8, F.sol)) + rygg(p, 92, 240, .62) + rygg(v, 208, 240, .62) + st('M12 260 Q12 288 40 288 H260 Q288 288 288 260'); },
  lucia: (p) => { const q = { ...p, shirt: VIT }, hy = 104, k = tofs(p) ? .9 : 1, S = .9; // hands folded, a white gown to the floor, the red ribbon round the waist
    return golv + at(150 * (1 - S), 276 * (1 - S), S, figur(q, { huvud: [150, hy], hs: k, v: [[100, 200], [143, 198]], h: [[200, 200], [157, 198]],
      pa: sh('M133 158 C112 172 108 210 74 268 Q150 280 226 268 C192 210 188 172 167 158Z', VIT) + st('M104 214 Q150 230 196 214', INK, 25) + st('M106 214 Q150 230 194 214', F.rod, 13) + sh('M126 224 L112 262 L130 266 L142 228Z', F.rod, 6),
      framfor: at(150, hy, k, [-46, -15.5, 15.5, 46].map((x) => stearin(x, -30 + Math.abs(x) * .22, 18, 40) + laga(x, -71 + Math.abs(x) * .22, .56)).join('') + krans([[-46, -24], [-23, -30], [0, -32], [23, -30], [46, -24]].map(([x, y]) => ci(x, y, 5, F.rod, 0)).join(''))) })); },
  brollop: (() => { const brud = { ...mamma, shirt: VIT }, gom = { ...pappa, shirt: F.natt, pants: F.natt }, S = .92;
    return golv + at(6, 11, .96, at(84 - 150 * S, 276 * (1 - S), S, sh('M150 2 C96 6 82 50 80 90 Q62 180 66 262 H234 Q238 180 220 90 C218 50 204 6 150 2Z', F.is)) + vuxen(gom, 216, S, (q) => ({ blick: -4, sko: INK, v: null, pa: sh('M132 118 L150 176 L168 118Z', VIT, 6), framfor: sh('M150 140 L132 129 V151Z M150 140 L168 129 V151Z', F.rod, 6) }))
      + vuxen(brud, 84, S, (q) => ({ blick: 4, sko: VIT, klanning: true, hoft: [150, 222], h: null, v: [[104, 180], [130, 196]], framfor: at(150, 78, .84, krans([-44, -22, 0, 22, 44].map((x) => blomma(x, -33 + Math.abs(x) * .22, x % 44 ? F.ros : VIT)).join(''))) }))
      + sh('M58 208 L66 246 H84 L94 208Z', F.blad, 6) + blomma(58, 200, F.rod, 1.1) + blomma(92, 200, F.rod, 1.1) + blomma(76, 186, F.ros, 1.2) + blomma(76, 208, F.sol, 1)
      + vuxarm(gom, 216, S, [191, 158], [178, 192], [154, 206]) + vuxarm(brud, 84, S, [109, 158], [126, 192], [152, 208]) + K.hjarta(152, 32, .75)); })(),
  mors_dag: (p) => golv + vuxen(mamma, 222, .98, () => ({ blick: -6, face: 'skrattar', v: null })) + barn(p, 66, .74, () => ({ blick: 8, h: null }))
    + at(14, 33, .86, bukett(150, 214)) + armen(p, 66, .74, [86, 208], [102, 240], [136, 234]) + K.arm(mamma, [195, 148], [186, 200], [156, 222]) + K.hjarta(122, 62, 1),
  fars_dag: (p) => { const c = inte(p, F.blad, F.lila), x = 217, s = .84;                  // breakfast in bed: the child stands by the bed and holds the tray in both hands
    return K.sang(figur(pappa, { hals: [80, 158], huvud: [84, 104], hoft: [92, 228], vb: null, hb: null, blick: 8, face: 'skrattar', v: null, h: null }), K.tacke(c, 104)) + vuxarm(pappa, 150, 1, [62, 176], [66, 212], [112, 210])
      + barn(p, x, s, () => ({ blick: -7, v: null, h: null })) + rr(172, 184, 92, 54, 10, F.rod, 7) + rr(180, 192, 76, 38, 5, VIT, 5) + K.mugg(196, 212, F.sol, .44) + at(237, 215, .6, sh('M-22 13 V-8 Q0 -26 22 -8 V13Z', F.ljus, 7) + st('M-19 2 H19', F.rod, 7))
      + armen(p, x, s, [194, 186], [162, 198], [171, 219]) + armen(p, x, s, [240, 186], [274, 198], [265, 219]) + K.hjarta(166, 42, .9); },
  valborg: (p) => { const v = van(p);                                                       // the fire burns on the hill, a good way off; two children stand and watch
    return natt(fl('M16 222 Q160 176 284 196 V262 Q284 284 262 284 H38 Q16 284 16 262Z', F.tall) + st('M16 222 Q160 176 284 196'))
      + at(236, 200, .55, sh('M0 -218 C8 -176 48 -154 48 -108 C58 -116 60 -126 58 -138 C80 -104 72 -34 44 -10 H-44 C-76 -34 -78 -90 -54 -128 C-52 -110 -46 -104 -38 -102 C-44 -146 -6 -166 0 -218Z', F.rav, 11) + sh('M2 -136 C8 -112 34 -98 30 -64 C30 -34 18 -20 0 -18 C-20 -20 -32 -36 -30 -62 C-28 -88 -2 -104 2 -136Z', F.sol, 10)
        + ror('M-58 0 L50 -44 M58 0 L-50 -44', F.brun, 15) + ror('M-66 8 H66', F.brun, 15)) + st('M168 60 L172 72 M276 74 L272 86 M250 44 L248 55', F.sol, 7)
      + barn(p, 64, .44, (q) => ({ blick: 8, face: 'skrattar', h: null })) + barn(v, 122, .44, (q) => ({ blick: 8, v: null }))
      + armen(p, 64, .44, [76, 232], [83, 245], [93, 250]) + armen(v, 122, .44, [110, 232], [103, 245], [93, 250]); },
  forsta_maj: (p) => { const S = .72, tag = (q, cx, vux, y) => { const s = vux ? S : .62, hx = cx + 39; return ror(`M${hx} ${y} V218`, F.tra, 5) + sh(`M${hx - 4} ${y + 2} Q${hx - 26} ${y - 8} ${hx - 44} ${y + 4} Q${hx - 62} ${y + 12} ${hx - 80} ${y + 2} V${y + 50} Q${hx - 62} ${y + 60} ${hx - 44} ${y + 52} Q${hx - 26} ${y + 40} ${hx - 4} ${y + 50}Z`, F.rod)
      + (vux ? vuxen(q, cx, s, gar(cx, s, hx)) : barn(q, cx, s, gar(cx, s, hx, 1))); };
    return golv + tag(mamma, 62, true, 16) + tag(pappa, 238, true, 16) + tag(p, 150, false, 44); },
  nationaldag: (p) => golv + ror('M44 36 V270', VIT, 9) + ci(44, 24, 12, F.sol, 7) + flagga(56, 40, 224, 118) + barn(p, 206, .5, (q) => ({ face: 'skrattar', v: null })) + ror('M150 252 V178', F.tra, 3) + K.spegla(flagga(84, 168, 64, 42, 6), 116) + armen(p, 206, .5, [192, 226], [174, 242], [151, 230]),
  // ---- colours
  rod: farg(F.rod, F.ros), bla: farg(F.sjo, '#93cbf0'), gul: farg(F.sol, '#ffe08f'), gron: farg(F.blad, '#b3dd9b'), svart: farg(SVART, '#5b5a62'), vit: farg(VIT, '#e4eaec'), orange: farg(F.orange, '#fbc088'), lila: farg(F.lila, '#b9a5df'),
  // ---- shapes
  cirkel: ci(150, 150, 124, FORM),
  kvadrat: rr(34, 34, 232, 232, 6, FORM),
  triangel: sh('M150 28 L278 256 H22Z', FORM),
  rektangel: rr(14, 84, 272, 132, 6, FORM),
  oval: el(150, 150, 134, 84, FORM),
  hjarta: at(150, 150, 1, sh('M0 124 C-206 -14 -134 -152 -46 -130 Q-10 -118 0 -78 Q10 -118 46 -130 C134 -152 206 -14 0 124Z', F.rod)),
  diamant: sh('M84 48 H216 L284 122 L150 272 L16 122Z', FORM) + st('M18 122 H282 M84 50 L104 122 L150 268 L196 122 L216 50 M104 122 L150 50 L196 122', INK, 6),
  pil: sh('M20 112 H158 V46 L282 150 L158 254 V188 H20Z', FORM),
};
function dansar(p, cx, d) { const s = .52;                                          // both arms in the air, one knee up
  return barn(p, cx, s, (q) => ({ face: 'skrattar', blick: 5 * d, v: [q(cx - 36, 218), q(cx - 46, 196)], h: [q(cx + 36, 218), q(cx + 46, 196)],
    [d > 0 ? 'vb' : 'hb']: [q(cx - 8 * d, 254), q(cx - 9 * d, 267)], [d > 0 ? 'hb' : 'vb']: [q(cx + 24 * d, 238), q(cx + 26 * d, 254)], framfor: at(...(tofs(p) ? [150, 108, .85] : [150, 104, 1]), blomkrans) })); }
function rygg(p, x, y, s) { return at(x, y, s, sh('M-70 64 C-70 44 -40 40 0 40 C40 40 70 44 70 64Z', p.shirt)) + nacke(x, y - 26 * s, p, s); }         // head and shoulders from behind
function gar(cx, s, hx, barnet) { return (q) => ({ blick: 6, face: 'skrattar', vb: [q(cx - 18, 252), q(cx - 32, 262)], hb: [q(cx + 18, 248), q(cx + 26, 265)], tar: [1, 1], h: [q(cx + 34, barnet ? 240 : 222), q(hx, barnet ? 214 : 198)] }); }
function bukett(x, y) { return st(`M${x - 18} ${y - 34} L${x} ${y + 10} M${x + 18} ${y - 34} L${x} ${y + 10} M${x} ${y - 46} V${y + 10}`, F.tall, 7) + sh(`M${x - 34} ${y - 26} L${x - 8} ${y + 34} H${x + 8} L${x + 34} ${y - 26} Q${x} ${y - 6} ${x - 34} ${y - 26}Z`, F.gradde, 7) + blomma(x - 26, y - 40, F.rod, 1.25) + blomma(x + 26, y - 40, F.ros, 1.25) + blomma(x, y - 58, F.sol, 1.35) + blomma(x, y - 30, F.rod, 1.1); }
