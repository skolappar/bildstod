// Small animals in short sentences: who, does what or where. The animal of the bank, and the one thing the sentence names beside it.
import * as K from './kit.mjs';
import { blek } from './delar.mjs';
import { hel, ogon, kind, glad, slang, gras, lov, vitoga } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D55 } from './55-djur4.mjs';
import { B as D73 } from './73-djur6.mjs';
import { B as D132 } from './132-djur8.mjs';
import { B as D142 } from './142-djur9.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, gap, prick, kula, streck } from './207-djurgor1.mjs';
import { del, himmel, mark, vag, stra, plask, blott, grasplan, lagg } from './237-djurgor3.mjs';
import { inre, fran, vatten, yta, linje, lemmar } from './269-djurgor8.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', golvet = golv(282);
const strack = (d, c = INK, w = 7, m = '1 17') => st(d, c, w).replace('/>', ` stroke-dasharray="${m}"/>`); // the way it came, dot by dot
const glans = (x, y, r) => sh(`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`, F.sol, 5);

// ---- with wings and many legs
const nyckelpigan_pa_fingret = (p) => { const f = 'M136 244 V116', k = 'M174 204 V230 M203 208 V230 M229 216 V232', tum = 'M128 262 C146 240 172 238 206 246';
  return ror('M176 330 V304', p.shirt, 74) + st(f, INK, 50) + st(k, INK, 46) + hel(p.skin, 'M116 222 H244 V244 Q240 284 204 290 H156 Q120 284 116 244Z') + st(f, p.skin, 34) + st(k, p.skin, 30) + fl('M116 222 H244 V244 H116Z', p.skin)
    + st('M188 200 V226 M216 208 V228', INK, 6) + st(tum, INK, 42) + st(tum, p.skin, 28) + fl('M116 250 Q124 250 134 262 L150 278 H128Z', p.skin) + zoom(136 - 150 * .55, 82 - 150 * .55, .55, D7.nyckelpiga); };

const VINGAR = 'M120 118 C70 100 56 40 92 24 C128 14 152 66 146 112Z M148 112 C142 62 162 14 188 24 C214 38 192 100 166 120Z', BI = inre(D30.bi);
const biet_surrar = strack('M12 196 C20 270 64 296 96 272 C120 252 96 218 72 232 C46 250 74 290 120 276', INK, 8)
  + at(58, 26, .8, [-24, 22].map((v) => at(146, 116, 1, at(-146, -116, 1, fl(VINGAR, F.is, .7) + st(VINGAR, F.gra, 5)), v)).join('') + BI) + streck('M92 40 Q80 54 78 74 M68 26 Q52 46 50 74 M250 26 Q264 38 268 56 M264 10 Q284 26 290 50');

const blomman = (x, y, h, c) => ror(`M${x} ${y} V${y - h}`, F.blad, 4) + [0, 72, 144, 216, 288].map((v) => at(x, y - h, 1, el(0, -11, 7, 9, c, 5), v)).join('') + ci(x, y - h, 6, F.sol, 5);
const fjarilen_flyger = tavla('o22fj', himmel() + K.moln(64, 62, .72) + mark(238, F.blad, 14) + gras([[46, 276], [196, 284], [274, 272]]), blomman(92, 276, 44, F.ros) + blomman(236, 280, 40, F.lila)
  + strack('M22 206 C30 150 84 134 92 172 C96 206 48 212 52 176 C56 146 90 132 116 134') + at(188, 124, 1, zoom(-150 * .68, -150 * .68, .68, D7.fjaril), 20) + streck('M256 42 Q270 56 274 76 M112 78 Q106 92 108 108'));

