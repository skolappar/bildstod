// Sentences about the animals at home and on the farm, the third file: the animal of the bank and what it does, equally large.
import * as K from './kit.mjs';
import { barn, armen, blek, kupa, liten, not, tofs } from './delar.mjs';
import { hel, lem, oga, rosig, kind, le, nos, SKALLE, TOFS, slang, rund, gras, lov } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, gap, prick, kula, streck, blund } from './207-djurgor1.mjs';
import { del, hov, mark, grasplan, lagg } from './237-djurgor3.mjs';
import { inre, grisben } from './252-djurgor5.mjs';
import { fran, blunda, lemmar } from './269-djurgor8.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
const hals = (p) => 'M' + slang(p).slice(1, -1).split(' L').reverse().join(' L') + 'Z'; // a neck in the same path as the body, drawn the same way round
const kort = (d) => st(d, INK, 11); // the thick strokes of a sound

// ---- the dog
const HUNDSKALLE = 'M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -4 Q104 10 88 10 L46 14 Q34 20 34 36 C14 58 -50 54 -58 8Z', hundoron = sh('M-26 -46 C-60 -50 -78 -8 -66 28 C-54 42 -34 32 -30 10 C-26 -8 -16 -28 -26 -46Z', F.bark);
const hundP = (mun, o = oga(20, -22)) => mun + sh(HUNDSKALLE, F.tra) + fl('M56 -10 L96 -8 Q104 -6 100 2 Q96 6 86 6 L50 10Z', F.gradde) + hundoron + el(104, -24, 13, 10, INK, 0) + o;
const hundoppen = gap('M20 10 L92 0 L84 44 L16 46Z') + sh('M34 46 C40 26 66 22 82 42 L74 56 H38Z', F.ros, 6) + sh('M6 34 Q34 48 78 44 Q94 50 84 62 Q44 78 0 60Z', F.tra) + sh('M80 8 L86 24 L94 6Z', VIT, 4);
const hundstangd = sh('M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -2 Q104 24 84 28 L40 34 C14 58 -50 54 -58 8Z', F.tra) + fl('M54 -10 L98 -8 Q104 0 98 12 Q92 24 82 24 L44 28 Q40 4 54 -10Z', F.gradde) + st('M100 -6 Q92 12 58 10', INK, 6) + hundoron + el(104, -24, 13, 10, INK, 0) + oga(20, -22);
const HUNDORON = sh('M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z M46 -52 C84 -66 106 -28 98 18 C94 42 70 40 66 16 C64 -10 58 -26 46 -52Z', F.bark);
const hundansikte = (i, s = [0, -4]) => sh(TOFS, F.tra) + sh(SKALLE, F.tra) + el(0, 32, 38, 26, F.gradde, 0) + oga(-30 + s[0], s[1]) + oga(30 + s[0], s[1]) + kind(0, 26, 56) + i + at(0, 18, 1.35, nos(0, 0)) + HUNDORON;
const halsband = (d) => st(d, INK, 25) + st(d, F.rod, 11), hundflack = fl('M44 172 C46 140 68 129 100 128 C108 150 92 176 70 184 C56 188 46 184 44 172Z', F.bark);
const sitt = (c) => hel(c, 'M58 236 C54 190 84 160 116 150 L172 160 C182 190 178 220 172 270 H74 Q58 266 58 236Z') + st('M76 232 C80 206 110 204 120 224 C126 242 118 256 110 264', INK, 7) + hel(c, lem(144, 220, 32, 276)) + st('M138 268 V222 M160 266 V274', INK, 6); // sitting, seen from the side, facing right
const sitthund = ror('M70 258 C40 262 22 246 24 222', F.tra, 16) + sitt(F.tra);
const flaska = (x, y, s, r) => at(x, y, s, sh('M-32 -28 H32 Q46 -26 46 -10 V62 Q46 76 32 76 H-32 Q-46 76 -46 62 V-10 Q-46 -26 -32 -28Z', F.orange) + fl('M-42 2 H42 V48 H-42Z', VIT) + st('M-46 2 H46 M-46 48 H46', INK, 6) + K.droppe(0, 26, .8, F.rod) + rr(-24, -56, 48, 28, 7, VIT, 7), r);

const hunden_skaller = golvet + at(-2, 14, .95, ror('M56 168 C34 156 22 130 32 104', F.tra, 16) + lemmar(F.tra, [[84, 196, 20], [98, 238, 14], [92, 266, 12]]) + lemmar(F.tra, [[160, 188, 20], [204, 230, 14], [222, 266, 12]])
  + hel(F.tra, slang([[74, 184, 36], [116, 172, 34], [156, 148, 42], [170, 120, 38]]), rund(74, 184, 36), slang([[70, 198, 27], [48, 238, 16], [50, 266, 13]]), rund(51, 266, 14), slang([[154, 172, 26], [166, 224, 16], [182, 266, 13]]), rund(183, 266, 14))
  + fl('M42 180 C48 156 72 148 98 150 C102 172 88 192 66 198 C50 200 42 194 42 180Z', F.bark) + halsband('M128 128 Q148 166 200 150') + at(156, 92, 1, hundP(hundoppen), -8)) + kort('M268 66 L286 50 M270 98 H290 M264 130 L284 146');

