// Morning and evening, the bathroom, clothes. Drawn with the kit only.
import * as K from './kit.mjs';
const { F, INK, BARN, VUXEN, st, sh, fl, el, ci, rr, ror, at, figur, nara, huvud, arm } = K;

// ---- helpers for this part
const VIT = '#fff';
const inte = (p, a, b) => (p.shirt === a ? b : a);                                  // a colour that is not the child's shirt
const skum = (l) => l.map(([x, y, r]) => ci(x, y, r, VIT, 6)).join('');
const prickar = (l, c = F.sol, r = 4.5) => l.map(([x, y]) => ci(x, y, r, c, 0)).join('');
// the part of a polygon below the level y (water in a tilted glass)
const under = (q, y) => { const u = []; q.forEach((a, i) => { const b = q[(i + 1) % q.length]; if (a[1] >= y) u.push(a); if ((a[1] >= y) !== (b[1] >= y)) u.push([a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y]); }); return u; };
const knip = st('M-39 -7 L-17 3 L-39 13 M39 -7 L17 3 L39 13', INK, 6.5);              // eyes pressed shut
const kinder = el(-42, 24, 9, 6, F.ros, 0) + el(42, 24, 9, 6, F.ros, 0);
// a shoe from the side, toe to the right, the sole's underside at y 54
const sko = (x, y, s = 1, c = F.rod, d = 1) => `<g transform="translate(${x} ${y}) scale(${s * d} ${s})">` + sh('M-72 38 V-42 Q-72 -56 -58 -54 Q-32 -46 -10 -56 Q0 -58 4 -46 Q16 -18 48 -10 Q78 -2 78 38Z', c)
  + sh('M44 38 Q44 2 58 -7 Q78 2 78 38Z', VIT, 6) + rr(-80, 34, 164, 20, 10, VIT) + st('M-2 -30 L18 -42 M10 -12 L30 -26', INK, 15) + st('M-2 -30 L18 -42 M10 -12 L30 -26', VIT, 6) + '</g>';
// a toilet from the front, the lid up; the foot at y 280
const toa = (vatten = '') => rr(82, 30, 136, 84, 14, VIT) + rr(74, 20, 152, 24, 10, VIT) + rr(134, 8, 32, 14, 6, F.stal, 6)
  + sh('M92 176 C78 92 104 66 150 66 C196 66 222 92 208 176Z', VIT) + sh('M84 182 C86 236 120 232 118 258 L112 280 H188 L182 258 C180 232 214 236 216 182Z', VIT) + el(150, 180, 74, 30, VIT) + el(150, 182, 50, 17, F.sjo, 6) + vatten;
// a jacket with a zip, seen from the front; fills 30-270 x 20-276
const jackan = (c, inne) => ror('M94 88 L52 190', c, 38) + ror('M206 88 L248 190', c, 38) + st('M34 180 L70 193 M266 180 L230 193', INK, 7) + sh('M104 62 Q150 4 196 62 L190 84 H110Z', inne) + sh('M108 62 Q82 66 78 90 L82 262 Q82 272 92 272 H208 Q218 272 218 262 L222 90 Q218 66 192 62 Q150 100 108 62Z', c)
  + st('M150 84 V272', INK, 17) + st('M150 84 V268', F.sol, 6) + rr(142, 92, 16, 26, 6, F.stal, 6) + st('M100 206 L124 194 M200 206 L176 194', INK, 8);
// a small shoe for a figure, heel at the left, the sole at y 14
const liten = (x, y, c = F.rod, r = 0) => at(x, y, 1, sh('M-24 8 V-18 Q-24 -24 -16 -24 H0 Q6 -10 20 -8 Q32 -6 32 8Z', c, 7) + st('M-24 11 H32', INK, 13) + st('M-23 11 H31', VIT, 4), r);
// a child close to, a little smaller, so that there is room for a thing on the right
const nare = (p, f, o) => at(3, 43, .86, nara(p, f, o));
// a child in a jacket down to the waist, large, for buttons and zips
const irock = (p, c, pa, vh, hh) => sh('M108 158 Q70 164 66 200 L62 312 H238 L234 200 Q230 164 192 158 Q150 190 108 158Z', c) + pa + huvud(150, 98, p, 'glad') + ror([[84, 196], [40, 262], vh], c, 26) + ror([[216, 196], [260, 262], hh], c, 26) + ci(...vh, 16, p.skin) + ci(...hh, 16, p.skin);