const larvkula = [[42, 222, 24], [68, 194, 27], [104, 172, 30], [144, 170, 31], [180, 188, 30], [204, 214, 28]];
const larven_kryper = ror('M20 262 C90 256 190 268 280 258', F.brun, 24) + lov(262, 248, -50, 1) + lov(56, 262, 60, .7)
  + [[30, 244], [52, 244], [178, 244], [200, 246], [224, 244]].map(([x, y]) => ror(`M${x} ${y - 30} V${y}`, F.sol, 8)).join('') + larvkula.map(([x, y, r], i) => ci(x, y, r, i % 2 ? F.sol : F.blad) + ci(x, y + 2, 7, i % 2 ? F.blad : F.sol, 0)).join('')
  + st('M214 122 C208 100 198 90 186 88 M246 120 C250 100 262 92 274 92', INK, 7) + ci(186, 87, 7, INK, 0) + ci(275, 91, 7, INK, 0) + ci(232, 172, 50, F.blad) + ogon(236, 164, 20, 1) + kind(236, 188, 32) + glad(237, 186, 12) + streck('M92 122 Q116 108 144 114 M34 176 Q44 156 62 142');

const mini = (x, y, s, d = 1) => at(x, y, 1, `<g transform="scale(${d * s} ${s}) translate(-150 -160)">${linje(D7.myra, .5 / s)}</g>`);
const STACK = 'M8 272 C34 226 48 158 84 96 Q150 -30 216 96 C252 158 266 226 292 272 Q292 284 280 284 H20 Q8 284 8 272Z';
const myrorna_i_stacken = sh(STACK, F.bark) + st('M126 44 l20 10 M170 46 l-16 18 M92 104 l-10 24 M212 104 l10 22 M66 168 l-12 22 M236 164 l12 24 M36 236 l22 -10 M262 230 l-20 -10 M34 262 l24 4 M268 262 l-24 4 M134 262 l28 6 M192 270 l22 -6 M90 270 l22 -4 M112 72 l14 -8 M190 78 l-12 -10', F.ljus, 6) + st('M150 28 l4 22 M104 86 l6 18 M198 92 l-8 16 M76 142 l18 -6 M226 140 l-16 -8 M52 206 l18 4 M250 204 l-18 2 M150 256 l-20 -4', F.brun, 6)
  + (() => { const g = 'M150 122 C150 160 118 170 92 212 M152 122 C152 164 186 170 210 212'; return st(g, INK, 42); })() + el(150, 114, 60, 41, INK, 0) + el(86, 218, 62, 42, INK, 0) + el(214, 218, 62, 42, INK, 0) + st('M150 122 C150 160 118 170 92 212 M152 122 C152 164 186 170 210 212', F.gradde, 28) + el(150, 114, 53, 34, F.gradde, 0) + el(86, 218, 55, 35, F.gradde, 0) + el(214, 218, 55, 35, F.gradde, 0)
  + mini(150, 117, .37) + mini(86, 222, .37) + mini(214, 222, .37, -1) + mini(252, 150, .3, -1).replace('scale(', 'rotate(60) scale(');

const BEN8 = 'M118 130 Q74 92 60 112 Q44 134 24 176 M108 150 Q58 134 48 160 Q38 190 30 222 M112 176 Q74 176 66 200 Q58 228 58 262 M126 198 Q100 212 96 232 Q92 252 98 278';
const spinben = st(BEN8, INK, 10) + K.spegla(st(BEN8, INK, 10)), spinkropp = fran(D7.spindel, '<path d="M150 74');
const spindeln_i_taket = tavla('o22tak', himmel(F.gradde) + st('M40 60 V300 M90 60 V300 M140 60 V300 M190 60 V300 M240 60 V300 M290 60 V300', F.rosa, 10) + fl('M0 0 H300 V46 H0Z', VIT) + rr(-10, 46, 320, 18, 4, F.tra, 7) + fl('M0 268 H300 V300 H0Z', F.tra) + st('M0 266 H300', INK, 8),
  st('M244 64 V128', INK, 7) + ci(244, 178, 15, F.sol, 7) + sh('M224 126 H264 L286 176 H202Z', F.sjo) + at(112, 156, .74, `<g transform="rotate(180) translate(-150 -146)">${linje(spinben, 1.2)}</g><g transform="translate(-150 -146)">${linje(spinkropp, 1.2)}</g>`));
