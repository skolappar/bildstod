// Vehicles, winter and water, and the feasts of the year. All vehicles drive to the right and share wheels, panes, lamp and line.
import * as K from './kit.mjs';
const { INK, F, BARN, st, sh, fl, el, ci, rr, ror, at, figur } = K;

// ---- parts of vehicles
const hjul = (x, y, r = 32, nav = F.stal) => ci(x, y, r, INK, 0) + ci(x, y, r * .46, nav, 0);
const ruta = (x, y, w, h, r = 10) => rr(x, y, w, h, r, F.is, 7);
const glasyta = (d) => sh(d, F.is, 7);
const lykta = (x, y) => el(x, y, 7, 11, F.sol, 6);
const blaljus = (x, y, w = 46) => sh(`M${x - w / 2} ${y} V${y - 12} Q${x - w / 2} ${y - 26} ${x - w / 2 + 14} ${y - 26} H${x + w / 2 - 14} Q${x + w / 2} ${y - 26} ${x + w / 2} ${y - 12} V${y}Z`, F.sjo)
  + st(`M${x} ${y - 42} V${y - 54} M${x - w / 2 - 6} ${y - 36} L${x - w / 2 - 15} ${y - 45} M${x + w / 2 + 6} ${y - 36} L${x + w / 2 + 15} ${y - 45}`, INK, 6);
const KAROSS = 'M34 212 Q18 212 18 194 V170 Q18 144 46 140 L72 136 Q88 78 130 76 H172 Q212 78 232 136 Q282 142 282 176 V194 Q282 212 266 212Z';
const bilen = (c, band = '') => sh(KAROSS, c) + band + st(KAROSS) + glasyta('M92 136 Q102 98 130 97 H142 V136Z') + glasyta('M162 97 H170 Q198 99 211 136 H162Z') + st('M164 158 H182', INK, 6) + lykta(278, 172) + hjul(80, 214, 36) + hjul(220, 214, 36);
const bussen = rr(18, 54, 264, 164, 32, F.sjo) + fl('M22 158 H222 V174 H22Z', '#fff') + [36, 84, 132, 180].map((x) => ruta(x, 82, 38, 54)).join('') + rr(230, 82, 38, 128, 8, F.is, 7) + st('M249 84 V208', INK, 6) + lykta(280, 184) + hjul(78, 218, 34) + hjul(186, 218, 34);
const stege = (l) => st([1, 2, 3, 4, 5].map((i) => `M${(i * l) / 6} -11 V11`).join(' '), INK, 7) + ror(`M0 -13 H${l} M0 13 H${l}`, F.stal, 3);

// ---- water, snow and hats
const vatten = (y, y2 = 284, x1 = 14, n = 6) => { const b = (300 - 2 * x1) / n; return sh(`M${x1} ${y} ` + Array.from({ length: n }, () => `q${b / 2} -20 ${b} 0`).join(' ') + ` V${y2 - 16} Q${300 - x1} ${y2} ${284 - x1} ${y2} H${x1 + 16} Q${x1} ${y2} ${x1} ${y2 - 16}Z`, F.sjo); };
const mossa = (x, y, c, lut = 0, s = 1) => at(x, y, s, ci(0, -104, 15, '#fff') + sh('M-68 -22 C-70 -76 -38 -96 0 -96 C38 -96 70 -76 68 -22Z', c) + rr(-76, -40, 152, 28, 14, '#fff'), lut);
const hjalm = (x, y, c, s = 1) => at(x, y, s, sh('M-70 -14 C-76 -72 -40 -96 0 -96 C40 -96 76 -72 70 -14 Q88 -14 92 -4 Q40 -20 -70 -14Z', c));
const stjarna = (x, y, r, c = F.sol) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; return `${(x + q * Math.cos(v)).toFixed(1)} ${(y + q * Math.sin(v)).toFixed(1)}`; }).join(' L') + 'Z', c, 7);
// strokes that melt into one body: [path, width], one outline around all of them
const kropp = (c, ...d) => d.map(([p, w]) => st(p, INK, w + 16)).join('') + d.map(([p, w]) => st(p, c, w)).join('');