// close-ups: an arm as thick as the others, from the shoulder over the elbow, and the hand on its own
const narm = (p, ...d) => ror(d, p.shirt, 27);
const nhand = (p, x, y, r = 19) => ci(x, y, r, p.skin);
// combing needs long hair, whoever the child is; the comb goes through the hair beside the face
const TANDER = 'M-36 0 V42 M-18 0 V42 M0 0 V42 M18 0 V42 M36 0 V42';
const kamma = (p) => at(-14, 43, .86, at(150, 128, 1.4, sh('M-62 -20 C-84 40 -84 74 -70 90 H78 C110 84 112 6 62 -30Z', p.hair)) + nara({ ...p, har: 'lugg' }, 'glad', { blick: 6 }))
  + st('M200 212 Q206 224 202 236 M218 210 Q222 220 217 232', '#8a5a34', 6)
  + at(246, 158, 1, st(TANDER, INK, 17) + st(TANDER, F.rod, 7) + rr(-50, -16, 100, 26, 11, F.rod), 82) + narm(p, [180, 268], [258, 292], [262, 180]) + nhand(p, 258, 164);
kamma.p = BARN.sara;
// nail scissors: `sax` from 8-saker with short blades, the pivot at 0,0
const nagelsax = [[-34, 1], [34, -1]].map(([r, d]) => at(0, 0, 1, `<g transform="scale(${d} 1)">` + `<g transform="rotate(${-9 * d * Math.sign(r) * d * -1})">` + ror('M0 24 V60 M0 60 C-42 60 -42 136 0 136 C38 136 38 60 0 60', F.rod, 14) + '</g>' + sh('M-14 0 L-13 -50 Q-11 -72 -4 -80 Q14 -46 13 0 Q14 24 0 24 Q-14 24 -14 0Z', F.stal) + '</g>', r)).join('') + ci(0, 0, 8, F.sol, 6);
// a hand with the fingers together and the thumb far out, so that its nail is free for the scissors; the nail's tip at 92,-92
const tumhand = (p) => { const f = 'M-24 -58 L-32 -98 M-8 -62 L-10 -112 M9 -62 L12 -110 M25 -58 L32 -96 M20 -30 L52 -42 L86 -56', h = 'M-19 -54 H19 V-22 H-19Z M0 -30 V6'; return ror('M0 22 V74', p.shirt, 34) + st(f, INK, 33) + st(h, INK, 47) + at(98, -61, 1, rr(-9, -13, 18, 24, 7, VIT, 6), 68) + st(f, p.skin, 19) + st(h, p.skin, 33) + st('M86 -65 Q82 -57 90 -50', INK, 4); };
// pyjamas and jumper on their shoulders, the neck at 0,0
const plagg = (c, pa = '') => ror('M-24 12 L-38 56', c, 17) + ror('M24 12 L38 56', c, 17) + sh('M-15 -4 Q-32 0 -32 16 L-29 86 H29 L32 16 Q32 0 15 -4 Q0 12 -15 -4Z', c) + pa;

