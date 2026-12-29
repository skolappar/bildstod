// Weather a child sees out of the window or stands in, and what one reads the weather from. The same hills and house come back, so only the weather differs.
import * as K from './kit.mjs';
import { barn as barnet, ogon, kinder, oro, vind, MUN } from './delar.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff';
const barn = (p, cx, s, g) => barnet(p, cx, s, (q) => { const o = g(q), [x, y] = o.hals || [150, 168]; return p.kotte ? { ...o, huvud: [x, y - 18] } : o; });   // Kotten is all head: it sits on the legs
// ---- parts (RAM, klipp: as in 156-fest2; tapp: 56-natur2; flinga: 21-natur; luva: 9-fordon-fest; keps: 81-sport2)
const RAM = 'M36 12 H264 Q288 12 288 36 V264 Q288 288 264 288 H36 Q12 288 12 264 V36 Q12 12 36 12Z';
const klipp = (n, d, i) => `<clipPath id="v2${n}"><path d="${d}"/></clipPath><g clip-path="url(#v2${n})">${i}</g>`;
const tavla = (n, himmel, i) => klipp(n, RAM, fl('M0 0 H300 V300 H0Z', himmel) + i) + st(RAM);
const kulle = (c = F.blad, y = 232) => sh(`M-10 ${y} Q80 ${y - 24} 150 ${y - 8} Q220 ${y + 6} 310 ${y - 18} V310 H-10Z`, c);
const hus = (x, y, tak = F.rod, ruta = F.sjo) => at(x, y, .7, K.hus(0, 0, 1, F.gradde, tak) + rr(-46, -50, 32, 50, 4, F.brun) + rr(10, -66, 40, 34, 4, ruta));
const moln2 = (x, y, s, c = VIT, w = 8) => at(x, y, s, sh('M-50 26 C-80 26 -80 -10 -50 -10 C-50 -44 -4 -50 6 -24 C28 -40 56 -22 48 -2 C74 0 72 26 48 26Z', c, w / s));
const flinga = (x, y, r = 14, c = VIT, w = 6) => st([0, 60, 120].map((v) => { const a = v * Math.PI / 180 + Math.PI / 6, q = Math.cos(a) * r, s = Math.sin(a) * r; return `M${(x - q).toFixed(1)} ${(y - s).toFixed(1)} L${(x + q).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(' '), c, w);
const flingor = (l, c, w) => l.map(([x, y, r]) => flinga(x, y, r, c, w)).join('');
const prick = (l, c = INK, w = 7) => st(l.map(([x, y]) => `M${x} ${y} h.1`).join(' '), c, w);
const droppar = (l, s = 1) => l.map(([x, y]) => K.droppe(x, y, s)).join('');
const LUVA = (c = F.rod) => ci(0, -104, 15, VIT) + sh('M-68 -22 C-70 -76 -38 -96 0 -96 C38 -96 70 -76 68 -22Z', c) + rr(-76, -40, 152, 28, 14, VIT);
const KEPS = (c = F.rod) => sh('M-68 -20 C-72 -74 -40 -98 0 -98 C40 -98 72 -74 68 -20 Q0 -40 -68 -20Z', c) + sh('M-20 -34 Q40 -44 70 -26 Q108 -22 116 -4 Q70 -16 -20 -18Z', F.natt, 7);
const upp = (b = 0) => ogon(b, -8) + kinder(b, -2) + st(`M${-15 + b} 21 Q${b} 38 ${15 + b} 21`, INK, 6.5);
const lov = (x, y, r = 0, c = F.blad, s = 1) => at(x, y, s, sh('M0 -20 Q22 -4 0 18 Q-22 -4 0 -20Z', c, 6) + st('M0 -6 V26', INK, 5), r);
const tapp = (x, y, b, h) => sh(`M${x - b} ${y} C${x - b * .8} ${y + h * .4} ${x - b * .3} ${y + h * .7} ${x} ${y + h} C${x + b * .3} ${y + h * .7} ${x + b * .8} ${y + h * .4} ${x + b} ${y}Z`, F.is) + st(`M${x - b * .42} ${y + h * .24} L${x - b * .2} ${y + h * .52}`, VIT, 7);
const puff = (l, c = VIT) => l.map(([x, y, r]) => ci(x, y, r + 3.5, INK, 0)).join('') + l.map(([x, y, r]) => ci(x, y, r - 3.5, c, 0)).join('');   // round lumps grown together
const spets = (x, y, v, l = 16) => at(x, y, 1, st(`M0 0 V${-l} M0 ${-l * .5} l-6 -6 M0 ${-l * .5} l6 -6`, VIT, 5), v);              // a crystal of frost
// The thermometer of 21-natur with its zero as a thick line: warm above, cold below; y = the top of the column.
const grader = (n, y, c) => klipp(n, 'M66 12 H150 Q186 12 186 48 V252 Q186 288 150 288 H66 Q30 288 30 252 V48 Q30 12 66 12Z', fl('M0 0 H200 V136 H0Z', F.gradde) + fl('M0 136 H200 V300 H0Z', F.is)) + st('M66 12 H150 Q186 12 186 48 V252 Q186 288 150 288 H66 Q30 288 30 252 V48 Q30 12 66 12Z')
  + st([56, 82, 109, 163, 190].map((a) => `M128 ${a} H146`).join(' '), INK, 7) + st('M34 136 H182', INK, 11) + sh('M78 54 Q78 32 96 32 Q114 32 114 54 V204 A36 36 0 1 1 78 204Z', VIT) + ci(96, 234, 26, c, 0) + st(`M96 ${y} V230`, c, 20) + st('M86 226 Q86 218 93 216', VIT, 6) + st('M34 136 H78 M114 136 H182', INK, 11);

const alla = {
  blasigt: (p) => tavla('bl', F.is, st('M8 62 H84 q22 0 22 -17 q0 -15 -15 -15 M8 88 H54 M190 146 H222 M8 146 H34 M8 172 H26', F.sjo, 9) + kulle(F.blad, 240)
      + sh('M224 250 C228 216 236 192 254 172 L268 180 C252 200 250 224 252 250Z', F.brun, 7) + sh('M232 176 C214 172 214 150 232 148 C232 126 254 120 266 130 C280 112 310 118 312 138 V186 C296 200 280 192 272 186 C258 194 240 190 232 176Z', F.tall, 7))
    + at(0, -4, 1, barn(p, 108, .8, (q) => ({ hals: [158, 168], hoft: [144, 222], face: 'oppen', blick: 8, v: [q(64, 206), q(48, 226)], h: [q(158, 180), q(190, 134)], tar: [1, 1], vb: [[128, 244], [112, 260]], hb: [[164, 240], [182, 262]] })))
    + at(222, 92, 1, el(0, 16, 50, 15, F.rod) + sh('M-30 14 C-32 -14 -26 -30 0 -30 C26 -30 32 -14 30 14 Q0 26 -30 14Z', F.rod) + st('M-27 6 Q0 18 27 6', F.sol, 8), 24) + lov(188, 214, 60, F.sol) + lov(150, 34, 110, F.orange) + lov(262, 44, 70) + lov(38, 128, 80, F.orange) + lov(212, 250, 100),

  soligt: (p) => tavla('sl', F.sjo, K.solen(220, 84, 36) + kulle(F.blad, 226) + el(52, 268, 56, 13, F.tall, 0)) + barn(p, 100, .76, (q) => ({ face: 'ingen', kort: true, sko: F.sol, v: [q(62, 212), q(54, 238)], h: [q(142, 200), q(158, 228)], inre: K.min('skrattar') + KEPS(p.shirt === F.rav ? F.sjo : F.rod) }))
    + at(236, 254, 1, st('M0 0 V26', F.tall, 7) + [0, 72, 144, 216, 288].map((v) => at(0, 0, 1, ci(0, -11, 8, VIT, 5), v)).join('') + ci(0, 0, 7, F.sol, 0)),

  halvklart: tavla('hk', F.sjo, K.solen(190, 94, 48) + moln2(122, 132, 1.36) + kulle(F.blad, 238) + hus(226, 268) + at(66, 262, .62, K.trad(0, 0))),

  duggregn: (p) => { const l = []; for (let r = 0; r < 15; r++) for (let k = 0; k < 14; k++) l.push([20 + k * 21 + (r % 2) * 10 + (k * 7 + r * 5) % 9, 78 + r * 14 + (k * 5 + r * 3) % 11]);
    return tavla('dr', F.stal, kulle(F.blad, 240) + prick(l, F.sjo, 7) + moln2(70, 44, .95, F.stal) + moln2(232, 42, .95, F.stal) + moln2(150, 40, 1.05, VIT)) + at(0, 0, 1, barn({ ...p, shirt: F.sol }, 142, .84, (q) => ({ sko: F.rod, h: [q(190, 226), q(222, 212)], inre: upp(4) })))
      + prick([[222, 190], [234, 200], [212, 196], [240, 212], [104, 92], [176, 88], [140, 226], [122, 214], [158, 244], [130, 240], [206, 170], [238, 170], [226, 162]], F.sjo, 7); },

  // drops and flakes from the same cloud, slush under it
  snoblandat_regn: moln2(150, 70, 1.72, F.gra) + st('M92 78 Q96 56 116 50', VIT, 9) + droppar([[74, 148], [150, 144], [226, 148], [112, 198], [188, 198]], 1.15) + flingor([[112, 146, 18], [188, 146, 18], [74, 200, 18], [150, 198, 18], [226, 200, 18]], F.is, 17).replaceAll(F.is, INK) + flingor([[112, 146, 18], [188, 146, 18], [74, 200, 18], [150, 198, 18], [226, 200, 18]], F.is, 7)
    + sh('M14 266 C10 240 60 246 82 236 C108 224 136 244 158 238 C186 228 206 246 228 240 C262 236 292 246 286 268 C282 290 210 286 150 286 C88 286 18 292 14 266Z', F.stal) + sh('M58 262 q18 -10 38 0 q-18 10 -38 0Z M176 266 q26 -12 52 0 q-26 12 -52 0Z', F.sjo, 5) + fl('M112 262 q16 -14 34 -2 q-16 10 -34 2Z M240 256 q12 -8 24 0 q-12 8 -24 0Z', VIT),

  snofall: tavla('sf', F.natt, kulle(VIT, 232) + K.gran(58, 256, .94) + sh('M58 106 L78 134 H38Z M32 172 L42 152 H74 L84 172 Q58 184 32 172Z M16 216 L30 192 H86 L100 216 Q58 234 16 216Z', VIT, 6) + hus(188, 262, F.rod, F.sol) + sh('M120 206 C112 194 126 184 136 178 L188 142 L240 178 C250 184 264 194 256 206 Q240 198 226 206 Q206 196 188 204 Q168 196 150 206 Q134 198 120 206Z', VIT, 7) + rr(216, 146, 22, 30, 3, F.brun, 7) + rr(210, 136, 34, 14, 7, VIT, 6))
    + flingor([[44, 44, 15], [104, 64, 17], [160, 38, 14], [212, 80, 17], [258, 46, 15], [128, 116, 14], [266, 126, 16], [112, 164, 13], [262, 206, 14], [30, 100, 12], [170, 96, 12], [126, 238, 13], [250, 262, 13], [30, 264, 12]], VIT, 6),

  snodriva: (p) => tavla('sd', F.is, fl('M118 0 H300 V300 H118Z', F.gradde) + st('M118 60 H300 M118 104 H300 M118 148 H300', F.ljus, 6) + st('M118 0 V300') + rr(160, 38, 98, 230, 6, F.rod) + rr(182, 58, 54, 46, 6, F.sjo, 7) + ci(178, 132, 7, F.sol, 5) + st('M-10 262 H150') + sh('M-10 262 H84 C108 250 116 190 142 158 C158 132 186 134 202 140 C228 118 262 132 310 128 V310 H-10Z', VIT) + st('M150 194 Q170 178 192 182 M212 226 Q236 214 258 222 M128 244 Q144 234 162 238', F.sjo, 7))
    + at(0, -8, 1, barn(p, 72, .66, (q) => ({ face: 'forvanad', sko: F.brun, h: [q(98, 224), q(116, 208)], inre: ogon(6, -8) + kinder(4, -2) + ci(4, 28, 9, MUN, 6) + LUVA(p.shirt === F.rav ? F.sjo : F.rod) }))),

  // two boots in the grey slush, where one of them lands
  snoslask: tavla('ss', F.is, ror('M94 -20 V96', F.natt, 46) + ror('M188 -20 L182 66', F.natt, 46) + fl('M0 246 H300 V300 H0Z', F.stal) + [[94, 150, 0], [182, 124, -8]].map(([x, y, r]) => at(x, y, 1, sh('M-30 -70 H30 V26 Q34 36 52 42 Q76 50 76 78 H-30Z', F.sol) + rr(-37, 74, 122, 22, 9, F.rod) + st('M-28 -44 H28', INK, 6) + st('M-12 -24 V24', VIT, 8), r)).join('')
    + puff([[34, 246, 22], [150, 246, 24], [264, 240, 24]]) + puff([[24, 266, 15], [54, 262, 18], [88, 266, 20], [122, 262, 18], [158, 266, 20], [194, 262, 20], [230, 266, 20], [264, 264, 20]], F.stal) + fl('M0 268 H300 V300 H0Z', F.stal) + sh('M58 274 q26 -14 54 0 q-26 12 -54 0Z M168 276 q32 -14 64 0 q-32 12 -64 0Z', F.sjo, 5) + fl('M118 268 q14 -12 28 0 q-14 8 -28 0Z M240 266 q12 -10 24 0 q-12 8 -24 0Z M28 264 q10 -10 22 0 q-10 8 -22 0Z', VIT)
    + puff([[270, 206, 9], [262, 178, 8], [54, 214, 9], [34, 186, 9], [36, 226, 7], [146, 224, 9], [276, 146, 6]], F.stal) + at(40, 146, .8, K.droppe(0, 0), -30) + at(264, 112, .8, K.droppe(0, 0), 30)),

  // the shining pavement is as large as the child, whose feet slide apart on it
  halt_ute: (p) => tavla('hu', F.stal, hus(60, 186) + sh('M-2 128 L60 78 L122 128 Q108 138 92 130 Q76 138 60 130 Q44 138 28 130 Q12 138 -2 128Z', VIT, 7) + ror('M252 60 V190', F.natt, 7) + sh('M234 34 H270 L264 64 H240Z', F.sol, 7) + sh('M228 34 Q252 6 276 34Z', VIT, 7)
      + sh('M-10 178 Q30 162 70 172 T150 170 T230 172 T310 166 V310 H-10Z', VIT) + sh('M-10 200 H310 V310 H-10Z', F.sjo) + fl('M20 214 L62 206 L34 286 H-6Z M112 206 H140 L118 300 H78Z M238 206 H282 L300 262 V292 H268Z', F.is) + st('M30 226 H58 M236 218 H262 M22 276 H52 M250 278 H278 M136 280 H166', VIT, 8)
      + [[52, 246], [272, 238], [150, 224]].map(([x, y]) => st(`M${x - 11} ${y} H${x + 11} M${x} ${y - 13} V${y + 13}`, VIT, 5)).join(''))
    + at(0, -10, 1, barn(p, 150, .8, (q) => ({ hoft: [152, 220], hals: [146, 168], lut: -9, sko: F.brun, v: [q(p.kotte ? 78 : 100, 176), q(p.kotte ? 52 : 68, 154)], h: [q(p.kotte ? 222 : 196, 194), q(p.kotte ? 246 : 234, 182)], tar: [-1, 1], vb: [q(122, 244), q(96, 262)], hb: [q(182, 242), q(212, 258)], inre: K.min('forvanad') + LUVA(p.shirt === F.rav ? F.sjo : F.rod) })))
    + K.fart('M112 268 H136 M106 280 H124 M172 266 H194 M184 278 H200'),

  tovader: K.solen(238, 58, 32) + tapp(38, 58, 17, 78) + tapp(82, 58, 20, 112) + tapp(128, 58, 17, 66) + rr(8, 34, 156, 28, 8, F.rod) + sh('M6 40 C0 12 26 6 46 14 C66 2 90 2 104 14 C130 4 170 10 166 40 C156 54 142 48 134 42 C122 54 106 52 98 42 C86 56 66 54 56 42 C40 56 14 54 6 40Z', VIT) + droppar([[38, 158], [82, 194], [128, 146]], .95)
    + sh('M24 266 C20 244 70 248 100 246 C160 238 280 240 284 266 C286 288 220 286 156 286 C90 286 28 288 24 266Z', F.sjo) + st('M54 268 H84 M238 268 H262', VIT, 7) + ror('M152 206 L112 218', F.brun, 4) + ror('M232 204 L268 224', F.brun, 4) + sh('M126 262 C118 220 140 190 158 190 C146 166 158 140 188 138 C222 138 232 162 224 188 C250 196 262 226 256 264 C240 278 216 262 204 272 C186 280 176 264 160 272 C144 278 130 272 126 262Z', VIT)
    + ci(178, 164, 5.5, INK, 0) + ci(202, 164, 5.5, INK, 0) + sh('M188 166 L236 178 L188 184 Q180 175 188 166Z', F.orange, 6) + st('M172 186 Q180 194 190 194', INK, 6) + ci(190, 212, 6, INK, 0) + ci(194, 238, 6, INK, 0) + at(188, 142, 1, fl('M-24 -40 H24 V0 H-24Z', F.natt) + sh('M-24 -38 H24 V0 H-24Z', F.natt, 7) + st('M-24 -10 H24', F.rod, 8) + rr(-40, -6, 80, 13, 6, F.natt, 7), 14) + droppar([[142, 224], [240, 226]], .7),

  varmebolja: (p) => tavla('vb', F.orange, K.solen(66, 66, 30) + kulle(F.sol, 244)) + at(10, 0, 1, rr(208, 30, 68, 226, 28, VIT) + st([66, 88, 110, 132, 154].map((y) => `M252 ${y} H264`).join(' '), INK, 6) + sh('M224 62 Q224 48 235 48 Q246 48 246 62 V188 A24 24 0 1 1 224 188Z', F.rod, 7) + st('M231 206 Q231 200 236 199', VIT, 5))
    + barn(p, 108, .78, (q) => ({ kort: true, sko: F.sjo, v: [q(62, 222), q(46, 196)], h: [q(150, 232), q(166, 212)], inre: K.min('oppen') + K.droppe(-52, -30, 1.1) + K.droppe(-20, -46, 1.1) + K.droppe(50, -28, 1.1) + fl('M-54 22 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z M30 22 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z', F.rod, .5) }))
    + K.glas(182, 196, F.sjo, .92) + ci(170, 212, 10, p.skin, 6) + at(46, 198, 1, sh('M0 0 L-34 -40 C-24 -64 26 -64 34 -40Z', F.ros, 7) + st('M0 0 L-14 -54 M0 0 L10 -56', INK, 5) + ci(0, 2, 9, p.skin, 6), -8),

  // the boat stands on its own reflection, the sail and the flag hang straight down
  vindstilla: (() => { const bat = ror('M160 26 V146', F.tra, 7) + sh('M154 34 C142 60 150 96 138 136 H96 Q108 118 104 104 Q124 84 154 34Z', VIT, 7) + st('M142 72 Q136 100 122 134', F.stal, 6) + sh('M168 44 Q180 70 174 96 Q186 114 188 136 H168Z', F.rod, 7) + sh('M86 144 H244 C240 164 226 176 210 176 H122 C102 176 90 164 86 144Z', F.brun);
    const b2 = at(28, 0, 1, bat); return tavla('vs', F.is, K.solen(248, 58, 20) + sh('M-10 170 C30 144 70 150 100 170 H310 C290 146 260 150 236 170Z', F.blad) + fl('M-10 170 H310 V310 H-10Z', F.sjo) + st('M-10 170 H310') + `<g transform="translate(0 348) scale(1 -1)" opacity=".5">${b2}</g>` + st('M30 206 H66 M218 236 H268 M40 262 H86', F.is, 7) + b2)
      + ror('M42 38 V262', VIT, 8) + ci(42, 32, 9, F.sol, 6) + sh('M48 46 C72 52 88 72 88 96 C92 116 86 138 92 156 Q82 164 72 156 Q60 160 48 148Z', F.sjo, 6) + st('M66 62 Q76 104 70 150', F.sol, 9) + st('M52 98 Q62 104 70 104 Q80 112 87 122', F.sol, 8) + st('M58 58 Q66 100 60 150', INK, 4) + rr(20, 256, 62, 20, 6, F.tra, 7); })(),

  uppehall: (p) => tavla('uh', F.sjo, K.solen(222, 74, 32) + moln2(66, 58, 1.05, F.gra) + droppar([[34, 112], [58, 130]], .85) + kulle(F.blad, 236) + sh('M168 262 q48 -20 96 0 q-48 20 -96 0Z', F.is, 7) + st('M196 260 H226', VIT, 6))
    + at(0, -4, 1, barn(p, 140, .82, (q) => ({ sko: F.sol, v: [q(98, 214), q(84, 196)], h: [q(190, 206), q(216, 186)], inre: upp(4) }))) + at(76, 208, 1, st('M0 -14 V-30 Q0 -44 -12 -44 Q-22 -42 -22 -32', INK, 17) + st('M0 -14 V-30 Q0 -44 -12 -44 Q-22 -42 -22 -32', F.tra, 6) + st('M0 50 V68', INK, 9) + sh('M-13 -12 H13 Q18 26 3 56 H-3 Q-18 26 -13 -12Z', F.rod, 7) + st('M-13 12 H14', INK, 5), 6) + ci(79, 196, 10, p.skin, 6),

  minusgrader: grader('mg', 178, F.sjo) + st('M148 246 H170', F.sjo, 11) + at(240, 150, 1, flinga(0, 0, 44, INK, 19) + st([0, 60, 120, 180, 240, 300].map((v) => { const a = (v + 30) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), q = (r, d) => `${(c * r - s * d).toFixed(1)} ${(s * r + c * d).toFixed(1)}`; return `M${q(40, 13)} L${q(26, 0)} L${q(40, -13)}`; }).join(' '), INK, 17) + flinga(0, 0, 44, F.is, 8)
    + st([0, 60, 120, 180, 240, 300].map((v) => { const a = (v + 30) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), q = (r, d) => `${(c * r - s * d).toFixed(1)} ${(s * r + c * d).toFixed(1)}`; return `M${q(40, 13)} L${q(26, 0)} L${q(40, -13)}`; }).join(' '), F.is, 7)),

  plusgrader: grader('pg', 70, F.rod) + st('M160 36 V58 M149 47 H171', F.rod, 10) + K.solen(242, 62, 26) + st('M242 188 V284', INK, 17) + st('M242 188 V282', F.tall, 7) + at(242, 262, .62, sh('M0 0 C8 -34 44 -42 74 -26 C62 6 28 18 0 0Z', F.blad, 11), -20) + at(242, 252, .62, sh('M0 0 C-8 -34 -44 -42 -74 -26 C-62 6 -28 18 0 0Z', F.blad, 11), 20) + [0, 72, 144, 216, 288].map((v) => at(242, 172, 1, ci(0, -24, 17, F.ros, 7), v)).join('') + ci(242, 172, 14, F.sol, 7),

  // three days beside each other on a screen
  vaderprognos: rr(6, 38, 288, 226, 24, F.natt) + [[24, F.blad], [110, F.sjo], [196, F.sol]].map(([x, c]) => rr(x, 58, 80, 186, 10, VIT, 6) + sh(`M${x} 86 V68 Q${x} 58 ${x + 10} 58 H${x + 70} Q${x + 80} 58 ${x + 80} 68 V86Z`, c, 6)).join('') + K.solen(64, 130, 19) + moln2(150, 132, .56, F.gra, 7) + st('M132 158 l-4 12 M150 158 l-4 12 M168 158 l-4 12', F.sjo, 7) + K.solen(224, 122, 14) + moln2(242, 140, .48, VIT, 7)
    + [[64, 196, F.rod], [150, 220, F.sjo], [236, 206, F.orange]].map(([x, y, c]) => rr(x - 9, 184, 18, 50, 9, F.is, 6) + st(`M${x} ${y} V226`, c, 8)).join(''),

  vindflojel: st('M206 28 H270 q18 0 18 -10 M224 54 H276 M12 66 H46 M12 92 H34', F.sjo, 9) + ror('M150 150 V232', F.gra, 8) + sh('M10 284 L150 206 L290 284Z', F.rod) + st('M74 284 L112 262 M150 262 V284 M150 244 L188 264 M226 284 L206 274', INK, 6) + ror('M50 188 H238', F.natt, 7) + sh('M228 164 L282 188 L228 212Z', F.natt) + sh('M64 188 L36 164 H12 L34 188 L12 212 H36Z', F.natt)
    + sh('M168 46 C156 30 168 14 180 24 C184 8 200 8 202 24 C218 16 226 34 212 48Z', F.rod, 7) + sh('M214 66 Q230 88 214 96 Q202 90 206 68Z', F.rod, 6) + sh('M206 40 L246 58 L206 74Z', F.sol, 7) + sh('M100 128 C84 116 56 108 38 74 C48 56 72 56 86 70 C80 48 94 30 112 34 C112 66 128 92 146 88 C162 82 160 58 170 46 C178 36 206 36 212 52 Q214 68 206 78 C208 126 184 150 164 152 L170 176 H132 L138 152 C120 150 108 142 100 128Z', F.natt) + ci(192, 52, 5, F.sol, 0) + st('M62 76 Q90 100 114 104 M98 52 Q104 78 124 94 M130 122 Q150 134 168 116', F.sjo, 6) + ci(150, 188, 9, F.sol, 6),

  // the cloud is the word: dark, low and heavy, the first rain under it
  regnmoln: moln2(240, 50, .74) + moln2(146, 126, 2.08, F.gra) + fl('M34 160 C24 126 62 120 84 138 C104 112 142 112 160 134 C182 110 222 116 238 136 C262 142 264 176 242 176 H52 Q38 176 34 160Z', F.natt) + moln2(146, 126, 2.08, 'none') + st('M74 100 Q78 74 102 68', F.stal, 10) + droppar([[60, 222], [102, 238], [146, 222], [190, 238], [232, 222]], 1.05),

  // a cloud as tall as a mountain over a small house, the flash inside it
  askmoln: sh('M8 262 Q80 246 150 252 T292 254 V276 Q292 290 278 290 H22 Q8 290 8 276Z', F.blad) + rr(222, 246, 40, 30, 3, F.gradde, 6) + sh('M210 250 L242 226 L274 250Z', F.rod, 6) + rr(234, 258, 14, 18, 2, F.brun, 5)
    + puff([[52, 186, 36], [102, 184, 38], [152, 184, 38], [202, 184, 38], [250, 186, 34], [78, 138, 36], [126, 134, 40], [178, 134, 40], [224, 142, 34], [104, 90, 36], [150, 88, 42], [198, 92, 36], [130, 52, 34], [172, 52, 34]], F.natt).replace(/$/, fl('M52 186 H250 V218 H52Z', F.natt) + st('M56 222 H246')) + st('M44 176 q10 -14 26 -12 M66 126 q10 -14 26 -12 M92 78 q8 -14 24 -14 M120 38 q12 -10 26 -4 M232 176 q12 -2 20 8 M206 82 q12 0 18 10', F.gra, 8)
    + sh('M158 58 L112 130 H142 L120 200 L190 112 H158 L186 58Z', F.sol) + st('M44 234 l-5 12 M82 234 l-5 12 M120 234 l-5 12 M158 234 l-5 12 M194 234 l-5 12', F.sjo, 8),

  fullmane: tavla('fm', F.natt, ci(150, 118, 92, F.sol, 0).replace('/>', ' opacity=".25"/>') + ci(150, 118, 74, F.sol) + ci(122, 92, 14, F.orange, 6) + ci(176, 132, 18, F.orange, 6) + ci(178, 82, 9, F.orange, 6) + ci(126, 146, 10, F.orange, 6) + prick([[40, 44], [64, 98], [36, 150], [258, 46], [238, 96], [264, 150], [90, 34], [220, 30], [230, 190], [66, 192]], VIT, 8) + kulle(F.tall, 246) + K.gran(54, 268, .62) + K.gran(98, 276, .48) + hus(224, 274, F.brun, F.sol)),

  dagg: (() => { const dr = (x, y, r) => ci(x, y, r, F.is, r > 10 ? 7 : 5) + ci(x - r * .3, y - r * .32, r * .26, VIT, 0), c = [214, 86], v = (i) => (i * 45 + 22.5) * Math.PI / 180, q = (i, r) => [c[0] + Math.cos(v(i)) * r, c[1] + Math.sin(v(i)) * r].map((z) => z.toFixed(1)).join(' ');
    const nat = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${c.join(' ')} L${q(i, 82)}`).join(' ') + [24, 46, 68].map((r) => 'M' + q(0, r) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ` Q${q(i + .5, r * .76)} ${q(i + 1, r)}`).join('')).join(' ');
    const stra = (d, c2) => sh(d, c2);
    return tavla('da', F.rosa, ci(64, 210, 46, F.sol) + fl('M0 214 H300 V300 H0Z', F.blad) + st('M0 214 H300') + stra('M126 310 C132 220 118 120 144 34 C158 120 158 220 168 310Z', F.tall) + stra('M262 310 C262 220 276 130 292 60 V310Z', F.tall) + st(nat, INK, 4) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const [a, b] = q(i, 46).split(' '), [e, f] = q(i + .5, 60).split(' '); return ci(+a, +b, 6, F.is, 4) + ci(+e, +f, 5, F.is, 4); }).join('')
      + stra('M8 310 C22 230 40 180 96 138 C84 190 70 240 66 310Z', F.blad) + stra('M196 310 C192 256 206 210 250 178 C244 220 236 260 240 310Z', F.blad) + stra('M84 310 C88 262 80 220 58 186 C104 210 122 254 124 310Z', F.tall)) + dr(92, 154, 12) + dr(54, 196, 17) + dr(146, 74, 11) + dr(140, 140, 15) + dr(150, 212, 18) + dr(236, 204, 13) + dr(214, 246, 18) + dr(102, 244, 14) + dr(38, 254, 13) + dr(278, 140, 11); })(),

  lavin: tavla('la', F.sjo, sh('M-10 34 L56 26 L112 92 L206 176 L310 250 V310 H-10Z', F.gra) + sh('M-10 34 L56 26 L112 92 L150 126 L118 128 L98 150 L66 122 L40 142 L-10 110Z', VIT) + K.gran(252, 268, .62) + K.gran(286, 284, .5) + st('M96 20 L142 66 M132 18 L176 62', VIT, 9)
      + at(22, 34, .86, fl('M100 134 H178 V224 H100Z', VIT) + puff([[84, 118, 24], [70, 158, 26], [116, 102, 22], [110, 146, 34], [152, 128, 30], [92, 196, 30], [138, 188, 38], [182, 162, 32], [128, 232, 30], [174, 220, 36], [208, 192, 28], [206, 238, 24], [122, 176, 26], [150, 160, 24], [120, 210, 24], [160, 206, 24], [98, 128, 18], [134, 116, 16], [136, 146, 24]]) + st('M104 134 q14 -14 28 0 M144 176 q16 -16 32 0 M112 196 q14 -14 26 0 M172 222 q12 -14 28 -2', F.sjo, 7) + puff([[232, 158, 10], [250, 200, 9], [216, 134, 7], [262, 178, 6], [240, 236, 8], [178, 106, 8]]))),

  torka_vader: tavla('to', F.gradde, K.solen(214, 74, 36) + fl('M0 170 H300 V300 H0Z', F.tra) + st('M0 170 H300') + st('M34 170 L58 200 L20 222 M58 200 L112 208 L104 246 L52 252 L20 222 M104 246 L128 290 M52 252 L44 290 M112 208 L132 172 M112 208 L176 214 L184 252 L128 262 M176 214 L206 190 L196 170 M206 190 L252 202 L286 184 M252 202 L246 244 L184 252 M246 244 L290 250 M246 244 L240 290 M184 252 L186 290', INK, 8))
    + st('M104 236 C100 180 96 130 118 106 C136 88 156 100 156 124', INK, 20) + st('M104 236 C100 180 96 130 118 106 C136 88 156 100 156 124', F.bark, 8) + [[102, 184, 212, 1.1], [100, 204, 152, 1.05]].map(([x, y, r, s]) => at(x, y, s, sh('M0 0 C-16 -14 -20 -44 0 -58 C14 -46 18 -16 0 0Z', F.tra, 7) + st('M0 -8 Q-4 -24 0 -40', INK, 5), r)).join('') + at(158, 124, 1, [44, -44, 22, -22, 0].map((v) => at(0, 0, 1, sh('M0 6 C-14 20 -12 44 -2 54 C12 44 14 20 0 6Z', F.rosa, 6), v)).join('') + sh('M-18 8 Q-16 -14 0 -14 Q16 -14 18 8 Q0 18 -18 8Z', F.brun, 7)) + el(104, 238, 26, 9, F.brun, 7),

  rimfrost: (() => { const b = (t, d) => [(1 - t) * (1 - t) * 0 + 2 * t * (1 - t) * d * 122, 104 - 208 * t], blad = 'M0 104 Q-122 0 0 -104 Q122 0 0 104Z', T = [.1, .22, .34, .46, .58, .7, .82, .92];
    const kant = [-1, 1].map((d) => T.map((t) => { const [x, y] = b(t, d), [x2, y2] = b(t + .02, d), v = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + (d > 0 ? 180 : 0) + (d > 0 ? 0 : 0); return spets(+x.toFixed(1), +y.toFixed(1), v, 20); }).join('')).join('');
    return tavla('rf', F.sjo, st('M-10 262 C60 250 110 236 150 214 S250 190 310 196', INK, 27) + st('M-10 262 C60 250 110 236 150 214 S250 190 310 196', F.brun, 13) + [[36, 244], [72, 236], [108, 222], [204, 188], [238, 182], [270, 180]].map(([x, y], i) => spets(x, y, -8 + i * 4, 18)).join('') + [[58, 262], [100, 250], [212, 214], [256, 210]].map(([x, y]) => spets(x, y, 176, 16)).join('')
      + at(166, 118, 1, st('M0 104 L-10 118', INK, 11) + sh(blad, F.tall) + st('M0 92 V-78 M0 52 L-34 22 M0 52 L34 22 M0 12 L-38 -20 M0 12 L38 -20 M0 -28 L-24 -50 M0 -28 L24 -50', F.is, 7) + kant + spets(0, -100, 0, 22) + prick([[-22, 44], [24, 48], [-30, 4], [28, 6], [-18, -28], [16, -26], [-14, 70], [12, -58]], VIT, 8), 14)) + flingor([[48, 62, 13], [260, 246, 12], [66, 140, 9]], VIT, 6); })(),

  vindstrut: K.golv(284, 14, 250) + ror('M52 40 V280', VIT, 10) + ci(52, 30, 11, F.rod) + st('M52 62 H76 M52 122 H76', INK, 8) + (() => { const X = [76, 118, 160, 202, 242, 280], o = [46, 40, 46, 56, 60, 56], u = [138, 128, 124, 122, 118, 108];
    return X.slice(0, -1).map((x, i) => sh(`M${x} ${o[i]} L${X[i + 1]} ${o[i + 1]} V${u[i + 1]} L${x} ${u[i]}Z`, i % 2 ? VIT : F.rav)).join('') + el(76, 92, 13, 46, F.rav) + el(76, 92, 5, 34, INK, 0); })() + st('M104 176 H216 q20 0 20 16 q0 14 -14 14 M90 206 H176 M112 18 H196 M128 236 H222', F.sjo, 10),
};
// Those that reach the edge, a little smaller round the middle: [scale, dx, dy]
const plats = { snoblandat_regn: [.96, 0, 6], tovader: [.95, 0, 7], varmebolja: [.98, 2, 0], vaderprognos: [.96, 0, 0], regnmoln: [.94, 7, 14], askmoln: [.96, 0, -2] };
export const B = Object.fromEntries(Object.entries(alla).map(([id, b]) => { const q = plats[id], i = (v) => (q ? at(150 * (1 - q[0]) + q[1], 150 * (1 - q[0]) + q[2], q[0], v) : v); return [id, typeof b === 'function' ? (p) => i(b(p)) : i(b)]; }));
