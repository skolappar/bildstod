// Sentences about what the wild animals do, the third file: the animal of the bank, in the middle of what it does.
import * as K from './kit.mjs';
import { apple } from './delar.mjs';
import { hel, djur, oga, slang, rund, gras, lov, ull } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D55 } from './55-djur4.mjs';
import { B as D72 } from './72-djur5.mjs';
import { B as D142 } from './142-djur9.mjs';
import { B as D236 } from './236-djur13.mjs';
import { B as D237 } from './237-djurgor3.mjs';
import { zoom } from './166-djurkropp.mjs';
import { RUTA, tavla, klipp, blund, prick, kula, streck } from './207-djurgor1.mjs';
import { del, fore, hov, moln, himmel, mark, vag, stra, grasplan, plask, lagg } from './237-djurgor3.mjs';
import { inre, vatten } from './252-djurgor5.mjs';
import { fran, blunda, lemmar } from './269-djurgor8.mjs';
const { F, INK, st, sh, fl, el, ci, ror, at, golv } = K, VIT = '#fff', golvet = golv(282);
const ur = (s, a, b) => s.slice(s.indexOf(a), s.indexOf(b)); // a piece of a drawing, from one path to another

// ---- the forest
const nalle = del(del(D142.bjornunge, '80 90'), '180 110');
const klon = (x, y, r) => at(x, y, 1, st('M7 -9 L16 -12 M9 0 H19 M7 9 L16 12', INK, 6), r);
const bjornungen_klattrar = grasplan(262) + sh('M206 6 C212 90 210 190 196 268 H272 C258 190 256 90 260 6Z', VIT) + st('M210 44 H224 M258 92 H244 M206 238 H222 M262 214 H248 M254 26 H244 M212 188 H222', INK, 8) + ror('M256 66 C272 62 280 50 282 38', VIT, 9) + lov(280, 46, -80, 1.1) + lov(276, 58, 20, .8) + ror('M212 62 C196 54 184 44 178 28', VIT, 9) + lov(180, 36, -150, 1.1)
  + at(32, -10, .86, ci(66, 226, 12, F.bark) + lemmar(F.bark, [[142, 158, 20], [176, 112, 15], [208, 88, 14]]) + klon(210, 86, -30) + hel(F.bark, slang([[110, 212, 42], [122, 180, 40], [134, 154, 34]]), rund(110, 212, 42), rund(134, 154, 34), slang([[122, 226, 27], [160, 244, 19], [200, 228, 15]]), rund(202, 227, 16), slang([[140, 166, 22], [178, 166, 16], [212, 148, 14]]), rund(214, 147, 15)) + klon(206, 224, -20) + klon(218, 144, -20) + st('M92 222 C100 198 134 200 140 220', INK, 6) + at(110, 116, .9, nalle, -6)) + streck('M100 246 V230 M126 252 V236 M152 246 V230');

const radjurP = ror('M-14 -28 L-30 -66 M-22 -46 L-2 -62', F.ljus, 6) + sh('M-14 -14 C-34 -44 -60 -48 -72 -36 C-68 -14 -44 4 -20 4Z', F.tra) + fl('M-24 -14 C-38 -32 -54 -38 -63 -32 C-58 -18 -42 -6 -26 -4Z', F.rosa) + sh('M-36 0 C-38 -30 -8 -42 16 -32 C40 -20 66 0 76 14 C82 30 68 40 52 36 C28 36 2 40 -16 30 C-28 22 -36 12 -36 0Z', F.tra) + fl('M58 6 C70 12 76 18 74 26 C70 36 56 34 44 32 C44 20 48 10 58 6Z', VIT) + ci(76, 16, 9, INK, 0) + st('M66 32 Q54 26 44 30', INK, 5) + oga(14, -8) + ror('M4 -32 L4 -72 M4 -52 L24 -64', F.ljus, 6);
const radjuret_ater_applen = golvet + ror('M292 24 C262 22 236 26 216 40', F.bark, 13) + lov(236, 30, -160, 1.1) + lov(262, 22, 70, 1) + st('M226 36 V52', INK, 6) + st('M274 24 V84', INK, 6)
  + at(-14, 8, .98, fore(D30.radjur, '190 118') + hel(F.tra, slang([[172, 172, 26], [184, 138, 22], [184, 108, 20]])) + fl(rund(172, 176, 27), F.tra)) + at(156, 104, .98, radjurP, -14) + apple(238, 82, 1.1) + apple(274, 104, 1.1) + apple(226, 262, 1) + apple(274, 262, 1);

