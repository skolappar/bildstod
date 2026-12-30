// Sentences about what the animals do, the pets and the farm a third time: the animal of the bank, caught in the middle of what it does.
// The heads in profile are those of 207, 252 and 269 (copied, they are not exported there); 294-djurgor11 borrows from here.
import * as K from './kit.mjs';
import { kupa } from './delar.mjs';
import { hel, lem, oga, ogon, rosig, kind, le, nos, SKALLE, TOFS, djur, slang, rund, gras } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, blund, prick, kula, streck } from './207-djurgor1.mjs';
import { del, hov, moln, himmel, mark, blott, grasplan, lagg, HASTKROPP } from './237-djurgor3.mjs';
import { inre, fran, blunda, lemmar } from './269-djurgor8.mjs';
import { prickar } from './252-djurgor5.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);

// ---- the dog
const HUNDSKALLE = 'M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -4 Q104 10 88 10 L46 14 Q34 20 34 36 C14 58 -50 54 -58 8Z', hundoron = sh('M-26 -46 C-60 -50 -78 -8 -66 28 C-54 42 -34 32 -30 10 C-26 -8 -16 -28 -26 -46Z', F.bark);
const hundP = (mun, o = oga(20, -22)) => mun + sh(HUNDSKALLE, F.tra) + fl('M56 -10 L96 -8 Q104 -6 100 2 Q96 6 86 6 L50 10Z', F.gradde) + hundoron + el(104, -24, 13, 10, INK, 0) + o;
const HUNDORON = sh('M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z M46 -52 C84 -66 106 -28 98 18 C94 42 70 40 66 16 C64 -10 58 -26 46 -52Z', F.bark);
const hundansikte = (i, oron = HUNDORON) => sh(TOFS, F.tra) + sh(SKALLE, F.tra) + el(0, 32, 38, 26, F.gradde, 0) + i + at(0, 18, 1.35, nos(0, 0)) + oron;
const halsband = (d) => st(d, INK, 25) + st(d, F.rod, 11), hundflack = fl('M44 172 C46 140 68 129 100 128 C108 150 92 176 70 184 C56 188 46 184 44 172Z', F.bark);
const gladmun = sh('M-20 36 H20 Q18 60 0 60 Q-18 60 -20 36Z', MUN, 5) + fl('M-11 55 Q0 42 11 55 Q0 60 -11 55Z', F.ros);
const sno = (l) => kula(l, VIT, 6);

const hunden_leker_i_snon = tavla('lek10', himmel() + mark(172, VIT, 14) + prick([[36, 40], [92, 28], [262, 36], [200, 24], [278, 96], [30, 106], [146, 60], [236, 70]], VIT, 7)
  + at(-4, 8, 1, ror('M70 148 C50 122 50 96 68 74', F.tra, 17) + streck('M26 98 Q18 82 24 64 M96 58 Q104 72 100 88') + lemmar(F.tra, [[104, 168, 24], [118, 222, 15], [114, 262, 13]]) + lemmar(F.tra, [[166, 232, 18], [212, 258, 13], [240, 262, 12]])
    + hel(F.tra, slang([[86, 158, 42], [124, 186, 40], [164, 218, 36]]), rund(86, 158, 42), rund(164, 218, 36), slang([[80, 168, 32], [64, 222, 17], [74, 262, 14]]), rund(76, 263, 14)) + fl('M50 160 C54 132 78 120 104 122 C110 144 96 166 76 172 C60 174 50 170 50 160Z', F.bark) + lemmar(F.tra, [[154, 240, 20], [190, 262, 14], [220, 264, 13]])
    + at(178, 170, .94, hundansikte(ogon(0, -2) + kind(0, 26, 56) + gladmun), -8)
    + sh('M144 110 Q132 94 150 90 Q160 74 178 84 Q198 78 204 96 Q196 112 178 106 Q160 116 144 110Z', VIT, 6))
  + sh('M-10 312 V262 C10 238 44 236 62 256 C92 240 128 246 142 262 C168 240 214 236 230 256 C252 232 290 236 310 258 V312Z', VIT) + sno([[262, 212, 13], [280, 182, 9], [252, 184, 7], [276, 150, 7], [24, 226, 10], [20, 196, 7]]) + st('M40 278 H70 M120 280 H150 M214 278 H250', F.is, 7));

const korg = (() => { const K0 = 'M22 208 H278 L260 266 Q256 280 240 280 H60 Q44 280 40 266Z', rad = (y, x, n, b) => Array.from({ length: n }, (_, i) => `M${x + i * b} ${y} q${b * .5} 11 ${b - 8} 0`).join(' ');
  return sh(K0, F.tra) + klipp('korg10', K0, st(rad(230, 24, 8, 33) + ' ' + rad(250, 6, 9, 33) + ' ' + rad(270, 24, 8, 33), F.brun, 7)) + st(K0) + ror('M20 208 H280', F.bark, 15) + st([44, 76, 108, 140, 172, 204, 236, 262].map((x) => `M${x - 5} 201 L${x + 5} 215`).join(' '), INK, 5); })();
const hunden_sover_i_korgen = sh('M30 206 C22 150 60 116 90 128 C130 108 180 108 212 126 C246 116 280 152 270 206Z', F.sjo)
  + sh('M64 210 C54 146 104 98 164 98 C228 98 262 146 252 210Z', F.tra) + fl('M186 104 C218 108 244 128 248 160 C226 168 194 160 184 142 C176 128 178 112 186 104Z', F.bark) + st('M64 210 C54 146 104 98 164 98 C228 98 262 146 252 210 M206 160 C232 168 238 186 232 206', INK, 8) + korg
  + at(106, 164, .98, hundansikte(blund(-28, 0, 14) + blund(28, 0, 14) + kind(0, 26, 56) + le(0, 38, 17)), -8) + hel(F.tra, slang([[186, 208, 14], [206, 214, 14]]), rund(208, 215, 15)) + st('M204 218 V226 M214 218 V226', INK, 5);

