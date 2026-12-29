// What animals do, once more: the pets, the farm, the forest and the zoo – the animal of the bank, caught in the middle of what it does.
// The action is as large as the animal. 238-djurgor4 borrows the helpers here.
import * as K from './kit.mjs';
import { kupa } from './delar.mjs';
import { hel, lem, oga, ogon, rosig, kind, le, glad, nos, SKALLE, djur, slang, rund, gras, lov } from './54-djur3.mjs';
import { B as D54 } from './54-djur3.mjs';
import { B as D7 } from './7-djur.mjs';
import { B as D30 } from './30-djur2.mjs';
import { zoom } from './166-djurkropp.mjs';
import { tavla, blund, gap, prick, kula, streck } from './207-djurgor1.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, golv } = K, VIT = '#fff', MUN = '#8c2f2a', golvet = golv(282);

// ---- helpers
// The inside of the last group placed at "x y" in a finished drawing (a head of the bank), and what stands before that group.
export const del = (s, plats) => { const i = s.lastIndexOf(`<g transform="translate(${plats})`), a = s.indexOf('>', i) + 1, r = /<g\b|<\/g>/g; r.lastIndex = a; let n = 1, m; while (n && (m = r.exec(s))) n += m[0] === '</g>' ? -1 : 1; return s.slice(a, m.index); };
export const fore = (s, plats) => { const i = s.lastIndexOf(`<g transform="translate(${plats})`), d = s.slice(0, i); return d.replace(/^<g[^>]*>/, ''); };
export const hov = (p, c = INK, l = 16) => { const [a, b] = p.slice(-2), v = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, r = b[2] + 3; return at(b[0], b[1], 1, sh(`M${-l * .6} ${-r} H${l * .5} Q${l * .8} 0 ${l * .5} ${r} H${-l * .6}Z`, c, 5), v); }; // the hoof at the end of a leg of slang
export const moln = (l, c = F.ljus) => l.map(([x, y, s]) => K.moln(x, y, s, c)).join('');                                                                     // dust behind a runner
export const himmel = (c = F.is) => fl('M0 0 H300 V300 H0Z', c);
export const mark = (y, c, b = 10) => fl(`M-4 ${y} Q80 ${y - b} 150 ${y} T304 ${y - 2} V304 H-4Z`, c) + st(`M-4 ${y} Q80 ${y - b} 150 ${y} T304 ${y - 2}`, INK, 7);
export const vag = (x, y, c = F.is, n = 2) => st(`M${x} ${y} ` + 'q12 -11 24 0 '.repeat(n), c, 6);
export const stra = (l) => l.map(([x, y, h, b, c = F.blad]) => sh(`M${x - 9} ${y} Q${x - 4 + b * .3} ${y - h * .6} ${x + b} ${y - h} Q${x + 10 + b * .2} ${y - h * .5} ${x + 9} ${y}Z`, c, 6)).join(''); // tall blades of grass

// ---- the dog
const TOFS = 'M-24 -56 Q-14 -80 8 -88 Q6 -76 12 -72 Q20 -78 28 -76 Q22 -66 26 -54 Q0 -44 -24 -56Z', HUNDORON = sh('M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z M46 -52 C84 -66 106 -28 98 18 C94 42 70 40 66 16 C64 -10 58 -26 46 -52Z', F.bark);
const hundansikte = (i, tofs = sh(TOFS, F.tra), oron = HUNDORON) => tofs + sh(SKALLE, F.tra) + el(0, 32, 38, 26, F.gradde, 0) + i + at(0, 18, 1.35, nos(0, 0)) + oron;
const HUNDSKALLE = 'M-58 8 C-64 -40 -32 -64 4 -60 C28 -58 42 -46 50 -30 L92 -30 Q112 -26 108 -4 Q104 10 88 10 L46 14 Q34 20 34 36 C14 58 -50 54 -58 8Z', hundoron = sh('M-26 -46 C-60 -50 -78 -8 -66 28 C-54 42 -34 32 -30 10 C-26 -8 -16 -28 -26 -46Z', F.bark);
const hundP = (mun) => mun + sh(HUNDSKALLE, F.tra) + fl('M56 -10 L96 -8 Q104 -6 100 2 Q96 6 86 6 L50 10Z', F.gradde) + hundoron + el(104, -24, 13, 10, INK, 0) + oga(20, -22);
const halsband = (d) => st(d, INK, 25) + st(d, F.rod, 11);
const spring = (c, svans, h, m = '') => svans + hel(c, slang([[88, 176, 22], [80, 212, 13], [50, 230, 10]]), rund(48, 231, 11), slang([[196, 176, 17], [244, 192, 12], [276, 214, 10]]), rund(277, 215, 11))
  + hel(c, slang([[78, 164, 30], [128, 156, 30], [186, 160, 34]]), rund(78, 164, 30), rund(188, 160, 34), slang([[84, 176, 26], [98, 214, 15], [66, 246, 11]]), rund(65, 247, 12), slang([[186, 176, 21], [222, 214, 13], [250, 242, 11]]), rund(251, 243, 12)) + m + at(214, 116, 1, h);

const flinga = (x, y, r) => at(x, y, 1, sh('M-14 8 L-6 -12 L6 -4 L15 -8 L10 12Z', F.gradde, 6), r);
const vingen = sh('M96 152 C78 132 44 130 22 100 C10 134 28 178 84 190Z', F.orange);
const kycklingen_klacks = vingen + K.spegla(vingen) + sh('M150 62 C206 62 230 104 228 150 V214 H72 V150 C70 104 94 62 150 62Z', F.sol) + ogon(150, 122, 32, 1.1) + kind(150, 148, 52) + sh('M128 138 Q150 118 172 138 L150 146Z', F.rav, 7) + sh('M134 146 Q150 140 166 146 Q162 162 150 164 Q138 162 134 146Z', F.rav, 7)
  + at(156, 72, 1, sh('M-74 12 C-70 -34 -36 -60 0 -60 C36 -60 70 -34 74 12 L50 -10 L26 14 L0 -10 L-26 14 L-50 -10Z', F.gradde), 9)
  + sh('M46 184 L74 160 L98 190 L124 164 L150 194 L176 164 L202 190 L226 160 L254 184 C258 242 214 286 150 286 C86 286 42 242 46 184Z', F.gradde) + st('M104 222 L120 236 L112 252 M196 214 L186 228', INK, 6) + flinga(42, 66, -10) + flinga(262, 84, 40) + streck('M66 34 L54 20 M246 40 L260 26');

