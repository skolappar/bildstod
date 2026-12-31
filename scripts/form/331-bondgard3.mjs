// The farm and the pets once more, as short sentences: the animal of the bank and the one thing it does, or the place where it is.
// Heads and bodies are those of 7-djur, 30-djur2 and 54-djur3; the small helpers that are not exported are copied from 252, 269 and 293.
import * as K from './kit.mjs';
import { hel, lem, oga, ogon, rosig, kind, le, nos, slang, rund, ull, gras, KROPP } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D207 } from './207-djurgor1.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, blund, gap, prick, kula, streck } from './207-djurgor1.mjs';
import { del, hov, moln, himmel, mark, grasplan, lagg } from './237-djurgor3.mjs';
import { inre, fran, lemmar, linje, fisken } from './269-djurgor8.mjs';
import { arma, nyp } from './197-vardag6.mjs';
import { fg, ar } from './42-verb1.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
const smal = (x, y, s, i, w = 6) => at(x, y, s, linje(i, w / 8 / s)); // a small animal with a thinner line
const vand = (i) => K.spegla(i);                                      // facing the other way
const halm = (x, y, w, h) => sh(`M${x} ${y} Q${x + w * .14} ${y - 14} ${x + w * .3} ${y - 4} Q${x + w * .5} ${y - 16} ${x + w * .7} ${y - 4} Q${x + w * .86} ${y - 14} ${x + w} ${y} C${x + w} ${y + h * .7} ${x + w * .84} ${y + h} ${x + w * .5} ${y + h} C${x + w * .16} ${y + h} ${x} ${y + h * .7} ${x} ${y}Z`, F.sol);

// ---- cows
const HORN = 'M34 -46 C62 -46 84 -62 82 -96 C106 -76 104 -30 56 -20Z';
const tjurhuvud = sh(HORN, F.gradde) + K.spegla(sh(HORN, F.gradde), 0) + sh('M-62 -20 C-90 -34 -108 -18 -102 0 C-92 12 -76 10 -66 2Z M62 -20 C90 -34 108 -18 102 0 C92 12 76 10 66 2Z', F.bark) + sh('M0 -62 C52 -62 72 -34 70 0 C68 30 56 40 48 56 C30 74 -30 74 -48 56 C-56 40 -68 30 -70 0 C-72 -34 -52 -62 0 -62Z', F.bark)
  + ci(-30, -8, 17, VIT, 0) + ci(30, -8, 17, VIT, 0) + ogon(0, -6, 29, .95) + st('M-50 -32 L-14 -20 M50 -32 L14 -20', INK, 8) + el(0, 44, 54, 28, F.ljus) + el(-21, 36, 7, 7, INK, 0) + el(21, 36, 7, 7, INK, 0) + st('M-12 44 C-22 78 22 78 12 44', INK, 14) + st('M-12 44 C-22 78 22 78 12 44', F.sol, 5)
  + sh('M-30 -52 Q-26 -78 -8 -76 Q0 -88 12 -76 Q30 -78 30 -52 Q18 -44 10 -50 Q0 -40 -10 -50 Q-20 -44 -30 -52Z', INK, 6);
const tjuren_stampar = golvet + ror('M44 150 C14 150 6 110 26 84', F.bark, 8) + sh('M18 88 Q6 66 24 50 Q42 66 34 90Z', INK, 6)
  + [90, 150].map((x) => hel(F.bark, lem(x, 192, 32, 278)) + `<path d="${lem(x, 260, 32, 278)}" fill="${INK}"/>`).join('')
  + hel(F.bark, 'M40 168 C38 128 74 122 108 122 C130 76 206 72 226 118 C238 160 222 208 178 214 C140 226 88 228 64 218 C44 208 40 192 40 168Z', lem(46, 184, 36, 280), slang([[196, 190, 24], [238, 212, 16], [226, 246, 12]])) + `<path d="${lem(46, 260, 36, 280)}" fill="${INK}"/>` + hov([[238, 212, 16], [226, 248, 12]], INK, 20)
  + at(206, 104, .94, tjurhuvud, 4) + moln([[206, 276, .42], [172, 284, .3]], F.ljus) + streck('M252 250 L262 266 M270 236 L286 246') + kula([[240, 274, 5], [262, 280, 4]], F.brun, 5);
const kalven = del(D30.kalv, '92 90'), kon_med_kalv = grasplan(256) + zoom(-8, 30, .86, inre(D7.ko)) + zoom(146, 142, .51, kalven) + gras([[126, 282], [30, 282]]);

