// Things of the stable and the farm. What belongs to an animal sits on a pale animal; tools and heaps are drawn alone and large.
import * as K from './kit.mjs';
import { blek } from './delar.mjs';
import { hel, lem, ull, gras, slang, SKALLE } from './54-djur3.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, klipp, prick } from './207-djurgor1.mjs';
import { himmel, mark, grasplan } from './237-djurgor3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as B9 } from './9-fordon-fest.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff';
const rem = (d, c, w = 8) => st(d, INK, w + 10) + st(d, c, w);                                                   // a strap

// ---- the horse: its head and neck from the side, its parts pale
const HEST = D7.hast.slice(D7.hast.indexOf('M206 44') - 9).replace(/<\/g>$/, '');
const nack = 'M112 128 C146 136 150 104 164 74 L214 92 C204 122 216 150 226 230 H108 C104 190 102 156 112 128Z';
const hals = blek(sh(nack, F.bark) + HEST), stort = (i) => zoom(-148, -4, 1.5, i);
const ring = (x, y, r = 9) => ci(x, y, r + 3, F.stal, 6) + ci(x, y, 4, INK, 0);

// a strap that goes on round the other side: it is cut along the edge it crosses, and the edge is dark there. k: the edges, each with a name, its curve and the way back round the strap
const runt = (n, c, r, k, ...p) => { const d = (q) => slang(p.map(([x, y]) => [x, y, q])); return k.reduce((i, [m, e, z]) => klipp(`b1${n}${m}`, e + z, i), sh(d(r), c, 5)) + k.map(([m, e]) => klipp(`b1${n}${m}k`, d(r + 1.8), st(e, INK, 8))).join(''); };
const HJASSA = ['h', 'M196 30 C170 20 138 44 132 78', ' V300 H300 V30Z'], MANKAM = ['m', 'M132 78 C126 104 118 116 112 130', ' V300 H300 V78Z'], NOS = ['n', 'M222 42 C250 54 282 84 284 108', ' V300 H100 V42Z'], KAK = ['k', 'M244 130 C228 120 214 120 200 118', ' V0 H300 V130Z'], STRUPE = ['s', 'M214 92 C204 122 216 150 226 230', ' H100 V20 H214Z'];
const nackrem = (n, c, r, ...p) => runt(n + 'a', c, r, [STRUPE], [167, 54], [164, 82], [174, 108], [193, 125], [212, 130], [226, 131]) + runt(n + 'b', c, r, [HJASSA], [148, 27], [156, 37], [166, 51], [180, 76], [200, 98], ...p);
const trans = stort(hals + runt('t1', F.rod, 4.5, [MANKAM], [250, 122], [236, 158], [202, 174], [166, 156], [142, 122], [122, 108], [106, 102]) + runt('t2', F.rod, 4.5, [NOS], [176, 64], [198, 54], [216, 51], [229, 46], [237, 32]) + runt('t3', F.rod, 4.5, [NOS, KAK], [262, 43], [252, 57], [240, 76], [233.500, 100], [229.5, 124], [226, 138])
  + nackrem('t', F.rod, 4.5, [224, 111], [250, 119]) + ring(250, 119, 9));
const rep = (d) => st(d, INK, 21) + st(d, F.sol, 11);
const grimma = zoom(-118, 2, 1.32, hals + nackrem('g', F.sjo, 5.5, [233, 101]) + runt('g1', F.sjo, 5.5, [NOS], [262, 43], [252, 57], [236, 76], [233.500, 100], [237, 134]) + ci(233, 100, 8, F.stal, 6)
  + rep('M238 160 C240 180 232 196 236 240') + st('M233 170 L243 165 M233 183 L243 178 M230 196 L240 191 M229 209 L240 204 M230 222 L241 217', INK, 4) + rr(232, 144, 12, 18, 4, F.stal, 6) + ring(238, 140, 7));
const mule = klipp('b1mule', 'M6 6 H294 V310 H6Z', zoom(-232, -10, 1.85, blek(sh('M112 128 C146 136 150 104 164 74 L214 92 C204 122 216 146 222 190 H124 C118 160 108 146 112 128Z', F.bark) + HEST)
  + sh('M250 70 C268 84 284 96 284 110 C284 128 262 138 245 127 C237 110 238 86 250 70Z', F.ros) + el(267, 97, 5, 6.5, INK, 0, -20) + st('M251 117 Q264 123 275 114', INK, 7) + st('M249 100 h.1 M253 108 h.1 M257 100 h.1', INK, 6)));