const spindeln_hanger_i_en_trad = ror('M8 34 C90 16 200 44 292 22', F.brun, 16) + lov(60, 34, 60, 1.1) + lov(232, 34, 110, 1) + lov(270, 24, 40, .8) + st('M150 38 V160', INK, 6) + at(150, 200, .72, `<g transform="translate(-150 -146)">${linje(spinben + spinkropp, 1.2)}</g>`) + streck('M34 172 Q22 200 30 228 M266 172 Q278 200 270 228');

const flugan_pa_maten = K.tallrikupp(150, 150, 140)
  + sh('M64 138 C48 116 58 78 92 76 C112 56 190 56 210 76 C246 78 254 118 236 138 V218 Q236 240 214 240 H86 Q64 240 64 218Z', F.bark) + fl('M78 136 C62 114 72 92 98 90 C118 72 184 72 202 90 C230 92 238 116 222 136 V214 Q222 226 210 226 H90 Q78 226 78 214Z', F.ljus) + sh('M84 104 H222 V206 H84Z', F.sol, 7) + kula([[104, 126, 9], [206, 188, 10], [202, 122, 7], [100, 186, 8]], F.orange, 5)
  + at(152, 154, 1, zoom(-150 * .5, -150 * .5, .5, inre(D55.fluga)), 14);

const trollslandan_over_vattnet = tavla('o22tr', himmel() + K.moln(58, 46, .55) + fl('M-4 190 H304 V304 H-4Z', F.sjo) + st('M-4 190 H304', INK, 7) + el(150, 232, 92, 13, F.is, 0) + vag(24, 222) + vag(232, 212) + vag(30, 274) + vag(150, 282), strack('M22 178 C22 152 34 142 52 132') + at(166, 108, 1, zoom(-150 * .72, -150 * .72, .72, inre(D55.trollslanda)), 74)
  + sh('M196 262 C196 244 282 244 282 262 C282 280 196 280 196 262Z', F.tall, 7) + [[-24, -22], [24, 22], [0, 0]].map(([v, d]) => at(238 + d * .7, 246, 1, el(0, -12, 10, 17, F.ros, 6), v)).join(''));

const spar = (x, y) => st(`M${x} ${y} l7 -6`, F.brun, 7);
const skalbaggen_kryper = tavla('o22sk', himmel(F.ljus) + gras([[40, 60], [262, 268], [98, 34], [272, 230]]) + kula([[34, 150, 11], [150, 272, 9]], F.gra, 6) + [[22, 262], [46, 240], [70, 216], [94, 194]].map(([x, y]) => spar(x, y) + spar(x + 30, y + 26)).join(''),
  at(180, 124, 1, zoom(-150 * .78, -150 * .78, .78, D55.skalbagge), 48) + streck('M98 104 L84 96 M196 226 L204 242 M116 78 L106 64'));

const paddan_pa_vagen = tavla('o22pa', himmel(F.blad) + fl('M-4 -4 H304 V50 H-4Z', F.is) + K.gran(38, 66, .46) + K.gran(264, 66, .46) + st('M-4 52 H118 M182 52 H304', INK, 7) + sh('M118 52 H182 L334 310 H-34Z', F.gra) + sh('M146 64 H154 L156 88 H144Z M142 108 H158 L164 150 H136Z', VIT, 5) + sh('M130 268 H170 L176 306 H124Z', VIT, 5),
  at(150, 178, .7, linje(at(-150, -174, 1, D55.padda.replace(K.golv(280), '')), 1.2)));