const hunden_skakar_av_sig_vattnet = golvet + el(140, 280, 104, 12, F.sjo, 7) + at(6, 14, .94, djur(F.tra, { bak: ror('M50 164 C32 156 14 160 6 146', F.tra, 15), monster: hundflack + halsband('M146 164 Q186 190 224 166'), hx: 188, hy: 106,
    h: at(0, 0, 1, sh('M-46 -48 C-66 -92 -118 -96 -136 -70 C-138 -46 -106 -38 -86 -34 C-72 -30 -62 -24 -58 -14Z M46 -48 C72 -70 114 -46 124 -14 C120 10 92 0 78 -10 C68 -16 62 -14 62 -4Z', F.bark) + hundansikte(st('M-42 -10 L-18 0 L-42 10 M42 -10 L18 0 L42 10', INK, 7) + kind(0, 26, 56) + sh('M-16 38 H16 Q14 56 0 56 Q-14 56 -16 38Z', MUN, 5), ''), -12) }))
  + blott([[40, 92, 1.2], [74, 46, 1.1], [128, 22, 1], [258, 40, 1.1], [276, 166, 1.15], [22, 200, 1], [268, 226, 1], [20, 48, .9]]) + streck('M54 134 Q74 112 100 116 M242 178 Q252 196 246 216 M30 232 Q22 244 24 258');

const hals = (p) => 'M' + slang(p).slice(1, -1).split(' L').reverse().join(' L') + 'Z'; // a neck in the same path as the body: drawn the same way round, or the overlap becomes a hole
const hunden_dricker_vatten = golvet + at(-16, 48, .86, djur(F.tra, { bak: ror('M50 160 C26 146 20 118 34 96', F.tra, 16), monster: hundflack, kropp: 'M42 180 C40 140 72 126 120 128 C168 130 214 138 216 182 C218 222 184 232 130 232 C76 232 44 222 42 180Z' + hals([[160, 172, 40], [188, 142, 38]]), hx: 0, hy: 0, h: '' })) + at(-16, 48, .86, halsband('M160 118 Q160 158 204 176')) + rr(150, 214, 136, 26, 13, F.sjo)
  // the lower jaw, the tongue from the mouth down into the water with its tip curled back, then the head over both
  + at(148, 134, .88, sh('M8 26 Q38 36 60 28 Q77 30 71 43 Q46 60 6 52Z', F.tra), 24) + sh('M184 176 C196 170 216 176 220 190 C226 206 226 216 222 228 C218 242 196 244 190 232 C186 222 194 214 202 218 C204 208 200 200 190 196Z', F.ros, 6) + st('M204 186 Q212 200 211 216', INK, 4.5) + at(148, 134, .88, hundP(''), 24)
  + sh('M150 226 Q184 236 218 236 Q254 236 286 226 L274 270 Q272 280 260 280 H176 Q164 280 162 270Z', F.rod) + fl('M158 224 Q186 232 190 232 Q206 242 224 230 Q256 230 280 222 Q250 234 218 234 Q186 234 158 224Z', F.sjo) + st('M176 224 Q180 229 186 230 M230 228 Q240 226 246 221', VIT, 5) + blott([[262, 196, .8], [280, 176, .7]]);

// ---- the puppy
const valphuvud = del(del(D54.valp, '82 92'), '180 116');
const valpen_kissar_pa_golvet = tavla('kis10', himmel(F.gradde) + fl('M0 196 H300 V300 H0Z', F.tra) + rr(-10, 180, 320, 18, 0, VIT, 7) + st('M72 204 L30 296 M150 204 V296 M228 204 L270 296', F.bark, 6)
  + sh('M34 262 C36 240 76 242 100 246 C130 234 178 238 198 246 C230 240 262 248 256 264 C246 282 204 276 180 280 C140 288 100 284 80 278 C56 282 32 280 34 262Z', F.sol)
  + at(20, 4, .92, ror('M58 176 C36 164 26 140 36 118', F.tra, 16) + lemmar(F.tra, [[104, 200, 22], [142, 222, 15], [144, 248, 12]]) + lemmar(F.tra, [[188, 180, 17], [212, 218, 13], [214, 246, 12]])
  + st('M106 214 V262', INK, 19) + st('M106 214 V270', F.sol, 8) + hel(F.tra, slang([[84, 188, 38], [130, 170, 36], [172, 148, 36]]), rund(84, 188, 38), rund(172, 148, 36), slang([[74, 200, 30], [48, 230, 17], [56, 252, 13]]), rund(58, 253, 14), slang([[172, 164, 22], [178, 214, 14], [180, 252, 13]]), rund(182, 253, 14)) + fl('M50 190 C52 166 72 154 98 154 C108 172 96 194 78 202 C62 206 52 202 50 190Z', F.bark)
  + at(190, 104, .94, valphuvud, 4)));