// ---- saddle and stirrup
const bygel = (x, y, s, w) => at(x, y, 1, st(`M${-38 * s} ${74 * s} C${-38 * s} ${36 * s} ${-22 * s} ${6 * s} 0 ${4 * s} C${22 * s} ${6 * s} ${38 * s} ${36 * s} ${38 * s} ${74 * s}`, INK, w + 14) + st(`M${-38 * s} ${74 * s} C${-38 * s} ${36 * s} ${-22 * s} ${6 * s} 0 ${4 * s} C${22 * s} ${6 * s} ${38 * s} ${36 * s} ${38 * s} ${74 * s}`, F.stal, w));
const sadel = zoom(-12, -26, 1.1, sh('M52 94 C44 126 50 158 84 162 Q160 172 238 140 L240 90Z', F.gradde)
  + sh('M96 112 C112 160 112 190 120 216 Q128 230 160 230 Q216 230 238 206 C250 182 232 152 244 100Z', F.bark) + st('M206 124 C200 160 212 180 206 204', F.brun, 7)
  + sh('M34 74 C40 44 78 44 94 72 C112 98 158 98 184 70 C198 42 244 38 256 64 C262 88 248 108 232 118 C184 140 110 140 68 126 C42 116 30 98 34 74Z', F.brun) + st('M58 78 Q92 116 144 114', F.tra, 7)
  + rem('M168 124 L166 200', F.tra, 11) + bygel(166, 198, .92, 7) + rr(121, 262, 90, 18, 7, F.gra));
const stigbygel = rr(127, 10, 46, 112, 5, F.bark) + prick([[150, 28], [150, 48]], INK, 5) + rr(118, 60, 64, 36, 7, 'none', 20) + rr(118, 60, 64, 36, 7, 'none', 0).replace('/>', ` stroke="${F.sol}" stroke-width="8"/>`) + st('M150 78 H176', INK, 7)
  + bygel(150, 122, 1.72, 19) + rr(118, 112, 64, 32, 10, F.stal) + st('M132 128 H168', INK, 8) + rr(62, 244, 176, 36, 12, F.gra) + st('M88 256 V268 M112 256 V268 M137 256 V268 M162 256 V268 M187 256 V268 M212 256 V268', INK, 6);
const hastsko = sh('M150 282 C64 282 24 214 32 138 C36 88 52 48 72 18 Q100 14 120 38 C104 70 94 104 94 144 C94 192 114 220 150 220 C186 220 206 192 206 144 C206 104 196 70 180 38 Q200 14 228 18 C248 48 264 88 268 138 C276 214 236 282 150 282Z', F.stal)
  + st('M74 66 C52 118 50 170 74 210 M226 66 C248 118 250 170 226 210', F.gra, 13) + [[76, 78, 18], [64, 116, 8], [62, 154, -4], [72, 192, -22], [224, 78, -18], [236, 116, -8], [238, 154, 4], [228, 192, 22]].map(([x, y, r]) => at(x, y, 1, rr(-5, -9, 10, 18, 3, INK, 0), r)).join('');

// ---- care
const ryktborste = zoom(134, 0, .52, blek(D7.hast)) + st([38, 60, 84, 108, 132, 156, 180, 204, 228, 250].map((x) => `M${x} ${x < 50 || x > 240 ? 208 : 222} l${(x - 144) * .06} ${x < 50 || x > 240 ? 44 : 52}`).join(' '), INK, 17) + st([38, 60, 84, 108, 132, 156, 180, 204, 228, 250].map((x) => `M${x} ${x < 50 || x > 240 ? 208 : 222} l${(x - 144) * .06} ${x < 50 || x > 240 ? 44 : 52}`).join(' '), F.sol, 7)
  + sh('M22 178 V200 C22 226 78 244 144 244 C210 244 266 226 266 200 V178Z', F.bark) + el(144, 178, 122, 48, F.tra) + sh('M98 214 C82 170 96 128 142 124 C188 128 204 170 190 214 L158 220 C164 186 160 166 143 164 C128 166 124 186 130 220Z', F.rod);
