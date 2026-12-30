// Where things are, part three (241-lage1 and 261-lage2 are the first): exactly two things in every picture, both large and both in colour.
// The same ball, box, roof, book, bear and bird as in 241-lage1, the same wall wherever something hangs on it.
import * as K from './kit.mjs';
import { barn, armen, tofs } from './delar.mjs';
import { stor } from './120-lugn2.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as DJUR2 } from './30-djur2.mjs';
import { B as DJUR4 } from './55-djur4.mjs';
import { B as SAKER } from './8-saker.mjs';
import { B as MOBEL } from './44-mobler.mjs';
import { B as MAT } from './6-mat.mjs';
import { B as KLADER } from './84-klader3.mjs';
import { B as HEM } from './109-hem6.mjs';
import { oga, rosig, kind, le, nos, ogon, SKALLE, TOFS, par } from './54-djur3.mjs';
const { nara, F, INK, st, sh, fl, el, ci, rr, ror, at } = K, VIT = '#fff', GOLV = 284, golv = K.golv(GOLV, 10, 290);

// ---- helpers
const RAM = 'M36 10 H264 Q290 10 290 36 V264 Q290 290 264 290 H36 Q10 290 10 264 V36 Q10 10 36 10Z';
const tavla = (id, i) => `<clipPath id="lu-${id}"><path d="${RAM}"/></clipPath><g clip-path="url(#lu-${id})">${i}</g>` + st(RAM);
const tunn = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * s ** -.6).toFixed(2)}"`), r);   // small, with a somewhat thinner line
const mitt = (i, y = 150) => at(-150, -y, 1, i);                                                                                                       // a whole picture round 0,0
const utan = (p) => ({ ...p, glasogon: false });
// the wall of spindeln_pa_vaggen
const vaggen = (id, i) => tavla(id, fl('M0 0 H300 V300 H0Z', F.gradde) + st([40, 95, 150, 205, 260].map((x) => `M${x} 0 V240`).join(' '), F.rosa, 14) + fl('M0 262 H300 V300 H0Z', F.ljus) + st('M0 262 H300', INK, 7) + rr(-10, 236, 320, 26, 0, VIT, 7) + i);

// ---- from 241-lage1: ball, box, roof, dog, bird, bear
const boll = (x, y, r = 46) => ci(x, y, r, F.rod) + st(`M${x - r * .8} ${y - r * .35} Q${x} ${y + r * .25} ${x + r * .8} ${y - r * .35}`, VIT, 9);
const lb = 122, lh = 98, stangd = (x, y, s = 1) => stor(x, y, s, sh(`M-61 ${-lh} L-47 ${-lh - 28} H47 L61 ${-lh}Z`, F.ljus) + rr(-61, -lh, lb, lh, 4, F.tra) + fl(`M-9 ${-lh - 24} H9 V${-lh + 34} H-9Z`, F.gradde) + st(`M-61 ${-lh} H61`));
const taket = 172, hustak = rr(38, 246, 224, 60, 0, F.gradde) + rr(196, 104, 44, 84, 4, F.gra) + rr(188, 94, 60, 20, 6, F.gra) + sh(`M62 ${taket} H238 L288 262 H12Z`, F.rod) + st('M50 202 q12 14 25 0' + ' q12.5 14 25 0'.repeat(7) + ' M36 230 q14 16 28.5 0' + ' q14 16 28.5 0'.repeat(7), INK, 6);
const HUNDORON = 'M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z M46 -52 C84 -66 106 -28 98 18 C94 42 70 40 66 16 C64 -10 58 -26 46 -52Z';
const hundhuvud = sh(TOFS, F.tra) + sh(SKALLE, F.tra) + el(0, 32, 38, 26, F.gradde, 0) + ogon(0, 0) + kind(0, 26, 56) + sh('M-9 42 V52 Q0 64 9 52 V42Z', F.ros, 5) + le(0, 38, 19) + at(0, 18, 1.35, nos(0, 0)) + sh(HUNDORON, F.bark);
const halsband = st('M-40 62 Q0 86 40 62', INK, 23) + st('M-40 62 Q0 86 40 62', F.rod, 10) + ci(0, 78, 10, F.sol, 6);
const sitthund = ror('M52 116 C92 112 96 84 84 62', F.tra, 16) + sh('M-46 40 C-62 74 -68 104 -58 132 H58 C68 104 62 74 46 40Z', F.tra) + halsband + st('M0 128 V104', INK, 6) + [-24, 24].map((x) => el(x, 126, 22, 14, F.tra) + st(`M${x} 127 V137`, INK, 5)).join('') + hundhuvud;   // sitting towards us, its feet at y 140
const fagel = st('M136 218 V250 M172 218 V250', INK, 8) + sh('M66 158 L22 124 Q14 118 20 134 L30 156 L18 172 Q16 182 28 180 L76 190Z', F.natt) + sh('M250 104 L288 118 L250 134Z', F.sol)
  + sh('M184 42 C230 40 256 74 254 114 C254 176 214 226 150 226 C96 226 58 196 56 156 C90 162 116 140 124 104 C130 66 150 44 184 42Z', F.sjo) + fl('M252 132 C246 184 210 226 150 226 C158 188 202 142 252 132Z', F.gradde) + st('M254 114 C254 176 214 226 150 226') + sh('M84 156 C112 140 160 146 176 168 C170 200 118 210 92 186Z', F.natt) + oga(208, 94, 1.1) + rosig(210, 122);