export const B = {
  vakna: (p) => K.sang(figur(p, { hals: [128, 156], hoft: [122, 214], huvud: [130, 102], hs: .86, face: 'oppen', v: [[70, 160], [48, 112]], h: [[186, 160], [212, 112]], vb: null, hb: null }), K.tacke(inte(p, F.sjo, F.rav), 84)) + K.solen(246, 54, 24),
  frukost: K.fonster(92, 14, 116, 104) + K.solen(150, 66, 17) + K.bord(224) + st('M150 176 L186 134', INK, 17) + st('M150 176 L186 134', F.stal, 6) + K.at(112, 174, 1.2, K.skal(0, 0, F.sol)) + prickar([[92, 160], [112, 152], [130, 160]], F.bark, 5) + K.glas(230, 172, F.rav, 1.2),
  ata: (p) => { const m = inte(p, F.sol, F.rod);
    return figur(p, { hals: [150, 156], hoft: [150, 198], huvud: [150, 94], face: 'oppen', blick: 5, vb: null, hb: null, v: [[84, 200], [94, 216]], h: null }) + K.bord(244) + at(150, 194, 1.05, K.skal(0, 0, m)) + ci(98, 214, 12, p.skin, 7)
      + arm(p, [178, 176], [236, 202], [246, 140], { handen: false }) + K.sked(256, 136, 190, 124) + el(190, 118, 12, 8, m, 5) + ci(246, 136, 12, p.skin, 7); },
  dricka: (p) => { const r = -62 * Math.PI / 180, c = [189, 196], g = [[-26, -46], [26, -46], [20, 50], [-20, 50]].map(([x, y]) => [c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)]), z = (q) => q.map((a, i) => (i ? 'L' : 'M') + a.map((v) => v.toFixed(1)).join(' ')).join(' ') + 'Z';
    return nara(p, 'oppen', { blick: -2 }) + sh(z(g), VIT) + fl(z(under(g, g[1][1] + 30)), F.sjo) + st(z(g)) + narm(p, [214, 258], [270, 296], [238, 226]) + nhand(p, 220, 212); },
  borsta_tander: (p) => nara(p, 'tander') + sh('M104 154 Q150 160 196 154 Q196 199 150 199 Q104 199 104 154Z', VIT) + st('M107 176 H193 M128 160 V192 M150 162 V196 M172 160 V192', INK, 4)
    + rr(130, 166, 60, 20, 4, F.is, 6) + st('M145 169 V183 M160 169 V183 M175 169 V183', INK, 4) + ror('M136 190 H270', F.rod, 8) + narm(p, [214, 258], [268, 300], [252, 214]) + nhand(p, 244, 194) + skum([[128, 206, 8], [112, 196, 10]]),
  tvatta_hander: (p) => { const hand = (x, d) => `<g transform="translate(${x} 190) rotate(${d * 30}) scale(${d} 1)">` + st('M-14 -4 L-24 -18', INK, 23) + sh('M-16 34 V-16 Q-16 -34 0 -34 Q16 -34 16 -16 V34Z', p.skin, 7) + st('M-14 -4 L-24 -18', p.skin, 10) + st('M-5 -18 V-4 M6 -18 V-4', INK, 4) + '</g>';
    return figur(p, { x: 118, hals: [118, 154], hoft: [118, 226], huvud: [118, 88], hs: .88, blick: 8, v: null, h: null, vb: null, hb: null }) + st('M168 140 V216', F.sjo, 20) + ror('M262 224 V136 Q262 118 244 118 H190 Q168 118 168 134', F.stal, 14) + ror('M246 170 H276', F.rod, 6)
      + arm(p, [92, 172], [84, 214], [126, 212], { handen: false }) + arm(p, [144, 172], [232, 194], [208, 212], { handen: false }) + hand(145, 1) + hand(191, -1) + st('M168 150 V164', F.sjo, 12)
      + skum([[116, 190, 13], [220, 186, 12], [212, 164, 7], [104, 170, 7]]) + rr(20, 214, 260, 22, 11, VIT) + sh('M40 236 H260 Q256 280 206 280 H94 Q44 280 40 236Z', VIT); },
  dusch: (p) => { const q = { ...p, shirt: p.skin }; return ror('M272 270 V30 H168', F.stal, 8) + sh('M106 56 Q110 22 150 22 Q190 22 194 56Z', F.stal) + figur(q, { huvud: [150, 146], hals: [150, 200], hoft: [150, 250], face: 'skrattar', hs: .9, v: [[84, 190], [92, 122]], h: [[216, 190], [208, 122]], vb: null, hb: null })
    + skum([[116, 98, 11], [184, 98, 11], [134, 84, 14], [166, 84, 14], [150, 76, 14]]) + st('M96 72 L90 88 M74 100 L66 118 M50 140 L44 158 M204 72 L210 88 M226 100 L234 118 M240 154 L246 172', F.sjo, 9) + rr(20, 222, 260, 58, 12, F.is) + st('M44 262 L60 240 M64 264 L80 242', VIT, 7); },
  bada: (p) => { const q = { ...p, shirt: p.skin }; return figur(q, { x: 116, hals: [116, 148], hoft: [116, 200], huvud: [116, 88], hs: .95, face: 'skrattar', v: [[60, 158], [44, 112]], h: null, vb: null, hb: null })
    + ror('M72 250 L64 274 M228 250 L236 274', F.stal, 9) + sh('M22 176 H278 Q276 256 220 256 H80 Q24 256 22 176Z', F.is) + skum([[48, 158, 16], [76, 164, 14], [104, 158, 17], [136, 162, 15], [164, 156, 16]]) + rr(12, 168, 276, 22, 11, VIT)
    + at(230, 134, 1, sh('M-36 4 Q-30 34 4 34 Q36 34 34 4 Q22 12 8 4Z', F.sol, 7) + ci(-12, -14, 20, F.sol, 7) + sh('M-30 -16 L-48 -8 L-30 -4Z', F.rav, 5) + ci(-16, -18, 3.5, INK, 0)); },
  toalett: toa(),
  jacka: jackan(F.sjo, F.natt),
  ta_pa_pyjamas: (p) => { const c = inte(p, F.lila, F.sjo), q = { ...p, shirt: c, pants: c }; return figur(q, { hals: [122, 148], hoft: [122, 204], huvud: [122, 96], hs: .84, sko: p.skin, v: [[68, 172], [82, 194]], h: [[176, 172], [162, 194]], vb: [[104, 232], [100, 262]], hb: [[140, 232], [144, 262]],
      pa: sh('M84 190 Q122 200 160 190 L161 210 Q122 220 83 210Z', p.skin) + ci(122, 206, 3, INK, 0) + prickar([[106, 172], [138, 172], [122, 184], [122, 160]], F.sol, 5), framfor: prickar([[103, 229], [141, 229], [101, 243], [143, 243]], F.sol, 5) }) + prickar([[80, 167], [164, 167], [72, 182], [172, 182]], F.sol, 5) + K.mane(250, 66, 1.15); },
  sova: (p) => K.sang(huvud(104, 142, p, 'sover', { lut: -14, s: .9 }), K.tacke(inte(p, F.sjo, F.lila), 132)) + K.mane(228, 74, 1.2),
  vila: (p) => { const c = inte(p, F.tall, F.lila); return rr(24, 84, 252, 140, 36, c) + rr(38, 196, 224, 58, 14, c) + ror('M52 254 V272 M248 254 V272', F.tra, 8) + el(76, 164, 42, 30, VIT, 8, -16)
    + figur(p, { hals: [132, 176], hoft: [188, 182], huvud: [88, 136], hs: .84, lut: -14, face: 'sover', vb: [[226, 190], [250, 192]], hb: [[218, 140], [240, 188]], v: null, h: null }) + arm(p, [142, 172], [160, 200], [188, 178])
      + rr(12, 156, 34, 108, 17, c) + rr(254, 156, 34, 108, 17, c); },
  slacka_lampan: (p) => rr(10, 10, 280, 280, 36, F.natt) + st('M222 14 V46', INK, 7) + ci(222, 94, 17, F.gra) + sh('M200 44 H244 L268 90 H176Z', F.rav) + rr(222, 144, 46, 66, 8, VIT) + rr(235, 158, 20, 38, 5, F.stal, 6)
    + figur(p, { x: 110, huvud: [110, 108], hs: .85, blick: 7, h: [[172, 206], [236, 186]] }),
  godnattsaga: (p) => rr(18, 96, 264, 130, 26, F.tra) + figur(VUXEN.pappa, { x: 98, hals: [98, 150], hoft: [98, 230], huvud: [98, 100], hs: 1.1, blick: 5, v: null, h: null, vb: null, hb: null }) + figur(p, { x: 206, hals: [206, 184], hoft: [206, 240], huvud: [206, 136], hs: .78, blick: -5, v: null, h: null, vb: null, hb: null })
    + sh('M20 280 V228 Q20 208 40 208 H260 Q280 208 280 228 V280Z', inte(p, F.sjo, F.lila)) + K.bok(150, 224, 1.1) + ci(76, 224, 13, VUXEN.pappa.skin, 7) + ci(224, 226, 11, p.skin, 7) + K.mane(258, 46, .8),
  torka_haret: (p) => nare(p, 'glad', { blick: 5 }) + ror('M206 268 L262 290 L266 176', p.shirt, 26) + at(230, 78, 1, ror('M22 24 L26 100', F.rod, 20) + sh('M-20 -28 H20 Q50 -26 50 0 Q50 26 20 28 H-20Z', F.rod) + sh('M-18 -22 L-38 -16 V16 L-18 22Z', F.stal) + ci(22, 0, 9, F.stal, 6), -12) + ci(266, 162, 17, p.skin)
    + st('M170 82 q-9 -8 -17 3 t-17 3 M180 100 q-9 -8 -17 3 t-17 3 M190 118 q-9 -8 -17 3 t-14 3', VIT, 7),
  kamma_har: kamma,
  klippa_naglarna: (p) => at(60, 222, 1.06, tumhand(p)) + at(-11, -21, 1, ror('M256 350 L274 240 L270 150', p.shirt, 26) + at(212, 158, .64, nagelsax, 250) + st('M274 132 L254 116 M276 142 L268 160', INK, 28) + st('M274 132 L254 116 M276 142 L268 160', p.skin, 15) + nhand(p, 273, 136, 16)),
  snyta_sig: (p) => nara(p, 'sover') + el(150, 148, 13, 10, F.ros, 6) + ror('M78 262 L46 296 L110 196 M222 262 L254 296 L190 196', p.shirt, 24)
    + sh('M122 166 Q136 156 150 162 Q164 156 178 166 Q196 196 214 232 Q194 226 180 242 Q166 226 150 246 Q134 226 120 242 Q106 226 86 232 Q104 196 122 166Z', VIT) + st('M134 194 Q126 210 122 222 M150 200 V222 M166 194 Q174 210 178 222', INK, 5) + ci(112, 188, 17, p.skin) + ci(188, 188, 17, p.skin),
  nysa: (p) => at(3, 43, .86, nara(p, 'ingen', { lut: 6 }) + at(150, 128, 1.4, at(-3, -5, 1, knip) + kinder, 6))
    + sh('M142 182 Q184 178 206 168 Q210 144 234 150 Q258 136 268 162 Q292 168 284 192 Q296 216 270 224 Q258 244 236 230 Q212 238 202 216 Q172 212 142 212Z', F.is) + [[196, 194, .8], [230, 176, 1], [230, 208, 1], [260, 192, 1.1]].map(([x, y, s]) => at(x, y, s, K.droppe(0, 0), -90)).join('')
    + el(133, 172, 12, 10, F.ros, 6) + el(132, 200, 17, 15, '#8c2f2a', 7) + el(127, 207, 9, 5, F.ros, 0),
  knappa_jackan: (p) => irock(p, F.rod, sh('M118 160 L150 204 L182 160Z', inte(p, F.sjo, F.sol)) + st('M150 204 V300', INK, 7) + [234, 276].map((y) => ci(150, y, 11, F.sol, 6) + st(`M147 ${y} h6`, INK, 5)).join(''), [120, 236], [180, 236]),
  dra_blixtlas: (p) => { const c = F.sjo; return sh('M66 262 H234 V320 H66Z', p.pants) + st('M150 280 V312', INK, 7) + sh('M108 158 Q70 164 66 200 L62 270 Q62 278 70 278 H230 Q238 278 238 270 L234 200 Q230 164 192 158 Q150 190 108 158Z', c) + sh('M112 158 L150 226 L188 158Z', inte(p, F.rav, F.sol))
      + st('M112 160 L150 226 L188 160 M150 226 V274', INK, 17) + st('M113 162 L150 226 L187 162 M150 226 V274', F.sol, 6) + huvud(150, 98, p, 'glad') + rr(138, 206, 24, 26, 6, F.stal, 6)
      + ror([[84, 196], [38, 238], [116, 268]], c, 26) + ror([[216, 196], [262, 246], [186, 236]], c, 26) + ci(128, 270, 16, p.skin) + ror('M150 232 L162 238', F.stal, 4) + ci(176, 236, 16, p.skin); },
  knyta_skor: (p) => sko(138, 222, 1.25) + ror('M160 172 C124 176 80 150 92 122 C106 98 146 134 160 172 C174 134 216 100 230 126 C240 152 196 176 160 172', VIT, 6) + ror('M160 172 L140 208 M160 172 L186 206', VIT, 6) + ci(160, 172, 11, VIT, 6)
    + ror([[30, -20], [36, 40], [84, 114]], p.shirt, 26) + ci(86, 118, 20, p.skin) + ror([[270, -20], [270, 40], [236, 114]], p.shirt, 26) + ci(234, 120, 20, p.skin),
  hanga_upp_jackan: (p) => at(102, 68, .68, jackan(F.rod, '#8c2f2a')) + rr(126, 14, 160, 22, 10, F.tra) + ror('M188 28 V60 Q188 78 204 78 Q220 78 220 58', F.stal, 6) + ror('M192 98 L200 66 Q204 58 208 66 L216 98', F.rod, 4)
    + figur(p, { x: 88, huvud: [88, 112], hs: .82, blick: 7, h: [[140, 166], [170, 112]] }),
  ta_av_skorna: (p) => K.golv() + K.stol(92, 210) + figur(p, { hals: [98, 150], hoft: [92, 202], huvud: [100, 88], hs: .88, blick: 8, sko: F.sol, vb: [[140, 212], [146, 262]], hb: [[146, 178], [186, 176]], tar: [1, 1], v: null, h: null })
    + at(232, 168, 1.3, liten(0, 0), -14) + arm(p, [104, 168], [150, 206], [210, 200]) + arm(p, [118, 160], [168, 134], [208, 148]) + at(238, 257, 1.1, liten(0, 0)) + K.fart('M270 130 L282 120 M278 148 L290 144'),
  satta_plaster: (p) => ror('M-20 112 H122 Q180 112 180 170 V240', p.skin, 62) + ror('M-20 112 H40', p.pants, 76) + sko(198, 240, .8, F.sjo) + at(162, 122, 1, rr(-60, -21, 120, 42, 21, F.ros) + rr(-20, -21, 40, 42, 4, VIT, 6) + prickar([[-40, -6], [-40, 7], [40, -6], [40, 7]], INK, 3), 45)
    + ror([[66, -20], [70, 24], [112, 70]], p.shirt, 26) + ci(114, 74, 20, p.skin) + ror([[316, 60], [286, 110], [218, 166]], p.shirt, 26) + ci(212, 170, 20, p.skin),
  spola_toaletten: (p) => at(-46, 70, .75, toa(st('M112 182 Q118 172 150 171 Q186 172 184 182 Q178 191 150 190 Q132 189 134 183 Q140 179 156 181', VIT, 6))) + figur(p, { x: 204, huvud: [204, 108], hs: .82, blick: -7, v: [[146, 176], [92, 80]] }) + K.droppe(32, 172) + K.droppe(66, 156, 1.1) + K.droppe(100, 172),
  byta_om: (p) => { const q = { ...p, shirt: p.skin }, a = F.lila, b = inte(p, F.rod, F.sol), T = p.har === 'tofsar', X = 122; // the pyjamas in a heap at the feet, the jumper on its way over the head
    return K.golv(278, 14, 286) + figur(q, { hals: [X, 172], huvud: [X, 124], hs: T ? .74 : .82, sko: p.skin, v: null, h: null, hoft: [X, 220],
        pa: at(X - 124, 0, 1, sh('M98 166 Q100 186 88 192 L87 220 H161 L160 192 Q148 186 150 166 L136 164 Q124 178 112 164Z', VIT, 7) + sh('M83 214 H165 L167 244 Q124 256 81 244Z', p.pants)) })
      + [-1, 1].map((d) => arm(q, [X + d * 27, 182], [X + d * 78, 138], [X + d * 48, 74], { handen: false })).join('') + [-1, 1].map((d) => ror([[X + d * 44, 62], [X + d * 78, 28]], b, 24) + ci(X + d * 86, 20, 12, p.skin, 7)).join('')
      + sh(`M${X - 26} 26 Q${X} 40 ${X + 26} 26 Q${X + 58} 32 ${X + 58} 58 L${X + 62} 86 Q${X} 100 ${X - 62} 86 L${X - 58} 58 Q${X - 58} 32 ${X - 26} 26Z`, b) + st(`M${X - 56} 62 Q${X} 76 ${X + 56} 62`, VIT, 9)
      + sh('M196 274 Q194 250 212 248 L262 238 Q288 240 288 274Z', a) + st('M250 274 V262', INK, 6) + prickar([[270, 254], [276, 268], [262, 266]], F.sol, 5) + at(258, 224, .84, plagg(a, prickar([[-14, 30], [12, 36], [-10, 62], [16, 70]], F.sol, 5)), 74); },
  skor: sko(112, 104, 1.1) + sko(184, 220, 1.1),
  ryggsack: ror('M70 86 Q26 104 32 160 Q36 208 66 226', F.rav, 14) + ror('M230 86 Q274 104 268 160 Q264 208 234 226', F.rav, 14) + ror('M118 50 Q118 20 150 20 Q182 20 182 50', F.rav, 9) + rr(56, 40, 188, 236, 58, F.rod) + st('M98 106 H202', INK, 8) + rr(184, 100, 14, 28, 6, F.sol, 6) + rr(86, 160, 128, 86, 22, F.sol) + st('M86 192 H214', INK, 7) + rr(140, 184, 20, 22, 6, F.stal, 6),
  troja: ror('M92 86 L50 208', F.rod, 44) + ror('M208 86 L250 208', F.rod, 44) + st('M36 194 L70 206 M264 194 L230 206', INK, 7) + el(150, 48, 38, 14, '#8c2f2a', 6) + sh('M110 50 Q80 56 74 82 L78 258 Q78 270 90 270 H210 Q222 270 222 258 L226 82 Q220 56 190 50 Q150 92 110 50Z', F.rod)
    + fl('M81 136 H219 V172 H81Z', F.sol) + st('M80 136 H220 M80 172 H220 M80 246 H220 M108 250 V264 M136 250 V264 M164 250 V264 M192 250 V264', INK, 6) + st('M76 82 L78 258 M224 82 L222 258') + ror('M112 48 Q150 92 188 48', '#8c2f2a', 8),
  byxor: sh('M82 26 H218 L246 262 Q246 274 234 274 H182 Q172 274 170 264 L150 138 L130 264 Q128 274 118 274 H66 Q54 274 54 262Z', F.sjo) + st('M78 60 H222 M106 28 V58 M194 28 V58 M150 62 V112 Q150 122 138 122 M58 246 H130 M170 246 H242 M88 64 Q92 94 72 100 M212 64 Q208 94 228 100', INK, 7) + ci(150, 44, 7, F.sol, 5),
};