const skum = (l) => kula(l, VIT, 14) + kula(l.map(([x, y, r]) => [x, y, r - 1]), VIT, 0);
const hunden_badar = ror('M70 262 L60 280 M230 262 L240 280', F.gra, 12) + hel(F.tra, 'M84 200 C84 150 112 138 150 138 C188 138 216 150 216 200Z') + at(150, 110, .98, hundansikte(ogon(0, 0) + kind(0, 26, 56) + sh('M-20 36 H20 Q18 60 0 60 Q-18 60 -20 36Z', MUN, 5) + fl('M-11 55 Q0 42 11 55 Q0 60 -11 55Z', F.ros), '')) + skum([[112, 50, 17], [138, 38, 21], [168, 40, 19], [190, 54, 14], [152, 56, 16]])
  + sh('M28 194 H272 C270 246 246 268 208 268 H92 C54 268 30 246 28 194Z', F.sjo) + rr(12, 178, 276, 26, 13, VIT) + skum([[36, 172, 17], [62, 164, 14], [246, 166, 17], [270, 174, 13]]) + hel(F.tra, rund(102, 186, 17), rund(198, 186, 17)) + st('M96 190 V198 M108 190 V198 M192 190 V198 M204 190 V198', INK, 5)
  + kula([[34, 104, 15], [58, 66, 9], [262, 108, 11], [244, 60, 14]], F.is, 6) + st('M60 224 Q62 240 72 250', VIT, 7);

export const grasplan = (y) => sh(`M8 ${y} Q80 ${y - 8} 150 ${y - 2} T292 ${y - 4} V272 Q292 286 278 286 H22 Q8 286 8 272Z`, F.blad);
const hunden_hamtar_bollen = grasplan(246) + gras([[40, 272], [140, 278], [238, 274]]) + streck('M10 124 H36 M6 152 H26 M14 180 H34')
  + at(12, 22, .87, spring(F.tra, ror('M58 158 C30 146 18 122 26 96', F.tra, 16), at(-8, -14, 1, hundP(gap('M20 10 L92 0 L76 58 L16 46Z') + ci(78, 28, 32, F.rod) + st('M54 20 Q76 40 104 22', VIT, 6) + sh('M6 34 Q30 52 58 58 Q74 64 64 76 Q38 80 0 60Z', F.tra))), fl('M50 166 C52 146 74 136 104 134 C114 150 98 176 76 182 C62 186 52 178 50 166Z', F.bark) + halsband('M160 146 Q192 180 228 164')));

const hunden_tigger = (p) => golvet + ror('M62 252 C26 254 12 228 22 204', F.tra, 16) + ror('M118 164 C146 166 158 176 160 196', F.tra, 17) + hel(F.tra, slang([[88, 234, 40], [96, 190, 40], [110, 146, 34]]), rund(88, 234, 40), lem(84, 240, 66, 276)) + st('M70 250 C62 214 104 204 118 228 C124 242 118 254 112 262 M138 268 V275', INK, 7) + fl('M124 144 C136 166 138 194 132 216 C116 208 110 176 116 150Z', F.gradde)
  + ror('M112 166 C138 174 146 186 144 206', F.tra, 17) + st('M88 134 Q112 158 142 142', INK, 24) + st('M88 134 Q112 158 142 142', F.rod, 11) + at(112, 92, .96, hundP(gap('M20 10 L92 2 L84 36 L16 42Z') + sh('M34 42 C40 24 64 22 82 36 C92 44 94 56 90 66 Q78 70 74 56 L38 54Z', F.ros, 6) + sh('M6 32 Q34 46 66 44 Q78 50 68 60 Q38 72 0 58Z', F.tra)), -24)
  + ror('M326 6 L292 52', p.shirt, 32) + ror('M246 66 C226 84 224 112 238 134', F.rav, 24) + st('M233 90 L246 96 M231 110 L244 112', '#8c2f2a', 6) + kupa(p, 292, 40, .72, -118, -1);

export const blott = (l) => l.map(([x, y, s = 1]) => K.droppe(x, y, s)).join('');
const hunden_ar_blot = sh('M10 270 C10 252 60 250 80 256 C110 244 190 246 214 254 C262 248 292 256 290 272 C288 290 220 290 150 290 C70 290 12 290 10 270Z', F.sjo) + st('M40 272 H78 M206 276 H250', F.is, 6)
  + at(4, 4, .96, djur(F.tra, { bak: ror('M50 166 C26 176 18 200 20 226', F.tra, 14), kropp: 'M42 180 C40 140 72 126 120 128 C168 130 214 138 216 182 C218 206 212 220 200 226 L190 246 L176 230 L160 250 L146 232 L128 252 L112 232 L94 250 L80 230 L62 242 L54 220 C46 212 42 200 42 180Z', monster: fl('M44 172 C46 140 68 129 100 128 C108 150 92 176 70 184 C56 188 46 184 44 172Z', F.bark) + halsband('M144 160 Q184 190 226 164'),
    h: hundansikte(ogon(0, 6) + kind(0, 28, 56) + st('M-13 44 Q0 36 13 44', INK, 6), '', sh('M-46 -52 C-80 -62 -100 -26 -98 22 L-92 54 L-82 40 L-74 50 L-66 18 C-64 -10 -58 -26 -46 -52Z M46 -52 C80 -62 100 -26 98 22 L92 54 L82 40 L74 50 L66 18 C64 -10 58 -26 46 -52Z', F.bark) + sh('M-40 -54 Q0 -78 40 -54 L34 -14 L20 -32 L10 -6 L-4 -32 L-18 -8 L-24 -34 L-38 -18Z', F.tra, 7)) }))
  + blott([[92, 158, 1.1], [124, 194, 1], [68, 214, .9], [118, 262, 1], [280, 170, 1.15], [94, 98, 1.15], [268, 40, 1], [112, 40, 1], [24, 132, 1.1], [44, 90, .9], [238, 226, 1.2], [270, 214, .9]]);

