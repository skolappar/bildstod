// Part 2: at home – the chores, the clothes for the cold, the bathroom and the rooms.
import * as K from './kit.mjs';
const { F, INK, sh, fl, el, ci, rr, ror, st, at } = K;

// A figure of size s with its middle at cx; every point (hands, feet, neck …) is given in picture coordinates.
// mellan: things in picture coordinates drawn over the body and under the arms (a table, what the hands hold).
const fg = (p, { cx = 150, s = 1, mellan, ...o } = {}) => {
  const q = ([x, y]) => [(x - cx) / s + 150, (y - 272) / s + 272], r = { ...o };
  for (const k of ['hals', 'hoft', 'huvud']) if (o[k]) r[k] = q(o[k]);
  for (const k of ['v', 'h', 'vb', 'hb']) if (o[k]) r[k] = o[k].map(q);
  if (mellan) { r.framfor = at(150 - cx / s, 272 - 272 / s, 1 / s, mellan); r.bakom ??= ''; }
  return K.figur(p, { ...r, s, dx: cx - 150 });
};
const S = .92, X = 106;                                                       // a child on the left with something big on the right
const anga = (x, y) => st(`M${x} ${y} q-10 -11 0 -21 q10 -11 0 -21`, INK, 6);
const bubbla = (x, y, r) => ci(x, y, r, F.is, r > 14 ? 7 : 6) + st(`M${x - r * .45} ${y - r * .1} Q${x - r * .4} ${y - r * .45} ${x - r * .05} ${y - r * .5}`, '#fff', r > 14 ? 6 : 4);
const smul = (l, c = F.brun, r = 5) => l.map(([x, y]) => ci(x, y, r, c, 0)).join('');
// foam: n round bumps from x1 to x2 standing on y, one outline around them all
const skum = (x1, x2, y, n, h = 24) => { const b = (x2 - x1) / n, c = [...Array(n)].map((_, i) => [x1 + b * (i + .5), i % 2 ? h : h * .7]), r = (g) => c.map(([x, k]) => ci(x, y - k + b * .62, b * .62 + g, g ? INK : '#fff', 0)).join('') + fl(`M${x1 + 10 - g} ${y} v${-h * .3} H${x2 - 10 + g} v${h * .3}Z`, g ? INK : '#fff'); return r(7) + r(0); };
const tshirt = (c) => sh('M-24 -46 Q0 -30 24 -46 L58 -26 L44 4 L30 -4 V58 H-30 V-4 L-44 4 L-58 -26Z', c);
const kladnypa = (x, y) => rr(x - 6, y - 14, 12, 30, 4, F.sol, 5);
const not = (x, y, s, r) => at(x, y, s, st('M10 22 V-26 Q26 -22 28 -6', INK, 8) + el(0, 24, 13, 10, INK, 0, 0, -18), r);
const blomma = (x, y) => [0, 72, 144, 216, 288].map((a) => at(x, y, 1, ci(0, -18, 13, F.rod, 6), a)).join('') + ci(x, y, 11, F.sol, 6);
const skiva = ror('M44 256 V280 M256 256 V280', F.tra, 8) + sh('M40 194 H260 L284 250 Q286 262 274 262 H26 Q14 262 16 250Z', F.tra);      // a table seen from above and in front
const gaffel = (x, y) => at(x, y, 1, ror('M0 28 V-6 M-9 -26 V-16 Q-9 -6 0 -6 Q9 -6 9 -16 V-26', F.stal, 4)), kniv = (x, y) => at(x, y, 1, ror('M0 4 V28', F.stal, 4) + sh('M-6 6 V-28 Q10 -20 8 6Z', F.stal, 6));
const skrutt = (x, y) => at(x, y, 1, st('M0 -26 V-42', INK, 7) + sh('M-24 -26 Q0 -34 24 -26 Q22 -14 10 -8 Q4 6 12 18 Q22 24 22 34 Q0 44 -22 34 Q-22 24 -12 18 Q-4 6 -10 -8 Q-22 -14 -24 -26Z', F.gradde) + sh('M-24 -26 Q0 -36 24 -26 Q22 -16 12 -10 Q0 -14 -12 -10 Q-22 -16 -24 -26Z M-22 34 Q-22 26 -13 20 Q0 26 13 20 Q22 26 22 34 Q0 44 -22 34Z', F.rod, 6) + el(0, 5, 3, 5, INK, 0));      // an apple core