const koP = sh('M-14 -44 C-40 -52 -46 -76 -34 -92 C-28 -76 -12 -70 4 -58Z', F.gradde) + sh('M-54 6 C-62 -36 -34 -60 2 -54 C32 -50 48 -40 66 -36 C98 -40 114 -20 108 -2 Q106 30 80 34 L24 40 C2 56 -48 48 -54 6Z', VIT) + fl('M-50 4 C-56 -32 -32 -54 0 -50 C24 -46 38 -40 44 -34 C48 -8 24 10 2 8 C-20 10 -34 24 -40 26 Q-48 18 -50 4Z', INK) + fl('M66 -32 C92 -36 108 -20 104 -4 Q102 26 80 30 L66 31 C52 -4 54 -22 66 -32Z', F.rosa) + st('M66 -34 C52 -14 54 14 66 34', INK, 6) + el(94, -18, 6, 7, INK, 0) + st('M104 10 Q92 20 76 16', INK, 6);
const kohoger = ci(20, -20, 18, VIT, 0) + oga(21, -20) + sh('M-34 -22 C-62 -44 -86 -34 -84 -16 C-78 2 -56 4 -36 -4Z', INK) + sh('M-20 -50 Q-14 -72 8 -76 Q4 -66 12 -64 Q24 -66 28 -62 Q18 -56 22 -46 Q0 -38 -20 -50Z', VIT, 7);
const klov = (p, c = VIT) => hel(c, slang(p)) + hov(p, F.brun, 18);
const steg = (c, v = 0) => klov([[74, 196, 17], [92 - v, 232, 13], [100 - v, 262, 11]], c) + klov([[176, 196, 17], [160 + v, 232, 13], [150 + v, 262, 11]], c); // the far legs of a walker
const ko_gar = st('M44 160 C18 160 12 190 16 214', INK, 16) + sh('M14 206 Q0 226 12 244 Q30 234 24 210Z', INK, 6) + steg(VIT) + sh('M98 214 Q100 240 118 240 Q136 240 138 214Z', F.rosa, 7)
  + klov([[62, 196, 18], [50, 232, 13], [38, 262, 11]]) + klov([[192, 196, 18], [210, 232, 13], [226, 262, 11]]) + hel(VIT, KROPP, slang([[180, 160, 34], [214, 128, 32]])) + fl('M58 142 C76 130 108 131 122 133 C128 158 104 176 84 172 C64 168 52 158 58 142Z M128 180 C140 172 160 184 156 202 C152 216 130 216 124 204 C120 194 120 186 128 180Z', INK) + at(222, 104, .92, koP + kohoger, 4);
const lada = (x, y, s) => smal(x, y, s, sh('M-110 0 V-150 L-70 -214 L0 -262 L70 -214 L110 -150 V0Z', F.rod) + rr(-52, -118, 104, 118, 0, INK) + st('M-56 0 V-122 H56 V0', INK, 22) + st('M-56 0 V-122 H56 V0', VIT, 9) + rr(-22, -196, 44, 34, 4, F.natt) + st('M-122 -142 L-76 -218 L0 -268 L76 -218 L122 -142', INK, 34) + st('M-122 -142 L-76 -218 L0 -268 L76 -218 L122 -142', F.stal, 16));
const korna_gar_hem = tavla('hem31', himmel() + K.moln(70, 58, .6) + mark(150, F.blad, 14) + fl('M-4 262 Q150 250 214 232 L286 232 Q250 280 150 304 H-4Z', F.ljus) + st('M-4 262 Q150 250 214 232 M286 232 Q256 276 170 304', INK, 6) + lada(222, 236, .66) + smal(124, 138, .4, ko_gar) + smal(56, 156, .4, ko_gar) + smal(-10, 176, .4, ko_gar));

// ---- horses
const folet = del(D30.fol, '98 90'), hasten_med_fol = grasplan(256) + zoom(-4, 34, .86, inre(D7.hast)) + zoom(148, 142, .5, vand(folet)) + gras([[126, 282], [30, 282], [278, 284]]);
const hasten_springer = grasplan(262) + el(150, 270, 100, 7, F.tall, 0) + zoom(12, 24, .9, del(D207.hasten_galopperar, '26 34')) + moln([[36, 262, .5], [72, 274, .36]], F.gradde) + streck('M16 60 H54 M10 84 H40');
const hastens = fran(inre(D7.hast), '<path d="M206 44'), kors = (x, y, w, h) => rr(x, y, w, h, 4, F.ljus) + st(`M${x + 8} ${y + 8} L${x + w - 8} ${y + h - 8} M${x + w - 8} ${y + 8} L${x + 8} ${y + h - 8}`, INK, 17) + st(`M${x + 8} ${y + 8} L${x + w - 8} ${y + h - 8} M${x + w - 8} ${y + 8} L${x + 8} ${y + h - 8}`, F.tra, 5) + st(`M${x} ${y} H${x + w} V${y + h} H${x}Z`);
const hasten_tittar_ut_ur_stallet = tavla('ut31', himmel(F.rod) + st('M24 0 V300 M208 0 V300 M250 0 V300 M292 0 V300', MUN, 6) + rr(48, 34, 136, 262, 4, INK) + st('M48 296 V34 H184 V296', INK, 26) + st('M48 296 V34 H184 V296', VIT, 11)
  + klipp('ut31b', 'M56 -20 H310 V310 H56Z', zoom(-74, 30, 1.16, hel(F.bark, 'M108 260 C110 190 140 140 164 74 L214 92 C208 130 214 190 206 260Z') + hastens)) + kors(56, 196, 122, 100) + fl('M8 282 H292 V292 H8Z', F.blad) + st('M8 280 H292', INK, 7));