// ---- wet and dry skin
const yngel = (x, y, s, r, d = 1) => at(x, y, 1, `<g transform="scale(${d * s} ${s})">` + linje(sh(slang([[-10, 0, 25], [-46, -4, 24], [-88, 8, 17], [-128, -4, 7], [-146, -12, 2]]), F.tra) + fl(slang([[-10, 0, 14], [-46, -4, 12], [-88, 8, 7], [-126, -3, 2]]), F.brun) + sh('M-34 0 C-34 -34 -4 -44 20 -40 C48 -36 58 -16 58 2 C58 24 44 40 18 42 C-8 44 -34 30 -34 0Z', F.brun), .84 / s) + vitoga(24, -8, .95) + st('M36 18 Q46 22 52 12', F.tra, 7) + '</g>', r);
const kavel = (x, y, h, v) => at(x, y, 1, ror(`M0 0 V${-h - 22}`, F.tall, 5) + rr(-12, -h, 24, 52, 12, F.brun, 7), v), strat = (x, y, h, v, c = F.blad) => at(x, y, 1, sh(`M-7 0 Q-6 ${-h * .6} 0 ${-h} Q7 ${-h * .6} 7 0Z`, c, 6), v);
const grodynglen_simmar = tavla('o22yn', himmel() + vatten(98) + fl('M-4 282 Q80 266 160 280 T304 274 V304 H-4Z', F.ljus) + st('M-4 282 Q80 266 160 280 T304 274', INK, 7) + sh('M196 112 C206 84 250 74 310 74 V170 C280 166 266 140 236 134 C216 130 200 124 196 112Z', '#cfe3bd', 7).replaceAll(INK, '#a69e98') + at(204, 20, .3, linje(blek(D7.groda), 2.4))
  + kavel(38, 276, 188, -3) + strat(20, 276, 150, -8, F.tall) + strat(62, 278, 130, 9) + yngel(150, 130, .58, 6) + yngel(250, 172, .58, -6) + yngel(134, 194, .58, -4) + yngel(244, 236, .58, 5) + yngel(128, 254, .5, 4));

const ormen_i_graset = grasplan(214) + stra([[26, 232, 150, -10, F.tall], [66, 226, 118, 10], [104, 222, 142, -6, F.tall], [146, 222, 96, 8], [274, 226, 130, 12, F.tall]])
  + hel(F.blad, slang([[30, 250, 4], [56, 224, 10], [84, 208, 15], [112, 226, 18], [140, 250, 19], [172, 238, 20], [190, 204, 21], [196, 166, 21], [212, 126, 21]])) + [[70, 214, -40], [98, 216, 40], [126, 240, 45], [156, 248, -20], [184, 220, -62], [194, 184, -84], [201, 150, -72]].map(([x, y, v], i) => at(x, y, 1, fl(`M-7 ${-[14, 17, 19, 20, 21, 21, 21][i]} H7 V${[14, 17, 19, 20, 21, 21, 21][i]} H-7Z`, F.sol), v)).join('')
  + at(8, 26, 1, sh('M208 30 C246 30 268 52 266 80 C264 108 240 124 208 124 C176 124 152 108 150 80 C148 52 170 30 208 30Z', F.blad) + ogon(208, 74, 28) + kind(208, 97, 38) + glad(208, 96, 18) + st('M208 107 V126 M208 126 L199 137 M208 126 L217 137', INK, 13) + st('M208 107 V126 M208 126 L199 137 M208 126 L217 137', F.rod, 6))
  + stra([[20, 288, 84, 8], [50, 288, 70, -8, F.tall], [86, 288, 86, 10], [118, 288, 48, -6, F.tall], [150, 288, 66, 8], [188, 288, 78, -10, F.tall], [226, 288, 92, 10], [258, 288, 74, -8, F.tall], [282, 288, 100, 6]]);