// ---- the cat
const KATTORON = sh('M-70 -8 L-66 -84 Q-62 -92 -54 -86 L-14 -56Z M70 -8 L66 -84 Q62 -92 54 -86 L14 -56Z', F.gra) + fl('M-58 -40 L-55 -70 L-36 -55Z M58 -40 L55 -70 L36 -55Z', F.rosa);
const kattansikte = (i) => KATTORON + sh(SKALLE, F.gra) + fl('M0 12 C20 10 44 20 42 36 C40 54 20 58 0 58 C-20 58 -40 54 -42 36 C-44 20 -20 10 0 12Z', VIT) + i + nos(0, 22, F.ros) + st('M-54 34 L-92 28 M-54 44 L-90 50 M54 34 L92 28 M54 44 L90 50', INK, 5);
const katten_sover = K.mane(52, 58, 1) + prick([[110, 34], [152, 62], [214, 30], [266, 74]], F.sol, 6) + el(150, 242, 140, 44, F.rod) + el(150, 226, 120, 32, F.rosa)
  + sh('M40 206 C34 150 86 108 152 108 C226 108 270 150 264 204 C260 244 208 254 150 254 C90 254 46 244 40 206Z', F.gra) + st('M176 114 L172 130 M206 122 L198 138', F.natt, 7) + st('M206 176 C240 186 246 212 232 236', INK, 7) + ror('M250 210 C236 252 176 262 114 250', F.gra, 21)
  + at(110, 184, .9, kattansikte(blund(-30, 0, 14) + blund(30, 0, 14) + kind(0, 22, 58) + le(0, 32, 14)), -10);

const kattsitt = hel(F.gra, 'M58 236 C54 190 84 160 116 150 L172 160 C182 190 178 220 172 270 H74 Q58 266 58 236Z', lem(140, 200, 36, 270)) + st('M138 264 V224 M158 262 V270', INK, 6) + st('M76 232 C80 206 110 204 120 224 C126 242 118 256 110 264', INK, 7);
const garn = (x, y, r, trad) => st(trad, INK, 15) + st(trad, F.rod, 6) + ci(x, y, r, F.rod) + st(`M${x - r * .8} ${y - r * .3} Q${x} ${y - r * .5} ${x + r * .4} ${y + r * .85} M${x - r * .45} ${y - r * .75} Q${x + r * .5} ${y - r * .4} ${x + r * .8} ${y + r * .4} M${x - r * .9} ${y + r * .3} Q${x - r * .3} ${y + r * .1} ${x - r * .1} ${y + r * .9} M${x} ${y - r * .92} Q${x + r * .7} ${y - r * .6} ${x + r * .92} ${y}`, INK, 6);
const katten_leker_med_garn = golvet + at(-22, 6, 1, ror('M74 258 C24 264 14 220 34 196 C48 178 44 158 30 156', F.gra, 16) + kattsitt)
  + garn(226, 220, 58, 'M190 262 C150 292 120 262 86 274 C60 284 36 270 20 276') + hel(F.gra, slang([[140, 190, 19], [176, 172, 17], [206, 164, 16]]), rund(210, 164, 18)) + fl(rund(138, 192, 17), F.gra) + st('M214 154 L224 158 M212 164 H224', INK, 5) + at(112, 104, 1, kattansikte(ogon(6, 2) + kind(0, 22, 58) + sh('M-12 33 H14 Q12 48 1 48 Q-10 48 -12 33Z', MUN, 5)), 4) + streck('M250 134 Q270 142 280 160 M264 110 Q288 122 296 142');

const katten_stracker_pa_sig = golvet + ror('M56 122 C24 104 20 66 46 48 C62 38 66 16 48 14', F.gra, 16) + hel(F.gra, lem(98, 150, 28, 276), slang([[196, 224, 18], [244, 246, 14], [268, 262, 12]]), rund(268, 262, 13)) + hel(F.gra, slang([[82, 128, 42], [120, 150, 38], [160, 190, 34], [184, 222, 30]]), rund(82, 128, 42), rund(184, 222, 30), slang([[72, 140, 32], [56, 204, 18], [66, 262, 14]]), lem(50, 236, 34, 278), slang([[176, 230, 22], [214, 258, 15], [246, 264, 14]]), rund(250, 263, 15)) + st('M64 270 V277 M254 258 V268', INK, 5) + st('M92 92 L88 110 M118 104 L110 122 M142 126 L130 140', F.natt, 7)
  + at(206, 164, .84, kattansikte(blund(-30, 0, 15) + blund(30, 0, 15) + kind(0, 24, 58) + sh('M-15 34 H15 Q13 56 0 56 Q-13 56 -15 34Z', MUN, 5)), -4);

// ---- the rabbit and the hamster
const kaninansikte = del(D7.kanin, '178 140');
const kaninen_ater_morot = golvet + ci(70, 246, 21, VIT) + hel(F.ljus, 'M78 236 C76 188 106 168 150 168 C194 168 224 188 222 236 C222 266 196 274 150 274 C104 274 78 266 78 236Z') + el(150, 236, 42, 34, F.gradde, 0) + el(104, 272, 34, 13, F.ljus) + el(196, 272, 34, 13, F.ljus)
  + at(144, 142, 1, kaninansikte.replace(/<path d="M-8 42[^>]*>/, '').replace(/<path d="M-15 36[^>]*>/, sh('M-14 36 H16 Q16 54 2 56 Q-12 54 -14 36Z', MUN, 5) + sh('M-8 36 H8 V46 Q0 50 -8 46Z', VIT, 4)))
  + at(246, 236, 1, [-24, 0, 24].map((v) => at(0, -4, 1, sh('M0 0 C-14 -14 -12 -36 0 -48 C12 -36 14 -14 0 0Z', F.tall, 6), v)).join('') + sh('M-27 2 C-20 -11 20 -11 27 2 C27 36 20 66 15 92 L7 85 L1 94 L-6 85 L-14 92 C-20 66 -28 34 -27 2Z', F.orange) + st('M-24 26 H-8 M23 38 H8 M-18 58 H-4', INK, 6), 112) + hel(F.ljus, slang([[96, 208, 15], [124, 244, 13], [174, 238, 12]]), rund(180, 236, 14)) + hel(F.ljus, slang([[206, 180, 13], [226, 186, 13], [222, 200, 13]]), rund(220, 203, 14));