const sittkatt = (x, y) => at(x, y, 1, ror('M34 -14 Q58 -20 46 -58', F.rav, 9)                                       // sits facing us, looks at the bowl
  + sh('M-26 -64 C-40 -30 -40 0 -30 0 H34 C46 0 42 -36 22 -64Z', F.rav) + st('M-8 -4 V-24 M12 -4 V-24', INK, 6)
  + sh('M-38 -84 L-36 -128 L-14 -112 H10 L32 -128 L34 -84 C34 -58 18 -50 -2 -50 C-22 -50 -38 -58 -38 -84Z', F.rav)
  + el(-18, -86, 5.5, 7.5, INK, 0) + el(12, -86, 5.5, 7.5, INK, 0) + ci(-20, -89, 2.3, '#fff', 0) + ci(10, -89, 2.3, '#fff', 0)
  + fl('M-8 -75 H2 L-3 -69Z', INK) + st('M-12 -66 Q-7 -60 -3 -67 Q1 -60 6 -66', INK, 5));

const sock = (c) => sh('M-28 -92 H28 V10 Q30 24 52 34 Q76 46 64 72 Q56 88 30 82 Q-28 68 -28 20Z', c) + fl('M-24 -44 H24 V-26 H-24Z M-24 -8 H24 V10 H-24Z', '#fff') + sh('M-32 -98 H32 V-68 H-32Z', '#fff');
const stovel = sh('M-34 -112 H34 V28 Q36 38 58 44 Q84 52 84 88 H-34Z', F.sol) + rr(-42, 84, 134, 24, 10, F.rod) + st('M-32 -84 H32', INK, 7) + st('M-12 -58 V20', '#fff', 8);
const vante = sh('M-36 58 V-10 C-40 -76 48 -76 46 -10 C46 -2 46 2 46 6 C60 -14 88 -2 76 22 C66 42 46 40 40 58Z', F.rod) + st('M-32 2 L-16 -14 L0 2 L16 -14 L32 2', '#fff', 8) + rr(-46, 54, 96, 32, 12, F.gradde) + st('M-20 64 V76 M2 64 V76 M24 64 V76', INK, 5);
// the back of a head, as in 5-skola-platser
const nacke = (x, y, p, s = 1) => at(x, y, s, (p.har === 'tofsar' ? sh('M-60 -8 C-104 -26 -112 26 -86 48 C-74 40 -66 20 -58 10Z M60 -8 C104 -26 112 26 86 48 C74 40 66 20 58 10Z', p.hair) : '')
  + ci(-64, 10, 10, p.skin) + ci(64, 10, 10, p.skin) + (p.har === 'page' ? '' : sh('M0 -56 C44 -56 64 -26 64 4 C64 38 38 58 0 58 C-38 58 -64 38 -64 4 C-64 -26 -44 -56 0 -56Z', p.skin))
  + sh(p.har === 'krull' ? 'M-60 22 C-80 16 -84 -2 -72 -10 C-82 -30 -64 -48 -48 -48 C-44 -66 -20 -74 -8 -66 C0 -84 6 -88 10 -84 C14 -76 14 -72 18 -66 C34 -72 48 -62 50 -48 C66 -46 80 -28 72 -10 C84 -2 80 16 60 22 C54 38 40 32 34 34 C22 44 12 34 0 38 C-12 34 -22 44 -34 34 C-40 32 -54 38 -60 22Z'
    : p.har === 'page' ? 'M-62 56 C-78 30 -74 -20 -50 -44 C-36 -60 -14 -66 4 -84 C20 -64 40 -58 52 -44 C76 -20 78 30 62 56 Q0 66 -62 56Z' : 'M-63 12 C-72 -40 -34 -58 6 -84 C18 -64 72 -46 63 12 C58 24 50 30 40 36 L26 28 L14 40 L0 30 L-14 40 L-26 28 L-40 36 C-50 30 -58 24 -63 12Z', p.hair));

