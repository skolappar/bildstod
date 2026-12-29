// What signs say: do not, watch out, where to go – and how a child keeps safe. The act or the thing is drawn first; the red cross is the
// one of 62-stod (inte_springa), moved so that what it is about is still seen.
import * as K from './kit.mjs';
import { ogon, oro, nh, hand, barn, armen, van, tofs, inom, skola, blek, FROKEN, mamma } from './delar.mjs';
import { B as B1 } from './1-morgon.mjs';
import { B as RORELSE } from './3-rorelse.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as SAKER } from './8-saker.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
import { B as SAMSPEL } from './39-samspel.mjs';
import { B as VERB } from './43-verb2.mjs';
import { B as TEKNIK } from './27-teknik.mjs';
import { B as RESA } from './59-resa.mjs';
const { figur, huvud, F, INK, BARN, ci, el, st, sh, rr, ror, at } = K, VIT = '#fff';

// ---- helpers
const golv = K.golv(278, 10, 290);
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r); // another size, the line as wide as everywhere else
const V = (o) => ({ ...mamma, skagg: false, glasogon: false, ...o });
const ar = (p, cx, s, d, armbage, h, o = {}) => armen(p, cx, s, [cx + d * (p.vuxen ? 31 : 27) * s, 272 - (p.vuxen ? 126 : 90) * s], armbage, h, o);
const nej = (y = 150, h = 116, b = 120, x = 150) => { const d = `M${x - b} ${y - h} L${x + b} ${y + h} M${x + b} ${y - h} L${x - b} ${y + h}`; return st(d, INK, 25) + st(d, F.rod, 12); }; // as in 62-stod
const triangel = (x, y, s, i) => stor(x, y, s, sh('M0 -62 Q8 -62 13 -54 L70 42 Q76 58 60 60 H-60 Q-76 58 -70 42 L-13 -54 Q-8 -62 0 -62Z', F.sol, 10)) + at(x, y, s, i); // the sign of 59-resa
const vatten = (y, n = 5) => sh(`M8 ${y} ` + Array.from({ length: n }, () => `q${142 / n} -18 ${284 / n} 0`).join(' ') + ' V274 Q292 290 276 290 H24 Q8 290 8 274Z', F.sjo);
const varme = (x, y, c = F.rod) => st(`M${x} ${y} q-13 -13 0 -27 q13 -13 0 -27`, c, 9);
const nalle = (x, y, s = 1) => at(x, y, s, ci(-20, -22, 9, F.tra, 7) + ci(20, -22, 9, F.tra, 7) + sh('M-18 20 Q-28 52 0 54 Q28 52 18 20Z', F.tra) + el(0, 0, 29, 27, F.tra) + el(0, 9, 13, 10, F.gradde, 0) + ci(-11, -5, 4.5, INK, 0) + ci(11, -5, 4.5, INK, 0) + el(0, 5, 5, 3.5, INK, 0)); // as in 12-prata
const lapp = (x, y, r = 0) => at(x, y, 1, st('M0 -20 V-6', INK, 5) + sh('M0 -10 L12 2 V26 H-12 V2Z', F.gradde, 6) + ci(0, 4, 2.5, INK, 0), r);
const VANTE = sh('M-36 58 V-10 C-40 -76 48 -76 46 -10 C46 -2 46 2 46 6 C60 -14 88 -2 76 22 C66 42 46 40 40 58Z', F.rod) + st('M-32 2 L-16 -14 L0 2 L16 -14 L32 2', VIT, 8) + rr(-46, 54, 96, 32, 12, F.gradde); // as in 2-hemma
const gubbe = (x, y, s = 1) => at(x, y, s, ci(0, -30, 12, VIT, 0) + sh('M-15 -6 Q-15 -14 -6 -14 H6 Q15 -14 15 -6 V16 H9 V44 H-9 V16 H-15Z', VIT, 0));