const kaninora = (x, y, r) => at(x, y, 1, sh('M-13 4 C-24 -30 -18 -76 0 -80 C18 -76 24 -30 13 4Z', F.ljus) + fl('M-5 -8 C-11 -34 -8 -62 0 -66 C8 -62 11 -34 5 -8Z', F.rosa), r);
const kaninen_graver_en_hala = sh('M8 178 H142 C146 236 172 272 216 272 C262 272 282 232 282 178 H292 V276 Q292 292 276 292 H24 Q8 292 8 276Z', F.bark) + fl('M12 182 H138 L140 193 H12Z', F.blad) + st('M8 178 H142 M282 178 H292', INK, 8) + prick([[40, 222], [84, 256], [124, 226], [56, 274], [150, 278]], F.brun, 7)
  + sh('M10 178 Q14 146 36 146 Q58 150 64 178Z', F.brun) + ci(66, 58, 21, VIT) + hel(F.ljus, slang([[190, 176, 16], [212, 226, 12], [240, 250, 10]]), rund(241, 251, 11)) + kaninora(196, 164, 4)
  + hel(F.ljus, slang([[106, 96, 42], [144, 118, 40], [182, 158, 32], [196, 176, 28]]), rund(106, 96, 42), slang([[100, 112, 32], [84, 146, 16], [92, 166, 11]]), rund(84, 164, 11), slang([[172, 176, 17], [178, 220, 12], [202, 250, 10]]), rund(203, 251, 11)) + st('M84 122 C80 90 118 82 132 106 C138 122 130 138 120 146', INK, 7) + el(106, 164, 30, 12, F.ljus)
  + at(216, 196, .94, kaninora(-8, -30, -14) + sh('M-42 0 C-44 -36 -10 -48 18 -36 C44 -26 62 -6 62 12 C62 32 36 40 10 38 C-22 38 -42 26 -42 0Z', F.ljus) + fl('M58 6 C60 26 38 35 20 35 C22 18 38 6 58 6Z', F.gradde) + ci(60, 4, 7, F.ros, 5) + st('M56 18 Q46 26 38 20', INK, 5) + oga(18, -8) + rosig(6, 14), 42)
  + kula([[42, 124, 9], [16, 118, 8], [30, 94, 8], [12, 76, 7], [24, 48, 9], [12, 22, 6], [44, 20, 7]], F.brun, 6) + streck('M226 262 L230 250 M256 258 L254 244', VIT);

const hjulet = (cx, cy, r) => ci(cx, cy, r, 'none', 26) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${F.sjo}" stroke-width="12"/>` + Array.from({ length: 24 }, (_, i) => { const v = i * Math.PI / 12, c = Math.cos(v), s = Math.sin(v); return `M${(cx + c * (r - 7)).toFixed(1)} ${(cy + s * (r - 7)).toFixed(1)} L${(cx + c * (r + 7)).toFixed(1)} ${(cy + s * (r + 7)).toFixed(1)}`; }).map((d) => st(d, INK, 5)).join('');
const hamstern_springer_i_hjulet = golv(288, 30, 270) + ror('M150 146 L66 284 M150 146 L234 284', F.gra, 10) + ci(150, 142, 118, F.gradde, 0) + st('M150 142 V30 M150 142 L46 104 M150 142 L254 104', F.stal, 8) + hjulet(150, 142, 118)
  + at(-6, -8, 1, hel(F.rosa, slang([[104, 196, 11], [78, 218, 9], [54, 218, 7]]), rund(54, 218, 8), slang([[204, 194, 11], [234, 208, 8], [252, 204, 7]]), rund(253, 203, 8)) + hel(F.rosa, slang([[122, 200, 13], [108, 226, 10], [82, 238, 7]]), rund(82, 238, 8), slang([[186, 200, 13], [206, 224, 9], [230, 230, 7]]), rund(231, 230, 8)) + sh('M66 176 C60 124 104 104 152 108 C204 108 240 132 244 166 C246 196 218 208 160 210 C100 212 70 204 66 176Z', F.orange) + fl('M96 198 C130 184 190 182 238 176 C232 198 206 204 160 205 C128 206 108 204 96 198Z', F.gradde) + ci(66, 170, 8, F.rosa, 6)
    + ci(188, 112, 13, F.orange, 7) + ci(156, 106, 18, F.orange, 7) + ci(156, 106, 8, F.ros, 0) + oga(204, 148, 1.1) + rosig(196, 176) + ci(246, 160, 8, F.ros, 5) + st('M232 182 Q222 190 212 184', INK, 6) + st('M222 166 L250 178 M218 174 L240 190', INK, 4.5))
  + streck('M8 118 Q12 78 40 48 M292 118 Q288 78 260 48 M84 74 Q104 58 126 54');

// ---- the farm
const hastben = (p) => hel(F.bark, slang(p)) + hov(p, INK, 17);
const galopphuvud = D7.hast.slice(D7.hast.lastIndexOf('<path d="M206 44'), D7.hast.lastIndexOf('<path d="M196 30'));
export const HASTKROPP = 'M44 162 C46 130 80 122 116 128 C148 132 164 112 184 82 L228 106 C214 128 232 150 220 180 C204 206 160 196 124 196 C84 204 48 196 44 162Z';
const HASTMAN = sh('M214 40 C190 26 158 34 136 22 C138 38 146 46 154 50 C140 54 124 50 112 44 C116 62 128 72 140 74 C128 82 114 82 104 78 C112 98 134 106 152 104 C142 114 132 118 122 118 C140 134 166 132 180 116 C194 100 194 80 206 70 C216 62 226 56 232 50 Q224 42 214 40Z', F.brun);
const hasten_hoppar = grasplan(266) + ror('M104 206 V270 M204 206 V270', VIT, 12) + ror('M88 222 H220', F.rod, 10) + st('M110 222 H128 M146 222 H164 M182 222 H200', VIT, 10) + ror('M88 252 H220', F.rod, 10) + st('M110 252 H128 M146 252 H164 M182 252 H200', VIT, 10)
  + at(24, 36, .81, ror('M56 150 C36 128 18 136 0 118', F.brun, 22) + hastben([[74, 176, 22], [34, 190, 14], [4, 200, 10], [-16, 218, 9]]) + hastben([[204, 172, 18], [252, 166, 13], [256, 196, 10], [240, 212, 9]]) + hel(F.bark, HASTKROPP, slang([[196, 178, 21], [234, 190, 15]]), slang([[80, 172, 27], [48, 200, 17]]))
    + hel(F.bark, slang([[210, 184, 17], [236, 194, 14], [230, 222, 10], [212, 234, 9]]), slang([[72, 186, 23], [44, 206, 15], [14, 224, 11], [-6, 242, 10]])) + hov([[230, 222, 10], [212, 234, 9]], INK, 17) + hov([[14, 224, 11], [-6, 242, 10]], INK, 17) + fl(rund(200, 176, 18) + ' ' + rund(80, 172, 22), F.bark) + at(20, 16, 1, galopphuvud) + HASTMAN, -13);