// ---- sheep and goats
const farhuvud = (o = oga(-24, 3) + oga(24, 3)) => sh('M-36 -14 C-62 -36 -88 -20 -86 -4 C-78 10 -54 8 -40 2Z M36 -14 C62 -36 88 -20 86 -4 C78 10 54 8 40 2Z', F.ljus) + sh('M0 -44 C40 -44 54 -20 50 10 C48 42 28 60 0 60 C-28 60 -48 42 -50 10 C-54 -20 -40 -44 0 -44Z', F.ljus) + sh(ull(0, -42, 38, 17, 9, 16), VIT) + o + kind(0, 26, 36) + le(0, 42, 12) + nos(0, 32);
const farS = sh('M-46 8 C-54 -30 -30 -50 0 -46 C28 -44 48 -36 74 -30 Q98 -24 94 0 Q90 24 68 28 L30 34 C4 52 -40 48 -46 8Z', F.ljus) + st('M92 -4 Q78 12 56 8', INK, 6) + el(86, -20, 9, 7, INK, 0) + oga(26, -18) + sh('M-20 -12 C-40 -10 -56 12 -50 32 C-30 34 -10 18 -6 0Z', F.ljus) + sh(ull(-16, -44, 34, 20, 9, 14), VIT);
const farben = (x, y, w = 28, y1 = 190) => hel(F.tra, lem(x, y1, w, y)) + `<path d="${lem(x, y - 17, w, y)}" fill="${F.brun}"/>`;
const BONDE = { skin: '#f8d3b0', hair: '#7a4322', shirt: F.rod, pants: F.sjo, har: 'lugg', skagg: true, vuxen: true };
const strahatt = at(0, 0, .94, sh('M-50 -34 C-54 -78 -34 -98 0 -98 C34 -98 54 -78 50 -34Z', F.sol) + st('M-48 -46 H48', F.rod, 13) + el(0, -28, 94, 14, F.sol));
const klippa_faret = (() => { const s = .92, h = [222, 134];
  return golvet + fg(BONDE, { cx: 222, s, hals: h, huvud: [218, 82], hoft: [222, 206], blick: -8, lut: -4, vb: [[212, 238], [212, 264]], hb: [[240, 238], [244, 264]], pa: st('M126 168 L122 128 M174 168 L178 128', INK, 16) + st('M126 168 L122 128 M174 168 L178 128', F.sjo, 5) + sh('M120 200 V166 H180 V200 L186 236 H114Z', F.sjo, 7) }) + at(218, 82, .773, strahatt, -4)
    + farben(100, 274) + farben(206, 274) + farben(72, 280) + farben(176, 280) + sh('M112 178 C146 168 230 164 240 194 C246 224 220 236 166 238 C126 238 100 228 112 178Z', F.gradde) + st('M200 206 V220 M222 196 V210 M180 214 V226', F.tra, 6)
    + sh(ull(106, 190, 60, 48, 11, 22), VIT) + st('M112 206 q12 14 24 0 M84 218 q12 14 24 0 M122 172 q10 12 20 2', INK, 6) + at(80, 176, .84, farhuvud())
    + sh(ull(140, 134, 20, 11, 7, 10), VIT, 6) + at(178, 158, 1, st('M-20 -14 L-32 -15 M-21 0 H-34 M-20 14 L-32 15', INK, 6) + sh('M-22 -22 L4 -18 V18 L-22 22Z', F.stal, 6) + rr(0, -19, 62, 38, 14, F.natt), -20) + ar(BONDE, s, h, 1, [270, 176], [218, 146])
    + sh(ull(254, 266, 30, 13, 9, 13), VIT, 7); })();
const lammkropp = [96, 168].map((x) => farben(x, 266, 27)).join('') + ci(40, 166, 15, VIT) + [68, 144].map((x) => farben(x, 268, 27)).join('') + sh(ull(122, 178, 66, 38, 11, 21), VIT) + st('M82 172 q10 12 20 0 M108 196 q10 12 20 0', INK, 6);
const lammet_dricker = golvet + at(-20, 12, 1, lammkropp) + at(184, 166, 1.02, farS, 42) + sh('M170 230 H290 L280 272 Q278 280 268 280 H192 Q182 280 180 272Z', F.stal) + fl('M174 230 H286 L284 240 H176Z', F.sjo) + el(230, 230, 62, 13, F.sjo) + st('M196 230 q9 7 18 0 M252 231 q8 7 16 0', F.is, 6);
const lammet_sover = K.mane(252, 52, 1) + halm(10, 236, 280, 52) + ci(272, 196, 17, VIT) + hel(F.tra, slang([[210, 232, 14], [246, 248, 12]]), rund(248, 248, 12)) + sh(ull(182, 190, 84, 50, 13, 25), VIT) + st('M150 166 q12 14 24 0 M196 160 q12 14 24 0 M178 204 q12 14 24 0 M222 194 q12 14 24 0', INK, 6)
  + hel(F.tra, slang([[130, 236, 14], [88, 252, 13], [58, 250, 12]]), rund(56, 250, 12)) + `<path d="${rund(54, 250, 12)}" fill="${F.brun}"/>` + at(104, 184, 1.1, farhuvud(blund(-24, 4, 13) + blund(24, 4, 13)), -10) + st('M150 274 L182 266 M206 278 L240 268 M40 276 L70 270', INK, 5);
