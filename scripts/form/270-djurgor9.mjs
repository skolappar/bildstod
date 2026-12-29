// Sentences about what the animals do, the wild ones once more: the animal of the bank, caught in the middle of what it does.
// The small helpers (a head with its eyes shut, a leg with a soft paw) are shared with 269-djurgor8.
import * as K from './kit.mjs';
import { blek } from './delar.mjs';
import { hel, lem, oga, ogon, rosig, kind, le, glad, nos, SKALLE, djur, slang, rund, ull, gras, par, lov, vitoga } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D55 } from './55-djur4.mjs';
import { B as D72 } from './72-djur5.mjs';
import { B as D101 } from './101-djur7.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, blund, gap, prick, kula, streck } from './207-djurgor1.mjs';
import { del, hov, moln, himmel, mark, vag, stra, plask, blott, grasplan, lagg } from './237-djurgor3.mjs';
import { inre, fran, vatten, blunda, lemmar, linje, fisken } from './269-djurgor8.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a';
const klor = (x, y, r = 0) => at(x, y, 1, st('M-9 -5 V6 M2 -6 V6', INK, 5), r); // the toes of a paw
const tass = (x, y, r) => at(x, y, 1, sh('M-15 -10 L-13 -28 L-4 -14Z M-5 -14 L1 -32 L7 -14Z M5 -14 L15 -27 L15 -9Z', F.gradde, 5) + ci(0, 0, 18, F.brun), r); // a lifted paw with its claws
const stjarnor = (l) => prick(l, VIT, 4);

// ---- in the water
const tigerhuvud = del(D7.tiger, '190 104');
const tigern_simmar = tavla('tig9', himmel() + mark(96, F.blad, 8) + fl('M-4 128 H304 V304 H-4Z', F.sjo) + st('M-4 128 H304', INK, 7) + ror('M44 190 C14 176 14 134 40 116', F.orange, 15) + st('M12 160 L30 154 M20 130 L38 136', INK, 8)
  + hel(F.orange, 'M30 250 C32 176 78 154 132 158 C176 160 204 190 208 250Z') + st('M56 180 Q72 194 72 226 M86 164 Q100 184 100 222 M116 159 Q128 178 128 218', INK, 12) + at(186, 142, 1.08, tigerhuvud) + vatten(222) + vag(36, 256) + vag(118, 270) + vag(226, 254));

const alghuvud = del(D30.alg, '172 112');
const algen_badar = tavla('alg9', himmel() + mark(120, F.blad, 8) + K.gran(38, 116, .5) + fl('M-4 176 H304 V304 H-4Z', F.sjo) + st('M-4 176 H304', INK, 7) + sh('M36 160 Q16 158 18 180 Q32 184 44 172Z', F.brun) + hel(F.brun, 'M30 260 C24 176 56 148 110 146 C160 144 206 150 210 200 L212 260Z')
  + at(186, 122, 1.02, alghuvud) + vatten(222) + vag(40, 262) + vag(224, 266) + st('M190 178 C196 206 168 214 160 236 M194 178 C206 200 220 204 226 226', INK, 15) + st('M190 178 C196 206 168 214 160 236 M194 178 C206 200 220 204 226 226', F.blad, 6) + sh('M160 236 C146 224 128 232 126 246 C142 254 156 250 160 236Z M226 224 C240 214 256 222 258 236 C242 244 228 238 226 224Z', F.blad, 7) + st('M168 176 Q190 188 214 176', INK, 7));

const isbjornhuvud = del(D54.isbjorn, '196 100');
const flak = (x, y, w, h) => sh(`M${x} ${y} H${x + w} L${x + w + 14} ${y + h * .4} L${x + w - 8} ${y + h} H${x + 10} L${x - 12} ${y + h * .4}Z`, VIT, 7) + st(`M${x - 12} ${y + h * .4} H${x + w + 14}`, INK, 5);
const isbjornen_simmar = tavla('isb9', fl('M0 0 H300 V300 H0Z', F.is) + fl('M-4 92 H304 V304 H-4Z', F.sjo) + st('M-4 92 H304', INK, 7) + flak(20, 70, 62, 36) + flak(232, 62, 80, 40)
  + hel(VIT, 'M14 250 C16 190 50 166 106 164 C160 164 190 188 194 250Z') + at(142, 140, 1.12, isbjornhuvud) + ror('M214 240 C222 200 246 184 262 192', VIT, 30) + klor(262, 186, 60) + plask(262, 232, .7) + vatten(226) + vag(30, 262) + vag(140, 272) + flak(228, 262, 70, 40));

