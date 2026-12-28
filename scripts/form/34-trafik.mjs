// Traffic and vehicles. Vehicles drive to the right and share wheels, panes, lamp and line with 9-fordon-fest.mjs.
import * as K from './kit.mjs';
import { barn, blek, vrid, ga, palm, inom, tofs } from './delar.mjs';
const { INK, F, VUXEN, st, sh, fl, el, ci, rr, ror, at, figur, golv } = K;
const VIT = '#fff';

// ---- parts of vehicles, as in 9-fordon-fest.mjs
const hjul = (x, y, r = 32, nav = F.stal) => ci(x, y, r, INK, 0) + ci(x, y, r * .46, nav, 0);
const ruta = (x, y, w, h, r = 10) => rr(x, y, w, h, r, F.is, 7);
const glasyta = (d) => sh(d, F.is, 7);
const lykta = (x, y) => el(x, y, 7, 11, F.sol, 6);
const KAROSS = 'M34 212 Q18 212 18 194 V170 Q18 144 46 140 L72 136 Q88 78 130 76 H172 Q212 78 232 136 Q282 142 282 176 V194 Q282 212 266 212Z';
const bilen = (c, band = '') => sh(KAROSS, c) + band + st(KAROSS) + glasyta('M92 136 Q102 98 130 97 H142 V136Z') + glasyta('M162 97 H170 Q198 99 211 136 H162Z') + (band ? '' : st('M164 158 H182', INK, 6)) + lykta(278, 172) + hjul(80, 214, 36) + hjul(220, 214, 36);
// a drawing made small that keeps a line one can see: the car from 0,0 (left, under the wheels)
const linje = (i, s, k = .8) => i.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${(v * k / s).toFixed(1)}"`);
const bilar = (x, y, s, c, r = 0) => at(x, y, s, `<g transform="translate(-18 -250)">${linje(bilen(c), s)}</g>`, r);
const hytt = (c) => sh('M200 210 V114 Q200 96 218 96 H240 Q256 96 261 110 L271 146 Q284 150 284 168 V198 Q284 210 272 210Z', c) + glasyta('M216 114 H238 Q244 114 247 122 L255 148 H216Z') + lykta(281, 180); // the cab of lastbil
const vag = (y, x1, x2, n, y2 = 288) => { const b = (x2 - x1) / n; return sh(`M${x1} ${y} ` + Array.from({ length: n }, () => `q${b / 2} -18 ${b} 0`).join(' ') + ` V${y2 - 14} Q${x2} ${y2} ${x2 - 14} ${y2} H${x1 + 14} Q${x1} ${y2} ${x1} ${y2 - 14}Z`, F.sjo); };
const vux = (p, cx, s, o = {}) => at(cx - 150 * s, 272 * (1 - s), s, figur(p, o));
const stjarna = (x, y, r, c = F.sol) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; return `${(x + q * Math.cos(v)).toFixed(1)} ${(y + q * Math.sin(v)).toFixed(1)}`; }).join(' L') + 'Z', c, 6);

const rullskridsko = (x, y, c) => at(x, y, 1, rr(-62, 56, 146, 18, 8, F.stal, 7) + sh('M78 58 H94 Q102 60 100 72 L94 84 H80Z', F.rav, 7)
  + sh('M-62 -96 H18 V-36 Q22 -18 46 -12 Q84 0 84 40 V58 H-62Z', c) + rr(-70, -112, 96, 28, 12, VIT) + st('M-18 -62 H6 M-18 -40 H6 M-8 -14 L12 -26', VIT, 7)
  + [-38, 46].map((u) => ci(u, 86, 23, F.sol) + ci(u, 86, 6, INK, 0)).join(''));
const uppifran = (x, y, r, c) => at(x, y, 1, rr(-16, -27, 32, 54, 11, c, 6) + rr(-10, -15, 20, 11, 4, F.is, 5) + rr(-10, 11, 20, 7, 3, F.is, 5), r); // a car from above, driving up