const sko = (x, y, s, r = 0, f = 1) => at(x, y, 1, `<g transform="scale(${f * s} ${s})">` + sh('M-70 28 V-34 Q-68 -46 -54 -44 Q-36 -30 -14 -42 L34 -4 Q76 0 78 28Z', F.sjo) + sh('M36 -2 Q76 2 78 28 H28 Q24 10 36 -2Z', VIT, 6) + rr(-76, 24, 160, 19, 9, VIT) + st('M-6 -34 L-22 -14 M10 -22 L-6 -2 M26 -10 L10 10', INK, 12) + st('M-6 -34 L-22 -14 M10 -22 L-6 -2 M26 -10 L10 10', VIT, 5) + '</g>', r);
const valpen_tuggar_pa_skon = golvet + ror('M242 196 C270 186 280 160 268 138', F.tra, 16) + streck('M288 150 Q294 134 288 118')
  + hel(F.tra, slang([[120, 206, 46], [174, 216, 48], [222, 226, 46]]), rund(120, 206, 46), rund(222, 226, 46)) + fl('M178 174 C204 166 238 172 254 194 C244 206 222 206 198 200 C184 194 176 184 178 174Z', F.bark) + lemmar(F.tra, [[92, 190, 20], [62, 222, 17], [58, 254, 16]])
  + at(108, 108, 1.04, valphuvud.replace(/<path d="M-1\d 3\d[^>]*>/, ''), -4) + sko(150, 212, 1.08, -6) + sh('M66 154 Q88 142 110 152 Q132 142 152 152 Q150 168 134 166 H84 Q68 168 66 154Z', F.gradde, 6) + sh('M94 165 L101 182 L108 165Z M116 165 L123 182 L130 165Z', VIT, 5)
  + el(80, 262, 25, 18, F.tra) + el(206, 256, 25, 18, F.tra) + st('M72 254 V264 M86 254 V264 M198 248 V258 M212 248 V258', INK, 5);

// Seen from the street, like the cat in the window: the paws on the sill, the nose at the pane
const hunden_tittar_ut_genom_fonstret = tavla('fon10', himmel(F.sol) + st('M0 40 H300 M0 86 H300 M0 132 H300 M0 178 H300 M0 224 H300 M0 270 H300', F.orange, 6) + rr(26, 14, 248, 232, 10, VIT) + rr(46, 34, 208, 202, 5, F.is)
  + sh('M50 38 H98 C96 90 84 130 50 160Z M250 38 H202 C204 90 216 130 250 160Z', F.ros, 7) + hel(F.tra, 'M88 244 C82 180 110 150 150 150 C190 150 218 180 212 244Z') + halsband('M110 178 Q150 206 190 178') + at(150, 124, 1.06, hundansikte(ogon(5, -2, 30, 1.08) + kind(0, 26, 56) + le(0, 38, 17))),
  rr(14, 236, 272, 28, 10, VIT) + hel(F.tra, rund(106, 238, 17), rund(194, 238, 17)) + st('M100 242 V250 M112 242 V250 M188 242 V250 M200 242 V250', INK, 5));

// ---- the cat
const kattansikte = del(D7.katt, '190 104'), kattlugn = sh('M-46 -30 L-46 -86 Q-42 -92 -34 -88 L4 -54Z M4 -52 L30 -92 Q38 -94 40 -84 L42 -36Z', F.gra) + fl('M-36 -50 L-36 -74 L-14 -56Z', F.rosa) + sh('M-60 8 C-64 -36 -34 -60 2 -58 C32 -56 50 -40 56 -22 Q76 -20 76 -2 Q76 26 52 32 C24 52 -52 54 -60 8Z', F.gra) + fl('M42 -8 Q56 -18 70 -10 Q76 22 48 28 Q30 30 24 18 Q26 0 42 -8Z', VIT) + sh('M62 -24 Q76 -26 78 -16 Q72 -8 64 -12Z', F.ros, 5) + st('M68 -8 Q64 8 46 8', INK, 5) + oga(18, -20) + st('M34 10 L2 6 M34 18 L4 24', INK, 5);
const KATTORON = sh('M-70 -8 L-66 -84 Q-62 -92 -54 -86 L-14 -56Z M70 -8 L66 -84 Q62 -92 54 -86 L14 -56Z', F.gra) + fl('M-58 -40 L-55 -70 L-36 -55Z M58 -40 L55 -70 L36 -55Z', F.rosa);
const sitt = (c) => hel(c, 'M58 236 C54 190 84 160 116 150 L172 160 C182 190 178 220 172 270 H74 Q58 266 58 236Z') + st('M76 232 C80 206 110 204 120 224 C126 242 118 256 110 264', INK, 7) + hel(c, lem(144, 220, 32, 276)) + st('M138 268 V222 M160 266 V274', INK, 6); // sitting, seen from the side, facing right
// The mouth reaches below the skull: the chin has gone down with it
const katten_gaspar = golvet + ror('M84 262 C30 270 14 234 30 206 C38 190 54 196 52 208', F.gra, 16) + at(12, 6, 1, sitt(F.gra)) + fl('M152 182 H182 C190 200 188 218 180 234 C162 224 148 204 152 182Z', VIT)
  + at(156, 100, 1.1, KATTORON + hel(F.gra, SKALLE, 'M-52 20 C-50 78 -30 96 0 96 C30 96 50 78 52 20Z') + sh('M-34 32 C-22 22 -8 22 0 28 C8 22 22 22 34 32 C40 62 26 86 0 86 C-26 86 -40 62 -34 32Z', MUN, 7) + fl('M-20 78 C-20 54 20 54 20 78 Q10 83 0 83 Q-10 83 -20 78Z', F.ros) + sh('M-24 28 L-19 44 L-12 27Z M24 28 L19 44 L12 27Z', VIT, 4) + st('M-46 -12 Q-32 2 -16 -6 M46 -12 Q32 2 16 -6', INK, 8) + kind(0, 16, 58) + nos(0, 16, F.ros, 1.1) + st('M-54 26 L-90 16 M-54 38 L-90 38 M54 26 L90 16 M54 38 L90 38', INK, 5), 8);

const katten_smyger = grasplan(256) + at(8, 22, .94, ror('M52 178 C30 192 10 190 4 172 C2 160 14 156 20 164', F.gra, 14) + lemmar(F.gra, [[92, 196, 18], [116, 218, 13], [96, 240, 11]]) + lemmar(F.gra, [[178, 192, 16], [162, 220, 12], [182, 240, 11]])
  + hel(F.gra, slang([[70, 176, 34], [106, 194, 26], [146, 194, 27], [180, 166, 32], [206, 178, 26]]), rund(70, 176, 34), slang([[72, 192, 27], [40, 222, 15], [62, 240, 12]]), rund(64, 241, 13), slang([[190, 188, 20], [236, 218, 13], [280, 240, 11]]), rund(281, 240, 12)) + st('M78 144 L76 160 M104 164 L102 178 M134 168 L134 182 M170 136 L172 154', F.natt, 7) + st('M56 192 C62 172 92 174 98 196', INK, 6)
  + at(230, 178, .84, kattlugn, 8)) + gras([[30, 278], [130, 280], [228, 282]]);

const kattben = (l) => lemmar(F.gra, l);
const planka = (x, y, y2, w = 15) => sh(`M${x - w} ${y2} V${y + 14} L${x} ${y} L${x + w} ${y + 14} V${y2}Z`, F.ljus, 7);
const katten_balanserar_pa_staketet = grasplan(276) + [66, 108, 150, 192, 234].map((x) => rr(x - 14, 196, 28, 84, 3, F.ljus, 7)).join('') + planka(22, 164, 282) + planka(278, 164, 282) + rr(8, 236, 284, 15, 5, F.tra, 7) + rr(8, 184, 284, 17, 5, F.tra, 7)
  + at(20, 10, .86, ror('M56 122 C24 112 14 78 28 52 C36 36 54 38 50 52', F.gra, 16) + kattben([[92, 142, 16], [112, 170, 12], [102, 190, 11]]) + kattben([[186, 142, 15], [174, 170, 12], [160, 190, 11]])
    + hel(F.gra, slang([[72, 122, 30], [128, 126, 30], [184, 118, 33]]), rund(72, 122, 30), rund(184, 118, 33), slang([[72, 134, 25], [58, 166, 15], [48, 190, 12]]), rund(48, 190, 13), slang([[192, 132, 20], [220, 162, 13], [232, 190, 12]]), rund(232, 190, 13)) + st('M82 94 L78 110 M108 98 L104 114 M136 98 L132 114', F.natt, 7) + at(222, 92, .84, kattlugn, 2)) + streck('M84 58 Q94 48 110 48 M128 40 Q140 32 154 38');

const tangent = [[62, 244], [84, 244], [216, 244], [238, 244], [50, 262], [76, 262], [224, 262], [250, 262]].map(([x, y]) => rr(x - 9, y - 6, 18, 12, 3, VIT, 5)).join('');
const katten_sitter_pa_datorn = golv(288) + rr(34, 60, 232, 172, 14, F.gra) + rr(50, 76, 200, 142, 6, F.sjo, 6) + sh('M34 228 H266 L292 274 Q294 286 280 286 H20 Q6 286 8 274Z', F.stal) + tangent
  + ror('M204 252 C238 254 252 236 246 216', F.gra, 15) + hel(F.gra, 'M92 238 C86 190 106 158 124 150 H176 C194 158 214 190 208 238 C206 260 190 264 150 264 C110 264 94 260 92 238Z') + fl('M126 150 H174 C178 184 166 206 150 210 C134 206 122 184 126 150Z', VIT) + st('M150 258 V216 M120 256 C104 244 106 218 124 212 M180 256 C196 244 194 218 176 212', INK, 7) + hel(F.gra, rund(128, 258, 14), rund(172, 258, 14)) + st('M123 262 V269 M133 262 V269 M167 262 V269 M177 262 V269', INK, 5) + at(150, 98, 1.02, kattansikte);

const kattungehuvud = del(del(D54.kattunge, '82 94'), '180 118');
const klor = (x, y, r = 0) => at(x, y, 1, st('M2 -9 L13 -13 M4 0 H17 M2 9 L13 13', INK, 8) + st('M2 -9 L13 -13 M4 0 H17 M2 9 L13 13', VIT, 3), r);
const kattungen_klattrar_i_gardinen = sh('M126 34 H270 C268 100 262 180 278 292 H112 C132 190 130 110 126 34Z', F.lila) + st('M158 40 C162 120 158 210 146 286 M196 40 V286 M234 40 C232 120 236 210 246 286', INK, 6) + ror('M12 26 H288', F.tra, 12) + kula([[138, 30, 9], [170, 30, 9], [202, 30, 9], [234, 30, 9], [262, 30, 9]], F.sol, 6)
  + ror('M112 238 C70 262 34 246 38 212', F.orange, 15) + lemmar(F.orange, [[158, 152, 16], [196, 118, 12], [218, 84, 11]]) + klor(220, 80, -40) + hel(F.orange, slang([[128, 226, 34], [140, 188, 34], [152, 154, 30]]), rund(128, 226, 34), rund(152, 154, 30), slang([[142, 222, 23], [180, 246, 15], [206, 232, 12]]), rund(208, 231, 13), slang([[160, 166, 18], [196, 170, 13], [220, 154, 12]]), rund(221, 153, 13)) + klor(214, 226, -20) + klor(226, 148, -24) + st('M100 212 L114 216 M98 232 L112 232 M110 190 L122 196', F.bark, 7) + st('M112 238 C116 212 148 210 156 230', INK, 6)
  + at(108, 122, .92, kattungehuvud, -6);

// ---- the farm
const hastben = (p) => hel(F.bark, slang(p)) + hov(p, INK, 17), hasthuvud = D7.hast.slice(D7.hast.lastIndexOf('<path d="M206 44'), D7.hast.lastIndexOf('<path d="M196 30'));
const HASTMAN = sh('M214 40 C190 26 158 34 136 22 C138 38 146 46 154 50 C140 54 124 50 112 44 C116 62 128 72 140 74 C128 82 114 82 104 78 C112 98 134 106 152 104 C142 114 132 118 122 118 C140 134 166 132 180 116 C194 100 194 80 206 70 C216 62 226 56 232 50 Q224 42 214 40Z', F.brun);
const hasten_sparkar_bakut = grasplan(262) + at(116, 10, .74, ror('M56 146 C40 122 18 122 10 96', F.brun, 22) + hastben([[84, 172, 22], [28, 164, 14], [-26, 158, 10], [-46, 154, 9]]) + hastben([[204, 178, 18], [232, 222, 13], [262, 266, 10], [270, 280, 9]])
    + hel(F.bark, HASTKROPP, slang([[196, 178, 21], [214, 214, 15]]), slang([[78, 176, 27], [28, 190, 17]])) + hastben([[196, 180, 20], [212, 226, 14], [232, 276, 10], [238, 290, 9]]) + hastben([[78, 180, 26], [24, 192, 16], [-34, 202, 11], [-54, 204, 10]]) + fl(rund(196, 174, 19) + ' ' + rund(80, 174, 25), F.bark) + at(20, 16, 1, hasthuvud) + HASTMAN, 24)
  + streck('M22 56 L10 44 M42 40 L36 24 M14 108 L2 116');

const hinder = [86, 214].map((x) => rr(x - 9, 168, 18, 110, 6, VIT)).join('') + [186, 214, 242].map((y) => rr(80, y, 140, 15, 5, F.rod, 7) + st(`M112 ${y + 7.5} H134 M166 ${y + 7.5} H188`, VIT, 9)).join('');
const hasten_hoppar_over_hindret = grasplan(266) + hinder + prickar(6, [18, 252], [18, 190], [46, 148]) + prickar(5, [262, 156], [284, 190], [286, 250])
  + at(38, 6, .8, ror('M56 150 C36 128 18 136 0 118', F.brun, 22) + hastben([[74, 176, 22], [30, 196, 14], [-2, 206, 10], [-20, 218, 9]]) + hastben([[204, 172, 18], [252, 170, 13], [262, 202, 10], [246, 218, 9]]) + hel(F.bark, HASTKROPP, slang([[196, 178, 21], [234, 190, 15]]), slang([[80, 172, 27], [48, 200, 17]]))
    + hel(F.bark, slang([[210, 184, 17], [236, 196, 14], [230, 224, 10], [212, 236, 9]]), slang([[72, 186, 23], [44, 210, 15], [12, 222, 11], [-8, 238, 10]])) + hov([[230, 224, 10], [212, 236, 9]], INK, 17) + hov([[12, 222, 11], [-8, 238, 10]], INK, 17) + fl(rund(200, 176, 18) + ' ' + rund(80, 172, 22), F.bark) + at(20, 16, 1, hasthuvud) + HASTMAN, -6);

const hons = D7.tupp.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, ''), tuppkropp = hons.slice(hons.indexOf('<path d="M104 204'));
const loparben = (d, x, y, r) => ror(d, F.sol, 6) + at(x, y, 1, st('M-16 6 L0 0 L20 6 M0 0 L16 -8', INK, 17) + st('M-16 6 L0 0 L20 6 M0 0 L16 -8', F.sol, 6), r);
// What makes him a cock and not a hen: the big comb and wattles, the long green tail in an arch, the neck stretched
const tuppen_springer = golv(284) + loparben('M168 206 L208 226 L240 258', 246, 264, -18) + loparben('M128 208 L98 236 L62 236', 54, 234, 72)
  + at(0, 4, 1, [['M104 206 C70 216 40 206 14 226', F.sjo], ['M100 198 C66 190 34 176 12 194', F.tall], ['M104 190 C74 168 44 140 14 158', F.tall], ['M108 180 C90 140 60 100 18 116', F.sjo], ['M116 172 C112 120 78 66 26 76', F.tall], ['M124 168 C132 116 108 48 58 42', F.tall]].map(([d, c]) => ror(d, c, 18)).join('')
    + sh('M194 50 C172 46 168 16 188 20 C186 -2 212 -6 216 14 C224 -4 248 0 246 20 C264 12 276 30 262 44 L246 60Z', F.rod) + sh('M258 62 L296 66 L262 90Z', F.sol)
    + sh('M226 38 C256 38 270 62 262 88 C252 116 232 136 222 162 C212 206 184 222 146 222 C102 222 78 200 84 158 C108 168 140 150 156 128 C174 98 184 38 226 38Z', F.bark) + sh('M178 81 C172 98 166 114 156 128 Q152 134 146 139 L166 146 L166 168 L184 154 L196 172 L206 152 L222 156 C230 134 250 116 260 92 C236 102 208 98 186 80Z', F.sol, 7)
    + sh('M250 86 C236 108 238 132 252 134 C268 132 272 108 262 84Z', F.rod, 7) + sh('M106 172 C130 156 172 160 182 176 C172 206 126 210 106 172Z', F.brun) + oga(232, 66, 1.05)) + moln([[34, 272, .46], [74, 278, .34]], F.gradde);

// The pig from the side, for rooting: the snout goes into the earth
export const grisP = (c, k, o) => sh('M-20 -46 C-50 -78 -78 -66 -76 -46 C-72 -24 -52 -14 -34 -16Z', k) + sh('M-58 8 C-64 -40 -32 -62 4 -58 C34 -54 50 -40 56 -28 L74 -28 V34 L56 34 C40 54 -50 56 -58 8Z', c) + el(76, 3, 18, 33, k) + el(78, -9, 5, 7, INK, 0) + el(78, 14, 5, 7, INK, 0) + o;
const grisen_bokar = sh('M8 232 H176 Q196 264 226 264 Q262 264 270 232 H292 V276 Q292 290 278 290 H22 Q8 290 8 276Z', F.brun) + fl('M12 236 H170 L178 248 H12Z M274 236 H288 V246 H270Z', F.blad) + st('M8 232 H176 M270 232 H292', INK, 8)
  + at(-14, -30, 1, st('M50 160 C24 170 14 142 30 136 C46 132 44 158 24 156 C16 155 12 150 10 144', INK, 19) + st('M50 160 C24 170 14 142 30 136 C46 132 44 158 24 156 C16 155 12 150 10 144', F.ros, 6) + djur(F.rosa, { hov: F.ros, kropp: 'M38 178 C34 132 72 116 122 118 C172 120 220 134 220 182 C220 228 184 240 130 240 C74 240 42 226 38 178Z', ben: [54, 150], bort: [92, 176], y: 262, hx: 0, hy: 0, h: '' }))
  + at(196, 166, 1.08, grisP(F.rosa, F.ros, oga(18, -18, 1.05) + rosig(2, 10) + st('M58 40 Q46 44 36 36', INK, 6)), 40) + sh('M202 246 Q210 226 226 238 Q238 222 252 232 Q270 228 276 246 Q276 262 238 264 Q206 264 202 246Z', F.brun, 7) + kula([[284, 200, 9], [276, 162, 8], [288, 130, 6], [264, 120, 5]], F.brun) + el(240, 206, 8, 6, F.brun, 0);

const koP = sh('M-14 -44 C-40 -52 -46 -76 -34 -92 C-28 -76 -12 -70 4 -58Z', F.gradde) + sh('M-54 6 C-62 -36 -34 -60 2 -54 C32 -50 48 -40 66 -36 C98 -40 114 -20 108 -2 Q106 30 80 34 L24 40 C2 56 -48 48 -54 6Z', VIT) + fl('M-50 4 C-56 -32 -32 -54 0 -50 C24 -46 38 -40 44 -34 C48 -8 24 10 2 8 C-20 10 -34 24 -40 26 Q-48 18 -50 4Z', INK) + fl('M66 -32 C92 -36 108 -20 104 -4 Q102 26 80 30 L66 31 C52 -4 54 -22 66 -32Z', F.rosa) + st('M66 -34 C52 -14 54 14 66 34', INK, 6) + el(94, -18, 6, 7, INK, 0) + st('M104 10 Q92 20 76 16', INK, 6);
const kohoger = ci(20, -20, 18, VIT, 0) + oga(21, -20) + sh('M-34 -22 C-62 -44 -86 -34 -84 -16 C-78 2 -56 4 -36 -4Z', INK) + sh('M-20 -50 Q-14 -72 8 -76 Q4 -66 12 -64 Q24 -66 28 -62 Q18 -56 22 -46 Q0 -38 -20 -50Z', VIT, 7);
const koben = (x, w, y) => `<path d="${lem(x, y - 20, w, y)}" fill="${F.brun}"/>`;
const kon_dricker_vatten = golvet + st('M34 122 C12 134 14 172 16 194', INK, 15) + sh('M16 188 Q4 206 14 220 Q30 212 24 192Z', INK, 6) + [66, 130].map((x) => hel(VIT, lem(x, 190, 30, 278)) + koben(x, 30, 278)).join('') + sh('M78 200 Q80 224 96 224 Q114 224 116 200Z', F.rosa, 7)
  + hel(VIT, 'M28 154 C28 114 60 102 110 104 C150 104 186 106 194 140 C196 190 166 206 114 206 C60 206 28 196 28 154Z', lem(36, 170, 32, 280), lem(104, 170, 32, 280), hals([[158, 138, 34], [190, 128, 32], [212, 142, 30]])) + koben(36, 32, 280) + koben(104, 32, 280)
  + fl('M36 142 C42 118 64 108 92 108 C98 136 82 152 58 156 C44 158 34 152 36 142Z M112 146 C130 132 156 142 154 160 C148 178 118 176 112 146Z', INK) + rr(156, 226, 136, 52, 10, F.gra) + fl('M160 226 Q224 206 288 226 V236 H160Z', F.sjo) + st('M158 226 Q224 206 290 226', INK, 7) + at(210, 146, .9, koP + kohoger, 50) + sh('M156 232 Q224 254 292 232 V268 Q292 280 280 280 H168 Q156 280 156 268Z', F.stal) + fl('M164 230 Q224 250 284 230 Q250 222 224 222 Q190 222 164 230Z', F.sjo) + st('M190 230 q10 8 20 0 M238 232 q9 8 18 0', F.is, 6) + st('M176 260 H200 M250 260 H274', F.gra, 6) + blott([[178, 208, .8]]);

const farbild = inre(D30.far_djur);
const faren_star_i_hagen = tavla('hag10', himmel() + mark(104, F.blad, 10) + [28, 110, 192, 274].map((x) => rr(x - 9, 40, 18, 84, 5, F.tra, 7)).join('') + rr(-10, 54, 320, 15, 4, F.ljus, 7) + rr(-10, 88, 320, 15, 4, F.ljus, 7) + zoom(4, 80, .46, farbild) + zoom(152, 80, .46, farbild) + zoom(76, 164, .46, farbild) + gras([[40, 240], [34, 278], [246, 240], [262, 278]]));

// The bottle in a big hand: the milk is seen through it
const KALV = D30.kalv.slice(D30.kalv.lastIndexOf('<g transform="translate(92 90)')), kalven = fran(KALV, '<g').replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '');
const kalven_dricker_mjolk = (p) => golvet + at(-14, 38, .92, zoom(0, 0, 1, kalven)) + klipp('kal10', 'M200 0 H294 V300 H200Z', ror('M326 96 L286 124', p.shirt, 34)) + at(172, 190, 1, sh('M34 -36 H88 Q106 -36 106 -18 V18 Q106 36 88 36 H34 Q24 30 20 16 V-16 Q24 -30 34 -36Z', F.is) + fl('M37 -10 H102 V18 Q102 32 88 32 H36 Q28 28 24 16 V-10Z', VIT) + st('M34 -36 H88 Q106 -36 106 -18 V18 Q106 36 88 36 H34 Q24 30 20 16 V-16 Q24 -30 34 -36Z') + rr(10, -22, 16, 44, 6, F.rod) + sh('M10 -14 H0 Q-16 -10 -18 0 Q-16 10 0 14 H10Z', F.orange, 7), -14) + kupa(p, 284, 128, .86, 200);

