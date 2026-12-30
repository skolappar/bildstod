// Sentences about what the animals do, the farm and the pets: the animal of the bank, caught in the middle of what it does.
// The heads in profile are those of 207 and 237 (copied, they are not exported there); 253-djurgor6 borrows from here.
import * as K from './kit.mjs';
import { kupa } from './delar.mjs';
import { hel, lem, oga, ogon, rosig, kind, le, glad, nos, SKALLE, djur, slang, rund, ull, gras, lov } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, blund, gap, prick, kula, streck } from './207-djurgor1.mjs';
import { del, fore, hov, moln, himmel, mark, vag, grasplan, lagg, HASTKROPP } from './237-djurgor3.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
export const inre = (s) => s.replace(/^<g transform[^>]*>/, '').replace(/<\/g>$/, '');                                            // a picture of the bank without its place on the surface
export const yta = (y) => `M-4 ${y} ` + 'q19 -14 38 0 '.repeat(8), vatten = (y, c = F.sjo, o = 1) => fl(yta(y) + 'V304 H-4Z', c, o) + st(yta(y), INK, 7);
export const prickar = (n, a, b, c) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), u = 1 - t; return ci(...[0, 1].map((k) => +(u * u * a[k] + 2 * u * t * b[k] + t * t * c[k]).toFixed(1)), 4.8, INK, 0); }).join(''); // the way of a jump, dot by dot

// ---- the farm
export const grisben = (x, y, l, r) => { const v = r * Math.PI / 180, k = (a, b) => `${(x + a * Math.cos(v) - b * Math.sin(v)).toFixed(1)} ${(y + a * Math.sin(v) + b * Math.cos(v)).toFixed(1)}`; // a leg with its trotter, joined to the body
  return [`M${k(-18, 20)} L${k(-14, -l + 8)} Q${k(-14, -l)} ${k(-6, -l)} L${k(6, -l)} Q${k(14, -l)} ${k(14, -l + 8)} L${k(18, 20)}Z`, fl(`M${k(-14, -l + 20)} L${k(-14, -l + 8)} Q${k(-14, -l)} ${k(-6, -l)} L${k(6, -l)} Q${k(14, -l)} ${k(14, -l + 8)} L${k(14, -l + 20)}Z`, F.ros) + st(`M${k(-14, -l + 20)} L${k(14, -l + 20)} M${k(0, -l)} L${k(0, -l + 10)}`, INK, 5)]; };
const grishuvud = (o) => sh('M-66 -20 C-88 -58 -76 -78 -60 -80 C-44 -76 -26 -66 -18 -54Z M66 -20 C88 -58 76 -78 60 -80 C44 -76 26 -66 18 -54Z', F.ros) + sh(SKALLE, F.rosa) + o + kind(0, 22, 56) + glad(0, 46, 14) + el(0, 20, 31, 21, F.ros) + el(-11, 20, 5, 8, INK, 0) + el(11, 20, 5, 8, INK, 0);
const grisen_sover = (() => { const bort = [[168, 206, 52, 158], [236, 200, 52, 148]].map((b) => grisben(...b)), nara = [[142, 212, 58, 188], [212, 212, 58, 176]].map((b) => grisben(...b));
  return sh('M8 250 C2 214 40 206 66 212 C104 176 214 176 246 208 C282 206 300 226 292 254 C286 284 220 290 150 290 C80 290 14 284 8 250Z', F.sol) + st('M20 238 L52 228 M30 266 L70 258 M250 224 L280 236 M96 282 L132 274 M176 284 L214 276 M240 274 L274 262', INK, 6)
    + st('M268 158 C290 152 296 126 280 122 C266 120 266 140 282 138', INK, 18) + st('M268 158 C290 152 296 126 280 122 C266 120 266 140 282 138', F.ros, 6) + hel(F.rosa, ...bort.map((b) => b[0])) + bort.map((b) => b[1]).join('')
    + hel(F.rosa, 'M96 176 C100 126 144 108 192 112 C246 116 278 148 274 190 C270 224 232 236 184 236 C130 236 92 222 96 176Z', ...nara.map((b) => b[0])) + nara.map((b) => b[1]).join('') + at(92, 172, .98, grishuvud(blund(-32, -8, 14) + blund(32, -8, 14)), -16); })();

const klov = (p) => hel(VIT, slang(p)) + hov(p, F.brun, 18);
const kon_ligger_i_graset = tavla('kon5', himmel() + mark(140, F.blad, 14), hel(VIT, slang([[92, 214, 22], [128, 238, 14], [150, 244, 12]])) + hov([[128, 238, 14], [152, 244, 12]], F.brun, 18) + ror('M42 176 C20 182 16 206 22 222', VIT, 7) + sh('M20 214 Q4 234 16 252 Q36 244 30 218Z', INK, 6)
  + hel(VIT, 'M36 200 C32 150 72 130 122 132 C176 132 220 150 220 200 C220 236 180 244 126 244 C68 244 38 236 36 200Z') + fl('M56 150 C74 134 104 132 120 134 C128 164 104 182 82 178 C62 174 50 164 56 150Z M42 212 C56 208 70 220 66 238 C54 236 44 228 42 212Z', INK)
  + klov([[188, 212, 24], [236, 226, 16], [214, 250, 12], [184, 254, 12]]) + fl(rund(182, 206, 28) + ' ' + rund(196, 218, 20), VIT) + st('M150 212 Q166 190 196 198', INK, 6) + at(186, 118, .96, del(D7.ko, '184 104')))
  + ror('M196 162 L238 174 M196 164 L230 190', F.tall, 5) + at(0, 0, 1, gras([[32, 274], [96, 282], [160, 284], [262, 278], [268, 206], [20, 170]]));

