// The big animals in short sentences: the savanna, the ice, the sea and the forest. The animal of the bank, whole, and the one
// thing the sentence says it does; a herd is five or six of the same, the front ones whole.
import * as K from './kit.mjs';
import { hel, lem, oga, ogon, rosig, kind, nos, djur, slang, rund, gras, lov, vitoga, ull } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D55 } from './55-djur4.mjs';
import { B as D142 } from './142-djur9.mjs';
import { B as D236 } from './236-djur13.mjs';
import { B as D253 } from './253-djurgor6.mjs';
import { tavla, blund, prick, kula, streck, ljud } from './207-djurgor1.mjs';
import { del, hov, moln, himmel, mark, vag, plask, blott, lagg } from './237-djurgor3.mjs';
import { inre, fran, vatten, yta, linje, lemmar, blunda } from './269-djurgor8.mjs';
const { F, INK, st, sh, fl, el, ci, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
const till = (s, b) => s.slice(0, s.indexOf(b)), bit = (s, b) => { const i = s.indexOf(b); return s.slice(i, s.indexOf('/>', i) + 2); }; // up to this path; this path alone
const klor = (x, y, r = 0, c = INK) => at(x, y, 1, st('M8 -10 L18 -13 M10 0 H21 M8 10 L18 13', c, 7), r);
const flock = (i, l, s, w = 1.25) => l.map(([x, y, q = s]) => at(x, y, q, linje(i, w))).join('');           // the same animal many times, the farthest first

// ---- the savanna
const EB = [98, 178].map((x) => hel(F.gra, lem(x, 190, 38, 264))).join('') + hel(F.gra, 'M34 168 C32 116 74 98 122 100 C174 102 214 120 214 172 C214 216 180 226 124 226 C70 226 36 216 34 168Z', lem(48, 180, 44, 266), lem(144, 180, 44, 266)) + st('M58 262 q6 -8 12 0 q6 -8 12 0 M154 262 q6 -8 12 0 q6 -8 12 0', INK, 5);
const EORA = sh('M184 66 C160 30 100 40 96 92 C94 134 124 164 152 148 C180 134 194 100 184 66Z', F.gra) + fl('M170 74 C152 54 116 62 114 94 C114 122 134 142 150 132 C168 122 178 96 170 74Z', F.rosa), EHUV = 'M144 96 C144 52 176 32 210 34 C246 36 268 62 266 98 C264 134 244 152 222 152 C180 158 144 136 144 96Z';
const elefanten_dricker = golv(270, 8, 190) + el(226, 266, 70, 22, F.sjo) + at(-14, 6, .97, ror('M42 150 C24 160 24 186 26 200', F.gra, 6) + EB + hel(F.gra, EHUV, slang([[238, 112, 27], [264, 146, 21], [266, 192, 16], [254, 232, 13], [246, 256, 13]])) + st('M250 150 q12 4 26 -4 M252 176 q12 4 26 0 M246 202 q12 4 24 2 M240 226 q10 4 20 4', INK, 5)
  + fl('M204 142 C202 164 214 178 232 176 C226 164 226 154 228 146Z', VIT) + st('M204 142 C202 164 214 178 232 176 C226 164 226 154 228 146', INK, 7) + oga(222, 90, 1.1) + rosig(206, 118) + EORA) + fl('M200 256 Q226 246 252 256 V276 H200Z', F.sjo) + st('M196 262 Q226 246 256 262 M178 274 Q226 288 274 270', F.is, 6) + blott([[188, 236, .8], [264, 236, .8], [282, 246, .7]]);

const giraffben = (p) => { const [[a, b, c], [x, y, z]] = p.slice(-2), t = .35; return hel(F.sol, slang(p)) + hel(F.brun, slang([[a + (x - a) * t, b + (y - b) * t, c + (z - c) * t], [x, y, z]])).replace('stroke-width="16"', 'stroke-width="2"').replaceAll(`stroke="${INK}"`, `stroke="${F.brun}"`).replace(`fill="${INK}"`, `fill="${F.brun}"`); };
const giraffen_gar = sh('M8 264 Q80 256 150 262 T292 258 V276 Q292 290 278 290 H22 Q8 290 8 276Z', F.ljus) + [[24, 276], [58, 282], [92, 276]].map(([x, y]) => el(x, y, 8, 4, F.bark, 0)).join('')
  + giraffben([[98, 166, 12], [116, 212, 8], [130, 262, 7]]) + giraffben([[172, 166, 12], [164, 214, 8], [142, 262, 7]]) + giraffben([[84, 166, 15], [74, 214, 9], [50, 266, 8]]) + giraffben([[182, 166, 14], [204, 212, 9], [226, 264, 8]])
  + at(20, 2, .85, st('M66 178 Q36 182 24 212', INK, 8) + ci(24, 218, 8, F.brun, 6) + hel(F.sol, 'M62 192 C60 162 84 154 116 156 C146 156 152 140 154 80 H196 C196 130 204 170 198 198 C192 222 162 226 126 226 C84 226 64 220 62 192Z') + bit(D7.giraff, '<path d="M82 170 Q94') + at(182, 72, 1, del(D7.giraff, '182 72'))) + streck('M22 122 H52 M14 148 H36');

const lejonhuvud = del(D7.lejon, '184 112'), lben = (p) => lemmar(F.sol, p);
const lejonet_springer = tavla('o22le', himmel(F.orange) + mark(222, F.tra, 8) + moln([[40, 252, .5], [84, 264, .4]], VIT) + at(46, 26, .78, ror('M54 128 C34 108 30 86 2 92', F.sol, 11) + sh('M8 80 Q-18 74 -26 96 Q-8 112 10 102Z', F.bark)
  + lben([[94, 160, 20], [76, 206, 13], [44, 232, 11]]) + lben([[190, 156, 18], [216, 198, 13], [250, 212, 11]]) + hel(F.sol, slang([[84, 142, 36], [136, 142, 34], [192, 132, 38]]), rund(84, 142, 36), rund(192, 132, 38), slang([[80, 152, 28], [52, 194, 16], [10, 212, 12]]), rund(9, 212, 13), slang([[200, 148, 24], [244, 176, 15], [288, 180, 12]]), rund(289, 180, 13)) + at(214, 88, .98, lejonhuvud, 4)) + streck('M18 116 H40 M16 178 H36'));

const TIGO = del(D7.tiger, '190 104');
const tigern_badar = tavla('o22ti', himmel() + mark(104, F.blad, 10) + gras([[40, 134], [262, 128]]) + el(150, 226, 134, 66, F.sjo) + st('M44 196 Q64 178 92 172 M256 196 Q238 180 214 172', F.is, 7)
  + hel(F.orange, 'M92 250 C86 190 108 156 150 156 C192 156 214 190 208 250Z') + fl('M150 176 C176 176 184 206 180 246 H120 C116 206 124 176 150 176Z', VIT) + st('M92 196 L108 202 M90 220 L106 222 M208 196 L192 202 M210 220 L194 222', INK, 9) + lemmar(F.orange, [[104, 192, 18], [72, 186, 15], [52, 156, 14]]) + lemmar(F.orange, [[196, 192, 18], [228, 186, 15], [248, 156, 14]]) + st('M70 172 L62 186 M230 172 L238 186', INK, 8) + at(150, 106, 1, blunda(TIGO, 14))
  + fl('M70 238 q13 -12 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 V262 Q150 284 70 262Z', F.sjo) + st('M70 238 q13 -12 26 0 t26 0 t26 0 t26 0 t26 0 t26 0', INK, 7) + vag(96, 266) + vag(166, 268) + plask(66, 242, .75) + plask(234, 242, .75) + blott([[34, 104, 1.1], [58, 58, 1], [94, 28, .8], [266, 104, 1.1], [240, 56, 1], [206, 26, .8]]));

const tigern_ryter = golvet + at(-8, 24, .95, djur(F.orange, { bak: ror('M50 166 C8 170 10 118 34 104', F.orange, 16) + st('M16 152 L32 146 M14 126 L30 130', INK, 8), monster: st('M66 138 Q74 156 70 170 M92 130 Q100 150 96 168 M42 176 Q56 178 64 188 M46 204 Q58 206 64 214 M50 236 H68', INK, 9), hx: 178, hy: 96,
  h: ci(-56, -48, 21, F.orange) + ci(56, -48, 21, F.orange) + ci(-56, -48, 10, VIT, 0) + ci(56, -48, 10, VIT, 0) + hel(F.orange, 'M0 -62 C52 -62 76 -34 76 2 C76 56 46 86 0 86 C-46 86 -76 56 -76 2 C-76 -34 -52 -62 0 -62Z') + fl('M0 2 C28 -4 54 12 54 38 C54 66 26 80 0 80 C-26 80 -54 66 -54 38 C-54 12 -28 -4 0 2Z', VIT) + st('M0 -58 V-40 M-20 -56 L-17 -42 M20 -56 L17 -42 M-74 0 L-60 4 M-72 20 L-60 20 M74 0 L60 4 M72 20 L60 20', INK, 8) + ogon(0, -14, 30) + rosig(-60, 40) + rosig(60, 40)
    + sh('M-36 20 Q-18 8 0 16 Q18 8 36 20 C42 50 26 74 0 74 C-26 74 -42 50 -36 20Z', MUN, 7) + fl('M-22 62 C-22 40 22 40 22 62 Q12 70 0 70 Q-12 70 -22 62Z', F.ros) + sh('M-29 16 L-23 34 L-15 14Z M29 16 L23 34 L15 14Z', VIT, 4) + at(0, 6, 1.3, nos(0, 0, F.ros)) })) + ljud(250, 120, 0, .82);

const savann = (n, i) => tavla(n, himmel() + mark(110, F.sol, 6) + i);
const zebraflocken = savann('o22ze', flock(inre(D30.zebra), [[152, 40, .4], [80, 46, .4], [8, 44, .4], [146, 134, .5], [6, 138, .5]], .5, 1.15));

const apansikte = del(D7.apa, '150 92'), APK = D7.apa.slice(D7.apa.indexOf('<path d="M88 240'), D7.apa.indexOf('<path d="M112 176')) || '';
const apan = (v, h) => APK + v + h + at(150, 92, 1, apansikte), arma = (d, x, y) => ror(d, F.brun, 18) + ci(x, y, 14, F.ljus, 7);
const SVING = del(D253.apan_svingar_sig, '6 8');                                                         // swings in one arm
const aporna_leker = golvet + ror('M96 20 C160 12 230 26 292 14', F.brun, 14) + lov(116, 22, 70, 1) + lov(280, 18, 100, .8) + K.spegla(at(4, -24, .64, linje(SVING, 1.25))) + ci(160, 28, 9, F.ljus, 6)
  + at(-2, 112, .61, linje(apan(arma('M108 182 C76 184 48 160 38 132', 37, 128), arma('M194 180 C240 180 262 150 268 122', 268, 116)), 1.3)) + ci(204, 194, 36, F.rod) + fl('M204 160 C222 170 230 182 228 198 C226 212 218 222 204 228 C240 228 238 162 204 160Z', F.sol) + st('M204 158 C228 172 230 216 204 230 M204 158 C178 172 178 216 204 230', INK, 6) + streck('M256 184 Q262 198 258 212 M218 248 Q230 246 240 238');

// ---- mothers, ice and water
const cub = del(D142.bjornunge, '80 90');
const bjornmamman_med_ungar = tavla('o22bj', himmel() + K.gran(36, 128, .7) + K.gran(262, 128, .7) + mark(120, F.blad, 8) + at(0, -4, .98, D7.bjorn) + at(-14, 142, .54, linje(cub, 1.35)) + at(138, 142, .54, linje(cub, 1.35)));

const PING = D7.pingvin;
const pingvinerna_star_tillsammans = tavla('o22pi', himmel() + mark(178, VIT, 8) + st('M20 280 H60 M236 284 H276', F.is, 7) + flock(PING, [[36, 40], [114, 40], [-8, 122], [75, 128], [158, 122]], .5, 1.3));

const pingvinen_simmar = tavla('o22ps', himmel() + vatten(52) + kula([[36, 142, 9], [22, 176, 6], [48, 190, 7], [30, 220, 5]], F.is, 5) + vag(210, 262) + vag(40, 270) + at(34, 42, .84, sh('M54 146 L22 122 Q6 120 12 138 L24 150 Q8 158 20 166 L58 170Z M62 168 L30 172 Q14 182 26 192 L44 192 Q46 206 60 200 L80 186Z', F.rav, 7)
  + sh('M150 194 C132 222 104 244 78 248 C70 222 100 188 132 176Z', F.natt) + sh('M46 152 C62 122 116 116 166 134 C184 112 222 106 246 126 C272 148 268 188 244 204 C214 226 150 220 106 204 C66 192 42 176 46 152Z', F.natt) + fl('M96 196 C140 178 186 206 204 188 C196 156 226 144 250 154 C264 164 256 190 242 200 C214 222 150 216 106 201Z', VIT) + st('M46 152 C62 122 116 116 166 134 C184 112 222 106 246 126 C272 148 268 188 244 204 C214 226 150 220 106 204 C66 192 42 176 46 152')
  + oga(230, 160, 1.05) + rosig(218, 182) + sh('M252 160 L288 178 L250 186Z', F.rav, 7) + sh('M166 158 C150 124 116 90 82 82 C76 112 104 156 142 176Z', F.natt), -10));

const pingvinen_med_unge = golvet + at(2, 2, .98, PING) + at(150 - 150 * .46, 146, .46, linje(del(D236.pingvinunge, '98 92'), 1.6)) + sh('M88 284 Q74 264 98 260 Q120 256 134 266 Q142 274 136 284Z M212 284 Q226 264 202 260 Q180 256 166 266 Q158 274 164 284Z', F.rav);

// turned to the side, so that the clap is seen beside the body: two flippers right at the clap, the strokes above as in the bank's appladera
const SKLAPP = 'M224 96 V72 M202 99 L193 80 M252 98 L264 78', simfena = (...l) => hel(F.gra, slang(l), rund(...l[0]), rund(...l.at(-1)));
const salen_klappar = golvet + sh('M66 254 C40 236 18 236 8 248 C16 258 18 264 12 276 C34 284 62 282 78 274Z', F.gra) + simfena([146, 170, 15], [176, 194, 17], [202, 188, 18], [206, 158, 17], [196, 128, 9]) + hel(F.gra, 'M108 20 C152 20 170 50 168 84 C170 120 186 160 184 206 C182 252 160 276 118 276 H72 C44 276 40 246 50 214 C62 176 56 126 52 90 C48 46 70 20 108 20Z') + fl('M96 146 Q138 152 168 126 C186 170 188 230 166 258 C150 274 124 272 112 260 C92 232 86 184 96 146Z', VIT)
  + at(114, 84, .9, el(-16, 28, 21, 17, F.stal, 6) + el(16, 28, 21, 17, F.stal, 6) + ogon(0, -10, 33, 1.15) + kind(0, 16, 48) + sh('M-18 34 H18 Q16 60 0 60 Q-16 60 -18 34Z', MUN, 7) + fl('M-9 52 Q0 44 9 52 Q0 60 -9 52Z', F.ros) + at(0, 14, 1.35, nos(0, 0)) + st('M-36 24 L-56 18 M-36 34 L-54 38 M36 24 L56 18 M36 34 L54 38', INK, 5))
  + simfena([108, 190, 16], [150, 226, 19], [210, 226, 20], [242, 192, 20], [248, 156, 16], [254, 128, 9]) + st(SKLAPP, INK, 19) + st(SKLAPP, F.sol, 9);

const flak = (x, y, w, h) => sh(`M${x} ${y} H${x + w} L${x + w + 16} ${y + h * .45} L${x + w - 10} ${y + h} H${x + 12} L${x - 14} ${y + h * .45}Z`, VIT) + fl(`M${x - 8} ${y + h * .5} H${x + w + 10} L${x + w - 12} ${y + h - 4} H${x + 14}Z`, F.is) + st(`M${x - 14} ${y + h * .45} H${x + w + 16}`, INK, 5);
const SALU = inre(D142.salunge), SALUNGEN = SALU.slice(SALU.indexOf('<path d="M62 206'));
const salungen_pa_isen = tavla('o22si', himmel() + fl('M-4 128 H304 V304 H-4Z', F.sjo) + st('M-4 128 H304', INK, 7) + flak(8, 104, 54, 34) + flak(246, 108, 70, 32) + flak(34, 208, 236, 66) + vag(16, 178) + vag(248, 180, F.is, 1) + vag(120, 290) + at(8, 6, .94, SALUNGEN));

const VALEN = D30.val.slice(D30.val.indexOf('<path d="M44 132')).replace(/<\/g>$/, '');
const valen_simmar = tavla('o22va', himmel(VIT) + fl(yta(50) + 'V304 H-4Z', F.is) + st(yta(50), INK, 7) + at(14, 34, .88, VALEN) + kula([[272, 100, 9], [258, 78, 6], [280, 76, 4]], VIT, 5) + st('M16 194 Q28 214 26 232 M36 206 Q44 222 42 240', F.sjo, 7) + ['M34 312 C26 294 44 284 36 266', 'M256 312 C250 298 264 290 258 278', 'M276 312 C268 288 288 278 280 256'].map((d) => ror(d, F.tall, 8)).join(''));

const KOALA = fran(D54.koala, '<path d="M84 200'), KH = del(D54.koala, '122 108');
const koalan_med_unge = at(14, 0, 1, sh('M200 6 C208 90 202 200 192 294 H280 C270 210 272 90 282 6Z', F.bark) + st('M254 40 V96 M228 236 V272 M256 180 V224', INK, 6))
  + hel(F.gra, slang([[78, 208, 22], [84, 238, 24]]), rund(84, 240, 24)) + at(24, 22, .92, KOALA.replace(/<g transform="translate\((196 34|200 44)[\s\S]*$/, '')) + ror('M82 214 C102 208 120 212 130 222', F.gra, 13) + ror('M84 252 C104 260 118 258 128 250', F.gra, 13) + st('M130 216 L138 220 M128 228 L136 230', INK, 5) + at(64, 204, .52, linje(KH, 1.5), -8) + lov(212, 40, 190, 1.1) + lov(218, 52, 150, .9);

const ROO = inre(D54.kanguru), rkropp = till(ROO, '<path d="M172 176 L164 152'), rhuv = at(186, 72, 1, del(D54.kanguru, '186 72'));
const roo = (c) => linje(ror('M190 138 C214 158 232 158 248 150', F.tra, 14) + ci(258, 146, 22, c) + hel(F.tra, slang([[120, 222, 28], [94, 242, 17], [82, 226, 11], [80, 204, 6]])) + rkropp.slice(rkropp.indexOf('<path', rkropp.indexOf('<path', 5) + 5)) + rhuv + ror('M164 142 C166 178 194 194 212 186', F.tra, 14) + ci(222, 182, 22, c) + st('M206 176 Q208 194 222 196', INK, 5), 1.25);
const kangurun_boxas = golvet + at(-40, 92, .7, roo(F.rod)) + K.spegla(at(-40, 92, .7, roo(F.sjo))) + streck('M150 166 V150 M134 168 L126 156 M166 168 L174 156');

const rund2 = (p) => hel(INK, slang(p), ...[p[0], p.at(-1)].map((q) => rund(...q)));               // a black limb, round at both ends
// hugs the trunk: every limb whole, from the body round the trunk; the far paws come out on the other side
const pandan_klattrar = fl('M8 276 Q80 264 160 266 Q230 264 292 272 V280 Q292 292 280 292 H20 Q8 292 8 280Z', F.blad) + st('M8 276 Q80 264 160 266 Q230 264 292 272', INK, 7)
  + rund2([[226, 88, 11], [258, 84, 13]]) + rund2([[226, 172, 11], [258, 168, 13]]) + sh('M196 26 C200 90 198 190 184 280 Q222 272 262 280 C250 190 248 90 253 26Z', F.bark) + st('M222 24 V52 M236 150 V170 M212 212 V240 M234 226 V254', F.brun, 7) + sh('M192 46 C172 42 174 16 192 16 C202 2 228 2 238 12 C252 2 274 4 278 16 C298 20 296 46 278 48 C270 60 250 60 240 50 C228 62 202 60 192 46Z', F.tall)
  + at(10, 4, .9, ci(42, 206, 15, VIT) + hel(VIT, slang([[100, 206, 52], [116, 170, 47], [132, 140, 38]]), rund(100, 206, 52), rund(132, 140, 38)) + rund2([[98, 218, 30], [158, 238, 23], [214, 212, 17]]) + rund2([[126, 150, 26], [170, 158, 20], [218, 126, 16]]) + klor(222, 210, -20, F.gra) + klor(226, 124, -20, F.gra)
  + at(108, 88, .92, del(D54.panda, '150 98'), 6)) + streck('M62 246 V260 M94 250 V262 M126 248 V260');

const krokodilen_sover = tavla('o22kk', himmel(F.natt) + K.mane(236, 66, 1.2) + prick([[40, 50], [96, 88], [150, 40], [30, 118], [276, 134]], VIT, 4.5) + fl('M-4 178 H304 V304 H-4Z', F.sjo) + st('M-4 178 H304', INK, 7) + sh('M-10 236 C60 210 220 210 310 232 V312 H-10Z', F.ljus) + vag(20, 202) + vag(252, 200)
  + at(4, 4, .97, sh('M44 196 L50 168 L70 178 L82 150 L102 168 L116 144 L134 166 L148 150 L164 180Z', F.tall) + hel(F.blad, 'M10 264 C30 250 36 204 76 186 C110 170 150 170 172 180 C176 164 206 162 212 184 C232 194 252 204 272 206 C296 210 296 246 272 250 C222 258 112 262 84 260 C56 254 32 270 10 264Z', slang([[74, 236, 19], [52, 262, 14], [74, 274, 12]]), rund(75, 274, 13), slang([[164, 240, 18], [152, 264, 14], [176, 274, 12]]), rund(177, 274, 13))
  + st('M178 196 Q194 210 210 196', INK, 8) + st('M196 232 Q236 236 284 228', INK, 6) + st('M262 214 Q268 208 274 214', INK, 5) + rosig(182, 218) + st('M84 206 q12 14 24 0 q12 14 24 0 M96 228 q12 14 24 0 q12 14 24 0', INK, 5)));

const skoldpaddan_simmar = tavla('o22sk2', himmel(F.sjo) + vag(28, 60) + vag(214, 270) + vag(32, 150) + vag(230, 62, F.is, 1) + st('M46 222 Q62 236 74 254 M24 238 Q42 254 52 274', F.is, 8) + at(154, 152, .98, sh('M-10 92 L0 122 L10 92Z', F.blad) + sh('M-62 -46 C-92 -66 -124 -54 -138 -16 C-138 -4 -128 -2 -120 -10 C-104 -22 -84 -14 -64 0Z M62 -46 C92 -66 124 -54 138 -16 C138 -4 128 -2 120 -10 C104 -22 84 -14 64 0Z', F.blad) + sh('M-48 58 C-72 66 -84 88 -80 110 C-70 116 -46 104 -30 84Z M48 58 C72 66 84 88 80 110 C70 116 46 104 30 84Z', F.blad)
  + hel(F.blad, 'M-26 -70 C-34 -100 -36 -138 0 -138 C36 -138 34 -100 26 -70Z') + sh('M0 -86 C46 -86 74 -44 74 4 C74 58 40 98 0 98 C-40 98 -74 58 -74 4 C-74 -44 -46 -86 0 -86Z', F.tall) + st('M-24 -38 H24 L42 2 L24 44 H-24 L-42 2Z M-24 -38 L-38 -66 M24 -38 L38 -66 M42 2 H72 M-42 2 H-72 M24 44 L40 78 M-24 44 L-40 78', INK, 6) + prick([[-104, -36, 6], [-88, -24, 5], [104, -36, 6], [88, -24, 5], [-62, 88, 5], [62, 88, 5]], F.tall) + vitoga(-17, -114, .72) + vitoga(17, -114, .72) + st('M-8 -98 Q0 -92 8 -98', INK, 5), 42));

const alben = (p) => hel(F.brun, slang(p.slice(0, 2))) + hel(F.brun, slang(p.slice(1))) + hov(p, INK, 14);
const algen_simmar = tavla('o22al', himmel() + K.gran(30, 116, .6) + K.gran(276, 116, .6) + mark(112, F.blad, 8) + fl('M-4 136 H304 V304 H-4Z', F.sjo) + st('M-4 136 H304', INK, 7) + at(18, 6, .98, alben([[92, 194, 14], [112, 234, 10], [146, 246, 8]]) + alben([[176, 192, 14], [160, 236, 10], [130, 258, 8]]) + sh('M46 160 Q28 164 30 184 Q44 184 54 174Z', F.brun) + hel(F.brun, 'M40 180 C34 148 60 134 94 134 C122 112 170 106 198 136 C222 170 204 210 164 214 C110 218 48 218 40 180Z') + alben([[70, 194, 15], [48, 234, 11], [14, 246, 9]]) + alben([[190, 190, 15], [224, 222, 11], [240, 256, 9]]) + fl(rund(76, 184, 18) + ' ' + rund(182, 182, 18), F.brun))
  + fl(yta(182) + 'V304 H-4Z', F.sjo, .28) + st(yta(182), INK, 7) + at(182, 112, .8, del(D30.alg, '172 112')) + st('M244 206 Q264 214 280 232 M256 196 H284 M20 206 H44', F.is, 7));

const renflocken = tavla('o22re', himmel() + mark(118, VIT, 8) + flock(inre(D55.ren_djur).replace(/^<path[^>]*>/, ''), [[156, 26, .4], [82, 22, .4], [4, 26, .4], [140, 124, .54], [-8, 128, .54]], .5, 1.15) + st('M124 286 H160 M262 290 H286', F.is, 7));

// ---- the forest, the river and the cliff
const jordhal = (c) => sh('M8 220 H170 C172 262 190 278 226 278 C258 278 272 262 274 220 H292 V276 Q292 292 276 292 H24 Q8 292 8 276Z', c) + fl('M12 224 H166 L167 234 H12Z M278 224 H288 V234 H277Z', F.blad) + st('M8 220 H170 M274 220 H292', INK, 8) + sh('M4 220 Q14 168 44 172 Q74 178 84 220Z', c);
// from the side, the striped head down in the hole, the earth flying back onto the heap
const gravlingen_graver = jordhal(F.bark) + kula([[40, 262, 6], [92, 270, 6], [140, 254, 5]], F.brun, 0) + sh('M42 118 C20 104 10 112 10 126 C22 138 36 140 50 136Z', F.stal)
  + rund2([[108, 156, 17], [118, 206, 11]]) + rund2([[184, 160, 16], [212, 206, 13], [240, 250, 11]]) + hel(F.gra, slang([[78, 132, 42], [122, 126, 44], [174, 142, 36]]), rund(78, 132, 42), rund(174, 142, 36))
  + rund2([[72, 154, 24], [58, 188, 15], [68, 208, 11]]) + st('M64 104 l10 14 M98 96 l10 14 M130 100 l10 14 M82 130 l10 14 M118 130 l10 14', INK, 5) + rund2([[160, 160, 20], [172, 210, 15], [198, 252, 13]]) + klor(200, 253, 62, VIT)
  + at(200, 138, .94, ci(-10, -34, 13, INK, 6) + ci(-10, -36, 5, VIT, 0) + hel(VIT, 'M-36 -22 C-26 -44 10 -46 40 -30 C66 -16 92 2 100 10 C106 22 96 32 84 30 C52 32 -4 40 -28 22 C-42 10 -42 -8 -36 -22Z') + fl('M-26 -33 C0 -34 48 -14 88 8 L82 20 C44 14 -4 6 -38 -4Z', INK) + vitoga(22, -4, .8) + el(98, 18, 11, 9, INK, 0) + st('M58 28 Q72 24 82 28', INK, 5), 34)
  + kula([[32, 164, 9], [19, 84, 8], [40, 72, 10], [70, 52, 9], [30, 40, 7], [104, 36, 8], [68, 22, 7], [138, 46, 7]], F.bark) + streck('M176 82 Q162 64 142 68 M200 66 Q176 36 142 26');

const UTT = D54.utter;
const uttern_leker = at(0, 14, .98, hel(F.brun, 'M96 150 C140 120 200 136 232 158 C262 170 280 150 288 128 C300 170 280 206 240 212 C190 226 130 226 98 206Z') + fl('M108 162 C146 136 196 146 224 170 C190 196 140 202 106 192Z', F.ljus) + sh('M206 158 C202 132 212 114 226 114 C240 122 236 146 230 164Z M236 172 C236 146 246 130 260 132 C272 142 264 164 256 178Z', F.brun, 7)
  + at(82, 116, 1, del(UTT, '82 116').replace(/<path d="M-14 32 Q[^>]*>/, sh('M-18 32 H18 Q16 50 0 50 Q-16 50 -18 32Z', MUN, 5))) + ror('M150 178 C146 146 146 124 152 104', F.brun, 15) + ror('M188 180 C196 150 198 128 192 106', F.brun, 15) + ci(152, 100, 10, F.brun, 7) + ci(192, 100, 10, F.brun, 7)
  + sh('M16 210' + ' q22 -20 44.7 0'.repeat(6) + ' V268 Q284 284 268 284 H32 Q16 284 16 268Z', F.sjo) + st('M36 250 q14 -12 28 0 q14 -12 28 0 M150 256 q14 -12 28 0 q14 -12 28 0', F.is, 7)) + K.boll(172, 54, 34) + streck('M124 34 Q116 52 122 70 M220 34 Q228 52 222 70') + blott([[250, 74, 1], [274, 110, .9], [30, 40, .9]]);

const strutben = (d, x) => ror(d, F.ros, 7) + st(`M${x - 6} 276 H${x + 26}`, INK, 20) + st(`M${x - 6} 276 H${x + 26}`, F.ros, 7);
const strutsen_gommer_sig = golvet + at(12, 6, .96, strutben('M92 150 L84 214 L94 272', 94) + strutben('M132 150 L140 214 L132 272', 132) + sh(ull(24, 98, 19, 24, 8, 13), VIT) + hel(F.ros, slang([[126, 128, 16], [178, 112, 13], [204, 128, 11], [218, 160, 11]])) + sh(ull(100, 118, 68, 48, 12, 22), INK) + sh('M140 100 C118 78 78 74 48 92 Q56 98 62 98 Q50 106 46 116 Q58 120 66 116 Q58 126 58 134 Q92 148 124 134 Q144 122 140 100Z', INK).replace(`stroke="${INK}"`, `stroke="${F.gra}"`).replace('stroke-width="8"', 'stroke-width="6"'))
  + sh('M176 282 C150 276 152 240 174 236 C156 212 170 182 194 184 C196 156 226 148 240 164 C262 152 284 170 278 192 C300 204 298 236 282 242 C298 262 288 282 270 282Z', F.tall) + st('M182 216 q9 10 18 0 M252 196 q9 10 18 0 M196 262 q9 10 18 0 M250 250 q9 10 18 0', F.blad, 7) + streck('M170 172 L160 162 M284 154 L292 144');

const ornvik = 'M116 116 C92 128 80 164 88 214 L104 200 L112 216 L126 178Z';
const ornen_i_boet = tavla('o22or', himmel() + K.moln(48, 54, .6) + K.moln(262, 132, .45) + sh('M-10 312 V300 L30 270 L44 214 H256 L268 262 L312 288 V312Z', F.gra) + st('M66 250 L84 276 M230 244 L214 274 M150 246 V282', INK, 6)
  + at(12, -8, .92, inre(D30.orn).replace(/<path d="M(128|172) 212 V232[^>]*>/g, '').replace(/^.*?(?=<path d="M150 98 C186)/, '') + sh(ornvik, F.brun) + K.spegla(sh(ornvik, F.brun))) + at(150, 196, 1.06, at(-145, -254, 1, sh('M34 232 Q90 246 146 240 Q202 246 254 230 C260 260 246 278 226 278 H64 C42 278 28 260 34 232Z', F.bark) + st('M36 240 L14 226 M250 238 L274 222 M48 268 L24 278 M242 268 L266 278 M90 236 L74 222 M208 236 L226 222', INK, 7) + st('M52 250 L98 266 M80 246 L60 268 M112 250 L152 268 M146 248 L120 268 M170 248 L210 266 M206 246 L182 268 M230 248 L242 264', F.brun, 7) + st('M70 260 L110 254 M150 258 L192 252', F.ljus, 6))));

const alla = { elefanten_dricker, giraffen_gar, lejonet_springer, tigern_badar, tigern_ryter, zebraflocken, aporna_leker, bjornmamman_med_ungar, pingvinerna_star_tillsammans, pingvinen_simmar, pingvinen_med_unge, salen_klappar, salungen_pa_isen, valen_simmar, koalan_med_unge, kangurun_boxas, pandan_klattrar, krokodilen_sover, skoldpaddan_simmar, algen_simmar, renflocken, gravlingen_graver, uttern_leker, strutsen_gommer_sig, ornen_i_boet };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { aporna_leker: [2, 15, 0.949], elefanten_dricker: [7, -3, 0.953], kangurun_boxas: [6, -34, 0.962], koalan_med_unge: [4, 6, 0.962], strutsen_gommer_sig: [-3, -23, 0.989], tigern_ryter: [14, -7, 0.949] };
export const B = lagg(alla, plats);