const HONA = (o) => sh('M182 62 C172 48 180 38 190 42 C192 28 206 30 208 42 C218 36 226 46 222 58 L216 72Z', F.rod, 7) + sh('M236 84 L272 96 L236 108Z', F.sol, 7) + sh('M204 54 C232 56 246 80 238 106 C234 124 244 144 240 168 C234 208 200 226 146 226 C98 226 62 208 52 170 C34 150 22 122 28 92 Q46 92 56 108 Q56 84 72 70 Q88 84 90 106 Q100 98 112 98 C108 120 118 136 132 136 C148 134 156 120 162 102 C168 80 172 54 204 54Z', VIT) + st('M56 108 Q60 128 72 144 M90 106 Q90 124 100 140', INK, 6) + sh('M228 106 C218 126 224 140 234 140 C246 138 246 118 238 104Z', F.rod, 7) + o;
const honan_ruvar = tavla('ruv10', himmel(F.tra) + st('M0 66 H300 M0 132 H300 M0 198 H300', F.bark, 7)
  + sh('M20 226 Q60 208 100 218 Q150 204 200 218 Q240 208 280 226 L270 314 H30Z', F.sol) + [[92, 226, -14], [138, 234, -4], [184, 232, 8], [226, 220, 18]].map(([x, y, r]) => el(x, y, 22, 28, F.gradde, 7, r)).join('')
  + at(0, -14, 1, HONA(blund(210, 86, 12) + sh('M58 176 C80 138 150 134 184 168 C196 196 176 226 150 218 C140 232 118 230 108 218 C92 226 64 212 58 176Z', F.stal) + st('M108 218 Q104 206 108 194 M150 218 Q150 204 144 194', INK, 6)))
  + sh('M-10 254 Q60 268 104 258 Q150 272 200 258 Q244 268 310 254 V312 H-10Z', F.sol) + st('M34 274 L66 284 M112 286 L148 276 M212 284 L244 272 M160 278 L186 288', INK, 5));

