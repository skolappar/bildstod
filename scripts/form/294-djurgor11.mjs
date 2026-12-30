// Sentences about what the animals do, the wild ones once more: the animal of the bank, caught in the middle of what it does.
// The heads and the legs are those of 208, 253, 254, 269 and 270 (copied, they are not exported there).
import * as K from './kit.mjs';
import { hel, lem, oga, ogon, rosig, kind, nos, djur, slang, rund, ull, gras, lov } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D205 } from './205-djur11.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, prick, kula, streck } from './207-djurgor1.mjs';
import { del, hov, himmel, vag, plask, blott, grasplan, lagg } from './237-djurgor3.mjs';
import { inre, fran } from './269-djurgor8.mjs';
import { prickar } from './252-djurgor5.mjs';
import { grisP } from './293-djurgor10.mjs';
const { F, INK, st, sh, fl, el, ci, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);
const ben = (c, p) => hel(c, slang(p), rund(p.at(-1)[0], p.at(-1)[1], p.at(-1)[2] + 1.5));
const apfot = (x, y) => sh(`M${x - 21} ${y} Q${x - 27} ${y - 20} ${x - 5} ${y - 22} H${x + 9} Q${x + 25} ${y - 18} ${x + 21} ${y}Z`, F.ljus, 7);
const ravhuvud = del(D30.rav, '196 112');
const ravunge = del(del(D205.ravunge, '86 84'), '180 126');
const ravsvans = (x, y, r, s = .62) => at(x, y, s, sh('M0 0 C-44 -10 -58 -50 -34 -96 C-10 -78 14 -46 14 -10Z', F.rav) + fl('M-33 -90 C-20 -80 -8 -66 0 -52 L-14 -58 L-24 -48 L-36 -58 L-46 -52 C-46 -66 -42 -78 -33 -90Z', VIT) + st('M-48 -50 L-36 -58 L-24 -48 L-14 -58 L0 -51', INK, 6), r);
const rben = (p) => { const [[a, b, c], [x, y, z]] = p.slice(-2); return hel(F.rav, slang(p)) + fl(slang([[(a + x) / 2, (b + y) / 2, (c + z) / 2 - 1], [x, y, z]]) + ' ' + rund(x, y, z + 2), INK); };
const bjornhuvud = del(D7.bjorn, '190 104');
const klon = (x, y, r) => at(x, y, 1, st('M8 -10 L18 -13 M10 0 H21 M8 10 L18 13', INK, 7), r);
const EB = [98, 178].map((x) => hel(F.gra, lem(x, 190, 38, 264))).join('') + hel(F.gra, 'M34 168 C32 116 74 98 122 100 C174 102 214 120 214 172 C214 216 180 226 124 226 C70 226 36 216 34 168Z', lem(48, 180, 44, 266), lem(144, 180, 44, 266)) + st('M58 262 q6 -8 12 0 q6 -8 12 0 M154 262 q6 -8 12 0 q6 -8 12 0', INK, 5);
const EORA = sh('M184 66 C160 30 100 40 96 92 C94 134 124 164 152 148 C180 134 194 100 184 66Z', F.gra) + fl('M170 74 C152 54 116 62 114 94 C114 122 134 142 150 132 C168 122 178 96 170 74Z', F.rosa), EHUV = 'M144 96 C144 52 176 32 210 34 C246 36 268 62 266 98 C264 134 244 152 222 152 C180 158 144 136 144 96Z';
const elefantunge = del(D205.elefantunge, '72 82');
const notten = (x, y, r = 0, s = 1) => at(x, y, s, sh('M-16 -4 C-18 14 -8 24 0 30 C8 24 18 14 16 -4Z', F.ljus, 7) + sh('M-20 -4 C-20 -24 20 -24 20 -4 Q0 4 -20 -4Z', F.brun, 7) + st('M0 -20 V-27', INK, 7), r);
const MAN = 'M0 -80 ' + Array.from({ length: 13 }, (_, i) => { const v = (i + 1) / 13 * Math.PI * 2 - Math.PI / 2; return `A24 24 0 0 1 ${(Math.cos(v) * 84).toFixed(1)} ${(Math.sin(v) * 80).toFixed(1)}`; }).join(' ') + 'Z';
const salladsblad = (x, y, s, r) => at(x, y, s, sh('M0 0 C-10 -16 -22 -14 -26 -30 C-40 -36 -34 -52 -42 -62 C-50 -78 -36 -88 -40 -104 C-30 -116 -20 -112 -12 -126 C0 -134 10 -128 18 -120 C32 -118 32 -104 40 -96 C48 -84 38 -74 42 -60 C40 -46 28 -44 26 -30 C22 -14 10 -16 0 0Z', F.blad) + st('M0 -4 V-104 M0 -36 L-20 -54 M0 -36 L20 -54 M0 -66 L-20 -84 M0 -66 L20 -84', F.tall, 7), r);
const tigerhuvud = del(D7.tiger, '190 104');
const ugglahuvud = fran(D30.uggla, '<ellipse cx="110" cy="100"').split('<path d="M112 246')[0];