const fageln = (x, y, s) => stor(x - 154 * s, y - 250 * s, s, fagel);                                                                              // its feet at x,y
const nhuvud = ci(-20, -22, 10, F.tra, 7) + ci(20, -22, 10, F.tra, 7) + el(0, 0, 30, 27, F.tra) + el(0, 9, 14, 10.5, F.gradde, 0) + ci(-11, -5, 4.5, INK, 0) + ci(11, -5, 4.5, INK, 0) + el(0, 5, 5, 3.5, INK, 0) + st('M-6 12 Q0 17 6 12', INK, 3);
// the mouse of 54-djur3 sitting, without its piece of cheese; its feet at y 272
const musen = ror('M196 254 C250 270 292 240 276 206 C264 184 240 196 250 214', F.rosa, 5) + sh('M150 146 C200 146 218 200 214 236 C210 268 180 272 150 272 C120 272 90 268 86 236 C82 200 100 146 150 146Z', F.gra) + el(150, 226, 34, 34, VIT, 0) + el(114, 270, 26, 11, F.rosa, 7) + el(186, 270, 26, 11, F.rosa, 7) + ci(120, 210, 12, F.rosa, 7) + ci(180, 210, 12, F.rosa, 7)
  + at(150, 112, 1, par(ci(-70, -48, 42, F.gra) + ci(-70, -48, 26, F.rosa, 0)) + sh('M0 -54 C48 -54 72 -26 70 4 C66 38 32 54 0 64 C-32 54 -66 38 -70 4 C-72 -26 -48 -54 0 -54Z', F.gra) + el(0, 38, 28, 20, VIT, 0) + ogon(0, 0, 32) + kind(0, 24, 50) + sh('M-7 46 H7 V58 Q0 62 -7 58Z', VIT, 5) + le(0, 41, 12) + nos(0, 30, F.ros, 1.2) + par(st('M38 36 L74 30 M38 46 L72 52', INK, 5)));