// Goats from the side, forehead against forehead
const getP = (c, k) => sh('M-18 -42 C-52 -52 -70 -28 -62 0 C-54 -8 -50 -16 -36 -22Z', F.gra, 7) + sh('M-50 8 C-58 -32 -32 -54 0 -52 C26 -50 44 -34 56 -16 C80 0 92 18 88 30 Q82 44 62 40 L26 36 C2 52 -44 46 -50 8Z', c) + fl('M8 -48 C28 -46 42 -32 52 -18 L34 -10 C26 -22 16 -32 4 -36Z', k) + st('M86 28 Q76 34 66 28', INK, 5) + el(80, 16, 4.5, 5.5, INK, 0) + oga(14, -8) + st('M0 -30 L26 -20', INK, 7) + sh('M34 36 C32 54 34 68 42 80 L50 70 L58 76 C62 62 60 50 56 40Z', F.stal, 7) + sh('M-26 -20 C-52 -32 -76 -20 -80 -4 C-70 8 -44 4 -28 -4Z', c) + sh('M-6 -50 C-4 -88 -34 -112 -72 -100 C-46 -92 -34 -76 -34 -44Z', F.gra) + st('M-12 -72 L-30 -66 M-26 -92 L-40 -80', INK, 5);
const getben = (f, p) => hel(f, slang(p)) + hov(p, F.brun, 17);
const stangget = (f, c) => sh('M98 140 C76 130 72 108 78 90 C98 94 112 110 116 130Z', f) + getben(f, [[130, 190, 17], [124, 230, 12], [112, 268, 10]]) + getben(f, [[178, 184, 16], [194, 226, 11], [212, 264, 10]])
  + hel(f, slang([[122, 162, 38], [148, 160, 38], [172, 156, 36], [206, 134, 28]]), rund(122, 162, 38), slang([[116, 178, 25], [98, 222, 14], [80, 264, 11]]), slang([[166, 178, 20], [168, 224, 13], [184, 268, 10]])) + hov([[98, 222, 14], [80, 268, 11]], F.brun, 17) + hov([[168, 224, 13], [186, 270, 10]], F.brun, 17) + fl('M86 160 C88 134 112 124 140 126 C148 152 134 178 114 184 C96 186 86 176 86 160Z', c) + at(216, 126, 1.12, getP(f, c), 60);