const sked = (v) => at(0, 0, 1, ror('M34 -4 H92', F.stal, 9) + el(4, 0, 32, 17, F.stal) + fl('M-22 -6 H30 Q34 10 4 11 Q-24 10 -22 -6Z', F.rod) + st('M-22 -7 H30', INK, 5), v);
const hunden_far_medicin = (p) => golvet + at(-6, 4, 1, sitthund + halsband('M112 166 Q142 186 176 164')) + at(94, 104, 1, hundP(hundoppen)) + klipp('med21', 'M190 0 H294 V300 H190Z', ror('M330 60 L280 96', p.shirt, 34)) + at(196, 126, .84, sked(-14)) + kupa(p, 280, 100, .84, 262) + flaska(244, 222, .8, 0);

const hunden_har_tratt = golvet + ror('M208 262 C244 264 264 246 260 216', F.tra, 17) + hel(F.tra, 'M96 262 C92 214 112 190 150 190 C188 190 208 214 204 262 Q204 278 190 278 H110 Q96 278 96 262Z') + st('M132 278 V234 M168 278 V234', INK, 7) + st('M112 278 V268 M188 278 V268', INK, 5)
  + sh('M24 104 C30 170 84 196 108 216 H192 C216 196 270 170 276 104Z', F.is) + st('M66 178 L82 160 M234 178 L218 160', INK, 6) + halsband('M112 218 H188') + el(150, 104, 128, 92, VIT) + el(150, 106, 108, 74, F.is, 6)
  + at(150, 106, .86, hundansikte(st('M-14 42 Q0 34 14 42', INK, 6)));


const hunden_nosar_pa_handen = (p) => golvet + at(-14, 14, .95, sitthund + halsband('M112 166 Q142 186 176 164')) + at(78, 124, .96, hundstangd, 16) + klipp('nos21', 'M160 0 H294 V300 H160Z', ror('M330 210 L272 188', p.shirt, 34)) + kupa(p, 264, 186, .98, -72, -1) + streck('M186 92 Q196 80 190 66 M212 100 Q222 88 216 74');

const benet = (x, y, s, r = 0) => at(x, y, s, st('M-20 0 H20', INK, 27) + kula([[-26, -9, 11], [-26, 9, 11], [26, -9, 11], [26, 9, 11]], VIT, 7) + st('M-24 0 H24', VIT, 14) + kula([[-26, -9, 8], [-26, 9, 8], [26, -9, 8], [26, 9, 8]], VIT, 0), r);
const matskal = (x, y, s) => at(x, y, s, fl('M-58 -20 q10 -22 28 -16 q12 -18 30 -6 q18 -12 28 6 q20 -4 28 16Z', F.brun) + st('M-58 -20 q10 -22 28 -16 q12 -18 30 -6 q18 -12 28 6 q20 -4 28 16', INK, 7) + sh('M-68 -20 H68 L52 26 Q50 32 42 32 H-42 Q-50 32 -52 26Z', F.rod) + benet(0, 6, .62));
const tomskal = (x, y, s) => at(x, y, s, sh('M-60 -14 H60 L50 34 Q48 42 38 42 H-38 Q-48 42 -50 34Z', F.rod) + el(0, -14, 62, 18, F.rod) + el(0, -12, 46, 10, F.stal, 6) + benet(0, 20, .62));   // empty: one sees its bottom
const hunden_vantar_pa_maten = golv(286) + at(-6, 12, .98, sitthund + halsband('M112 170 Q142 186 176 164')) + at(94, 118, .96, sh('M66 26 C62 50 68 66 80 64 C94 62 92 40 88 22Z', F.ros, 7) + hundstangd, -24) + tomskal(238, 240, .84) + K.klocka(242, 62, 44, [0, -.5], [.42, .3]);