const odlefot = (x, y, v) => at(x, y, 1, st('M0 0 L18 -12 M0 0 H22 M0 0 L18 12', INK, 16) + st('M0 0 L18 -12 M0 0 H22 M0 0 L18 12', F.blad, 5), v);
const odlan_pa_stenen = gras([[24, 262], [282, 250], [22, 70]]) + sh('M20 170 C10 110 48 40 118 30 C190 12 270 40 284 118 C298 190 268 268 180 276 C96 286 30 252 20 170Z', F.gra) + st('M52 118 Q58 92 76 78 M236 226 Q250 212 256 192 M190 252 Q206 252 218 244', INK, 6) + st('M96 58 Q116 48 138 46', F.stal, 8)
  + ror('M186 128 L228 142 L238 166', F.blad, 12) + ror('M166 112 L142 82 L118 84', F.blad, 12) + ror('M138 190 L178 202 L184 224', F.blad, 12) + ror('M116 170 L80 158 L64 176', F.blad, 12) + odlefot(240, 168, 70) + odlefot(116, 84, 190) + odlefot(185, 226, 80) + odlefot(62, 178, 130)
  + hel(F.blad, slang([[206, 92, 20], [178, 118, 23], [150, 150, 28], [126, 182, 23], [108, 212, 14], [100, 240, 10], [118, 258, 7], [142, 248, 4]]), 'M186 98 C178 74 196 46 226 40 C246 36 262 50 260 70 C254 100 232 122 208 120 C196 118 190 110 186 98Z') + prick([[184, 118], [166, 130], [162, 152], [144, 148], [140, 172], [126, 178], [120, 198], [106, 212], [150, 132]], F.tall)
  + vitoga(204, 76, .8) + vitoga(236, 94, .8).replace('cy="94"', 'cy="94"') + ci(240, 54, 3, INK, 0) + ci(250, 62, 3, INK, 0) + st('M52 200 l16 14 l18 -4 M206 262 l10 -14', INK, 5);