const flodhasthuvud = del(D30.flodhast, '194 110');
const flodhasten_badar = tavla('flo9', himmel(F.is) + mark(96, F.blad, 8) + fl('M-4 116 H304 V304 H-4Z', F.sjo) + st('M-4 116 H304', INK, 7) + stra([[24, 122, 70, -8, F.tall], [44, 122, 86, 4, F.tall], [276, 122, 74, 8, F.tall]])
  + hel(F.gra, 'M34 250 C32 184 60 160 100 160 C140 160 170 180 170 250Z') + at(172, 188, 1.32, flodhasthuvud.slice(0, flodhasthuvud.indexOf('<path d="M-60 6 H60')) + flodhasthuvud.slice(flodhasthuvud.indexOf('<path d="M0 -72'))) + vatten(204) + st('M70 226 Q80 240 104 242 M274 226 Q264 240 240 242', F.is, 7) + vag(60, 270) + vag(200, 274));

const valkropp = D30.val.slice(D30.val.indexOf('<path d="M44 132')).replace(/<\/g>$/, '');
const valen_med_sin_unge = tavla('val9', fl('M0 0 H300 V300 H0Z', F.is) + `<g transform="translate(10 -36) scale(.9)">${linje(valkropp, 1.06)}</g>` + zoom(132, 158, .5, valkropp) + kula([[44, 236, 9], [66, 262, 6], [34, 268, 5]], VIT, 6));

const forslax = sh('M-58 0 L-92 -28 Q-80 0 -94 26Z', F.ros) + sh('M-10 -30 L8 -50 L28 -28Z', F.ros, 7) + sh('M-64 0 C-40 -36 20 -42 56 -18 Q74 -6 76 4 Q60 28 30 32 C-10 38 -44 24 -64 0Z', F.stal) + fl('M-54 5 C-20 14 30 14 70 7 Q54 25 28 28 C-8 34 -36 22 -54 5Z', F.ros) + sh('M-4 30 L-12 46 L16 32Z', F.ros, 6) + st('M30 -24 Q18 4 32 28', INK, 6) + st('M74 4 Q64 10 58 6', INK, 5) + oga(50, -8, .8) + prick([[-22, -14], [2, -20], [-40, -6], [12, -8], [-8, -4]], F.gra, 4.5);
const laxen_hoppar_i_forsen = tavla('lax9', himmel() + mark(58, F.blad, 8) + sh('M-10 60 C10 40 44 44 60 66 C80 90 70 130 66 170 L60 312 H-10Z', F.gra) + sh('M310 40 C282 30 250 44 244 72 C236 110 250 150 246 190 L252 312 H310Z', F.gra) + sh('M56 74 Q150 56 248 74 C240 130 250 180 252 312 H52 C66 180 72 130 56 74Z', F.sjo) + st('M96 92 V146 M126 90 V120 M220 96 V130 M92 178 V206 M226 176 V220', F.is, 9)
  + sh('M-10 312 V262 C4 240 30 240 42 252 C54 226 92 224 104 246 C120 224 156 224 168 246 C184 224 220 226 232 250 C250 238 284 240 310 264 V312Z', VIT) + st('M34 276 q10 -10 20 0 M120 272 q10 -10 20 0 M206 276 q10 -10 20 0', F.is, 7), at(152, 156, 1.1, forslax, -58) + blott([[214, 214, 1], [70, 208, .9], [96, 236, .7]]));