export const B = {
  rokning_forbjuden: st('M222 116 q-20 -18 0 -38 q20 -20 0 -44 M252 116 q-18 -18 0 -36 q18 -18 0 -38', F.gra, 11) + rr(14, 130, 272, 48, 8, VIT) + sh('M96 130 H22 Q14 130 14 138 V170 Q14 178 22 178 H96Z', F.orange) + sh('M244 130 H278 Q286 130 286 138 V170 Q286 178 278 178 H244 L252 166 L242 154 L252 142Z', F.rod) + st('M36 146 h.1 M58 160 h.1 M76 146 h.1', INK, 6) + nej(154, 116, 120),
  hundar_forbjudna: DJUR.hund + nej(198, 82, 120),
  // two hands with a camera, the flash goes off
  fotoforbud: (p) => st('M150 10 V30 M106 18 L116 36 M194 18 L184 36', F.sol, 12) + ror('M-10 330 L30 250', p.shirt, 44) + ror('M310 330 L270 250', p.shirt, 44) + stor(150, 162, .84, at(-150, -150, 1, TEKNIK.kamera)) + nh(p, 34, 208, 40, 1).replace('scale(1)', 'scale(1.5)') + nh(p, 266, 208, -40, -1).replace('scale(1)', 'scale(1.5)') + nej(160),
  mobilforbud: SAKER.telefon + nej(),
  inte_rora: (p) => golv + rr(166, 226, 112, 50, 5, F.gra) + sh('M196 74 H250 L242 98 C286 122 286 200 248 224 H198 C160 200 160 122 204 98Z', F.lila) + st('M172 156 Q223 180 274 156', F.sol, 10) + ror('M-30 152 H24', p.shirt, 50) + hand(p, 44, 152, 1.1, 90) + nej(156, 110, 120),
  inte_ata: (p) => B1.ata(p) + nej(190, 92, 120),
  inte_cykla: (p) => inom(SAMSPEL.cykla(p), .95, 290) + nej(180, 96, 116),
  inte_bada: (p) => { const T = tofs(p); return figur(p, { kort: true, hals: [150, 150], huvud: [150, 90], hs: T ? .84 : .98, hoft: [150, 240], face: 'skrattar', vb: null, hb: null, v: [[92, 156], [54, 104]], h: [[208, 156], [246, 104]] }) + vatten(178) + st('M40 214 q14 -10 28 0 t28 0 M204 214 q14 -10 28 0 t28 0 M122 270 q14 -10 28 0 t28 0', VIT, 6) + nej(202, 78, 120); },
  inte_kasta: (p) => RORELSE.kasta_boll(p) + nej(192, 82, 120),
  inte_klattra: (p) => { const b = (x, y, h, c) => rr(x, y - h, 20, h, 3, c, 6), rad = (y) => rr(38, y, 224, 80, 4, F.gradde, 7); return rr(22, 10, 256, 276, 8, F.tra) + rad(22) + rad(112) + rad(202) + b(44, 102, 54, F.sjo) + b(64, 102, 44, F.sjo) + b(236, 192, 54, F.sjo) + b(216, 192, 46, F.sjo) + b(44, 282, 54, F.sjo) + b(236, 282, 48, F.sjo)
    + figur(p, { hals: [150, 144], huvud: [150, 84], hs: tofs(p) ? .78 : .92, hoft: [150, 200], face: 'skrattar', v: [[88, 148], [78, 104]], h: [[214, 134], [222, 24]], vb: [[108, 214], [112, 270]], hb: [[212, 188], [200, 182]], tar: [-1, 1] }) + nej(200, 80, 120); },
  inte_bitas: (p) => SAMSPEL.bitas(p) + nej(206, 78, 120),
  inte_knuffas: (p) => VERB.knuffas(p) + nej(206, 78, 120),
  halt_golv: (p) => el(150, 256, 142, 34, F.is) + st('M30 250 H66 M96 276 H140', VIT, 8) + sh('M196 34 L272 34 L292 262 H262 L256 200 H212 L206 262 H176Z', F.sol) + sh('M190 34 H278 L290 200 H178Z', F.sol) + ci(222, 74, 13, INK, 0) + st('M226 98 L240 136 M228 100 L254 92 M226 104 L202 114 M240 136 L268 128 M240 136 L252 172', INK, 13)
    + at(-6, 62, .74, figur(p, { hals: [112, 146], hoft: [146, 198], huvud: [92, 88], hs: tofs(p) ? .8 : .96, lut: -16, face: 'radd', v: [[62, 172], [28, 146]], h: [[160, 128], [186, 92]], vb: [[186, 216], [206, 250]], hb: [[196, 182], [232, 158]], tar: [1, 1] })),
  elfara: golv + rr(48, 14, 204, 262, 10, F.gra) + rr(66, 32, 168, 226, 6, F.stal) + st('M92 50 H208 M92 66 H208', INK, 6) + rr(206, 220, 14, 30, 6, F.natt, 6) + triangel(150, 144, 1.05, sh('M12 -34 L-24 16 H-4 L-14 50 L24 2 H4Z', INK, 3)),
  // the plate glows; the hand keeps away
  het_yta: (p) => sh('M44 200 H256 L290 262 H10Z', F.stal) + rr(8, 258, 284, 32, 6, F.gra) + el(136, 228, 84, 20, F.rod) + el(136, 228, 50, 10, F.orange, 0) + varme(72, 190) + varme(114, 182) + varme(156, 190) + ror('M320 -10 L262 40', p.shirt, 46) + hand(p, 248, 52, .85, -132, 1) ,
  atersamlingsplats: blek(at(150, 276, 1.02, skola(0, 0))) + K.golv(278, 8, 292) + ror('M150 210 V276', F.stal, 14) + rr(38, 12, 224, 200, 18, F.tall) + rr(49, 23, 202, 178, 10, 'none', 5).replace(INK, VIT) + gubbe(150, 70, .82) + gubbe(116, 110, .82) + gubbe(184, 110, .82) + gubbe(150, 144, .82)
    + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const x = 150 + a * 48, y = 112 + b * 42; return st(`M${x + a * 38} ${y + b * 34} L${x} ${y} M${x + a * 24} ${y - b * 1} L${x} ${y} L${x + a * 1} ${y + b * 22}`, VIT, 10); }).join(''),
  livraddare: (() => { const a = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.sol, pants: F.rod, har: 'lugg' }); return sh('M8 262 Q80 246 200 258 L230 290 H24 Q8 290 8 274Z', F.ljus) + sh('M150 290 Q164 250 190 258 Q212 236 236 250 Q262 234 292 244 V274 Q292 290 276 290Z', F.sjo) + st('M196 272 q12 -9 24 0 t24 0', VIT, 6) + ror('M100 150 L70 270 M176 150 L206 270', VIT, 11) + ror('M90 192 H186 M80 232 H196', VIT, 9) + rr(84, 74, 108, 80, 10, VIT)
    + at(138, 64, .84, figur(a, { x: 0, hals: [0, 54], huvud: [0, 0], hoft: [0, 112], face: 'glad', v: [[-44, 86], [-34, 112]], h: [[44, 86], [34, 112]], vb: [[-26, 128], [-26, 172]], hb: [[26, 128], [26, 172]], bar: true, pa: st('M-20 46 L4 90 M22 46 L4 90', INK, 5) + rr(-12, 86, 30, 16, 7, F.rod, 6) + ci(-6, 96, 9, F.rod, 6) })) + rr(80, 148, 116, 16, 6, VIT) + stor(238, 176, .32, at(-150, -150, 1, RESA.livboj)) + ror('M196 156 H240', F.tra, 7); })(),
  ringa_hem: (p) => at(tofs(p) ? -2 : -14, 98, .7, RORELSE.ringa(p)) + at(-4, 0, 1, ci(150, 176, 8, VIT, 6) + sh('M170 178 C122 180 100 132 134 108 C112 60 164 24 198 42 C214 4 272 6 278 48 C304 70 300 126 284 142 C286 176 256 190 236 178 C218 192 188 192 170 178Z', VIT) + stor(206, 162, .8, K.hus(0, 0)) + huvud(206, 134, mamma, 'glad', { s: .5 })),
  saga_till_en_vuxen: (p) => { const T = tofs(p), x = T ? 74 : 66, q = van(p), r = Object.values(BARN).find((b) => ![p.shirt, q.shirt].includes(b.shirt) && b.har !== 'tofsar' && b.hair !== q.hair); return golv + K.pratbubbla(8, 8, 164, 88) + huvud(50, 56, q, 'arg', { s: .42 }) + huvud(128, 56, r, 'grater', { s: .42 })
    + barn(FROKEN, 226, .92, () => ({ hs: .94, lut: -6, blick: -8, face: 'lugn', v: null })) + barn(p, x, .72, () => ({ blick: 8, face: 'oppen', h: null })) + ar(FROKEN, 226, .92, -1, [168, 196], [x + 34, 204]); },
  folj_inte_med_framling: (p) => { const m = V({ skin: '#f8d3b0', hair: '#5a4a3f', shirt: F.gra, pants: F.natt, har: 'lugg' }), T = tofs(p), x = T ? 54 : 49, cx = 146, s = .78; return golv + stor(212, 274, .6, at(-150, -254, 1, FORDON.bil.replaceAll(F.rod, F.sjo))) + nej(222, 38, 40, 240)
    + barn(m, cx, s, () => ({ hs: .92, blick: -8, face: 'glad', sko: INK, klanning: true, v: null, h: null, pa: sh('M118 128 L150 168 L182 128 L196 150 L150 206 L104 150Z', F.gra, 7) + st('M150 206 V252', INK, 6) })) + at(cx, 272 - s * 194, s * .78, sh('M-60 -22 C-60 -62 -46 -92 -22 -90 Q0 -78 22 -90 C46 -92 60 -62 60 -22Z', F.brun) + st('M-58 -34 H58', F.natt, 13) + sh('M-90 -14 Q-60 -34 0 -32 Q60 -34 90 -14 Q86 -4 60 -10 Q0 -20 -60 -10 Q-86 -4 -90 -14Z', F.brun))
    + st('M86 176 L70 122', INK, 9) + ci(66, 104, 23, F.rod, 7) + st('M66 104 q6 -6 9 2 q0 12 -12 10 q-12 -5 -7 -18 q8 -9 18 -5', VIT, 5) + ar(m, cx, s, 1, [188, 204], [180, 228]) + ar(m, cx, s, -1, [110, 196], [88, 178])
    + barn(p, x, .54, () => ({ hs: T ? .8 : .96, inre: ogon(8, -2) + oro(8) + st('M-4 34 Q8 26 20 34', INK, 6.5), hals: [142, 168], hoft: [150, 222], h: null, vb: [[126, 244], [106, 260]], hb: [[172, 242], [180, 262]], tar: [1, 1] })) + ar(p, x, .54, 1, [x + 24, 236], [x + 34, 230], { handen: false }) + hand(p, x + 36, 234, .3, 12); },
  min_kropp_ar_min: (p) => { const T = tofs(p), x = T ? 104 : 98, s = .98, okta = 'M' + Array.from({ length: 8 }, (_, i) => { const v = (i * 45 + 22.5) * Math.PI / 180; return `${(238 + 52 * Math.cos(v)).toFixed(1)} ${(96 + 52 * Math.sin(v)).toFixed(1)}`; }).join(' L') + 'Z'; return golv + st('M238 140 V276', INK, 21) + st('M238 140 V276', F.stal, 8) + sh(okta, F.rod) + at(238, 128, .5, st('M-24 -58 L-32 -98 M-8 -62 L-10 -112 M9 -62 L12 -110 M25 -58 L34 -92 M-22 -30 L-48 -46 L-60 -68', VIT, 17) + st('M-17 -54 H17 V-22 H-17Z', VIT, 30))
    + barn(p, x, s, () => ({ hs: T ? .85 : .96, face: 'lugn', v: null, h: null })) + ar(p, x, s, -1, [x - 42, 226], [x + 34, 200]) + ar(p, x, s, 1, [x + 42, 226], [x - 34, 200]) + ci(x + 34, 200, 11.5, p.skin, 7) + K.hjarta(x, 192, .74); },
  reception: (() => { const a = V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.natt, pants: F.natt, har: 'knut' }), s = 1, c = 120; return barn(a, c, s, () => ({ hs: .96, face: 'skrattar', v: null, h: null, vb: null, hb: null, pa: sh('M132 126 L150 156 L168 126Z', VIT, 6) })) + rr(204, 98, 80, 62, 7, F.natt) + rr(214, 108, 60, 42, 3, F.is, 5) + st('M244 160 V186', INK, 16) + rr(20, 200, 260, 80, 6, F.tra) + rr(8, 182, 284, 24, 9, F.ljus) + st('M106 206 V278 M194 206 V278', INK, 6)
    + ar(a, c, s, -1, [64, 170], [58, 146], { handen: true }) + sh('M22 178 Q24 134 62 134 Q100 134 102 178Z', F.sol) + rr(12, 170, 100, 15, 6, F.gra) + rr(54, 118, 16, 16, 5, F.gra, 6); })(),
  information: rr(134, 180, 32, 98, 5, F.gra) + rr(80, 262, 140, 18, 8, F.gra) + ci(150, 112, 100, F.sjo) + ci(150, 112, 84, 'none', 5).replace(INK, VIT) + ci(150, 66, 15, VIT, 0) + st('M136 100 H152 V156 M132 158 H172', VIT, 21),
  hittegods: (() => sh('M34 176 L52 150 H248 L266 176Z', F.brun) + at(232, 96, 1, st('M0 -60 V-44 M0 -60 Q0 -78 -14 -78 Q-28 -78 -28 -64', INK, 15) + st('M0 -60 V-44 M0 -60 Q0 -78 -14 -78 Q-28 -78 -28 -64', F.tra, 4) + sh('M-8 -46 H8 L24 100 H-24Z', F.sjo) + st('M0 -40 V90', INK, 5), 12) + nalle(82, 126, 1.25) + at(158, 116, .86, VANTE, -8) + rr(22, 172, 256, 108, 10, F.tra) + st('M24 226 H276', INK, 6)
    + at(200, 178, 1.05, sh('M-46 8 C-46 -34 40 -34 40 8Z', F.sol) + sh('M20 6 Q60 0 74 18 Q50 24 16 18Z', F.orange, 7) + ci(-4, -26, 6, F.orange, 5), 0) + lapp(112, 176, 10) + lapp(172, 200, -8) + lapp(256, 156, 0))(),
  varning: triangel(150, 156, 1.92, st('M0 -28 V14', INK, 14) + ci(0, 38, 8.5, INK, 0)),
};
