// Opposites, how things feel, and places. Pairs are one scene, so only the difference shows; the one the word means is in colour.
import * as K from './kit.mjs';
import { barn, armen, van, tofs, blek, inte, nh, hand, pek, nacke, MUN } from './delar.mjs';
import { stor } from './42-verb1.mjs';
const { figur, arm, F, INK, BARN, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff';

const golv = K.golv(278, 10, 290);
const klipp = (n, form, i) => `<clipPath id="${n}">${form}</clipPath><g clip-path="url(#${n})">${i}</g>`;
const par = (a, b) => [blek(b) + a, blek(a) + b];                                             // [a is meant, b is meant]
const kula = (x, y, r) => ci(x, y, r, F.rod);
const glimt = (x, y, s = 1) => at(x, y, s, sh('M0 -24 Q4 -4 24 0 Q4 4 0 24 Q-4 4 -24 0 Q-4 -4 0 -24Z', F.sol, 6));   // it shines, as in 40-motsats
const glassen = (x, y, s = 1, r = 0) => at(x, y, s, sh('M-24 -4 L0 58 L24 -4Z', F.tra, 7) + st('M-12 14 L6 34 M12 14 L-6 34', INK, 4) + ci(0, -24, 27, F.ros, 7) + st('M-14 -30 Q-10 -40 -2 -42', VIT, 6), r); // as in 12-prata

// ---- two sticks, two pencils
const [rak, bojd] = par(ror('M84 34 V266', F.rod, 34), ror('M182 34 C276 92 276 208 182 266', F.rod, 34));
const penna = (x, trubbig) => sh(`M${x - 34} 292 V194 L${trubbig ? `${x - 22} 164 Q${x} 142 ${x + 22} 164` : `${x} 98`} L${x + 34} 194 V292Z`, F.ljus) + sh(`M${x - 34} 292 V196 q11 14 22.7 0 q11 14 22.7 0 q11 14 22.7 0 V292Z`, F.sol) + st(`M${x - 11} 208 V290 M${x + 11} 208 V290`, INK, 5) + (trubbig ? fl(`M${x - 17} 162 Q${x} 144 ${x + 17} 162Z`, INK) : sh(`M${x} 98 L${x - 11} 130 H${x + 11}Z`, INK, 6));

// ---- one lake, shallow to the left and deep to the right; the same child stands in both
const VY = 178, bad = (p, cx, botten) => at(0, botten - 272, 1, barn(p, cx, .74, () => ({ kort: true, bar: true, face: botten > 220 ? 'oppen' : 'glad', framfor: sh('M106 218 Q150 228 194 218 L197 246 Q172 252 152 246 H148 Q128 252 103 246Z', p.pants), ...(botten > 220 ? { v: [[92, 190], [70, 170]], h: [[208, 190], [230, 170]] } : {}) })));
const vatten = (x, w, botten) => fl(`M${x} ${VY} H${x + w} V${botten} H${x}Z`, F.sjo, .62) + st(`M${x + 5} ${VY} q${w / 6 - 2} -14 ${w / 3 - 3} 0 t${w / 3 - 3} 0 t${w / 3 - 3} 0`, INK, 7);
const grunt = (p) => bad(p, 78, 206) + vatten(10, 140, 206) + sh('M10 206 H150 V288 H26 Q10 288 10 272Z', F.ljus);
const djupt = (p) => bad(p, 218, 258) + vatten(150, 140, 258) + sh('M150 258 H290 V272 Q290 288 274 288 H150Z', F.ljus);

// ---- a brush and its stroke, broad or narrow
const pensel = (x, w) => { const v = x - w / 2, k = Math.min(22, w / 3); return fl(`M${v + 3} 146 H${v + w - 3} V268 ${w > 60 ? `q-14 -16 -24 4 q-10 20 -24 2 q-12 -14 -26 4 q-14 18 -28 0 q-12 -14 -24 2 q-14 16 -26 -2 q-10 -10 -18 0` : 'q-8 -10 -15 2 q-7 10 -15 -4'}Z`, F.rod) + sh(`M${x - k} 84 L${x - k * .7} 22 Q${x} 0 ${x + k * .7} 22 L${x + k} 84Z`, F.tra) + rr(v, 76, w, 34, 5, F.stal) + sh(`M${v + 2} 110 H${v + w - 2} L${v + w} 158 H${v}Z`, F.rod) + st(w > 60 ? [1, 2, 3, 4, 5].map((i) => `M${v + i * w / 6} 122 V146`).join(' ') : `M${x} 122 V146`, INK, 5); };

// ---- things for the skin
// two halves, a hand on each: silk and a rough wall
const smek = (p, x) => ror(`M${x} -40 V62`, p.shirt, 36) + at(x, 84, .98, K.oppenhand(p, 1, false), 180);
const siden = (p) => sh('M8 116 Q42 98 76 114 Q110 130 144 112 V262 Q128 286 110 268 Q94 288 76 270 Q58 290 42 270 Q24 286 8 264Z', F.lila) + st('M28 134 C40 176 14 212 28 256 M124 134 C112 176 138 212 124 256', F.rosa, 9) + st('M52 214 C60 232 50 244 56 260 M98 214 C90 232 100 244 94 260', VIT, 7) + smek(p, 76) + glimt(32, 42, 1) + glimt(128, 62, .75);
const knolar = [[172, 122, 17], [206, 118, 15], [240, 122, 18], [272, 124, 16], [166, 156, 15], [276, 158, 17], [168, 190, 18], [272, 192, 14], [164, 224, 14], [196, 218, 17], [232, 216, 15], [266, 226, 18], [180, 256, 18], [216, 252, 19], [250, 258, 16], [280, 256, 11], [200, 156, 12], [238, 156, 12]];
const mur = (p) => sh('M158 112 L172 100 L186 110 L202 96 L218 108 L236 98 L250 110 L268 100 L288 116 L282 138 L292 158 L282 178 L292 202 L282 222 L292 246 L284 274 L264 268 L246 282 L228 270 L208 284 L190 270 L170 280 L156 262 L162 240 L152 218 L162 198 L152 174 L162 152 L152 132Z', F.gra) + knolar.map(([x, y, r], i) => sh([0, 1, 2, 3, 4, 5].map((k) => { const v = k * Math.PI / 3 + i, q = r * [1, .72, 1.05, .8, 1, .7][k]; return `${k ? 'L' : 'M'}${(x + Math.cos(v) * q).toFixed(1)} ${(y + Math.sin(v) * q).toFixed(1)}`; }).join(' ') + 'Z', i % 2 ? F.stal : F.bark, 5)).join('') + smek(p, 222);
const honungen = sh('M20 262 C14 238 60 234 84 238 C120 230 190 230 214 242 C246 246 240 278 206 282 C150 292 70 292 44 284 C26 282 18 274 20 262Z', F.sol) + st('M58 262 H92', VIT, 7);
const segt = (l) => l.map((d) => st(d, INK, 20) + st(d, F.sol, 8)).join('');                                  // threads of honey

// ---- a sheet in front of a child: glass or board
const skiva = (p, cx, glas) => barn(p, cx, .78, () => ({ face: 'skrattar', v: null, h: null })) + (glas ? rr(cx - 60, 62, 120, 156, 8, 'none', 8) + fl(`M${cx - 60} 62 h120 v156 h-120Z`, F.is, .5) + st(`M${cx - 44} 104 L${cx - 18} 78 M${cx + 22} 200 L${cx + 44} 178`, VIT, 9) : rr(cx - 60, 62, 120, 156, 8, F.tra))
  + [-1, 1].map((d) => armen(p, cx, .78, [cx + d * 21, 202], [cx + d * 62, 234], [cx + d * 60, 190])).join('');

// ---- clothes: the buttons and the bow belong in front, the seams belong inside
const bakifran = (p, cx, s, o = {}) => barn(p, cx, s, () => ({ face: 'ingen', ...o })) + nacke(cx, 272 - 168 * s, p, s * (tofs(p) ? .85 : 1));
const KROPP = 'M110 50 Q80 56 74 82 L78 258 Q78 270 90 270 H210 Q222 270 222 258 L226 82 Q220 56 190 50 Q150 92 110 50Z';
const ratvand = ror('M92 86 L50 208', F.rod, 44) + ror('M208 86 L250 208', F.rod, 44) + st('M36 194 L70 206 M264 194 L230 206', INK, 7) + el(150, 48, 38, 14, MUN, 6) + sh(KROPP, F.rod) + sh('M75 138 H225 V184 H76Z', F.sol, 7) + st('M80 246 H220', INK, 7);    // the jumper of 1-morgon
const som = (d) => st(d, VIT, 13) + st(d, INK, 13).replace('stroke-linecap="round"', 'stroke-linecap="butt" stroke-dasharray="4 9"');                                                                // an overlocked seam
const avigvand = ror('M92 86 L50 208', F.rosa, 44) + ror('M208 86 L250 208', F.rosa, 44) + st('M36 194 L70 206 M264 194 L230 206', INK, 7) + el(150, 48, 38, 14, F.rod, 6) + sh(KROPP, F.rosa) + sh('M75 138 H225 V184 H76Z', F.gradde, 5) + som('M92 78 L95 262') + som('M208 78 L205 262') + som('M96 246 H204')
  + st('M95 268 q-6 10 4 18 M205 268 q8 8 0 18', INK, 5) + sh('M126 70 L176 74 L172 126 L122 122Z', VIT, 7) + st('M136 90 L162 92 M135 104 L152 105', F.rod, 6);

// ---- from behind the child's right is the picture's right
const sida = (d) => (p) => { const f = bakifran(p, 150, .96, { v: null, h: null }) + [-1, 1].map((k) => armen(p, 150, .96, [150 + k * 26, 186], [150 + k * 62, 200], [150 + k * 94, 194], { handen: false }) + at(150 + k * 98, 194, 1.15, pek(p, 0, 0, k > 0 ? 0 : 180, 32))).join('');
  return golv + klipp(d > 0 ? 'hoger_p' : 'vanster_p', `<path d="M${d > 0 ? 0 : 150} 0 h150 v300 h-150Z"/>`, blek(f)) + klipp(d > 0 ? 'hoger_f' : 'vanster_f', `<path d="M${d > 0 ? 150 : 0} 0 h150 v300 h-150Z"/>`, f); };

// ---- a hoop on the floor, a ball and the way it went
const yta = fl('M10 190 H290 V272 Q290 288 274 288 H26 Q10 288 10 272Z', F.gradde) + st('M10 190 H290', INK, 6);
const RX = 46, RY = 84, CY = 152, helring = el(150, CY, RX, RY, 'none', 27) + `<ellipse cx="150" cy="${CY}" rx="${RX}" ry="${RY}" fill="none" stroke="${F.sjo}" stroke-width="14"/>`;
const bakre = `M150 ${CY - RY} A${RX} ${RY} 0 0 1 150 ${CY + RY}`, bortre = st(bakre, INK, 27).replace('stroke-linecap="round"', 'stroke-linecap="butt"') + st(bakre, F.sjo, 14);   // the half the ball has gone behind
const spar = (l) => l.map(([x, y]) => ci(x, y, 7, F.rav, 0)).join('');
const varv = (a) => [150 + 112 * Math.cos(a * Math.PI / 180), 232 + 36 * Math.sin(a * Math.PI / 180)];

// ---- two pieces of a puzzle, each in a hand
const bit = (x, y, L, sidor, c) => { const h = L / 2, P = (i, a, b) => { const [u, v] = [a - h, -h - b]; return [[u, v], [-v, u], [-u, -v], [v, -u]][i].map((q) => q.toFixed(1)).join(' '); }; // as in 8-saker
  return at(x, y, 1, sh(`M${P(0, 0, 0)} ` + sidor.map((t, i) => (t ? `L${P(i, L * .38, 0)} C${P(i, L * .44, t * L * .1)} ${P(i, L * .3, t * L * .1)} ${P(i, L * .34, t * L * .2)} C${P(i, L * .38, t * L * .3)} ${P(i, L * .62, t * L * .3)} ${P(i, L * .66, t * L * .2)} C${P(i, L * .7, t * L * .1)} ${P(i, L * .56, t * L * .1)} ${P(i, L * .62, 0)} ` : '') + `L${P(i, L, 0)}`).join(' ') + 'Z', c)); };
const bitar = (g) => (p) => bit(150 + 52 + g, 116, 104, [0, 0, 0, -1], F.sjo) + bit(150 - 52 - g, 116, 104, [0, 1, 0, 0], F.rod) + [-1, 1].map((d) => ror(`M${150 + d * (70 + g)} 320 L${150 + d * (66 + g)} 216`, p.shirt, 32) + at(150 + d * (66 + g), 188, 1.35, nh(p, 0, 0, 0, -d))).join('');

// ---- the queue at the ice cream stand
const kon = (vem) => (p) => { const a = van(p), b = Object.values(BARN).find((c) => c !== p && c !== a && !tofs(c) && c.har !== p.har && c.har !== a.har) || BARN.omar, x = [38, 98, 160];
  const k = (q, cx) => at(cx - 111, 272 * .26, .74, figur(q, { hs: tofs(q) ? .62 : .7, huvud: [150, 124], blick: 8, tar: [1, 1] })), kvar = [0, 1, 2].filter((i) => i !== vem);
  return golv + rr(214, 150, 74, 128, 4, F.gradde) + rr(224, 162, 64, 52, 4, F.is, 7) + rr(204, 210, 86, 16, 6, F.tra, 7) + st('M232 240 V276 M252 240 V276 M272 240 V276', F.ros, 7) + sh('M206 112 H288 V150 q-10 14 -20.5 0 q-10 14 -20.5 0 q-10 14 -20.5 0 q-10 14 -20.5 0Z', F.rod) + st('M226.500 114 V150 M247 114 V150 M267.500 114 V150', VIT, 8) + glassen(247, 58, .92)
    + blek(kvar.map((i, n) => k([a, b][n], x[i])).join('')) + k(p, x[vem]); };

const alla = {
  vass_kniv: (p) => at(92, 150, 1, sh('M-22 30 V-104 Q-20 -140 -8 -140 Q34 -104 36 30Z', F.stal) + st('M22 -78 Q28 -40 28 14', VIT, 9) + rr(-22, 28, 40, 108, 16, F.rod) + ci(-2, 58, 4.500, INK, 0) + ci(-2, 104, 4.500, INK, 0), -6) + st('M124 62 L142 50 M138 98 L158 90 M144 134 L164 132 M146 168 L166 172', INK, 7) + glimt(122, 26, .85)
    + ror('M226 330 V276', p.shirt, 44) + ror('M226 236 V128', p.skin, 34) + sh('M184 222 Q184 200 206 204 H256 Q272 206 270 226 V250 Q268 276 244 276 H210 Q186 274 184 250Z', p.skin) + st('M184 236 Q204 226 222 238 Q232 250 218 256 M250 222 V240 M234 220 V232', INK, 6) + rr(196, 128, 60, 34, 7, F.ljus, 7) + rr(213, 128, 26, 34, 2, F.gradde, 5) + ci(226, 145, 6, F.rod, 0),
  spetsig: (p) => blek(penna(232, true)) + penna(110) + ror('M110 -30 V18', p.shirt, 38) + at(110, 36, 1.5, pek(p, 0, 0, 90, 38)) + K.fart('M74 84 L58 72 M146 84 L162 72 M68 110 H50 M152 110 H170'),
  rak, bojd,
  djup: (p) => blek(grunt(p)) + djupt(p), grund: (p) => blek(djupt(p)) + grunt(p),
  bred_matt: blek(pensel(48, 36)) + pensel(190, 176),
  klibbig: (p) => honungen + segt(['M52 128 C46 176 60 206 48 246', 'M98 144 C92 190 104 210 96 246', 'M134 144 C140 186 128 214 138 246', 'M168 130 C178 176 164 208 178 246']) + ror('M116 -40 V0', p.shirt, 40) + at(116, 14, 1.12, K.oppenhand(p, 1, false) + st('M-28 -78 L-32 -98 M-9 -90 L-10 -112 M11 -90 L12 -110 M30 -76 L34 -92', INK, 33) + st('M-28 -78 L-32 -98 M-9 -90 L-10 -112 M11 -90 L12 -110 M30 -76 L34 -92', F.sol, 19), 180)
    + at(250, 214, .82, rr(-36, -46, 72, 86, 14, F.orange) + rr(-40, -66, 80, 24, 9, F.sol) + [[-11, -8], [11, -8], [0, 11]].map(([x, y]) => sh([0, 1, 2, 3, 4, 5].map((i) => [+(x + 12 * Math.sin(i * Math.PI / 3)).toFixed(1), +(y + 12 * Math.cos(i * Math.PI / 3)).toFixed(1)]).map((q, i) => (i ? 'L' : 'M') + q.join(' ')).join(' ') + 'Z', F.sol, 6)).join('')),
  len: (p) => at(8, 0, .96, blek(mur(p)) + siden(p)),
  skrovlig: (p) => at(8, 0, .96, blek(siden(p)) + mur(p)),
  blank: blek(kula(222, 212, 66) + [[190, 190], [214, 168], [244, 180], [260, 212], [232, 214], [204, 222], [188, 238], [222, 250], [252, 244]].map(([x, y]) => ci(x, y, 4, INK, 0)).join('')) + kula(114, 154, 100) + fl('M44 128 Q56 88 92 76 L98 104 Q78 114 70 138Z M106 72 Q118 70 130 72 L128 101 Q118 99 110 101Z', VIT) + st('M186 190 Q172 216 146 228', F.rosa, 11) + glimt(212, 48, 1.35) + glimt(36, 42, .95),
  genomskinlig: (p) => golv + blek(skiva(p, 76, false)) + skiva(p, 224, true),
  upp_och_ner: (() => { const h = rr(26, -214, 22, 50, 4, F.tra) + rr(-50, -146, 100, 146, 5, F.gradde) + sh('M-68 -140 L0 -226 L68 -140Z', F.rod) + rr(-19, -66, 38, 64, 4, F.sjo) + ci(9, -32, 4, F.sol, 4) + K.fonster(-18, -122, 36, 34); return golv + blek(at(222, 276, 1, h)) + at(78, 50, 1, h, 180); })(),
  bak_och_fram: (p) => { const T = tofs(p), x = T ? 100 : 94, s = 1.06, c = inte(p, F.sjo, F.rod), q = { ...p, shirt: c }, star = (a, b, r) => sh([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const v = i * Math.PI / 5 - Math.PI / 2, k = i % 2 ? r * .5 : r; return `${i ? 'L' : 'M'}${(a + Math.cos(v) * k).toFixed(1)} ${(b + Math.sin(v) * k).toFixed(1)}`; }).join(' ') + 'Z', F.sol, 5);
    return blek(barn(q, 244, .7, () => ({ hs: T ? .7 : .84, face: 'glad', blick: -6 })) + star(244, 222, 15)) + st('M206 48 Q240 12 270 50 M250 46 L271 53 L280 32', INK, 21) + st('M206 48 Q240 12 270 50 M250 46 L271 53 L280 32', F.sol, 9)
      + golv + at(x - 150 * s, 272 - 272 * s, s, figur(q, { hs: T ? .82 : .96, face: 'ingen', v: null, h: null, pa: arm(q, [123, 182], [94, 208], [96, 238]) + arm(q, [177, 182], [206, 208], [204, 238]) + st('M150 222 V240', INK, 5) + st('M142 228 H158 M142 236 H158', INK, 4) + sh('M108 170 Q150 156 192 170 Q200 200 176 216 Q150 232 124 216 Q100 200 108 170Z', c, 7) + sh('M119 172 Q150 162 181 172 Q182 194 150 206 Q118 194 119 172Z', c === F.sjo ? F.natt : MUN, 6) + rr(136, 164, 28, 30, 3, VIT, 5) + st('M143 178 H157 M143 186 H153', F.rod, 4),
        framfor: at(150, 104, T ? .82 : .96, [-25, 25].map((k) => el(k, 9, 9.5, 11, INK, 0) + ci(k - 1, 13, 3.4, VIT, 0)).join('') + st('M-38 -10 L-15 -18 M14 -22 Q26 -30 38 -20 M-10 36 Q2 28 14 34', INK, 6.5)) })); },
  ut_och_in: stor(214, 100, .52, at(-150, -150, 1, blek(ratvand))) + stor(100, 180, .74, at(-150, -150, 1, avigvand)),
  hoger: sida(1), vanster: sida(-1),
  i_mitten: (p) => { const a = van(p), b = Object.values(BARN).find((c) => c !== p && c !== a && !tofs(c) && c.har !== a.har) || BARN.omar; return golv + blek(barn(a, 52, .72, () => ({ hs: .88 })) + barn(b, 248, .72, () => ({ hs: .88 }))) + barn(p, 150, .72, () => ({ hs: .88, face: 'skrattar' })); },
  over: yta + helring + spar([[26, 236], [31, 204], [39, 172], [50, 140], [64, 109], [82, 79], [104, 52], [131, 34], [161, 31], [190, 43], [213, 65], [231, 93], [244, 123], [252, 154], [257, 184]]) + K.boll(260, 228, 30),
  genom: yta + helring + spar([[120, CY], [144, CY], [168, CY], [192, CY], [214, CY]]) + bortre + spar([[24, CY], [48, CY], [72, CY], [96, CY], [120, CY]]) + K.boll(256, CY, 32),
  runt_om: yta + spar([195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345].map(varv)) + helring + spar([0, 62, 76, 90, 104, 118, 132, 147, 163, 179].map(varv)) + K.boll(...varv(34), 30),
  ihop: bitar(0), isar: bitar(38),
  forst_i_kon: kon(2), sist_i_kon: kon(0),
};

// Everything inside its surface: [how far to the right, scale]
const plats = { bak_och_fram: [0, .97], ut_och_in: [4, .96], hoger: [0, .96], vanster: [0, .96], i_mitten: [0, .95], forst_i_kon: [7, .95], sist_i_kon: [7, .95] };
export const B = Object.fromEntries(Object.entries(alla).map(([id, b]) => { if (!plats[id]) return [id, b]; const [x, s] = plats[id], i = (v) => at(x + 150 * (1 - s), 150 * (1 - s), s, v); return [id, typeof b === 'function' ? (p) => i(b(p)) : i(b)]; }));