const yngel = (extra, c) => sh(slang([[-10, 0, 25], [-46, -4, 24], [-88, 8, 17], [-128, -4, 7], [-146, -12, 2]]), F.tra) + fl(slang([[-10, 0, 14], [-46, -4, 12], [-88, 8, 7], [-126, -3, 2]]), c) + extra + sh('M-34 0 C-34 -34 -4 -44 20 -40 C48 -36 58 -16 58 2 C58 24 44 40 18 42 C-8 44 -34 30 -34 0Z', c) + vitoga(24, -8, .95) + st('M38 18 Q46 20 52 12', c === F.brun ? F.tra : INK, 6);
const ynglet = 'M-20 24 L-40 48 L-64 38 L-78 54 M-20 -24 L-40 -48 L-64 -38 L-78 -52';
const grodynglet_far_ben = tavla('yng9', himmel(F.is), at(190, 52, .84, yngel('', F.brun)) + at(190, 130, .84, yngel(ror(ynglet, F.tall, 10), F.tall)) + at(90, 170, .4, linje(D7.groda, 1.7)));

// ---- on the ground
const bjornhuvud = del(D7.bjorn, '190 104');
// one bear, twice at the same size: a pale outline where it stood on all fours, brown and up on the same hind legs
const bjornen_reser_sig = (() => { const pil = 'M276 88 C274 55 246 39 208 43 M228 21 L203 43 L230 65', G = '#a69e98';
  const forut = at(97, 73, .74, sh('M44 264 V206 C28 184 30 128 92 113 Q112 109 126 112 C118 96 122 84 128 76 C104 62 112 26 140 28 Q154 30 160 44 Q190 36 220 44 Q226 30 240 28 C268 26 276 62 252 76 C264 96 262 134 236 152 Q228 158 222 160 Q226 190 224 264 H184 V240 H88 V264Z', '#ece7e2').replace(`stroke="${INK}" stroke-width="8"`, `stroke="${G}" stroke-width="9" stroke-dasharray="17 17"`)
    + el(165, 102, 8, 10, G, 0) + el(215, 102, 8, 10, G, 0) + el(190, 134, 36, 26, '#fff', 0) + el(190, 124, 15, 11, G, 0) + st('M190 134 V141 M177 141 Q190 151 203 141', G, 6));
  return grasplan(268) + forut + st(pil, INK, 27) + st(pil, F.sol, 14) + at(6, 19, .93, ci(36, 214, 13, F.brun) + sh('M66 200 V240 C54 244 46 256 48 274 H102 V210Z', F.brun) + sh('M112 200 V240 C104 246 102 256 104 274 H158 C166 252 164 222 154 196Z', F.brun)
    + sh('M78 92 C56 112 44 144 44 174 C44 208 66 226 102 226 C142 226 164 206 162 170 C160 134 148 108 130 92Z', F.brun) + fl('M116 122 C140 138 150 160 149 178 C146 202 126 210 108 206 C92 190 96 146 116 122Z', F.bark) + st('M62 266 V273 M78 266 V273 M120 266 V273 M136 266 V273', INK, 5)
    + ror('M136 136 C154 146 170 140 176 126', F.brun, 25) + tass(179, 118, 24) + ror('M72 132 C60 160 78 182 100 180', F.brun, 25) + tass(110, 177, 70) + at(100, 66, .8, bjornhuvud, -4)); })();

const ekorrhuvud = del(D30.ekorre, '176 112');
const kvist = (d, w = 15) => ror(d, F.bark, w);
const ekorren_hoppar = kvist('M-20 236 C20 226 50 228 86 240') + lov(60, 226, -50, 1) + lov(30, 246, 150, .9) + kvist('M320 214 C290 200 262 206 236 222') + lov(270, 196, -20, 1) + lov(262, 226, 170, .9)
  + sh('M112 176 C96 186 72 180 62 160 C44 162 18 142 14 108 C10 66 44 44 74 58 C104 72 98 104 86 116 C96 126 112 134 128 142Z', F.bark) + st('M48 92 C58 80 78 90 70 108 C64 122 74 138 90 146', INK, 7)
  + lemmar(F.bark, [[118, 168, 18], [84, 194, 12], [54, 208, 10]]) + lemmar(F.bark, [[182, 156, 15], [220, 184, 11], [248, 188, 10]]) + hel(F.bark, slang([[116, 162, 32], [150, 152, 32], [184, 140, 30]]), rund(116, 162, 32), rund(184, 140, 30), slang([[122, 172, 24], [104, 212, 14], [76, 224, 11]]), rund(75, 224, 12), slang([[178, 160, 17], [204, 196, 12], [232, 206, 11]]), rund(233, 206, 12)) + fl('M112 180 C140 186 176 178 196 160 C186 190 140 200 112 180Z', VIT)
  + at(214, 96, .8, ekorrhuvud, 6) + streck('M118 246 Q130 256 146 256');