const hastS = sh('M-20 -44 L-26 -80 Q-6 -76 2 -48Z', F.bark) + sh('M-54 8 C-62 -32 -34 -56 0 -52 C36 -46 74 -20 98 0 C118 18 108 48 86 48 L36 40 C0 62 -46 50 -54 8Z', F.bark) + fl('M74 -14 C92 -2 104 8 106 18 Q108 44 86 44 L66 41 C54 22 58 0 74 -14Z', F.ljus) + st('M74 -17 C58 -2 54 22 66 44', INK, 6) + el(94, 10, 5, 6, INK, 0) + oga(14, -20) + sh('M4 -44 L4 -82 Q24 -74 26 -42Z', F.bark);
const bakat = (p) => 'M' + slang(p).slice(1, -1).split(' L').reverse().join(' L') + 'Z'; // a neck in the same path as the body: drawn the same way round, or the overlap becomes a hole
const hovar = (l, y = 270) => l.map(([x, w]) => `<path d="${lem(x, y - 20, w, y)}" fill="${INK}"/>`).join('');
const hasten_dricker = golvet + el(238, 214, 54, 15, F.sjo) + at(-8, 32, .92, ror('M48 150 C20 158 24 200 20 226', F.brun, 22) + hel(F.bark, lem(92, 180, 30, 268)) + hel(F.bark, lem(150, 180, 30, 268)) + hovar([[92, 30], [150, 30]], 268) + hel(F.bark, 'M40 170 C40 136 72 128 112 130 C156 126 180 124 196 142 C210 168 198 210 164 216 C150 220 138 222 126 222 C74 220 42 212 40 170Z', lem(50, 180, 34, 270), lem(116, 180, 34, 270), bakat([[166, 154, 34], [204, 128, 29], [232, 126, 26]])) + hovar([[50, 34], [116, 34]])
    + at(240, 136, .86, hastS, 58) + sh('M158 118 C176 88 216 74 250 94 C260 104 266 114 264 122 C250 122 240 116 234 108 C234 120 228 126 220 128 C216 116 210 112 202 110 C202 122 196 128 188 130 C186 120 182 114 172 122 C164 128 158 126 158 118Z', F.brun))
  + fl('M194 214 Q238 200 286 214 Q282 228 238 228 Q196 226 194 214Z', F.sjo) + st('M212 214 q10 -9 20 0 M252 216 q9 -9 18 0', F.is, 6) + sh('M176 214 Q238 240 294 214 L288 274 Q286 282 276 282 H200 Q190 282 188 274Z', F.tra) + st('M182 242 Q238 262 290 242', INK, 6) + st('M212 232 L216 276 M262 232 L258 276', F.bark, 6);

const KLIPPA = 'M8 292 L18 244 L30 232 L92 228 L104 186 L116 178 L172 174 L186 128 L198 118 L240 114 L252 66 L292 58 V292Z';
const getben = (p) => hel(F.gradde, slang(p)) + hov(p, F.brun, 18);
const geten_klattrar = sh(KLIPPA, F.gra) + st('M60 250 L84 264 L78 284 M140 200 L160 216 L150 240 L172 256 M214 146 L232 164 L224 190 M262 96 L274 118 M250 220 L262 240 L252 262', INK, 6) + fl('M116 184 L168 180 L166 190 L114 194Z M198 124 L236 120 L234 130 L196 134Z M30 238 L88 234 L86 244 L28 248Z', F.stal)
  + sh('M44 132 C24 122 18 100 26 84 C46 88 58 104 62 122Z', F.gradde) + getben([[86, 162, 16], [96, 190, 11], [92, 214, 9]]) + getben([[146, 116, 15], [176, 124, 11], [200, 106, 9]])
  + hel(F.gradde, slang([[68, 142, 36], [104, 122, 37], [140, 94, 34]]), rund(68, 142, 36), rund(140, 94, 34), slang([[62, 154, 22], [48, 186, 13], [52, 212, 10]]), slang([[140, 112, 18], [140, 140, 12], [146, 160, 10]])) + hov([[48, 186, 13], [52, 214, 10]], F.brun, 18) + hov([[140, 140, 12], [146, 160, 10]], F.brun, 18) + fl('M34 142 C34 116 58 104 84 102 C98 122 88 150 68 166 C48 172 36 162 34 142Z', F.tra)
  + at(156, 78, .76, del(D30.get, '184 114')) + sh('M10 176 L22 168 L30 178 L22 190 L10 188Z', F.gra, 6) + sh('M28 206 L36 200 L42 208 L34 214Z', F.gra, 5) + streck('M14 152 V138 M34 188 V176');

const packe = (x, y, w, h, c) => sh(`M${x + 14} ${y} Q${x + w / 2} ${y - 8} ${x + w - 14} ${y} Q${x + w + 6} ${y + h * .5} ${x + w - 2} ${y + h - 10} Q${x + w / 2} ${y + h + 12} ${x + 2} ${y + h - 10} Q${x - 6} ${y + h * .5} ${x + 14} ${y}Z`, c) + st(`M${x + w * .34} ${y} V${y + h + 1} M${x + w * .7} ${y} V${y + h + 1}`, INK, 15) + st(`M${x + w * .34} ${y + 1} V${y + h} M${x + w * .7} ${y + 1} V${y + h}`, F.ljus, 5);
const asnan_bar = golvet + at(0, 6, .98, fore(D54.asna, '192 134') + packe(36, 72, 98, 66, F.rod) + sh('M52 132 Q92 124 132 134 L134 150 Q92 140 50 150Z', F.sol, 7) + packe(52, 152, 82, 58, F.sjo) + at(192, 134, 1, del(D54.asna, '192 134')));