const geten_stangas = golv(274, 8, 292) + zoom(-56, 60, .75, stangget(F.gradde, F.tra)) + K.spegla(zoom(-56, 60, .75, stangget(F.bark, F.ljus))) + streck('M150 96 V76 M134 60 L128 46 M166 60 L172 46');

// ---- the duck, the hamster and the mouse
const ankan = inre(D7.anka), ankben = ankan.slice(0, ankan.indexOf('<path d="M42 150')), ankrest = ankan.slice(ankan.indexOf('<path d="M42 150'));
const ankvinge = (r) => sh('M96 178 C70 168 40 150 26 118 C40 122 44 118 40 104 C54 110 60 104 60 88 C74 98 82 96 86 80 C104 98 134 124 150 158 C146 184 120 190 96 178Z', VIT) + st('M60 128 Q80 146 104 154 M84 112 Q100 130 122 142', INK, 6);
const fjader = (x, y, r, s = 1) => at(x, y, s, sh('M0 22 C-15 12 -16 -8 -8 -20 L-3 -12 L2 -28 C16 -16 16 10 0 22Z', F.stal, 6) + st('M0 32 V-2', INK, 5), r);
const ankan_skakar_pa_fjadrarna = golvet + at(20, 6, .98, ankben + `<g transform="translate(26 -14) rotate(10)">${ankvinge()}</g>` + blunda(ankrest.replace(/<path d="M72 182[^>]*>/, '').replace(/<path d="M98 194[^>]*>/, '').replace(/stroke-width="0"/g, ''), 15) + ankvinge())
  + fjader(26, 66, -40) + fjader(80, 34, 16, .9) + fjader(24, 218, -110, .9) + streck('M136 60 Q126 46 132 28 M160 40 Q154 28 158 14 M262 136 Q278 142 284 160');