const gravhuvud = del(D54.gravling, '198 128');
const gravlingen_tittar_ut = tavla('gra9', himmel() + sh('M-10 312 V150 C30 60 100 34 156 36 C220 38 280 84 312 160 V312Z', F.blad) + sh('M36 262 C24 160 74 104 150 104 C226 104 276 160 264 262Z', F.bark) + sh('M62 262 C54 172 92 128 150 128 C208 128 246 172 238 262Z', INK) + fl('M-4 258 H304 V304 H-4Z', F.tra) + st('M-4 258 H304', INK, 7) + gras([[34, 132], [248, 98], [124, 74], [286, 172]]), at(150, 180, 1.1, gravhuvud) + hel(INK, rund(104, 262, 14), rund(196, 262, 14)) + st('M98 260 V268 M108 260 V268 M190 260 V268 M200 260 V268', VIT, 4.5));

const pingvinen_vaggar_fram = golv(284) + (() => { const P = inre(D7.pingvin), kropp = P.slice(P.indexOf('<path d="M150 20')); return sh('M92 284 Q80 264 104 260 H138 V284Z', F.orange) + at(204, 254, 1, sh('M-30 14 Q-42 -6 -18 -12 H14 V14Z', F.orange), -26) + at(158, 146, .96, at(-150, -150, 1, sh('M78 138 C46 142 16 162 10 176 C26 190 60 192 84 186Z M222 138 C252 128 280 136 290 148 C282 170 246 184 222 184Z', F.natt) + kropp), 12); })() + streck('M44 92 Q34 112 34 134 M254 66 Q268 82 272 102 M22 220 Q24 238 34 250');

const krokodilen_solar = tavla('kro9', himmel() + ci(244, 58, 30, F.sol) + ['M244 12 V4 M198 58 H190 M212 26 L206 20', 'M212 90 L206 96 M276 26 L280 22'].map((d) => st(d, INK, 15) + st(d, F.sol, 5)).join('') + fl('M-4 236 H304 V304 H-4Z', F.sjo) + st('M-4 262 H304', INK, 7) + sh('M-10 226 C60 210 220 210 310 222 V252 Q280 268 240 262 T150 266 T60 264 T-10 262Z', F.ljus) + vag(40, 284) + vag(200, 282),
  at(4, 26, .86, blunda(inre(D7.krokodil).replace(/<ellipse cx="192" cy="119" rx="18"[^>]*>/, ''), 13)));

const ormrand = (l) => st(l, F.sol, 13);
const ormen_ater_ett_agg = golv(284) + hel(F.blad, slang([[20, 236, 4], [40, 262, 12], [90, 268, 21], [150, 266, 24], [196, 252, 25], [196, 214, 25], [150, 200, 27], [98, 190, 25], [74, 146, 24], [84, 104, 25], [120, 84, 30]])) + ormrand('M66 252 L62 276 M112 250 L112 286 M164 246 L168 284 M176 222 L216 206 M150 180 L146 220 M110 172 L88 206 M56 156 L94 142 M66 90 L102 104')
  + gap('M116 66 L196 40 L206 146 L120 126Z') + el(208, 96, 58, 43, VIT) + st('M184 74 Q204 66 226 72', F.stal, 6) + sh('M66 88 C62 48 96 24 136 28 C168 30 196 38 208 54 Q206 68 190 66 C160 62 146 72 136 90 C110 116 72 116 66 88Z', F.blad) + sh('M82 108 C100 124 124 124 138 112 C156 130 178 136 198 132 Q212 138 202 150 C166 168 114 158 88 134Z', F.blad) + oga(124, 54, 1.05) + rosig(98, 78) + ci(186, 48, 3.5, INK, 0);