const sula = 'M64 238 C28 214 18 160 30 116 C42 70 72 44 108 44 C144 44 174 70 186 116 C198 160 188 214 152 238 Q140 244 136 232 L112 150 Q108 142 104 150 L80 232 Q76 244 64 238Z';
const hovkrats = zoom(4, -16, 1, blek(sh('M58 246 C16 220 4 160 18 108 C32 58 66 28 108 28 C150 28 184 58 198 108 C212 160 200 226 164 250 Q148 258 138 242 L132 236 H84 L78 242 Q68 258 52 250 C46 246 40 240 36 232Z', F.brun) + sh(sula, F.ljus) + sh('M82 240 L106 142 Q108 136 110 142 L134 240 Q108 254 82 240Z', F.ros, 7)))
  + fl('M96 98 a11 9 0 1 0 22 0 a11 9 0 1 0 -22 0Z M66 106 a8 7 0 1 0 16 0 a8 7 0 1 0 -16 0Z M120 78 a7 6 0 1 0 14 0 a7 6 0 1 0 -14 0Z', F.brun)
  + st('M212 196 L168 132 Q152 108 126 118', INK, 27) + st('M212 196 L168 132 Q152 108 126 118', F.stal, 13) + at(238, 234, 1, rr(-60, -21, 104, 42, 20, F.rod) + ci(26, 0, 7, VIT, 6) + st('M-36 -4 H4', F.ros, 7), 56);

// ---- food
const straw = (l, c, w = 6) => st(l.map(([x, y, a, b]) => `M${x} ${y} l${a} ${b}`).join(' '), c, w);
const hobal = st('M20 118 L8 108 M18 176 L6 184 M22 226 L8 238 M282 104 L294 94 M284 166 L294 172 M72 70 L60 58 M150 66 L154 52 M220 66 L232 54 M60 262 L52 274 M130 264 L126 278 M196 262 L204 276', INK, 7)
  + sh('M22 116 L72 64 H284 L232 116Z', F.ljus) + sh('M232 116 L284 64 V200 L232 256Z', F.tra) + rr(18, 114, 216, 146, 12, F.sol)
  + straw([[38, 140, 26, 6], [40, 176, 24, -8], [36, 212, 28, 8], [42, 240, 20, -6], [100, 136, 30, 8], [104, 166, 28, -6], [98, 196, 30, 6], [106, 232, 26, -8], [186, 142, 26, -6], [190, 174, 24, 8], [184, 206, 28, -8], [188, 238, 24, 4]], F.blad, 7)
  + straw([[92, 82, 24, 0], [100, 98, 22, 4], [170, 80, 24, 2], [150, 98, 22, 0], [246, 124, 14, -8], [262, 154, 12, -10], [246, 186, 16, -6], [250, 218, 12, -12]], F.blad, 7) + straw([[60, 154, 14, 10], [118, 150, 16, 0], [110, 214, 18, 8], [198, 158, 14, -8], [200, 222, 14, -6], [46, 196, 14, 2]], F.bark, 5) + rem('M82 256 V116 L132 66', F.rod, 6) + rem('M172 256 V116 L222 66', F.rod, 6);
const foderhink = zoom(-56, -6, 1.02, blek(sh('M112 128 C146 136 150 104 164 74 L214 92 C204 122 216 150 220 200 H112 C108 180 106 156 112 128Z', F.bark) + HEST))
  + sh('M48 176 C60 138 100 128 150 128 C200 128 240 138 252 176Z', F.tra) + prick([[92, 158], [116, 146], [140, 154], [164, 144], [188, 156], [212, 158], [128, 166], [178, 168], [104, 170], [150, 170]], F.sol, 7) + prick([[78, 168], [152, 142], [200, 146], [226, 168]], F.brun, 6)
  + sh('M40 174 H260 L238 268 Q234 284 218 284 H82 Q66 284 62 268Z', F.rod) + st('M42 174 H258', INK, 24) + st('M42 174 H258', F.ros, 10) + st('M54 180 C60 262 240 262 246 180', INK, 16) + st('M54 180 C60 262 240 262 246 180', F.stal, 6) + ci(53, 180, 8, F.stal, 6) + ci(247, 180, 8, F.stal, 6) + rr(118, 230, 64, 22, 10, F.natt);