const skridsko = (x, y, c) => at(x, y, 1, ror('M-52 92 H70 Q90 92 90 74', F.stal, 6) + st('M-36 62 V84 M44 62 V84', INK, 14)
  + sh('M-62 -96 H18 V-36 Q22 -18 46 -12 Q84 0 84 40 V58 H-62Z', c) + rr(-70, -112, 96, 28, 12, '#fff') + st('M-18 -62 H6 M-18 -40 H6 M-8 -14 L12 -26', '#fff', 7) + rr(-68, 48, 158, 16, 7, INK, 0));
const skida = (x) => ror(`M${x} 272 V72 Q${x} 36 ${x + 22} 28`, F.rav, 24) + st(`M${x} 240 V214 M${x} 126 V100`, F.sol, 24) + rr(x - 19, 142, 38, 56, 10, F.stal, 7) + st(`M${x - 16} 170 H${x + 16}`, INK, 6);
const stav = (x) => ror(`M${x} 90 V274`, F.stal, 5) + ror(`M${x} 38 V84`, F.sjo, 12) + ror(`M${x - 16} 246 H${x + 16}`, F.sjo, 4);
const blomma = (x, y, c) => [0, 1, 2, 3, 4].map((i) => { const v = -Math.PI / 2 + i * 1.2566; return ci(+(x + 10 * Math.cos(v)).toFixed(1), +(y + 10 * Math.sin(v)).toFixed(1), 8, c, 5); }).join('') + [0, 1, 2, 3, 4].map((i) => { const v = -Math.PI / 2 + i * 1.2566; return ci(+(x + 9 * Math.cos(v)).toFixed(1), +(y + 9 * Math.sin(v)).toFixed(1), 6.5, c, 0); }).join('') + ci(x, y, 6, F.sol, 0);
const kula = (x, y, c) => ci(x, y, 14, c, 7);
const publik = (x, har, hud, c) => sh(`M${x - 38} 290 Q${x - 36} 268 ${x} 268 Q${x + 36} 268 ${x + 38} 290Z`, c, 7) + ci(x - 25, 250, 6, hud, 6) + ci(x + 25, 250, 6, hud, 6) + sh(`M${x} 214 Q${x + 28} 226 ${x + 25} 250 Q${x + 20} 272 ${x} 272 Q${x - 20} 272 ${x - 25} 250 Q${x - 28} 226 ${x} 214Z`, har, 7);

const glasen = sh('M20 134 Q20 112 42 112 H116 Q138 112 136 138 Q134 224 80 226 Q24 224 20 134Z', F.rod) + sh('M38 136 Q38 130 44 130 H112 Q119 130 119 138 Q116 208 80 208 Q42 207 38 136Z', F.natt, 6);