const strutben = (d, x) => ror(d, F.ros, 7) + st(`M${x - 6} 276 H${x + 26}`, INK, 20) + st(`M${x - 6} 276 H${x + 26}`, F.ros, 7);
const struten_gommer_huvudet = tavla('str9', himmel() + mark(230, F.ljus, 8), at(20, 18, .87, strutben('M92 150 L84 214 L94 272', 94) + strutben('M132 150 L140 214 L132 272', 132) + sh(ull(24, 98, 19, 24, 8, 13), VIT)
  + hel(F.ros, slang([[150, 134, 18], [186, 118, 13], [218, 140, 11], [230, 190, 11], [232, 256, 12]])) + sh(ull(100, 118, 68, 48, 12, 22), INK) + st('M76 90 C104 76 140 90 146 112 C136 134 110 142 88 138', F.gra, 6) + fl('M92 106 Q74 94 60 106 Q50 108 52 118 Q44 126 54 134 Q58 146 72 142 Q86 144 92 132 Q104 120 92 106Z', VIT) + st('M92 118 H74 M90 130 L76 132', INK, 5))
  + at(-3, 0, 1, sh('M176 262 C188 240 208 232 232 230 C258 230 278 242 286 262 Q232 276 176 262Z', F.tra) + kula([[186, 230, 5], [272, 224, 5], [262, 208, 4]], F.tra, 5)));

const krabban_gar_i_sidled = tavla('kra9', himmel(F.ljus) + prick([[40, 36], [150, 26], [262, 60], [30, 170], [272, 180]], F.tra, 4.5), zoom(26, -8, .83, inre(D30.krabba)) + sh('M22 252 L62 222 V240 H238 V222 L278 252 L238 282 V264 H62 V282Z', F.rav));

const utterhuvud = del(D54.utter, '82 116');
const uttern_ater_fisk = tavla('utt9', himmel() + mark(120, F.blad, 8) + fl('M-4 160 H304 V304 H-4Z', F.sjo) + st('M-4 160 H304', INK, 7) + hel(F.brun, 'M76 300 C66 220 84 160 150 158 C216 160 234 220 224 300Z') + fl('M108 300 C102 232 116 190 150 190 C184 190 198 232 192 300Z', F.ljus) + at(150, 100, 1.12, utterhuvud) + at(150, 178, 1.02, fisken(F.stal, F.sjo)) + ror('M94 214 C84 234 104 236 122 200', F.brun, 26) + ror('M206 214 C216 234 196 236 178 200', F.brun, 26)
  + st('M116 190 V202 M126 190 V202 M174 190 V202 M184 190 V202', INK, 5) + vatten(246) + vag(26, 276) + vag(222, 278));

const gorillahuvud = del(D54.gorilla, '150 86'), kantad = (s) => st(s, F.gra, 8);
const gorillan_bar_sin_unge = golv(284) + hel(INK, 'M30 188 C34 146 80 134 140 140 C190 130 240 150 234 196 C228 222 190 228 150 226 C90 242 28 236 30 188Z', lem(32, 196, 42, 272), lem(96, 200, 38, 272)) + ror('M212 180 C222 216 216 240 218 262', INK, 34) + ror('M166 196 C170 220 164 240 166 262', INK, 32) + kantad('M192 190 C196 214 192 234 194 250 M84 214 V250')
  + sh('M30 284 Q26 264 48 262 H70 Q84 266 82 284Z M92 284 Q90 264 110 262 H128 Q140 266 138 284Z', F.gra, 7) + sh('M146 282 Q144 256 166 256 Q188 256 186 282Z M200 282 Q198 256 220 256 Q242 256 240 282Z', F.gra, 7) + st('M162 268 V278 M174 268 V278 M214 268 V278 M226 268 V278', INK, 5)
  + st('M36 170 C48 146 84 138 128 141', F.gra, 7) + hel(INK, 'M52 156 C40 120 58 90 90 90 C122 92 132 124 122 158 C104 170 70 170 52 156Z') + st('M50 154 C40 120 58 90 90 90', F.gra, 6) + st('M100 154 C114 160 116 174 110 188', F.gra, 29) + st('M100 154 C114 160 116 174 110 188', INK, 19) + ci(112, 192, 12, F.gra, 6)
  + zoom(84, 72, .6, gorillahuvud) + st('M108 122 C126 118 140 122 152 130', F.gra, 27) + st('M108 122 C126 118 140 122 152 130', INK, 18) + ci(156, 132, 11, F.gra, 6)
  + at(220, 128, .94, gorillahuvud);