const hamsov = ci(126, 116, 15, F.orange, 7) + sh('M44 214 C36 152 86 108 154 108 C220 108 264 152 258 208 C254 248 208 258 150 258 C92 258 50 250 44 214Z', F.orange) + fl('M60 232 C70 206 110 196 150 206 C190 214 214 232 206 252 C190 257 170 257 150 257 C108 257 74 254 60 232Z', F.gradde) + st('M44 214 C36 152 86 108 154 108 C220 108 264 152 258 208 C254 248 208 258 150 258 C92 258 50 250 44 214Z') + st('M196 166 C230 172 240 206 222 230', INK, 7) + ci(82, 120, 21, F.orange, 7) + ci(82, 120, 9, F.ros, 0)
  + blund(84, 178, 15) + blund(134, 172, 13) + rosig(74, 200) + rosig(146, 194) + ci(108, 192, 9, F.ros, 5) + st('M96 206 Q103 212 109 204 Q116 212 123 204', INK, 6) + st('M70 188 L42 182 M70 198 L42 202', INK, 5) + ci(104, 238, 12, F.rosa, 6) + ci(134, 240, 12, F.rosa, 6) + ci(214, 250, 12, F.rosa, 6);
const hamstern_sover = sh('M6 250 C0 214 34 206 58 212 C100 184 206 184 240 210 C272 206 300 224 294 254 C288 288 222 292 150 292 C78 292 12 286 6 250Z', F.sol) + at(-2, -6, .98, hamsov) + sh('M8 262 Q30 240 58 254 Q84 240 112 256 Q150 244 184 258 Q220 242 246 256 Q276 242 292 262 C286 290 222 293 150 293 C78 293 14 288 8 262Z', F.sol) + st('M36 274 L64 268 M94 280 L122 270 M150 270 L176 282 M206 276 L234 268 M252 276 L272 268', INK, 5);

