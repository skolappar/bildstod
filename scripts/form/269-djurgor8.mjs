// Sentences about what the animals do, the farm and the pets once more: the animal of the bank, caught in the middle of what it does,
// the action as large as the animal. The heads in profile are those of 167 and 207 (copied, they are not exported there); 270-djurgor9 borrows from here.
import * as K from './kit.mjs';
import { barn, pek } from './delar.mjs';
import { hel, lem, oga, ogon, rosig, kind, le, glad, nos, SKALLE, TOFS, djur, slang, rund, ull, gras, par } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, blund, gap, prick, kula, streck, ljud } from './207-djurgor1.mjs';
import { del, fore, hov, moln, himmel, mark, vag, stra, plask, blott, grasplan, lagg } from './237-djurgor3.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
export const inre = (s) => { if (!s.startsWith('<g transform')) return s; const r = /<g\b|<\/g>/g; let n = 0, m; do { m = r.exec(s); n += m[0] === '</g>' ? -1 : 1; } while (n); return m.index + 4 === s.length ? s.slice(s.indexOf('>') + 1, m.index) : s; }; // a picture of the bank without its place on the surface
export const fran = (s, b) => { let t = s.slice(s.indexOf(b)); while (t.split('</g>').length > t.split(/<g\b/).length) t = t.replace(/<\/g>(?![\s\S]*<\/g>)/, ''); return t; }; // from this path on
export const yta = (y) => `M-4 ${y} ` + 'q19 -14 38 0 '.repeat(8), vatten = (y, c = F.sjo, o = 1) => fl(yta(y) + 'V304 H-4Z', c, o) + st(yta(y), INK, 7);
const OGA = /<ellipse cx="-?[\d.]+" cy="-?[\d.]+" rx="1[\d.]+" ry="1[\d.]+" fill="#3a2418"\/><ellipse[^>]*fill="#ffffff"\/>|<ellipse cx="-?[\d.]+" cy="-?[\d.]+" rx="1[\d.]+" ry="1[\d.]+" fill="#3a2418"\/><ellipse[^>]*fill="#fff"\/>/g; // an open eye with its glint
export const blunda = (s, b = 13) => s.replace(OGA, (m) => { const [, x, y] = m.match(/cx="(-?[\d.]+)" cy="(-?[\d.]+)"/); return blund(+x, +y, b); }); // the same head with its eyes shut
export const lemmar = (c, p) => hel(c, slang(p), rund(p.at(-1)[0], p.at(-1)[1], p.at(-1)[2] + 1.5)); // a leg with a soft paw
export const linje = (s, w) => s.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${+(v * w).toFixed(1)}"`);

// ---- the pig, the rabbit, the guinea pig
const ho = (x, y, w) => sh(`M${x + 6} ${y} q14 -22 34 -14 q12 -14 32 -6 q18 -12 34 2 q22 -8 ${w - 118} 18Z`, F.sol, 7) + sh(`M${x} ${y} H${x + w} L${x + w - 16} ${y + 52} Q${x + w - 18} ${y + 60} ${x + w - 28} ${y + 60} H${x + 28} Q${x + 18} ${y + 60} ${x + 16} ${y + 52}Z`, F.bark) + st(`M${x + 12} ${y + 28} H${x + w - 12}`, INK, 6) + st(`M${x} ${y} H${x + w}`, INK, 20) + st(`M${x} ${y} H${x + w}`, F.tra, 8);
const grisen_ater = golvet + at(-10, 12, 1, inre(D7.gris).slice(0, inre(D7.gris).lastIndexOf('<g transform="translate(190 104)'))) + at(196, 150, 1.02, del(D7.gris, '190 104').replace(OGA, (m) => m), 8)
  + ho(118, 222, 172) + prick([[168, 210], [206, 206], [246, 212]], F.orange, 6) + kula([[222, 196, 5], [172, 194, 5]], F.sol, 5);