const HASTH = 'M170 78 C164 44 194 32 222 42 C250 54 282 84 284 108 C286 132 262 142 244 130 C228 120 214 120 200 118 C182 116 172 100 170 78Z';
const zhuvud = sh('M206 44 L212 14 Q228 22 228 46Z M176 46 L172 14 Q190 18 198 40Z', VIT) + sh(HASTH, VIT) + fl('M250 70 C268 84 281 98 280 110 C280 126 264 134 247 126 C238 110 238 86 250 70Z', F.gra) + st('M250 70 C238 86 238 110 246 126', INK, 6) + ci(266, 98, 4.5, INK, 0) + st('M254 116 Q264 120 272 114', INK, 6) + st('M236 56 L226 66 M190 104 Q202 100 210 108 M180 90 Q190 88 198 92', INK, 7) + oga(213, 76);
const zebran_dricker = golv(284, 8, 170) + sh('M152 280 C152 256 186 250 226 250 C268 250 294 258 294 274 C294 290 262 294 226 294 C186 294 152 294 152 280Z', F.sjo) + st('M36 104 C14 112 16 138 18 152', INK, 17) + st('M36 104 C14 112 16 138 18 152', VIT, 4) + sh('M18 148 Q0 172 14 192 Q34 180 26 150Z', INK, 6)
  + [78, 150].map((x) => hel(VIT, lem(x, 140, 28, 272)) + `<path d="${lem(x, 254, 28, 272)}" fill="${INK}"/>` + st(`M${x + 4} 236 H${x + 24} M${x + 4} 214 H${x + 24}`, INK, 8)).join('')
  + hel(VIT, 'M32 130 C32 92 62 82 104 84 C146 84 186 86 196 122 C196 164 160 178 112 178 C66 176 34 168 32 130Z', slang([[170, 122, 36], [204, 140, 27], [226, 176, 22]]), lem(42, 140, 32, 274), lem(120, 140, 32, 274)) + `<path d="${lem(42, 254, 32, 274)}${lem(120, 254, 32, 274)}" fill="${INK}"/>` + st('M46 236 H70 M46 214 H70 M124 236 H148 M124 214 H148', INK, 9)
  + [[52, 98, 50, 152], [74, 88, 74, 160], [97, 86, 98, 162], [120, 86, 122, 160], [143, 88, 148, 152]].map(([x, y, x2, y2]) => sh(`M${x - 5} ${y} Q${x + 2} ${(y + y2) / 2} ${x2} ${y2} Q${x + 14} ${(y + y2) / 2} ${x + 6} ${y}Z`, INK, 3)).join('') + st('M176 94 L164 128 M202 110 L184 144 M226 132 L202 160', INK, 11)
  + sh('M160 82 C176 62 206 72 224 92 C246 108 258 134 256 156 L240 158 C232 128 196 96 160 82Z', VIT) + st('M184 74 L180 90 M212 84 L202 102 M236 106 L222 118 M250 134 L236 142', INK, 9)
  + at(226, 186, .92, at(-200, -86, 1, zhuvud), 52) + st('M226 270 q14 10 28 0', F.is, 7);

const stank = (x, y, s) => at(x, y, s, sh('M-60 34 C-90 30 -92 -8 -62 -14 C-62 -48 -18 -60 0 -34 C18 -56 60 -44 58 -10 C88 -6 88 32 58 34 Q0 42 -60 34Z', F.blad));
const skunken_luktar = golv(284) + stank(72, 124, .84) + zoom(78, 66, .78, inre(D101.skunk)) + ['M44 58 q-12 -12 0 -24 q12 -12 0 -22', 'M84 52 q-12 -12 0 -24 q12 -12 0 -18'].map((d) => st(d, F.tall, 8)).join('') + st('M34 122 q8 -12 16 0 t16 0 t16 0', F.tall, 8);