const mushuvud = del(D54.mus_djur, '150 112');
const osten = (x, y, s, r) => at(x, y, s, sh('M-84 16 L58 -44 Q92 -28 96 24 A16 16 0 0 0 96 40 V88 H-90 Q-74 80 -82 66 Q-64 58 -76 42 Q-64 30 -84 16Z', F.sol) + st('M-72 24 H96', INK, 7) + kula([[-46, 58, 13], [6, 64, 11], [56, 52, 16], [30, -4, 9]], F.orange, 6) + el(-14, 4, 11, 5, F.orange, 6), r);
const musen_ater_ost = golvet + ror('M56 256 C24 268 6 244 18 220', F.rosa, 6) + sh('M96 142 C140 142 156 194 152 232 C148 268 122 274 94 274 C66 274 42 266 38 234 C36 196 54 142 96 142Z', F.gra) + el(124, 274, 24, 11, F.rosa, 7)
  + at(112, 108, 1.02, mushuvud.replace(/<path d="M-7 46[^>]*>/, '').replace(/<path d="M-12 41[^>]*>/, ''), 6) + sh('M94 146 Q112 138 132 148 Q132 168 112 168 Q94 164 94 146Z', MUN, 6) + osten(198, 170, .88, 16) + sh('M106 146 L107 158 H121 L122 147Z', VIT, 5) + kula([[106, 192, 5], [122, 202, 4.5], [96, 208, 4]], F.sol, 5) + hel(F.rosa, rund(140, 238, 12)) + el(74, 274, 26, 11, F.rosa, 7);

const muslop = ror('M52 150 C24 150 20 114 -6 122 C-26 128 -34 108 -44 112', F.rosa, 6) + hel(F.rosa, slang([[84, 170, 11], [52, 184, 8], [24, 176, 7]]), rund(24, 176, 8)) + hel(F.rosa, slang([[196, 168, 11], [234, 182, 8], [262, 174, 7]]), rund(263, 174, 8)) + sh('M40 156 C44 104 100 84 146 96 C190 100 222 134 238 160 C244 176 226 186 200 186 H90 C56 188 40 176 40 156Z', F.gra) + hel(F.rosa, slang([[94, 176, 12], [66, 206, 9], [34, 212, 7]]), rund(33, 212, 8)) + hel(F.rosa, slang([[178, 178, 12], [206, 206, 9], [236, 208, 7]]), rund(237, 208, 8)) + ci(150, 90, 22, F.gra) + ci(124, 86, 36, F.gra) + ci(124, 86, 21, F.rosa, 0) + oga(190, 136, 1.15) + rosig(178, 160) + ci(238, 162, 10, F.ros, 6) + st('M214 168 Q206 178 194 172', INK, 6);
const musen_springer = golv(268, 30, 300) + at(64, 48, .96, muslop) + moln([[52, 256, .4], [84, 260, .3]], F.gradde) + streck('M36 196 H62 M30 224 H50 M40 122 H64');

const alla = { hasten_sparkar_bakut, hunden_leker_i_snon, hunden_sover_i_korgen, hunden_skakar_av_sig_vattnet, hunden_dricker_vatten, katten_gaspar, katten_smyger, tuppen_springer, grisen_bokar, kon_dricker_vatten, faren_star_i_hagen, hamstern_sover, musen_ater_ost, musen_springer, kalven_dricker_mjolk, honan_ruvar, kattungen_klattrar_i_gardinen, valpen_kissar_pa_golvet, valpen_tuggar_pa_skon, hunden_tittar_ut_genom_fonstret, katten_sitter_pa_datorn, katten_balanserar_pa_staketet, hasten_hoppar_over_hindret, geten_stangas, ankan_skakar_pa_fjadrarna };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { tuppen_springer: [15, 22, 0.92], musen_springer: [-2, -10, 0.881], katten_gaspar: [12, 19, 0.937], hasten_hoppar_over_hindret: [5, 6, 0.967], valpen_kissar_pa_golvet: [0, 4, 0.98], hunden_dricker_vatten: [15, -24, 0.93], hasten_sparkar_bakut: [11, 3, 0.946], hunden_sover_i_korgen: [5, -24, 0.972], hunden_skakar_av_sig_vattnet: [11, 10, 0.94], katten_smyger: [10, -40, 0.949], grisen_bokar: [22, -11, 0.907], kon_dricker_vatten: [3, -22, 0.972], hamstern_sover: [8, -32, 0.946], musen_ater_ost: [10, 5, 0.989], kalven_dricker_mjolk: [11, -12, 0.928], kattungen_klattrar_i_gardinen: [10, 5, 0.934], valpen_tuggar_pa_skon: [16, 3, 0.934], katten_sitter_pa_datorn: [6, 9, 0.959], katten_balanserar_pa_staketet: [6, 1, 0.959], ankan_skakar_pa_fjadrarna: [12, 18, 0.904], geten_stangas: [19, 11, 0.87] };
export const B = lagg(alla, plats);