export const B = {
  laga_mat: (p) => K.golv(276, 14, 286) + rr(172, 192, 112, 84, 10, F.stal) + rr(190, 224, 76, 36, 8, F.natt, 7) + ci(196, 209, 5, INK, 0) + ci(228, 209, 5, INK, 0) + ci(260, 209, 5, INK, 0)
    + ror('M178 160 H278', F.gra, 6) + sh('M186 142 H270 V176 Q270 190 256 190 H200 Q186 190 186 176Z', F.rod) + el(228, 142, 42, 13, F.sol) + ror('M174 78 L222 142', F.tra, 8) + anga(242, 116) + anga(266, 108)
    + fg(p, { cx: X - 2, s: S, blick: 7, h: [[158, 172], [188, 97]] }),
  baka: (p) => fg(p, { mellan: skiva + el(150, 232, 96, 22, F.gradde) + st('M96 238 a13 6 0 1 0 26 0 a13 6 0 1 0 -26 0 M137 243 a13 6 0 1 0 26 0 a13 6 0 1 0 -26 0 M178 238 a13 6 0 1 0 26 0 a13 6 0 1 0 -26 0', F.ljus, 6) + ror('M66 206 H234', F.tra, 9) + rr(94, 188, 112, 36, 15, F.ljus),
    v: [[84, 176], [70, 206]], h: [[216, 176], [230, 206]] }),
  diska: (p) => st('M230 150 V218', F.sjo, 12) + ror('M264 222 V146 Q264 124 246 124 Q230 124 230 140', F.gra, 10) + rr(217, 138, 26, 14, 5, F.gra, 7) + fg(p, { cx: 146, hals: [146, 158], hoft: [146, 214], huvud: [p.har === 'tofsar' ? 142 : 146, 94], hs: p.har === 'tofsar' ? .8 : 1, blick: -8, vb: null, hb: null, v: null, h: null,
    mellan: K.arm(p, [120, 172], [82, 200], [54, 206], { handen: false }) + ci(66, 174, 44, '#fff') + ci(66, 174, 28, F.is, 5) + ci(46, 214, 13, p.skin, 7) + K.arm(p, [172, 172], [204, 212], [124, 186], { handen: false }) + at(92, 176, 1, rr(-25, -18, 50, 36, 9, F.blad) + smul([[-13, -6], [-2, 7], [4, -8]], F.tall, 3.5), -10)
      + ci(112, 183, 13, p.skin, 7) + skum(92, 206, 226, 4, 12) }) + ci(40, 134, 8, '#fff', 6) + ci(22, 150, 5, '#fff', 5) + rr(14, 222, 272, 56, 12, F.stal) + st('M150 242 V262', INK, 6),
  stada: (p) => K.golv(276, 14, 286) + skum(28, 80, 224, 3, 20) + sh('M20 222 H88 L80 274 H28Z', F.sjo) + st('M24 222 Q54 270 84 222', INK, 6) + ror('M206 40 L226 206', F.tra, 9) + sh('M206 204 L246 199 L278 268 L204 274Z', F.sol) + st('M224 226 L226 254 M242 224 L250 250', INK, 6)
    + fg(p, { cx: 132, s: S, h: [[190, 178], [217, 132]], v: [[140, 226], [221, 180]] }),
  plocka_undan: (p) => K.golv(276, 14, 286) + rr(16, 242, 32, 32, 6, F.sol) + rr(184, 180, 40, 50, 6, F.sjo) + sh('M250 174 L276 206 H226Z', F.blad) + rr(166, 206, 118, 70, 10, F.tra) + rr(204, 224, 42, 16, 8, INK, 0)
    + fg(p, { cx: 108, s: S, hals: [116, 182], hoft: [108, 230], lut: 6, blick: 7, mellan: K.boll(220, 134, 34), v: [[142, 218], [202, 164]], h: [[168, 178], [188, 128]] }),
  dammsuga: (p) => K.golv(276, 14, 286) + ror('M58 224 C54 150 110 150 208 170', F.gra, 9) + ror('M208 162 L246 256', F.stal, 9) + sh('M206 274 Q206 252 226 252 H272 Q286 252 286 274Z', F.rod)
    + sh('M18 256 C18 208 50 206 66 212 C88 218 96 236 96 256Z', F.rod) + ci(38, 260, 13, F.gra) + ci(80, 260, 13, F.gra) + fg(p, { cx: 148, s: S, blick: 6, h: [[194, 210], [210, 168]] }),
  hanga_tvatt: (p) => st('M12 82 H288', INK, 6) + at(229, 130, 1, tshirt(F.rod)) + kladnypa(204, 86) + kladnypa(256, 86) + sh('M186 224 q4 -24 26 -16 q14 -16 32 -2 q26 -6 30 18Z', F.sol, 7) + sh('M176 224 H286 L276 276 H186Z', F.tra) + st('M192 242 H270', INK, 6)
    + fg(p, { cx: 103, s: S, blick: 7, h: [[168, 152], [192, 98]] }),
  slanga_skrap: (p) => K.golv(276, 14, 286) + sh('M184 172 H280 L270 276 H194Z', F.gra) + st('M216 200 L219 250 M248 200 L245 250', INK, 7) + rr(174, 160, 114, 22, 10, F.gra)
    + at(224, 108, 1.12, skrutt(0, 0)) + fg(p, { cx: X - 2, s: S, blick: 7, h: [[168, 156], [222, 72]] }),
  vattna_blommor: (p) => K.golv(276, 14, 286) + ror('M252 236 V200', F.tall, 6) + sh('M252 236 Q222 236 218 212 Q248 212 252 236Z M252 236 Q282 236 286 212 Q256 212 252 236Z', F.blad, 6) + blomma(252, 192) + sh('M222 238 H282 L274 276 H230Z', F.rav)
    + at(196, 116, 1, ror('M20 16 L62 -20', F.sjo, 9) + sh('M50 -36 L76 -8 L64 2 L40 -26Z', F.sjo, 7) + ror('M-26 -20 Q-54 -18 -48 6 Q-42 22 -26 18', F.sjo, 6) + sh('M-24 -30 H24 L30 32 H-30Z', F.sjo), 26) + K.droppe(262, 144, .8) + K.droppe(280, 158, .8)
    + fg(p, { cx: 98, s: .86, blick: 7, h: [[146, 172], [154, 96]] }),
  mata_katten: (p) => K.golv(280, 14, 286) + at(236, 278, .96, sittkatt(0, 0)) + sh('M138 254 q10 -18 26 -10 q16 -8 26 10Z', F.brun, 6) + sh('M130 252 H198 L190 278 H138Z', F.sjo) + ci(168, 214, 6, F.brun, 0) + ci(180, 226, 6, F.brun, 0) + ci(166, 232, 6, F.brun, 0)
    + fg(p, { s: .82, cx: 92, hals: [94, 194], hoft: [84, 238], vb: [[106, 264], [58, 270]], hb: [[120, 268], [76, 272]], tar: [-1, -1], blick: 7, h: [[122, 222], [146, 188]],
      mellan: at(164, 172, 1, rr(-24, -34, 48, 66, 6, F.sol) + rr(-24, -34, 48, 14, 4, '#fff', 6) + sh('M-14 8 q12 -14 24 0 l10 -8 v16 l-10 -8 q-12 14 -24 0Z', '#fff', 4), 150) }),
  duka_bordet: (p) => fg(p, { mellan: skiva + K.glas(246, 170, F.sjo, .85) + el(150, 230, 50, 20, '#fff') + el(150, 230, 30, 11, '#fff', 5) + gaffel(62, 230) + kniv(228, 232), v: [[86, 194], [102, 220]], h: [[206, 198], [198, 220]] }),
  duka_av: (p) => fg(p, { hals: [150, 156], hoft: [150, 224], huvud: [150, 92], hs: .88, bakom: 'vh', mellan: ror('M44 260 V280 M256 260 V280', F.tra, 8) + sh('M36 216 H264 L284 254 Q286 264 274 264 H26 Q14 264 16 254Z', F.tra)
    + at(244, 200, .85, sh('M-24 -40 H24 L18 40 H-18Z', '#fff') + fl('M-15.5 22 H15.5 L14 36 H-14Z', F.sjo)) + el(78, 238, 40, 13, '#fff') + st('M62 238 Q74 232 84 240', F.rod, 8) + smul([[140, 236], [158, 246], [178, 236], [200, 248]], F.brun, 4)
    + [193, 184].map((y) => el(150, y, 64, 13, '#fff', 7)).join('') + el(150, 175, 64, 14, '#fff', 7) + st('M112 178 Q122 170 134 177', F.rod, 8) + smul([[146, 180], [158, 173]], F.brun, 4) + at(198, 160, 1, gaffel(0, 0), 62) + ci(84, 185, 12, p.skin, 7) + ci(216, 185, 12, p.skin, 7),
    v: [[78, 180], [84, 187]], h: [[222, 180], [216, 187]] }),
  torka_av_bordet: (p) => fg(p, { cx: 136, hals: [140, 168], lut: 4, blick: 6, mellan: skiva + st('M112 246 Q160 218 210 246 M132 224 Q160 208 186 218', '#fff', 7) + ci(66, 224, 5, F.brun, 0) + ci(82, 238, 6, F.brun, 0) + ci(60, 244, 5, F.brun, 0)
    + sh('M186 236 Q182 210 206 212 Q226 200 244 212 Q264 214 260 238 Q262 252 244 248 Q226 256 208 248 Q190 254 186 236Z', F.sjo) + st('M204 238 Q224 246 244 238', '#fff', 6), v: [[98, 194], [104, 212]], h: [[204, 190], [220, 218]] }),
  torka_hand: (p) => ror('M184 70 H282', F.gra, 7) + fg(p, { cx: X - 2, s: S, blick: 6, h: [[150, 206], [206, 166]],
    v: [[122, 230], [192, 202]],
    mellan: sh('M202 66 H280 V214 Q246 226 214 216 Q192 210 184 190 Q190 170 200 160 Q206 110 202 66Z', '#fff') + st('M206 188 Q240 200 276 190 M214 202 Q244 212 276 204', F.sjo, 8) }) + K.droppe(182, 236) + K.droppe(204, 244) + K.droppe(174, 258),
  titta_pa_tv: (p) => st('M120 158 L104 192 M180 158 L196 192', INK, 14) + rr(40, 14, 220, 144, 14, F.natt) + rr(56, 30, 188, 112, 7, F.is, 6) + sh('M56 118 Q92 78 128 112 Q176 76 244 116 V142 H56Z', F.blad, 6) + ci(212, 62, 15, F.sol, 6)
    + sh('M112 262 C104 218 122 206 150 206 C178 206 196 218 188 262Z', p.shirt) + nacke(150, 166, p, .8) + rr(16, 212, 50, 66, 20, F.ros) + rr(234, 212, 50, 66, 20, F.ros) + rr(42, 222, 216, 56, 14, F.ros),
  dansa: (p) => not(30, 54, 1, -8) + not(256, 48, 1, 10) + K.figur(p, { face: 'skrattar', hals: [146, 166], hoft: [142, 218], lut: -8, v: [[82, 176], [64, 132]], h: [[206, 176], [234, 134]], vb: [[122, 244], [128, 262]], hb: [[192, 226], [220, 254]], tar: [-1, 1], }) + K.fart('M246 262 Q258 250 256 234 M264 272 Q280 254 278 232'),
  oppna_fonstret: (p) => rr(74, 22, 152, 226, 8, F.gradde) + K.figur(p, { hals: [150, 184], hoft: [150, 240], vb: null, hb: null, v: null, h: null, face: 'skrattar' }) + st('M74 22 H226 V248 H74Z', INK, 21) + st('M74 22 H226 V248 H74Z', F.tra, 7)
    + sh('M72 22 L18 44 V268 L72 246Z', F.tra) + sh('M60 44 L32 56 V146 L60 136Z M60 156 L32 166 V244 L60 232Z', F.is, 6) + sh('M228 22 L282 44 V268 L228 246Z', F.tra) + sh('M240 44 L268 56 V146 L240 136Z M240 156 L268 166 V244 L240 232Z', F.is, 6)
    + K.arm(p, [122, 200], [86, 214], [46, 186]) + K.arm(p, [178, 200], [214, 214], [254, 186]),

  mossa: ci(150, 58, 34, F.gradde) + sh('M48 214 C40 60 260 60 252 214Z', F.rod) + st('M62 168 L88 144 L118 168 L150 144 L182 168 L212 144 L238 168', '#fff', 10) + rr(32, 200, 236, 66, 24, F.gradde) + st('M76 216 V250 M113 216 V250 M150 216 V250 M187 216 V250 M224 216 V250', INK, 6),
  vantar: at(66, 156, 1.06, vante, -8) + at(234, 156, 1.06, K.spegla(vante, 0), 8),
  halsduk: (p) => { const y = p.kotte ? 30 : 0; return (p.kotte ? '' : sh('M34 306 C34 230 84 202 122 196 H178 C216 202 266 230 266 306Z', p.shirt)) + K.huvud(150, 114 + y, p, 'glad', { s: p.kotte ? 1 : 1.15 }) + at(0, y * .2, 1, sh('M170 206 L226 198 L244 268 H180Z', F.rod) + st('M190 270 V286 M212 270 V286 M234 270 V286', INK, 7)
    + fl('M180 236 L232 232 L236 248 L181 252Z', F.gradde) + sh('M66 168 Q150 206 234 168 Q258 194 236 218 Q150 254 64 218 Q42 194 66 168Z', F.rod) + st('M100 186 L92 222 M150 194 V234 M200 186 L208 222', F.gradde, 13)); },
  stovlar: at(60, 138, 1.02, stovel) + at(188, 160, 1.02, stovel),
  strumpor: at(74, 128, 1.15, sock(F.sjo)) + at(194, 170, 1.15, sock(F.sjo)),
  tandborste: at(166, 168, 1, ror('M-120 0 H122', F.sjo, 20) + ror('M10 0 H122', F.sjo, 30) + [0, 1, 2, 3].map((i) => rr(-126 + i * 24, -64, 24, 50, 4, '#fff', 6)).join('') + sh('M-130 -62 C-140 -88 -112 -98 -102 -86 C-94 -110 -64 -106 -60 -88 C-46 -98 -20 -86 -28 -62Z', F.rosa) + st('M56 0 H108', '#fff', 8), -38),
  tandkram: at(148, 140, .95, sh('M-116 -60 L70 -40 Q84 -36 84 -20 V20 Q84 36 70 40 L-116 60Z', '#fff') + fl('M-112 24 L80 16 V24 Q80 32 70 36 L-112 55Z', F.sjo) + rr(-132, -68, 26, 136, 8, F.sjo) + rr(84, -24, 30, 48, 8, F.rod)
    + at(-26, -8, 1.15, sh('M-20 -16 Q-12 -26 0 -19 Q12 -26 20 -16 Q24 0 15 20 Q9 26 6 8 Q0 0 -6 8 Q-9 26 -15 20 Q-24 0 -20 -16Z', F.is, 5), -40), 40) + ror('M240 220 Q268 228 254 246 Q238 260 264 276', F.rosa, 11),
  tval: rr(24, 146, 252, 124, 52, F.rosa) + rr(62, 180, 176, 56, 28, F.rosa, 0) + st('M90 184 H210 Q236 184 236 208 Q236 232 210 232 H90 Q64 232 64 208 Q64 184 90 184Z', F.ros, 7) + skum(38, 176, 158, 4, 40) + bubbla(226, 78, 36) + bubbla(148, 52, 24) + bubbla(262, 130, 14),
  handduk: ror('M26 48 H274', F.stal, 12) + ci(25, 48, 13, F.gra) + ci(275, 48, 13, F.gra) + st('M76 246 V272 M106 246 V272 M136 246 V272 M166 246 V272 M196 246 V272 M224 246 V272', INK, 7) + rr(60, 34, 180, 218, 10, F.sjo) + fl('M64 178 H236 V194 H64Z M64 206 H236 V222 H64Z', '#fff'),
  potta: sh('M60 150 C48 74 72 40 134 40 C196 40 220 74 208 150Z', F.blad) + st('M108 74 H160', INK, 12) + sh('M34 160 H234 L248 258 Q248 272 234 272 H34 Q20 272 20 258Z', F.blad) + el(134, 160, 114, 36, F.blad) + el(134, 156, 78, 19, F.natt, 7) + ci(252, 238, 36, '#fff') + ci(252, 238, 12, F.ljus, 6),
  bloja: sh('M24 50 H276 Q284 50 283 60 L276 124 Q262 122 258 134 Q244 136 244 150 Q230 156 233 170 Q222 180 227 194 Q216 232 188 246 Q150 262 112 246 Q84 232 73 194 Q78 180 67 170 Q70 156 56 150 Q56 136 42 134 Q38 122 24 124 L17 60 Q16 50 24 50Z', '#fff')
    + fl('M22 54 H278 L275 84 H25Z', F.is) + st('M24 86 H276', INK, 6) + rr(12, 64, 66, 38, 9, F.sol, 7) + rr(222, 64, 66, 38, 9, F.sol, 7) + st('M104 158 Q112 208 128 224 M196 158 Q188 208 172 224', F.stal, 7),
  plaster: at(150, 150, 1, rr(-136, -48, 272, 96, 46, F.ljus) + rr(-46, -48, 92, 96, 4, F.gradde, 7) + smul([[-20, -20], [20, -20], [0, 0], [-20, 20], [20, 20], [-74, -18], [-74, 18], [-98, 0], [74, -18], [74, 18], [98, 0]], INK, 5), -38),
  nyckel: at(150, 150, 1, ror('M-20 0 H124', F.sol, 18) + ror('M80 14 V44 M112 14 V44', F.sol, 14) + st('M-20 0 H124', F.sol, 18) + ci(-72, 0, 56, F.sol) + ci(-72, 0, 24, '#fff'), 40),
  dorr: rr(52, 14, 196, 262, 8, F.gradde) + rr(74, 36, 152, 240, 6, F.rav) + rr(98, 58, 104, 78, 8, F.is, 7) + rr(98, 184, 104, 68, 8, F.rav, 7) + st('M150 58 V136', INK, 6) + ror('M208 160 H186', F.sol, 6) + K.golv(276),
  fonster: rr(34, 28, 232, 220, 10, '#fff') + [[52, 46], [156, 46], [52, 144], [156, 144]].map(([x, y]) => rr(x, y, 92, 86, 6, F.is, 7)).join('') + ci(206, 88, 21, F.sol, 6) + st('M72 196 L104 164 M176 206 L200 182', '#fff', 8) + rr(14, 244, 272, 30, 11, F.tra),
  lampa: fl('M52 164 L18 270 H282 L248 164Z', F.gradde) + K.golv(276, 14, 286) + ror('M150 150 V250', F.tra, 12) + sh('M88 274 Q88 240 150 240 Q212 240 212 274Z', F.tra) + st('M194 160 V200', INK, 6) + ci(194, 208, 8, F.rod, 5) + sh('M104 28 H196 L252 160 H48Z', F.sol),
  badkar: ror('M250 128 V66 Q250 38 224 38 Q202 38 202 58', F.gra, 10) + skum(36, 236, 136, 7, 36) + bubbla(70, 66, 20) + bubbla(118, 48, 13) + sh('M66 236 L56 272 M234 236 L244 272', F.gra, 16) + sh('M30 144 H270 C270 214 244 250 206 250 H94 C56 250 30 214 30 144Z', F.is) + rr(12, 126, 276, 28, 14, '#fff'),
};