export const B = {
  // ---- vehicles
  buss: bussen,
  bil: bilen(F.rod),
  tag: st('M14 252 H286', INK, 8) + st('M40 254 V268 M95 254 V268 M150 254 V268 M205 254 V268 M260 254 V268', INK, 12)
    + st('M118 198 H150', INK, 12) + rr(18, 118, 104, 96, 16, F.sol) + ruta(32, 136, 32, 36) + ruta(76, 136, 32, 36) + hjul(44, 222, 25) + hjul(98, 222, 25)
    + ci(246, 64, 11, '#fff') + K.moln(204, 44, .8) + sh('M264 196 L290 236 H246Z', F.sol) + sh('M232 130 L236 102 H226 V84 H270 V102 H260 L264 130Z', F.natt) + rr(180, 126, 100, 86, 30, F.rod) + rr(142, 92, 62, 120, 10, F.rod) + rr(132, 78, 82, 20, 10, F.natt) + ruta(156, 114, 34, 38) + lykta(278, 156) + hjul(170, 222, 25) + hjul(224, 222, 25),
  // the place, not the waiting: a sign with a bus, a shelter with a bench, nobody there
  busshallplats: K.golv(278, 14, 286) + rr(124, 124, 150, 146, 6, F.is) + st('M199 126 V268', INK, 6) + ror('M146 238 V270 M252 238 V270', F.tra, 7) + rr(134, 220, 130, 20, 9, F.tra) + rr(106, 100, 180, 26, 13, F.rav)
    + ror('M62 110 V272', F.stal, 8) + rr(14, 18, 96, 96, 18, F.sjo) + rr(29, 40, 66, 44, 11, '#fff', 0) + fl('M36 48 H52 V62 H36Z M56 48 H71 V62 H56Z M75 48 H88 V62 H75Z', F.sjo) + ci(44, 86, 9, INK, 0) + ci(80, 86, 9, INK, 0),
  traktor: ror('M240 126 V74', F.stal, 9) + glasyta('M74 60 H168 L176 150 H66Z') + st('M120 62 V148', INK, 6) + rr(48, 34, 144, 26, 13, F.tall) + sh('M60 140 H170 V122 H252 Q280 124 280 152 V196 H60Z', F.tall) + st('M206 146 H244 M206 164 H244', INK, 6) + lykta(278, 148) + hjul(98, 194, 74, F.sol) + ci(98, 194, 11, INK, 0) + hjul(232, 222, 46, F.sol) + ci(232, 222, 7, INK, 0),
  flygplan: at(158, 156, .98, sh('M8 -24 L-30 -92 Q-32 -100 -22 -100 H-4 Q4 -100 8 -92 L56 -24Z', F.rod) + sh('M-116 -16 L-130 -74 Q-131 -82 -122 -82 H-106 Q-98 -82 -94 -76 L-62 -24Z', F.rod)
    + sh('M-120 -22 Q-124 4 -96 14 Q-40 34 46 34 Q124 32 126 4 Q122 -30 46 -34 Q-40 -36 -120 -22Z', '#fff') + glasyta('M78 -30 Q106 -22 114 -4 H84 Q76 -6 76 -16Z') + [-50, -22, 6, 34].map((x) => ci(x, -8, 8, F.is, 6)).join('')
    + sh('M2 14 L-52 86 Q-56 96 -46 96 H-26 Q-18 96 -12 88 L58 14Z', F.rod), -14),
  helikopter: ror('M176 104 V72', F.stal, 9) + rr(58, 52, 232, 20, 10, F.stal) + st('M136 226 V258 M212 226 V258', INK, 9) + ror('M96 264 H238 Q256 264 260 248', F.stal, 7)
    + sh('M112 138 L32 124 V152 L118 200Z', F.rav) + sh('M96 172 C96 122 134 104 176 104 C240 104 272 146 272 182 C272 220 234 232 182 232 C130 232 96 216 96 172Z', F.rav) + glasyta('M194 126 Q246 132 252 184 H206 Q194 184 194 172Z') + ruta(130, 138, 42, 40)
    + ror('M34 104 V170', F.stal, 7) + ci(34, 138, 9, F.sol, 6),
  bat: ror('M146 34 V196', F.tra, 8) + sh('M168 34 Q258 104 262 182 H168Z', '#fff') + sh('M126 62 Q62 122 46 182 H126Z', F.sol) + sh('M22 200 H278 Q266 268 212 270 H92 Q40 268 22 200Z', F.rod) + vatten(246, 288),
  lastbil: rr(28, 190, 240, 24, 8, F.gra) + rr(16, 60, 172, 140, 16, F.gradde) + st('M44 92 H160 M44 168 H160', F.tall, 10) + sh('M200 210 V114 Q200 96 218 96 H240 Q256 96 261 110 L271 146 Q284 150 284 168 V198 Q284 210 272 210Z', F.tall) + glasyta('M216 114 H238 Q244 114 247 122 L255 148 H216Z') + lykta(281, 180) + hjul(54, 218, 31) + hjul(124, 218, 31) + hjul(236, 218, 31),
  ambulans: (() => { const d = 'M40 218 Q20 218 20 198 V104 Q20 76 48 76 H178 Q204 76 216 100 L234 140 Q282 144 282 178 V198 Q282 218 264 218Z';
    return blaljus(132, 76, 54) + sh(d, F.sol) + fl('M22 176 H280 V192 H22Z', F.tall) + st(d) + glasyta('M172 98 H180 Q192 98 198 110 L212 142 H172Z') + rr(60, 98, 70, 66, 14, F.tall, 7) + st('M95 112 V150 M76 131 H114', '#fff', 15) + st('M178 162 H194', INK, 6) + lykta(279, 170) + hjul(78, 220, 34) + hjul(222, 220, 34); })(),
  polisbil: blaljus(151, 76, 60) + bilen('#fff', fl('M20 164 H280 V192 H20Z', F.sjo) + st('M18 164 H282 M18 192 H282', INK, 5)),
  brandbil: at(170, 112, 1, stege(160), 205) + rr(132, 104, 52, 26, 8, F.stal) + blaljus(236, 88, 44) + sh('M36 218 Q18 218 18 200 V146 Q18 128 36 128 H184 V106 Q184 88 202 88 H252 Q282 90 282 132 V200 Q282 218 264 218Z', F.rod) + glasyta('M204 108 H246 Q262 110 263 144 H204Z') + rr(36, 146, 56, 40, 8, F.stal, 7) + st('M42 159 H86 M42 172 H86', INK, 5) + ci(136, 168, 21, F.sol, 7) + ci(136, 168, 6, INK, 0) + lykta(280, 178) + hjul(76, 220, 33) + hjul(224, 220, 33),
  sparkcykel: ror('M226 236 L196 44', F.stal, 12) + ror('M150 48 L236 34', INK, 8) + ror('M150 48 L166 45 M220 37 L236 34', F.rod, 14) + ror('M58 226 H166 Q200 226 214 170', F.sjo, 20) + ror('M34 212 Q42 196 64 200', F.sjo, 7) + hjul(62, 246, 34) + hjul(228, 246, 34),
  motorcykel: hjul(70, 208, 58) + hjul(232, 208, 58) + ror('M232 208 L196 98', F.stal, 9) + ror('M70 208 L134 194', F.stal, 9) + ror('M196 98 L164 82', INK, 8) + rr(112, 154, 78, 62, 16, F.stal) + st('M128 174 H174 M128 194 H174', INK, 6) + ror('M150 226 H52', F.stal, 12)
    + sh('M30 128 Q34 108 58 114 L122 134 L128 154 H72 Q40 152 30 128Z', F.natt) + sh('M112 142 Q118 104 160 104 Q200 106 206 146 Q188 166 124 160Z', F.rod) + ci(222, 118, 18, F.sol) + ci(232, 208, 7, INK, 0) + ci(70, 208, 7, INK, 0),
  trafikljus: ror('M150 236 V272', F.stal, 18) + rr(86, 14, 128, 226, 40, F.natt) + [[58, F.rod], [127, F.sol], [196, F.blad]].map(([y, c]) => ci(150, y, 28, c)).join(''),
  // ---- winter, water, leisure
  pulka: (p) => { const q = figur(p, { x: 124, face: 'skrattar', hals: [118, 160], hoft: [100, 214], vb: [[160, 178], [208, 206]], hb: [[176, 182], [228, 208]], tar: [1, 1], v: [[72, 188], [62, 214]], h: [[158, 192], [186, 164]], framfor: mossa(118, 96, F.sjo) + st('M186 164 Q230 168 262 196', INK, 6) });
    return sh('M12 170 Q14 160 28 164 L280 258 Q290 262 288 274 Q286 288 272 288 H28 Q12 288 12 272Z', '#fff') + fl('M52 224 a7 7 0 1 0 .1 0 M94 252 a7 7 0 1 0 .1 0 M44 258 a7 7 0 1 0 .1 0 M150 262 a7 7 0 1 0 .1 0', F.is)
      + at(16, 30, .82, `<g transform="rotate(20.5 150 236)">${q}${sh('M34 208 Q34 200 44 204 L62 214 H224 Q246 212 258 186 Q266 174 276 184 Q284 246 226 246 H66 Q36 244 34 208Z', F.rod)}</g>`); },
  simning: (p) => { const bar = { ...p, shirt: p.skin };
    return K.arm(bar, [186, 182], [232, 178], [264, 198]) + figur(p, { hals: [156, 184], hoft: [92, 196], huvud: [176, 128], hs: .92, v: null, h: null, vb: [[64, 194], [42, 184]], hb: [[64, 208], [42, 214]], bar: true, tar: [-1, -1] }) + K.arm(bar, [128, 180], [78, 146], [70, 92]) + vatten(216, 284) + st('M70 252 q14 -12 28 0 t28 0 M176 256 q14 -12 28 0 t28 0', '#fff', 7); },
  skidor: stav(40) + skida(108) + skida(178) + stav(256),
  skridskor: skridsko(82, 124, F.sjo) + skridsko(190, 178, F.sjo),
  rida: (p) => { const h = F.bark;
    return ror('M56 176 Q22 186 30 240', F.brun, 15) + kropp(F.brun, ['M104 206 V262 M186 206 V262', 20]) + kropp(h, ['M84 188 H176', 64], ['M182 176 L218 118', 42], ['M222 112 L254 134', 34], ['M72 200 V264 M208 196 V264', 20]) + sh('M206 92 L208 66 L226 88Z', h, 7)
      + ror('M192 96 Q168 116 162 150', F.brun, 14) + el(232, 108, 6.5, 8, INK, 0) + ci(230, 105, 2.6, '#fff', 0) + ci(262, 134, 4, INK, 0) + st('M62 270 H82 M94 270 H114 M176 270 H196 M198 270 H218', INK, 13)
      + sh('M78 152 Q124 172 160 150 V176 H78Z', F.rod) + st('M242 146 Q200 160 162 142', INK, 6)
      + at(12, 0, .7, figur(p, { vb: null, hb: [[196, 250], [176, 296]], tar: [1, 1], h: [[196, 208], [214, 206]], v: [[128, 214], [176, 214]], hoft: [150, 216], hals: [150, 170], hs: .9, framfor: hjalm(150, 106, F.natt, .9) })); },
  fiska: (p) => vatten(250, 288) + ror('M34 250 V280 M136 250 V280', F.tra, 11) + at(-26, 25, .76, figur(p, { blick: 6, hs: .94, h: [[206, 206], [214, 176]], v: [[118, 214], [186, 202]], framfor: st('M351 32 V122', INK, 6) + ror('M168 218 L351 28', F.tra, 7) }))
    + at(241, 160, 1, sh('M-2 26 Q-28 50 -22 62 Q0 54 22 62 Q26 50 2 26Z', F.rav, 7) + el(0, -4, 24, 38, F.rav) + el(-9, -20, 5, 6, INK, 0) + ci(-10.5, -22, 2.2, '#fff', 0) + st('M10 -8 Q18 4 10 16', INK, 5)) + rr(14, 234, 156, 20, 9, F.tra),
  teater: (p) => rr(20, 20, 260, 190, 8, F.gradde)
    + sh('M14 30 H84 Q86 112 34 150 Q60 176 56 206 H14Z', F.rod) + sh('M286 30 H216 Q214 112 266 150 Q240 176 244 206 H286Z', F.rod) + st('M44 46 Q44 94 28 124 M256 46 Q256 94 272 124', INK, 5) + sh('M12 12 H288 V34 Q265 50 242 34 Q219 50 196 34 Q173 50 150 34 Q127 50 104 34 Q81 50 58 34 Q35 50 12 34Z', F.rod) + rr(12, 198, 276, 24, 9, F.tra)
    + at(45, 14, .7, sh('M118 170 L74 262 Q150 280 226 262 L182 170Z', F.lila) + figur(p, { face: 'skrattar', v: [[96, 176], [66, 146]], h: [[204, 176], [234, 146]], framfor: at(150, 104, 1, sh('M-52 -34 L-60 -80 L-27 -62 L0 -90 L27 -62 L60 -80 L52 -34 Q0 -48 -52 -34Z', F.sol)) }))
    + publik(58, '#8a4f24', '#f4c9a0', F.sjo) + publik(150, '#2a1a14', '#9a5f3a', F.sol) + publik(242, '#e5a93c', '#f8d3b0', F.tall),
  // ---- feasts
  julgran: K.gran(150, 284, 1.4) + stjarna(150, 46, 34) + kula(150, 112, F.rod) + kula(120, 162, F.sol) + kula(176, 172, F.sjo) + kula(100, 236, F.rod) + kula(152, 222, F.sol) + kula(200, 236, F.ros),
  tomte: (() => { const t = { skin: '#f4c9a0', hair: '#fff', shirt: F.rod, pants: F.rod, har: 'inget', skagg: true, vuxen: true };
    return sh('M206 144 Q178 180 184 236 Q190 276 238 276 Q286 274 286 232 Q284 180 250 144 Q262 126 254 118 Q230 126 202 118 Q196 128 206 144Z', F.tra) + st('M206 144 H250', INK, 6)
      + figur(t, { x: 118, sko: INK, h: [[166, 176], [212, 144]], v: [[72, 178], [66, 212]], pa: st('M80 194 H156', INK, 16) + rr(106, 184, 24, 20, 4, F.sol, 6), framfor: sh('M64 86 C62 128 88 154 118 154 C148 154 174 128 172 86 C164 100 150 98 140 98 Q118 92 96 98 C86 98 72 100 64 86Z', '#fff') + sh('M94 108 Q104 94 118 102 Q132 94 142 108 Q130 116 118 112 Q106 116 94 108Z', '#fff', 6) + el(118, 95, 9, 7, F.ros, 6) + sh('M62 50 Q66 8 116 10 Q176 12 194 62 Q170 58 154 44Z', F.rod) + ci(194, 68, 13, '#fff') + rr(54, 38, 128, 24, 12, '#fff') }); })(),
  // a pumpkin that grows: a face belongs to people and animals only
  pumpa: sh('M138 88 Q142 52 122 34 L152 22 Q172 48 166 88Z', F.tall) + el(72, 176, 54, 78, F.orange) + el(228, 176, 54, 78, F.orange) + el(108, 178, 56, 92, F.orange) + el(192, 178, 56, 92, F.orange) + el(150, 180, 44, 98, F.orange) + sh('M166 84 Q186 36 252 48 Q246 100 166 84Z', F.blad) + st('M186 76 Q208 62 228 60', INK, 5),
  midsommarstang: K.golv(280, 60, 240) + ror('M150 34 V270', F.blad, 22) + ror('M36 92 H264', F.blad, 22) + ror('M74 120 a36 36 0 1 0 .1 0 M226 120 a36 36 0 1 0 .1 0', F.blad, 16)
    + st('M150 124 l-8 -8 M150 124 l8 -8 M150 206 l-8 -8 M150 206 l8 -8 M150 250 l-8 -8 M150 250 l8 -8 M108 92 l-8 -8 M108 92 l-8 8 M192 92 l8 -8 M192 92 l8 8', F.tall, 6)
    + blomma(150, 30, F.rod) + blomma(36, 92, F.ros) + blomma(264, 92, F.ros) + blomma(150, 92, '#fff') + blomma(150, 166, F.ros) + blomma(74, 192, '#fff') + blomma(226, 192, '#fff'),
  paraply: ror('M150 60 V232 Q150 270 120 270 Q92 268 92 242', F.tra, 10) + st('M150 34 V18', INK, 12) + sh('M20 158 C22 78 84 32 150 32 C216 32 278 78 280 158 Q248 132 215 158 Q182 132 150 158 Q118 132 85 158 Q52 132 20 158Z', F.rod) + st('M150 34 Q92 74 85 156 M150 34 Q208 74 215 156', INK, 7),
  solglasogon: ror('M30 128 L62 74 Q70 62 84 70 M270 128 L238 74 Q230 62 216 70', F.rod, 9) + st('M128 140 Q150 122 172 140', INK, 26) + st('M128 140 Q150 122 172 140', F.rod, 12)
    + glasen + K.spegla(glasen) + st('M58 150 L72 164 M200 150 L214 164', '#fff', 8),
};