const farhuvud = sh('M-36 -14 C-62 -36 -88 -20 -86 -4 C-78 10 -54 8 -40 2Z M36 -14 C62 -36 88 -20 86 -4 C78 10 54 8 40 2Z', F.ljus) + sh('M0 -44 C40 -44 54 -20 50 10 C48 42 28 60 0 60 C-28 60 -48 42 -50 10 C-54 -20 -40 -44 0 -44Z', F.ljus) + sh(ull(0, -42, 38, 17, 9, 16), VIT) + oga(-22, 2, 1.05) + oga(22, 2, 1.05) + kind(0, 24, 34) + le(0, 40, 12) + nos(0, 30);
const lammben = (p) => hel(F.tra, slang(p)) + hov(p, F.brun, 16);
const lammet_hoppar = grasplan(258) + gras([[44, 280], [120, 276], [250, 278]]) + prickar(5, [18, 244], [20, 206], [42, 178]) + el(146, 266, 62, 8, F.tall, 0)
  + at(8, -8, 1, lammben([[96, 156, 15], [58, 172, 11], [30, 194, 9]]) + lammben([[178, 146, 14], [222, 154, 11], [238, 182, 9]]) + ci(44, 124, 18, VIT) + sh(ull(124, 134, 74, 44, 12, 21), VIT) + lammben([[92, 164, 16], [72, 200, 12], [44, 224, 10]]) + lammben([[162, 158, 15], [198, 182, 12], [204, 214, 9]])
    + fl(ull(126, 138, 66, 34, 12, 18), VIT) + st('M80 128 q12 14 24 0 M104 154 q12 14 24 0 M66 150 q10 12 20 2', INK, 6) + at(204, 90, .98, farhuvud, 6));