// ---- clothes and the whip
const stovel = (x) => at(x, 0, 1, sh('M-46 24 Q-6 14 36 24 L34 118 C32 158 38 178 52 196 Q70 214 96 220 Q112 226 112 250 V262 H-46 V214 C-40 170 -42 90 -46 24Z', F.natt) + sh('M-50 18 Q-6 6 40 18 V62 Q-4 74 -49 62Z', F.bark) + sh('M-48 258 H114 V272 H6 V284 H-48Z', INK, 6) + st('M-22 88 V178', F.sjo, 8) + st('M-40 206 Q-6 226 40 196', F.stal, 8) + st('M-46 210 H-62', INK, 14) + st('M-44 210 H-61', F.stal, 5) + ci(-62, 210, 7, F.sol, 5));
const ridstovlar = zoom(0, 0, 1, stovel(74) + stovel(180));
const ridspo = zoom(128, 128, .56, blek(D7.hast)) + st('M74 214 C24 214 22 272 58 262 C78 254 84 236 82 222', INK, 15) + st('M74 214 C24 214 22 272 58 262 C78 254 84 236 82 222', F.bark, 5) + rem('M240 50 L122 174', INK, 3) + st('M236 54 L126 170', F.gra, 4) + sh('M232 44 L262 12 Q280 12 282 30 L248 58Z', F.bark, 7) + rem('M126 170 L76 222', F.rod, 15) + st('M112 172 L124 184 M98 186 L110 198 M84 201 L96 213', INK, 5) + ci(70, 228, 13, F.stal, 7);

const stang = (x, y, h) => rr(x - 8, y, 16, h, 6, VIT, 7) + [[8, 16], [68, 76]].map(([t]) => rr(x - 13, y + 20 + t, 26, 16, 6, F.sol, 6)).join('');
const elstangsel = grasplan(246) + zoom(74, 26, .76, blek(D7.ko)) + st('M8 126 H292 M8 186 H292', INK, 15) + st('M8 126 H292 M8 186 H292', F.orange, 6) + stang(34, 90, 176) + stang(268, 90, 176)
  + at(-34, 6, .94, sh('M150 104 Q158 104 164 114 L212 194 Q218 208 204 210 H96 Q82 208 88 194 L136 114 Q142 104 150 104Z', F.sol) + fl('M160 124 L124 168 H146 L136 200 L178 154 H154Z', INK));

// Milk goes from the four cups on the udder through one hose into the can.
const kopp = (x) => at(x, 0, 1, sh('M-10 118 V104 H10 V118Z', F.ros, 6) + rr(-13, 114, 26, 52, 8, F.stal, 7) + st('M-13 126 H13', INK, 5));
const mjolkmaskin = blek(hel(VIT, lem(14, 30, 40, 288), lem(186, 30, 40, 200)) + sh('M10 10 H290 V60 Q200 84 10 66Z', VIT) + fl('M40 14 C70 10 110 12 118 14 C120 46 92 60 66 54 C46 48 36 32 40 14Z M220 14 H286 V48 C260 56 226 44 220 14Z', INK) + st('M16 270 H52', INK, 34))
  + sh('M66 58 C64 104 88 112 122 112 C158 112 180 104 178 58 Q122 40 66 58Z', F.rosa) + st('M82 164 C84 196 100 200 116 204 M108 164 C108 186 112 194 118 200 M136 164 C136 186 132 194 126 200 M162 164 C160 196 144 200 130 204', INK, 14) + st('M82 164 C84 196 100 200 116 204 M108 164 C108 186 112 194 118 200 M136 164 C136 186 132 194 126 200 M162 164 C160 196 144 200 130 204', F.gra, 4)
  + [82, 108, 136, 162].map(kopp).join('') + st('M122 232 C124 290 178 276 176 220 C174 176 196 152 228 158', INK, 20) + st('M122 232 C124 290 178 276 176 220 C174 176 196 152 228 158', VIT, 9) + sh('M98 206 Q122 190 146 206 V222 Q146 238 122 238 Q98 238 98 222Z', F.stal, 7)
  + sh('M208 172 C188 184 184 200 184 216 V270 Q184 284 198 284 H272 Q286 284 286 270 V216 C286 200 282 184 262 172Z', F.stal) + st('M186 224 H284', INK, 6) + rr(204, 152, 62, 22, 8, F.gra) + st('M204 240 V266', VIT, 8);