const valphuvud = del(del(D54.valp, '82 92'), '180 116'), valpsov = blunda(valphuvud, 14).replace(/<path d="M-10 44 V56[^>]*>/, '');
const valpen_springer = grasplan(256) + gras([[60, 280], [160, 278], [262, 280]]) + streck('M10 96 H40 M6 126 H30 M12 156 H34')
  + ror('M62 146 C40 138 34 112 46 90', F.tra, 16) + lemmar(F.tra, [[88, 176, 22], [68, 212, 14], [34, 222, 12]]) + lemmar(F.tra, [[186, 174, 18], [226, 200, 13], [262, 196, 12]])
  + hel(F.tra, slang([[80, 164, 36], [130, 160, 34], [180, 160, 34]]), rund(80, 164, 36), rund(180, 160, 34), slang([[84, 178, 28], [74, 222, 16], [40, 252, 13]]), rund(40, 252, 14), slang([[178, 176, 22], [212, 222, 15], [250, 236, 13]]), rund(251, 236, 14))
  + fl('M48 160 C52 138 74 130 104 130 C110 152 96 174 74 180 C56 182 46 174 48 160Z', F.bark) + at(190, 106, .94, valphuvud, 6);

// ---- a child with an animal in its lap or arms
const kattsov = blunda(del(D7.katt, '190 104'), 14);
const knabarn = (p, o) => { const t = tofs(p); return at(150, t ? 102 : 98, 1.22, at(0, -6, 1, liten(p, 0, 0, { hs: t ? .84 : .94, blick: 0, lut: 0, face: 'lugn', ...o }))); };
const katten_sover_i_knat = (p) => golvet + knabarn(p, { hoft: [0, 104], hb: [[62, 132], [8, 142]], vb: [[-62, 132], [-8, 142]], v: [[-44, 80], [-26, 84]], h: null })
  + sh('M74 212 C70 182 104 168 152 168 C204 168 234 184 230 214 C228 236 198 242 152 242 C104 242 76 236 74 212Z', F.gra) + st('M152 172 L148 186 M178 174 L172 188', F.natt, 7) + st('M192 186 C212 192 220 208 208 226', INK, 6) + ror('M222 218 C208 238 168 246 130 238', F.gra, 16) + zoom(84, 202, .56, kattsov) + armen(p, 150, 1.22, [184, 172], [214, 194], [174, 192]);

const soffa = (c, c2) => ror('M50 262 V276 M250 262 V276', F.tra, 12) + rr(34, 92, 232, 140, 34, c) + rr(36, 212, 228, 54, 12, c2) + rr(8, 150, 50, 116, 24, c) + rr(242, 150, 50, 116, 24, c);
const valpen_sover_i_knat = (p) => soffa(F.sjo, F.is) + barn(p, 150, .88, (f) => ({ hals: f(150, 144), hoft: f(150, 208), vb: [f(112, 226), f(110, 262)], hb: [f(188, 226), f(190, 262)], v: null, h: null, face: 'lugn' }))
  + ror('M84 206 C62 202 58 184 68 172', F.tra, 14) + hel(F.tra, slang([[102, 208, 25], [146, 212, 26], [186, 208, 25]]), rund(102, 208, 25), rund(186, 208, 25)) + fl('M80 204 C82 190 98 184 118 186 C124 202 112 218 98 222 C86 222 80 214 80 204Z', F.bark) + zoom(214, 196, .56, at(0, 0, 1, valpsov, 8)) + armen(p, 150, .88, [126, 158], [100, 182], [134, 194]) + armen(p, 150, .88, [174, 158], [194, 172], [172, 192]);

const kaninhuvud = del(D7.kanin, '178 140');
const kaninen_sitter_i_famnen = (p) => { const x = tofs(p) ? 116 : 104, s = 1.24, f = (a, b) => [a, b + 42]; return klipp('fam21', 'M6 -50 H294 V300 H6Z', at(0, 42, 1, barn(p, x, s, (g) => ({ hals: g(x, 136), huvud: g(x, 62), hoft: g(x, 280), vb: null, hb: null, blick: 8, v: null, h: null, face: 'glad' }))
  + hel(F.ljus, slang([[178, 262, 50], [184, 214, 44]]), rund(174, 256, 50)) + el(190, 226, 24, 34, F.gradde, 0) + at(204, 146, .82, kaninhuvud, 6) + armen(p, x, s, [x + 30, 160], [x + 62, 192], [x + 100, 196])) + at(0, 42, 1, armen(p, x, s, [x - 32, 160], [x - 46, 214], [x + 62, 236]))); };

// ---- the cat
const kattlugn = sh('M-46 -30 L-46 -86 Q-42 -92 -34 -88 L4 -54Z M4 -52 L30 -92 Q38 -94 40 -84 L42 -36Z', F.gra) + fl('M-36 -50 L-36 -74 L-14 -56Z', F.rosa) + sh('M-60 8 C-64 -36 -34 -60 2 -58 C32 -56 50 -40 56 -22 Q76 -20 76 -2 Q76 26 52 32 C24 52 -52 54 -60 8Z', F.gra) + fl('M42 -8 Q56 -18 70 -10 Q76 22 48 28 Q30 30 24 18 Q26 0 42 -8Z', VIT) + sh('M62 -24 Q76 -26 78 -16 Q72 -8 64 -12Z', F.ros, 5) + st('M68 -8 Q64 8 46 8', INK, 5) + oga(18, -20) + st('M34 10 L2 6 M34 18 L4 24', INK, 5);
const kattsvans = ror('M76 262 C30 270 10 236 28 206 C36 190 52 196 50 208', F.gra, 15);
const kattgap = kattlugn.replace(/<path d="M68 -8[^>]*>/, sh('M66 0 Q52 10 34 8 Q36 28 54 28 Q66 22 66 0Z', MUN, 5));
const varv = (d) => ror(d, F.blad, 10);   // the way round, on the ground
const katten_jagar_svansen = varv('M252 284 Q292 274 280 234 M262 246 L279 232 L294 248') + varv('M18 222 Q8 266 48 280 M36 262 L50 281 L28 291') + at(18, 0, .9, lemmar(F.gra, [[92, 206, 18], [108, 236, 13], [102, 258, 11]])
  + ror('M64 192 C22 178 10 112 40 76 C60 52 94 56 106 84', F.gra, 17)
  + hel(F.gra, slang([[80, 196, 34], [130, 208, 33], [186, 198, 36], [214, 158, 35], [204, 122, 32]]), rund(80, 196, 34), slang([[78, 208, 26], [56, 242, 15], [62, 264, 12]]), rund(63, 264, 13), slang([[204, 208, 22], [194, 244, 14], [198, 268, 12]]), rund(199, 268, 13))
  + lemmar(F.gra, [[178, 188, 18], [138, 172, 13], [110, 134, 12]]) + fl(rund(184, 190, 21), F.gra) + st('M104 130 V138 M113 126 V134', INK, 4)
  + `<g transform="translate(198 96) scale(-.94 .94) rotate(4)">${kattgap}</g>`
  + streck('M84 36 Q98 38 108 48 M66 26 Q90 20 112 28'));

const fonsterdorr = rr(150, 8, 142, 274, 6, VIT) + rr(170, 28, 102, 190, 4, F.is) + fl('M173 160 Q220 146 269 158 V215 H173Z', F.blad) + st('M172 160 Q220 146 270 158', INK, 6) + st('M222 214 V178', INK, 13) + st('M222 214 V178', F.tall, 5) + [0, 72, 144, 216, 288].map((v) => at(222, 160, 1, el(0, -15, 8, 11, F.rod, 5), v)).join('') + ci(222, 160, 8, F.sol, 5) + st('M171 218 H271') + ror('M278 240 H252', F.sol, 10);
const katten_vill_ut = golvet + fonsterdorr + at(-6, 6, 1, kattsvans + sitt(F.gra)) + fl('M140 174 H168 C176 196 174 214 168 230 C150 222 136 196 140 174Z', VIT) + lemmar(F.gra, [[146, 200, 16], [172, 182, 13], [186, 148, 12]]) + st('M180 142 V150 M191 142 V150', INK, 5) + at(112, 114, .96, kattlugn, -26);

const fagel = (x, y, s, v = 1) => at(x, y, 1, `<g transform="scale(${v} 1)">${zoom(-150 * s, -160 * s, s, D7.fagel.slice(D7.fagel.indexOf('<path d="M136 220')).replace(/<\/g>$/, ''))}</g>`);
const katten_tittar_pa_faglar = golvet + sh('M236 292 C246 200 244 120 232 14 H282 C274 120 280 210 294 292Z', F.bark) + ror('M250 122 C214 112 176 120 122 106', F.bark, 14) + fagel(208, 68, .34, -1) + fagel(134, 58, .34, -1) + at(-6, 64, .78, kattsvans + sitt(F.gra)) + fl('M112 196 H130 C137 212 135 228 130 240 C116 234 108 212 112 196Z', VIT) + at(88, 170, .7, kattlugn, -34);

const kattungesov = blunda(del(del(D54.kattunge, '82 94'), '180 118'), 14);
const kattungen_sover = sh('M14 196 C14 150 80 138 150 138 C220 138 286 150 286 196 L262 266 Q258 280 244 280 H56 Q42 280 38 266Z', F.bark) + el(150, 192, 116, 40, F.is)
  + sh('M66 192 C66 142 108 112 158 112 C212 112 238 146 236 188 C234 214 196 220 152 220 C104 220 68 216 66 192Z', F.orange) + st('M150 116 L148 132 M178 116 L174 132 M204 126 L198 140', F.bark, 7) + st('M190 156 C214 162 222 184 212 204', INK, 6) + ror('M232 190 C224 214 180 218 138 210', F.orange, 16) + at(106, 162, .76, kattungesov, -8)
  + sh('M14 196 C40 226 90 234 150 234 C210 234 260 226 286 196 L262 266 Q258 280 244 280 H56 Q42 280 38 266Z', F.bark) + st('M62 232 L74 278 M106 238 L112 278 M150 240 V278 M194 238 L188 278 M238 232 L226 278 M30 236 Q90 260 150 258 T270 236', INK, 5);

// ---- horses
const folben = (p) => hel(F.bark, slang(p)) + hov(p, INK, 15);
const hastS = sh('M-20 -44 L-26 -80 Q-6 -76 2 -48Z', F.bark) + sh('M-54 8 C-62 -32 -34 -56 0 -52 C36 -46 74 -20 98 0 C118 18 108 48 86 48 L36 40 C0 62 -46 50 -54 8Z', F.bark) + fl('M74 -14 C92 -2 104 8 106 18 Q108 44 86 44 L66 41 C54 22 58 0 74 -14Z', F.ljus) + st('M74 -17 C58 -2 54 22 66 44', INK, 6) + el(94, 10, 5, 6, INK, 0) + st('M102 28 Q90 34 78 30', INK, 6) + oga(14, -20) + sh('M4 -44 L4 -82 Q24 -74 26 -42Z', F.bark);
const ho = sh('M96 284 C84 250 104 226 130 220 C142 192 176 182 200 190 C236 180 266 204 270 230 C290 240 298 268 288 284Z', F.sol) + st('M122 262 L150 240 M168 270 L160 236 M196 262 L222 236 M236 270 L230 242 M262 262 L276 246 M150 222 L170 208 M212 214 L236 210 M110 276 L128 270', F.orange, 6);
const hasten_ater_ho = klipp('hast21', 'M6 0 H294 V294 H6Z', sh('M-6 306 V120 C10 70 60 46 104 62 L156 96 C140 130 118 140 108 170 C100 200 96 240 100 300Z', F.bark) + ho + ror('M196 172 L232 196 M200 184 L222 216 M206 162 L246 172', F.sol, 5) + at(124, 104, 1.02, hastS, 34)
  + sh('M112 40 C84 22 36 38 12 84 C2 106 0 128 2 150 C18 146 30 136 38 122 C38 140 34 152 26 164 C48 160 62 144 68 124 C74 134 74 144 70 154 C94 140 100 116 98 92 C112 88 124 78 128 62 Q126 48 112 40Z', F.brun));

const ridhjalm = at(0, 0, 1, sh('M-70 -14 C-76 -72 -40 -96 0 -96 C40 -96 76 -72 70 -14 Q88 -14 92 -4 Q40 -20 -70 -14Z', F.natt));
const rida_pa_ponnyn = (p) => { const x = 102, s = .62; return at(4, 24, .92, D54.ponny) + barn(p, x, s, (f) => ({ hoft: f(x, 156), hals: f(x, 116), huvud: f(x, 76), hs: .92, vb: null, hb: [f(124, 184), f(114, 218)], tar: [1, 1], v: null, h: null, blick: 8, face: 'glad', framfor: (([a, b]) => at(a, b, tofs(p) ? .84 : .92, ridhjalm))(f(x, tofs(p) ? 78.5 : 76)) }))
  + st('M236 158 Q190 178 146 150', INK, 6) + armen(p, x, s, [112, 126], [124, 148], [148, 148]); };

const hv21 = (x, w, y) => `<path d="${lem(x, y - 22, w, y)}" fill="${INK}"/>`, folhuvud = fran(inre(D30.fol), '<path d="M212 42 L220 8');
// small beside its mother, who stands still; the mane of a foal is a short brush
const folhuvudet = folhuvud.replace(/<path d="M194 26[^>]*>/, sh('M208 26 L192 12 L184 28 L166 22 L163 40 L144 42 L148 60 L131 66 L139 82 L124 92 L138 112 C150 108 156 100 160 88 C164 72 176 62 196 52 Q212 44 208 26Z', F.brun));
const folet_springer = tavla('fol21', fl('M0 0 H300 V300 H0Z', F.is) + mark(150, F.blad, 12) + gras([[30, 262], [96, 280]]) + zoom(4, 6, .73, D7.hast),
  streck('M92 222 H116 M82 242 H108') + zoom(130, 136, .52, sh('M88 142 L70 118 L62 130 L44 112 L42 128 L22 124 L32 142 L16 152 L34 158 L30 172 L50 166 L60 176 L88 160Z', F.brun)
  + folben([[108, 172, 17], [88, 222, 10], [56, 262, 8]]) + folben([[186, 172, 15], [214, 222, 10], [246, 262, 8]])
  + hel(F.bark, slang([[104, 162, 27], [144, 160, 25], [184, 156, 27]]), rund(104, 162, 27), rund(184, 156, 27), slang([[184, 150, 26], [208, 122, 22], [220, 98, 21]]), slang([[96, 168, 22], [52, 206, 10.5], [4, 230, 8]]), slang([[194, 168, 19], [244, 184, 10.5], [288, 216, 8]])) + hov([[52, 206, 10], [4, 230, 8]], INK, 15) + hov([[244, 184, 10], [288, 216, 8]], INK, 15) + at(26, 24, .94, folhuvudet)));

// ---- the farm
const koP = sh('M-14 -44 C-40 -52 -46 -76 -34 -92 C-28 -76 -12 -70 4 -58Z', F.gradde) + sh('M-54 6 C-62 -36 -34 -60 2 -54 C32 -50 48 -40 66 -36 C98 -40 114 -20 108 -2 Q106 30 80 34 L24 40 C2 56 -48 48 -54 6Z', VIT) + fl('M-50 4 C-56 -32 -32 -54 0 -50 C24 -46 38 -40 44 -34 C48 -8 24 10 2 8 C-20 10 -34 24 -40 26 Q-48 18 -50 4Z', INK) + fl('M66 -32 C92 -36 108 -20 104 -4 Q102 26 80 30 L66 31 C52 -4 54 -22 66 -32Z', F.rosa) + st('M66 -34 C52 -14 54 14 66 34', INK, 6) + el(94, -18, 6, 7, INK, 0) + st('M104 10 Q92 20 76 16', INK, 6);
const kohoger = ci(20, -20, 18, VIT, 0) + oga(21, -20) + sh('M-34 -22 C-62 -44 -86 -34 -84 -16 C-78 2 -56 4 -36 -4Z', INK) + sh('M-20 -50 Q-14 -72 8 -76 Q4 -66 12 -64 Q24 -66 28 -62 Q18 -56 22 -46 Q0 -38 -20 -50Z', VIT, 7);
const koben = (x, w, y) => `<path d="${lem(x, y - 20, w, y)}" fill="${F.brun}"/>`;
const tuva = (x, y, s) => at(x, y, s, sh('M-44 0 C-52 -24 -52 -40 -58 -54 C-42 -44 -34 -32 -30 -18 C-30 -38 -28 -54 -20 -70 C-10 -54 -6 -38 -6 -20 C0 -40 8 -52 20 -64 C22 -46 20 -30 16 -16 C26 -32 38 -42 54 -48 C50 -30 46 -14 44 0Z', F.blad));
const kon_ater_gras = grasplan(262) + at(-4, 0, 1, st('M34 122 C12 134 14 172 16 194', INK, 15) + sh('M16 188 Q4 206 14 220 Q30 212 24 192Z', INK, 6) + [66, 130].map((x) => hel(VIT, lem(x, 190, 30, 276)) + koben(x, 30, 276)).join('') + sh('M78 200 Q80 224 96 224 Q114 224 116 200Z', F.rosa, 7)
  + hel(VIT, 'M28 154 C28 114 60 102 110 104 C150 104 186 106 194 140 C196 190 166 206 114 206 C60 206 28 196 28 154Z', lem(36, 170, 32, 278), lem(104, 170, 32, 278), hals([[158, 138, 34], [190, 132, 32], [212, 152, 30]])) + koben(36, 32, 278) + koben(104, 32, 278)
  + fl('M36 142 C42 118 64 108 92 108 C98 136 82 152 58 156 C44 158 34 152 36 142Z M112 146 C130 132 156 142 154 160 C148 178 118 176 112 146Z', INK)) + ror('M240 226 L206 236 M242 232 L214 250 M250 232 L262 252', F.tall, 6) + at(206, 160, .94, koP + kohoger, 52) + tuva(188, 284, .9) + tuva(248, 284, .76);

const tupptass = (x) => ror(`M${x} 214 V262`, F.sol, 5) + st(`M${x - 18} 272 L${x} 258 L${x + 18} 272`, INK, 17) + st(`M${x - 18} 272 L${x} 258 L${x + 18} 272`, F.sol, 5);
const tuppen_gal = klipp('gal21', 'M0 0 H300 V226 H0Z', K.solen(236, 226, 38)) + sh('M6 230 Q80 218 150 228 T294 224 V274 Q294 288 280 288 H20 Q6 288 6 274Z', F.blad) + tupptass(98) + tupptass(140)
  + [['M80 194 C54 200 36 194 16 176', F.tall], ['M78 186 C52 176 32 156 14 128', F.sjo], ['M82 176 C62 148 48 116 22 90', F.tall], ['M90 168 C84 128 76 98 54 74', F.sjo]].map(([d, c]) => ror(d, c, 18)).join('')
  + sh('M148 42 C130 32 134 10 152 16 C154 -2 176 -2 178 14 C190 4 208 14 202 32 L194 50Z', F.rod) + sh('M200 44 L238 14 L212 62Z', F.sol) + sh('M206 62 L246 68 L204 78Z', F.sol) + sh('M174 34 C200 34 214 52 210 76 C206 100 208 128 204 156 C200 202 170 228 120 228 C76 228 50 200 54 156 C78 168 114 156 126 126 C136 96 140 34 174 34Z', F.bark)
  + sh('M138 92 L124 134 L146 128 L154 152 L170 134 L186 152 L192 132 L208 138 C208 122 208 106 210 90 C190 102 160 104 138 92Z', F.sol, 7) + sh('M200 78 C190 102 196 122 208 120 C220 118 220 96 212 78Z', F.rod, 7) + sh('M82 172 C106 158 150 162 162 178 C154 208 106 212 82 172Z', F.brun) + blund(182, 60, 10) + not(258, 78, .7) + not(262, 138, .56);
const GRIS = (x) => at(x, 214, 1, st('M-13 46 V58 M13 46 V58', INK, 20) + st('M-13 46 V58 M13 46 V58', F.ros, 8) + sh('M-17 -18 C-32 -34 -30 -48 -20 -47 C-11 -45 -5 -40 -2 -30Z M17 -18 C32 -34 30 -48 20 -47 C11 -45 5 -40 2 -30Z', F.ros, 6) + ci(0, -14, 19, F.rosa) + el(0, 24, 25, 28, F.rosa) + st('M-3 24 C12 28 14 10 2 11 C-10 12 -10 28 2 34', INK, 5)); // from behind, its snout at the teat
const grishuvud = sh('M-66 -20 C-88 -58 -76 -78 -60 -80 C-44 -76 -26 -66 -18 -54Z M66 -20 C88 -58 76 -78 60 -80 C44 -76 26 -66 18 -54Z', F.ros) + sh(SKALLE, F.rosa) + blund(-32, -8, 14) + blund(32, -8, 14) + kind(0, 22, 56) + le(0, 46, 9) + el(0, 20, 31, 21, F.ros) + el(-11, 20, 5, 8, INK, 0) + el(11, 20, 5, 8, INK, 0);
const grisungarna_diar = sh('M8 250 C2 226 20 214 46 212 H256 C282 214 298 230 292 254 C286 284 220 290 150 290 C80 290 14 284 8 250Z', F.sol) + st('M22 246 L48 240 M30 272 L62 268 M254 238 L278 246 M244 276 L272 266', INK, 6)
  + (() => { const b = [[118, 160, 86, 200], [268, 158, 80, 166]].map((l) => grisben(...l)); return hel(F.rosa, 'M60 126 C74 80 130 62 188 64 C250 66 290 96 288 146 C286 186 250 202 190 204 C130 206 62 190 60 126Z', ...b.map((l) => l[0])) + b.map((l) => l[1]).join(''); })()
  + fl('M110 176 C150 158 226 156 262 172 C246 196 128 202 110 176Z', F.gradde) + at(78, 100, .8, grishuvud, -14) + [120, 184, 248].map(GRIS).join('');

const lammet = inre(at(0, 0, 1, del(D30.lamm, '98 90')));
const mata_lammet_med_flaska = (p) => { const x = tofs(p) ? 72 : 66, s = .86; return golvet + `<g transform="translate(322 66) scale(-.78 .78)">${lammet}</g>` + barn(p, x, s, () => ({ blick: 9, v: null, h: null })) + armen(p, x, s, [x - 20, 188], [x - 16, 224], [108, 222])
  + at(142, 204, .62, sh('M-60 -28 H16 Q34 -26 36 -12 V12 Q34 26 16 28 H-60 Q-72 28 -72 16 V-16 Q-72 -28 -60 -28Z', F.is) + fl('M-68 -2 H32 V12 Q30 24 16 24 H-60 Q-68 24 -68 16Z', VIT) + st('M-68 -2 H32', INK, 5) + rr(34, -20, 14, 40, 5, F.rod) + sh('M48 -12 H54 Q70 -8 72 0 Q70 8 54 12 H48Z', F.orange, 6), -20) + armen(p, x, s, [x + 20, 186], [x + 34, 206], [126, 200]); };

// ---- the small ones
const marsvin = inre(D54.marsvin);
const pals = (c, m) => marsvin.replaceAll(`fill="${INK}"/><g`, `fill="${c}"/><g`).replaceAll(F.tra, m);
const marsvinen_sitter_tillsammans = sh('M10 236 C4 208 30 196 60 198 C110 186 190 186 240 198 C272 196 296 210 290 236 C284 272 220 284 150 284 C80 284 16 272 10 236Z', F.sol) + st('M28 236 L50 228 M46 258 L70 250 M96 272 L120 266 M254 222 L276 230', INK, 6)
  + `<g transform="translate(214 0) scale(-1 1)">${zoom(4, 6, .72, pals(F.bark, F.orange))}</g>` + zoom(90, 76, .7, marsvin);
const ankunge = (x, y, s) => at(x, y, s, sh('M-46 -14 C-34 -8 -24 -8 -12 -12 C10 -14 32 -8 32 8 C30 26 10 40 -8 38 C-34 36 -46 10 -46 -14Z', F.sol, 8) + sh('M42 -34 L64 -26 L42 -16Z', F.orange, 7) + ci(20, -28, 27, F.sol, 8) + st('M-26 6 Q-14 16 0 8', INK, 6) + el(28, -32, 7, 9, INK, 0) + ci(26, -35, 2.8, VIT, 0));
const VAG = (y) => `M8 ${y} q15.8 -16 31.6 0` + ' t31.6 0'.repeat(8);
const ankungarna_simmar = ankunge(142, 74, 1.04) + sh(VAG(114) + ' V262 Q292.4 276 278 276 H22 Q8 276 8 262Z', F.sjo) + ankunge(70, 166, 1.04) + ankunge(212, 166, 1.04) + fl(VAG(204) + ' V262 Q288 272 278 272 H22 Q12 272 12 262Z', F.sjo) + st(VAG(204)) + st('M36 236 q14 -12 28 0 q14 -12 28 0 M128 252 q14 -12 28 0 q14 -12 28 0 M214 232 q14 -12 28 0 q14 -12 28 0', F.is, 7);
const hamster = hel(F.rosa, slang([[196, 196, 13], [222, 226, 10], [246, 236, 8]]), rund(246, 236, 9)) + sh('M46 176 C40 124 94 98 152 102 C214 102 252 128 256 166 C258 202 220 214 160 216 C90 218 50 208 46 176Z', F.orange) + fl('M96 200 C130 184 200 182 250 176 C244 204 206 211 160 212 C128 212 108 210 96 200Z', F.gradde) + hel(F.rosa, slang([[176, 206, 13], [188, 232, 10], [212, 240, 8]]), rund(212, 240, 9))
  + ci(190, 106, 14, F.orange, 7) + ci(156, 102, 20, F.orange, 7) + ci(156, 102, 9, F.ros, 0) + oga(212, 146, 1.2) + rosig(204, 176) + ci(258, 160, 9, F.ros, 5) + st('M244 184 Q234 192 222 186', INK, 6) + st('M234 168 L264 182 M230 178 L252 194', INK, 5);
const hamstern_kommer_ut_ur_huset = sh('M8 276 C8 258 40 250 70 256 C110 246 200 246 230 256 C264 250 292 260 292 276 Q292 288 278 288 H22 Q8 288 8 276Z', F.ljus) + rr(26, 110, 164, 154, 6, F.tra) + st('M30 150 H52 M30 232 H48 M166 142 H186', F.bark, 6) + ci(108, 196, 54, INK, 0) + sh('M8 118 L108 24 L208 118 L190 136 L108 60 L26 136Z', F.sjo) + klipp('ham21', 'M108 60 H300 V300 H108Z M54 196 a54 54 0 1 1 108 0 a54 54 0 1 1 -108 0Z', at(24, 28, 1, hamster)) + st('M36 276 L52 270 M96 280 L114 276 M160 280 L176 274 M252 276 L268 272', INK, 5);
const FOT = 'M0 0 L18 -10 M0 0 H24 M0 0 L16 10', fot = (x, y) => at(x, y, 1, st(FOT, INK, 15) + st(FOT, F.blad, 5));
const odla = hel(F.blad, slang([[232, 178, 20], [204, 188, 23], [164, 190, 28], [122, 190, 23], [88, 196, 14], [58, 210, 11], [34, 230, 8], [20, 252, 4]]), 'M222 166 C230 146 252 144 264 156 C280 164 292 174 290 186 C284 200 262 204 240 202 C220 200 214 184 222 166Z') + prick([[78, 200], [104, 184], [132, 176], [160, 176], [190, 176], [118, 198], [150, 194], [178, 192]], F.tall) + ror('M200 196 L224 214 L250 218', F.blad, 11) + ror('M112 196 L88 214 L112 224', F.blad, 11) + fot(252, 218) + fot(114, 224) + oga(252, 168, .9) + rosig(236, 188) + st('M262 190 Q276 192 286 182', INK, 6);
const odlan_i_terrariet = rr(14, 60, 272, 218, 12, F.gradde) + fl('M18 226 Q80 208 150 222 T282 216 V262 Q282 274 270 274 H30 Q18 274 18 262Z', F.sol) + st('M18 226 Q80 208 150 222 T282 216', INK, 6) + ror('M64 256 C52 200 78 160 60 108', F.tall, 8) + lov(62, 130, -30, 1.1) + lov(66, 158, 200, 1.1) + lov(66, 186, -20, 1.1) + lov(60, 110, 240, 1)
  + sh('M182 64 H250 L262 96 H170Z', F.rod, 7) + fl('M178 100 H254 L272 140 H160Z', F.sol, .55) + zoom(38, 72, .8, odla) + rr(8, 48, 284, 24, 8, F.brun) + rr(8, 262, 284, 22, 8, F.brun) + st('M14 66 V268 M286 66 V268', INK, 8);
const kaninsida = inre(D7.kanin);
const stada_kaninburen = (p) => { const x = tofs(p) ? 70 : 60, s = .84, halm = 'M150 144 L140 164 M162 146 L166 166 M176 146 L186 162'; return golvet + ror('M136 150 V278 M280 150 V278', F.tra, 10) + rr(124, 42, 166, 112, 6, F.gradde) + st('M246 42 V154 M268 42 V154 M246 70 H288 M246 98 H288 M246 126 H288', F.gra, 5) + sh('M152 150 V130 q18 -14 34 -4 q22 -16 56 4 V150Z', F.sol, 7) + sh('M110 44 L128 14 H284 L296 44Z', F.rod) + rr(118, 146, 176, 16, 5, F.tra, 7)
  + st(halm, INK, 13) + st(halm, F.sol, 5) + sh('M128 214 H188 L180 270 Q178 278 170 278 H146 Q138 278 136 270Z', F.sjo) + sh('M130 212 q8 -20 24 -10 q18 -12 32 10Z', F.sol, 7) + zoom(188, 164, .43, kaninsida)
  + barn(p, x, s, () => ({ blick: 9, v: [[x < 65 ? 118 : 118, 196], [112, 222]], h: null })) + ror('M116 176 L150 130', F.tra, 8) + at(162, 124, 1, st('M-10 6 V22 M2 6 V24 M14 6 V22', INK, 14) + st('M-10 6 V22 M2 6 V24 M14 6 V22', F.gradde, 5) + rr(-20, -10, 44, 18, 6, F.tall, 7), -20) + armen(p, x, s, [x + 20, 182], [x + 42, 200], [120, 170]); };

const alla = { stada_kaninburen, katten_sover_i_knat, katten_jagar_svansen, katten_vill_ut, hasten_ater_ho, rida_pa_ponnyn, mata_lammet_med_flaska, marsvinen_sitter_tillsammans, valpen_sover_i_knat, hunden_skaller, hunden_far_medicin, hunden_har_tratt, kattungen_sover, valpen_springer, grisungarna_diar, kon_ater_gras, tuppen_gal, folet_springer, katten_tittar_pa_faglar, kaninen_sitter_i_famnen, hunden_nosar_pa_handen, ankungarna_simmar, hamstern_kommer_ut_ur_huset, hunden_vantar_pa_maten, odlan_i_terrariet };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { katten_jagar_svansen: [2, 6, .95], marsvinen_sitter_tillsammans: [13, -10, .93], stada_kaninburen: [12, 4, .94], katten_sover_i_knat: [11, 20, .925], katten_vill_ut: [5, 3, .98], mata_lammet_med_flaska: [7, 14, .93], valpen_springer: [4, 0, .98], grisungarna_diar: [2, 6, .96], kon_ater_gras: [5, -30, .98], tuppen_gal: [10, 10, .945], katten_tittar_pa_faglar: [10, 1, .96], kaninen_sitter_i_famnen: [16, 15, .95], hunden_nosar_pa_handen: [13, -8, .955], hunden_vantar_pa_maten: [2, 2, .98] };
export const B = lagg(alla, plats);