const geten_pa_taket = golv(286) + sh('M44 192 H256 V286 H44Z', F.rod) + st('M78 196 V284 M112 196 V284 M188 196 V284 M222 196 V284', INK, 5) + rr(124, 216, 52, 70, 4, F.bark) + ci(164, 254, 5, F.sol, 5) + sh('M16 200 L52 152 H248 L284 200Z', F.gra) + st('M88 156 L70 196 M150 156 V196 M212 156 L230 196', INK, 6) + zoom(58, -6, .6, inre(D30.get));
const KILL = del(D30.killing, '84 90'), killhuvud = del(KILL, '182 116').replace(/<path d="M-?[\d.]+ 40 Q[^>]*>/, sh('M-13 38 H13 Q11 54 0 54 Q-11 54 -13 38Z', MUN, 5));
const killben = (p) => klov(p, F.gradde), killflack = 'M34 142 C34 116 58 104 84 102 C98 122 88 150 68 166 C48 172 36 162 34 142Z', killsvans = sh('M46 130 C26 118 20 96 28 80 C48 84 60 102 64 122Z', F.gradde);
const killhopp = killben([[92, 150, 14], [58, 172, 10], [30, 196, 9]]) + killben([[178, 140, 13], [220, 146, 10], [244, 168, 8]]) + killsvans + hel(F.gradde, slang([[68, 142, 36], [120, 132, 33], [176, 122, 35]]), rund(68, 142, 36), rund(176, 122, 35)) + fl(killflack, F.tra) + killben([[84, 160, 16], [66, 198, 11], [40, 220, 9]]) + killben([[166, 146, 15], [202, 172, 11], [212, 204, 9]]) + fl(rund(84, 154, 15) + ' ' + rund(166, 140, 14), F.gradde) + at(204, 86, 1, killhuvud, 6);
const killingarna_leker = grasplan(256) + gras([[128, 282], [34, 278]]) + rr(176, 214, 104, 60, 8, F.bark) + st('M198 240 V262 M250 236 V264', INK, 5) + el(228, 214, 52, 14, F.ljus) + el(228, 214, 26, 6, 'none', 5) + smal(142, 60, .56, vand(KILL.replace(/<path d="M-?[\d.]+ 40 Q[^>]*>/, sh('M-13 38 H13 Q11 54 0 54 Q-11 54 -13 38Z', MUN, 5))), 7)
  + smal(-2, 78, .62, killhopp, 7) + streck('M24 232 V246 M52 238 V250');
const farP = ci(38, 158, 16, VIT) + hel(F.tra, slang([[88, 200, 14], [104, 232, 12], [110, 262, 11]])) + hov([[104, 232, 12], [110, 262, 11]], F.brun, 18) + hel(F.tra, slang([[172, 200, 14], [160, 232, 12], [150, 262, 11]])) + hov([[160, 232, 12], [150, 262, 11]], F.brun, 18) + hel(F.tra, slang([[70, 200, 15], [56, 232, 12], [44, 262, 11]])) + hov([[56, 232, 12], [44, 262, 11]], F.brun, 18) + hel(F.tra, slang([[186, 200, 15], [202, 232, 12], [216, 262, 11]])) + hov([[202, 232, 12], [216, 262, 11]], F.brun, 18)
  + sh(ull(124, 166, 84, 48, 13, 23), VIT) + st('M76 154 q12 14 24 0 M104 184 q12 14 24 0 M116 142 q10 12 20 2', INK, 6) + at(214, 112, .96, farS, 4);
const faren_gar_pa_rad = tavla('rad31', himmel() + K.solen(52, 54, 18) + mark(130, F.blad, 14) + fl('M-4 238 Q150 226 304 238 V286 Q150 274 -4 286Z', F.ljus) + st('M-4 238 Q150 226 304 238 M-4 286 Q150 274 304 286', INK, 6) + smal(152, 126, .44, farP) + smal(76, 126, .44, farP) + smal(0, 126, .44, farP));

// ---- the pig
const grisben = (p) => hel(F.rosa, slang(p)) + hov(p, F.ros, 16);
const grisen_springer = grasplan(264) + el(150, 270, 90, 7, F.tall, 0) + at(4, 8, .98, st('M50 150 C24 160 10 132 28 124 C44 120 42 148 20 144', INK, 19) + st('M50 150 C24 160 10 132 28 124 C44 120 42 148 20 144', F.ros, 6) + grisben([[96, 192, 20], [82, 222, 14], [54, 240, 12]]) + grisben([[196, 190, 18], [236, 208, 13], [264, 226, 11]])
  + hel(F.rosa, slang([[88, 160, 46], [132, 156, 50], [184, 154, 46]]), rund(88, 160, 46), rund(184, 154, 46)) + grisben([[76, 190, 24], [50, 214, 15], [22, 224, 12]]) + grisben([[180, 194, 21], [218, 226, 14], [240, 250, 12]]) + fl(rund(82, 182, 24) + ' ' + rund(178, 184, 20), F.rosa) + at(212, 104, .92, del(D7.gris, '190 104'), 6)) + moln([[30, 268, .46], [66, 280, .32]], F.gradde) + streck('M12 74 H48 M24 98 H60');

// ---- hens
const HONA = (c, v, o = oga(210, 86)) => sh('M182 62 C172 48 180 38 190 42 C192 28 206 30 208 42 C218 36 226 46 222 58 L216 72Z', F.rod, 7) + sh('M236 84 L272 96 L236 108Z', F.sol, 7) + sh('M204 54 C232 56 246 80 238 106 C234 124 244 144 240 168 C234 208 200 226 146 226 C98 226 62 208 52 170 C34 150 22 122 28 92 Q46 92 56 108 Q56 84 72 70 Q88 84 90 106 Q100 98 112 98 C108 120 118 136 132 136 C148 134 156 120 162 102 C168 80 172 54 204 54Z', c) + st('M56 108 Q60 128 72 144 M90 106 Q90 124 100 140', INK, 6)
  + sh('M228 106 C218 126 224 140 234 140 C246 138 246 118 238 104Z', F.rod, 7) + sh('M84 168 C112 152 160 156 176 176 C166 208 114 212 84 168Z', v) + st('M112 178 Q128 188 148 180', INK, 6) + o;
const honan_pa_aggen = golv(288) + at(4, -26, 1, vand(HONA(VIT, F.stal))) + [[66, 212, -14], [108, 220, -6], [152, 222, 0], [196, 220, 6], [238, 212, 14]].map(([x, y, r]) => el(x, y, 25, 32, F.gradde, 8, r)).join('')
  + sh('M10 224 Q40 250 80 244 Q150 262 220 244 Q262 250 290 224 C294 262 258 288 150 288 C42 288 6 262 10 224Z', F.sol) + st('M32 254 L62 266 M80 260 L54 276 M104 268 L142 262 M160 278 L196 264 M212 274 L246 256 M250 268 L272 252 M96 282 L126 278', INK, 5);
const majs = (l) => l.map(([x, y, r]) => el(x, y, 8, 5, F.orange, 4, r)).join('');
const fot = (x, y, x2, y2) => ror(`M${x} ${y} L${x2} ${y2}`, F.sol, 7) + st(`M${x2 - 16} ${y2 + 9} L${x2} ${y2} L${x2 + 20} ${y2 + 9}`, INK, 20) + st(`M${x2 - 16} ${y2 + 9} L${x2} ${y2} L${x2 + 20} ${y2 + 9}`, F.sol, 7);
const pickar = (c, v) => fot(112, 206, 104, 270) + fot(150, 206, 158, 270) + sh('M250 184 C264 176 276 186 270 198 C284 202 282 218 270 220 C276 232 262 242 250 234Z', F.rod, 7) + sh('M216 226 C204 230 200 246 210 252 C222 254 230 244 230 232Z', F.rod, 7) + sh('M222 238 L240 278 L254 234Z', F.sol, 7)
  + sh('M66 176 C34 146 20 100 32 62 Q52 62 62 82 Q64 52 84 38 Q102 54 104 84 Q116 74 132 78 C132 96 140 104 158 104 C206 104 252 140 262 194 C268 222 258 244 238 244 C216 244 208 226 206 206 C190 226 160 232 128 228 C96 224 74 204 66 176Z', c) + st('M62 82 Q66 110 80 128 M104 84 Q104 104 114 120', INK, 6) + sh('M86 156 C112 140 162 146 178 170 C164 198 112 200 86 156Z', v) + st('M114 168 Q130 178 150 172', INK, 6) + oga(240, 206, 1.15);
const honorna_ater = sh('M10 168 Q80 152 150 160 T290 156 V270 Q290 288 272 288 H28 Q10 288 10 270Z', F.blad) + smal(76, 24, .54, pickar(F.tra, F.bark), 6.5) + majs([[190, 176, 10], [210, 184, -20], [236, 178, 30], [226, 166, 0], [176, 184, 40]]) + smal(-6, 126, .53, pickar(VIT, F.stal), 6.5) + smal(144, 126, .53, vand(pickar(VIT, F.stal)), 6.5)
  + majs([[122, 262, 20], [142, 278, -20], [160, 260, 10], [178, 276, 40], [150, 246, -40], [118, 280, 0], [194, 262, 0], [170, 246, 20]]);
const tafot = (x, y, c = F.rav) => ror(`M${x} ${y - 34} V${y - 8}`, c, 5) + st(`M${x - 20} ${y} L${x} ${y - 10} L${x + 20} ${y} M${x} ${y - 8} V${y + 2}`, INK, 17) + st(`M${x - 20} ${y} L${x} ${y - 10} L${x + 20} ${y} M${x} ${y - 8} V${y + 2}`, c, 5);
const KYCK = 'M116 34 L112 14 L128 26 L140 10 L146 32 C196 32 222 66 218 104 C234 124 236 150 230 172 C222 220 180 244 130 244 C76 244 36 218 34 176 C32 146 48 126 66 112 C54 70 78 40 116 34Z', kyckvinge = sh('M66 158 C40 164 36 198 58 214 C86 214 104 194 104 172 C94 156 80 152 66 158Z', F.orange);
const kyckling = (o) => tafot(100, 270) + tafot(154, 270) + sh('M40 160 L14 146 L22 172 L12 188 L44 194Z', F.sol) + o + sh(KYCK, F.sol) + kyckvinge;
const kycklingen_piper = golv(284, 20, 250) + at(-2, 6, 1, kyckling(gap('M196 70 L250 78 L232 104 L250 136 L200 132Z') + fl('M210 118 Q226 100 238 122 L222 130Z', F.ros) + sh('M206 62 L262 72 Q240 92 204 94Z', F.rav, 7) + sh('M204 112 Q228 122 250 140 Q226 148 200 138Z', F.rav, 7)) + oga(178, 80, 1.25) + rosig(166, 112)) + streck('M268 62 L286 48 M276 102 H294 M264 142 L282 156');
const kycklingen_i_handen = (p) => { const f = 'M190 232 H70 M190 251 H46 M190 269 H62'; return ror('M330 262 L262 256', p.shirt, 50) + zoom(38, 4, .8, kyckling('') + ogon(152, 92, 32, 1.15) + kind(152, 120, 50) + sh('M132 106 Q152 94 172 106 Q168 124 152 130 Q136 124 132 106Z', F.rav, 7))
  + st(f, INK, 30) + sh('M176 224 C206 216 236 222 270 226 V286 C236 292 200 288 176 278Z', p.skin, 14) + st('M190 232 H70', p.skin, 15) + st('M190 251 H46', INK, 27) + st('M190 251 H46', p.skin, 15) + st('M190 269 H62', INK, 27) + st('M190 269 H62', p.skin, 15) + fl('M172 224 C206 218 236 224 268 228 V284 C236 288 200 286 172 276Z', p.skin)
  + st('M232 252 C214 252 200 240 190 222', INK, 33) + st('M232 252 C214 252 200 240 190 222', p.skin, 19); };
const planka = (x, y, y2, w = 15) => sh(`M${x - w} ${y2} V${y + 14} L${x} ${y} L${x + w} ${y + 14} V${y2}Z`, F.ljus, 7);
const tuppen_pa_staketet = grasplan(268) + [30, 78, 126, 174, 222, 270].map((x) => planka(x, 196, 282, 16)).join('') + rr(6, 246, 288, 15, 5, F.tra, 7) + rr(6, 212, 288, 17, 5, F.tra, 7) + zoom(26, -4, .79, inre(D7.tupp)) + gras([[54, 284], [246, 284]]);

// ---- a chick, rabbits in the burrow, fish in the tank
const kaninhuvud = del(D7.kanin, '178 140');
const kaninungarna_i_boet = tavla('bo31', fl('M0 0 H300 V300 H0Z', F.brun) + fl('M-4 -4 H304 V38 Q220 48 150 38 T-4 40Z', F.blad) + st('M304 38 Q220 48 150 38 T-4 40', INK, 7) + sh('M20 176 C20 104 74 72 150 72 C226 72 280 104 280 176 C280 236 236 266 150 266 C64 266 20 236 20 176Z', INK) + prick([[34, 72], [262, 66], [272, 256], [30, 270], [150, 282], [60, 56]], F.bark, 6)
  + zoom(150, 146, .62, kaninhuvud) + zoom(76, 176, .62, kaninhuvud) + zoom(224, 176, .62, kaninhuvud) + sh('M24 214 L44 204 L62 218 L84 206 L106 220 L128 206 L150 220 L172 206 L194 220 L216 206 L238 218 L256 204 L276 214 C274 262 226 278 150 278 C74 278 26 262 24 214Z', F.sol) + st('M50 238 L78 248 M100 240 L74 262 M120 260 L156 246 M170 264 L204 246 M214 262 L246 240', INK, 5));
const flingor = (l) => l.map(([x, y], i) => el(x, y, 7.5, 5, i % 2 ? F.rod : F.orange, 4.5, i * 47)).join('');
const matfisk = (x, y, r, c, c2, s = 1) => at(x, y, s, fisken(c, c2) + el(-58, 0, 9, 15, c, 6) + el(-60, 0, 4.5, 9, MUN, 0), r);
const akvariefiskarna_ater = (p) => fl('M16 124 H284 V282 H16Z', F.is) + fl('M16 262 Q80 246 150 256 T284 250 V282 H16Z', F.sol) + st('M16 262 Q80 246 150 256 T284 250', INK, 6) + ror('M264 250 Q250 226 264 204 Q274 186 262 168 M36 254 Q24 234 36 212', F.tall, 8)
  + st('M16 124 q22 -12 44.600 0 t44.600 0 t44.600 0 t44.600 0 t44.600 0 t44.600 0', F.sjo, 9) + matfisk(72, 190, 56, F.orange, F.rav, .84) + matfisk(146, 196, 90, F.rod, F.sol, .84) + matfisk(218, 190, 124, F.sol, F.orange, .84) + flingor([[104, 126], [144, 126], [172, 124], [34, 126], [66, 124], [208, 126], [246, 124]]) + st('M16 78 V276 Q16 286 26 286 H274 Q284 286 284 276 V78') + arma(p, 'M326 -24 L236 14') + nyp(p, 172, 40, -22) + flingor([[160, 64], [146, 80], [172, 82], [156, 100]]);

// ---- kittens and the cat
const kattungehuvud = del(del(D54.kattunge, '82 94'), '180 118'), gladkatt = kattungehuvud.replace(/<path d="M-13 33[^>]*>/, sh('M-14 33 H14 Q12 52 0 52 Q-12 52 -14 33Z', MUN, 5));
const korg = (() => { const K0 = 'M22 192 H278 L260 266 Q256 284 240 284 H60 Q44 284 40 266Z', rad = (y, x, n, b) => Array.from({ length: n }, (_, i) => `M${x + i * b} ${y} q${b * .5} 11 ${b - 8} 0`).join(' ');
  return sh(K0, F.tra) + klipp('korg31', K0, st(rad(216, 24, 8, 33) + ' ' + rad(238, 6, 9, 33) + ' ' + rad(260, 24, 8, 33), F.brun, 7)) + st(K0) + ror('M20 192 H280', F.bark, 15) + st([44, 76, 108, 140, 172, 204, 236, 262].map((x) => `M${x - 5} 185 L${x + 5} 199`).join(' '), INK, 5); })();
const tass = (x, y, c) => hel(c, rund(x, y, 17)) + st(`M${x - 6} ${y + 5} V${y + 13} M${x + 6} ${y + 5} V${y + 13}`, INK, 5);
const kattungen_i_korgen = st('M36 190 C36 -28 264 -28 264 190', INK, 25) + st('M36 190 C36 -28 264 -28 264 190', F.bark, 11) + ror('M214 190 C246 172 240 130 222 112', F.orange, 15) + hel(F.orange, 'M82 200 C78 150 110 132 150 132 C190 132 222 150 218 200Z') + korg + at(150, 124, 1.06, kattungehuvud) + tass(100, 188, F.orange) + tass(200, 188, F.orange);
const katthuvud = del(D7.katt, '190 104');
const katten_i_kartongen = golv(286) + sh('M40 150 L82 108 H218 L260 150Z', F.brun) + sh('M40 150 L8 122 L52 92 L82 108Z', F.ljus) + sh('M260 150 L292 122 L248 92 L218 108Z', F.ljus) + hel(F.gra, 'M86 200 C82 160 110 136 150 136 C190 136 218 160 214 200Z') + rr(38, 162, 224, 124, 4, F.tra) + rr(134, 166, 32, 46, 0, F.ljus, 0) + st('M134 166 V212 H166 V166', F.bark, 5) + st('M38 162 H262')
  + at(150, 104, 1, katthuvud) + tass(98, 164, F.gra) + tass(202, 164, F.gra);
const valphuvud = del(del(D54.valp, '82 92'), '180 116');
const skum = (l) => kula(l, VIT, 14) + kula(l.map(([x, y, r]) => [x, y, r - 1]), VIT, 0);
const anka = (x, y, s) => at(x, y, s, linje(sh('M-60 -4 C-62 -26 -50 -30 -40 -20 Q-26 -14 -10 -20 C-26 -44 -16 -76 14 -78 C44 -78 56 -50 42 -28 C62 -8 58 32 20 36 H-20 C-46 36 -58 20 -60 -4Z', F.sol) + sh('M44 -58 Q66 -60 70 -48 Q64 -36 44 -40Z', F.rav) + ci(22, -54, 7, INK, 0) + st('M-28 2 Q-10 22 12 4', INK, 7), s));   // the rubber duck of 125
const valpen_badar = (p) => golvet + hel(F.tra, 'M66 230 C64 166 92 146 122 146 C154 146 180 166 178 230Z') + at(118, 104, .98, valphuvud) + anka(222, 178, .72) + sh('M22 212 H278 L262 268 Q258 284 240 284 H60 Q42 284 38 268Z', F.rod) + rr(12, 202, 276, 24, 12, F.rod) + skum([[34, 196, 17], [62, 186, 19], [92, 194, 18], [122, 188, 18], [152, 194, 18], [182, 196, 15]]) + st('M56 240 L62 264', VIT, 8)
  + skum([[92, 38, 13], [112, 28, 16], [136, 34, 13]]) + arma(p, 'M326 -8 L236 44', 42) + rr(160, 34, 58, 50, 13, F.sol) + st('M176 66 v1 M196 72 v1 M178 50 v1', INK, 7) + at(222, 50, 1, sh('M22 -24 C2 -34 -22 -28 -26 -14 C-34 -8 -34 2 -28 6 C-32 16 -24 24 -14 22 C-4 32 18 28 26 12Z', p.skin, 7) + st('M-26 -12 H-8 M-27 6 H-9', INK, 5), -26);
const kattungen_dricker_mjolk = golvet + ror('M226 214 C274 208 286 156 262 122', F.orange, 16) + hel(F.orange, 'M54 256 C40 176 92 130 150 130 C208 130 260 176 246 256Z') + st('M214 164 L228 152 M228 188 L244 180 M86 164 L72 152 M72 188 L56 180', F.bark, 8) + at(150, 116, 1.02, gladkatt)
  + sh('M34 222 H266 C262 262 240 284 210 284 H90 C60 284 38 262 34 222Z', F.sjo) + el(150, 222, 118, 26, F.is) + el(150, 226, 100, 17, VIT, 0) + sh('M128 150 H172 Q172 176 150 176 Q128 176 128 150Z', MUN, 6) + sh('M137 162 Q150 154 163 162 V212 Q163 226 150 226 Q137 226 137 212Z', F.ros, 6) + st('M150 176 V204', INK, 4) + st('M124 226 q-12 8 -28 4 M176 226 q12 8 28 4', F.stal, 5) + el(150, 125, 11, 7, VIT, 5) + K.droppe(116, 184, .5, VIT) + K.droppe(184, 180, .5, VIT)
  + tass(56, 226, F.orange) + tass(244, 226, F.orange);
const klor = (x, y, r = 0) => at(x, y, 1, st('M4 -9 L18 -11 M6 0 H21 M4 9 L18 11', INK, 9) + st('M4 -9 L18 -11 M6 0 H21 M4 9 L18 11', VIT, 3.5), r), kattben = (l) => lemmar(F.gra, l);
const revor = [[162, 122, 74], [186, 112, 92], [210, 122, 70]].map(([x, y, l]) => sh(`M${x - 6} ${y} Q${x - 9} ${y + l * .5} ${x - 1} ${y + l} Q${x + 9} ${y + l * .5} ${x + 6} ${y}Z`, VIT, 5)).join('');
const vadd = (x, y, s = 1) => at(x, y, s, sh('M-24 10 C-38 4 -32 -14 -18 -12 C-14 -28 10 -28 14 -14 C30 -18 36 2 24 10 C16 20 -14 20 -24 10Z', VIT, 6));
const katten_river_pa_mobler = tavla('riv31', himmel(F.gradde) + fl('M0 262 H300 V300 H0Z', F.tra) + st('M0 262 H300', INK, 7) + ror('M168 256 V274', F.bark, 12) + rr(184, 60, 190, 140, 34, F.sjo) + rr(200, 172, 190, 44, 16, F.is) + rr(184, 206, 190, 54, 12, F.sjo) + st('M290 78 V170', INK, 7) + rr(142, 100, 88, 162, 30, F.sjo) + revor
  + sh('M156 226 L172 218 L188 224 L204 216 L218 228 L208 246 H164Z', F.natt, 6) + vadd(186, 236, .92) + vadd(150, 274, .7) + vadd(232, 272, .8) 
  + ror('M48 262 C18 262 10 230 28 210', F.gra, 15) + kattben([[116, 152, 17], [146, 128, 13], [164, 104, 12]]) + klor(166, 104, 70) + hel(F.gra, slang([[72, 230, 36], [84, 190, 34], [98, 154, 30]]), rund(72, 230, 36), rund(98, 154, 30), lem(54, 236, 58, 276)) + st('M94 276 V270', INK, 5) + st('M54 236 C60 212 90 210 98 232 C102 246 98 256 94 262', INK, 7) + kattben([[110, 170, 18], [156, 152, 14], [186, 126, 12]]) + klor(189, 124, 66) + at(98, 96, .86, katthuvud, 6));

const plats = { tjuren_stampar: [4, 10, .94], hasten_med_fol: [10, 0, .96], lammet_dricker: [4, -16, .98], geten_pa_taket: [5, 5, .97], killingarna_leker: [4, -18, .97], grisen_springer: [11, 5, .95], honan_pa_aggen: [4, 6, .97], tuppen_pa_staketet: [6, 6, .96], hasten_springer: [11, 0, .95] };
const alla = { tjuren_stampar, hasten_med_fol, klippa_faret, lammet_dricker, lammet_sover, geten_pa_taket, killingarna_leker, grisen_springer, honan_pa_aggen, honorna_ater, kycklingen_piper, kycklingen_i_handen, tuppen_pa_staketet, kaninungarna_i_boet, akvariefiskarna_ater, kattungen_i_korgen, katten_river_pa_mobler, katten_i_kartongen, kon_med_kalv, korna_gar_hem, hasten_springer, hasten_tittar_ut_ur_stallet, faren_gar_pa_rad, valpen_badar, kattungen_dricker_mjolk };
export const B = lagg(alla, plats);