const sack_med_ull = zoom(168, 122, .54, blek(D30.far_djur)) + sh(ull(118, 92, 66, 40, 11, 26), VIT) + st('M78 78 q12 14 24 0 M122 64 q12 14 24 0 M104 100 q12 14 24 0 M148 92 q12 14 24 0', INK, 6)
  + sh('M44 116 C30 160 14 206 22 254 Q26 284 58 284 H180 Q212 284 216 254 C222 206 208 160 192 116 Q118 140 44 116Z', F.tra) + st('M46 118 Q118 142 190 118', INK, 26) + st('M46 118 Q118 142 190 118', F.ljus, 12) + st('M66 176 Q60 214 62 244 M176 176 Q180 200 178 220', F.bark, 7)
  + at(118, 212, .9, sh(ull(0, 0, 30, 20, 9, 15), VIT, 7)) + st('M106 208 q6 8 12 0 M120 218 q6 8 12 0', INK, 5);

// ---- the farm
const silo = golv(284) + zoom(6, 122, 1, rr(148, 66, 132, 96, 4, F.rod) + sh('M138 72 L166 24 H264 L292 72Z', F.gra) + rr(196, 104, 44, 58, 4, F.brun) + st('M196 104 L240 162 M240 104 L196 162', VIT, 6)).replace('translate(6 122)', 'translate(-2 122)')
  + sh('M34 78 C34 32 66 14 100 14 C134 14 166 32 166 78Z', F.gra) + rr(34, 76, 132, 208, 5, F.stal) + st('M36 118 H164 M36 160 H164 M36 202 H164 M36 244 H164', INK, 6) + st('M58 42 Q76 26 96 26', VIT, 7) + st('M124 78 V282 M148 78 V282 M124 98 H148 M124 138 H148 M124 180 H148 M124 222 H148 M124 262 H148', INK, 7) + rr(56, 252, 40, 32, 4, F.natt, 7);
const fluga = (x, y, s = 1) => at(x, y, s, el(-7, -9, 6, 10, F.is, 4, -35) + el(7, -9, 6, 10, F.is, 4, 35) + el(0, 2, 8, 10, INK, 0));
const godselhog = golv(284, 12, 288) + st('M92 92 q-12 -16 0 -30 q12 -14 0 -30 M140 70 q-12 -14 0 -28 q12 -12 0 -26', F.gra, 8) + sh('M16 282 C16 246 34 234 48 228 C46 196 66 182 80 180 C82 142 108 118 134 118 C164 118 178 140 182 160 C208 162 222 184 222 204 C254 212 272 240 276 282Z', F.brun)
  + st('M84 176 Q98 164 114 168 M184 164 Q180 184 166 188 M54 230 Q74 222 90 232 M222 206 Q220 224 204 230 M128 214 Q142 204 158 212', INK, 6) + straw([[112, 140, 22, 8], [70, 206, 20, -8], [150, 238, 24, 6], [94, 256, 22, -6], [214, 254, 22, 8], [182, 204, 16, -10], [40, 262, 18, 4]], F.sol, 7)
  + ror('M272 20 L212 142', F.tra, 7) + ror('M286 28 L258 14', F.tra, 7) + st('M226 160 L212 142 L190 132 M190 132 L170 170 M208 140 L190 180 M226 152 L210 188', INK, 17) + st('M226 156 L212 142 L190 134 M190 134 L170 170 M208 142 L190 180 M226 154 L210 188', F.stal, 5) + fluga(60, 134, 1) + fluga(34, 176, .85);