// ---- warm countries
const kamelhuvud = (o) => sh('M206 56 Q196 34 206 28 Q220 32 222 50Z', F.tra) + sh('M200 74 C198 46 224 42 244 50 C262 56 284 66 286 84 C288 104 268 110 250 104 C238 100 226 106 214 100 C204 94 200 86 200 74Z', F.tra) + sh('M200 66 C198 44 216 38 228 46 Q220 58 208 72Z', F.brun, 6) + fl('M262 64 C276 70 283 78 282 86 C282 100 266 105 254 101 C248 88 252 72 262 64Z', F.ljus) + ci(274, 78, 4, INK, 0) + st('M256 92 Q268 98 279 90', INK, 6) + o;
const kamelen_vilar = tavla('kam3', himmel() + K.solen(54, 58, 24) + mark(156, F.ljus, 26) + mark(216, F.sol, 12),
  at(4, 38, .97, hel(F.tra, slang([[168, 206, 20], [210, 226, 13], [176, 240, 12]])) + ror('M40 190 Q22 200 20 226', F.tra, 7) + hel(F.tra, 'M36 194 C34 162 48 156 56 138 C64 98 98 94 106 130 C110 148 118 148 122 130 C130 94 166 96 172 136 C176 158 192 170 194 196 C194 230 160 238 118 238 C72 238 38 232 36 194Z', slang([[176, 200, 22], [208, 198, 19], [226, 168, 16], [226, 124, 15], [226, 88, 15]]))
    + st('M58 132 Q66 144 76 134 Q86 146 104 132 M124 132 Q134 144 144 134 Q154 146 170 134', INK, 6) + hel(F.tra, slang([[70, 204, 26], [104, 222, 16], [62, 240, 12]]), rund(60, 240, 13)) + hel(F.tra, slang([[156, 210, 20], [196, 224, 14], [152, 242, 12]]), rund(150, 242, 13)) + fl(rund(66, 200, 24) + ' ' + rund(152, 206, 18), F.tra) + at(0, 4, 1, kamelhuvud(blund(238, 68, 12))))) ;