const R = {
  sparvagn: rr(8, 252, 284, 36, 9, F.gra) + st('M22 262 H278 M22 277 H278', INK, 9) + st('M22 262 H278 M22 277 H278', F.stal, 4) + st('M10 22 H290', INK, 6)
    + st('M150 92 L114 60 L150 28 L186 60 Z', INK, 7) + st('M122 26 H178', INK, 13) + rr(108, 84, 84, 20, 8, F.gra) + hjul(66, 238, 22) + hjul(104, 238, 22) + hjul(196, 238, 22) + hjul(234, 238, 22)
    + sh('M18 220 V126 Q18 100 44 100 H238 Q258 100 265 124 L284 188 V220 Q284 236 268 236 H34 Q18 236 18 220Z', F.gradde) + sh('M18 184 H283 L284 188 V220 Q284 236 268 236 H34 Q18 236 18 220Z', F.tall)
    + [34, 80].map((x) => ruta(x, 120, 36, 48)).join('') + ruta(184, 120, 36, 48) + rr(126, 118, 48, 116, 8, F.is, 7) + st('M150 120 V232', INK, 6) + glasyta('M234 120 H242 Q248 120 251 130 L264 172 H234Z') + lykta(281, 206),
  tunnelbana: (p) => rr(10, 10, 280, 278, 16, F.gradde) + st('M14 58 H40 M14 106 H28 M14 154 H28 M196 58 H286 M216 106 H286 M216 154 H286 M250 14 V56 M232 60 V104 M268 60 V104 M250 108 V152', F.ljus, 5)
    + sh('M26 238 V130 Q26 28 122 28 Q218 28 218 130 V238Z', F.stal) + sh('M42 238 V132 Q42 46 122 46 Q202 46 202 132 V238Z', INK)
    + sh('M42 236 H202 V288 H26 Q14 288 14 276 V260Z', F.gra) + st('M54 252 H186 M40 273 H186', F.brun, 9) + st('M88 236 L66 282 M152 236 L168 282', INK, 13) + st('M88 236 L66 282 M152 236 L168 282', F.stal, 5)
    + rr(74, 214, 28, 36, 8, F.stal, 7) + rr(140, 214, 28, 36, 8, F.stal, 7) + rr(62, 76, 120, 152, 34, F.sjo) + ruta(76, 94, 92, 56, 16) + st('M122 96 V148', INK, 6) + ci(86, 184, 12, F.sol, 7) + ci(158, 184, 12, F.sol, 7) + st('M110 186 H134', INK, 7)
    + sh('M190 218 H290 V274 Q290 288 276 288 H198Z', F.stal) + st('M201 226 L208 280', F.sol, 10) + barn(p, 250, .54, () => ({ blick: -9, hs: .94 })),
  // a scooter with a flat floor and small wheels, not a motorcycle
  moped: hjul(66, 228, 40) + hjul(238, 228, 40) + ror('M238 228 L208 84', F.stal, 9) + ror('M118 220 H168 Q192 220 200 194 L212 104', F.tall, 24)
    + sh('M22 214 Q18 150 72 144 H134 Q146 180 138 232 H118 Q112 184 66 184 Q30 186 22 214Z', F.tall) + rr(14, 160, 20, 18, 6, F.rod, 7) + sh('M194 208 Q206 176 240 178 Q276 182 284 214 Q240 194 194 208Z', F.tall)
    + sh('M84 146 Q80 120 102 120 H134 Q154 122 148 146Z', F.natt) + st('M30 138 L44 158 M66 138 V148', INK, 9) + rr(14, 80, 62, 54, 8, F.rod) + st('M14 98 H76', INK, 6) + st('M14 138 H80', INK, 10) + ror('M208 84 L176 70', INK, 8) + ror('M186 74 L172 68', F.rav, 13) + st('M208 82 L204 46', INK, 7) + ci(204, 36, 15, F.is, 7) + ci(226, 92, 18, F.sol),
  farja: sh('M8 212 H76 V272 Q76 288 60 288 H24 Q8 288 8 272Z', F.gra) + ror('M126 96 V200 M280 96 V200', VIT, 6) + st('M204 40 V14', INK, 7) + sh('M206 14 H232 V30 H206Z', F.sjo, 6) + rr(160, 40, 90, 46, 10, F.gradde) + ruta(172, 52, 28, 22, 6) + ruta(210, 52, 28, 22, 6) + rr(112, 84, 180, 20, 8, VIT)
    + bilar(130, 200, .275, F.sjo) + bilar(204, 200, .275, F.tall) + ror('M70 210 L114 204', F.stal, 8) + bilar(4, 206, .32, F.rod)
    + sh('M108 200 H292 L280 266 H124Z', F.sol) + st('M130 222 H272', INK, 6) + vag(254, 78, 292, 5),
  fartyg: [84, 134, 184].map((x) => sh(`M${x - 4} 96 L${x} 40 H${x + 34} L${x + 34} 96Z`, F.rod) + sh(`M${x - 1.5} 58 L${x} 40 H${x + 34} V58Z`, INK, 6)).join('') + K.moln(56, 32, .7, F.stal)
    + rr(66, 90, 164, 40, 8, VIT) + rr(42, 128, 206, 50, 8, VIT) + [82, 114, 146, 178, 206].map((x) => ruta(x - 8, 102, 18, 16, 4)).join('') + [62, 96, 130, 164, 198, 228].map((x) => ci(x, 152, 8, F.is, 6)).join('')
    + sh('M10 174 H222 L292 150 Q284 214 256 262 H46 Q18 230 10 174Z', F.natt) + st('M22 206 H270', F.rod, 8) + [58, 94, 130, 166].map((x) => ci(x, 190, 6, F.sol, 0)).join('') + st('M240 178 V206 M230 186 H250 M226 198 Q240 216 254 198', VIT, 6) + st('M10 174 H222 L292 150', INK) + vag(244, 10, 290, 7),
  kanot: ror('M118 172 L196 66', F.tra, 9) + vrid(36, 196, 66, sh('M-9 4 C-26 -8 -26 -50 0 -62 C26 -50 26 -8 9 4Z', F.sol))
    + sh('M12 114 Q8 186 48 212 Q150 240 252 212 Q292 186 288 114 Q258 156 150 156 Q42 156 12 114Z', F.rod) + sh('M12 114 Q42 150 150 150 Q258 150 288 114 Q270 164 230 172 Q150 182 70 172 Q30 164 12 114Z', F.ljus) + ror('M84 156 L78 170 M216 156 L222 170', F.tra, 8) + ror('M118 172 L133 152', F.tra, 9) + st('M12 114 Q30 164 70 172 Q150 182 230 172 Q270 164 288 114', INK) + st('M44 194 Q150 220 256 194', VIT, 7) + vag(220, 8, 292, 7),
  rullskridskor: rullskridsko(82, 120, F.rod) + rullskridsko(186, 174, F.rod),
  overgangsstalle: (p) => sh('M10 176 H290 V274 Q290 288 276 288 H24 Q10 288 10 274Z', F.gra) + [18, 74, 130, 186, 242].map((x) => fl(`M${x + 6} 216 H${x + 34} L${x + 32} 280 H${x - 2}Z`, VIT)).join('')
    + at(30, 14, .9, rr(156, 166, 28, 38, 9, INK) + rr(246, 166, 28, 38, 9, INK) + sh('M168 104 L182 50 Q186 36 200 36 H230 Q244 36 248 50 L262 104Z', F.sjo) + glasyta('M184 100 L194 60 Q196 54 202 54 H228 Q234 54 236 60 L246 100Z') + rr(142, 100, 146, 84, 26, F.sjo) + ci(166, 138, 13, F.sol, 7) + ci(264, 138, 13, F.sol, 7) + rr(192, 130, 46, 18, 8, F.stal, 6) + st('M160 166 H270', INK, 6))
    + barn(p, 80, .88, () => ({ ...ga, hs: .92, v: [[108, 208], [94, 226]], h: [[200, 204], [206, 178]] })),
  vagskylt: golv(280, 60, 240) + ror('M150 24 V272', F.stal, 14) + sh('M50 40 H228 L286 84 L228 128 H50 Q38 128 38 116 V52 Q38 40 50 40Z', F.sjo) + sh('M250 144 H72 L14 188 L72 232 H250 Q262 232 262 220 V156 Q262 144 250 144Z', F.tall)
    + st('M150 84 H238 M210 60 L238 84 L210 108', VIT, 15) + st('M150 188 H62 M90 164 L62 188 L90 212', VIT, 15) + fl('M58 86 L92 56 L126 86 H116 V112 H68 V86Z', VIT) + fl('M208 156 L236 190 H224 L242 210 H214 V222 H202 V210 H174 L192 190 H180Z', VIT),
  stoppskylt: ror('M150 210 V278', F.stal, 18) + sh('M105 12 H195 L257 74 V164 L195 226 H105 L43 164 V74Z', F.rod) + st('M111 27 H189 L242 80 V158 L189 211 H111 L58 158 V80Z', VIT, 8)
    + st('M102 100 Q97 91 87 91 Q73 91 73 104 Q73 115 87 118 Q103 121 103 133 Q103 147 87 147 Q75 147 71 138 M114 92 H146 M130 92 V147 M202 147 V92 H214 Q230 92 230 107 Q230 122 214 122 H202', VIT, 12) + `<ellipse cx="171" cy="119.500" rx="16" ry="27.500" fill="none" stroke="${VIT}" stroke-width="12"/>`,
  bilbalte: (p) => { const o = { hs: tofs(p) ? .85 : .95, hals: [150, 172], hoft: [150, 232], v: [[104, 212], [116, 244]], h: [[204, 206], [206, 226]], vb: [[116, 252], [112, 276]], hb: [[184, 252], [188, 276]] };
    return blek(rr(88, 12, 124, 90, 30, F.natt) + rr(48, 76, 204, 190, 40, F.natt) + rr(26, 222, 248, 58, 26, F.natt) + figur(p, o))
      + ror('M66 122 Q92 146 116 168 L200 244', F.rod, 17) + ror('M96 238 Q148 258 200 246', F.rod, 17) + rr(184, 226, 42, 40, 9, F.stal) + rr(195, 236, 20, 14, 4, F.rod, 5) + blek(K.huvud(150, 108, p, 'glad', { s: o.hs })); },
  rondell: rr(10, 10, 280, 280, 30, F.blad) + sh('M114 14 H186 V60 A97 97 0 0 1 240 114 H286 V186 H240 A97 97 0 0 1 186 240 V286 H114 V240 A97 97 0 0 1 60 186 H14 V114 H60 A97 97 0 0 1 114 60Z', F.gra) + rr(10, 10, 280, 280, 30, 'none')
    + st('M150 22 V32 M150 268 V278 M22 150 H32 M268 150 H278', VIT, 6) + ci(150, 150, 38, F.blad) + [0, 72, 144, 216, 288].map((a) => vrid(a, 150, 150, ci(0, -15, 9, F.ros, 5))).join('') + ci(150, 150, 7, F.sol, 5)
    + [-42, 78, 198].map((a) => vrid(a, 150, 150, st('M66 18 A68 68 0 0 0 66 -18 M50 -8 L65 -20 L78 -6', VIT, 8))).join('') + [[18, F.rod], [-102, F.sjo], [138, F.sol]].map(([a, c]) => vrid(a, 150, 150, uppifran(68, 0, 0, c))).join(''),
  bro: vag(236, 10, 290, 7) + sh('M8 160 H46 L66 288 H22 Q8 288 8 274Z', F.blad) + sh('M292 160 H254 L234 288 H278 Q292 288 292 274Z', F.blad) + bilar(102, 116, .38, F.rod)
    + sh('M8 158 Q150 76 292 158 V196 L252 190 V250 H226 Q222 168 150 168 Q78 168 74 250 H48 V190 L8 196Z', F.tra) + st('M8 172 Q150 92 292 172', INK, 6) + st('M92 158 L82 144 M150 162 V136 M208 158 L218 144 M64 186 L56 176 M236 186 L244 176', INK, 6) + st('M116 262 q10 -10 20 0 t20 0 t20 0', VIT, 7),
  tunnel: at(222, 100, .54, linje(K.gran(0, 0, 1), .54, .9)) + at(74, 104, .5, linje(K.gran(0, 0, 1), .5, .9)) + sh('M8 266 Q14 116 92 78 Q150 48 208 78 Q286 116 292 266Z', F.blad) + sh('M58 266 V178 Q58 86 150 86 Q242 86 242 178 V266Z', F.stal) + st('M62 186 H76 M224 186 H238 M84 122 L94 132 M216 122 L206 132 M150 90 V104', INK, 6)
    + sh('M80 266 V180 Q80 108 150 108 Q220 108 220 180 V266Z', INK) + sh('M80 256 L126 206 H174 L220 256 L262 290 H38Z', F.gra) + st('M150 278 V286', VIT, 8)
    + rr(108, 236, 22, 30, 7, INK) + rr(170, 236, 22, 30, 7, INK) + sh('M114 198 L122 166 Q124 158 132 158 H168 Q176 158 178 166 L186 198Z', F.sjo) + glasyta('M128 194 L134 174 H166 L172 194Z') + rr(100, 194, 100, 54, 17, F.sjo) + rr(108, 210, 20, 16, 5, F.rod, 5) + rr(172, 210, 20, 16, 5, F.rod, 5) + rr(138, 216, 24, 14, 4, VIT, 5),
  cykelhjalme: (p) => K.nara(p, 'skrattar') + st('M72 100 Q74 176 150 216 Q226 176 228 100', INK, 17) + st('M72 100 Q74 176 150 216 Q226 176 228 100', F.natt, 6) + rr(130, 204, 40, 24, 8, F.sol, 7)
    + sh('M46 104 C36 38 88 10 150 10 C212 10 264 38 254 104 Q252 114 240 110 Q196 92 150 92 Q104 92 60 110 Q48 114 46 104Z', F.rod) + sh('M150 26 Q164 48 162 76 H138 Q136 48 150 26Z', F.natt, 6) + sh('M106 34 Q104 58 110 80 L86 86 Q80 54 106 34Z', F.natt, 6) + sh('M194 34 Q196 58 190 80 L214 86 Q220 54 194 34Z', F.natt, 6),
  trafikkon: rr(26, 244, 248, 38, 15, F.rav) + sh('M130 30 Q132 16 150 16 Q168 16 170 30 L228 248 H72Z', F.rav) + sh('M115 88 H185 L199 142 H101Z', VIT) + sh('M91 178 H209 L221 224 H79Z', VIT),
  sopbil: rr(86, 190, 180, 24, 8, F.gra) + sh('M96 58 H176 Q192 58 192 74 V200 H64 L56 150Z', F.blad) + sh('M96 58 L56 150 L64 200 H96Z', F.gra) + ror('M96 156 L72 112', F.stal, 9)
    + at(144, 126, .9, [0, 120, 240].map((a) => at(0, 0, 1, st('M-22 26 H18 M4 12 L20 26 L4 40', VIT, 11), a)).join('')) + hytt(F.rav) + hjul(110, 218, 31) + hjul(236, 218, 31)
    + at(66, 74, .92, sh('M-26 -30 H26 L20 34 Q19 42 10 42 H-10 Q-19 42 -20 34Z', F.tall) + st('M-10 -14 V24 M10 -14 V24', INK, 5) + ci(-20, 40, 9, INK, 0) + sh('M-28 -30 Q-48 -34 -50 -58 L-38 -60 Q-32 -44 -24 -42Z', F.tall, 7), 118),
  gravmaskin: ror('M100 172 L168 52', F.sol, 24) + ror('M168 52 L246 116', F.sol, 18) + ci(168, 52, 9, F.stal, 6) + sh('M206 280 Q212 240 236 234 Q262 228 288 280Z', F.brun) + rr(14, 218, 150, 54, 27, INK) + [42, 74, 106, 138].map((x) => ci(x, 245, 13, F.stal, 0)).join('')
    + sh('M14 208 V158 Q14 144 28 144 H86 V208Z', F.sol) + st('M30 166 H62 M30 182 H62', INK, 6) + rr(70, 88, 80, 122, 14, F.sol) + ruta(86, 104, 48, 54) + sh('M206 168 Q214 142 236 150 Q250 142 262 168Z', F.brun) + st('M206 170 L190 158 M214 190 L198 184', INK, 11) + sh('M202 166 H262 L240 124 L262 112 Q296 142 288 178 Q280 208 246 208 Q212 204 202 166Z', F.gra) + ci(250, 118, 9, F.stal, 6) + golv(280, 10, 290),
  lyftkran: golv(280, 12, 288) + st('M106 22 L30 62 M106 22 L272 62', INK, 6) + st('M94 78 L118 110 L94 142 L118 174 L94 206 L118 238 L94 268', INK, 6) + ror('M88 74 V268 M124 74 V268', F.sol, 7) + ror('M106 24 L88 66 M106 24 L124 66', F.sol, 7) + rr(66, 262, 80, 18, 6, F.gra)
    + rr(16, 54, 270, 22, 7, F.sol) + st('M150 58 L160 72 L170 58 L180 72 L190 58 L200 72 L210 58 L220 72 L230 58 L240 72 L250 58 L260 72 L270 58', INK, 5) + rr(16, 66, 42, 42, 7, F.gra) + rr(126, 72, 38, 40, 8, F.sol) + ruta(140, 82, 18, 18, 4)
    + st('M230 76 V120 M230 120 L200 154 M230 120 L260 154', INK, 6) + ci(230, 122, 8, F.rod, 6) + rr(188, 150, 84, 30, 6, F.rod) + st('M216 152 V178 M244 152 V178', INK, 6)
    + rr(174, 220, 108, 60, 4, F.rod) + st('M176 240 H280 M176 260 H280 M210 222 V238 M246 222 V238 M192 242 V258 M228 242 V258 M264 242 V258 M210 262 V278 M246 262 V278', INK, 5),
  betongbil: st('M24 206 V236', INK, 22) + st('M24 206 V236', F.stal, 10) + sh('M8 254 Q8 230 26 230 Q50 230 58 254Z', F.stal) + golv(254, 10, 290) + rr(54, 188, 214, 24, 8, F.gra) + sh('M150 192 L162 128 H190 V192Z', F.gra) + ror('M68 190 L62 140', F.gra, 8)
    + (() => { const d = 'M-92 -20 L-34 -56 H28 Q64 -48 64 0 Q64 48 28 56 H-34 L-92 20Z'; return at(120, 122, 1, sh(d, VIT) + sh('M-62 -39 L-34 -56 L-10 56 H-34 L-46 48Z', F.rav, 6) + sh('M8 -56 H28 Q36 -54 42 -50 L54 34 Q46 52 30 56Z', F.rav, 6) + st(d) + rr(-102, -26, 18, 52, 7, F.gra), 14); })()
    + sh('M14 128 H46 L44 146 Q30 176 32 214 H10 Q6 168 14 128Z', F.stal) + hytt(F.sjo) + hjul(96, 218, 31) + hjul(164, 218, 31) + hjul(236, 218, 31),
  bargningsbil: ror('M160 188 L108 74', F.stal, 12) + bilar(24, 256, .45, F.rod, -20) + st('M108 72 V158 q12 6 6 16 q-10 8 -16 -4', INK, 7) + rr(130, 184, 140, 28, 8, F.gra) + sh('M136 190 V166 H200 V190Z', F.sol)
    + rr(216, 74, 32, 22, 8, F.rav) + st('M232 60 V48 M208 68 L198 58 M256 68 L266 58', INK, 6) + hytt(F.sol) + hjul(164, 218, 31) + hjul(238, 218, 31) + golv(252, 8, 292),
  elsparkcykel: ror('M234 232 L202 50', F.natt, 24) + ror('M150 46 L246 30', INK, 9) + ror('M150 46 L168 43 M228 33 L246 30', F.blad, 15) + rr(184, 18, 34, 28, 8, F.is, 7) + sh('M224 92 L286 78 V122 L230 112Z', F.sol, 6) + ci(222, 102, 13, VIT, 7)
    + ror('M58 214 H168 Q206 214 218 160', F.blad, 30) + rr(76, 204, 88, 20, 8, F.natt, 6) + ror('M28 206 Q34 184 58 188', F.blad, 8) + hjul(54, 246, 32) + hjul(238, 246, 32) + at(98, 104, 1.75, sh('M6 -30 L-18 6 H-3 L-8 30 L18 -8 H3Z', F.sol, 4.6)),
  permobil: (p) => at(44, 0, 1, rr(20, 46, 32, 54, 12, F.natt) + ror('M38 84 L50 196', F.natt, 20) + ror('M150 206 L170 238 H208', F.stal, 9) + rr(44, 210, 116, 34, 14, F.rod) + rr(44, 188, 114, 24, 11, F.natt)
      + at(-20, 3.2, .8, figur(p, { hs: tofs(p) ? .82 : .95, blick: 6, hoft: [150, 216], hals: [150, 160], v: null, h: null, vb: [[216, 214], [252, 268]], hb: [[218, 210], [262, 268]], tar: [1, 1] }))
      + ror('M66 170 H142', F.natt, 10) + rr(136, 160, 46, 24, 8, F.stal, 7) + st('M164 160 V126', INK, 9) + ci(164, 122, 11, F.natt, 0) + at(-20, 3.2, .8, K.arm(p, [177, 174], [198, 202], [226, 180])) + hjul(104, 244, 34) + hjul(40, 260, 18) + hjul(172, 260, 18)),
  rullstol: ror('M86 160 V50 H46', F.stal, 9) + ror('M46 50 H62', INK, 13) + ror('M92 108 H176 V160', F.stal, 9) + ror('M182 166 L218 232', F.stal, 9) + ror('M214 238 H262', F.natt, 11) + ror('M196 170 L196 236', F.stal, 7) + hjul(196, 252, 26) + rr(74, 64, 26, 100, 11, F.rod) + rr(80, 146, 116, 26, 11, F.rod) + rr(92, 94, 74, 20, 10, F.natt)
    + [0, 45, 90, 135].map((a) => vrid(a, 112, 200, st('M-70 0 H70', INK, 4))).join('') + st('M112 122 a78 78 0 1 0 .1 0', INK, 15) + st('M112 142 a58 58 0 1 0 .1 0', INK, 13) + st('M112 142 a58 58 0 1 0 .1 0', F.stal, 5) + ci(112, 200, 13, F.stal, 7),
  rollator: golv(282, 14, 286) + at(0, 8, 1, blek(vux(VUXEN.mormor, 74, .94, { blick: 7, klanning: false, v: null, h: null, vb: [[126, 236], [104, 260]], hb: [[172, 236], [184, 262]], tar: [1, 1] })))
    + ror('M212 178 L168 244', F.rod, 10) + ror('M136 136 H166 L252 246', F.rod, 10) + rr(184, 174, 74, 18, 8, F.natt) + sh('M204 122 H280 L270 168 H214Z', F.stal, 7) + st('M208 138 H276 M212 154 H272 M230 124 V166 M254 124 V166', INK, 5) + ror('M126 136 H146', INK, 13) + st('M132 156 H152 L164 142', INK, 7) + hjul(168, 252, 25) + hjul(254, 252, 25)
    + blek(K.arm(VUXEN.mormor, [98, 150], [100, 176], [134, 138])),
  skoter: sh('M8 274 Q60 252 130 262 Q220 252 292 270 V280 Q292 288 280 288 H20 Q8 288 8 278Z', VIT) + rr(20, 200, 166, 58, 29, INK) + [50, 86, 122, 156].map((x) => ci(x, 229, 13, F.stal, 0)).join('') + ror('M222 190 L236 246', F.stal, 9) + ror('M180 252 H262 Q282 250 284 226', F.sol, 10)
    + sh('M26 198 Q12 176 34 164 H150 Q168 128 196 126 Q250 134 276 184 Q280 202 262 204 H42 Q30 204 26 198Z', F.sjo) + sh('M36 162 Q32 134 56 134 H136 Q156 136 150 162Z', F.natt) + sh('M178 130 Q178 84 156 62 Q206 74 222 136Z', F.is) + ror('M166 130 L142 104', INK, 8) + ror('M148 110 L134 98', F.rod, 12) + lykta(262, 170) + st('M176 176 H222', VIT, 9)
    + [[40, 60], [96, 28], [250, 40], [84, 92], [276, 96]].map(([x, y]) => ci(x, y, 7, F.is, 5)).join(''),
  luftballong: st('M112 200 L126 246 M188 200 L174 246', INK, 6) + sh('M150 204 Q134 222 150 236 Q166 222 150 204Z', F.rav, 6) + (() => { const d = 'M150 12 C222 12 258 58 252 108 C246 154 206 174 190 204 H110 C94 174 54 154 48 108 C42 58 78 12 150 12Z';
    return sh(d, F.rod) + sh('M150 12 C186 12 212 58 208 108 C204 154 178 174 170 204 H130 C122 174 96 154 92 108 C88 58 114 12 150 12Z', F.sol, 7) + sh('M150 12 C162 12 172 58 170 108 C168 154 160 174 158 204 H142 C140 174 132 154 130 108 C128 58 138 12 150 12Z', F.sjo, 7) + st(d); })() + rr(106, 196, 88, 16, 7, F.rod, 7)
    + rr(114, 240, 72, 48, 12, F.tra) + rr(108, 236, 84, 16, 8, F.brun, 7) + st('M134 262 V276 M150 262 V276 M166 262 V276', INK, 5) + K.moln(56, 226, .7) + K.moln(248, 250, .7),
  rymdraket: K.moln(92, 262, .86) + K.moln(212, 262, .86) + sh('M116 208 Q104 244 150 284 Q196 244 184 208Z', F.rav) + sh('M134 208 Q130 236 150 258 Q170 236 166 208Z', F.sol, 6) + sh('M106 128 Q62 156 60 218 L112 194Z', F.rod) + sh('M194 128 Q238 156 240 218 L188 194Z', F.rod) + rr(120, 192, 60, 22, 7, F.gra)
    + sh('M150 12 C200 54 210 130 192 198 H108 C90 130 100 54 150 12Z', VIT) + sh('M150 12 C172 30 186 54 192 80 H108 C114 54 128 30 150 12Z', F.rod) + ci(150, 118, 25, F.natt) + ci(150, 118, 16, F.is, 5) + st('M150 166 V206', F.rod, 12) + stjarna(46, 64, 22) + stjarna(256, 84, 22) + stjarna(236, 26, 13),
  postbil: (() => { const d = 'M40 218 Q20 218 20 198 V104 Q20 76 48 76 H178 Q204 76 216 100 L234 140 Q282 144 282 178 V198 Q282 218 264 218Z';
    return golv(268, 10, 290) + at(56, 32, .84, linje(sh(d, F.sol) + glasyta('M176 98 H184 Q196 98 202 110 L214 142 H176Z') + st('M180 164 H196', INK, 6) + lykta(279, 170) + hjul(78, 228, 40) + hjul(222, 228, 40) + sh('M40 98 H158 V176 H40Z', VIT) + st('M42 100 L92 142 Q99 148 106 142 L156 100', INK, 7), .84, .95))
      + rr(12, 212, 52, 52, 5, F.ljus) + st('M38 214 V262 M14 238 H62', F.rod, 7) + rr(12, 212, 52, 52, 5, 'none') + rr(16, 172, 42, 40, 5, F.tra) + st('M37 174 V210', F.sol, 7) + rr(16, 172, 42, 40, 5, 'none'); })(),
  taxi: (() => { const rutor = [...Array(17)].map((_, i) => fl(`M${20 + i * 15.6} ${i % 2 ? 158 : 173} h15.6 v15 h-15.6Z`, INK)).join('');
    return golv(272, 8, 292) + at(-4, 67, .8, linje(rr(116, 40, 72, 34, 10, F.gradde) + st('M152 26 V14 M112 34 L98 24 M192 34 L206 24', INK, 6) + bilen(F.sol, fl('M20 158 H280 V188 H20Z', VIT) + rutor + st('M20 158 H280 M20 188 H282', INK, 5)), .8, .95))
      + vux({ ...VUXEN.pappa, shirt: F.lila }, 250, .74, { blick: -8, face: 'skrattar', hs: .9, v: null, h: [[198, 176], [192, 204]] }) + at(139, 70.7, .74, K.arm({ ...VUXEN.pappa, shirt: F.lila }, [119, 148], [78, 144], [58, 104], { handen: false }) + palm(VUXEN.pappa, 57, 104, .56, -8, 1)); })(),
  fyrhjuling: (() => { const dack = (x, y, r) => [...Array(12)].map((_, i) => vrid(i * 30, x, y, rr(-8, -r - 8, 16, 14, 3, INK, 0))).join('') + hjul(x, y, r), bort = (x) => ci(x, 218, 38, F.gra) + ci(x, 218, 17, F.stal, 6);
    return bort(127) + bort(250) + ror('M190 120 L172 56', F.stal, 9) + ror('M190 54 L150 66', INK, 8) + ror('M162 62 L146 67', F.rav, 13) + ror('M22 104 H90 M40 104 V126 M80 104 V126', F.stal, 6) + ror('M214 110 H284 M232 110 V130 M268 110 V130', F.stal, 6)
      + rr(104, 158, 56, 32, 10, F.gra) + dack(64, 226, 46) + dack(196, 226, 46) + sh('M10 184 Q12 130 62 126 H108 Q130 146 168 142 Q188 114 218 118 H252 Q288 124 290 176 Q256 158 236 164 Q214 156 188 158 Q164 162 154 184 H116 Q104 160 70 158 Q34 158 10 184Z', F.rod) + sh('M84 130 Q82 108 104 108 H146 Q170 108 174 142 Q120 150 84 130Z', F.natt) + ci(272, 142, 11, F.sol, 6); })(),
};
// lines that end at 294 at the outermost
export const B = Object.fromEntries(Object.entries(R).map(([k, v]) => [k, typeof v === 'string' && !['stoppskylt', 'trafikkon', 'rymdraket', 'rondell'].includes(k) ? inom(v, .97) : v]));