// ---- things
const EKORRE = DJUR2.ekorre.replace(/<path d="M182 210[^>]*\/><path d="M176 208[^>]*\/><path d="M202 190[^>]*\/>/, '');   // the squirrel of 30-djur2 without its acorn
const skon = sh('M-72 38 V-42 Q-72 -56 -58 -54 Q-32 -46 -10 -56 Q0 -58 4 -46 Q16 -18 48 -10 Q78 -2 78 38Z', F.rod) + sh('M44 38 Q44 2 58 -7 Q78 2 78 38Z', VIT) + rr(-80, 32, 164, 22, 10, VIT) + st('M-2 -28 L20 -42 M10 -10 L32 -25', INK, 16) + st('M-2 -28 L20 -42 M10 -10 L32 -25', VIT, 7);
const blomman = (x, y, c, s) => stor(x, y, s, [0, 72, 144, 216, 288].map((v) => at(0, 0, 1, ci(0, -18, 13, c, 6), v)).join('') + ci(0, 0, 11, c === F.sol ? F.rav : F.sol, 6));   // 85-hem5
const GLAS = 'M-74 -118 L-56 108 Q-54 122 -40 122 H40 Q54 122 56 108 L74 -118Z', glaset = sh(GLAS, VIT) + fl('M-66 -52 H66 L53 106 Q51 118 40 118 H-40 Q-51 118 -53 106Z', F.orange) + st('M-69 -52 H69', INK, 7) + st('M-42 -28 L-34 64', '#fbc088', 11) + st(GLAS) + el(0, -118, 74, 15, F.is);
const tegel = (y2) => fl(`M0 0 H300 V${y2} H0Z`, F.ros) + st(Array.from({ length: Math.ceil(y2 / 34) }, (_, i) => `M0 ${i * 34 + 24} H300 ` + [0, 1, 2, 3, 4, 5].map((k) => `M${k * 64 + (i % 2 ? 10 : 42)} ${i * 34 + 24} V${Math.min(y2, i * 34 + 58)}`).join(' ')).join(' '), F.rosa, 6);
const bordet = (y, x1 = 14, x2 = 286) => ror(`M${x1 + 28} ${y + 20} V276 M${x2 - 28} ${y + 20} V276`, F.tra, 13) + rr(x1, y, x2 - x1, 28, 11, F.tra);

export const B = {
  flugan_pa_nasan: (p) => { const T = tofs(p), Z = T ? 1.04 : 1.2, hs = T ? 1.3 : 1.45;   // the face of fjarilen_pa_nasan, the eyes on the fly
    return at(150 * (1 - Z), 160 - 130 * Z, Z, nara(utan(p), 'ingen', { s: hs }) + at(150, 130, hs, [-41, 41].map((x) => el(x, 0, 9.5, 12, INK, 0) + ci(x - (x > 0 ? 5 : -2), -2, 3.6, VIT, 0)).join('') + st('M-13 42 Q0 53 13 42', INK, 6)) + tunn(150, 140, .29 * hs / 1.45, mitt(DJUR4.fluga))); },
  kon_bakom_staketet: rr(8, 262, 284, 26, 10, F.blad) + stor(150, 134, .96, mitt(DJUR.ko)) + [196, 242].map((y) => rr(10, y, 280, 16, 6, F.tra, 7)).join('') + [30, 78, 126, 174, 222, 270].map((x) => sh(`M${x - 14} 276 V184 L${x} 170 L${x + 14} 184 V276Z`, F.ljus, 7)).join(''),
  fageln_pa_taket: hustak + fageln(102, taket - 2, .68),
  fageln_pa_handen: (p) => ror('M-10 306 L68 254', p.shirt, 48) + sh('M62 232 C92 216 128 220 156 226 L262 216 Q284 216 284 231 Q284 243 266 246 L198 258 C160 280 116 284 80 278 Q58 256 62 232Z', p.skin) + sh('M106 224 C116 200 140 192 154 198 Q164 206 150 214 L138 232', p.skin) + st('M210 239 L262 232', INK, 5) + fageln(178, 222, .82),
  skorna_under_sangen: golv + rr(34, 116, 236, 50, 12, VIT) + rr(44, 62, 96, 66, 28, VIT) + sh('M116 156 V122 Q118 72 166 70 H238 Q266 74 264 126 V156Z', F.sjo) + rr(26, 150, 248, 36, 12, F.tra) + rr(12, 14, 28, 268, 13, F.tra) + rr(260, 86, 26, 196, 12, F.tra) + stor(98, 246, .66, skon) + stor(204, 246, .66, skon),
  musen_pa_osten: at(0, 36, 1, MAT.ost) + tunn(172, 88, .62, mitt(musen)),
  cykeln_mot_vaggen: tavla('cy', tegel(222) + fl('M0 222 H300 V300 H0Z', F.stal) + st('M0 222 H300', INK, 7) + stor(150, 158, .88, mitt(SAKER.cykel))),
  boken_pa_bordet: ror('M80 190 V252 M220 190 V252', F.tra, 12) + ror('M40 200 V278 M260 200 V278', F.tra, 18) + sh('M60 118 H240 L288 190 H12Z', F.ljus) + rr(8, 186, 284, 30, 12, F.tra)
    + sh('M74 138 H226 V164 H74Z', VIT) + st('M82 147 H220 M82 156 H220', F.gra, 4) + st('M226 136 H74 M74 168 H226', INK, 18) + st('M226 136 H74 M74 168 H226', F.sjo, 5) + sh('M94 62 H206 L228 136 H72Z', F.sjo) + st('M110 62 L92 136', INK, 6) + sh('M132 82 H186 L190 104 H128Z', F.sol, 6),
  klockan_pa_vaggen: vaggen('kl', stor(150, 120, .7, mitt(SAKER.klocka))),
  tavlan_pa_vaggen: vaggen('ta', stor(150, 122, .76, mitt(MOBEL.tavla))),
  lampan_over_bordet: golv + bordet(196) + stor(150, 102, .66, mitt(HEM.taklampa)),
  hatten_pa_huvudet: (p) => at(21, 56, .86, nara(p, 'glad')) + stor(150, 124, .66, at(-150, -218, 1, KLADER.hatt)),
  glaset_pa_kanten: golv + ror('M44 190 V276 M166 190 V276', F.tra, 15) + rr(10, 170, 198, 32, 8, F.tra) + stor(196, 93, .63, glaset),
  stegen_mot_huset: golv + sh('M24 282 V124 H168 V282Z', F.rod) + sh('M12 134 L96 40 L184 134Z', F.natt) + rr(74, 206, 44, 76, 4, VIT, 7) + ci(108, 246, 4, INK, 0) + rr(74, 146, 44, 38, 4, F.is, 7)
    + at(250, 272, 1, [-26, -58, -90, -122, -154, -186].map((y) => ror(`M-25 ${y} H25`, F.sol, 8)).join('') + ror('M-27 -4 V-214 M27 -14 V-214', F.sol, 11), -19),
  ekorren_pa_stubben: golv + sh('M70 196 C72 234 68 254 38 270 Q32 284 50 284 H250 Q268 284 262 270 C232 254 228 234 230 196Z', F.brun) + el(150, 194, 80, 26, F.ljus) + st('M96 236 V262 M150 238 V268 M204 236 V260', INK, 6) + stor(150, 106, .72, mitt(EKORRE)),
  agget_i_boet: el(150, 176, 120, 26, F.brun) + el(150, 122, 62, 80, F.is) + [[-28, -30], [10, -48], [-4, -8], [30, -14], [-34, 12], [22, 24]].map(([a, b]) => ci(150 + a, 122 + b, 6, F.sjo, 0)).join('')
    + st('M44 178 L14 160 M58 236 L26 246 M256 178 L286 160 M242 236 L274 246 M72 256 L58 274', INK, 7) + sh('M22 172 Q86 200 150 196 Q214 200 278 172 C284 240 232 284 150 284 C68 284 16 240 22 172Z', F.bark) + st('M40 198 L98 220 M80 200 L58 232 M112 204 L164 226 M154 202 L120 238 M186 204 L236 222 M230 196 L200 240 M68 244 L128 260 M108 244 L88 270 M142 246 L188 268 M202 248 L160 274 M244 212 L220 258', F.brun, 7) + st('M60 216 L106 204 M130 222 L180 210 M92 236 L140 254 M176 240 L222 232', F.ljus, 6),
  blommorna_i_vasen: st('M150 176 V80 M136 176 Q120 130 80 106 M164 176 Q180 130 220 106', F.tall, 9) + sh('M150 168 Q104 164 96 134 Q138 130 150 168Z M150 168 Q196 164 204 134 Q162 130 150 168Z', F.blad, 7) + blomman(66, 88, F.sol, 1.65) + blomman(234, 88, F.lila, 1.65) + blomman(150, 62, F.rod, 1.75)
    + sh('M114 172 H186 Q182 194 200 206 C240 232 226 288 182 288 H118 C74 288 60 232 100 206 Q118 194 114 172Z', F.sjo) + rr(102, 160, 96, 22, 10, F.sjo) + st('M84 244 q11 -16 22 0' + ' t22 0'.repeat(5), VIT, 9),
  manen_bakom_molnet: tavla('ma', fl('M0 0 H300 V300 H0Z', F.natt) + stor(132, 122, .72, mitt(DJUR.mane)) + stor(158, 156, .92, mitt(DJUR.moln, 110))),
  barnet_bakom_tradet: (p) => { const x = tofs(p) ? 196 : 200, s = .74; return at(5, 5, .97, fl('M8 258 H292 V276 Q292 290 278 290 H22 Q8 290 8 276Z', F.blad) + st('M8 258 H292', INK, 7) + at(0, 4, 1, barn(p, x, s, () => ({ v: null, h: null, face: 'skrattar', blick: -5 })))
    + sh('M46 270 Q84 236 78 80 H158 Q154 236 188 270 Q118 284 46 270Z', F.brun) + st('M104 130 V176 M130 156 V200 M112 214 V240', INK, 6) + sh('M126 6 C176 0 206 18 210 34 C250 34 262 66 242 88 C228 112 190 118 166 110 H76 C34 118 4 104 10 78 C-4 54 14 32 50 36 C56 18 84 2 126 6Z', F.tall) + armen(p, x, s, [x - 14, 222], [168, 214], [152, 200])); },
  barnet_pa_stolen: (p) => { const s = .94, q = { ...p, rullstol: false }; return golv + ror('M108 214 V258 M192 214 V258', F.tra, 12) + ror('M78 46 V200 M222 46 V200', F.tra, 15) + rr(70, 58, 160, 32, 12, F.tra) + rr(70, 142, 160, 30, 12, F.tra) + ror('M68 224 V276 M232 224 V276', F.tra, 16) + rr(50, 200, 200, 28, 12, F.tra)
    + barn(q, 150, s, (x) => ({ hals: x(150, 142), hoft: x(150, 188), huvud: x(150, 90), v: [x(110, 176), x(116, 200)], h: [x(190, 176), x(184, 200)], vb: [x(130, 214), x(127, 260)], hb: [x(170, 214), x(173, 260)], face: 'glad' })); },
  bollen_framfor_ladan: K.golv(250, 10, 290) + stangd(150, 250, 1.6) + boll(166, 234, 54),
  bollen_pa_taket: hustak + boll(118, taket - 60, 58),
  hunden_i_soffan: MOBEL.soffa + stor(150, 98, .82, sitthund),
  hunden_i_bilen: (() => { const d = 'M30 240 Q8 240 8 220 V194 Q8 170 32 166 L40 162 Q48 38 104 32 H196 Q236 38 254 162 Q292 168 292 204 V220 Q292 240 274 240Z', hjul = (x) => ci(x, 244, 37, INK, 0) + ci(x, 244, 17, F.stal, 0);   // the car of 59-resa
    return sh(d, F.rod) + sh('M58 164 Q66 54 108 50 H192 Q220 54 236 164Z', F.is, 7) + stor(147, 112, .72, sh('M-46 40 C-60 70 -62 90 -56 106 H56 C62 90 60 70 46 40Z', F.tra) + halsband + hundhuvud) + fl('M30 168 H262 L286 190 V236 H12 V190Z', F.rod) + st('M58 164 H238', INK, 9) + st('M58 164 Q66 54 108 50 H192 Q220 54 236 164') + st('M150 188 H172', INK, 6) + st(d) + el(287, 200, 7, 11, F.sol, 6) + hjul(72) + hjul(232); })(),
  nallen_i_vagnen: at(0, 4, 1, ror('M46 146 L30 96 H18', F.gra, 9) + st('M98 214 L88 250 M206 214 L216 250 M92 240 H212', INK, 10) + [88, 216].map((x) => ci(x, 252, 31, VIT, 12) + ci(x, 252, 8, F.gra, 6)).join('') + stor(112, 92, 1.75, nhuvud) + sh('M172 150 V22 C238 24 278 80 278 150Z', F.sjo) + st('M172 150 L236 50 M172 150 L270 100', INK, 6) + sh('M32 146 H280 Q276 226 208 226 H104 Q36 226 32 146Z', F.rod) + rr(26, 136, 260, 24, 12, F.gradde) + stor(76, 140, 1.6, ci(0, 0, 9, F.tra, 7)) + stor(148, 140, 1.6, ci(0, 0, 9, F.tra, 7))),   // the pram of 47-baby
};
