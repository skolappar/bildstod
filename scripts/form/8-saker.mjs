// Things and parts of the body.
import * as K from './kit.mjs';
const { INK, F, BARN, st, sh, fl, el, ci, rr, ror, at, figur, nara, huvud } = K;

// A part of the kit in another size, with the line kept as wide as everywhere else.
const stor = (x, y, s, i) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`));
const vrid = (a, x, y, i) => at(x, y, 1, i, a);
// A hand that points: the fist at x,y, the finger in the direction v (degrees, 0 = right).
const pek = (p, x, y, v, l = 38) => vrid(v, x, y, ror(`M6 -5 H${l}`, p.skin, 10) + ci(0, 0, 17, p.skin, 7) + st('M-2 6 H9', INK, 5));
// A small open hand, the fingers in the direction v.
const spret = (p, x, y, v) => { const f = 'M4 -10 L26 -24 M8 -3 L34 -8 M8 4 L34 9 M4 10 L24 25 M-4 -12 L4 -32'; return vrid(v, x, y, st(f, INK, 22) + ci(0, 0, 17, p.skin, 8) + st(f, p.skin, 10) + ci(0, 0, 14, p.skin, 0)); };

// ---- a cube seen a little from above and from the right
const kub = (x, y, s, c, d = 26) => sh(`M${x} ${y} L${x + d} ${y - d} H${x + s + d} L${x + s} ${y}Z`, c) + sh(`M${x + s} ${y} L${x + s + d} ${y - d} V${y + s - d} L${x + s} ${y + s}Z`, c) + rr(x, y, s, s, 5, c);

// ---- one piece of a puzzle: the sides top, right, bottom, left; 1 = a knob, -1 = a hole, 0 = straight
const bit = (x, y, L, sidor, c, r = 0) => {
  const h = L / 2, P = (i, a, b) => { const [u, v] = [a - h, -h - b]; return [[u, v], [-v, u], [-u, -v], [v, -u]][i].map((q) => q.toFixed(1)).join(' '); };
  const d = `M${P(0, 0, 0)} ` + sidor.map((t, i) => (t ? `L${P(i, L * .38, 0)} C${P(i, L * .44, t * L * .1)} ${P(i, L * .3, t * L * .1)} ${P(i, L * .34, t * L * .2)} C${P(i, L * .38, t * L * .3)} ${P(i, L * .62, t * L * .3)} ${P(i, L * .66, t * L * .2)} C${P(i, L * .7, t * L * .1)} ${P(i, L * .56, t * L * .1)} ${P(i, L * .62, 0)} ` : '') + `L${P(i, L, 0)}`).join(' ') + 'Z';
  return vrid(r, x, y, sh(d, c));
};

// ---- a football: a dark patch in the middle, five at the edge
const lader = (x, y, r) => {
  const q = (a, k) => { const v = (a - 90) * Math.PI / 180; return `${(x + Math.cos(v) * r * k).toFixed(1)} ${(y + Math.sin(v) * r * k).toFixed(1)}`; }, a = [0, 72, 144, 216, 288];
  return ci(x, y, r, '#fff') + st(a.map((v) => `M${q(v, .36)} L${q(v, .7)} M${q(v + 19, .87)} L${q(v + 53, .87)}`).join(' '), INK, 7)
    + sh('M' + a.map((v) => q(v, .36)).join(' L') + 'Z', F.natt) + a.map((v) => sh(`M${q(v, .68)} L${q(v + 19, .86)} L${q(v + 15, 1)} Q${q(v, 1.035)} ${q(v - 15, 1)} L${q(v - 19, .86)}Z`, F.natt)).join('') + ci(x, y, r, 'none');
};

// ---- a child from the side, facing right, close to. ora = the size of the ear, nasa = how far the nose goes
const profil = (p, { ora = .6, nasa = 16 } = {}) => {
  const krull = p.har === 'krull', lang = ['page', 'lang'].includes(p.har);
  const bak = lang ? sh('M52 70 C2 120 6 210 26 238 H112 V120Z', p.hair) : p.har === 'tofsar' ? sh('M48 124 C4 96 6 190 36 214 C48 196 58 176 64 158Z', p.hair) : '';
  const lugg = krull ? 'M34 172 C10 160 10 128 26 118 C12 94 30 66 54 66 C56 40 88 30 104 42 C116 20 150 24 156 44 C182 38 204 58 200 80 C214 96 200 112 186 108 C178 124 154 126 146 112 C134 126 116 130 104 122 C92 146 84 172 62 184 C50 188 40 184 34 172Z'
    : 'M36 176 C12 96 52 56 128 14 C168 38 212 60 214 106 C186 104 166 96 152 82 C140 104 120 118 98 122 C92 150 82 172 62 186 C50 190 40 188 36 176Z';
  return bak + ror('M118 226 V262', p.skin, 40) + sh('M26 290 C28 262 60 250 96 246 Q120 262 146 246 C182 250 208 262 210 290Z', p.shirt)
    + sh(`M120 46 C178 46 208 78 210 122 C218 ${132 - nasa * .1} ${210 + nasa * .7} ${134 - nasa * .2} ${214 + nasa * .8} ${136 - nasa * .1} C${222 + nasa} 142 ${222 + nasa} 166 ${210 + nasa * .7} 170 C${206 + nasa * .5} 173 214 172 206 168 C214 204 184 236 128 236 C70 236 34 200 34 146 C34 88 70 46 120 46Z`, p.skin)
    + sh(lugg, p.hair) + el(174, 136, 13, 16.5, INK, 0) + ci(170, 130, 5, '#fff', 0) + el(172, 180, 12, 8, F.ros, 0).replace('/>', ' opacity=".55"/>') + st('M208 190 Q196 202 182 200', INK, 7) 
    + at(96, 154, ora, stor(0, 0, 1, sh('M22 34 C16 58 -14 60 -16 36 C-18 18 -44 4 -44 -22 C-44 -52 -16 -66 8 -60 C36 -52 40 -20 30 0 C24 12 24 22 22 34Z', p.skin, 8 / ora) + st('M-26 -16 C-26 -46 12 -50 14 -24 C15 -8 -4 -8 -4 8 M4 26 Q10 20 8 8', INK, 6.5 / ora)));
};

// ---- the back of a head, over the face of the figure
const nacke = (x, y, p, s = 1) => at(x, y, s, p.har === 'krull'
  ? sh('M-58 34 C-74 30 -78 10 -68 2 C-80 -10 -78 -26 -66 -28 C-74 -46 -56 -58 -43 -54 C-40 -70 -18 -74 -8 -66 C0 -84 6 -88 10 -84 C14 -76 14 -72 18 -66 C34 -72 46 -62 46 -52 C62 -54 76 -40 68 -24 C80 -18 80 -2 68 4 C76 16 70 32 57 34 C52 50 36 54 26 48 C14 60 -12 60 -24 49 C-38 56 -52 48 -58 34Z', p.hair)
  : sh('M-65 4 C-72 -40 -34 -58 6 -84 C18 -64 72 -46 65 4 C66 34 44 52 26 50 Q12 62 0 50 Q-12 62 -26 50 C-46 52 -66 34 -65 4Z', p.hair) + st('M-30 -26 Q-34 0 -28 20 M32 -24 Q36 0 30 20', INK, 5));

export const B = {
  bok: stor(150, 156, 1.86, K.bok(0, 0)),
  penna: vrid(-45, 150, 150, sh('M-162 0 L-98 -31 V31Z', F.ljus) + sh('M-162 0 L-137 -12 Q-131 0 -137 12Z', INK, 6) + rr(-98, -31, 186, 62, 4, F.sol) + st('M-98 -10 H88 M-98 11 H88', INK, 5) + rr(88, -31, 26, 62, 3, F.stal) + sh('M114 -29 H136 Q158 -29 158 0 Q158 29 136 29 H114Z', F.ros)),
  sax: [[-27, 1], [27, -1]].map(([r, d]) => vrid(r, 150, 134, `<g transform="scale(${d} 1)">` + ror('M0 24 V60 M0 60 C-42 60 -42 136 0 136 C38 136 38 60 0 60', F.rod, 16) + sh('M-16 0 L-15 -96 Q-13 -118 -4 -126 Q22 -88 17 0 Q16 26 0 26 Q-16 26 -16 0Z', F.stal) + '</g>')).join('') + ci(150, 136, 9, F.sol, 6),
  lim: sh('M62 208 H254 L284 282 H16Z', F.sjo) + ror('M136 222 C80 214 60 240 104 240 C150 240 210 228 212 244 C214 262 130 256 92 262', '#fff', 9)
    + vrid(31, 178, 138, sh('M-10 40 H10 L6 76 H-6Z', F.rav) + sh('M-30 8 H30 L20 44 H-20Z', F.rav) + rr(-50, -122, 100, 132, 24, '#fff') + sh('M-50 -86 H50 V-26 H-50Z', F.sol)),
  pensel: ror('M34 264 C90 240 118 280 196 262', F.sjo, 22) + `<g transform="translate(300 0) scale(-1 1)">` + vrid(-47, 158, 136, sh('M-20 -17 C40 -30 90 -14 158 -8 Q168 0 158 8 C90 14 40 30 -20 17Z', F.rav) + sh('M-62 -27 L-20 -17 V17 L-62 27Z', F.stal) + sh('M-62 -27 C-90 -48 -128 -34 -160 2 C-164 12 -156 14 -148 14 C-120 38 -88 44 -62 27Z', F.ljus) + sh('M-92 -38 C-122 -34 -142 -20 -160 2 C-164 12 -156 14 -148 14 C-126 32 -110 36 -94 36 Q-104 18 -90 6 Q-104 -12 -92 -38Z', F.sjo)) + '</g>',
  telefon: rr(74, 12, 152, 276, 30, F.natt) + rr(92, 44, 116, 196, 8, '#fff', 6) + [F.rod, F.sol, F.blad, F.sjo, F.lila, F.rav].map((c, i) => rr(103 + (i % 2) * 52, 58 + (i / 2 | 0) * 58, 42, 42, 11, c, 6)).join('') + ci(150, 263, 10, F.stal, 5) + st('M136 28 H164', F.stal, 6),
  klocka: ci(150, 150, 128, F.rod) + ci(150, 150, 102, '#fff') + [...Array(12)].map((_, i) => vrid(i * 30, 150, 150, st(`M0 -${i % 3 ? 84 : 76} V-88`, INK, i % 3 ? 5 : 8))).join('') + st('M150 80 V150 H200', INK, 13) + ci(150, 150, 9, INK),
  vattenflaska: ror('M196 62 C244 50 246 108 204 104', F.rod, 9) + sh('M96 116 Q96 96 116 96 H184 Q204 96 204 116 V256 Q204 284 176 284 H124 Q96 284 96 256Z', F.is) + fl('M100 160 Q126 148 150 160 T200 160 V256 Q200 280 176 280 H124 Q100 280 100 256Z', F.sjo) + st('M100 160 Q126 148 150 160 T200 160', INK, 6) + rr(134, 14, 32, 36, 9, '#fff') + sh('M106 94 V62 Q106 44 124 44 H176 Q194 44 194 62 V94Z', F.rod) + rr(94, 80, 112, 22, 9, F.rod),
  fotboll: lader(150, 150, 130),
  gunga: (p) => ror('M58 30 L24 274 M242 30 L276 274', F.tra, 11) + ror('M46 28 H254', F.tra, 13) + st('M80 38 V206 M220 38 V206', INK, 7) + rr(66, 200, 168, 18, 9, F.rod)
    + at(30, 26, .8, figur(p, { face: 'skrattar', hoft: [150, 214], v: [[92, 186], [63, 152]], h: [[208, 186], [237, 152]], vb: [[130, 244], [128, 278]], hb: [[170, 244], [172, 278]] })),
  rutschkana: st('M14 280 H286', INK, 8) + ror('M44 104 V274 M100 104 V274', F.sjo, 11) + ror('M44 142 H100 M44 182 H100 M44 222 H100', F.sjo, 8) + ror('M44 104 V44 Q72 14 100 44 V104', F.sjo, 11)
    + sh('M36 92 H120 C176 92 168 232 236 232 H262 Q282 232 282 250 Q282 266 262 266 H230 C140 266 150 126 106 126 H36Z', F.sol),
  cykel: ci(72, 204, 54, '#fff', 13) + ci(228, 204, 54, '#fff', 13) + st('M72 158 V250 M26 204 H118 M228 158 V250 M182 204 H274', F.stal, 5) + ror('M72 204 H140 L116 104 M72 204 L122 128 H200 L140 204 M192 74 L228 204', F.rod, 9) + ror('M192 74 H226 Q246 78 236 98', F.natt, 8)
    + sh('M82 88 Q82 76 98 78 L136 84 Q152 88 146 98 Q138 106 116 104 Q86 108 82 88Z', F.natt) + st('M140 204 L156 236', INK, 8) + rr(140, 232, 34, 12, 5, F.sol, 6) + ci(140, 204, 14, F.stal, 7) + ci(72, 204, 7, F.stal, 6) + ci(228, 204, 7, F.stal, 6),
  hjalm: ror('M88 190 L144 258 M214 190 L156 258 M150 262 V266', F.natt, 8) + rr(126, 248, 48, 28, 9, F.sol, 7) + sh('M24 206 C4 96 72 24 160 24 C248 24 296 98 278 188 Q276 200 262 200 H222 Q204 178 182 200 Q176 208 164 208 H32 Q24 208 24 200Z', F.rod)
    + sh('M62 158 Q50 104 82 74 Q102 62 104 84 Q92 116 98 158 Q80 174 62 158Z M132 154 Q122 104 138 62 Q154 46 170 62 Q180 104 174 154 Q154 168 132 154Z M210 156 Q216 114 202 82 Q208 62 226 74 Q256 106 244 156 Q226 170 210 156Z', F.natt, 7),
  gitarr: vrid(36, 160, 159, [-140, -156].map((y) => st(`M-26 ${y} H26`, INK, 9) + ci(-28, y, 6, F.sol, 5) + ci(28, y, 6, F.sol, 5)).join('') + sh('M0 -14 C-38 -22 -56 4 -46 32 C-42 46 -68 52 -68 86 C-68 122 -34 132 0 132 C34 132 68 122 68 86 C68 52 42 46 46 32 C56 4 38 -22 0 -14Z', F.tra) + ci(0, 48, 22, F.brun, 7) + rr(-13, -128, 26, 158, 4, F.brun) + rr(-19, -172, 38, 46, 9, F.rav) + rr(-28, 90, 56, 14, 5, F.brun, 6) + st('M-5 -122 V92 M5 -122 V92', F.gradde, 3.5)),
  piano: ror('M44 196 V276 M256 196 V276', F.bark, 13) + rr(34, 34, 232, 226, 8, F.bark) + rr(22, 20, 256, 24, 10, F.bark) + sh('M104 62 H196 V122 H104Z', '#fff', 6) + st('M118 80 H182 M118 96 H164', INK, 5) + rr(20, 130, 260, 68, 8, F.bark) + rr(30, 130, 240, 56, 4, '#fff', 7) + st([1, 2, 3, 4, 5, 6, 7].map((i) => `M${30 + i * 30} 130 V186`).join(' '), INK, 5) + [1, 2, 4, 5, 6].map((i) => rr(22 + i * 30, 130, 16, 32, 3, INK, 0)).join('') + ror('M134 246 V252 M166 246 V252', F.sol, 9),
  trummor: st('M44 74 V276 M20 280 L44 250 L68 280 M256 74 V276 M232 280 L256 250 L280 280', INK, 8) + el(52, 70, 40, 10, F.sol, 7, -14) + el(248, 70, 40, 10, F.sol, 7, 14) + st('M150 150 V100', INK, 9)
    + [[104, -8], [196, 8]].map(([x, r]) => vrid(r, x, 116, sh('M-40 -20 V26 Q0 44 40 26 V-20Z', F.rod) + el(0, -20, 40, 14, '#fff'))).join('') + ror('M96 256 L84 276 M204 256 L216 276', F.stal, 8) + ci(150, 206, 72, F.rod) + ci(150, 206, 55, '#fff') + ci(150, 206, 14, F.sol, 6),
  hammare: vrid(38, 132, 172, rr(-16, -92, 32, 218, 14, F.tra) + rr(-19, 46, 38, 84, 17, F.rod) + sh('M-84 -132 Q-84 -140 -76 -140 H-58 Q-50 -140 -50 -132 H18 C62 -132 92 -108 104 -70 C80 -92 54 -92 32 -86 H-50 Q-50 -78 -58 -78 H-76 Q-84 -78 -84 -86Z', F.gra)),
  pussel: bit(76, 110, 106, [0, 1, -1, 0], F.rod) + bit(76, 216, 106, [1, -1, 0, 0], F.sol) + bit(182, 216, 106, [-1, 0, 0, 1], F.sjo) + bit(222, 78, 102, [0, 0, 1, -1], F.blad, 16),
  klossar: kub(20, 172, 106, F.sjo) + kub(142, 172, 106, F.sol) + kub(82, 54, 106, F.rod) + ci(73, 225, 27, '#fff', 7) + sh('M195 196 L224 248 H166Z', '#fff', 7) + K.hjarta(135, 109, 1.1, '#fff'),
  boll: ci(150, 150, 130, F.rod) + sh('M34 92 Q150 176 266 92 Q282 124 280 150 Q150 226 20 150 Q18 124 34 92Z', '#fff'),
  present: rr(44, 128, 212, 154, 12, F.sjo) + rr(128, 128, 44, 154, 0, F.sol) + rr(26, 92, 248, 50, 12, F.sjo) + rr(128, 92, 44, 50, 0, F.sol) + sh('M150 92 C100 96 56 74 70 42 C84 14 136 30 150 92 C164 30 216 14 230 42 C244 74 200 96 150 92Z', F.sol) + ci(150, 84, 17, F.sol),
  ballong: st('M150 226 C172 244 128 262 152 290', INK, 7) + sh('M150 204 L134 232 H166Z', F.rod) + sh('M150 14 C214 14 246 60 240 112 C234 166 188 206 150 212 C112 206 66 166 60 112 C54 60 86 14 150 14Z', F.rod) + st('M92 96 Q96 62 122 50', '#fff', 11),
  toalettpapper: sh('M80 30 H224 C262 30 276 62 276 98 C276 134 262 166 224 166 H80Z', '#fff') + sh('M112 98 H276 V272 Q256 288 235 274 T194 274 T153 274 T112 272Z', '#fff') + st('M126 200 H140 M160 200 H174 M194 200 H208 M228 200 H242 M258 200 H264', INK, 5) + el(80, 98, 56, 68, '#fff') + el(80, 98, 22, 28, F.tra),
  brevlada: ror('M150 196 V266', F.tra, 22) + K.golv(280, 70, 230) + sh('M30 192 V96 Q30 30 96 30 H204 Q270 30 270 96 V192 Q270 204 258 204 H42 Q30 204 30 192Z', F.sol) + st('M30 104 H270', INK, 8) + rr(66, 84, 168, 20, 9, INK) + vrid(-3, 150, 94, sh('M-66 0 H66 V80 H-66Z', '#fff') + st('M-66 78 L-6 30 Q0 26 6 30 L66 78', INK, 6)),
  hiss: (p) => rr(12, 14, 222, 268, 10, F.gra) + rr(26, 40, 194, 240, 4, F.gradde) + at(3, 52, .8, figur(p)) + rr(26, 40, 32, 240, 3, F.stal) + rr(188, 40, 32, 240, 3, F.stal) + rr(240, 98, 50, 108, 14, F.stal) + ci(265, 128, 16, F.sol, 6) + ci(265, 176, 16, '#fff', 6) + sh('M258 132 L265 122 L272 132Z M258 172 L265 182 L272 172Z', INK, 4),
  oga: (p) => st('M34 118 L14 84 M72 76 L56 42 M118 52 L112 16 M182 52 L188 16 M228 76 L244 42 M266 118 L286 84', INK, 9) + sh('M12 172 C48 76 98 46 150 46 C202 46 252 76 288 172 C244 238 200 258 150 258 C100 258 56 238 12 172Z', p.skin) + sh('M24 174 C64 110 106 86 150 86 C194 86 236 110 276 174 C236 224 194 242 150 242 C106 242 64 224 24 174Z', '#fff')
    + ci(150, 164, 62, F.brun) + ci(150, 164, 32, INK, 0) + ci(130, 142, 15, '#fff', 0),
  ora: (p) => profil(p, { ora: 1.16 }) + K.arm(p, [176, 280], [226, 266], [196, 236], { handen: false }) + pek(p, 176, 230, 212, 46),
  nasa: (p) => profil(p, { nasa: 28 }) + K.arm(p, [172, 278], [262, 268], [270, 220], { handen: false }) + pek(p, 266, 210, 250, 40),
  mun: sh('M16 142 C50 96 98 60 128 70 Q150 78 172 70 C202 60 250 96 284 142 C250 212 204 246 150 246 C96 246 50 212 16 142Z', F.rod) + sh('M48 140 Q100 116 150 122 Q200 116 252 140 C226 186 192 208 150 208 C108 208 74 186 48 140Z', '#8c2f2a', 7) + sh('M66 133 Q108 118 150 122 Q192 118 234 133 Q226 152 212 154 H88 Q74 152 66 133Z', '#fff', 6) + st('M108 124 V152 M150 124 V152 M192 124 V152', INK, 5) + sh('M96 192 Q120 170 150 178 Q180 170 204 192 Q180 208 150 208 Q120 208 96 192Z', F.ros, 6),
  tand: sh('M150 48 C178 16 252 18 254 96 C256 150 226 168 222 232 C218 292 178 292 172 238 C168 196 132 196 128 238 C122 292 82 292 78 232 C74 168 44 150 46 96 C48 18 122 16 150 48Z', '#fff') + st('M150 48 Q162 60 180 60', INK, 7) + st('M78 104 Q76 74 98 62', F.is, 12),
  hand: (p) => at(146, 178, 1.28, K.oppenhand(p)),
  fot: (p) => sh('M92 76 V160 C92 186 54 200 52 236 Q52 268 84 268 H232 Q286 268 278 232 Q268 206 236 200 C196 190 178 180 178 150 V76Z', p.skin) + el(260, 240, 27, 26, p.skin) + el(226, 252, 16, 17, p.skin) + el(200, 254, 14, 15, p.skin) + el(177, 256, 12, 13, p.skin) + el(157, 258, 10, 11, p.skin) + st('M268 226 Q280 234 276 246', INK, 5) + st('M112 196 Q124 188 134 198', INK, 6) + rr(74, 18, 122, 70, 16, p.pants) + st('M78 62 H192', INK, 6),
  mage: (p) => figur(p, { hs: .84, huvud: [150, 82], hals: [150, 134], hoft: [150, 214], v: null, h: null, // the shirt is held up, the belly keeps to the body
    pa: sh('M112 160 C104 184 102 206 106 224 H194 C198 206 196 184 188 160Z', p.skin) + sh('M103 216 Q150 230 197 216 Q198 226 194 236 Q150 246 106 236 Q102 226 103 216Z', p.pants) + sh('M133 124 C118 130 112 144 109 164 Q120 174 131 167 Q141 160 150 167 Q160 174 170 167 Q181 160 191 164 C188 144 182 130 167 124 Q150 134 133 124Z', p.shirt) + st('M144 196 Q150 203 156 196', INK, 7) })
    + K.arm(p, [122, 148], [78, 182], [116, 170]) + K.arm(p, [178, 148], [228, 190], [206, 198], { handen: false }) + at(198, 198, .8, pek(p, 0, 0, 180, 38)),
  arm: (p) => at(p.har === 'tofsar' ? 20 : 10, 0, 1.04, figur(p, { x: 104, hs: .82, huvud: [104, 110], h: null, v: null, blick: 8 }) + ror([[130, 184], [182, 200], [234, 172]], p.skin, 19) + ci(240, 168, 15, p.skin, 7) // the sleeve is rolled up to the shoulder
    + ror([[130, 184], [146, 189]], p.shirt, 20) + st('M145 178 L140 198', INK, 5) + K.arm(p, [78, 184], [82, 238], [168, 243], { handen: false }) + at(180, 241, .85, pek(p, 0, 0, -58, 40))),
  kna: (p) => { const sko = (x) => at(x, 256, 1.2, sh('M-13 14 V-6 Q-13 -12 -5 -12 H10 Q32 -8 32 14Z', F.rav, 6.6)), benet = (x, y, k) => ror(`M${x} ${y} H${k} L${k + 6} 244`, p.skin, 27) + sko(k + 6) + ror(`M${x} ${y} H${k - 46}`, p.pants, 32); // shorts, thigh, knee and lower leg in one
    return K.stol(80, 216) + benet(92, 200, 168) + figur(p, { hs: .86, huvud: [98, 88], hals: [90, 148], hoft: [84, 200], blick: 8, vb: null, hb: null, v: null, h: null }) + benet(92, 204, 212) + st('M208 194 Q221 197 222 211', INK, 6)
      + K.arm(p, [106, 164], [156, 178], [204, 142], { handen: false }) + at(214, 134, .9, pek(p, 0, 0, 78, 38)) + K.golv(280); },
  rygg: (p) => { const b = { ...p, shirt: p.skin }; return figur(p, { hs: .86, huvud: [150, 84], hals: [150, 126], hoft: [150, 214], v: null, h: null,
    pa: sh('M126 120 C88 124 78 150 84 188 L92 226 H208 L216 188 C222 150 212 124 174 120Z', p.skin) + sh('M90 212 H210 L204 242 Q178 250 150 246 Q122 250 96 242Z', p.pants) + st('M150 230 V246', INK, 6) + st('M150 146 V200 M114 158 Q126 172 116 188 M186 156 Q178 164 178 172', INK, 6), framfor: nacke(150, 84, p, .86) }) + K.arm(b, [94, 146], [54, 184], [58, 226]) + K.arm(b, [206, 146], [262, 166], [214, 194], { handen: false }) + pek(p, 206, 198, 186, 42); },
  har: Object.assign((p) => { const lock = sh('M84 62 C36 96 14 200 26 268 C44 288 84 288 100 268 C108 236 84 210 74 178 C64 146 70 110 98 78Z', p.hair) + st('M58 124 Q40 180 50 250 M66 196 Q76 226 74 256', INK, 5), hand = ror('M92 288 L66 254', p.shirt, 17) + ci(58, 238, 18, p.skin);
    return nara({ ...p, har: 'lugg' }) + lock + K.spegla(lock) + sh('M156 10 C108 36 66 60 64 116 C96 112 124 92 156 60 C182 92 204 112 236 116 C234 60 184 40 156 10Z', p.hair) + st('M132 44 Q104 60 90 86 M168 44 Q196 60 210 86', INK, 5) + hand + K.spegla(hand); }, { p: BARN.alva }),
};