const kaninhuvud = del(D7.kanin, '178 140');
const kaninoron = sh('M-20 -48 C-52 -84 -92 -104 -104 -88 C-112 -70 -76 -44 -44 -24Z', F.ljus) + fl('M-36 -48 C-58 -72 -84 -88 -93 -80 C-94 -70 -72 -52 -52 -38Z', F.rosa);
const kaninen_sover = K.mane(250, 56, .95) + sh('M10 254 C4 222 40 212 66 218 C104 196 214 196 246 216 C282 212 300 232 292 258 C286 284 220 290 150 290 C80 290 14 284 10 254Z', F.sol) + st('M24 244 L54 234 M36 270 L74 262 M252 232 L280 242 M104 284 L140 276 M184 284 L222 276 M244 276 L276 264', INK, 6)
  + ci(262, 206, 21, VIT) + sh('M58 214 C52 160 98 122 162 122 C224 122 268 160 262 210 C258 250 214 262 160 262 C104 262 64 250 58 214Z', F.ljus) + st('M190 238 C176 202 208 172 238 190 C252 202 252 222 244 236', INK, 7) + el(196, 252, 40, 13, F.ljus)
  + at(100, 190, .94, at(26, 6, 1, kaninoron, 60) + kaninoron.replace('M-20', 'M-20') + blunda(kaninhuvud.slice(kaninhuvud.indexOf('<path d="M0 -62')), 14).replace(/<path d="M-8 42[^>]*>/, ''), -8);

const salladsblad = (x, y, s, r) => at(x, y, s, sh('M0 0 C-10 -16 -22 -14 -26 -30 C-40 -36 -34 -52 -42 -62 C-50 -78 -36 -88 -40 -104 C-30 -116 -20 -112 -12 -126 C0 -134 10 -128 18 -120 C32 -118 32 -104 40 -96 C48 -84 38 -74 42 -60 C40 -46 28 -44 26 -30 C22 -14 10 -16 0 0Z', F.blad) + st('M0 -4 V-104 M0 -36 L-20 -54 M0 -36 L20 -54 M0 -66 L-20 -84 M0 -66 L20 -84', F.tall, 7), r);
const marsvinet_ater = golv(270) + zoom(-10, 8, .96, inre(D54.marsvin).replace(/<path d="M-14 37[^>]*>/, '')) + salladsblad(176, 206, 1.02, 126) + sh('M174 199 H192 V212 Q183 219 174 212Z', VIT, 5) + kula([[150, 258, 4.5], [134, 252, 4]], F.blad, 5);

// ---- the foal
const folben = (p) => hel(F.bark, slang(p)) + hov(p, INK, 15);
const FH = inre(D30.fol), folhuvud = fran(FH, '<path d="M212 42 L220 8');
const folet_reser_sig = (() => { const huv = (x, y, s, r = 0) => at(x, y, s, at(-190, -100, 1, folhuvud), r), hals = [[174, 136, 32], [198, 104, 24], [208, 78, 22]], ruta = (y) => rr(8, y, 284, 140, 16, F.is) + fl(`M12 ${y + 112} Q80 ${y + 100} 150 ${y + 110} T288 ${y + 106} V${y + 124} Q288 ${y + 136} 276 ${y + 136} H24 Q12 ${y + 136} 12 ${y + 124}Z`, F.sol) + st(`M10 ${y + 112} Q80 ${y + 100} 150 ${y + 110} T290 ${y + 106}`, INK, 6);
  const halm = (y) => st(`M34 ${y + 122} L60 ${y + 117} M214 ${y + 124} L240 ${y + 119} M250 ${y + 120} L272 ${y + 125}`, INK, 5);
  const ligger = ror('M58 176 C36 170 28 190 30 210', F.brun, 16) + hel(F.bark, slang([[84, 196, 33], [130, 190, 34], [178, 180, 34]]), rund(84, 196, 33), rund(178, 180, 34), slang([[178, 172, 32], [202, 138, 24], [212, 108, 22]])) + folben([[92, 210, 24], [134, 224, 13], [82, 232, 10], [64, 232, 9]]) + folben([[186, 200, 19], [226, 214, 12], [184, 230, 10], [166, 230, 9]]) + fl(rund(92, 206, 22) + ' ' + rund(184, 194, 18), F.bark) + at(14, 30, .96, folhuvud);
  const star = ror('M52 116 C26 118 28 144 34 160', F.brun, 16) + folben([[92, 142, 17], [116, 184, 11], [102, 232, 9]]) + folben([[168, 140, 16], [158, 184, 11], [180, 232, 9]]) + hel(F.bark, slang([[78, 128, 31], [124, 124, 30], [174, 116, 32]]), rund(78, 128, 31), rund(174, 116, 32), slang([[174, 110, 30], [198, 82, 23], [210, 58, 21]]), slang([[74, 138, 24], [66, 182, 12], [28, 232, 9]]), slang([[186, 132, 18], [210, 178, 11], [252, 230, 9]])) + hov([[66, 182, 12], [27, 234, 9]], INK, 15) + hov([[210, 178, 11], [254, 232, 9]], INK, 15) + at(16, -16, .94, folhuvud);
  return ruta(6) + klipp('fol1', 'M8 8 H292 V146 H8Z', zoom(46, 0, .56, ligger)) + halm(6) + ruta(154) + klipp('fol2', 'M8 150 H292 V294 H8Z', zoom(56, 164, .48, star)) + halm(154) + streck('M56 238 Q48 246 50 258 M208 236 Q216 246 214 258'); })();

// ---- kittens and puppies
const garn = (x, y, r, trad, c = F.rod) => st(trad, INK, 15) + st(trad, c, 6) + ci(x, y, r, c) + st(`M${x - r * .8} ${y - r * .3} Q${x} ${y - r * .5} ${x + r * .4} ${y + r * .85} M${x - r * .45} ${y - r * .75} Q${x + r * .5} ${y - r * .4} ${x + r * .8} ${y + r * .4} M${x - r * .9} ${y + r * .3} Q${x - r * .3} ${y + r * .1} ${x - r * .1} ${y + r * .9} M${x} ${y - r * .92} Q${x + r * .7} ${y - r * .6} ${x + r * .92} ${y}`, INK, 6);
const kattungehuvud = del(del(D54.kattunge, '82 94'), '180 118');
const kattungen_leker = golvet + ror('M252 256 C284 252 290 222 274 204', F.orange, 16)
  + lemmar(F.orange, [[150, 216, 17], [140, 170, 12], [158, 128, 11]]) + lemmar(F.orange, [[214, 224, 20], [208, 180, 14], [200, 148, 12]])
  + garn(196, 92, 50, 'M232 56 C262 40 280 66 268 92 C256 118 284 132 288 160')
  + hel(F.orange, slang([[128, 232, 38], [176, 234, 42], [228, 240, 34]]), rund(128, 232, 38), rund(228, 240, 34)) + fl('M124 202 C160 188 210 194 242 216 C232 244 170 246 128 232Z', F.gradde) + st('M184 274 L188 262 M206 272 L212 260 M160 274 L162 262', F.bark, 7)
  + lemmar(F.orange, [[126, 214, 18], [112, 172, 13], [140, 130, 12]]) + lemmar(F.orange, [[238, 232, 22], [262, 186, 15], [240, 132, 13]]) + st('M134 122 L142 130 M146 118 L152 127 M232 124 L238 132 M244 122 L246 131', INK, 5)
  + at(76, 214, .84, kattungehuvud.replace(/<path d="M-13 33[^>]*>/, sh('M-14 33 H14 Q12 52 0 52 Q-12 52 -14 33Z', MUN, 5)), -26) + streck('M140 48 Q124 58 118 76 M152 30 Q132 38 122 50');

const valphuvud = del(del(D54.valp, '82 92'), '180 116');
const svansvift = streck('M22 96 Q14 80 20 62 M92 58 Q100 72 96 88');
const valpen_leker = golvet + ror('M66 146 C46 122 46 98 62 76', F.tra, 17) + svansvift + lemmar(F.tra, [[100, 166, 24], [116, 222, 15], [112, 266, 13]]) + lemmar(F.tra, [[166, 232, 18], [206, 262, 13], [232, 266, 12]])
  + hel(F.tra, slang([[82, 156, 42], [120, 184, 40], [160, 220, 36]]), rund(82, 156, 42), rund(160, 220, 36), slang([[76, 166, 32], [60, 222, 17], [70, 264, 14]]), rund(72, 265, 14)) + fl('M46 158 C50 130 74 118 100 120 C106 142 92 164 72 170 C56 172 46 168 46 158Z', F.bark) + lemmar(F.tra, [[150, 242, 20], [186, 266, 14], [214, 268, 13]]) + st('M222 262 V270', INK, 5)
  + at(166, 180, .96, valphuvud, -6) + K.boll(262, 250, 31, F.sjo);

const valpsov = (x, y, s, r) => at(x, y, s, blunda(valphuvud, 14).replace(/<path d="M-10 44 V56[^>]*>/, ''), r);
const valparna_sover = rr(14, 236, 272, 50, 25, F.lila) + ror('M36 214 C16 206 14 186 22 172', F.tra, 14) + ror('M264 214 C284 206 286 186 278 172', F.tra, 14)
  + hel(F.tra, slang([[64, 206, 40], [112, 214, 42]]), rund(64, 206, 40)) + hel(F.tra, slang([[236, 206, 40], [188, 214, 42]]), rund(236, 206, 40)) + ror('M206 116 C230 104 232 84 224 70', F.tra, 14)
  + hel(F.tra, slang([[100, 146, 34], [150, 134, 38], [196, 146, 36]]), rund(100, 146, 34), rund(196, 146, 36), slang([[96, 150, 17], [66, 172, 13], [54, 186, 12]]), rund(53, 188, 13)) + fl('M170 100 C196 104 222 118 228 144 C214 158 186 154 174 138 C166 126 164 110 170 100Z', F.bark)
  + valpsov(84, 218, .74, -8) + `<g transform="translate(216 218) scale(-1 1)">${valpsov(0, 0, .74, -8)}</g>` + valpsov(128, 114, .8, -10);

// ---- the dog
const HUNDSKALLE = 'M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -4 Q104 10 88 10 L46 14 Q34 20 34 36 C14 58 -50 54 -58 8Z', hundoron = sh('M-26 -46 C-60 -50 -78 -8 -66 28 C-54 42 -34 32 -30 10 C-26 -8 -16 -28 -26 -46Z', F.bark), bakoron = sh('M-22 -46 C-46 -62 -88 -58 -104 -36 C-104 -18 -80 -16 -58 -20 C-40 -20 -24 -28 -22 -46Z', F.bark);
const hundP = (mun, oron = hundoron, o = oga(20, -22)) => mun + sh(HUNDSKALLE, F.tra) + fl('M56 -10 L96 -8 Q104 -6 100 2 Q96 6 86 6 L50 10Z', F.gradde) + oron + el(104, -24, 13, 10, INK, 0) + o;
const hundstangd = (o = oga(20, -22), nosen = el(104, -24, 13, 10, INK, 0)) => sh('M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -2 Q104 24 84 28 L40 34 C14 58 -50 54 -58 8Z', F.tra) + fl('M54 -10 L98 -8 Q104 0 98 12 Q92 24 82 24 L44 28 Q40 4 54 -10Z', F.gradde) + st('M100 -6 Q92 12 58 10', INK, 6) + hundoron + nosen + o;
const HUNDORON = sh('M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z M46 -52 C84 -66 106 -28 98 18 C94 42 70 40 66 16 C64 -10 58 -26 46 -52Z', F.bark);
const hundansikte = (i) => sh(TOFS, F.tra) + sh(SKALLE, F.tra) + el(0, 32, 38, 26, F.gradde, 0) + i + at(0, 18, 1.35, nos(0, 0)) + HUNDORON;
const halsband = (d) => st(d, INK, 25) + st(d, F.rod, 11);
const flamt = gap('M20 10 L92 2 L82 38 L16 42Z') + sh('M34 42 C42 24 64 22 82 36 C94 44 96 58 88 66 Q76 68 74 54 L40 54Z', F.ros, 6) + sh('M6 32 Q34 46 66 42 Q78 48 68 58 Q38 72 0 58Z', F.tra);
const hunden_springer = grasplan(256) + gras([[40, 278], [146, 280], [256, 278]]) + moln([[26, 244, .46], [60, 250, .34]], F.gradde) + streck('M8 86 H44 M4 116 H30 M8 206 H26')
  + at(0, 24, .9, ror('M48 134 C28 122 16 118 4 124', F.tra, 16) + lemmar(F.tra, [[78, 154, 22], [52, 188, 14], [14, 196, 11]]) + lemmar(F.tra, [[206, 146, 18], [254, 152, 13], [296, 144, 11]])
    + hel(F.tra, slang([[74, 146, 32], [130, 150, 31], [196, 138, 36]]), rund(74, 146, 32), rund(196, 138, 36), slang([[80, 160, 26], [66, 200, 15], [28, 224, 12]]), rund(27, 225, 13), slang([[198, 160, 21], [246, 184, 14], [290, 186, 12]]), rund(291, 186, 13)) + fl('M44 146 C48 126 68 116 98 118 C106 136 92 160 72 166 C56 168 46 160 44 146Z', F.bark) + halsband('M172 114 Q200 152 238 136') + at(222, 92, 1, hundP(flamt, bakoron), -4));

const hunden_ligger_pa_rygg = golvet + ror('M262 256 C290 246 292 216 278 200', F.tra, 16) + lemmar(F.tra, [[166, 190, 20], [158, 132, 14], [172, 106, 13]]) + lemmar(F.tra, [[240, 200, 22], [258, 146, 15], [250, 116, 13]])
  + hel(F.tra, slang([[150, 226, 46], [200, 226, 48], [244, 236, 38]]), rund(150, 226, 46), rund(244, 236, 38)) + fl('M126 196 C160 172 220 174 256 204 C262 226 230 240 190 240 C150 240 124 226 126 196Z', F.gradde)
  + lemmar(F.tra, [[140, 204, 21], [122, 146, 15], [132, 112, 13]]) + lemmar(F.tra, [[222, 218, 26], [216, 158, 16], [206, 122, 14]]) + st('M126 104 L130 112 M138 104 V112 M200 112 L204 121 M212 112 V121 M168 98 L172 106 M180 98 L178 106 M246 108 L250 116 M258 108 L256 116', INK, 5)
  + at(84, 200, 1, hundansikte(ogon(0, -2) + kind(0, 26, 56) + sh('M-20 36 H20 Q18 60 0 60 Q-18 60 -20 36Z', MUN, 5) + sh('M-11 46 H13 V72 Q12 84 1 84 Q-10 84 -11 72Z', F.ros, 5)), -118) + streck('M60 92 Q80 76 104 74');

const PULKA = sh('M10 222 H120 Q136 222 144 200 L156 206 Q148 246 124 246 H26 Q12 246 10 222Z', F.rod) + ror('M14 264 H132 Q152 264 158 246', F.tra, 7) + st('M42 246 V260 M106 246 V260', INK, 9);
const hunden_drar_sladen = (p) => sh('M6 262 Q80 252 150 260 T294 258 V276 Q294 292 278 292 H22 Q6 292 6 276Z', VIT) + kula([[178, 40, 6], [214, 82, 6], [262, 48, 6], [146, 74, 5]], F.is, 5)
  + at(0, 0, 1, barn(p, 70, .66, (f) => ({ hoft: f(62, 212), hals: f(66, 172), vb: [f(98, 206), f(122, 222)], hb: [f(100, 202), f(126, 216)], tar: [1, 1], v: [f(94, 192), f(112, 200)], h: [f(98, 190), f(116, 198)], blick: 8, face: 'skrattar' })))
  + PULKA + st('M154 226 L204 206', INK, 16) + st('M154 226 L204 206', F.sol, 6)
  + at(150, 114, .56, linje(ror('M48 134 C28 122 24 96 36 76', F.tra, 16) + lemmar(F.tra, [[74, 162, 22], [96, 206, 14], [84, 250, 12]]) + lemmar(F.tra, [[186, 166, 18], [176, 212, 13], [206, 248, 12]]) + hel(F.tra, slang([[76, 154, 34], [130, 150, 34], [188, 140, 38]]), rund(76, 154, 34), rund(188, 140, 38), slang([[76, 166, 28], [42, 208, 16], [32, 250, 13]]), rund(32, 251, 14), slang([[194, 160, 22], [230, 206, 15], [236, 250, 13]]), rund(237, 251, 14))
    + st('M150 112 Q142 146 156 184 M78 164 L152 158 M152 146 Q190 172 226 156', INK, 26) + st('M150 112 Q142 146 156 184 M78 164 L152 158 M152 146 Q190 172 226 156', F.sjo, 11) + at(210, 86, 1.02, hundP(flamt), -4), 1.4));

const blombild = (x, y, s, c = F.rod) => at(x, y, s, [0, 60, 120, 180, 240, 300].map((v) => at(0, 0, 1, sh('M0 -14 C-28 -30 -24 -62 0 -62 C24 -62 28 -30 0 -14Z', c), v)).join('') + ci(0, 0, 20, F.sol));
const hunden_luktar_pa_blomman = ror('M238 170 C244 220 236 250 240 296', F.blad, 11) + sh('M242 272 C250 244 274 238 290 244 C288 268 264 286 242 272Z', F.blad, 7)
  + hel(F.tra, slang([[56, 296, 52], [66, 230, 48], [84, 176, 46]])) + halsband('M28 228 Q78 262 128 224') + blombild(236, 130, .98, F.ros)
  + zoom(82, 144, 1.16, hundstangd(blund(20, -20, 14), el(102, -20, 17, 14, INK, 0) + el(98, -25, 4, 3, VIT, 0)));

const sitt = (c) => hel(c, 'M58 236 C54 190 84 160 116 150 L172 160 C182 190 178 220 172 270 H74 Q58 266 58 236Z') + st('M76 232 C80 206 110 204 120 224 C126 242 118 256 110 264', INK, 7) + hel(c, lem(144, 220, 32, 276)) + st('M138 268 V222 M160 266 V274', INK, 6); // sitting, seen from the side, facing right
const hunden_ylar = tavla('hyl', himmel(F.natt) + K.mane(58, 66, 1.05) + prick([[120, 36], [30, 150], [276, 130], [170, 24], [262, 210]], VIT, 4) + mark(262, F.tall, 8), at(26, 22, .92, ror('M68 262 C38 270 14 262 10 240', F.tra, 16) + sitt(F.tra) + hel(F.tra, slang([[130, 180, 36], [142, 150, 33], [150, 124, 34]])) + halsband('M106 156 Q144 184 180 154')
    + at(152, 108, 1, hundP(gap('M22 10 L88 4 L74 40 L20 36Z') + sh('M10 30 Q36 40 64 32 Q78 38 68 50 Q38 64 4 54Z', F.tra), bakoron.replace('M-22', 'M-22'), blund(20, -20, 13)), -58)) + ljud(238, 38, -50, .5, VIT));

// ---- the cat
const kattansikte = del(D7.katt, '190 104'), skalen = (x, y, w, c) => sh(`M${x - w} ${y} H${x + w} L${x + w - 14} ${y + 44} Q${x + w - 16} ${y + 54} ${x + w - 26} ${y + 54} H${x - w + 26} Q${x - w + 16} ${y + 54} ${x - w + 14} ${y + 44}Z`, c) + st(`M${x - w} ${y} H${x + w}`, INK, 20);
const katten_ater = golvet + at(-8, 14, 1, inre(D7.katt).slice(0, inre(D7.katt).lastIndexOf('<g transform="translate(190 104)')).replace(/<path d="M166 160[^>]*>/, ''))
  + at(190, 156, 1, kattansikte.replace(/<path d="M-14 32[^>]*>/, ''), 6) + sh('M132 230 Q144 200 176 204 Q198 192 218 204 Q246 202 252 230Z', F.bark, 7) + sh('M178 190 Q188 184 200 190 V208 Q190 218 179 208Z', F.ros, 5)
  + skalen(192, 228, 78, F.sjo) + st('M114 228 H270', F.is, 8) + at(190, 256, .8, sh('M16 0 L36 -14 V14Z', VIT, 6) + sh('M-30 0 C-18 -18 10 -18 22 0 C10 18 -18 18 -30 0Z', VIT, 6) + ci(-14, -2, 3.5, INK, 0)) + kula([[108, 214, 6], [282, 214, 6]], F.bark, 5);

export const fisken = (c = F.orange, f = F.rav) => sh('M54 0 L88 -26 Q80 0 90 26Z', f, 7) + sh('M-8 -28 Q10 -46 34 -34 L30 -20Z', f, 7) + sh('M-62 0 C-40 -36 24 -38 62 0 C24 36 -40 36 -62 0Z', c) + oga(-36, -6, .8) + st('M-14 -22 Q-4 0 -14 22', INK, 6) + st('M8 -4 q8 10 16 0 M24 8 q8 10 16 0', INK, 5); // a fish with its head to the left
const katten_fangar_en_fisk = tavla('kfi', himmel() + fl('M-4 226 H304 V304 H-4Z', F.sjo) + st('M156 238 q18 -14 36 0 t36 0 t36 0 t36 0', INK, 7) + vag(196, 272, F.is, 2) + sh('M-10 232 H136 Q158 236 156 256 L160 312 H-10Z', F.blad),
  ror('M46 230 C22 226 14 196 32 176', F.gra, 15) + at(-6, 30, .8, sitt(F.gra)) + plask(222, 244, 1) + at(230, 160, .94, fisken(), 68) + lemmar(F.gra, [[118, 176, 19], [162, 194, 15], [204, 184, 14]]) + st('M212 176 L224 174 M214 185 L227 186 M210 193 L222 198', INK, 9) + st('M212 176 L224 174 M214 185 L227 186 M210 193 L222 198', VIT, 3.5)
  + at(104, 104, .9, kattansikte.replace(/<path d="M-14 32[^>]*>/, sh('M-13 33 H13 Q12 48 0 48 Q-12 48 -13 33Z', MUN, 5)), 6) + blott([[272, 194, 1], [178, 230, .7], [272, 118, .9]]));
const veck = (d) => st(d, INK, 6);
const katten_gommer_sig = golvet + ror('M16 28 H284', F.tra, 11) + ror('M232 252 C262 268 288 252 280 220 C274 202 254 208 260 224', F.gra, 17) + at(104, 150, .94, kattansikte, -8) + hel(F.gra, rund(140, 268, 13), rund(180, 269, 13), rund(212, 268, 12))
  + sh('M116 38 H250 C250 90 246 130 254 170 C260 210 256 240 252 262 Q234 252 218 262 T184 262 T150 262 T118 262 C108 220 118 170 114 130Z', F.rav) + veck('M150 48 C154 110 146 180 150 250 M186 48 C184 110 192 180 186 250 M220 48 C218 110 228 180 222 250') + kula([[122, 32, 8], [154, 32, 8], [186, 32, 8], [216, 32, 8], [246, 32, 8]], F.sol, 6) + hel(F.gra, rund(116, 214, 12)) + st('M118 208 L128 210 M118 218 L128 219', INK, 5);

// ---- birds and the goldfish
const papvinge = sh('M150 164 C120 120 92 60 34 16 C22 18 22 34 30 44 C16 44 12 58 22 68 C10 74 12 88 24 94 C16 104 22 116 36 118 C36 130 48 138 62 136 C66 148 82 152 98 164 Q122 182 144 184Z', F.tall) + fl('M34 16 C22 18 22 34 30 44 C16 44 12 58 22 68 C10 74 12 88 24 94 C16 104 22 116 36 118 C36 130 48 138 62 136 C70 146 84 152 96 160 C80 120 62 66 34 16Z', F.sjo) + fl('M150 164 C132 136 112 100 88 68 C92 100 106 132 126 160Z', F.sol) + st('M150 164 C120 120 92 60 34 16 C22 18 22 34 30 44 C16 44 12 58 22 68 C10 74 12 88 24 94 C16 104 22 116 36 118 C36 130 48 138 62 136 C66 148 82 152 98 164 Q122 182 144 184 M30 44 Q48 52 62 66 M22 68 Q46 76 68 92 M24 94 Q52 96 78 114 M36 118 Q62 118 86 134');
const paphuvud = fran(D30.papegoja, '<path d="M210 62 C238');
const papegojan_flyger = tavla('papf', himmel() + K.moln(236, 250, .7), at(26, 30, .84, `<g transform="translate(322 -22) scale(-.92 .92)">${papvinge}</g>`
  + sh('M108 170 L24 214 Q18 228 32 232 L16 252 Q22 264 36 258 L118 214Z', F.rod) + st('M36 230 L94 200', INK, 6) + hel(F.blad, slang([[110, 192, 20], [142, 172, 36], [186, 140, 38], [212, 110, 40]]), rund(212, 110, 41)) + fl('M178 94 C186 74 208 68 226 72 C242 78 252 90 252 102 C228 86 200 84 178 94Z', F.rod)
  + zoom(66, 38, .86, paphuvud.split('<path d="M158 206')[0]) + at(-2, 18, 1.02, papvinge)));

const guldkropp = fran(D54.guldfisk, '<path d="M96 168').split('<ellipse cx="226"')[0];
const guldfisken_simmar = (() => { const KUPA = 'M78 40 C26 70 8 114 10 160 C14 236 74 286 150 286 C226 286 286 236 290 160 C292 114 274 70 222 40Z';
  return sh(KUPA, VIT) + klipp('gul', KUPA, fl('M-4 86 q19 -14 38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 V304 H-4Z', F.is) + st('M-4 86 q19 -14 38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0', INK, 6) + fl('M0 252 Q80 238 150 250 T300 248 V300 H0Z', F.ljus) + st('M0 252 Q80 238 150 250 T300 248', INK, 6) + ror('M44 260 C30 236 58 224 44 200', F.blad, 8))
    + st(KUPA) + rr(66, 18, 168, 26, 13, F.is) + st('M26 152 Q20 172 26 192 M56 118 Q44 124 36 134 M66 232 Q80 240 98 242', VIT, 8) + at(12, 34, 1, zoom(-2, -14, 1, guldkropp), -10) + kula([[262, 128, 8], [250, 108, 6], [260, 92, 5]], VIT, 5); })();

const undulatkropp = fran(D54.undulat, '<path d="M130 206').replace(/<path d="M42 226 H258"[^>]*>/g, '').replace(/<path d="M130 220 V230[^>]*>/g, '');
const undulaten_sitter_pa_fingret = (p) => zoom(22, -30, .84, undulatkropp) + ror('M334 296 L268 246', p.shirt, 44) + ror('M232 222 H70', p.skin, 32) + sh('M66 208 Q52 210 52 222 L74 222 Q78 214 74 208Z', F.rosa, 5)
  + ci(222, 256, 17, p.skin) + ci(222, 278, 14, p.skin) + sh('M206 206 Q214 196 240 198 Q276 206 284 236 Q284 276 254 286 Q234 290 226 282 L232 246 L206 240Z', p.skin) + st('M206 240 H234 M222 266 H238', INK, 6)
  + st('M126 188 V212 M140 190 V214 M156 190 V214 M170 188 V212', INK, 15) + st('M126 188 V212 M140 190 V214 M156 190 V214 M170 188 V212', F.ros, 5.5);

const ankunge = (x, y, s, steg = 1) => at(x, y, s, st(steg > 0 ? 'M-10 28 L-22 46 M12 28 L24 44' : 'M-8 28 L-4 48 M10 28 L6 48', INK, 17) + st(steg > 0 ? 'M-10 28 L-22 46 L-10 50 M12 28 L24 44 L36 42' : 'M-8 28 L-4 48 H8 M10 28 L6 48 H18', INK, 15) + st(steg > 0 ? 'M-10 28 L-22 46 L-10 50 M12 28 L24 44 L36 42' : 'M-8 28 L-4 48 H8 M10 28 L6 48 H18', F.orange, 5.5)
  + sh('M-46 -14 C-34 -8 -24 -8 -12 -12 C10 -14 32 -8 32 8 C30 26 10 34 -8 32 C-34 30 -46 10 -46 -14Z', F.sol, 8) + sh('M42 -36 L66 -26 L42 -16Z', F.orange, 7) + ci(20, -28, 28, F.sol, 8) + st('M-26 6 Q-14 16 0 8', INK, 6) + el(28, -32, 7.5, 9.5, INK, 0) + ci(26, -35, 3, VIT, 0));
const ankungarna_gar_pa_rad = grasplan(240) + zoom(122, 84, .57, inre(D7.anka)) + ankunge(38, 209, .64) + ankunge(87, 209, .64, -1) + ankunge(136, 209, .64);
const simfot = (x, y, c = F.rav) => sh(`M${x - 7} ${y - 40} V${y - 15} L${x - 22} ${y} H${x + 32} L${x + 9} ${y - 16} V${y - 40}Z`, c, 7);
const gasvinge = (c) => sh('M112 184 C96 150 62 118 26 92 C14 106 18 122 28 130 C16 138 18 152 32 158 C28 170 38 182 54 182 C58 196 76 204 98 206Z', c) + st('M28 130 Q46 138 62 150 M32 158 Q50 160 66 168 M54 182 Q68 182 80 184', INK, 6);
const gasen_vaser = golvet + simfot(92, 282) + simfot(136, 282) + `<g transform="translate(226 -30) scale(-1 1)">${gasvinge(F.stal)}</g>` + sh('M34 196 L6 168 Q4 196 28 222Z', VIT)
  + hel(VIT, slang([[112, 204, 32], [146, 186, 22], [176, 188, 17], [206, 202, 16], [232, 198, 18]]), 'M26 186 C60 168 110 160 136 180 C160 194 158 222 142 240 C122 256 78 258 52 238 C34 224 24 208 26 186Z', rund(230, 194, 23))
  + gap('M244 184 L280 178 L278 210 L244 208Z') + st('M250 196 L294 193', INK, 13) + st('M250 196 L294 193', F.ros, 5) + sh('M242 174 C258 164 274 164 288 172 Q290 182 278 184 L246 191Z', F.rav, 7) + sh('M244 201 L276 206 Q288 212 280 218 Q258 224 238 213Z', F.rav, 7) + oga(228, 186, .95) + st('M210 168 L238 174', INK, 8)
  + at(0, 6, 1, gasvinge(VIT)) + streck('M258 146 L268 128 M284 150 L296 136 M262 238 L272 254 M286 230 L298 242');

// ---- the donkey, the sheep, the horse and the cow
const asnaP = gap('M18 10 L98 6 L78 62 L8 52Z') + sh('M24 54 C38 34 62 38 74 54 L62 66 L24 66Z', F.ros, 6) + sh('M-14 40 Q28 60 68 56 Q86 64 74 80 Q28 94 -18 64Z', F.gra) + fl('M34 62 Q54 62 68 60 Q78 66 70 76 Q50 82 32 82Z', F.gradde) + st('M46 57 L64 55', VIT, 10)
  + sh('M-22 -36 C-62 -58 -104 -58 -118 -38 C-108 -18 -66 -10 -34 -14Z', F.gra) + fl('M-36 -30 C-66 -46 -96 -46 -106 -37 C-94 -24 -64 -20 -40 -22Z', F.rosa) + sh('M-54 10 C-62 -34 -34 -56 0 -52 C38 -46 74 -30 100 -14 C118 0 112 22 92 22 L40 20 Q26 28 22 42 C0 62 -46 50 -54 10Z', F.gra) + fl('M68 -28 C88 -20 104 -10 109 0 Q110 17 92 18 L62 17 C52 4 56 -16 68 -28Z', F.gradde) + el(98, -4, 5, 6, INK, 0) + sh('M74 22 L96 24 L92 34 L74 32Z', VIT, 5) + ci(16, -18, 21, F.gradde, 0) + oga(18, -18)
  + sh('M-8 -44 C-20 -84 -48 -114 -70 -108 C-82 -92 -62 -56 -36 -30Z', F.gra) + fl('M-20 -46 C-30 -74 -50 -96 -64 -96 C-68 -84 -52 -58 -34 -42Z', F.rosa) + sh('M-14 -46 L-12 -66 L0 -56 L10 -70 L18 -44Z', INK, 6);
const asnan_skriar = golvet + at(-6, 14, .96, djur(F.gra, { bak: ror('M48 158 C22 156 24 190 26 208', F.gra, 7) + sh('M26 200 Q8 222 20 242 Q42 232 34 202Z', INK, 6), kropp: 'M40 184 C38 148 70 138 116 142 C140 140 148 116 152 88 L206 84 C206 120 216 150 214 186 C214 222 182 230 128 230 C74 230 42 220 40 184Z', ben: [52, 156], bort: [90, 182], w: 32, y: 272, hov: INK, monster: st('M112 142 Q120 164 112 188', INK, 9), hx: 186, hy: 86, h: asnaP.replace(/$/, '') }).replace('translate(186 86) rotate(0)', 'translate(186 92) rotate(-34)'))
  + ljud(262, 56, -28, .62);

const farS = sh('M-46 8 C-54 -30 -30 -50 0 -46 C28 -44 48 -36 74 -30 Q98 -24 94 0 Q90 24 68 28 L30 34 C4 52 -40 48 -46 8Z', F.ljus) + st('M92 -4 Q78 12 56 8', INK, 6) + el(86, -20, 9, 7, INK, 0) + oga(26, -18) + sh('M-20 -12 C-40 -10 -56 12 -50 32 C-30 34 -10 18 -6 0Z', F.ljus) + sh(ull(-16, -44, 34, 20, 9, 14), VIT);
const tugga = (x, y) => `M${x - 12} ${y - 10} l-10 18 M${x} ${y - 6} l0 22 M${x + 12} ${y - 10} l12 16`;
const faret_betar = grasplan(250) + at(-8, 4, 1, djur(F.tra, { bak: ci(34, 154, 17, VIT), kropp: ull(120, 166, 84, 50, 13, 23), kc: VIT, ben: [58, 144], bort: [92, 174], w: 28, y: 264, hov: F.brun, hh: 16, hx: 0, hy: 0, h: '', monster: st('M72 154 q12 14 24 0 M100 184 q12 14 24 0 M66 190 q10 10 18 2 M112 142 q10 12 20 2', INK, 6) }))
  + st(tugga(258, 250), INK, 18) + st(tugga(258, 250), F.tall, 8) + at(214, 192, 1.02, farS, 46) + stra([[210, 284, 34, -6, F.tall], [290, 280, 40, 0, F.tall], [276, 286, 32, 8, F.tall]]) + gras([[34, 280], [116, 282], [168, 284]]);

const hastS = (o) => sh('M-20 -44 L-26 -80 Q-6 -76 2 -48Z', F.bark) + sh('M-54 8 C-62 -32 -34 -56 0 -52 C36 -46 74 -20 98 0 C118 18 108 48 86 48 L36 40 C0 62 -46 50 -54 8Z', F.bark) + fl('M74 -14 C92 -2 104 8 106 18 Q108 44 86 44 L66 41 C54 22 58 0 74 -14Z', F.ljus) + st('M74 -17 C58 -2 54 22 66 44', INK, 6) + el(94, 10, 5, 6, INK, 0) + st('M102 28 Q90 34 78 30', INK, 6) + o + sh('M4 -44 L4 -82 Q24 -74 26 -42Z', F.bark);
const hastben = (p) => hel(F.bark, slang(p)) + hov(p, INK, 17);
const hasten_sover = K.mane(56, 58, 1) + sh('M6 262 C4 234 36 226 62 232 C110 218 200 218 240 230 C280 226 298 242 294 264 C288 290 220 292 150 292 C80 292 10 290 6 262Z', F.sol) + st('M22 254 L50 244 M36 278 L74 270 M150 286 L186 278 M224 284 L262 276', INK, 6)
  + ror('M36 206 C10 208 10 236 22 252', F.brun, 22) + hel(F.bark, 'M28 206 C28 156 70 136 116 140 C156 142 168 130 184 104 L236 130 C226 166 216 206 200 236 C160 256 84 256 52 246 C34 240 28 226 28 206Z') + hastben([[66, 222, 27], [122, 244, 15], [86, 262, 11], [66, 264, 10]]) + hastben([[176, 214, 21], [148, 250, 14], [184, 266, 11], [204, 268, 10]]) + fl(rund(66, 218, 26) + ' ' + rund(178, 208, 20), F.bark) + st('M50 194 C72 178 102 190 104 216', INK, 7)
  + at(206, 152, 1, hastS(blund(14, -16, 14)), 44) + sh('M200 76 C172 70 146 92 142 122 C140 144 134 156 128 168 C150 180 172 168 180 146 C186 128 188 112 200 104 Q218 108 226 98 Q222 78 200 76Z', F.brun);

const lammP = fran(D30.lamm.slice(D30.lamm.lastIndexOf('<g transform="translate(98 90)')), '<g').replace(/^<g[^>]*>/, '');
const lammet_diar = golv(284) + at(-8, 0, 1, [88, 206].map((x) => hel(F.tra, lem(x, 150, 28, 278)) + st(`M${x} 262 H${x + 28}`, INK, 6) + `<path d="M${x} 262 H${x + 28} V265 q0 13 -13 13 H${x + 13} q-13 0 -13 -13Z" fill="${F.brun}"/>`).join('')
  + sh('M96 152 C86 184 102 200 126 200 C152 200 164 184 154 152Z', F.rosa, 7) + st('M112 196 V214 M142 196 V216', INK, 20) + st('M112 196 V214 M142 196 V216', F.ros, 8)
  + [50, 234].map((x) => hel(F.tra, lem(x, 140, 32, 284)) + `<path d="M${x} 266 H${x + 32} V271 q0 13 -13 13 H${x + 13} q-13 0 -13 -13Z" fill="${F.brun}"/>` + st(`M${x} 266 H${x + 32}`, INK, 6)).join('') + ci(28, 96, 18, VIT) + sh(ull(148, 110, 116, 52, 17, 24), VIT) + st('M84 92 q12 14 24 0 M128 124 q12 14 24 0 M70 126 q12 14 24 0 M150 84 q12 14 24 0', INK, 6) + at(234, 76, .86, del(D30.far_djur, '200 110').replace(/$/, ''))) + `<g transform="translate(286 136) scale(-.56 .56)">${linje(djur(F.tra, { bak: ci(38, 150, 16, VIT), kropp: ull(116, 174, 72, 42, 12, 21), kc: VIT, ben: [64, 140], bort: [96, 166], w: 28, y: 262, hov: F.brun, hh: 16, hx: 212, hy: 144, h: at(0, 0, 1.24, farS, -38), monster: st('M76 168 q10 12 20 0 M104 192 q10 12 20 0', INK, 6) }), 1.6)}</g>`;

const koP = sh('M-14 -44 C-40 -52 -46 -76 -34 -92 C-28 -76 -12 -70 4 -58Z', F.gradde) + sh('M-54 6 C-62 -36 -34 -60 2 -54 C32 -50 48 -40 66 -36 C98 -40 114 -20 108 -2 Q106 30 80 34 L24 40 C2 56 -48 48 -54 6Z', VIT) + fl('M-50 4 C-56 -32 -32 -54 0 -50 C24 -46 38 -40 44 -34 C48 -8 24 10 2 8 C-20 10 -34 24 -40 26 Q-48 18 -50 4Z', INK) + fl('M66 -32 C92 -36 108 -20 104 -4 Q102 26 80 30 L66 31 C52 -4 54 -22 66 -32Z', F.rosa) + st('M66 -34 C52 -14 54 14 66 34', INK, 6) + el(94, -18, 6, 7, INK, 0) + st('M104 10 Q92 20 76 16', INK, 6);
const kohoger = ci(20, -20, 18, VIT, 0) + oga(21, -20) + sh('M-34 -22 C-62 -44 -86 -34 -84 -16 C-78 2 -56 4 -36 -4Z', INK) + sh('M-20 -50 Q-14 -72 8 -76 Q4 -66 12 -64 Q24 -66 28 -62 Q18 -56 22 -46 Q0 -38 -20 -50Z', VIT, 7);
const tunga = 'M74 26 C96 20 112 34 130 40 C150 46 156 66 140 70 C118 72 106 56 84 48 C74 44 68 36 74 26Z';
const KALV = D30.kalv.slice(D30.kalv.lastIndexOf('<g transform="translate(92 90)')), kalven = fran(KALV, '<g').replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '');
const kon_slickar_kalven = golv(286) + st('M34 150 C14 160 18 196 20 216', INK, 15) + sh('M20 208 Q8 226 18 240 Q34 232 28 212Z', INK, 6) + [66, 160].map((x) => hel(VIT, lem(x, 200, 30, 282)) + `<path d="${lem(x, 262, 30, 282)}" fill="${F.brun}"/>`).join('')
  + sh('M84 214 Q86 238 102 238 Q120 238 122 214Z', F.rosa, 7) + hel(VIT, 'M28 176 C28 136 60 124 110 126 C126 126 130 104 132 78 L186 84 C188 120 206 150 202 184 C200 218 168 224 114 224 C60 224 28 216 28 176Z', lem(38, 190, 32, 282), lem(134, 190, 32, 282)) + `<path d="${lem(38, 262, 32, 282)}${lem(134, 262, 32, 282)}" fill="${F.brun}"/>`
  + fl('M36 160 C42 138 64 130 92 130 C98 156 82 172 58 176 C44 178 34 172 36 160Z M118 176 C136 160 162 170 160 188 C154 206 124 204 118 176Z', INK) + zoom(124, 108, .68, blunda(kalven, 14)) + zoom(152, 78, .84, sh(tunga, F.ros, 7) + koP + kohoger, 24);

const alla = { grisen_ater, kaninen_sover, marsvinet_ater, folet_reser_sig, kattungen_leker, valpen_leker, valparna_sover, hunden_springer, hunden_ligger_pa_rygg, hunden_drar_sladen, hunden_luktar_pa_blomman, hunden_ylar, katten_ater, katten_fangar_en_fisk, katten_gommer_sig, papegojan_flyger, guldfisken_simmar, undulaten_sitter_pa_fingret, ankungarna_gar_pa_rad, gasen_vaser, asnan_skriar, faret_betar, hasten_sover, lammet_diar, kon_slickar_kalven };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { grisen_ater: [15, -8, .92], valparna_sover: [6, -6, .95], kon_slickar_kalven: [4, 12, .88], folet_reser_sig: [4, 5, .97], katten_gommer_sig: [0, 0, .97], undulaten_sitter_pa_fingret: [-4, 4, .98], lammet_diar: [6, 2, .95], katten_ater: [9, 0, .97], gasen_vaser: [6, 0, .95], faret_betar: [3, -12, .97], kaninen_sover: [17, 5, .93], kattungen_leker: [22, 4, .92], hunden_springer: [16, 0, .92], hunden_ligger_pa_rygg: [10, 0, .94], hunden_drar_sladen: [6, 4, .86], hunden_luktar_pa_blomman: [10, -12, .95], hasten_sover: [16, 4, .94] };
export const B = lagg(alla, plats);