// ---- night, wood and field
const fladderhuvud = del(D55.fladdermus, '150 112').replace(/<ellipse cx="-24" cy="-2" rx="18"[\s\S]*?(?=<path d="M-22 24)/, st('M-36 -2 Q-24 10 -12 -2 M12 -2 Q24 10 36 -2', VIT, 7) + kind(0, 16, 44));
const VINGE1 = 'M150 52 C118 34 84 60 78 104 C74 142 96 172 152 178 C184 152 186 90 150 52Z';
const fladdermusen_sover = tavla('o22fl', himmel(F.natt) + K.mane(56, 206, 1.25) + prick([[36, 96], [262, 118], [246, 236], [268, 180], [100, 270], [222, 272]], VIT, 4.5) + ror('M-10 40 C80 24 210 48 310 30', F.brun, 22) + lov(40, 48, 60, 1.1) + lov(262, 46, 110, 1.1),
  at(18, 4, .92, ror('M136 60 V34 M164 60 V34', F.natt, 7) + at(150, 204, 1, fladderhuvud, 180) + sh(VINGE1, F.lila) + K.spegla(sh(VINGE1, F.lila)) + st('M142 58 C112 80 100 116 108 158 M158 58 C188 80 200 116 192 158 M150 56 C128 88 124 134 142 172', INK, 6)));

const IG = inre(D30.igelkott), IGTAGG = IG.slice(IG.lastIndexOf('<path', IG.indexOf('C196 146 190 168')));
const igelkotten_gar_i_graset = grasplan(232) + stra([[24, 246, 150, -8, F.tall], [58, 240, 180, 8], [150, 238, 200, -8, F.tall], [214, 240, 160, 12], [280, 244, 170, -4, F.tall]])
  + at(14, -4, .96, lemmar(F.ljus, [[96, 224, 17], [112, 250, 14], [122, 262, 12]]) + lemmar(F.ljus, [[172, 224, 16], [156, 250, 14], [146, 262, 12]]) + hel(F.ljus, 'M60 200 H164 C178 160 214 146 238 166 C254 180 260 192 272 198 C288 204 290 218 282 226 C262 246 226 244 196 244 H76 C58 240 54 220 60 200Z', slang([[78, 222, 18], [62, 250, 15], [48, 264, 13]]), slang([[184, 224, 18], [204, 250, 15], [216, 264, 13]])) + IGTAGG)
  + stra([[18, 290, 66, 8], [92, 290, 44, -6, F.tall], [124, 290, 52, 8], [160, 290, 40, -4], [246, 290, 46, -8, F.tall], [276, 290, 72, 6]]);

const EKORRE = inre(D30.ekorre).replace(/<path d="M182 210[^>]*\/><path d="M176 208[^>]*\/><path d="M202 190[^>]*\/>/, '');
const ekorren_pa_grenen = sh('M246 6 C254 90 252 200 240 294 H294 V6Z', F.bark) + st('M274 30 V84 M270 214 V262 M280 130 V168', INK, 6) + ror('M250 236 C190 262 90 256 16 262', F.bark, 24) + fl('M240 226 L262 214 V262 L240 250Z', F.bark) + lov(34, 250, 230, 1) + lov(62, 246, 200, .8) + lov(216, 236, -70, 1) + at(-2, 16, .84, EKORRE);

const SKATA = fran(D30.skata, '<path d="M118 160 C76'), KRAKA = fran(D30.kraka, '<path d="M66 176 L10 206');
const fot = (x, y, c, l = 34) => ror(`M${x} ${y - l} V${y - 8}`, c, 5) + st(`M${x - 18} ${y} L${x} ${y - 10} L${x + 18} ${y}`, INK, 17) + st(`M${x - 18} ${y} L${x} ${y - 10} L${x + 18} ${y}`, c, 5);
const skatan_bar_en_blankande_sak = golvet + fot(118, 278, F.gra, 46) + fot(150, 278, F.gra, 46) + st('M239 96 a27 27 0 1 0 .1 0', INK, 23) + st('M239 96 a27 27 0 1 0 .1 0', F.sol, 9) + zoom(-8, 40, .84, SKATA) + sh('M217 158 H261 L268 170 L239 200 L210 170Z', F.is, 7) + st('M213 170 H265 M230 160 L239 196 L248 160', INK, 4) + glans(278, 72, 18) + glans(280, 206, 16);

const masvinge = (c) => sh('M136 146 C128 108 96 52 28 10 C16 46 28 112 92 158Z', c) + fl('M28 10 C16 34 22 60 34 86 L70 48 C58 34 44 20 28 10Z', INK) + st('M136 146 C128 108 96 52 28 10 C16 46 28 112 92 158 M62 56 C64 90 82 120 108 142', INK, 7);
const MASK = fran(D30.mas, '<path d="M66 120 L12 128').replace(/<path d="M42 116 C86[^>]*\/><path d="M98 126[^>]*\/>/, '');
const masen_flyger = tavla('o22ma', himmel() + K.moln(238, 52, .62) + vatten(232) + vag(40, 262) + vag(210, 268) + vag(120, 284, F.is, 1), at(84, 4, .94, linje(masvinge(F.stal), 1.05), 14) + at(24, 74, .88, ror('M96 158 L50 166 M112 164 L68 176', F.sol, 5) + MASK) + at(22, 26, 1.04, masvinge(F.gra), 4) + streck('M30 112 H56 M24 136 H44'));

const krakan_kraxar = sh('M88 214 H178 V292 H88Z', F.bark) + el(133, 214, 45, 13, F.ljus) + st('M112 246 V280 M146 240 V268', INK, 6) + fot(118, 216, F.gra, 40) + fot(150, 216, F.gra, 40) + at(4, -4, .84, KRAKA.replace(/<path d="M238 58 C262[^>]*\/><path d="M246 80[^>]*\/>/, gap('M242 66 L286 52 L276 110 L240 104Z').replace('stroke-width="7"', 'stroke-width="0"') + sh('M238 52 C262 36 288 38 304 48 Q282 66 250 80Z', INK, 5) + sh('M248 84 Q270 98 284 118 Q258 118 238 102Z', INK, 5)))
  + st('M266 34 L276 20 L280 34 L294 16 M272 66 L282 56 L284 70 L296 62 M258 104 L270 100 L272 114 L286 110', INK, 7);

const AND = (() => { const s = inre(D142.grasand); return s.slice(s.indexOf('<path d="M34 150 C10 146'), s.lastIndexOf('<path', s.indexOf('q22 -20 44.7 0'))); })();
const simfot = (x, y, r) => at(x, y, 1, sh('M-6 -28 L-6 0 L-26 18 Q-8 24 0 18 Q10 24 26 16 L6 0 V-28Z', F.rav, 7), r);
const anden_simmar = tavla('o22an', himmel() + mark(120, F.blad, 8) + fl('M-4 150 H304 V304 H-4Z', F.sjo) + st('M-4 150 H304', INK, 7) + simfot(102, 254, 34) + simfot(158, 256, -30) + at(26, 0, .94, AND) + fl(yta(206) + 'V260 H-4Z', F.sjo, .62) + st(yta(206), INK, 7) + st('M18 232 H56 M10 254 H40', F.is, 7) + vag(214, 240) + vag(236, 268, F.is, 1));

const SPARV = inre(D132.grasparv), sparv = SPARV.slice(SPARV.indexOf('<path d="M62 170')).replace(/<path d="M70 180 C96[^>]*\/><path d="M94 180[^>]*\/><path d="M88 164[^>]*\/>/, '');
const sparven_badar = golvet + el(150, 246, 142, 38, F.sjo) + at(12, 24, .88, sh('M78 176 L16 196 L12 222 L42 224 L104 208Z', F.brun) + sparv) + at(12, 36, .92, sh('M112 178 C80 152 52 112 56 60 C100 66 158 104 178 158 C170 186 136 194 112 178Z', F.bark) + st('M80 90 C92 122 114 146 138 162 M112 96 C120 122 136 142 152 152', INK, 7))
  + fl('M50 226 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V258 Q150 284 50 258Z', F.sjo) + st('M50 226 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0', INK, 7) + plask(38, 238, .8) + plask(252, 238, .8) + vag(112, 260, F.is, 3) + blott([[30, 158, 1.1], [44, 96, .9], [18, 60, .8], [270, 164, 1.1], [276, 60, .9], [120, 28, .9]]);

const HACK = (() => { const s = inre(D30.hackspett).replace(/<g [^>]*>(?:(?!<\/g>).)*<\/g>/g, ''); return s.slice(s.indexOf('<path d="M104 210 L66')); })();
const hackspetten_i_tradet = golvet + sh('M150 120 C160 180 156 240 140 282 H238 C222 240 220 180 228 120Z', F.bark) + st('M204 150 V196 M186 232 V266 M212 226 V252', INK, 6) + sh('M150 134 C112 150 66 138 62 104 C22 100 14 50 50 42 C58 6 112 -4 138 18 C160 -4 214 0 226 28 C270 22 296 58 278 88 C292 122 256 148 226 132 C204 146 172 148 150 134Z', F.tall) + st('M84 62 q12 12 24 0 M150 50 q12 12 24 0 M214 76 q12 12 24 0 M112 104 q12 12 24 0 M180 104 q12 12 24 0', F.blad, 7)
  + zoom(44, 98, .6, el(222, 100, 17, 21, INK, 0) + HACK);

// ---- water
// seen from above, red-brown, one claw open and the other shut round the toe of a boot
const kraftan_nyper = (() => { const led = 'M-30 -6 Q-62 -20 -78 -2 M-32 12 Q-66 6 -80 26 M-28 30 Q-58 32 -68 54', ben = st(led, INK, 17) + st(led, F.rav, 5), par = (i) => i + K.spegla(i, 0);
  const kropp = ror('M-20 -48 C-44 -56 -54 -70 -54 -88', F.rod, 12) + par(ben) + st('M-8 -76 C-14 -106 -26 -118 -30 -140 M8 -76 C14 -110 30 -124 48 -126', INK, 6) + [[104, 17], [88, 21], [71, 25], [54, 28]].map(([y, r]) => el(0, y, r, 13, F.rod, 7)).join('')
    + par(sh('M4 112 Q36 104 40 130 Q26 144 6 130Z', F.rod, 7)) + sh('M-12 112 H12 Q18 140 0 148 Q-18 140 -12 112Z', F.rod, 7) + sh('M0 -84 C22 -76 38 -44 38 -4 C38 30 24 48 0 48 C-24 48 -38 30 -38 -4 C-38 -44 -22 -76 0 -84Z', F.rod) + st('M-32 4 Q0 -14 32 4 M0 -4 V34', F.brun, 6) + [-17, 17].map((x) => ci(x, -56, 11, VIT, 6) + ci(x + 1, -58, 5.5, INK, 0) + ci(x - 1, -60, 2, VIT, 0)).join('') + st('M-10 -30 Q0 -22 10 -30', INK, 6);
  const klo = sh('M0 8 C-30 0 -36 -40 -23 -74 Q-11 -80 -9 -64 L-3 -34 L9 -62 Q13 -78 25 -70 C36 -40 28 0 0 8Z', F.rod);
  const stovel = sh('M232 -10 V60 H280 V-10Z', F.natt) + sh('M222 40 H288 V240 H172 Q154 236 158 218 Q170 200 200 192 Q222 184 222 156Z', F.sjo) + rr(214, 34, 80, 24, 9, F.sol) + sh('M154 236 H290 V262 H172 Q152 258 154 236Z', F.natt) + st('M242 80 V136', VIT, 9);
  return sh('M8 268 Q80 254 150 262 T292 258 V276 Q292 290 278 290 H22 Q8 290 8 276Z', F.ljus) + stovel + at(76, 168, .74, kropp, 20) + ror('M107 158 Q132 158 138 186', F.rod, 10) + at(61, 94, .86, klo, 2)
    + at(134, 226, 1.25, sh('M-14 24 C-30 6 -20 -24 8 -32 C32 -38 56 -32 64 -20 Q66 -10 54 -12 C36 -14 24 -8 20 4 C24 18 38 24 52 24 Q62 28 56 38 C36 48 4 46 -14 24Z', F.rod, 6.4)) + streck('M172 166 L166 146 M194 164 L196 144 M154 176 L142 162'); })();
const maneten_i_vattnet = tavla('o22mn', himmel() + vatten(56) + kula([[44, 120, 9], [60, 96, 6], [258, 214, 9], [246, 240, 6]], F.is, 5) + vag(26, 262) + vag(216, 270), at(36, 58, .76, inre(D55.manet)));

const alla = { nyckelpigan_pa_fingret, biet_surrar, fjarilen_flyger, larven_kryper, myrorna_i_stacken, spindeln_i_taket, spindeln_hanger_i_en_trad, flugan_pa_maten, trollslandan_over_vattnet, skalbaggen_kryper, paddan_pa_vagen, grodynglen_simmar, ormen_i_graset, odlan_pa_stenen, fladdermusen_sover, igelkotten_gar_i_graset, ekorren_pa_grenen, skatan_bar_en_blankande_sak, masen_flyger, krakan_kraxar, anden_simmar, sparven_badar, hackspetten_i_tradet, kraftan_nyper, maneten_i_vattnet };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { ekorren_pa_grenen: [15, 11, 0.931], hackspetten_i_tradet: [-1, 8, 0.996], krakan_kraxar: [-1, 0, 0.979], larven_kryper: [7, -27, 0.956], skatan_bar_en_blankande_sak: [14, -7, 0.934], sparven_badar: [13, 10, 0.946], spindeln_hanger_i_en_trad: [14, 12, 0.904], myrorna_i_stacken: [4, 4, .97] };
export const B = lagg(alla, plats);