const notten = (x, y, r = 0, s = 1) => at(x, y, s, sh('M-16 -4 C-18 14 -8 24 0 30 C8 24 18 14 16 -4Z', F.ljus, 7) + sh('M-20 -4 C-20 -24 20 -24 20 -4 Q0 4 -20 -4Z', F.brun, 7) + st('M0 -20 V-27', INK, 7), r);
const ekorren_gommer_notter = sh('M8 210 H168 C170 262 188 276 224 276 C260 276 276 262 278 210 H292 V278 Q292 292 278 292 H22 Q8 292 8 278Z', F.bark) + fl('M12 214 H166 L168 226 H12Z M280 214 H288 V226 H279Z', F.blad) + st('M8 210 H168 M278 210 H292', INK, 8) + prick([[40, 250], [84, 270], [124, 246], [150, 276]], F.brun, 6)
  + at(2, 0, .8, D30.ekorre.replace(/<g transform="translate\(15 4\) scale\(1\)[^>]*>/, '<g>').split('<path d="M182 210')[0] + '</g>') + notten(202, 246, -20, 1) + notten(240, 248, 16, 1) + notten(222, 226, 4, 1) + notten(222, 154, 0, 1.15) + ror('M124 158 Q152 184 200 158', F.bark, 12) + ror('M186 146 Q198 142 206 148', F.bark, 11);

const barkstreck = 'M40 40 V96 M66 140 V190 M34 200 V250 M74 34 V66';
const ugglan_sitter_pa_grenen = sh('M14 6 C24 100 22 200 8 294 H104 C92 200 92 100 100 6Z', F.bark) + st(barkstreck, INK, 6) + ror('M88 246 C140 226 220 234 288 214', F.bark, 20) + ror('M226 226 C244 214 250 200 254 186', F.bark, 10) + lov(254, 190, -80, 1.2) + lov(276, 216, 30, 1.1) + lov(264, 206, -20, .8) + zoom(52, 18, .84, fran(D30.uggla, '<path d="M70 60'));

const tuva = (x, y, s, c = F.blad) => at(x, y, s, sh('M-44 0 C-52 -24 -52 -40 -58 -54 C-42 -44 -34 -32 -30 -18 C-30 -38 -28 -54 -20 -70 C-10 -54 -6 -38 -6 -20 C0 -40 8 -52 20 -64 C22 -46 20 -30 16 -16 C26 -32 38 -42 54 -48 C50 -30 46 -14 44 0Z', c));
const vargP = sh('M-36 -32 L-36 -76 Q-30 -82 -22 -76 L4 -48Z', F.gra) + sh('M-58 30 L-70 10 L-56 0 C-58 -34 -28 -50 6 -46 C34 -42 52 -28 106 -8 Q118 6 108 16 C78 26 52 34 40 40 C30 48 22 54 12 56 L6 68 L-10 58 L-24 68 L-34 54 L-50 54Z', F.gra) + fl('M98 0 Q110 6 104 13 C74 23 50 31 38 37 C28 46 18 52 8 53 L4 60 L-10 53 L-22 62 L-32 50 L-44 50 C-30 34 -8 28 22 18 C46 2 74 -4 98 0Z', F.stal) + sh('M-8 -44 L2 -84 Q8 -90 16 -82 L36 -32Z', F.gra) + fl('M4 -52 L9 -73 L22 -46Z', F.rosa) + ci(108, -3, 10, INK, 0) + oga(28, -12) + st('M94 18 Q74 14 58 24', INK, 5);
const vargen_springer = grasplan(256) + gras([[40, 278], [146, 280], [256, 278]]) + streck('M10 60 H44 M22 88 H50')
  + at(34, 32, .82, sh('M66 136 C44 108 8 96 -26 112 C-24 142 12 170 66 166Z', F.gra) + fl('M-22 115 C-10 108 4 107 16 109 L10 120 L22 126 L14 138 C-4 134 -18 126 -22 115Z', INK)
    + lemmar(F.gra, [[78, 158, 22], [60, 196, 13], [20, 214, 10]]) + lemmar(F.gra, [[202, 150, 18], [250, 164, 12], [290, 156, 10]])
    + hel(F.gra, slang([[74, 146, 34], [130, 150, 30], [190, 138, 40], [206, 116, 36]]), rund(74, 146, 34), slang([[82, 160, 26], [72, 208, 14], [34, 242, 11]]), rund(33, 243, 12), slang([[196, 164, 21], [244, 200, 13], [286, 212, 11]]), rund(287, 212, 12)) + fl('M100 174 C140 186 176 184 200 164 C198 184 170 188 150 186 C130 186 110 184 100 174Z', F.stal)
    + at(212, 88, .98, vargP, -2));

const lodjurhuvud = del(D54.lodjur, '186 118');
const lospots = (l) => l.map(([x, y], i) => el(x, y, 6.5, 5, F.bark, 0, i * 40)).join('');
const lodjuret_smyger = golvet + stra([[34, 284, 120, -12, F.tall], [78, 284, 104, 8], [262, 284, 110, 10, F.tall], [238, 284, 90, -6]])
  + at(0, 8, 1, sh('M54 162 C34 160 20 146 22 128 Q36 118 50 128 C58 138 66 148 74 156Z', F.ljus) + fl('M20 140 Q18 128 24 124 Q36 116 48 126 L52 134 Q36 130 20 140Z', INK)
    + hel(F.ljus, slang([[104, 214, 20], [130, 240, 14], [118, 264, 13]]), rund(122, 263, 14), slang([[184, 214, 18], [210, 244, 14], [196, 264, 13]]), rund(200, 263, 14)) + hel(F.ljus, slang([[74, 184, 34], [126, 202, 28], [176, 184, 34]]), rund(74, 184, 34), rund(176, 184, 34), slang([[70, 200, 28], [82, 240, 18], [58, 262, 14]]), rund(62, 262, 16), slang([[186, 204, 24], [226, 240, 17], [262, 258, 14]]), rund(266, 259, 16)) + lospots([[62, 172], [84, 168], [72, 192], [96, 190], [116, 196], [138, 200], [106, 212], [66, 214], [82, 232], [128, 214], [216, 232]])
    + at(196, 150, .84, lodjurhuvud)) + stra([[12, 288, 70, 6], [44, 288, 56, -4, F.tall], [92, 288, 66, 8], [146, 288, 54, -6, F.tall], [172, 288, 62, 6], [234, 288, 34, -4, F.tall], [288, 288, 80, -8]]);

const kidbild = D236.radjurskid, kidet = kidbild.slice(kidbild.indexOf('<path d="M54 206'), kidbild.lastIndexOf('<path')).slice(0, -4);
const radjurskidet_ligger_i_graset = tuva(66, 244, 1, F.tall) + tuva(104, 214, 1.1) + tuva(238, 250, .95, F.tall) + at(4, 6, .98, kidet) + tuva(64, 286, .9) + tuva(128, 288, .66, F.tall) + tuva(186, 288, .55) + tuva(238, 286, .85) + st('M12 288 H288');

const lav = (x, y, s, r = 0) => at(x, y, s, sh('M-32 0 C-46 -8 -40 -24 -28 -22 C-32 -38 -14 -44 -8 -32 C-4 -46 14 -46 14 -30 C24 -40 38 -28 30 -18 C44 -16 42 0 32 0Z', F.gradde, 7) + st('M-18 -4 V-16 M0 -4 V-22 M18 -4 V-14 M0 -14 L8 -22', F.gra, 5), r);
// the head from the side, the nose to the right; the antlers of ren_djur stand up when the head is down
const renhorn = (d) => st(d, INK, 22) + st(d, F.ljus, 10);
const renhuvud = at(-10, -34, 1, renhorn('M8 0 C16 -34 44 -48 66 -44 M34 -38 L42 -64'), -38) + sh('M-36 -20 C-58 -40 -80 -36 -88 -22 C-78 -6 -56 0 -36 -4Z', F.gra)
  + sh('M-48 4 C-54 -28 -30 -46 -2 -42 C28 -38 56 -18 80 -8 C96 0 96 30 78 34 L34 34 C6 48 -40 40 -48 4Z', F.gra) + fl('M58 -14 C74 -8 90 -4 90 12 Q90 30 76 30 L52 30 Q40 6 58 -14Z', VIT) + sh('M70 -13 Q93 -12 93 6 Q82 14 70 4Z', INK, 5) + st('M84 24 Q66 26 56 18', INK, 5) + oga(8, -14)
  + at(-14, -36, 1, renhorn('M0 0 C-22 -30 -22 -74 10 -98 C22 -106 36 -106 46 -100 M-15 -44 L14 -48 M-4 -80 L-26 -98 M22 -102 L22 -124'), -38);
const renen_ater_lav = sh('M8 258 Q80 250 150 256 T292 252 V272 Q292 288 278 288 H22 Q8 288 8 272Z', F.blad)
  + at(-10, 18, .89, djur(F.gra, { bak: sh('M46 150 Q28 150 26 166 Q40 174 56 166Z', VIT, 7), kropp: 'M42 174 C40 140 70 130 118 132 C164 132 204 134 208 170 C208 206 176 214 124 214 C76 214 44 204 42 174Z', ben: [54, 150], bort: [86, 178], w: 25, y: 284, hov: INK, hh: 15, monster: fl('M46 178 C54 196 90 202 150 200 L170 210 Q124 212 90 209 C62 204 48 194 46 178Z', F.stal) }))
  + hel(F.gra, slang([[150, 164, 26], [178, 168, 25], [202, 188, 24]])) + fl(rund(142, 166, 27), F.gra) + sh('M156 184 Q160 200 156 214 L170 208 L176 224 L188 214 L198 228 L212 214 L200 190Z', F.gradde, 7) + lav(254, 280, .85) + at(206, 190, .8, at(76, 34, 1, lav(-2, 18, .6, 8), -38) + renhuvud, 38);

// ---- the pond, the garden, the web
const anden_dyker = tavla('and21', himmel() + vatten(74) + at(158, 176, .72, at(-150, -140, 1, st('M56 214 L20 236 M88 232 L58 262', INK, 21) + st('M56 214 L20 236 M88 232 L58 262', F.rav, 8) + sh('M24 222 L-14 228 L6 262 L30 246Z M62 248 L26 262 L50 292 L72 272Z', F.rav, 7) + fran(D7.anka, '<path d="M42 150')), 56),
  plask(58, 76, .8) + plask(114, 74, .7) + [[262, 176, 9], [250, 144, 7], [266, 116, 6]].map(([x, y, r]) => ci(x, y, r, F.is, 5)).join('') + vag(30, 262));

const ormskinn = [[10, 172, 3], [24, 206, 9], [46, 218, 14], [66, 190, 17], [80, 156, 18], [104, 142, 18], [126, 170, 19], [140, 208, 19], [164, 222, 19], [186, 194, 20], [196, 156, 20], [214, 128, 19]];
const ringar = (d, l, c, b = 4) => { const p = d.slice(1, -1).split(' L'), n = p.length / 2; return l.map((i) => fl('M' + [...p.slice(i, i + b + 1), ...p.slice(2 * n - 1 - i - b, 2 * n - i)].join(' L') + 'Z', c)).join(''); };
const ormhuvud = fran(D7.orm, '<path d="M208 30');
const ormen_ringlar = (() => { const d = slang(ormskinn); return hel(F.blad, d) + ringar(d, [18, 32, 46, 60, 74, 88, 102, 116, 130], F.sol) + st(d, INK, 0); })() + at(20, 24, .94, ormhuvud) + streck('M20 250 Q42 268 66 250 M82 108 Q104 94 126 110 M138 262 Q162 274 188 256');

const nat = (() => { const c = [150, 156], n = 10, v = (i) => (i * 36 + 18) * Math.PI / 180, q = (i, r) => [c[0] + Math.cos(v(i)) * r, c[1] + Math.sin(v(i)) * r].map((z) => +z.toFixed(1));
  return st(Array.from({ length: n }, (_, i) => `M${c.join(' ')} L${q(i, 240).join(' ')}`).join(' ') + ' ' + [40, 76, 112, 148, 184].map((r) => 'M' + q(0, r).join(' ') + Array.from({ length: n }, (_, i) => ` Q${q(i + .5, r * .82).join(' ')} ${q(i + 1, r).join(' ')}`).join('')).join(' '), F.gra, 6); })();
const flugan_fastnar_i_natet = tavla('nat21', himmel() + nat, zoom(33, 42, .78, inre(D55.fluga)) + [[INK, 11], [VIT, 4.5]].map(([c, w]) => st('M50 214 Q88 196 118 222 M250 214 Q212 196 182 222', c, w)).join('') + zoom(212, 4, .26, fran(D7.spindel, '<path d="M118 130')) + streck('M56 196 Q46 208 54 222 M244 196 Q254 208 246 222'));

const mulltass = sh('M-22 20 C-34 2 -28 -14 -16 -22 L-22 -44 L-8 -30 L-4 -52 L6 -32 L18 -48 L18 -26 L32 -32 C34 -12 24 14 6 24Z', F.rosa, 7) + st('M-7 -28 L-4 -14 M7 -30 L7 -16', INK, 5);
const mullkropp = hel(F.brun, 'M150 58 C206 58 226 104 226 150 V290 H74 V150 C74 104 94 58 150 58Z') + sh('M150 138 C176 128 196 142 190 162 C182 182 166 190 150 190 C134 190 118 182 110 162 C104 142 124 128 150 138Z', F.rosa) + el(150, 146, 19, 14, F.ros, 6) + st('M134 170 Q150 182 166 170', INK, 6) + ci(116, 112, 8, INK, 0) + ci(184, 112, 8, INK, 0) + ci(113.5, 109, 3, VIT, 0) + ci(181.5, 109, 3, VIT, 0) + st('M104 152 L70 146 M104 164 L72 170 M196 152 L230 146 M196 164 L228 170', INK, 5);
const mullvaden_kommer_upp = tavla('mul21', himmel() + mark(188, F.blad, 8) + gras([[28, 216], [272, 218], [22, 276], [280, 278]]), sh('M36 278 C40 224 82 196 150 196 C218 196 260 224 264 278 Q150 294 36 278Z', F.bark) + el(150, 222, 92, 24, INK, 0)
  + klipp('mul22', 'M0 0 H300 V222 H242 C240 254 60 254 58 222 H0Z', at(18, 14, .88, mullkropp)) + st('M58 222 C60 256 240 256 242 222', INK, 8) + at(58, 214, 1, mulltass, -10) + `<g transform="translate(242 214) rotate(10) scale(-1 1)">${mulltass}</g>` + prick([[92, 266], [130, 274], [176, 270], [212, 264]], F.brun, 6)
  + kula([[52, 128, 9], [34, 92, 7], [72, 78, 7], [246, 126, 9], [268, 92, 7], [226, 76, 7]], F.bark, 6) + streck('M118 48 L110 32 M150 42 V26 M182 48 L190 32'));

const FJADER = 'M130 202 q10 10 20 0 q10 10 20 0', ugglahuvud = fran(D30.uggla, '<ellipse cx="110" cy="100"').split('<path d="M112 246')[0];
const uggleunge = (x, y, s) => zoom(x - 150 * s, y - 150 * s, s, sh('M98 104 L88 72 L124 84Z M202 104 L212 72 L176 84Z', F.stal, 7) + sh(ull(150, 164, 56, 64, 15, 17), F.stal) + at(150, 146, .92, at(-150, -112, 1, ugglahuvud)) + st(FJADER, INK, 6));
const bo = sh('M26 148 Q84 170 146 164 Q208 170 262 148 C268 210 220 250 146 250 C70 250 20 210 26 148Z', F.bark) + st('M44 172 L96 192 M80 170 L60 200 M112 176 L160 196 M150 172 L118 206 M182 174 L228 192 M222 168 L196 208 M70 214 L124 228 M108 212 L88 236 M140 214 L182 236 M196 216 L158 240 M236 184 L214 226', F.brun, 7) + st('M60 188 L104 178 M130 192 L176 182 M94 206 L138 222 M172 208 L212 200', F.ljus, 6);
const uggleungarna_i_boet = ror('M8 268 C80 256 200 276 292 250', F.brun, 16) + lov(270, 250, -50, 1.1) + lov(30, 260, -130, 1.1) + uggleunge(150, 96, .84) + uggleunge(76, 122, .76) + uggleunge(224, 122, .76) + at(2, 22, 1.01, bo);

// ---- the sea and the ice
const sten = (c) => sh('M14 268 C2 226 34 190 92 188 C150 178 214 182 252 202 C288 220 298 246 286 270 Q150 286 14 268Z', c);
const salkropp = fran(D237.salen_vilar_pa_isen, '<path d="M58 190').split('<path d="M34 8')[0].replace(blund(196, 170, 15), oga(196, 166, 1.1)).replace(blund(246, 170, 15), oga(246, 166, 1.1));
const salen_ligger_pa_stenen = tavla('sal21', himmel() + vatten(140) + vag(24, 178) + vag(236, 176), sten(F.brun) + st('M52 246 L82 236 L96 254 M214 250 L240 238', INK, 6) + at(0, -26, 1, salkropp) + klipp('sal22', RUTA, vatten(268)));
const isbjorn = del(D54.isbjorn, '196 100');
const isbjornen_pa_isflaket = tavla('isb21', himmel() + fl('M-4 96 H304 V304 H-4Z', F.sjo) + st('M-4 96 H304', INK, 7) + vag(28, 130) + vag(226, 134) + vag(30, 274) + vag(124, 282) + vag(216, 270) + sh('M20 216 L60 186 H244 L280 214 L256 252 H46Z', VIT) + fl('M28 218 H272 L253 248 H49Z', F.is) + st('M20 216 H280', INK, 6),
  at(12, 14, .84, ci(272, 214, 13, VIT) + hel(VIT, 'M96 226 C96 160 150 130 200 134 C250 140 276 174 270 222 C266 250 236 256 180 256 C120 256 96 250 96 226Z') + st('M200 252 C176 230 196 192 230 198 C248 204 252 224 246 234', INK, 7) + lemmar(VIT, [[222, 238, 20], [186, 246, 16], [162, 248, 15]]) + lemmar(VIT, [[134, 234, 20], [82, 248, 16], [56, 250, 15]]) + st('M48 246 V254 M60 246 V254', INK, 5) + at(118, 124, 1.02, isbjorn, -4)));

const sjostjarnan_pa_stenen = tavla('sjo21', himmel() + vatten(128) + vag(24, 170) + vag(238, 166), sh('M22 274 C14 180 60 84 152 80 C244 84 286 184 278 274 Q150 288 22 274Z', F.gra) + st('M58 226 L70 196 M242 238 L236 204 M106 104 L128 96', INK, 6) + at(36, 64, .78, del(D30.sjostjarna, '16 6')) + klipp('sjo22', RUTA, vatten(268)));
const hajbild = inre(D30.haj).split('<circle')[0].split('<ellipse cx="278"')[0];
const FISK = sh('M86 150 C60 110 34 90 14 92 C26 120 28 134 26 150 C28 166 26 184 14 212 C36 212 62 190 86 150Z', F.rav) + sh('M108 98 C118 56 168 40 206 58 C206 80 208 92 214 104Z', F.rav) + sh('M72 150 C96 96 146 80 194 84 C250 90 284 124 284 154 C284 186 250 216 194 220 C146 222 96 204 72 150Z', F.orange) + ci(240, 138, 19, INK, 0) + ci(234, 130, 7, VIT, 0);
const fisk = (x, y, s = .25) => zoom(x - 150 * s, y - 150 * s, s, FISK);
const hajen_jagar_fiskar = tavla('haj21', himmel(F.sjo) + st('M20 40 q14 -12 28 0 q14 -12 28 0 M196 274 q14 -12 28 0 q14 -12 28 0', F.is, 7), zoom(14, 56, .64, hajbild) + fisk(240, 84, .24) + fisk(248, 150, .24) + fisk(238, 218, .24) + st('M22 118 H40 M22 236 H42', VIT, 7));
const krokodilen_i_vattnet = tavla('kro21', himmel() + mark(92, F.blad, 8) + fl('M-4 112 H304 V304 H-4Z', F.sjo) + st('M-4 112 H304', INK, 7) + vag(30, 142) + vag(196, 134)
  + sh('M12 200 C10 182 16 170 26 164 C30 176 38 188 44 200Z', F.blad) + sh('M62 180 L64 150 L84 164 L92 134 L112 154 L126 130 L142 156 L158 150 L166 190Z', F.tall) + hel(F.blad, 'M44 214 C56 172 92 156 128 160 C148 162 160 168 166 176 L216 180 C234 182 244 172 258 172 C276 172 284 186 284 214Z', 'M152 160 a25 25 0 1 0 50 0 a25 25 0 1 0 -50 0Z') + ci(178, 158, 18, VIT, 0) + at(180, 159, .95, oga(0, 0)) + ci(268, 184, 5, INK, 0) + st('M78 186 q12 14 24 0 q12 14 24 0', INK, 5)
  + vatten(206) + vag(36, 240) + vag(204, 236) + vag(116, 266));
const DELF = D30.delfin.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '').replace(/^(<g transform.*?<\/g>)+/, '').replace(/<path d="M16 244[^>]*>$/, '');
const boll = (x, y, r) => at(x, y, r / 40, ci(0, 0, 40, F.rod) + fl('M0 -37 C16 -26 24 -14 24 2 C22 20 14 34 0 37 C36 36 36 -36 0 -37Z', F.sol) + st('M0 -39 C26 -24 28 22 0 39 M0 -39 C-26 -24 -28 22 0 39', INK, 6), 20);
const delfinen_leker_med_boll = tavla('del21', himmel() + vatten(206, F.sjo) + at(112, 166, .84, at(-150, -120, 1, DELF), -56), boll(224, 58, 36) + klipp('del22', RUTA, vatten(222) + vag(30, 262) + vag(196, 266)) + plask(74, 224, .8) + plask(160, 226, .8) + streck('M182 24 Q172 36 172 50 M268 82 Q276 70 276 56'));
const skoldpaddan_lagger_agg = tavla('pad21', himmel() + fl('M-4 96 H304 V150 H-4Z', F.sjo) + st('M-4 96 H304', INK, 7) + mark(140, F.ljus, 8) + prick([[250, 172], [30, 176], [150, 280], [270, 274]], F.tra, 5), sh('M14 230 C20 204 52 198 82 200 C116 200 140 212 142 236 C140 266 108 276 78 276 C46 276 16 262 14 230Z', F.tra) + fl('M24 234 C32 214 56 210 80 210 C106 210 126 218 132 236Z', F.bark)
  + [[48, 238], [80, 230], [112, 240], [64, 256], [96, 258]].map(([x, y]) => ci(x, y, 16, VIT, 7)).join('') + at(82, 52, .72, inre(D7.skoldpadda)));

// ---- the warm countries
const mamma = D54.kanguru.replace(ur(D54.kanguru, '<path d="M172 176', '<path d="M158 206'), ''), joey = mamma.replace(/<path d="M158 206[^>]*>/, '');
const kangurun_med_unge = golv(286) + at(-6, 38, .9, mamma) + `<g transform="translate(300 146) scale(-1 1)">${zoom(0, 0, .5, joey)}</g>`;
const strutben = (d, x, y, r) => ror(d, F.ros, 8) + at(x, y, 1, st('M-6 0 H28', INK, 21) + st('M-6 0 H28', F.ros, 8), r);
const strutsen_springer = tavla('str21', himmel() + mark(196, F.ljus, 8) + moln([[232, 268, .5], [270, 272, .36]], F.gradde) + gras([[40, 250], [150, 284]]), `<g transform="translate(272 34) scale(-.84 .84)">` + strutben('M104 170 L60 206 L22 190', 20, 186, 118)
  + hel(F.ros, slang([[166, 148, 18], [206, 144, 12], [230, 116, 9], [236, 84, 10]])) + strutben('M136 172 L188 186 L208 240', 212, 246, -14) + sh(ull(38, 112, 22, 26, 8, 14), VIT) + sh(ull(110, 138, 68, 44, 12, 22), INK) + sh('M150 134 C136 104 112 76 78 60 Q72 74 80 84 Q60 78 52 88 Q56 100 68 106 Q52 108 50 122 Q66 134 88 138 Q120 150 150 134Z', INK) + st('M136 126 C120 104 104 92 90 84 M122 132 C104 118 88 112 74 112', F.gra, 6)
  + at(24, 28, .96, fran(D54.struts, '<path d="M240 36')) + '</g>' + streck('M262 60 H284 M268 90 H286'));
const apansikte = del(D7.apa, '150 92'), apfot = (x, y, r) => el(x, y, 16, 12, F.ljus, 7, r);
const apan_gungar_i_lianen = ror('M8 20 C90 8 210 28 292 14', F.brun, 14) + ror('M258 18 C292 60 280 96 262 100 C248 100 250 84 262 86', F.tall, 10) + lov(276, 50, 150, .9) + ror('M52 18 C72 60 96 84 122 100 C132 108 138 120 136 134', F.tall, 11) + lov(72, 54, 150, 1.1) + lov(90, 76, -40, .9)
  + ror('M206 226 C190 262 222 280 238 262 C246 250 234 240 226 248', F.brun, 12) + ror('M188 222 C214 232 238 224 256 208', F.brun, 21) + apfot(263, 201, -50)
  + hel(F.brun, slang([[158, 178, 34], [174, 204, 40], [194, 222, 34]]), rund(158, 178, 34), rund(192, 220, 34)) + el(170, 206, 24, 30, F.ljus, 0, -40) + ror('M188 236 C210 254 240 262 264 252', F.brun, 21) + apfot(272, 248, -30) + ror('M178 172 C212 172 232 158 244 140', F.brun, 18) + ci(247, 134, 14, F.ljus, 7)
  + at(166, 138, .84, apansikte, -10) + ror('M138 184 C108 172 100 140 110 98', F.brun, 19) + ci(111, 92, 15, F.ljus, 7) + streck('M26 150 Q34 204 76 246 M54 144 Q62 188 96 222');
const gephuvud = del(D72.gepard, '212 106'), PRICK = [[84, 134], [102, 128], [122, 122], [94, 148], [114, 142], [134, 136], [150, 126], [154, 142], [132, 154], [168, 130], [172, 148], [74, 152], [90, 166], [110, 160], [64, 172], [184, 164], [196, 172]];
const geparden_springer = tavla('gep21', himmel() + mark(206, F.ljus, 8) + gras([[60, 284], [156, 268], [252, 286]]) + moln([[36, 254, .5], [74, 262, .36]], F.gradde), at(20, 14, .88, ror('M76 138 C50 134 30 118 12 84', F.sol, 13) + st('M52 126 L44 138 M34 108 L22 118', INK, 7) + st('M20 100 L12 84', INK, 14)
  + lemmar(F.sol, [[100, 160, 20], [66, 198, 12], [28, 226, 9]]) + lemmar(F.sol, [[190, 156, 16], [240, 162, 10], [286, 150, 9]]) + hel(F.sol, slang([[88, 146, 30], [138, 136, 25], [190, 142, 31]]), rund(88, 146, 30), rund(190, 142, 31), slang([[90, 160, 25], [50, 180, 13], [8, 190, 10]]), rund(7, 190, 11), slang([[194, 156, 19], [240, 188, 11], [284, 204, 9]]), rund(285, 204, 10)) + fl('M106 164 C130 156 160 164 180 170 C160 174 128 174 106 164Z', VIT) + prick(PRICK, INK, 5) + at(214, 96, .94, gephuvud, 4)) + streck('M22 48 H54 M22 72 H42'));
const tigerhuvud = blunda(del(D7.tiger, '190 104'), 14);
const tigern_sover = golvet + `<g transform="translate(300 0) scale(-1 1)">` + ror('M262 236 C294 240 296 200 272 190', F.orange, 15) + st('M290 224 L276 218 M284 198 L272 206', INK, 8) + hel(F.orange, 'M96 236 C96 170 150 140 200 144 C250 150 276 184 270 232 C266 262 236 270 180 270 C120 270 96 262 96 236Z') + st('M176 148 Q184 166 178 184 M204 148 Q212 164 206 180 M232 158 Q236 172 230 184 M258 184 L244 196 M266 214 L250 216', INK, 9)
  + st('M200 266 C176 240 196 204 230 208 C248 214 252 232 246 246', INK, 7) + lemmar(F.orange, [[222, 248, 20], [186, 258, 15], [160, 260, 14]]) + lemmar(F.orange, [[130, 246, 20], [72, 260, 15], [44, 262, 14]]) + st('M36 258 V266 M48 258 V266', INK, 5) + '</g>' + at(188, 172, 1.02, tigerhuvud, 10);

const alla = { bjornungen_klattrar, radjuret_ater_applen, ekorren_gommer_notter, ugglan_sitter_pa_grenen, anden_dyker, ormen_ringlar, flugan_fastnar_i_natet, salen_ligger_pa_stenen, isbjornen_pa_isflaket, kangurun_med_unge, strutsen_springer, apan_gungar_i_lianen, mullvaden_kommer_upp, lodjuret_smyger, vargen_springer, geparden_springer, tigern_sover, skoldpaddan_lagger_agg, sjostjarnan_pa_stenen, uggleungarna_i_boet, hajen_jagar_fiskar, krokodilen_i_vattnet, radjurskidet_ligger_i_graset, renen_ater_lav, delfinen_leker_med_boll };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { bjornungen_klattrar: [5, 17, .91], radjuret_ater_applen: [-9, 5, .97], ugglan_sitter_pa_grenen: [4, 13, .87], ormen_ringlar: [10, -14, 1.03], lodjuret_smyger: [6, -8, .965], vargen_springer: [5, -4, .955], tigern_sover: [11, -40, .985], uggleungarna_i_boet: [20, 5, .895], apan_gungar_i_lianen: [12, 12, .92], radjurskidet_ligger_i_graset: [0, -22, 1], renen_ater_lav: [0, -8, 1] };
export const B = lagg(alla, plats);
