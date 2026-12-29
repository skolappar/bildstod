// The parts of animals: a pale animal, and only the part that is meant in full colour – drawn larger than life, so that it is
// what one sees (the same idea as the body in 18-kropp). The animals are those of the other files.
import * as K from './kit.mjs';
import { blek } from './delar.mjs';
import { hel, lem, oga, ogon, rosig, kind, le, glad, nos as nosen, SKALLE, djur, slang, rund, par } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { B as D54 } from './54-djur3.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff';
const klipp = (n, d, i) => `<clipPath id="dk-${n}"><path d="${d}"/></clipPath><g clip-path="url(#dk-${n})">${i}</g>`;
// Larger or smaller with the line as wide as everywhere else.
export const zoom = (x, y, s, i) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`));
const pt = (x, y, r, v) => [x + Math.cos(v * Math.PI / 180) * r, y + Math.sin(v * Math.PI / 180) * r];
const n1 = (q) => q.map((v) => v.toFixed(1)).join(' ');

const rav = blek(zoom(62, 65, .8, D30.rav));
const svansform = 'M134 244 C84 262 20 226 12 158 C6 104 48 88 48 52 C48 34 42 22 34 12 C92 12 152 58 160 124 C164 170 156 204 150 226 Q146 240 134 244Z';
const svans = rav + sh(svansform, F.rav) + fl('M44 16 C94 18 142 56 156 108 L136 90 L118 110 L98 82 L78 102 L64 76 L46 80 C54 60 56 38 44 16Z', VIT) + st('M42 82 L64 76 L78 102 L98 82 L118 110 L136 90 L156 108', INK, 7) + st('M46 134 Q44 172 74 202 M88 134 Q86 172 112 206', INK, 7) + st(svansform);

const bjornhuvud = ci(-54, -48, 20, F.brun) + ci(54, -48, 20, F.brun) + ci(-54, -48, 8, F.tra, 0) + ci(54, -48, 8, F.tra, 0) + sh(SKALLE, F.brun) + el(0, 30, 36, 26, F.ljus, 6) + ogon(0, -4) + glad(0, 38, 13) + at(0, 20, 1.5, nosen(0, 0));

// Long soft fur: a shaggy outline and wavy hairs, no scales and no spikes.
const palsform = 'M150 58 C132 40 118 44 122 56 C104 42 88 52 94 66 C74 58 58 74 68 88 C46 88 38 108 52 118 C30 124 24 146 40 152 C18 166 18 188 34 192 C14 212 14 236 22 262 C38 262 50 250 54 238 C52 258 60 274 74 280 C88 272 94 256 94 242 C98 262 108 274 122 280 C136 270 140 256 140 242 C146 262 156 274 170 280 C184 270 188 254 188 240 C196 256 208 266 224 268 C230 250 230 236 226 222 C240 226 250 222 256 214 C246 196 244 180 246 160 L230 70Z';
const pals = blek([58, 104, 150, 194].map((x) => hel(F.brun, lem(x, 230, 34, 286))).join('')) + sh(palsform, F.bark)
  + st('M92 92 C84 112 100 124 88 148 M128 84 C120 106 136 118 124 142 M70 142 C62 164 78 176 64 202 M108 158 C100 178 116 192 104 218 M146 148 C138 170 154 182 144 208 M184 166 C176 186 192 198 182 222 M218 170 C212 188 224 196 218 214', F.brun, 8) + st('M108 74 C102 94 114 104 108 122 M66 104 C58 116 70 126 62 134 M88 168 C80 190 96 200 86 226 M128 172 C122 192 136 204 126 228 M166 168 C160 188 172 198 164 224 M46 180 C40 198 50 210 44 230', F.ljus, 6)
  + blek(at(214, 96, .96, bjornhuvud));

const fjaderform = 'M0 -140 C34 -122 54 -84 56 -44 L42 -34 L57 -22 C57 14 46 52 26 78 L16 70 L14 92 Q0 104 -14 92 C-30 72 -44 46 -50 16 L-34 6 L-54 -8 C-60 -60 -40 -116 0 -140Z';
const fjader = blek(zoom(-2, 118, .62, D7.fagel)) + at(196, 142, 1, sh(fjaderform, F.sjo) + st('M4 -76 L30 -96 M4 -40 L38 -62 M4 -4 L36 -26 M4 32 L36 10 M4 64 L24 48 M-4 -76 L-30 -92 M-4 -40 L-40 -58 M-4 32 L-34 14 M-4 64 L-24 50', F.natt, 7) + ror('M0 -104 C-4 -20 4 60 0 138', F.gradde, 3), 24);

const fagelkropp = sh('M66 178 L22 152 Q14 148 20 162 L30 182 L18 196 Q16 206 28 204 L76 212Z', F.natt) + sh('M250 124 L288 138 L250 154Z', F.sol) + sh('M184 62 C230 60 256 94 254 134 C254 196 214 246 150 246 C96 246 58 216 56 176 C90 182 116 160 124 124 C130 86 150 64 184 62Z', F.sjo) + fl('M252 152 C246 204 210 246 150 246 C158 208 202 162 252 152Z', F.gradde) + st('M254 134 C254 196 214 246 150 246') + oga(208, 114, 1.1) + rosig(210, 142);
const penna = (x, y, l, v, b, c) => at(x, y, 1, sh(`M0 ${-b * .5} C${l * .4} ${-b * .7} ${l * .8} ${-b * .7} ${l} 0 C${l * .85} ${b * .6} ${l * .4} ${b * .7} 0 ${b * .5}Z`, c, 7), v);
const vinge = blek(at(48, 66, .84, fagelkropp) + st('M160 274 V284 M186 274 V284', INK, 8))
  + [[166, 216, 96, 158], [160, 190, 118, 170], [152, 162, 132, 181], [142, 134, 134, 192], [130, 106, 126, 205], [120, 84, 110, 220], [116, 68, 88, 240]].map(([x, y, l, v]) => penna(x + 4, y, l, v, 36, F.natt)).join('')
  + [[176, 212, 62, 158], [170, 186, 68, 170], [162, 158, 72, 181], [152, 130, 72, 193], [140, 102, 66, 207], [128, 78, 52, 226]].map(([x, y, l, v]) => penna(x + 2, y, l, v, 34, F.sjo)).join('')
  + sh('M192 222 C184 234 168 230 164 214 C158 170 138 116 110 72 C102 56 116 44 130 56 C164 98 196 164 192 222Z', F.sjo);

const nabb = blek(sh('M14 306 C12 250 22 210 24 156 C24 92 58 56 98 56 C142 56 160 92 156 134 C152 176 176 220 176 306Z', INK) + fl('M74 172 C96 186 130 182 152 166 C152 196 168 230 168 262 C140 276 96 270 82 236 C74 214 70 190 74 172Z', F.gradde) + ci(92, 118, 34, F.sjo, 0) + ci(92, 118, 26, VIT, 0) + oga(94, 118, 1.35))
  + sh('M126 92 C170 34 252 38 284 104 C298 140 296 186 280 214 C262 176 212 162 138 170Z', F.orange) + fl('M244 60 C264 72 278 90 284 112 C294 144 290 180 279 204 C268 184 250 174 232 168 C250 132 254 96 244 60Z', INK) + fl('M142 86 C172 56 210 50 236 60 Q184 66 154 96Z', F.sol) + st('M130 128 C180 118 224 120 248 130', INK, 7) + el(156, 104, 6, 4, INK, 0);

const klon = (x, y, v, d) => at(x, y, 1, `<g transform="scale(${d} 1)">` + sh('M-22 -8 C-28 40 -10 84 34 104 C18 70 18 30 22 -8 Q0 -22 -22 -8Z', INK, 7) + st('M-8 10 C-8 36 0 56 10 70', F.gra, 7) + '</g>', v);
const klo = blek(ror('M150 32 V112', F.sol, 46) + st('M130 46 Q150 56 170 46 M130 72 Q150 82 170 72', INK, 6) + ror('M150 120 L62 160 M150 120 L238 160 M150 120 V176', F.sol, 38) + st('M96 130 L106 154 M204 130 L194 154 M134 156 Q150 164 166 156', INK, 6)) + klon(52, 168, 14, 1) + klon(150, 184, 0, 1) + klon(248, 168, -14, -1);

const hov = zoom(3, 106, .66, blek(K.spegla(D7.hast))) + blek(sh('M168 14 H262 C258 60 246 104 250 136 C254 156 264 164 264 182 L168 188 C168 168 180 156 180 132 C180 96 170 60 168 14Z', F.bark) + st('M186 92 Q200 100 214 94', INK, 6))
  + sh('M164 196 Q214 176 266 192 L288 264 Q292 284 274 284 H152 Q134 284 140 264Z', F.brun) + st('M182 216 L170 260 M214 212 V262 M246 214 L256 256', INK, 7) + sh('M152 172 L160 208 L176 196 L188 214 L204 200 L222 214 L236 198 L254 210 L268 192 L276 166 Q214 190 152 172Z', F.stal, 7).replace(/^.*$/, blek);

const gethuvud = par(sh('M40 -26 C64 -44 96 -36 104 -20 C94 -4 66 -2 44 -8Z', F.gradde) + fl('M58 -23 Q78 -30 92 -20 Q76 -12 58 -15Z', F.rosa)) + sh('M-20 46 C-24 66 -22 78 -16 90 L-6 82 L2 108 L10 84 L17 88 C22 76 22 64 20 46Z', F.stal)
  + sh('M0 -50 C38 -50 56 -30 50 2 C46 24 36 40 30 48 Q0 66 -30 48 C-36 40 -46 24 -50 2 C-56 -30 -38 -50 0 -50Z', F.gradde) + fl('M-10 -46 H10 L14 6 Q0 14 -14 6Z', F.tra) + ogon(0, -4, 28) + kind(0, 18, 36) + el(-9, 28, 4, 5, INK, 0) + el(9, 28, 4, 5, INK, 0) + glad(0, 40, 12);
const horn_pa_djur = blek(zoom(150, 184, 1.02, gethuvud)) + at(150, 184, 1, par(sh('M6 -44 C2 -104 30 -164 88 -170 C120 -172 140 -150 136 -118 C126 -132 108 -138 92 -126 C70 -110 56 -76 50 -36 Q28 -52 6 -44Z', F.bark) + st('M8 -78 L52 -62 M20 -112 L64 -92 M44 -142 L82 -116 M78 -164 L100 -128', INK, 7)));

const manform = (() => { const n = 13, a = 360 / n, r = 106, l = 143, q = (k, v) => n1(pt(150, 150, k, v - 90)); return 'M' + q(r, 0) + Array.from({ length: n }, (_, i) => ` C${q(l - 6, i * a + 2)} ${q(l + 2, i * a + a * .45)} ${q(l, i * a + a * .8)} Q${q(l - 18, i * a + a * .8)} ${q(r, i * a + a)}`).join('') + 'Z'; })();
const lejonman = sh(manform, F.bark) + st(Array.from({ length: 13 }, (_, i) => `M${n1(pt(150, 150, 92, i * 360 / 13 - 74))} Q${n1(pt(150, 150, 108, i * 360 / 13 - 76))} ${n1(pt(150, 150, 122, i * 360 / 13 - 68))}`).join(' '), F.brun, 8)
  + blek(zoom(150, 154, 1.2, ci(-52, -48, 17, F.sol) + ci(52, -48, 17, F.sol) + sh('M0 -56 C44 -56 64 -26 64 6 C64 40 40 58 0 58 C-40 58 -64 40 -64 6 C-64 -26 -44 -56 0 -56Z', F.sol) + el(0, 34, 32, 20, VIT, 0) + ogon(0, 0, 28) + kind(0, 24, 48) + le(0, 34, 15) + at(0, 21, 1.3, nosen(0, 0, F.brun))));

// The elephant from the front: the trunk or the tusks.
const elefant = K.spegla(sh('M196 60 C238 14 292 40 290 100 C288 152 250 180 206 160Z', F.gra) + fl('M212 72 C240 42 276 58 274 102 C272 138 246 156 214 144Z', F.rosa)) + sh('M196 60 C238 14 292 40 290 100 C288 152 250 180 206 160Z', F.gra) + fl('M212 72 C240 42 276 58 274 102 C272 138 246 156 214 144Z', F.rosa)
  + sh('M150 20 C206 20 226 60 222 108 C218 156 190 184 150 184 C110 184 82 156 78 108 C74 60 94 20 150 20Z', F.gra) + ogon(150, 92, 44, 1.15) + kind(150, 122, 56);
const snabelform = [[150, 104, 31], [150, 150, 31], [148, 200, 27], [160, 244, 23], [200, 262, 19], [232, 238, 16], [230, 208, 15]];
const snabeln = (c) => hel(c, slang(snabelform), rund(150, 104, 31)) + st('M124 134 Q150 146 176 134 M122 160 Q150 172 178 160 M122 188 Q148 200 174 188 M130 216 Q152 220 172 206 M150 246 Q166 236 170 224', INK, 6) + el(230, 202, 11, 5, INK, 0);
const snabel = blek(elefant) + snabeln(F.gra);

const betar = blek(elefant + fl(slang([[150, 120, 30], [150, 160, 27], [150, 220, 22], [150, 262, 18]]), F.gra) + st('M123 146 C126 190 130 230 131 260 Q134 284 150 284 Q166 284 169 260 C170 230 174 190 177 146 M126 144 Q150 154 174 144 M126 170 Q150 180 174 170 M130 198 Q150 206 170 198 M132 226 Q150 234 168 226', INK, 7))
  + [1, -1].map((d) => `<g transform="translate(150 0) scale(${d} 1)">` + sh('M36 150 C32 220 52 272 100 276 C124 276 138 256 140 226 C122 238 106 234 96 214 C86 194 84 172 84 146 Q60 134 36 150Z', F.gradde) + st('M52 160 C52 210 64 246 90 256', F.ljus, 9) + '</g>').join('');

const fena = blek(at(8, 50, .92, D30.haj)) + sh('M88 164 C94 86 142 22 226 12 C206 60 210 118 238 158 Q160 140 88 164Z', F.gra) + st('M122 134 C130 96 152 66 182 48 M158 128 C162 104 172 86 186 72', INK, 7);

const fiskkropp = 'M50 158 C78 86 144 50 206 56 C256 62 288 112 288 158 C288 202 252 248 200 254 C138 260 76 224 50 158Z';
// The lid of the gills stands open: under it the red gills, like the teeth of a comb.
const galar = blek(sh('M62 158 C44 122 30 104 12 102 C20 126 22 142 20 158 C22 176 20 194 12 218 C30 214 46 194 62 158Z', F.rav) + sh('M108 82 C118 44 158 22 196 30 C194 44 196 54 202 62Z', F.rav) + sh(fiskkropp, F.orange) + st('M64 160 q10 14 20 0 M84 128 q8 12 16 0 M84 192 q8 12 16 0', INK, 5) + oga(252, 130, 1.3) + rosig(246, 164) + st('M264 180 Q276 186 284 176', INK, 6))
  + (() => { const d = Array.from({ length: 9 }, (_, i) => { const t = (i - 4) / 4, y = 158 + t * 66, x = 176 + t * t * 26, l = 66 - t * t * 26; return `M${x + 14} ${y} Q${x - l * .5} ${y + t * 2 - 6} ${x - l} ${y + t * 14}`; }).join(' '); return st(d, INK, 24) + st(d, F.rod, 11); })()
  + blek(fl('M214 72 C168 122 168 194 214 244 L240 230 V86Z', F.orange)) + st('M214 72 C168 122 168 194 214 244', INK, 12) + [[86, 76, 11], [60, 48, 14], [88, 22, 9]].map(([x, y, r]) => ci(x, y, r, F.is, 7)).join('');

const taggarna = (r, l, n) => { const p = []; for (let i = 0; i <= n; i++) { const v = Math.PI * (1.05 - i * 1.0 / n); p.push(`${(128 + Math.cos(v) * r).toFixed(1)} ${(216 - Math.sin(v) * r * 1.24).toFixed(1)}`); if (i < n) { const u = v - .5 * Math.PI / n; p.push(`${(128 + Math.cos(u) * l).toFixed(1)} ${(216 - Math.sin(u) * l * 1.38).toFixed(1)}`); } } return 'M' + p.join(' L'); };
const taggar = blek(at(0, 12, 1, [84, 156].map((x) => hel(F.ljus, lem(x, 220, 32, 264))).join('') + hel(F.ljus, 'M60 200 H164 C178 160 214 146 238 166 C254 180 260 192 272 198 C288 204 290 218 282 226 C262 246 226 244 196 244 H76 C58 240 54 220 60 200Z', lem(52, 214, 34, 268), lem(124, 214, 34, 268)) + oga(240, 192) + rosig(228, 216) + ci(282, 206, 9, INK, 0) + st('M250 220 Q260 226 270 220', INK, 6)))
  + sh(taggarna(92, 122, 10) + ' C214 190 206 200 200 208 L212 226 L188 226 L190 250 L166 236 L154 256 L138 236 L120 256 L106 236 L86 252 L78 232 L52 244 L54 224 L30 226Z', F.brun)
  + st([[56, 178, -28], [82, 142, -16], [122, 120, 0], [162, 134, 14], [190, 168, 26], [86, 192, -14], [122, 172, 0], [156, 190, 12]].map(([x, y, d]) => `M${x} ${y} l${d * .6} ${-26}`).join(' '), F.ljus, 8);

const snigelskal = blek(at(0, 12, 1, D7.snigel)) + ci(112, 146, 100, F.rav) + st('M118 240 C44 230 28 164 56 118 C82 78 148 78 170 122 C186 162 160 194 126 192 C94 188 88 150 112 142', INK, 9);

const tass = blek(zoom(76, 2, .76, K.spegla(D7.hund)) + ror('M186 172 C176 190 160 200 140 206', F.tra, 40))
  + hel(F.tra, 'M100 150 C150 150 176 186 174 226 C172 268 140 286 100 286 C60 286 28 268 26 226 C24 186 50 150 100 150Z', rund(46, 172, 22), rund(82, 152, 25), rund(120, 152, 25), rund(156, 172, 22)) + fl('M100 196 C124 196 142 220 140 240 C136 260 114 252 100 252 C86 252 64 260 60 240 C58 220 76 196 100 196Z', INK) + el(48, 180, 12, 17, INK, 0, -22) + el(82, 158, 13, 19, INK, 0, -8) + el(118, 158, 13, 19, INK, 0, 8) + el(152, 180, 12, 17, INK, 0, 22);

const kattoron = sh('M-70 -8 L-66 -84 Q-62 -92 -54 -86 L-14 -56Z M70 -8 L66 -84 Q62 -92 54 -86 L14 -56Z', F.gra) + fl('M-58 -40 L-55 -70 L-36 -55Z M58 -40 L55 -70 L36 -55Z', F.rosa);
const morrhar = blek(zoom(150, 156, 1.32, kattoron + sh(SKALLE, F.gra) + fl('M0 12 C20 10 44 20 42 36 C40 54 20 58 0 58 C-20 58 -40 54 -42 36 C-44 20 -20 10 0 12Z', VIT) + ogon(0, -6) + le(0, 32, 14) + nosen(0, 22, F.ros)))
  + at(150, 156, 1, par(st('M44 30 Q92 8 138 6 M48 42 Q96 32 140 40 M48 54 Q94 58 136 74 M42 66 Q84 82 120 106', INK, 9) + ci(34, 34, 4.5, INK, 0) + ci(36, 50, 4.5, INK, 0) + ci(28, 60, 4.5, INK, 0)));

const hundora = 'M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z';
const nos = blek(zoom(150, 142, 1.34, sh('M-24 -56 Q-14 -80 8 -88 Q6 -76 12 -72 Q20 -78 28 -76 Q22 -66 26 -54 Q0 -44 -24 -56Z', F.tra) + sh(SKALLE, F.tra) + el(0, 28, 50, 32, F.gradde, 0) + ogon(0, -22, 36) + st('M0 30 V44 M-20 46 Q-10 58 0 46 Q10 58 20 46', INK, 6) + par(sh(hundora, F.bark))))
  + sh('M86 134 Q92 118 118 116 Q150 110 182 116 Q208 118 214 134 C218 164 184 192 150 194 C116 192 82 164 86 134Z', INK) + fl('M104 130 Q126 120 154 124 Q160 130 150 136 Q124 134 110 142 Q100 140 104 130Z', VIT) + el(122, 160, 11, 8, F.gra, 0, 24) + el(178, 160, 11, 8, F.gra, 0, -24);

const tuppkam = blek(sh('M218 156 L290 178 L218 204Z', F.sol) + sh('M142 104 C196 104 226 140 220 186 C214 220 232 262 236 306 H50 C70 262 72 230 70 184 C70 136 96 104 142 104Z', F.bark) + sh('M70 236 L94 266 L116 242 L142 274 L166 242 L190 266 L222 232 L240 306 H46Z', F.sol) + sh('M208 200 C188 226 190 258 208 258 C228 256 228 226 224 202Z', F.rod) + oga(166, 158, 1.4) + rosig(152, 188))
  + sh('M80 134 C46 124 18 88 36 72 C48 64 62 76 72 88 C58 54 66 22 88 24 C104 26 108 50 112 66 C112 30 126 6 146 10 C168 14 166 46 164 66 C172 42 190 28 206 38 C222 50 208 78 196 92 C210 86 226 90 226 104 C222 122 208 132 200 138 C176 106 112 100 80 134Z', F.rod) + st('M78 104 Q86 110 90 118 M114 84 Q118 94 118 102 M160 84 Q158 94 158 102', '#8c2f2a', 7);

const puckel = blek(at(4, 14, 1, D30.kamel)) + sh('M42 178 C36 118 52 60 84 60 C106 60 114 96 119 126 C124 96 134 60 158 60 C190 62 204 122 192 178 C176 192 156 168 118 170 C82 170 56 190 42 178Z', F.tra) + st('M64 88 Q73 102 84 90 Q94 102 105 88 M138 88 Q148 102 158 90 Q169 102 179 88', F.brun, 8);

const kangurupung = blek(at(14, 8, .98, D54.kanguru) + at(190, 170, 1.2, sh('M-20 -16 L-34 -50 Q-14 -50 -6 -28Z M20 -16 L34 -50 Q14 -50 6 -28Z', F.tra, 7) + sh('M0 -34 C24 -34 34 -18 32 0 C30 22 16 40 0 40 C-16 40 -30 22 -32 0 C-34 -18 -24 -34 0 -34Z', F.tra, 7) + ogon(0, -6, 14, .75) + el(0, 10, 8, 6, INK, 0) + st('M-7 19 Q0 24 7 19', INK, 5)))
  + sh('M126 200 C146 212 166 216 190 216 C212 216 228 210 240 200 Q250 194 254 208 C262 236 258 264 238 276 C216 288 160 288 138 276 C114 262 106 232 112 208 Q116 194 126 200Z', F.tra) + st('M134 246 q4 14 16 20 M156 242 q2 12 12 18 M230 246 q-4 14 -16 20', INK, 6)
  + blek([164, 216].map((x) => sh(`M${x - 13} 214 C${x - 15} 196 ${x + 15} 196 ${x + 13} 214 Q${x} 230 ${x - 13} 214Z`, F.tra, 7)).join(''));

const kohuvud = sh('M-40 -50 C-62 -56 -64 -76 -54 -90 C-46 -78 -34 -72 -20 -60Z M40 -50 C62 -56 64 -76 54 -90 C46 -78 34 -72 20 -60Z', F.gradde) + par(sh('M64 -28 C92 -52 110 -34 102 -16 C94 0 78 2 68 -4Z', INK)) + sh(SKALLE, VIT) + fl('M12 -60 C56 -56 76 -26 74 8 C60 26 24 24 12 0 C2 -20 2 -44 12 -60Z', INK) + ci(30, -4, 18, VIT, 0) + ogon(0, -4) + el(0, 38, 56, 28, F.rosa) + el(-20, 30, 6, 7, INK, 0) + el(20, 30, 6, 7, INK, 0) + glad(0, 46, 16);
const juver = blek(djur(VIT, { bak: ror('M34 120 C10 122 14 160 16 176', VIT, 7) + sh('M16 168 Q0 190 12 208 Q32 198 24 170Z', INK, 6), kropp: 'M26 138 C24 92 56 74 116 76 C176 78 222 90 224 134 C226 176 190 188 124 188 C60 188 28 180 26 138Z', ben: [28, 190], bort: [50, 170], w: 34, y: 284, hov: F.brun, hx: 206, hy: 92, h: at(0, 0, .8, kohuvud), monster: fl('M46 92 C70 80 104 80 116 84 C120 116 96 132 76 126 C54 122 40 108 46 92Z M132 132 q30 -10 34 12 q-8 20 -30 14 q-14 -10 -4 -26Z', INK) }))
  + st('M94 240 V268 M120 246 V276 M146 246 V276 M172 240 V268', INK, 27) + st('M94 240 V268 M120 246 V276 M146 246 V276 M172 240 V268', F.ros, 14) + sh('M72 182 C62 222 80 256 133 256 C186 256 204 222 194 182 Q133 168 72 182Z', F.ros) + st('M94 200 Q92 222 106 236', F.rosa, 9);

const antenner = blek(at(26, 66, .82, D7.fjaril.replace(/<path d="M138 72 C132 44[^>]*>/, '').replace(/<ellipse cx="(102|198)" cy="31"[^>]*>/g, ''))) + ror('M136 122 C130 74 100 44 62 42 M164 122 C170 74 200 44 238 42', F.orange, 9) + ci(52, 42, 21, F.orange) + ci(248, 42, 21, F.orange);

const bakdel = 'M166 122 C132 82 78 88 50 132 C30 166 34 206 48 236 C96 232 146 204 168 164 C176 148 176 134 166 122Z';
const gadd = blek(sh('M190 108 C150 74 112 34 130 16 C152 2 192 54 204 100Z M208 104 C196 60 200 12 224 14 C248 20 240 72 226 108Z', F.is) + st('M184 164 L172 200 L184 230 M206 166 L212 202 L232 226 M224 156 L250 180 L272 190', INK, 9) + sh('M160 136 C164 108 196 96 218 106 C238 116 240 148 224 162 C202 176 166 170 160 136Z', INK) + st('M256 98 C258 82 268 74 280 72', INK, 7) + ci(250, 130, 33, F.sol) + oga(258, 124, 1) + st('M256 146 Q266 148 272 140', INK, 6)
  + sh(bakdel, F.sol) + klipp('gadd', bakdel, st('M130 80 Q160 130 134 220 M82 82 Q112 150 84 244', INK, 25)) + sh(bakdel, 'none')) + sh('M32 212 Q56 212 74 234 C60 258 40 276 12 288 C20 262 26 238 32 212Z', INK, 6) + st('M46 232 Q40 248 32 260', F.gra, 6);

const fjallkropp = 'M44 152 C72 78 136 46 196 50 C214 90 214 214 194 254 C132 256 74 226 44 152Z';
const fiskfjall = blek(sh('M58 152 C42 116 28 98 10 96 C18 120 20 136 18 152 C20 170 18 188 10 212 C28 208 44 188 58 152Z', F.rav) + sh('M108 74 C118 38 156 16 198 24 C196 38 200 48 204 56Z M130 236 C126 262 140 280 164 284 C176 270 182 256 184 242Z', F.rav) + sh('M190 50 C250 50 288 106 288 152 C288 198 250 252 190 254 C214 206 214 98 190 50Z', F.orange) + oga(246, 132, 1.3) + rosig(238, 166) + st('M260 178 Q272 184 282 174', INK, 6))
  + sh(fjallkropp, F.sjo) + klipp('fjall', fjallkropp, Array.from({ length: 9 }, (_, i) => Array.from({ length: 8 }, (_, j) => ci(50 + i * 21, 26 + j * 38 + (i % 2) * 19, 24, [F.sjo, F.blad, F.tall][(i + j * 2) % 3], 7)).join('')).join('')) + sh(fjallkropp, 'none');

const alla = { svans, pals, fjader, vinge, nabb, klo, hov, horn_pa_djur, lejonman, snabel, betar, fena, galar, taggar, snigelskal, tass, morrhar, nos, tuppkam, puckel, kangurupung, juver, antenner, gadd, fiskfjall };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { pals: [-1, -10], fjader: [8, 4, .98], vinge: [6, 24, .94], klo: [2, 8, .98], nabb: [0, 6, .98], horn_pa_djur: [2, -2], lejonman: [5, 3, .97], fena: [4, -2], galar: [0, 16], taggar: [6, -6, .98], snigelskal: [2, -8], tass: [-5, -4], nos: [0, 26], puckel: [-1, -10], kangurupung: [-8, -2], juver: [5, 0, .98], antenner: [0, 1] };
export const B = Object.fromEntries(Object.entries(alla).map(([k, v]) => { const [x, y, s] = plats[k] || []; return [k, plats[k] ? at(x, y, s || 1, v) : v]; }));