const himl = himmel(), trak = (x, y, s) => zoom(x, y, s, blek(B9.traktor));
// the harrow: curved tines combs the brown clods behind the tractor into fine earth
const pinne = (x) => rem(`M${x} 134 C${x - 34} 150 ${x - 34} 176 ${x - 8} 186 C${x + 6} 196 ${x - 2} 218 ${x - 14} 232`, F.rod, 8);
const harv = tavla('b1harv', himl + fl('M0 206 H300 V300 H0Z', F.bark) + fl('M168 206 H300 V300 H150Z', F.brun) + trak(132, 34, .66) + st('M-4 206 H160', INK, 7) + sh('M156 226 Q154 200 172 202 Q178 188 194 198 Q208 186 220 198 Q236 188 246 200 Q262 190 272 200 Q290 192 306 202 V306 H140Z', F.brun, 7)
  + st('M-4 230 H142 M-4 250 H140 M-4 270 H138', F.ljus, 6) + st('M196 224 q12 -8 22 2 M248 230 q12 -8 22 2 M178 254 q12 -8 22 2 M226 262 q14 -8 26 2', INK, 6) + pinne(40) + pinne(78) + pinne(116) + pinne(154) + ror('M20 130 H176', F.rod, 14) + ror('M50 128 L66 96 H132 L150 128', F.rod, 6) + ror('M170 130 L196 150', F.gra, 7));
const samaskin = tavla('b1saa', himl + fl('M0 212 H300 V300 H0Z', F.brun) + trak(140, 38, .66) + st('M-4 212 H304', INK, 7) + [34, 78, 122].map((x) => ror(`M${x + 12} 140 L${x} 214`, F.gra, 7) + sh(`M${x - 13} 210 L${x} 240 L${x + 13} 210Z`, F.stal, 6)).join('')
  + sh('M14 66 H172 L146 148 H40Z', F.rod) + sh('M20 66 q14 -20 32 -12 q18 -16 38 -2 q20 -14 38 0 q22 -6 38 14Z', F.sol, 7) + st('M8 68 H178', INK, 17) + st('M8 68 H178', F.ros, 5) + ror('M160 124 L204 152', F.gra, 7) + [[14, 262], [38, 266], [62, 260], [86, 266], [110, 260], [134, 266]].map(([x, y]) => el(x, y, 8, 5.5, F.sol, 5, -20)).join('') + st('M176 236 h22 M222 252 h24 M186 272 h24 M252 278 h22 M256 232 h20', INK, 6));
const komocka = grasplan(166) + zoom(150, 14, .5, blek(D7.ko)) + at(0, 14, 1, sh('M30 222 C14 196 50 172 92 172 C116 160 178 160 202 170 C248 168 282 190 272 218 C278 246 226 262 180 256 C146 268 98 266 78 254 C44 254 22 240 30 222Z', F.brun)
  + st('M72 214 C68 192 118 184 152 186 C196 186 226 196 220 214 C214 234 160 238 128 232 C104 226 108 208 138 206 C160 204 176 208 172 214', INK, 7)) + fluga(104, 118, 1.5) + st('M44 128 q8 -16 18 -2 q10 14 20 -4', INK, 5) + gras([[36, 192]]);
// one hoof from the front: two halves with a gap that opens downwards, the hair of the leg hanging over them, and the print it has left
const halva = 'M93 148 C62 144 34 164 24 196 C14 228 22 262 46 276 Q74 290 88 270 C98 240 86 190 93 148Z', andra = 'M103 148 C134 144 162 164 172 196 C182 228 174 262 150 276 Q122 290 108 270 C98 240 110 190 103 148Z';
const klov = sh('M196 154 C200 134 226 140 240 134 C262 126 288 142 286 168 C296 192 292 216 290 238 C292 266 270 282 248 278 C226 288 198 280 198 256 C188 232 200 212 194 192 Q190 172 196 154Z', F.tra) + fl('M239 256 C214 266 204 244 208 218 C212 192 224 172 236 158 C242 190 236 224 239 256Z M247 256 C272 266 282 244 278 218 C274 192 262 172 250 158 C244 190 250 224 247 256Z', F.brun)
  + sh(halva, F.brun) + sh(andra, F.brun) + st('M34 206 Q56 194 80 202 M30 236 Q54 224 80 232 M162 206 Q140 194 116 202 M166 236 Q142 224 116 232', F.tra, 6)
  + blek(sh('M52 10 H144 C140 48 138 74 144 96 C158 108 166 126 166 152 L148 146 L138 164 L122 152 L98 170 L74 152 L58 164 L48 146 L30 152 C30 126 38 108 52 96 C58 74 56 48 52 10Z', VIT) + fl('M56 14 H110 C114 42 102 62 84 64 C70 66 64 58 62 52 C62 38 58 26 56 14Z', INK) + st('M84 82 l-4 18 M114 78 l4 18 M62 118 l-6 14 M98 116 v18 M134 118 l6 14 M126 36 l2 18', INK, 6));