const ekorren_ater_en_not = golvet + at(-4, 10, .98, D30.ekorre.replace(/<g transform="translate\(15 4\) scale\(1\)[^>]*>/, '<g>').split('<path d="M182 210')[0] + '</g>') + notten(172, 196, 186, 1.5) + ror('M136 202 Q132 224 150 222', F.bark, 13) + ror('M222 204 Q214 224 196 220', F.bark, 11)
  + sh('M232 270 Q236 254 252 258 L262 272 Q246 280 232 270Z M34 268 Q42 254 56 262 L58 274 Q44 280 34 268Z', F.brun, 6) + kula([[222, 236, 5], [118, 268, 5], [240, 214, 4]], F.ljus, 5);

// The cubs are grey fox cubs with the pale muzzle of the bank's wolf
const varghuvud = ravunge.replaceAll(F.rav, F.gra), vben = (p) => hel(F.gra, slang(p), rund(p.at(-1)[0], p.at(-1)[1], p.at(-1)[2] + 1.5));
const vargsvans = (x, y, r, s = .8) => at(x, y, s, sh('M0 0 C-44 -10 -58 -50 -34 -96 C-10 -78 14 -46 14 -10Z', F.gra) + fl('M-33 -90 C-20 -80 -8 -66 0 -52 L-14 -58 L-24 -48 L-36 -58 L-46 -52 C-46 -66 -42 -78 -33 -90Z', F.stal), r);
const vargungarna_leker = grasplan(262) + vargsvans(48, 150, -8) + vben([[88, 172, 19], [100, 220, 13], [92, 260, 11]]) + hel(F.gra, slang([[72, 156, 33], [108, 148, 33], [142, 142, 30]]), rund(72, 156, 33), rund(142, 142, 30), slang([[62, 168, 24], [42, 216, 15], [48, 262, 12]]), rund(48, 262, 13))
  + vargsvans(168, 252, -78, .6) + vben([[186, 232, 16], [164, 214, 12], [146, 232, 11]]) + hel(F.gra, slang([[178, 240, 26], [208, 238, 29], [234, 228, 27]]), rund(178, 240, 26), rund(234, 228, 27)) + fl('M176 222 Q200 212 226 212 Q224 232 200 234 Q180 236 176 222Z', F.stal) + vben([[214, 224, 14], [190, 198, 11], [192, 178, 10]])
  + at(242, 210, .66, varghuvud, 40) + at(150, 96, .74, varghuvud, 14) + vben([[132, 156, 17], [170, 178, 12], [204, 182, 11]]) + streck('M20 88 Q28 72 42 66 M232 128 Q244 134 250 146');

const lejonet_gaspar = golvet + at(-10, 30, .9, djur(F.sol, { bak: ror('M50 168 C14 172 12 130 28 112', F.sol, 11) + sh('M22 118 Q6 92 30 72 Q52 94 38 120Z', F.bark), hx: 184, hy: 102,
  h: at(0, 0, 1.12, sh(MAN, F.bark) + ci(-48, -50, 17, F.sol) + ci(48, -50, 17, F.sol) + hel(F.sol, rund(0, -4, 60), 'M-50 10 C-54 60 -34 82 0 82 C34 82 54 60 50 10Z') + st('M-44 -28 Q-30 -14 -14 -24 M44 -28 Q30 -14 14 -24', INK, 8) + sh('M-13 -16 H13 L0 -3Z', INK, 4)
    + sh('M-36 10 Q-18 -4 0 3 Q18 -4 36 10 C44 46 28 72 0 72 C-28 72 -44 46 -36 10Z', MUN, 7) + fl('M-23 62 C-24 34 24 34 23 62 Q12 69 0 69 Q-12 69 -23 62Z', F.ros) + sh('M-29 5 L-22 26 L-13 3Z M29 5 L22 26 L13 3Z', VIT, 4) + rosig(-46, 6) + rosig(46, 6)) }));

const kben = (p, f = F.tra) => hel(f, slang(p), rund(p.at(-1)[0] + 3, p.at(-1)[1], p.at(-1)[2] + 3));
const kamelen_gar_i_oknen = tavla('oken11', himmel(F.is) + ci(48, 52, 26, F.sol, 7) + fl('M-4 178 Q60 130 130 164 Q210 116 304 160 V304 H-4Z', F.gradde) + st('M-4 178 Q60 130 130 164 Q210 116 304 160', INK, 7) + fl('M-4 236 Q90 214 160 232 T304 226 V304 H-4Z', F.sol) + st('M-4 236 Q90 214 160 232 T304 226', INK, 7) + st('M36 282 Q56 274 76 282 M214 284 Q236 276 258 284', F.rav, 6)
  + at(8, 6, .94, ror('M40 170 Q22 178 26 206', F.tra, 7) + kben([[94, 200, 16], [116, 232, 11], [108, 264, 10]]) + kben([[170, 200, 15], [160, 234, 11], [136, 260, 10]])
    + hel(F.tra, 'M36 184 C34 152 48 146 56 128 C64 88 98 84 106 120 C110 138 118 138 122 120 C130 84 166 86 172 126 C176 148 192 160 194 186 C194 212 160 220 118 220 C72 220 38 214 36 184Z', slang([[176, 186, 20], [208, 192, 19], [226, 164, 16], [226, 120, 15], [226, 84, 15]]), slang([[62, 196, 20], [58, 234, 12], [32, 264, 10]]), rund(35, 264, 13), slang([[164, 196, 19], [184, 232, 12], [204, 266, 10]]), rund(207, 266, 13)) + fran(D30.kamel, '<path d="M58 122')));

const apansikte = del(D7.apa, '150 92');
const apan_kliar_sig = golvet + at(4, 14, .95, ror('M88 246 C34 258 18 212 38 190 C56 172 76 192 60 206', F.brun, 12) + hel(F.brun, 'M92 214 C92 176 116 160 150 160 C184 160 208 176 208 214 C208 254 188 268 150 268 C112 268 92 254 92 214Z') + el(150, 222, 34, 36, F.ljus, 0) + ror('M96 244 C84 220 116 212 118 256', F.brun, 22) + ror('M204 244 C216 220 184 212 182 256', F.brun, 22) + apfot(115, 282) + apfot(185, 282)
  + at(150, 100, 1.04, apansikte) + ror('M196 184 C250 176 262 88 214 48', F.brun, 19) + st('M210 44 L190 50 M212 40 L194 34 M218 38 L208 22', INK, 17) + st('M210 44 L190 50 M212 40 L194 34 M218 38 L208 22', F.ljus, 7) + ci(218, 46, 13, F.ljus, 0)
  + ror('M106 184 C64 192 62 230 98 226', F.brun, 19) + ci(104, 224, 14, F.ljus, 7)) + streck('M172 40 Q164 48 164 58 M182 24 Q170 26 162 34 M250 52 Q258 62 260 74');

// The fan on its way out: each feather by itself, the outermost still low
const pafageln_breder_ut_fjadrarna = (() => { const V = [-104, -82, -61, -40, -20, 0, 20, 40, 61, 82, 104], f = V.map((v) => at(150, 190, 1, sh('M-7 0 L-11 -110 H11 L7 0Z', F.tall, 7) + sh('M0 -176 C30 -170 32 -128 14 -106 Q0 -96 -14 -106 C-32 -128 -30 -170 0 -176Z', F.tall, 7) + el(0, -136, 15, 21, F.sol, 0) + el(0, -132, 9.5, 13, F.sjo, 0) + el(0, -129, 5, 7, F.natt, 0), v));
  return golv(300, 60, 240) + [0, 10, 1, 9, 2, 8, 3, 7, 4, 6, 5].map((i) => f[i]).join('') + st('M-22 192 Q-30 210 -26 230 M322 192 Q330 210 326 230', INK, 7) + at(-15, -4, 1.1, D54.pafagel.slice(D54.pafagel.lastIndexOf('</g>') + 4)); })();

const skoldpaddan_ater_sallad = golv(252) + at(-8, 24, .84, inre(D7.skoldpadda).replace('<path d="M252 152 Q264 156 272 146"', '<path d="M236 166 Q252 172 268 162"')) + salladsblad(268, 254, .92, -10) + kula([[206, 240, 5], [220, 226, 4.5], [194, 228, 4]], F.blad, 5);

const masken_tittar_upp_ur_jorden = sh('M8 206 H292 V276 Q292 292 276 292 H24 Q8 292 8 276Z', F.brun) + sh('M8 206 Q8 190 24 190 H276 Q292 190 292 206 V214 H8Z', F.blad, 7) + gras([[34, 188], [262, 188]]) + kula([[40, 246, 10], [254, 238, 11], [228, 272, 7], [74, 272, 7]], F.bark, 5)
  + sh('M112 200 H186 C184 236 196 262 190 296 H110 C116 262 106 236 112 200Z', INK, 4) + (() => { const k = [[156, 288, 26], [146, 240, 26], [150, 190, 27], [152, 140, 29], [160, 86, 33]]; return hel(F.ros, slang(k), rund(160, 86, 33)); })()
  + sh('M122 156 Q152 172 182 156 L184 118 Q152 134 122 118Z', F.rosa, 7) + st('M122 202 Q148 214 178 200 M118 236 Q146 248 174 234 M126 270 Q152 282 178 270', INK, 5) + oga(152, 78, 1.25) + oga(182, 80, 1.15) + rosig(142, 100) + st('M160 100 Q170 110 182 100', INK, 7)
  + sh('M70 206 Q74 182 96 188 Q108 178 120 196 Q122 210 112 214 H76Z M182 196 Q194 178 206 188 Q230 182 234 206 L226 214 H190 Q180 208 182 196Z', F.brun, 7) + kula([[92, 158, 7], [218, 156, 6]], F.brun, 6);

const biet_sitter_pa_blomman = ror('M150 250 V292', F.blad, 11) + sh('M154 290 C166 262 196 254 226 262 C218 286 188 298 154 290Z M146 290 C134 262 104 254 74 262 C82 286 112 298 146 290Z', F.blad, 7)
  + [[60, 212, -20], [240, 212, 20], [96, 238, 24], [204, 238, -24], [150, 248, 0]].map(([x, y, r]) => el(x, y, 42, 25, F.ros, 8, r)).join('') + el(150, 212, 72, 27, F.sol) + prick([[92, 214], [208, 214], [104, 226], [196, 224], [150, 230], [128, 230], [174, 229]], F.orange, 5)
  + st('M118 182 L106 208 M146 190 L144 214 M174 188 L180 212', INK, 9) + zoom(24, 14, .84, inre(D30.bi)) + kula([[104, 206, 8], [143, 214, 9], [182, 212, 8]], F.sol, 6);

const nyckelpigan_flyger = prickar(6, [10, 246], [52, 288], [96, 240]) + at(20, -10, .96, at(150, 150, 1, at(-150, -150, 1, st('M124 40 C118 24 104 16 92 20 M176 40 C182 24 196 16 208 20', INK, 7) + ci(90, 21, 7, INK, 0) + ci(210, 21, 7, INK, 0)
  + sh('M140 128 C110 150 60 190 50 236 C54 262 92 262 112 236 C130 212 146 170 146 134Z M160 128 C190 150 240 190 250 236 C246 262 208 262 188 236 C170 212 154 170 154 134Z', F.is) + st('M132 154 C104 184 86 210 80 238 M168 154 C196 184 214 210 220 238', INK, 5) + sh('M150 116 C184 116 194 150 190 184 C186 222 168 244 150 244 C132 244 114 222 110 184 C106 150 116 116 150 116Z', F.brun) + st('M116 160 H184 M114 186 H186 M122 212 H178', INK, 6)
  + sh('M142 118 C104 82 34 86 -2 134 C-6 176 34 200 76 190 C112 180 138 154 146 128Z M158 118 C196 82 266 86 302 134 C306 176 266 200 224 190 C188 180 162 154 154 128Z', F.rod) + [[90, 120, 15], [42, 134, 16], [76, 162, 13]].map(([x, y, q]) => ci(x, y, q, INK, 0) + ci(300 - x, y, q, INK, 0)).join('')
  + sh('M150 32 C196 32 222 58 222 96 C222 132 190 146 150 146 C110 146 78 132 78 96 C78 58 104 32 150 32Z', F.brun) + ci(122, 78, 21, VIT, 0) + ci(178, 78, 21, VIT, 0) + oga(124, 79, 1.1) + oga(176, 79, 1.1) + kind(150, 104, 44) + st('M134 114 Q150 128 166 114', INK, 7)), 24));

const jordhal = (c) => sh('M8 220 H170 C172 262 190 278 226 278 C258 278 272 262 274 220 H292 V276 Q292 292 276 292 H24 Q8 292 8 276Z', c) + fl('M12 224 H166 L167 234 H12Z M278 224 H288 V234 H277Z', F.blad) + st('M8 220 H170 M274 220 H292', INK, 8) + sh('M4 220 Q14 176 42 180 Q68 184 78 220Z', c);
const raven_graver = jordhal(F.brun) + kula([[40, 262, 6], [92, 270, 6], [140, 254, 5]], F.bark, 0) + ravsvans(82, 124, -4, .84) + rben([[116, 160, 20], [130, 190, 13], [128, 212, 10]]) + rben([[186, 172, 17], [212, 210, 12], [226, 240, 10]])
  + hel(F.rav, slang([[106, 132, 38], [148, 146, 37], [182, 158, 34]]), rund(106, 132, 38), rund(182, 158, 34)) + rben([[96, 150, 22], [84, 184, 14], [94, 212, 10]]) + rben([[172, 176, 20], [184, 216, 14], [190, 250, 11]]) + fl(rund(98, 146, 20) + ' ' + rund(172, 170, 18), F.rav)
  + at(212, 118, .82, ravhuvud, 14) + kula([[50, 156, 11], [22, 130, 9], [30, 100, 7], [18, 160, 6]], F.brun) + streck('M150 240 L156 256 M234 256 L242 268');

// Four legs that stand on the grass, the snout down in the furrow it has dug
const vbben = (x, f) => hel(f, lem(x, 186, 24, 246)) + sh(`M${x} 236 H${x + 24} V250 Q${x + 24} 254 ${x + 20} 254 H${x + 4} Q${x} 254 ${x} 250Z`, INK, 5);
const vildsvinet_bokar = sh('M8 258 H196 Q206 286 236 286 Q268 286 274 258 H292 V284 Q292 296 280 296 H20 Q8 296 8 284Z', F.tra) + st('M10 259 H190 M278 259 H290', INK, 17) + st('M12 259 H188 M280 259 H288', F.blad, 6) + vbben(82, F.bark) + vbben(162, F.bark)
  + st('M36 150 Q10 150 14 178', INK, 10) + sh('M42 146 L40 116 L62 122 L68 94 L90 108 L100 82 L118 100 L132 76 L146 98 L164 82 L176 112Z', INK, 7) + hel(F.brun, 'M32 160 C28 118 66 98 118 96 C170 96 206 118 206 160 C206 200 172 212 122 212 C68 212 36 202 32 160Z') + vbben(42, F.brun) + vbben(122, F.brun) + fl(lem(46, 170, 16, 206) + lem(126, 170, 16, 206), F.brun) + st('M66 134 l8 18 M94 124 l8 18 M82 166 l8 18 M112 156 l8 18', INK, 6)
  + at(194, 168, 1.06, sh('M-48 -28 L-58 -56 L-34 -48 L-28 -76 L-10 -54Z', INK, 7) + sh('M-14 -46 C-26 -84 0 -100 12 -84 C22 -70 20 -54 10 -44Z', F.brun) + fl('M-6 -52 C-12 -74 2 -84 6 -76 C12 -68 10 -58 4 -50Z', F.tra) + grisP(F.brun, F.ros, '').replace(/^<path[^>]*>/, '') + oga(16, -22, 1.1) + rosig(-6, 10) + sh('M36 38 C30 20 36 8 48 0 C54 14 52 30 46 42Z', VIT, 5), 46)
  + sh('M206 268 Q212 250 226 262 Q240 252 252 262 Q266 254 268 268 Q266 284 236 284 Q210 284 206 268Z', F.tra, 7) + kula([[284, 206, 8], [276, 178, 7], [288, 154, 5]], F.tra);

const klase = (x, y, s = 1) => at(x, y, s, st('M0 -26 Q-4 -10 -16 0 M0 -26 Q4 -10 16 0 M0 -26 V12', INK, 6) + [[-17, 8], [17, 8], [0, 24]].map(([a, b]) => ci(a, b, 13, F.rod, 7) + ci(a - 4, b - 4, 3.5, VIT, 0)).join(''));
// One berry in the beak, the others in a bunch on the twig below it, away from the head
const fageln_ater_bar = ror('M8 268 C90 256 200 274 292 254', F.brun, 12) + ror('M214 262 Q250 250 262 212', F.brun, 8) + lov(264, 244, 14, .7) + lov(228, 252, 216, .85) + st('M262 212 L242 190 M262 212 L264 180 M262 212 L284 192', INK, 6) + [[240, 204], [282, 204], [250, 182], [274, 180], [261, 214]].map(([x, y]) => ci(x, y, 13, F.rod, 7) + ci(x - 4, y - 4, 3.5, VIT, 0)).join('')
  + at(-10, 47, .86, fran(D7.fagel, '<path d="M136 220 V250').replace(/<path d="M250 104 L288 118 L250 134Z"[^>]*>/, sh('M248 92 L290 98 L252 118Z M250 122 L288 138 L244 138Z', F.sol))) + ci(238, 148, 13, F.rod, 7) + ci(234, 144, 3.5, VIT, 0);

const barkstreck = 'M52 40 V96 M66 130 V170 M44 214 V262 M252 34 V78 M236 60 V84 M256 206 V250 M238 236 V270';
const uggleungen_tittar_ut = sh('M22 -4 C32 90 32 200 14 304 H286 C268 200 268 90 278 -4Z', F.bark) + st(barkstreck, INK, 6) + ci(150, 156, 104, F.tra) + ci(150, 156, 88, INK, 0)
  + sh('M98 104 L88 72 L124 84Z M202 104 L212 72 L176 84Z', F.stal, 7) + sh(ull(150, 164, 56, 64, 15, 17), F.stal) + at(150, 146, .92, at(-150, -112, 1, ugglahuvud)) + st('M130 202 q10 10 20 0 q10 10 20 0', INK, 6)
  + sh('M62 206 C78 236 112 246 150 246 C188 246 222 236 238 206 C246 250 210 266 150 266 C90 266 54 250 62 206Z', F.tra) + st('M112 232 V252 M126 234 V254 M174 234 V254 M188 232 V252', INK, 17) + st('M112 232 V252 M126 234 V254 M174 234 V254 M188 232 V252', F.rav, 6);

const jet = (d) => st(d, INK, 24) + st(d, F.is, 11);
const elefanten_sprutar_vatten_pa_ungen = golv(284, 8, 292) + el(222, 282, 66, 10, F.sjo, 7) + at(-14, 100, .68, ror('M42 150 C24 160 24 186 26 200', F.gra, 6) + EB + hel(F.gra, 'M144 96 C144 52 176 32 210 34 C246 36 268 62 266 98 C264 134 244 152 222 152 C180 158 144 136 144 96Z', slang([[238, 112, 26], [282, 96, 21], [304, 44, 17], [286, -14, 15], [306, -52, 14]])) + st('M296 84 L276 70 M314 40 L292 34 M302 0 L278 2', INK, 5) + oga(222, 88, 1.1) + rosig(206, 116) + EORA)
  + zoom(150, 170, .42, elefantunge) + jet('M200 62 C232 44 252 80 246 142') + blott([[222, 150, 1], [268, 148, 1], [246, 166, 1.1], [282, 180, .9], [272, 104, .9], [214, 100, .8]]);

const fjarilen_sitter_pa_blomman = [0, 45, 90, 135, 180, 225, 270, 315].map((v) => at(150, 150, 1, sh('M-14 -44 C-52 -80 -44 -138 0 -138 C44 -138 52 -80 14 -44Z', F.lila), v)).join('') + ci(150, 150, 52, F.sol) + at(150, 156, .74, at(-150, -160, 1, inre(D7.fjaril)));

const snigeln_ater_blad = golv(272) + at(-6, 52, .82, inre(D7.snigel).replace(/<path d="M224 192 Q236 204 248 192"[^>]*>/, '')) + sh('M190 212 Q206 206 222 212 Q220 230 206 230 Q192 228 190 212Z', MUN, 6)
  + sh('M286 274 C290 220 298 130 262 76 C236 92 220 128 218 164 A15 15 0 0 1 226 190 A14 14 0 0 1 222 214 A14 14 0 0 1 238 236 Q250 262 286 274Z', F.blad) + st('M278 262 C270 220 266 160 260 110 M267 168 L242 150 M271 212 L248 204', F.tall, 7) + kula([[196, 246, 5], [214, 256, 5], [234, 258, 4.5]], F.blad, 5);

const salen_dyker = tavla('sal11', himmel() + fl('M-4 66 Q30 54 64 66 T132 66 T200 66 T268 66 T336 66 V304 H-4Z', F.sjo) + st('M-4 66 Q30 54 64 66 T132 66 T200 66 T268 66 T336 66', INK, 7)
  + at(98, 52, .95, sh('M-6 26 C-22 10 -54 2 -58 -26 C-34 -34 -14 -24 -4 -8 C-6 -30 8 -46 30 -44 C36 -22 26 6 16 26Z', F.gra)) + plask(52, 74, .8) + plask(160, 74, .8)
  + at(0, 0, 1, sh('M176 152 C214 138 240 146 252 164 C234 184 204 186 176 180Z', F.gra) + hel(F.gra, slang([[104, 64, 14], [108, 96, 30], [126, 136, 42], [160, 178, 46], [190, 208, 46]]), rund(198, 214, 48)) + fl('M82 132 C96 176 126 214 166 236 C146 200 118 172 100 128Z', F.stal) + [[132, 112], [150, 132], [128, 142], [166, 150]].map(([x, y]) => el(x, y, 6, 5, F.stal, 0)).join('') + sh('M122 176 C104 200 78 210 56 204 C58 182 82 162 108 156Z', F.gra)
    + at(204, 218, 1, el(-15, 18, 20, 16, F.stal, 6) + el(15, 18, 20, 16, F.stal, 6) + ogon(0, -12, 29, 1.1) + at(0, 6, 1.25, nos(0, 0)) + st('M-30 16 L-54 12 M-30 24 L-52 30 M30 16 L54 12 M30 24 L52 30', INK, 5), -34)) + [[44, 142, 9], [30, 112, 7], [60, 116, 6], [266, 118, 8], [252, 92, 6]].map(([x, y, r]) => ci(x, y, r, F.is, 5)).join('') + vag(30, 262) + vag(120, 278));

// Beside its own body, not at the mouth: the banana upright between two hands, the lower half still in its peel, one long strip on its way down, one already on the ground
const apan_skalar_en_banan = golvet + sh('M226 282 C216 262 236 252 246 264 C254 250 282 254 288 282 Q256 270 226 282Z', F.sol, 7) + ror('M46 250 C10 250 8 214 24 204 C38 198 44 212 34 220', F.brun, 11) + ror('M126 188 Q196 214 264 202', F.brun, 17)
  + hel(F.brun, 'M36 216 C36 180 58 162 92 162 C126 162 148 180 148 216 C148 254 128 268 92 268 C56 268 36 254 36 216Z') + el(100, 222, 30, 34, F.ljus, 0) + ror('M42 246 C30 222 60 214 62 256', F.brun, 21) + ror('M142 246 C154 222 124 214 122 256', F.brun, 21) + apfot(60, 282) + apfot(126, 282)
  + at(92, 106, .85, apansikte.replace(/<path d="M-20 28 H20[^>]*>/, st('M-4 36 Q8 43 20 35', INK, 6.5)).replace(/cx="-27"/, 'cx="-18"').replace(/cx="-30.6"/, 'cx="-19"').replace(/cx="27"/, 'cx="36"').replace(/cx="23.4"/, 'cx="35"'), 5)
  + sh('M182 156 C176 104 184 58 202 38 Q214 28 226 38 C244 60 250 104 242 156Z', F.gradde) + st('M204 62 C198 90 198 116 200 136 M222 58 C228 88 228 112 226 134', F.ljus, 6)
  + sh('M182 134 C164 132 148 152 150 182 C166 166 178 166 190 174Z', F.sol) + sh('M178 134 C188 160 200 170 212 144 C224 170 236 160 246 134 C252 176 246 224 230 262 H196 C180 224 172 176 178 134Z', F.sol) + st('M212 150 V250', F.tra, 6) + K.rr(200, 258, 26, 16, 5, F.brun, 7)
  + sh('M246 130 C270 114 294 142 284 200 L260 202 C264 176 254 160 238 170Z', F.sol) + ci(270, 200, 14, F.ljus, 7)
  + ror('M50 188 C40 236 120 246 186 226', F.brun, 17) + ci(194, 224, 15, F.ljus, 7) + ror('M254 40 Q278 54 274 100 M260 87 L274 102 L285 83', F.blad, 8);

const bjornen_skrapar_mot_tradet = golvet + sh('M212 -10 C218 90 216 200 200 282 H290 V-10Z', F.bark).replace('M212 -10', 'M212 10').replace('V-10Z', 'V10Z') + st('M270 40 V84 M274 214 V262 M250 238 V268', INK, 6) + st('M226 116 L242 178 M242 110 L258 172 M258 106 L272 162', INK, 15) + st('M226 116 L242 178 M242 110 L258 172 M258 106 L272 162', F.gradde, 6)
  + ci(50, 214, 14, F.brun) + hel(F.brun, lem(122, 210, 40, 280)) + ben(F.brun, [[150, 150, 24], [186, 112, 19], [222, 82, 18]]) + klon(226, 80, -20) + hel(F.brun, slang([[100, 214, 48], [108, 176, 48], [124, 142, 42]]), rund(100, 214, 48), rund(124, 142, 42), lem(62, 210, 46, 280), slang([[142, 164, 26], [186, 178, 20], [222, 190, 17]]), rund(222, 190, 18)) + klon(226, 190, 10) + st('M72 272 V264 M84 274 V266 M96 272 V264', INK, 5)
  + at(104, 92, .98, bjornhuvud, -4) + sh('M196 232 l14 -6 l4 12 l-14 4Z M180 262 l14 -4 l2 12 l-14 2Z', F.tra, 5) + streck('M206 58 L198 40 M206 158 L200 144');

const tigern_dricker = golv(250, 8, 120) + sh('M112 262 C112 238 160 226 214 228 C268 230 292 242 292 262 C292 284 246 292 200 292 C152 292 112 284 112 262Z', F.sjo) + ror('M52 130 C14 134 12 86 36 72', F.orange, 15) + st('M18 116 L34 110 M18 92 L34 96', INK, 8)
  + ben(F.orange, [[96, 160, 22], [104, 200, 15], [100, 234, 14]]) + hel(F.orange, slang([[74, 120, 38], [118, 128, 38], [158, 144, 38], [190, 160, 32]]), rund(74, 120, 38), slang([[66, 136, 28], [44, 184, 18], [50, 232, 14]]), rund(53, 233, 16)) + ben(F.orange, [[150, 160, 24], [132, 200, 16], [136, 236, 14]]) + st('M70 84 Q80 102 76 122 M96 88 Q106 106 102 126 M122 94 Q132 112 126 132 M44 150 Q56 152 64 164 M36 184 H52 M124 190 H146', INK, 9)
  + at(206, 168, .92, sh('M-15 42 H15 V84 Q15 98 0 98 Q-15 98 -15 84Z', F.ros, 6) + st('M0 52 V76', INK, 5) + tigerhuvud, 0) + st('M172 256 Q206 268 240 256 M158 270 Q206 286 256 268', F.is, 7) + blott([[246, 244, .7], [168, 240, .7]]);

const grodan_sitter_pa_bladet = tavla('gro11', himmel(F.sjo) + vag(40, 40) + vag(230, 54) + vag(24, 276) + vag(256, 286) + vag(40, 130) + vag(266, 140) + sh('M150 178 C230 178 284 200 284 228 C284 258 224 276 150 276 C76 276 16 258 16 228 C16 200 70 178 150 178Z', F.tall) + st('M150 228 L262 214 M150 228 L250 254 M150 228 L40 212 M150 228 L52 254 M150 228 V270', F.blad, 6) + zoom(42, 32, .72, inre(D7.groda)));

// The torn sack: what the crow pulls out is a slice of bread, more hangs out of the hole
const krakkropp = fran(D30.kraka, '<path d="M66 176 L10 206');
const krakan_ater_ur_soppasen = golvet + at(124, 74, .74, sh('M122 78 C96 50 104 20 118 22 L134 36 L150 16 L166 36 L184 22 C198 22 204 50 178 78Z', F.natt) + sh('M120 76 H180 C226 96 272 156 270 228 Q268 282 228 282 H72 Q32 282 30 228 C28 156 74 96 120 76Z', F.natt) + st('M118 76 H182', INK, 24) + st('M118 76 H182', F.rod, 11)
    + sh('M50 130 L82 116 L96 130 L122 112 L126 142 L150 156 L130 176 L138 206 L108 200 L88 220 L74 198 L40 204Z', INK, 6) + st('M214 130 Q242 160 244 200', F.sjo, 8))
  + at(192, 172, 1, sh('M-36 -22 C-40 -42 -10 -44 0 -36 C12 -44 38 -40 34 -20 L32 24 Q32 32 24 32 H-24 Q-32 32 -32 24Z', F.bark, 7) + fl('M-25 -20 C-28 -32 -8 -32 0 -25 C10 -32 26 -30 23 -18 L22 22 H-22Z', F.gradde), 24) + kula([[166, 236, 5], [150, 262, 5], [178, 262, 4]], F.tra, 5)
  + ror('M62 226 V268 M92 226 V268', F.gra, 5) + st('M42 276 L62 268 L82 276 M74 276 L92 268 L114 276', INK, 15) + st('M42 276 L62 268 L82 276 M74 276 L92 268 L114 276', F.gra, 5) + at(80, 176, .68, at(-150, -170, 1, krakkropp), 12);

const myran_bar_ett_lov = golvet + sh('M40 98 C36 44 104 4 176 12 C222 16 262 38 278 26 C286 70 262 118 206 132 C144 146 60 148 40 98Z', F.blad) + st('M56 98 C120 88 200 74 258 46 M110 90 L92 60 M150 82 L136 42 M190 72 L182 36 M126 88 L134 122 M170 78 L182 112', F.tall, 7) + ror('M44 108 Q28 118 14 116', F.blad, 5)
  + at(0, 34, .92, inre(D7.myra).replace(/<path d="M208 100 Q194 56[^>]*>/, st('M206 100 Q196 88 184 92 M244 100 Q256 90 268 96', INK, 8)) + st('M178 168 L160 134 L176 100 M150 158 L130 126 L132 104', INK, 10));

const alben = (c, b, p) => hel(c, slang(p.slice(0, 2))) + hel(b, slang(p.slice(1))) + hov(p, INK, 14);
const algP = (c, b, skagg, o, v) => sh('M48 142 Q30 142 32 162 Q44 166 54 156Z', c) + alben(c, b, [[96, 172, 14], [112, 224, 10], [104, 280, 8]]) + alben(c, b, [[164, 172, 13], [150, 224, 10], [128, 276, 8]])
  + hel(c, 'M44 158 C42 134 56 126 80 122 C92 92 118 76 146 82 C174 88 194 106 204 134 C202 162 184 176 162 180 C124 184 88 186 62 180 C48 176 44 170 44 158Z') + alben(c, b, [[68, 168, 16], [54, 224, 11], [28, 274, 9]]) + alben(c, b, [[148, 168, 16], [172, 224, 11], [192, 276, 9]]) + fl(rund(69, 162, 15) + ' ' + rund(148, 162, 16), c)
  + sh(`M192 128 Q188 ${146 + skagg} 200 ${156 + skagg} Q214 ${146 + skagg} 218 138Z`, c) + sh('M178 72 C160 50 130 50 112 62 C124 84 152 94 178 88Z', c) + fl('M168 72 C154 62 138 60 126 66 C136 78 152 84 168 82Z', F.rosa) + sh('M226 138 Q234 166 256 166 Q270 164 268 148Z', c)
  + sh('M172 76 C178 54 208 48 224 64 C238 78 254 86 270 94 C292 106 304 132 299 156 C295 174 276 174 268 160 C262 150 254 148 246 148 C224 148 198 142 182 122 C172 108 168 92 172 76Z', c) + fl('M254 91 L270 98 C289 109 299 133 295 155 C291 168 279 168 272 158 C265 146 256 144 248 144 C240 126 244 104 254 91Z', F.tra) + el(281, 122, 5, 8, INK, 0, -20) + oga(208, 84, o);
const algkalven_foljer_mamman = grasplan(266) + at(94, 40, .78, algP(F.brun, F.stal, 22, 1)) + zoom(0, 130, .49, algP(F.bark, F.tra, 2, 1.4) + rosig(200, 112));

const alla = { ekorren_ater_en_not, vargungarna_leker, lejonet_gaspar, kamelen_gar_i_oknen, apan_kliar_sig, pafageln_breder_ut_fjadrarna, skoldpaddan_ater_sallad, masken_tittar_upp_ur_jorden, biet_sitter_pa_blomman, nyckelpigan_flyger, raven_graver, vildsvinet_bokar, fageln_ater_bar, uggleungen_tittar_ut, elefanten_sprutar_vatten_pa_ungen, fjarilen_sitter_pa_blomman, snigeln_ater_blad, salen_dyker, apan_skalar_en_banan, bjornen_skrapar_mot_tradet, tigern_dricker, grodan_sitter_pa_bladet, krakan_ater_ur_soppasen, myran_bar_ett_lov, algkalven_foljer_mamman };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { vargungarna_leker: [7, 11, 0.901], lejonet_gaspar: [14, -4, 0.976], pafageln_breder_ut_fjadrarna: [33, 25, 0.779], skoldpaddan_ater_sallad: [11, -9, 0.934], masken_tittar_upp_ur_jorden: [5, -18, 0.966], biet_sitter_pa_blomman: [0, -16, 1], raven_graver: [9, -4, 0.953], vildsvinet_bokar: [8, -13, 0.946], fageln_ater_bar: [13, -9, 0.92], uggleungen_tittar_ut: [16, 16, 0.892], elefanten_sprutar_vatten_pa_ungen: [13, -10, 0.94], snigeln_ater_blad: [8, -18, 0.962], apan_skalar_en_banan: [2, 5, 1], bjornen_skrapar_mot_tradet: [-5, 3, 1], tigern_dricker: [5, -21, 0.966], myran_bar_ett_lov: [6, 2, 1], krakan_ater_ur_soppasen: [26, 0, 0.81], algkalven_foljer_mamman: [8, -7, 0.852], nyckelpigan_flyger: [4, 29, 0.931] };
export const B = lagg(alla, plats);