// ---- the forest
const algen_ater_lov = golvet + sh('M228 40 C232 100 230 200 222 282 H276 C270 200 268 100 270 40Z', VIT) + st('M268 98 H252 M232 142 H248 M268 222 H250 M230 250 H244', INK, 8) + sh('M190 10 C166 14 164 46 184 52 C182 72 206 82 218 68 C228 84 252 82 258 68 C272 80 294 68 288 48 C298 32 290 10 272 10 C252 2 210 2 190 10Z', F.blad) + st('M204 36 q10 10 20 0 M246 42 q10 10 20 0', F.tall, 6)
  + at(-14, 38, .88, fore(D30.alg, '172 112') + at(172, 112, 1, del(D30.alg, '172 112').replace(/<path d="M-16 62[^>]*>/, sh('M-22 56 Q0 50 22 56 Q18 76 0 76 Q-18 76 -22 56Z', MUN, 6)))) + ror('M244 176 C216 178 180 190 140 192', F.brun, 7) + lov(228, 178, -70, .95) + lov(204, 184, 100, .9) + lov(196, 184, -80, .8) + lov(168, 192, 80, .95) + lov(142, 192, 160, .95) + lov(140, 192, 110, .85) + lov(146, 194, 50, .8);

const radjurP = ror('M-14 -28 L-30 -66 M-22 -46 L-2 -62', F.ljus, 6) + sh('M-14 -14 C-34 -44 -60 -48 -72 -36 C-68 -14 -44 4 -20 4Z', F.tra) + fl('M-24 -14 C-38 -32 -54 -38 -63 -32 C-58 -18 -42 -6 -26 -4Z', F.rosa) + sh('M-36 0 C-38 -30 -8 -42 16 -32 C40 -20 66 0 76 14 C82 30 68 40 52 36 C28 36 2 40 -16 30 C-28 22 -36 12 -36 0Z', F.tra) + fl('M58 6 C70 12 76 18 74 26 C70 36 56 34 44 32 C44 20 48 10 58 6Z', VIT) + ci(76, 16, 9, INK, 0) + st('M66 32 Q54 26 44 30', INK, 5) + oga(14, -8) + ror('M4 -32 L4 -72 M4 -52 L24 -64', F.ljus, 6);
const radjuret_betar = grasplan(250) + at(-6, -14, 1, fore(D30.radjur, '190 118') + hel(F.tra, slang([[178, 172, 23], [212, 168, 20], [238, 188, 17]])) + fl(rund(176, 173, 25), F.tra)) + at(238, 188, .96, radjurP, 62) + stra([[196, 284, 44, -8], [216, 286, 50, 4, F.tall], [240, 286, 40, -4], [262, 286, 48, 8, F.tall], [280, 284, 40, 4], [40, 284, 40, -6, F.tall], [60, 286, 34, 6]]) + st('M252 258 L238 240 M258 256 L262 236 M264 258 L282 244', F.tall, 7);

const lax = (x, y, r, s = 1) => at(x, y, s, sh('M-58 0 L-90 -26 Q-82 0 -92 24Z', F.ros) + sh('M-8 -26 L8 -44 L26 -24Z', F.ros, 7) + sh('M-64 0 C-40 -30 20 -36 56 -14 Q72 -4 74 4 Q60 22 30 26 C-10 32 -44 20 -64 0Z', F.stal) + fl('M-54 4 C-20 14 30 14 68 6 Q54 20 28 22 C-8 28 -36 18 -54 4Z', F.ros) + st('M30 -20 Q20 2 32 22', INK, 6) + oga(50, -6, .7) + prick([[-20, -10], [0, -14], [-34, -4], [10, -6]], F.gra, 4), r);
const bjornmun = (i, o = '') => ci(-54, -48, 20, F.brun) + ci(54, -48, 20, F.brun) + ci(-54, -48, 8, F.tra, 0) + ci(54, -48, 8, F.tra, 0) + sh(SKALLE, F.brun) + el(0, 30, 36, 26, F.ljus, 6) + (o || ogon(0, -4)) + i + at(0, 20, 1.5, nos(0, 0));
export const plask = (x, y, s = 1) => at(x, y, s, sh('M-44 8 Q-54 -14 -46 -34 Q-32 -24 -24 -8 Q-22 -34 -6 -50 Q4 -34 6 -10 Q18 -30 36 -36 Q42 -14 32 8 Q0 16 -44 8Z', F.is, 7));
const bjornen_fiskar = tavla('fisk3', himmel() + K.gran(270, 106, .6) + K.gran(28, 106, .56) + mark(104, F.blad, 8) + fl('M-4 150 H304 V304 H-4Z', F.sjo) + st('M-4 150 H304', INK, 7),
  hel(F.brun, 'M40 258 C36 170 70 138 118 138 C168 138 196 172 192 258Z') + ror('M66 176 C64 214 96 226 136 214', F.brun, 32) + plask(236, 254, 1) + lax(208, 196, -58, .98) + ror('M170 172 C196 170 206 182 210 194', F.brun, 32) + ci(142, 210, 19, F.brun) + st('M148 198 L160 194 M152 208 L166 206 M148 218 L162 220 M200 206 L198 220 M212 208 V222', INK, 6) + at(114, 98, 1, bjornmun(glad(0, 38, 13), ogon(8, -2))))
  + (() => { const k = 'M8 250 q18 -14 35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0 t35.5 0'; return fl(k + ' V266 Q292 292 266 292 H34 Q8 292 8 266Z', F.sjo) + st(k, INK, 7) + vag(40, 274) + vag(150, 276) + sh('M34 8 H266 Q292 8 292 34 V266 Q292 292 266 292 H34 Q8 292 8 266 V34 Q8 8 34 8Z', 'none'); })() + blott([[222, 108, 1], [262, 126, 1.1]]);

const hexa = (x, y, r) => sh([0, 1, 2, 3, 4, 5].map((i) => { const v = i * Math.PI / 3; return `${i ? 'L' : 'M'}${(x + Math.cos(v) * r).toFixed(1)} ${(y + Math.sin(v) * r).toFixed(1)}`; }).join(' ') + 'Z', F.sol, 5);
const honungsdropp = (x, y) => sh(`M${x - 20} ${y - 4} Q${x} ${y - 20} ${x + 20} ${y - 4} V${y + 10} q-4 12 -9 0 V${y + 26} q-6 14 -12 0 V${y + 10} q-6 9 -10 0 Q${x - 20} ${y + 14} ${x - 20} ${y - 4}Z`, F.sol, 6);
const bjornen_ater_honung = golvet + hel(F.brun, 'M60 232 C58 172 98 146 150 146 C202 146 242 172 240 232 C240 266 204 276 150 276 C96 276 60 266 60 232Z') + sh('M36 268 C24 242 44 226 64 230 C86 236 92 262 80 280 C64 286 44 284 36 268Z M264 268 C276 242 256 226 236 230 C214 236 208 262 220 280 C236 286 256 284 264 268Z', F.brun) + el(60, 256, 12, 14, F.tra, 0) + el(240, 256, 12, 14, F.tra, 0)
  + at(150, 98, 1.02, bjornmun(sh('M-20 36 H20 Q18 54 0 54 Q-18 54 -20 36Z', MUN, 5) + fl('M-12 51 Q0 40 12 51 Q0 56 -12 51Z', F.ros) + sh('M12 48 Q22 40 30 46 V60 q-3 8 -7 0 V56 q-3 5 -7 1 Q10 56 12 48Z', F.sol, 5)))
  + rr(100, 192, 100, 88, 20, F.orange) + el(150, 194, 48, 12, F.sol, 8) + hexa(138, 236, 14) + hexa(163, 250, 14) + ror('M84 176 C70 206 100 206 128 190', F.brun, 30) + sh('M112 184 Q130 176 148 188 Q146 202 128 202 Q114 200 112 184Z', F.sol, 6) + ror('M212 172 C240 178 254 160 246 134', F.brun, 30) + ci(244, 128, 19, F.brun) + honungsdropp(244, 118)
  + zoom(4, 14, .2, D30.bi) + zoom(12, 130, .17, D30.bi) + K.spegla(zoom(14, 6, .19, D30.bi)) + st('M30 78 Q38 98 28 118 M266 66 Q258 78 262 90', INK, 5);

// ---- ice
const hav = (y) => fl(`M-4 ${y} H304 V304 H-4Z`, F.sjo) + st(`M-4 ${y} H304`, INK, 7);
const salen_vilar_pa_isen = tavla('sal3', himmel() + K.solen(56, 56, 24) + hav(150) + vag(30, 174) + vag(212, 172) + sh('M14 236 L44 196 H262 L288 234 L262 272 H42Z', VIT) + fl('M20 240 H282 L260 268 H44Z', F.is) + vag(120, 286) + vag(40, 288, F.is, 1),
  sh('M58 190 C34 186 20 166 28 146 C44 146 52 154 58 164 C62 148 74 138 90 142 C98 162 88 182 74 192Z', F.gra) + sh('M52 206 C54 178 100 160 146 146 C176 118 226 116 252 140 C278 166 272 214 238 224 C190 232 110 232 72 226 Q52 220 52 206Z', F.gra) + fl('M96 226 C130 206 170 204 200 226 C166 230 126 230 96 226Z', F.stal) + [[104, 186], [130, 172], [92, 204], [128, 196]].map(([x, y]) => el(x, y, 7, 5.5, F.stal, 0)).join('')
  + sh('M166 200 C150 224 122 238 98 236 C100 216 122 198 146 190Z', F.gra) + blund(196, 170, 15) + blund(246, 170, 15) + rosig(184, 190) + rosig(260, 190) + el(210, 200, 19, 15, F.stal, 6) + el(236, 200, 19, 15, F.stal, 6) + at(223, 188, 1.25, nos(0, 0)) + st('M198 200 L174 196 M198 208 L176 212 M250 200 L272 196 M250 208 L270 214', INK, 5));

const tass = (x, y, c = F.sjo) => el(x, y, 10, 6, c, 0) + prick([[x + 13, y - 5], [x + 16, y + 1], [x + 13, y + 7]], c, 3);
const isbjornen_gar_pa_isen = tavla('isb3', himmel() + fl('M-4 116 H304 V200 H-4Z', F.sjo) + st('M-4 116 H304', INK, 7) + sh('M20 116 L36 74 L62 90 L78 62 L104 116Z', VIT, 7) + mark(168, VIT, 8) + st('M150 280 H190 M236 206 L266 212', F.is, 7) + [[24, 268], [52, 284], [86, 268], [30, 222]].map(([x, y]) => tass(x, y, F.stal)).join(''),
  at(26, 20, .88, ci(38, 142, 14, VIT) + hel(VIT, slang([[80, 190, 26], [104, 232, 20], [120, 262, 18]]), rund(124, 262, 18), slang([[176, 190, 26], [168, 232, 20], [160, 262, 18]]), rund(164, 262, 18)) + hel(VIT, 'M32 176 C28 128 72 114 124 114 C176 112 224 124 224 174 C224 216 186 228 130 228 C74 228 36 216 32 176Z', slang([[66, 186, 32], [52, 232, 22], [34, 266, 18]]), rund(38, 268, 19), slang([[186, 186, 30], [212, 230, 21], [230, 264, 18]]), rund(236, 266, 19)) + st('M30 280 V272 M42 282 V274 M232 278 V270 M244 278 V270', INK, 5)
  + at(204, 98, 1, del(D54.isbjorn, '196 100'))));

// ---- the zoo
const tigerhuvud = del(D7.tiger, '190 104');
const tigern_smyger = golvet + stra([[30, 284, 120, -14, F.tall], [64, 284, 150, 8], [104, 284, 126, -8, F.tall], [142, 284, 160, 10], [276, 284, 150, 10, F.tall]])
  + at(0, 6, 1, ror('M58 188 C20 196 4 170 14 148 C20 134 36 134 40 142', F.orange, 15) + st('M4 164 L20 160 M14 184 L26 174', INK, 7) + hel(F.orange, slang([[104, 214, 20], [130, 240, 14], [118, 264, 13]]), rund(122, 263, 14), slang([[184, 214, 18], [210, 244, 14], [196, 264, 13]]), rund(200, 263, 14)) + hel(F.orange, slang([[74, 186, 36], [126, 200, 30], [176, 184, 34]]), rund(74, 186, 36), rund(176, 184, 34), slang([[70, 200, 30], [82, 240, 18], [58, 262, 13]]), rund(62, 262, 15), slang([[186, 204, 24], [226, 240, 16], [264, 258, 13]]), rund(268, 259, 15)) + st('M60 158 Q68 176 62 192 M86 156 Q94 174 90 190 M112 172 Q118 188 114 202 M140 168 Q146 184 142 200 M44 190 L58 198 M56 228 L76 226 M220 226 L210 240', INK, 9)
  + at(212, 156, .86, tigerhuvud.replace(/(<ellipse cx="-30)/, st('M-50 -22 L-18 -14 M50 -22 L18 -14', INK, 7) + '$1'))) + stra([[14, 288, 76, 6], [44, 288, 60, -4, F.tall], [90, 288, 74, 8], [128, 288, 52, -6, F.tall], [160, 288, 60, 6], [236, 288, 34, -4, F.tall], [288, 288, 80, -8]]);

const giraffen_ater_lov = golvet + sh('M226 282 C232 230 232 190 226 150 H266 C260 190 262 230 270 282Z', F.brun) + sh('M196 134 C170 130 168 94 190 86 C180 54 208 26 236 38 C258 22 286 40 282 66 C298 80 296 108 284 114 C292 142 262 164 240 152 C222 164 200 154 196 134Z', F.blad) + st('M220 70 q10 10 20 0 M248 104 q10 10 20 0 M214 116 q10 10 20 0 M252 52 q8 8 16 0', F.tall, 6)
  + st('M34 196 Q12 202 14 236', INK, 8) + ci(14, 240, 8, F.brun, 6) + hel(F.sol, lem(66, 210, 21, 276), lem(126, 210, 21, 276)) + `<path d="${lem(66, 260, 21, 276) + lem(126, 260, 21, 276)}" fill="${F.brun}"/>` + hel(F.sol, 'M28 208 C26 178 54 170 84 172 C100 172 104 150 104 90 H146 C146 150 160 180 158 206 C154 232 126 236 90 236 C50 236 30 230 28 208Z', lem(36, 210, 25, 278), lem(98, 210, 25, 278)) + `<path d="${lem(36, 260, 25, 278) + lem(98, 260, 25, 278)}" fill="${F.brun}"/>`
  + fl('M48 186 Q60 178 72 186 Q74 202 61 205 Q46 202 48 186Z M84 192 Q97 185 108 194 Q108 210 95 213 Q82 209 84 192Z M54 214 Q65 209 73 216 Q70 226 60 226 Q52 224 54 214Z M110 128 Q120 122 128 130 Q128 145 119 147 Q108 143 110 128Z M114 166 Q126 160 136 168 Q137 184 125 187 Q112 182 114 166Z M136 136 Q142 135 147 142 L149 158 Q140 158 134 151Z M124 208 Q136 202 145 210 Q144 222 134 223 Q124 220 124 208Z', F.brun)
  + at(124, 76, 1, del(D7.giraff, '182 72').replace(/<path d="M-12 36[^>]*>/, sh('M-14 32 Q0 28 16 32 Q14 46 0 46 Q-12 46 -14 32Z', MUN, 5))) + ror('M214 122 C184 126 156 118 128 114', F.brun, 6) + lov(186, 122, -60, .9) + lov(182, 124, 110, .85) + lov(156, 120, 60, .85) + lov(130, 114, 150, .8) + lov(130, 114, 80, .8);

const mushuvud = del(D54.mus_djur, '150 112');
const musen_kikar_fram = tavla('mus3', himmel(F.gradde) + st('M38 0 V210 M94 0 V210 M150 0 V210 M206 0 V210 M262 0 V210', F.rosa, 14) + fl('M0 256 H300 V300 H0Z', F.ljus) + rr(-20, 206, 340, 50, 4, F.tra) + sh('M44 258 V168 C44 100 86 58 150 58 C214 58 256 100 256 168 V258Z', INK) + st('M0 256 H300', INK, 7)
, at(150, 178, .9, mushuvud, -6) + sh('M84 268 Q80 240 102 240 Q124 240 120 268 Q102 276 84 268Z M180 268 Q176 240 198 240 Q220 240 216 268 Q198 276 180 268Z', F.rosa, 7) + st('M97 258 V268 M108 258 V268 M193 258 V268 M204 258 V268', INK, 5));

// ---- on the bench
const alla = { kycklingen_klacks, hunden_badar, hunden_hamtar_bollen, hunden_tigger, hunden_ar_blot, katten_sover, katten_leker_med_garn, katten_stracker_pa_sig, kaninen_ater_morot, kaninen_graver_en_hala, hamstern_springer_i_hjulet, hasten_hoppar, hasten_dricker, geten_klattrar, asnan_bar, kamelen_vilar, algen_ater_lov, radjuret_betar, bjornen_fiskar, bjornen_ater_honung, salen_vilar_pa_isen, isbjornen_gar_pa_isen, tigern_smyger, giraffen_ater_lov, musen_kikar_fram };
// Each picture in the middle of its surface: [dx, dy, scale]
const plats = { hasten_hoppar: [4, 0, .98], kaninen_ater_morot: [-4, 2, .97], hunden_hamtar_bollen: [2, -18, .98], hunden_tigger: [2, 8, .97], katten_sover: [5, 0, .98], katten_leker_med_garn: [16, 7, .93], katten_stracker_pa_sig: [2, 7, .97], hasten_dricker: [12, -30, .96], radjuret_betar: [4, -36, .94], tigern_smyger: [8, -36, .96], algen_ater_lov: [4, 4, .97] };
export const lagg = (alla, plats) => Object.fromEntries(Object.entries(alla).map(([k, v]) => { const [x, y, s] = plats[k] || [], f = (i) => at(x, y, s || 1, i); return [k, !plats[k] ? v : typeof v === 'function' ? (p) => f(v(p)) : f(v)]; }));
export const B = lagg(alla, plats);