// ---- in the trees and in the air
const koalahuvud = del(D54.koala, '122 108');
const koalan_ater = sh('M226 6 C232 100 230 200 218 292 H288 C280 200 282 100 290 6Z', F.bark) + st('M262 60 V104 M250 236 V268', INK, 6) + ror('M-20 270 C60 258 160 266 240 272', F.bark, 20) + hel(F.gra, 'M62 214 C62 166 96 152 136 154 C176 156 206 170 206 216 C206 256 176 266 134 266 C92 266 62 256 62 214Z') + el(134, 222, 34, 34, VIT, 0) + at(134, 104, 1.06, koalahuvud.replace(/<path d="M-12 44[^>]*>/, ''))
  + st('M136 162 L186 214', INK, 14) + st('M136 162 L186 214', F.tall, 5) + lov(140, 166, -138, 1.1) + lov(158, 184, 128, 1.15) + lov(176, 204, -40, 1.15) + lov(186, 214, 60, 1.15) + ror('M76 190 C84 226 116 224 148 200', F.gra, 26) + st('M146 190 L156 198 M138 200 L148 208', INK, 5) + sh('M62 276 Q56 248 82 246 Q110 248 106 276Z M162 276 Q160 248 186 246 Q214 248 208 276Z', F.gra) + st('M76 266 V274 M90 266 V274 M178 266 V274 M192 266 V274', INK, 5);

const fladderhuvud = del(D55.fladdermus, '150 112');
const flygel = sh('M126 150 C112 122 100 96 92 60 C56 62 22 84 6 122 C22 122 32 130 38 146 C52 140 62 148 66 166 C80 160 94 172 100 192 C112 196 120 190 130 184Z', F.lila) + st('M92 60 C76 88 56 112 38 146 M92 60 C92 98 80 134 66 166', INK, 6);
const fladdermusen_flyger = tavla('fla9', himmel(F.natt) + ci(150, 146, 118, F.sol) + stjarnor([[34, 40], [266, 44], [30, 262], [268, 256], [60, 24], [240, 270]]), at(12, 28, .92, K.spegla(flygel) + flygel + ror('M138 214 V234 M162 214 V234', F.natt, 5) + sh('M150 130 C182 130 192 158 188 184 C184 212 168 224 150 224 C132 224 116 212 112 184 C108 158 118 130 150 130Z', F.natt) + el(150, 188, 19, 23, F.lila, 0) + at(150, 108, .96, fladderhuvud)));

const ugglahuvud = fran(D30.uggla, '<ellipse cx="110" cy="100"').split('<path d="M112 246')[0];
const ugglevinge = sh('M96 128 C76 96 44 74 10 70 C2 84 6 96 14 104 C4 114 8 130 20 136 C14 148 22 162 36 164 C36 176 48 186 62 184 C68 194 84 198 100 192Z', F.bark) + st('M14 104 Q36 108 54 118 M20 136 Q42 136 60 142 M36 164 Q54 160 70 162', INK, 6);
const ugglan_flyger_pa_natten = tavla('ugg9', himmel(F.natt) + K.mane(52, 56, .8) + stjarnor([[120, 30], [262, 52], [206, 28], [272, 250], [34, 230], [104, 268]]) + fl('M-4 276 Q150 246 304 276 V304 H-4Z', F.tall) + st('M-4 276 Q150 246 304 276', INK, 7), at(10, 14, .93, ugglevinge + K.spegla(ugglevinge) + sh('M124 204 L112 246 L136 238 L150 250 L164 238 L188 246 L176 204Z', F.bark) + ror('M128 220 V232 M172 220 V232', F.rav, 6)
    + at(24, 44, .84, sh('M70 60 L62 18 Q90 22 112 44 H188 Q210 22 238 18 L230 60Z', F.brun) + sh('M150 36 C216 36 240 74 236 124 C240 170 216 214 150 216 C84 214 60 170 64 124 C60 74 84 36 150 36Z', F.brun) + fl('M150 140 C190 140 200 160 196 178 C190 200 172 211 150 211 C128 211 110 200 104 178 C100 160 110 140 150 140Z', F.ljus) + st('M126 172 q12 14 24 0 q12 14 24 0', INK, 6) + ugglahuvud)));

const leopardhuvud = del(D54.leopard, '188 106'), rosett = (l) => l.map(([x, y]) => ci(x, y, 7, F.bark, 0) + st(`M${x - 5} ${y + 8} Q${x - 12} ${y} ${x - 6} ${y - 7} M${x + 2} ${y - 10} Q${x + 11} ${y - 7} ${x + 9} ${y + 2}`, INK, 6)).join('');
const leoparden_vilar_i_tradet = sh('M-20 176 C40 164 120 176 200 168 C250 164 280 170 320 158 V204 C270 214 220 206 160 214 C100 220 40 210 -20 220Z', F.bark) + st('M20 196 H50 M250 188 H280', INK, 6) + ror('M44 142 C22 160 24 220 30 246 C36 266 58 262 56 246', F.sol, 14) + st('M20 206 L36 202 M22 232 L38 228', INK, 8)
  + hel(F.sol, slang([[60, 142, 34], [120, 138, 38], [190, 136, 36]]), rund(60, 142, 34), rund(190, 136, 36), slang([[70, 160, 24], [84, 200, 16], [84, 250, 14]]), rund(84, 251, 15), slang([[170, 158, 20], [156, 200, 15], [156, 256, 14]]), rund(156, 257, 15)) + klor(88, 258) + klor(160, 264) + rosett([[52, 134], [82, 124], [112, 118], [98, 152], [136, 140], [66, 160], [148, 112], [84, 204], [156, 206]]) + at(212, 104, 1, blunda(leopardhuvud), 8) + sh('M226 206 C222 226 236 242 254 240 C258 222 246 206 226 206Z', F.blad, 7);

const blomblad = (c, n = 8, r = 0) => Array.from({ length: n }, (_, i) => at(0, 0, 1, sh('M0 -40 C-52 -66 -46 -136 0 -138 C46 -136 52 -66 0 -40Z', c), i * 360 / n + r)).join('');
const humlakropp = inre(D55.humla).replace(/<path d="M92 244[^>]*>/, '').replace(/<ellipse cx="2(06|07|03\.22|48|49|45\.22)"[^>]*>/g, '') + st('M194 164 Q206 176 218 164 M238 164 Q249 176 260 164', VIT, 6);
const humlan_sover_i_blomman = at(150, 150, 1, blomblad(F.ros, 8) + ci(0, 0, 78, F.sol) + prick([[-60, 30], [-40, 54], [0, 66], [40, 54], [60, 30], [-64, -10], [64, -10], [-36, -56], [36, -56]], F.orange, 5)) + zoom(56, 52, .64, humlakropp);

const storkkropp = (() => { const S = inre(D72.stork); return S.slice(S.indexOf('<path d="M52 106'), S.indexOf('<rect')); })();
const storkbo = sh('M34 238 Q90 248 146 244 Q202 248 254 236 C258 258 246 272 226 272 H64 C42 272 30 258 34 238Z', F.bark) + st('M36 244 L18 230 M250 242 L272 228 M52 268 L30 280 M238 268 L260 280', INK, 7) + st('M56 250 L98 264 M80 248 L62 266 M112 252 L152 264 M146 250 L122 266 M170 250 L210 262 M206 248 L184 266 M228 250 L240 262', F.brun, 7);
const storken_star_i_boet = tavla('sto9', himmel() + K.moln(58, 60, .7) + K.moln(250, 176, .55) + sh('M-10 312 L-10 292 L70 262 H230 L310 292 V312Z', F.gra) + sh('M116 230 H204 V312 H116Z', F.rod) + st('M116 258 H204 M116 284 H204 M160 232 V256 M138 260 V282 M182 260 V282', INK, 5), `<g transform="translate(276 22) scale(-.8 .8)">${linje(ror('M116 172 V244 M146 172 V244', F.rod, 6) + storkkropp + storkbo, 1.16)}</g>`);

const alla = { tigern_simmar, bjornen_reser_sig, algen_badar, ekorren_hoppar, gravlingen_tittar_ut, fladdermusen_flyger, pingvinen_vaggar_fram, isbjornen_simmar, krokodilen_solar, ormen_ater_ett_agg, koalan_ater, struten_gommer_huvudet, ugglan_flyger_pa_natten, krabban_gar_i_sidled, uttern_ater_fisk, gorillan_bar_sin_unge, zebran_dricker, skunken_luktar, flodhasten_badar, leoparden_vilar_i_tradet, valen_med_sin_unge, laxen_hoppar_i_forsen, grodynglet_far_ben, humlan_sover_i_blomman, storken_star_i_boet };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { gorillan_bar_sin_unge: [2, 0, .98], skunken_luktar: [9, 4, .96] };
export const B = lagg(alla, plats);