const hasttacke = golv(278) + zoom(2, 6, 1, blek(D7.hast)) + zoom(2, 6, 1, sh('M58 134 C82 126 118 138 148 116 L156 98 C172 108 192 112 208 108 C206 130 218 146 219 176 L216 214 Q190 222 176 206 L170 222 Q110 230 48 218 C44 180 42 150 58 134Z', F.sjo) + st('M52 202 Q110 214 174 206', F.sol, 9) + rem('M150 122 C168 136 190 136 210 128', F.sol, 6) + rem('M118 224 C140 250 160 246 178 212', F.sol, 5) + st('M80 152 V194 M112 154 V198 M144 146 V198', F.natt, 6));

const koh = (x, y, s) => zoom(x, y, s, D7.ko);
const kohage = tavla('b1hage', himl + K.trad(262, 96, .5) + mark(96, F.blad, 10) + [20, 84, 148, 212, 276].map((x) => rr(x - 7, 58, 14, 48, 4, F.tra, 6)).join('') + rr(-10, 72, 320, 12, 4, F.ljus, 6) + koh(4, 78, .5) + koh(148, 72, .5) + koh(78, 128, .52) + gras([[30, 232], [252, 222]])
  + [28, 150, 272].map((x) => rr(x - 9, 214, 18, 90, 5, F.tra, 7)).join('') + rr(-10, 258, 320, 18, 4, F.ljus, 7));
// the horse licks a hollow into the block
const saltsten = zoom(-104, -8, 1.12, blek(sh('M112 128 C146 136 150 104 164 74 L214 92 C204 122 206 160 206 290 H100 C104 200 102 156 112 128Z', F.bark) + HEST)) + at(0, 10, 1, ror('M242 200 V270', F.tra, 16) + sh('M206 112 V106 Q206 98 216 98 H274 Q286 98 286 110 V190 Q286 202 274 202 H214 Q204 202 204 190 V176 Q222 164 222 146 Q222 128 206 122Z', F.rosa) + st('M250 116 H266 M256 176 H270 M264 146 h.1', VIT, 8)
  + sh('M176 126 Q196 124 214 130 Q224 142 214 152 Q196 156 174 144Z', F.ros, 7)) + sh('M190 282 Q242 264 292 282Z', F.blad, 7);
const ridbana = (p) => {
  const st1 = (a, b, y, h) => { const n = Math.round((b - a) / 44); return Array.from({ length: n + 1 }, (_, i) => rr(a + (b - a) * i / n - 5, y - h, 10, h, 3, VIT, 5)).join('') + ror(`M${a} ${y - h * .72} H${b}`, VIT, 1).replace(/stroke-width="1"/g, 'stroke-width="4"'); };
  return sh('M50 74 H250 L292 270 H8Z', F.ljus) + st1(50, 250, 80, 34) + ror('M50 58 L10 246 M250 58 L290 246', VIT, 4)
    + ror('M42 158 V210 M94 158 V210', VIT, 5) + ror('M42 170 H94', F.rod, 5) + ror('M42 188 H94', F.sjo, 5) + at(82, 48, .67, B9.rida(p)) + st1(10, 290, 284, 40);
};
const alla = { trans, grimma, sadel, stigbygel, hastsko, ryktborste, hobal, foderhink, ridstovlar, ridbana, ridspo, elstangsel, mjolkmaskin, sack_med_ull, silo, godselhog, harv, samaskin, komocka, mule, klov, hasttacke, hovkrats, kohage, saltsten };
const plats = { hobal: [6, -8, .96], ridstovlar: [7, 8, .96], ridbana: [5, 0, .97], ridspo: [2, 0, .98], elstangsel: [6, 3, .96], mjolkmaskin: [10, 5, .96], sack_med_ull: [-8, 6, .93], klov: [-1, 4], stigbygel: [0, 4], hovkrats: [16, 10] };
export const B = Object.fromEntries(Object.entries(alla).map(([k, v]) => { const q = plats[k], f = (i) => at(q[0], q[1], q[2] || 1, i); return [k, !q ? v : typeof v === 'function' ? (p) => f(v(p)) : f(v)]; }));