const geten_ater = golvet + sh('M214 282 C196 262 200 232 218 222 C204 200 214 172 236 168 C240 142 270 134 292 146 V282Z', F.tall) + st('M236 206 q10 10 20 0 M262 180 q10 10 20 0 M226 252 q10 10 20 0 M264 236 q10 10 20 0', INK, 6)
  + at(-18, 38, .89, fore(D30.get, '184 114') + at(184, 114, 1, del(D30.get, '184 114')).replace(/<path d="M-?\d+ 46 Q[^>]*>/, '')) + ror('M262 178 C230 176 190 182 150 186', F.brun, 6) + [[218, 178, -100, .95], [214, 180, 70, .9], [186, 182, -80, .9], [180, 184, 80, .95], [152, 186, 110, .95], [150, 186, 190, .9], [152, 184, -70, .7]].map((l) => lov(...l)).join('');

const flis = (l, c = F.ljus) => l.map(([x, y, v, s = 1]) => at(x, y, s, sh('M-9 -4 L9 -7 L5 7Z', c, 5), v)).join('');
const rattan_gnager = golv(286) + sh('M226 60 H290 V282 H226 V256 L240 252 L246 240 L258 234 L252 220 L260 208 L246 200 L240 188 L226 184Z', F.ljus) + st('M248 82 V160 M272 96 V176 M274 206 V262', F.tra, 7) + at(-6, 62, .86, D54.ratta) + flis([[216, 274, 10], [246, 270, 70], [232, 262, -40], [204, 250, 120, .9]]) + streck('M210 200 L198 188 M226 170 L218 154');

const HONA = sh('M182 62 C172 48 180 38 190 42 C192 28 206 30 208 42 C218 36 226 46 222 58 L216 72Z', F.rod, 7) + sh('M236 84 L272 96 L236 108Z', F.sol, 7) + sh('M204 54 C232 56 246 80 238 106 C234 124 244 144 240 168 C234 208 200 226 146 226 C98 226 62 208 52 170 C34 150 22 122 28 92 Q46 92 56 108 Q56 84 72 70 Q88 84 90 106 Q100 98 112 98 C108 120 118 136 132 136 C148 134 156 120 162 102 C168 80 172 54 204 54Z', VIT) + st('M56 108 Q60 128 72 144 M90 106 Q90 124 100 140', INK, 6) + sh('M228 106 C218 126 224 140 234 140 C246 138 246 118 238 104Z', F.rod, 7) + sh('M84 168 C112 152 160 156 176 176 C166 208 114 212 84 168Z', F.stal) + st('M112 178 Q128 188 148 180', INK, 6);
const fot = (x, y, x2, y2, c = F.sol, s = 1) => ror(`M${x} ${y} L${x2} ${y2}`, c, 5) + st(`M${x2 - 13 * s} ${y2 + 8 * s} L${x2} ${y2} L${x2 + 17 * s} ${y2 + 8 * s}`, INK, 16) + st(`M${x2 - 13 * s} ${y2 + 8 * s} L${x2} ${y2} L${x2 + 17 * s} ${y2 + 8 * s}`, c, 5);
const kyckling = (x, y, s) => at(x, y, s, st('M-10 34 L-18 56 L-8 58 M8 34 L18 54 L30 54', INK, 17) + st('M-10 34 L-18 56 L-8 58 M8 34 L18 54 L30 54', F.rav, 6) + st('M4 -58 L-5 -75 M11 -60 V-80 M18 -58 L26 -73', INK, 6) + sh('M-50 -16 C-38 -8 -26 -8 -14 -12 C10 -14 34 -8 34 10 C32 30 12 42 -8 40 C-34 38 -48 12 -50 -16Z', F.sol, 8) + sh('M40 -38 L64 -28 L40 -18Z', F.rav, 7) + ci(16, -30, 30, F.sol, 8) + fl('M-10 -14 Q14 -10 30 -8 L20 10 L-14 6Z', F.sol) + sh('M-30 4 Q-14 -2 0 6 Q-8 26 -24 20Z', F.orange, 6) + el(26, -34, 7.5, 9.5, INK, 0) + ci(24, -37, 3, VIT, 0));
const honan_gar_med_kycklingarna = golv(262, 8, 292) + kyckling(34, 212, .74) + kyckling(88, 212, .74) + kyckling(142, 212, .74) + at(134, 62, .62, (fot(128, 218, 104, 304, F.sol, 1.4) + fot(166, 218, 192, 304, F.sol, 1.4) + HONA + oga(210, 86, 1.2)).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${w * 1.4}"`));

const majs = (l) => l.map(([x, y, v = 0]) => el(x, y, 8, 6, F.sol, 5, v)).join('');
const honan_pickar = golv(284) + fot(112, 206, 104, 272) + fot(150, 206, 158, 272) + sh('M250 184 C264 176 276 186 270 198 C284 202 282 218 270 220 C276 232 262 242 250 234Z', F.rod, 7) + sh('M216 226 C204 230 200 246 210 252 C222 254 230 244 230 232Z', F.rod, 7) + sh('M222 238 L240 278 L254 234Z', F.sol, 7)
  + sh('M66 176 C34 146 20 100 32 62 Q52 62 62 82 Q64 52 84 38 Q102 54 104 84 Q116 74 132 78 C132 96 140 104 158 104 C206 104 252 140 262 194 C268 222 258 244 238 244 C216 244 208 226 206 206 C190 226 160 232 128 228 C96 224 74 204 66 176Z', VIT) + st('M62 82 Q66 110 80 128 M104 84 Q104 104 114 120', INK, 6)
  + sh('M86 156 C112 140 162 146 178 170 C164 198 112 200 86 156Z', F.stal) + st('M114 168 Q130 178 150 172', INK, 6) + oga(240, 206, 1.05) + majs([[264, 276, 20], [282, 268, -30], [206, 276, 10], [222, 268, 60], [186, 270, -20], [276, 252, 40]]) + streck('M268 160 Q280 166 286 178');

// In profile, tipped over: the tail and the feet in the air, the head under the water
const ankfot = sh('M-6 -8 L30 -30 L40 -14 L54 -8 L44 6 L48 22 L6 10Z', F.rav, 7);
const ankan_dyker = tavla('dyk5', himmel() + fl(yta(150) + 'V304 H-4Z', F.sjo) + st('M176 100 L216 78', INK, 21) + st('M184 128 L224 118', INK, 21) + st('M176 100 L216 78 M184 128 L224 118', F.rav, 8) + at(214, 76, .9, ankfot, -8) + at(224, 120, .9, ankfot, 10)
  + st('M116 44 C92 40 84 16 104 14 C116 14 116 26 108 28', INK, 8) + hel(F.gra, slang([[150, 180, 26], [160, 216, 21]])) + sh('M112 30 C148 44 186 74 202 116 C214 156 200 196 166 204 C128 210 92 182 84 138 C78 98 92 60 112 30Z', F.gra) + fl('M90 156 C120 176 170 176 204 152 C204 178 190 196 166 200 C130 206 100 186 90 156Z', F.bark)
  + sh('M96 74 C124 82 142 112 136 150 C104 146 84 112 96 74Z', VIT, 7) + st('M108 102 L118 132', INK, 6) + at(162, 212, 1, rr(-26, -9, 52, 18, 8, VIT), 6) + sh('M188 240 C206 236 228 244 240 256 C230 270 204 274 186 266Z', F.sol) + ci(166, 246, 31, F.tall) + oga(176, 240, .95) + vatten(150, F.sjo, .2)) + kula([[250, 226, 8], [262, 198, 6], [246, 178, 5]], F.is, 5) + vag(26, 206, F.is, 1) + vag(40, 262, F.is, 1);

const svanbild = inre(D30.svan).split('<path d="M16 236')[0];
const svanunge = (x, y, s) => at(x, y, s, sh('M-48 -16 C-36 -8 -24 -8 -12 -12 C10 -14 34 -8 34 8 C32 26 12 40 -8 38 C-34 36 -48 10 -48 -16Z', F.stal, 8) + sh('M42 -38 L66 -28 L42 -18Z', INK, 6) + ci(20, -30, 27, F.stal, 8) + st('M-26 6 Q-14 16 0 8', INK, 6) + el(29, -33, 7.5, 9.5, INK, 0) + ci(27, -36, 3, VIT, 0));
const svanen_med_ungar = tavla('sva5', himmel() + mark(116, F.blad, 12) + fl('M-4 150 H304 V304 H-4Z', F.sjo) + st('M-4 150 H304', INK, 7) + at(84, 40, .7, svanbild) + svanunge(42, 204, .76) + svanunge(96, 210, .76) + svanunge(150, 216, .76)
  + fl(yta(232) + 'V304 H-4Z', F.sjo) + st(yta(232), INK, 7) + vag(40, 268) + vag(130, 276) + vag(216, 262)) ;

const hastben = (p) => hel(F.bark, slang(p)) + hov(p, INK, 17);
const HASTMAN = sh('M214 40 C190 26 158 34 136 22 C138 38 146 46 154 50 C140 54 124 50 112 44 C116 62 128 72 140 74 C128 82 114 82 104 78 C112 98 134 106 152 104 C142 114 132 118 122 118 C140 134 166 132 180 116 C194 100 194 80 206 70 C216 62 226 56 232 50 Q224 42 214 40Z', F.brun);
const hasthuvud = D7.hast.slice(D7.hast.lastIndexOf('<path d="M206 44'), D7.hast.lastIndexOf('<path d="M196 30'));
const hasten_rullar_sig = sh('M8 252 C6 222 44 214 74 218 C120 204 210 206 240 220 C276 214 296 230 292 256 C286 284 214 290 150 290 C82 290 12 286 8 252Z', F.ljus) + prick([[40, 262], [96, 278], [180, 276], [250, 264]], F.tra, 6)
  + at(276, 268, .9, ror('M56 150 C36 160 20 148 2 158', F.brun, 22) + hastben([[108, 184, 22], [130, 220, 14], [108, 244, 10], [116, 264, 9]]) + hastben([[206, 176, 18], [244, 200, 13], [230, 230, 10], [240, 250, 9]])
    + hel(F.bark, HASTKROPP, slang([[196, 178, 21], [204, 214, 15]]), slang([[80, 172, 27], [64, 212, 17]])) + hastben([[196, 180, 20], [204, 216, 14], [180, 238, 10], [186, 258, 9]]) + hastben([[78, 180, 26], [62, 214, 16], [36, 232, 11], [40, 254, 10]]) + fl(rund(196, 174, 19) + ' ' + rund(80, 172, 25), F.bark) + at(20, 16, 1, hasthuvud) + HASTMAN, 176)
  + moln([[34, 238, .5], [270, 226, .5]], F.gradde) + kula([[20, 190, 7], [284, 178, 7], [262, 150, 5]], F.ljus, 5) + streck('M96 38 Q110 26 126 24 M214 26 Q230 30 240 42');

const morot = (x, y, r, s = 1) => at(x, y, s, [-24, 0, 24].map((v) => at(0, -4, 1, sh('M0 0 C-14 -14 -12 -36 0 -48 C12 -36 14 -14 0 0Z', F.tall, 6), v)).join('') + sh('M-27 2 C-20 -11 20 -11 27 2 C27 36 16 82 3 116 Q0 122 -3 116 C-16 82 -28 34 -27 2Z', F.orange) + st('M-24 26 H-8 M23 38 H8 M-18 58 H-4', INK, 6), r); // the root points down
const hasten_ater_morot = (p) => tavla('mor5', himmel() + mark(236, F.blad, 8) + at(0, 0, 1, morot(262, 190, 98, 1.02)) + zoom(-160, 26, 1.2, D7.hast.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '')) + streck('M206 122 L220 114 M212 140 L228 136') + ror('M322 306 L272 246', p.shirt, 30) + kupa(p, 274, 250, .72, -42, -1));

const hjul = (x, y, r) => ci(x, y, r, F.sol) + ci(x, y, r - 11, F.gradde, 6) + st([0, 45, 90, 135].map((v) => { const c = Math.cos(v * Math.PI / 180) * (r - 11), s = Math.sin(v * Math.PI / 180) * (r - 11); return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)} L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(' '), INK, 6) + ci(x, y, 7, F.sol, 5);
const hasten_drar_vagnen = golv(268, 8, 292) + at(112, 74, .72, ror('M52 146 C30 154 30 190 14 206', F.brun, 22) + hastben([[204, 178, 18], [228, 214, 13], [208, 242, 10], [196, 256, 9]]) + hastben([[84, 176, 23], [98, 214, 14], [82, 242, 10], [78, 258, 9]]))
  + ror('M96 206 L236 186', F.tra, 8) + at(112, 74, .72, hel(F.bark, HASTKROPP, slang([[196, 178, 21], [208, 212, 14]]), slang([[74, 176, 27], [62, 210, 17]])) + hastben([[196, 180, 20], [224, 212, 14], [250, 236, 10], [258, 256, 9]]) + hastben([[74, 180, 26], [58, 214, 16], [30, 238, 11], [22, 256, 10]]) + fl(rund(196, 174, 19) + ' ' + rund(78, 172, 25), F.bark) + at(20, 16, 1, hasthuvud) + HASTMAN)
  + st('M236 148 Q244 176 222 206 M236 176 L112 200', INK, 21) + st('M236 176 L112 200', F.rod, 8) + st('M236 148 Q244 176 222 206', F.rod, 8)
  + sh('M10 138 H128 L118 212 H20Z', F.rod) + st('M16 162 H124 M19 186 H121', INK, 6) + hjul(66, 226, 40);

// ---- the rabbit and the hamster
const kaninansikte = del(D7.kanin, '178 140');
const kaninben = (p) => hel(F.ljus, slang(p), rund(p.at(-1)[0], p.at(-1)[1], p.at(-1)[2] + 1));
const kaninen_hoppar = grasplan(256) + gras([[34, 278], [146, 276], [262, 278]]) + prickar(5, [18, 240], [22, 214], [34, 196]) + prickar(4, [262, 190], [278, 206], [282, 238])
  + at(2, 6, 1, ci(46, 128, 20, VIT) + kaninben([[176, 152, 17], [222, 164, 12], [250, 160, 10]]) + kaninben([[100, 166, 22], [70, 200, 14], [38, 212, 10]]) + hel(F.ljus, slang([[88, 146, 42], [134, 136, 40], [176, 126, 34]]), rund(88, 146, 42), rund(176, 126, 34), slang([[90, 168, 28], [54, 178, 16], [16, 180, 12]]), rund(15, 180, 13), slang([[170, 146, 19], [202, 182, 13], [230, 192, 11]]), rund(231, 192, 12)) + st('M96 122 C128 126 132 162 106 180', INK, 7)
    + at(196, 110, .84, kaninansikte, 6));

const fro = (x, y, v = 0, s = 1) => at(x, y, s, sh('M0 -18 C-15 -4 -13 15 0 17 C13 15 15 -4 0 -18Z', F.sol, 6) + st('M0 -4 V8', INK, 4), v); // a sunflower seed
const hamstern_fyller_kinderna = at(150, 158, 1, el(-60, 116, 24, 11, F.rosa, 7) + el(60, 116, 24, 11, F.rosa, 7) + ci(-62, -112, 21, F.orange) + ci(62, -112, 21, F.orange) + ci(-62, -112, 9, F.ros, 0) + ci(62, -112, 9, F.ros, 0)
  + hel(F.orange, 'M0 -132 C-46 -134 -78 -104 -84 -66 L-90 60 C-90 100 -50 114 0 114 C50 114 90 100 90 60 L84 -66 C78 -104 46 -134 0 -132Z', 'M-60 -76 C-110 -88 -138 -52 -134 -16 C-130 24 -90 40 -50 24Z', 'M60 -76 C110 -88 138 -52 134 -16 C130 24 90 40 50 24Z') + fl('M0 46 C-50 40 -74 64 -66 88 C-46 112 46 112 66 88 C74 64 50 40 0 46Z', F.gradde) + el(-88, -20, 40, 40, F.gradde, 0) + el(88, -20, 40, 40, F.gradde, 0) + fl('M-90 -58 H90 V16 C40 26 -40 26 -90 16Z', F.orange, 0) + fl('M0 -44 C-30 -50 -64 -40 -76 -10 C-60 22 60 22 76 -10 C64 -40 30 -50 0 -44Z', F.gradde)
  + ogon(0, -76, 34, 1.05) + st('M-114 -44 C-128 -20 -118 8 -96 16 M114 -44 C128 -20 118 8 96 16', INK, 6) + rosig(-88, -34) + rosig(88, -34) + el(0, -48, 11, 8, F.ros, 6) + el(0, -20, 17, 15, MUN, 6)
  + ror('M-60 58 C-54 26 -34 14 -20 2', F.orange, 17) + ror('M60 58 C54 26 34 14 20 2', F.orange, 17) + fro(0, -6, 0, 1.3) + ci(-21, 2, 11, F.rosa, 6) + ci(21, 2, 11, F.rosa, 6)) + [[28, 276, 70], [56, 270, -40], [244, 270, 40], [272, 276, -70], [262, 250, 10], [38, 252, -10]].map((f) => fro(...f)).join('');

// ---- the dog
const HUNDSKALLE = 'M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -4 Q104 10 88 10 L46 14 Q34 20 34 36 C14 58 -50 54 -58 8Z', hundoron = sh('M-26 -46 C-60 -50 -78 -8 -66 28 C-54 42 -34 32 -30 10 C-26 -8 -16 -28 -26 -46Z', F.bark);
const hundP = (mun) => mun + sh(HUNDSKALLE, F.tra) + fl('M56 -10 L96 -8 Q104 -6 100 2 Q96 6 86 6 L50 10Z', F.gradde) + hundoron + el(104, -24, 13, 10, INK, 0) + oga(20, -22);
const hundstangd = sh('M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -2 Q104 24 84 28 L40 34 C14 58 -50 54 -58 8Z', F.tra) + fl('M54 -10 L98 -8 Q104 0 98 12 Q92 24 82 24 L44 28 Q40 4 54 -10Z', F.gradde) + st('M100 -6 Q92 12 58 10', INK, 6) + hundoron + el(104, -24, 13, 10, INK, 0) + oga(20, -22);
const HUNDORON = sh('M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z M46 -52 C84 -66 106 -28 98 18 C94 42 70 40 66 16 C64 -10 58 -26 46 -52Z', F.bark), HUNDTOFS = sh('M-24 -56 Q-14 -80 8 -88 Q6 -76 12 -72 Q20 -78 28 -76 Q22 -66 26 -54 Q0 -44 -24 -56Z', F.tra);
const hundansikte = (i) => HUNDTOFS + sh(SKALLE, F.tra) + el(0, 32, 38, 26, F.gradde, 0) + i + at(0, 18, 1.35, nos(0, 0)) + HUNDORON;
const halsband = (d) => st(d, INK, 25) + st(d, F.rod, 11), hundflack = fl('M44 172 C46 140 68 129 100 128 C108 150 92 176 70 184 C56 188 46 184 44 172Z', F.bark);
const sitt = (c) => hel(c, 'M58 236 C54 190 84 160 116 150 L172 160 C182 190 178 220 172 270 H74 Q58 266 58 236Z') + st('M76 232 C80 206 110 204 120 224 C126 242 118 256 110 264', INK, 7) + hel(c, lem(144, 220, 32, 276)) + st('M138 268 V222 M160 266 V274', INK, 6); // sitting, seen from the side, facing right

const tofflan = sh('M-46 0 L-36 74 Q-28 104 0 104 Q28 104 36 74 L46 0Z', F.ljus) + sh('M-62 6 C-70 -84 -46 -128 0 -128 C46 -128 70 -84 62 6 Q0 -26 -62 6Z', F.lila) + st('M-60 14 Q0 -18 60 14', INK, 40) + [-56, -34, -11, 11, 34, 56].map((x) => ci(x, 14 - (1 - (x / 60) ** 2) * 16, 17, INK, 0)).join('') + st('M-58 14 Q0 -18 58 14', VIT, 24) + [-56, -34, -11, 11, 34, 56].map((x) => ci(x, 14 - (1 - (x / 60) ** 2) * 16, 13, VIT, 0)).join('') + K.hjarta(0, -72, .75, F.rosa);
// The toe in the mouth, the open heel hangs down; the other one of the pair stands on the floor
const toffelsida = sh('M-50 8 V-2 H4 V8Z', F.ljus) + sh('M-14 4 C-12 -34 4 -46 24 -40 C44 -34 54 -14 52 4Z', F.lila) + rr(-56, 2, 112, 14, 7, F.ljus, 7) + ror('M-14 -2 Q-12 -34 12 -46', VIT, 13) + K.hjarta(28, -16, .36, F.rosa).replace(/stroke-width="7"/, 'stroke-width="12"');
const valpen_biter_i_tofflan = golvet + at(-14, 26, .9, ror('M68 260 C42 262 26 242 34 216', F.tra, 16) + sitt(F.tra) + fl('M84 170 C100 158 122 154 134 156 C136 176 118 194 98 194 C84 194 80 182 84 170Z', F.bark)) + st('M10 202 Q8 188 14 174', INK, 7)
  + at(82, 106, 1.02, sh('M-26 -50 Q-22 -72 -4 -74 Q-4 -66 2 -64 Q10 -70 18 -66 Q16 -58 22 -48Z', F.tra) + hundP(sh('M4 30 Q34 50 78 46 Q96 52 84 64 Q42 80 -2 58Z', F.tra) + at(68, 90, 1, zoom(0, 0, .6, tofflan), -5)), -5) + st('M130 118 L136 130 L143 117 M156 115 L163 128 L169 114', INK, 11) + sh('M130 117 L136 129 L143 116Z M156 114 L163 127 L169 113Z', VIT, 3) + at(240, 266, .92, zoom(0, 0, 1, toffelsida));

const hunden_ger_tass = (p) => golvet + ror('M62 252 C26 254 12 228 22 204', F.tra, 16) + at(-2, 4, 1, sitt(F.tra)) + fl('M150 164 H176 C184 188 182 212 176 226 C158 214 146 188 150 164Z', F.gradde) + at(128, 104, 1.02, hundstangd, -6) + halsband('M94 146 Q122 176 164 160') + ci(136, 178, 10, F.sol, 6)
  + klipp('tas5', 'M200 100 H294 V300 H200Z', ror('M326 262 L286 212', p.shirt, 32) + kupa(p, 292, 220, 1, -66, -1)) + hel(F.tra, slang([[156, 196, 18], [196, 196, 15], [230, 184, 15]]), rund(232, 183, 17)) + fl(rund(154, 194, 16), F.tra) + st('M238 174 L248 178 M238 186 L249 187', INK, 5);

const hunden_simmar = tavla('sim5', himmel() + fl(yta(170) + 'V304 H-4Z', F.sjo) + ror('M52 172 C32 168 22 150 24 130', F.tra, 16) + at(-14, 0, .98, hel(F.tra, slang([[90, 200, 18], [70, 232, 13], [44, 248, 11]]), slang([[196, 206, 17], [232, 226, 13], [262, 218, 12]]), rund(263, 218, 12)) + hel(F.tra, 'M52 178 C60 150 110 146 146 152 L170 100 L216 130 C212 160 224 190 206 212 C180 232 110 230 76 216 C56 206 46 194 52 178Z', slang([[88, 206, 22], [98, 238, 14], [78, 262, 11]]), rund(77, 262, 11), slang([[186, 208, 20], [206, 240, 14], [232, 252, 12]]), rund(233, 252, 12)) + halsband('M150 142 Q178 168 218 154') + at(178, 92, 1.02, hundP(gap('M20 10 L92 2 L82 38 L16 42Z') + sh('M34 42 C42 26 62 24 78 38 L70 52 H38Z', F.ros, 6) + sh('M6 32 Q34 46 72 42 Q86 48 76 58 Q40 74 0 58Z', F.tra)), -6))
  + vatten(170, F.sjo, .2), st('M10 206 Q30 196 44 204 M8 226 H30 M256 190 Q276 184 292 190 M252 276 q10 -10 20 0 M116 276 q12 -10 24 0 q12 -10 24 0', F.is, 7)) ;

// With the lead in the mouth; the nose keeps clear of the door
const hunden_vantar_vid_dorren = golvet + sh('M196 282 V24 Q196 12 208 12 H280 Q292 12 292 24 V282Z', F.gradde) + sh('M214 282 V34 H276 V282Z', F.rav) + rr(228, 52, 34, 78, 6, F.rav, 6) + rr(228, 196, 34, 62, 6, F.rav, 6) + ci(228, 164, 8, F.sol, 6) + st('M190 282 H292', INK, 8)
  + at(-14, 40, .88, ror('M68 262 C42 268 28 250 36 226', F.tra, 16) + sitt(F.tra) + st('M108 174 Q136 192 176 166', INK, 25) + st('M108 174 Q136 192 176 166', F.rod, 11)) + at(80, 142, .9, hundP(sh('M4 28 Q34 44 72 40 Q88 46 78 56 Q42 72 -2 56Z', F.tra) + ror('M58 14 C24 60 26 116 48 116 C70 116 70 62 62 16', F.rod, 8) + ror('M70 14 C82 40 88 60 88 84', F.rod, 8) + ci(88, 98, 9, F.stal, 6) + st('M88 107 V116 Q88 126 97 124 Q104 120 101 112', INK, 13) + st('M88 107 V116 Q88 126 97 124 Q104 120 101 112', F.stal, 4)), -10);

const hunden_bar_en_pinne = golvet + at(-6, 14, 1, inre(D7.hund.replace(/<path d="M12 86[^>]*>/, '')).slice(0, inre(D7.hund.replace(/<path d="M12 86[^>]*>/, '')).lastIndexOf('<g transform="translate(190 104)')) + at(178, 98, 1, hundansikte(ogon(0, -2) + kind(0, 24, 56).replace(/$/, '')) ))
  + ror('M40 164 L290 142 M250 146 L274 112 M92 160 L74 136', F.brun, 16) + lov(274, 112, -80, 1) + sh('M150 146 L156 162 L163 145Z M182 143 L189 158 L195 142Z', VIT, 5) + st('M140 146 Q158 152 172 140 Q188 150 206 140', INK, 7);

const hunden_kliar_sig = golvet + ror('M80 262 C44 270 16 256 14 232', F.tra, 16) + at(18, 4, 1, hel(F.tra, 'M58 236 C54 190 84 160 116 150 L172 160 C182 190 178 220 172 270 H74 Q58 266 58 236Z') + hel(F.tra, lem(144, 220, 32, 276)) + st('M138 268 V222 M160 266 V274', INK, 6)) + halsband('M134 172 Q160 190 194 170') + at(176, 104, .98, hundansikte(blund(-28, 0, 15) + blund(28, 0, 15) + kind(0, 26, 56) + sh('M-14 40 H14 Q12 60 0 60 Q-12 60 -14 40Z', MUN, 5) + fl('M-8 56 Q0 46 8 56Z', F.ros)), 14)
  + hel(F.tra, slang([[104, 232, 34], [66, 196, 20], [66, 154, 14], [88, 122, 13]]), rund(104, 232, 34), rund(90, 119, 15)) + st('M88 206 C104 196 128 204 136 228', INK, 0) + st('M94 108 L104 112 M98 120 L108 124', INK, 5) + streck('M58 112 Q46 98 50 80 M76 88 Q70 74 76 58 M40 134 Q24 122 24 102');

// ---- the cat
const kattlugn = sh('M-46 -30 L-46 -86 Q-42 -92 -34 -88 L4 -54Z M4 -52 L30 -92 Q38 -94 40 -84 L42 -36Z', F.gra) + fl('M-36 -50 L-36 -74 L-14 -56Z', F.rosa) + sh('M-60 8 C-64 -36 -34 -60 2 -58 C32 -56 50 -40 56 -22 Q76 -20 76 -2 Q76 26 52 32 C24 52 -52 54 -60 8Z', F.gra) + fl('M42 -8 Q56 -18 70 -10 Q76 22 48 28 Q30 30 24 18 Q26 0 42 -8Z', VIT) + sh('M62 -24 Q76 -26 78 -16 Q72 -8 64 -12Z', F.ros, 5) + st('M68 -8 Q64 8 46 8', INK, 5) + oga(18, -20) + st('M34 10 L2 6 M34 18 L4 24', INK, 5);
const kattansikte = del(D7.katt, '190 104');
const kattben = (p) => hel(F.gra, slang(p), rund(p.at(-1)[0], p.at(-1)[1], p.at(-1)[2] + 1.5));
const katten_hoppar = golv(286, 8, 176) + prickar(6, [28, 270], [28, 236], [48, 206]) + sh('M242 132 H278 V186 Q252 170 242 132Z', F.bark) + rr(206, 112, 86, 22, 6, F.tra)
  + at(-14, 118, .76, ror('M66 150 C38 148 36 112 12 108', F.gra, 16) + kattben([[88, 176, 21], [66, 210, 13], [32, 224, 10]]) + kattben([[196, 150, 17], [250, 142, 12], [288, 154, 10]]) + hel(F.gra, slang([[82, 162, 32], [130, 152, 31], [184, 150, 34]]), rund(82, 162, 32), rund(184, 150, 34), slang([[82, 176, 27], [48, 196, 16], [14, 200, 12]]), rund(13, 200, 13), slang([[192, 168, 20], [250, 178, 13], [286, 190, 11]]), rund(287, 190, 12)) + st('M96 134 C122 140 124 172 100 184', INK, 6) + at(196, 100, .98, kattansikte, 20), -32);

const katten_sitter_i_fonstret = tavla('fon5', himmel(F.rav) + st('M0 40 H300 M0 86 H300 M0 132 H300 M0 178 H300 M0 224 H300 M0 270 H300', F.rod, 6) + rr(34, 18, 232, 224, 10, VIT) + rr(54, 38, 192, 196, 5, F.sol)
  + ror('M196 218 C230 218 232 176 218 158', F.gra, 15) + hel(F.gra, 'M106 240 C84 226 92 170 118 148 H182 C208 170 216 226 194 240Z') + fl('M128 146 H172 C174 176 164 196 150 200 C136 196 126 176 128 146Z', VIT) + st('M150 238 V206', INK, 7) + at(150, 108, .96, kattansikte), rr(22, 234, 256, 28, 10, VIT) + hel(F.gra, rund(128, 238, 15), rund(172, 238, 15)) + st('M123 242 V250 M133 242 V250 M167 242 V250 M177 242 V250', INK, 5));

const klor = (x, y, r = 0) => at(x, y, 1, st('M4 -9 L18 -11 M6 0 H21 M4 9 L18 11', INK, 9) + st('M4 -9 L18 -11 M6 0 H21 M4 9 L18 11', VIT, 3.5), r);
const katten_kloser = golvet + ror('M282 262 V276 M170 262 V276', F.tra, 11) + sh('M196 146 V74 Q196 40 232 40 H292 V210 H196Z', F.ros) + rr(204, 176, 88, 40, 12, F.rosa) + sh('M196 214 H292 V264 H196Z', F.ros) + sh('M150 160 Q150 122 184 122 Q218 122 218 160 V250 Q218 266 202 266 H166 Q150 266 150 250Z', F.ros)
  + st('M166 154 L172 232 M184 148 L190 238 M202 156 L206 226', INK, 15) + st('M166 154 L172 232 M184 148 L190 238 M202 156 L206 226', VIT, 5) + st('M172 236 q-8 8 -2 16 M190 242 q8 6 2 14', INK, 5)
  + ror('M44 262 C12 262 6 226 26 210', F.gra, 15) + kattben([[126, 160, 17], [150, 146, 13], [168, 130, 12]]) + klor(172, 134, 62) + hel(F.gra, slang([[74, 228, 38], [84, 190, 36], [96, 154, 30]]), rund(74, 228, 38), rund(96, 154, 30), lem(56, 236, 60, 278)) + st('M96 278 V272', INK, 5) + st('M56 236 C62 210 94 208 102 232 C106 246 102 258 98 264', INK, 7) + kattben([[108, 176, 19], [144, 172, 14], [172, 160, 12]]) + klor(178, 164, 56) + at(92, 96, .9, kattansikte.replace(/<ellipse cx="-30.*?(?=<ellipse cx="-58|<ellipse cx="-5)/, '$&'), 6);

const kattungehuvud = del(del(D54.kattunge, '82 94'), '180 118');
// The mouth holds the skin of the neck; from there the kitten hangs, its legs curled
const ungen = ror('M-8 92 C-30 110 -24 128 -4 122', F.orange, 10) + hel(F.orange, slang([[2, 4, 13], [-2, 34, 24], [-2, 68, 29], [4, 94, 25]]), rund(4, 94, 25), slang([[14, 106, 15], [42, 111, 11]]), rund(44, 110, 11)) + hel(F.orange, slang([[8, 58, 11], [38, 60, 10]]), rund(40, 60, 11)) + fl(rund(12, 60, 11) + ' ' + rund(4, 78, 20), F.orange) + st('M46 57 V63 M50 107 V113', INK, 4) + fl('M10 80 C26 82 26 96 14 100 C4 96 2 86 10 80Z', F.gradde, 0) + st('M-26 50 L-13 53 M-30 68 L-16 69 M-26 86 L-13 85', F.bark, 7);
const kattmamman_bar_ungen = golvet + at(-6, 74, .76, ror('M52 166 C12 160 16 112 36 98 C52 86 50 60 28 62', F.gra, 16) + kattben([[92, 200, 18], [104, 236, 14], [90, 262, 12]]) + kattben([[172, 200, 18], [160, 236, 14], [178, 262, 12]]) + hel(F.gra, 'M42 180 C40 140 72 126 120 128 C150 126 164 96 184 88 C214 110 214 226 180 226 C160 232 144 230 130 230 C76 232 44 222 42 180Z', slang([[70, 196, 27], [58, 234, 16], [38, 262, 13]]), rund(39, 262, 14), slang([[188, 196, 24], [200, 234, 15], [190, 262, 13]]), rund(191, 262, 14)) + st('M78 134 L74 150 M106 130 L100 148 M134 130 L128 146', F.natt, 7))
  + at(214, 132, 1, ungen, -6) + at(243, 150, .5, zoom(0, 0, 1, kattungehuvud.replace(/<ellipse cx="-31".*?(?=<ellipse cx="-58)/, blund(-31, 2, 14) + blund(31, 2, 14))), 14) + sh('M198 158 Q192 128 196 104 L214 100 Q220 116 230 128 Q208 136 198 158Z', F.orange, 7)
  + at(142, 98, .94, kattlugn, 2);

// ---- the tortoise: out, and in
const ruta2 = (y, c) => rr(8, y, 284, 140, 16, c);
const PADDA = inre(D7.skoldpadda), SKAL = PADDA.slice(PADDA.indexOf('<path d="M26 208'), PADDA.indexOf('<rect'));
const skoldpaddan_drar_in_huvudet = ruta2(6, F.is) + st('M26 134 H274', INK, 7) + zoom(50, -28, .6, PADDA) + ruta2(154, F.is) + st('M26 282 H274', INK, 7)
  + zoom(50, 139, .6, SKAL + sh('M126 206 C126 164 142 144 164 146 C188 152 200 180 202 206Z', INK) + rr(16, 198, 204, 40, 16, F.sol)) + [140, 158].map((x) => el(x, 246, 8, 10, VIT, 0) + ci(x + 1.5, 247, 5, INK, 0)).join('') + streck('M204 214 L220 204 M210 238 H230');

const alla = { grisen_sover, kon_ligger_i_graset, lammet_hoppar, geten_ater, rattan_gnager, honan_gar_med_kycklingarna, honan_pickar, ankan_dyker, svanen_med_ungar, hasten_rullar_sig, hasten_ater_morot, hasten_drar_vagnen, kaninen_hoppar, hamstern_fyller_kinderna, valpen_biter_i_tofflan, hunden_ger_tass, hunden_simmar, hunden_vantar_vid_dorren, hunden_bar_en_pinne, hunden_kliar_sig, katten_hoppar, katten_sitter_i_fonstret, katten_kloser, kattmamman_bar_ungen, skoldpaddan_drar_in_huvudet };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { valpen_biter_i_tofflan: [6, 2, .98], kattmamman_bar_ungen: [9, 1, .97], grisen_sover: [9, -25, .95], lammet_hoppar: [4, 3, .955], geten_ater: [7, -12, .963], rattan_gnager: [7, -18, .969], honan_gar_med_kycklingarna: [13, -7, .91], honan_pickar: [-4, -11], hasten_rullar_sig: [16, 8, .902], hasten_drar_vagnen: [4, -4, .861], kaninen_hoppar: [12, 12, .947], hunden_bar_en_pinne: [2, 4, .95], hunden_kliar_sig: [9, -2, .996], katten_hoppar: [4, -4, .973], katten_kloser: [8, 8, .959], skoldpaddan_drar_in_huvudet: [3, 3, .98] };
export const B = lagg(alla, plats);
