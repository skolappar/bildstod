// Still more feelings: the face large, and one clear cause or sign in the body beside it (as in 16-kanslor2).
import * as K from './kit.mjs';
import { armen, van, tofs, inte, nacke, ben2, palm, blek, ogon, oro, kinder, blund, nar, nh, narm, mamma, MUN } from './delar.mjs';
const { figur, huvud, arm, F, INK, BARN, VUXEN, ci, el, st, sh, fl, rr, ror, at, fart, droppe } = K;
const VIT = '#fff', { mormor } = VUXEN, golv = (a = 10, b = 290) => K.golv(278, a, b);

// ---- helpers
// a figure of size s with its middle at cx, every point in picture coordinates (as in 16-kanslor2)
const fg = (p, { cx = 150, s = 1, inre, ...o } = {}) => {
  const q = ([x, y]) => [(x - cx) / s + 150, (y - 272) / s + 272], r = { ...o }, vux = p.vuxen;
  for (const k of ['hals', 'hoft', 'huvud']) if (o[k]) r[k] = q(o[k]);
  for (const k of ['v', 'h', 'vb', 'hb']) if (o[k]) r[k] = o[k].map(q);
  r.huvud ||= r.hals ? [r.hals[0], r.hals[1] - (vux ? 54 : 64)] : [150, vux ? 78 : 104];
  if (tofs(p)) { const b = 106 * s * .84 + 6, x = cx + (r.huvud[0] - 150) * s; r.hs = Math.min(.84, o.hs || 1); r.huvud = [r.huvud[0] + (Math.min(Math.max(x, b), 300 - b) - x) / s, r.huvud[1] + 4]; }
  if (inre) { r.face = 'ingen'; r.framfor = at(r.huvud[0], r.huvud[1], (r.hs || 1) * (vux ? .84 : 1), inre, o.lut || 0) + (r.framfor || ''); }
  return figur(p, { ...r, s, dx: cx - 150 });
};
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);
const le = (b = 0, c = 0, w = 17) => st(`M${-w + b} ${24 + c} Q${b} ${38 + c} ${w + b} ${24 + c}`, INK, 6.5);
const skratt = (b = 0, c = 0) => sh(`M${-19 + b} ${21 + c} H${19 + b} Q${17 + b} ${44 + c} ${b} ${44 + c} Q${-17 + b} ${44 + c} ${-19 + b} ${21 + c}Z`, MUN, 6) + fl(`M${-10 + b} ${39 + c} Q${b} ${31 + c} ${10 + b} ${39 + c} Q${b} ${44 + c} ${-10 + b} ${39 + c}Z`, F.ros);
const bagar = st('M-37 9 Q-25 -7 -13 9 M13 9 Q25 -7 37 9', INK, 6.5);
const bryn = (a, c, b = 0) => st(`M${-38 + b} ${a} L${-14 + b} ${c} M${38 + b} ${a} L${14 + b} ${c}`, INK, 6.5);
const surmun = (b = 0, c = 0) => st(`M${-14 + b} ${37 + c} Q${b} ${24 + c} ${14 + b} ${37 + c}`, INK, 6.5);
const vag = (b = 0, c = 0) => st(`M${-17 + b} ${33 + c} q6 -9 11.5 -2 q5.5 7 11 0 q5.5 -7 11.5 2`, INK, 6.5);
const rodna = (b = 0, o = .6) => fl(`M${-52 + b} 23 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z M${28 + b} 23 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z`, F.rod, o);
const halvoga = (b = 0, c = 0) => [-25, 25].map((x) => el(x + b, 9 + c, 10, 7.5, INK, 0) + ci(x + b - 3, 7 + c, 2.6, VIT, 0)).join('') + st(`M${-39 + b} ${2 + c} H${-11 + b} M${11 + b} ${2 + c} H${39 + b}`, INK, 6.5);
const vidoga = (b = 0, r = 6) => ci(-25, 4, 15, VIT, 5) + ci(25, 4, 15, VIT, 5) + ci(-25 + b, 5, r, INK, 0) + ci(25 + b, 5, r, INK, 0);
const stralar = (b = 0) => [-25, 25].map((x) => el(x + b, 4, 12.5, 15, INK, 0) + ci(x + b - 4, -2, 5, VIT, 0) + ci(x + b + 4, 10, 2.6, VIT, 0)).join('');
const tar = (x, y, s = 1) => at(x, y, s, sh('M0 0 q-11 18 0 23 q11 -5 0 -23Z', F.sjo, 4));
const nalle = (x, y, s = 1, r = 0) => at(x, y, s, el(-15, 38, 10, 13, F.tra, 6) + el(15, 38, 10, 13, F.tra, 6) + el(-24, 12, 14, 9, F.tra, 6, 30) + el(24, 12, 14, 9, F.tra, 6, -30) + el(0, 20, 21, 22, F.tra, 7) + ci(-17, -26, 9, F.tra, 6) + ci(17, -26, 9, F.tra, 6) + el(0, -10, 26, 23, F.tra, 7) + el(0, -1, 11, 8, F.gradde, 0) + ci(-10, -14, 4, INK, 0) + ci(10, -14, 4, INK, 0) + ci(0, -4, 3.5, INK, 0), r);
const laga = (x, y, s = 1) => at(x, y, s, sh('M0 0 C-30 -4 -26 -34 -4 -62 C2 -44 26 -30 20 -10 Q14 0 0 0Z', F.sol, 7) + fl('M0 -6 C-12 -8 -10 -20 -1 -32 C4 -22 12 -16 9 -10 Q6 -6 0 -6Z', F.orange));
const ljuset = (x, y, h = 60, w = 34, c = VIT) => st(`M${x} ${y - h} v-10`, INK, 5) + laga(x, y - h - 6, .62) + rr(x - w / 2, y - h, w, h, 6, c, 7);
const blomma = (x, y, c, s = 1) => at(x, y, s, st('M0 0 Q6 24 0 44', F.tall, 7) + [0, 72, 144, 216, 288].map((v) => at(0, 0, 1, ci(0, -13, 10, c, 5.5), v)).join('') + ci(0, 0, 8, F.sol, 5));
const fjaril = (x, y, s, c, r = 0) => stor(x, y, s, sh('M0 -4 C-12 -40 -50 -42 -46 -14 C-44 6 -20 8 0 2 C20 8 44 6 46 -14 C50 -42 12 -40 0 -4Z', c, 6) + sh('M0 2 C-22 2 -36 14 -28 30 C-18 42 -4 26 0 8 C4 26 18 42 28 30 C36 14 22 2 0 2Z', c, 6) + st('M0 -14 V20', INK, 8) + st('M0 -14 L-10 -32 M0 -14 L10 -32', INK, 4), r);
const tanke = (d, x1, y1, x2, y2) => sh(d, VIT) + ci(x1, y1, 11, VIT, 7) + ci(x2, y2, 7, VIT, 6);
const mugg = (x, y, c, s = 1) => K.mugg(x, y, c, s);
const anga = (x, y) => st(`M${x} ${y} q-9 -10 0 -20 q9 -10 0 -20`, K.INK, 5);
const mam = (p) => ({ ...mamma, shirt: inte(p, F.tall, F.ros) });
const van2 = (p) => { const a = van(p); return Object.values(BARN).find((c) => c !== a && c.shirt !== p.shirt && c.hair !== p.hair && c.har !== 'tofsar' && c.hair !== a.hair) || BARN.nils; };

export const B = {
  // takes the bear and is pleased about it
  elak: (p) => { const q = van(p); return golv() + blek(fg(q, { cx: 236, s: .68, blick: -6, lut: -5, inre: ogon(-6, -2) + oro(-5) + surmun(-6) + tar(-46, 20) + tar(36, 20), v: null, h: [[262, 228], [252, 246]] }) + armen(q, 236, .68, [218, 211], [200, 222], [186, 204]))
    + fg(p, { cx: 100, s: .96, hs: .98, blick: 6, lut: -5, inre: ogon(9, 2) + bryn(-24, -9, 6) + st('M-16 25 Q8 42 30 18', INK, 7), v: [[52, 214], [80, 230]], h: null }) + arm(p, [126, 188], [172, 176], [180, 104]) + nalle(186, 56, .96, 10) + ci(180, 98, 12, p.skin, 7); },
  // false nose, big glasses, a colander for a hat – and the friend laughs so that the tears come
  rolig: (p) => { const q = van(p), n = { ...p, glasogon: false }; return golv() + fg(q, { cx: 222, s: .84, lut: 9, inre: bagar + kinder() + skratt(0, 0) + tar(-54, 8) + tar(54, 8), v: null, h: null }) + armen(q, 222, .84, [200, 196], [180, 224], [214, 238]) + armen(q, 222, .84, [244, 196], [266, 224], [230, 240])
    + fg(n, { cx: 88, s: .92, lut: -9, inre: ci(-26, 2, 21, VIT, 7) + ci(26, 2, 21, VIT, 7) + ci(-18, 5, 7, INK, 0) + ci(18, 5, 7, INK, 0) + sh('M-14 40 H22 Q22 64 8 64 Q-8 64 -8 42Z', F.ros, 6) + st('M-28 34 Q0 48 28 34', INK, 6.5) + ci(0, 18, 14, F.rod, 6)
        + sh('M-72 -34 C-70 -92 70 -92 72 -34Z', F.stal) + [[-38, -52], [-14, -64], [12, -64], [36, -52], [-14, -46], [12, -46]].map(([x, y]) => ci(x, y, 4.5, INK, 0)).join('') + rr(-84, -42, 168, 14, 7, F.stal, 7), v: null, h: null })
    + sh('M88 192 L62 178 V206Z M88 192 L114 178 V206Z', F.lila, 6) + ci(88, 192, 7, F.sol, 6) + armen(p, 88, .92, [64, 194], [32, 216], [62, 234]) + armen(p, 88, .92, [112, 194], [144, 216], [114, 234]); },
  // has painted on the wall and hides the brush behind the back
  busig: (p) => rr(10, 10, 280, 268, 10, F.gradde) + rr(10, 254, 280, 24, 6, F.tra) + st('M26 38 q10 -24 20 0 t20 0 t20 0 t20 0 t20 0', F.rod, 10) + st('M198 74 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 M221 64 v5 M247 64 v5 M216 84 q18 20 36 0 M234 110 V174 M234 132 L204 114 M234 132 L268 112 M234 174 L208 214 M234 174 L262 214', F.sjo, 10) + golv()
    + ror('M150 222 L184 240', F.tra, 7) + sh('M180 230 L206 242 Q212 258 192 258 Q180 252 176 242Z', F.sjo, 6) + fg(p, { cx: 100, s: .88, lut: 6, bakom: 'h', h: [[148, 218], [146, 230]], v: null, inre: ogon(10, 1) + st('M-32 -24 L-10 -18 M20 -12 L44 -18', INK, 6.5) + kinder(3) + st('M-20 20 Q8 46 32 20', INK, 7) + fl('M-46 10 q14 -6 16 6 q-4 12 -16 6Z', F.sjo) })
    + armen(p, 100, .88, [76, 196], [50, 222], [72, 240]) + fl('M78 218 q10 -10 14 2 q10 6 0 12 q-14 4 -14 -14Z', F.sjo),
  // heels in the ground, arms crossed: mother pulls and gets nowhere
  envis: (p) => { const m = mam(p); return golv() + blek(fg(m, { cx: 232, s: .92, hals: [240, 148], hoft: [220, 214], huvud: [240, 98], lut: 8, blick: -7, inre: ogon(-7) + oro(-6) + st('M-20 30 H6', INK, 6.5), v: null, h: null, vb: [[208, 238], [196, 264]], hb: [[244, 236], [258, 264]], tar: [-1, 1] }))
    + fg(p, { cx: 92, s: .96, hals: [82, 176], hoft: [104, 226], huvud: [74, 114], lut: -10, inre: st('M-39 8 Q-26 -4 -13 8 M13 8 Q26 -4 39 8', INK, 6.5).replace(/Q-26 -4/, 'Q-26 16').replace(/Q26 -4/, 'Q26 16') + bryn(-20, -7) + st('M-16 34 Q0 26 16 34', INK, 7), v: null, h: null, vb: [[122, 240], [136, 264]], hb: [[134, 236], [162, 262]], tar: [1, 1] })
    + armen(p, 92, .96, [58, 194], [40, 220], [100, 214]) + arm(p, [108, 190], [140, 196], [170, 192]) + blek(arm(m, [214, 164], [196, 190], [178, 194]) + arm(m, [264, 162], [236, 212], [184, 200])) + fart('M140 250 L150 244'); },
  // crisps on the sofa, the broom waits beside the mess
  lat: (p) => { const c = inte(p, F.tall, F.lila); return golv() + rr(10, 92, 214, 140, 34, c) + rr(22, 204, 190, 52, 14, c) + ror('M36 256 V272 M198 256 V272', F.tra, 8) + rr(4, 160, 32, 100, 16, c) + rr(200, 176, 34, 84, 16, c) + el(56, 172, 38, 28, VIT, 8, -16)
      + fg(p, { hals: [108, 184], hoft: [156, 194], huvud: [68, 140], hs: .84, lut: -16, inre: halvoga(4) + le(4, 2, 13), vb: [[186, 184], [216, 166]], hb: [[188, 192], [226, 172]], tar: [1, 1], v: null, h: null })
      + at(146, 164, .66, sh('M-34 -40 L-22 -46 L-10 -38 L4 -46 L18 -38 L34 -44 Q28 0 34 40 H-34 Q-28 0 -34 -40Z', F.rod, 10) + ci(0, 2, 17, F.sol, 7), 8) + arm(p, [120, 186], [128, 222], [146, 194])
      + ror('M268 60 L262 224', F.tra, 8) + sh('M246 218 H280 L288 270 H236Z', F.ljus, 7) + st('M252 238 L248 264 M262 238 V264 M273 238 L276 264', F.bark, 5) + st('M246 222 H280', F.rod, 8) + [[60, 270], [92, 268], [118, 272], [152, 268], [176, 272]].map(([x, y], i) => i % 2 ? el(x, y - 3, 11, 6, F.sol, 5) : ci(x, y, 4, F.brun, 0)).join(''); },
  // beside the stage, the turn comes soon
  nervos: (p) => rr(14, 14, 272, 264, 10, F.gradde) + fl('M214 18 L166 236 H282 V18Z', F.sol, .45) + at(232, 0, 1, ror('M0 150 V240', F.gra, 6) + el(0, 244, 28, 8, F.gra, 6) + rr(-12, 112, 24, 42, 12, F.natt, 7) + st('M-10 132 H10', F.stal, 5)) + rr(14, 248, 272, 30, 6, F.tra) + sh('M14 14 H128 Q142 120 116 248 H14Z', F.rod) + st('M44 20 Q52 130 40 242 M82 20 Q92 130 78 242', INK, 5)
    + at(0, -22, 1, fg(p, { cx: 122, s: .92, inre: ogon(9, 1) + oro(6) + sh('M-16 26 Q4 20 24 27 L22 40 Q4 34 -12 40Z', VIT, 6) + st('M-2 24 V37 M10 24 V38', INK, 3.5), v: null, h: null, vb: [[116, 248], [98, 264]], hb: [[130, 248], [148, 264]] }) + armen(p, 122, .92, [98, 192], [82, 224], [116, 222]) + armen(p, 122, .92, [146, 192], [162, 224], [130, 226])) + droppe(tofs(p) ? 206 : 196, 62, 1.1) + droppe(tofs(p) ? 222 : 212, 88, .8) + fart('M88 232 q-8 8 0 16 M158 232 q8 8 0 16'),
  // both hands in the hair, breathing fast
  panik: (p) => nar(p, 'ingen', vidoga(0, 5) + st('M-42 -18 L-16 -28 M42 -18 L16 -28', INK, 6.5) + el(0, 35, 13, 11, MUN, 6)) + narm(p, 'M64 306 L28 220 L44 118') + narm(p, 'M236 306 L272 220 L256 118') + nh(p, 60, 86, 40, 1) + nh(p, 240, 86, -40, -1) + droppe(24, 62, 1.1) + droppe(276, 62, 1.1) + droppe(48, 28, .9) + droppe(252, 28, .9),
  // slime on the hand, the face turned away
  acklad: (p) => golv() + sh('M196 276 C190 258 214 262 220 254 C236 246 262 250 270 262 C288 262 292 276 286 276Z', F.blad) + fg(p, { cx: 92, s: .98, lut: -10, blick: -8, inre: st('M-38 -4 L-18 5 L-38 13', INK, 6.5) + el(17, 5, 9, 7, INK, 0) + st('M4 -2 H34', INK, 6.5) + bryn(-20, -9, -4) + st('M-30 28 Q-8 18 14 30', INK, 6.5) + sh('M-20 26 H4 Q8 52 -8 54 Q-22 52 -20 26Z', F.ros, 6), v: [[44, 214], [64, 236]], h: null })
    + arm(p, [118, 188], [164, 200], [206, 178], { handen: false }) + at(206, 178, 1, palm(p, 0, 0, .5, 82, -1)) + sh('M216 158 C236 144 262 152 270 166 C286 172 282 186 272 188 C272 206 274 222 266 222 C258 222 260 204 256 194 C250 194 250 214 250 236 C250 246 236 246 236 236 C236 214 236 200 230 192 C224 196 226 208 218 208 C210 208 214 190 212 178Z', F.blad) + ci(236, 168, 5, F.gradde, 0) + ci(256, 172, 4, F.gradde, 0) + droppe(268, 244, .7, F.blad),
  // the juice is all over the clothes and everybody looks
  pinsamt: (p) => { const a = van(p), b = van2(p), g = { s: .6 }, t = { ...p, shirt: VIT, pants: F.ljus, skin: F.ros }, u = { ...t, skin: p.skin }; return golv() + blek(fg(a, { cx: 48, ...g, lut: 5, blick: 8, inre: vidoga(5) + el(5, 34, 9, 9, MUN, 6) }) + fg(b, { cx: 252, ...g, lut: -5, blick: -8, inre: vidoga(-5) + el(-5, 34, 9, 9, MUN, 6) }))
    + fg(t, { cx: 150, s: 1, lut: 6, hs: .96, inre: rodna(0, .8) + ogon(-7, 6) + oro(-4) + st('M-24 36 q7 8 13 0 q6 -7 12 1 q4 5 9 -3', INK, 6.5), v: null, h: null, pa: sh('M130 176 C146 168 170 172 172 188 C184 196 180 214 170 218 C166 238 142 236 136 224 C118 220 114 200 124 194 C120 184 124 178 130 176Z', F.lila, 0).replace(/stroke="[^"]*"/, '') + ci(120, 226, 5, F.lila, 0) + ci(182, 226, 5, F.lila, 0) })
    + arm(u, [123, 182], [88, 220], [122, 226]) + arm(u, [177, 182], [212, 204], [206, 232]) + stor(214, 256, .8, sh('M-24 -26 H24 L18 26 H-18Z', VIT, 7) + fl('M-20 8 L20 -6 L16 22 H-16Z', F.lila), 78) + sh('M160 276 Q166 264 184 268 H236 Q254 266 254 276Z', F.lila, 6); },
  // the photograph of the one who is gone, and a candle
  sorg: (p) => fg(p, { cx: 118, s: 1.08, hals: [116, 172], hoft: [116, 260], huvud: [116, 98], vb: null, hb: null, lut: 9, inre: blund(3) + oro(2) + surmun(0, 1) + tar(-34, 18) + tar(32, 18), v: null, h: null }) + rr(6, 256, 288, 30, 9, F.tra)
    + at(116, 220, 1, rr(-42, -44, 84, 92, 8, F.sol) + rr(-29, -31, 58, 66, 4, F.is, 6) + huvud(0, 6, mormor, 'glad', { s: .36 })) + arm(p, [86, 188], [40, 236], [76, 244]) + arm(p, [146, 188], [192, 236], [156, 244]) + ljuset(242, 256, 74, 44),
  // a bird that lies on its back, quite still, and a flower
  dod: sh('M10 188 Q80 174 150 182 T290 186 V250 Q290 272 268 272 H32 Q10 272 10 250Z', F.blad) + at(-9, -38, 1.06, st('M100 156 L108 112 M100 116 L108 112 L118 118 M142 150 L146 104 M136 108 L146 104 L156 110', INK, 7) + sh('M188 196 L262 206 L268 226 L186 222Z', F.natt) + sh('M44 214 C42 184 70 166 92 170 C112 142 176 142 200 178 C212 200 200 232 160 238 C120 244 98 240 84 236 C60 244 44 234 44 214Z', F.sjo) + sh('M92 170 C112 142 172 144 190 170 C176 190 120 192 92 170Z', F.gradde, 6) + sh('M46 206 L18 198 L42 226Z', F.sol, 7)
    + st('M64 200 Q72 208 80 200', INK, 6) + sh('M112 206 C134 192 172 200 184 226 C164 240 124 236 112 206Z', F.natt, 7) + '') + at(232, 226, 1.3, blomma(0, 0, F.rod), 74),
  // the same child four times
  kanslor: (p) => [[78, 78, F.sol, 'skrattar'], [222, 78, F.is, 'grater'], [78, 222, F.rosa, 'arg'], [222, 222, F.blad, 'radd']].map(([x, y, c, f]) => rr(x - 68, y - 68, 136, 136, 24, c) + huvud(x, y + 12, p, f, { s: tofs(p) ? .6 : .74 })).join(''),
  // red, steam from the ears, stamps so that it shakes
  rasande: (p) => { const r = { ...p, skin: F.rod }; const puff = (x, y, d) => `<g transform="translate(${x} ${y}) scale(${d} 1)">` + sh('M0 4 C10 -10 18 -8 22 -14 C24 -34 50 -32 50 -14 C68 -14 66 12 48 10 C38 22 22 18 20 10Z', VIT, 7) + '</g>';
    return golv() + puff(tofs(p) ? 234 : 220, 78, 1) + puff(tofs(p) ? 66 : 80, 78, -1) + fg(r, { cx: 150, s: 1, hals: [150, 164], hoft: [150, 212], huvud: [150, 98], inre: ogon(0, 3) + st('M-42 -22 L-10 -5 M42 -22 L10 -5', INK, 9) + sh('M-25 24 Q0 16 25 24 Q23 48 0 48 Q-23 48 -25 24Z', VIT, 6) + st('M-22 35 H22 M-8 22 V46 M8 22 V46', INK, 3.5), v: [[92, 196], [84, 236]], h: [[208, 196], [216, 236]], vb: [[128, 240], [126, 262]], hb: [[196, 206], [190, 240]], tar: [-1, 1] })
      + [[84, 236], [216, 236]].map(([x, y]) => ci(x, y, 16, p.skin, 7) + st(`M${x - 5} ${y - 6} V${y + 6} M${x + 5} ${y - 6} V${y + 6}`, INK, 4.5)).join('') + fart('M176 262 h28 M220 262 h10'); },
  // flat on the floor after the run
  utmattad: (p) => golv() + ben2(p, [184, 246], [216, 236], [250, 246], -84) + ben2(p, [184, 258], [214, 258], [240, 264], -84) + fg(p, { hals: [142, 246], hoft: [190, 252], huvud: [84, 208], hs: .98, lut: -72, vb: null, hb: null, v: null, h: null, inre: halvoga(0, 2) + oro() + sh('M-17 24 H17 Q16 46 0 46 Q-16 46 -17 24Z', MUN, 6) + sh('M-4 36 Q10 32 15 38 V54 Q14 64 5 64 Q-4 64 -4 54Z', F.ros, 5) })
    + arm(p, [152, 238], [180, 214], [214, 206]) + droppe(178, 154, 1.1) + droppe(206, 180, .8) + droppe(164, 114, .9),
  // blanket, cocoa, candles, and it is dark outside
  mysigt: (p) => { const c = inte(p, F.rod, F.sjo); return rr(12, 12, 276, 276, 28, F.gradde) + K.fonster(24, 30, 76, 90, F.natt) + at(48, 58, .34, K.mane(0, 0, 1).replace(/stroke-width="\d+"/, 'stroke-width="16"')) + sh('M12 226 H288 V262 Q288 288 262 288 H38 Q12 288 12 262Z', F.tra)
    + sh('M70 266 C58 214 86 170 128 158 H172 C214 170 242 214 230 266 Q150 290 70 266Z', c) + st('M96 190 Q88 226 92 268 M204 190 Q212 226 208 268', VIT, 8) + st('M70 266 C58 214 86 170 128 158 H172 C214 170 242 214 230 266 Q150 290 70 266Z')
    + huvud(150, 116, p, 'ingen', { s: tofs(p) ? .84 : .94 }) + at(150, 116, tofs(p) ? .84 : .94, blund() + kinder() + le()) + sh('M106 176 Q150 200 194 176 L200 196 Q150 222 100 196Z', c, 7)
    + mugg(148, 232, inte({ shirt: c }, F.sol, F.sol), .95) + el(148, 204, 22, 6, F.brun, 5) + ci(116, 236, 12, p.skin, 7) + ci(186, 238, 12, p.skin, 7) + ljuset(254, 266, 50, 34) + ljuset(38, 270, 36, 30, F.ros); },
  // on the edge of the sofa in front of the film: huge eyes, a cushion up to the chin, the popcorn jumps
  spannande: (p) => { const c = inte(p, F.tall, F.lila), popp = (x, y, r = 0, k = .62) => stor(x, y, k, sh('M-8 22 C-30 30 -38 4 -24 -4 C-32 -26 -6 -34 2 -20 C18 -34 38 -16 26 0 C38 18 14 32 4 20 Q-2 26 -8 22Z', F.gradde, 6) + st('M-8 2 Q0 -8 8 4', F.sol, 6), r);
    return rr(10, 10, 280, 280, 28, F.natt) + rr(76, 104, 206, 130, 32, c) + rr(92, 204, 176, 46, 14, c) + ror('M100 252 V268 M260 252 V268', F.tra, 7) + rr(68, 160, 32, 92, 15, c) + rr(258, 160, 28, 92, 14, c)
      + fl('M42 74 L282 34 V262 L42 206Z', F.is, .3) + rr(18, 62, 24, 156, 8, INK, 6) + rr(35, 70, 9, 140, 4, F.is, 4) + ror('M28 222 V262 M18 264 H44', F.gra, 6)
      + fg(p, { cx: 158, s: .98, hals: [160, 184], hoft: [160, 242], huvud: [156, 112], hs: .98, lut: -4, inre: [-25, 25].map((x) => ci(x, 0, 19, VIT, 5.5) + ci(x - 5, 1, 10, INK, 0) + ci(x - 9, -4, 4, VIT, 0)).join('') + st('M-42 -26 Q-26 -36 -12 -27 M12 -27 Q26 -36 42 -26', INK, 6) + kinder() + skratt(-3, 3), v: null, h: null, vb: [[136, 246], [132, 264]], hb: [[184, 246], [188, 264]] })
      + arm(p, [134, 198], [98, 232], [128, 196], { handen: false }) + arm(p, [186, 198], [220, 232], [190, 196], { handen: false }) + sh('M106 184 Q160 196 212 184 Q204 216 212 250 Q160 240 106 250 Q116 216 106 184Z', inte(p, F.ros, F.sjo)) + [[128, 224], [160, 218], [192, 224], [144, 236], [176, 236]].map(([x, y]) => ci(x, y, 5, VIT, 0)).join('') + st('M106 184 l-6 -7 M212 184 l6 -7 M106 250 l-6 6 M212 250 l6 6', INK, 7)
      + [134, 184].map((x) => ci(x, 192, 14, p.skin, 7) + st(`M${x - 4} 192 V202 M${x + 4} 192 V202`, INK, 4.5)).join('')
      + sh('M214 214 H270 L262 246 H222Z', VIT, 7) + fl('M225 217 H235 L237 243 H229Z M247 217 H258 L254 243 H245Z', F.rod) + popp(230, 208) + popp(252, 206, 60) + popp(262, 170, 80) + popp(264, 126, 130) + popp(256, 82, 40) + popp(224, 50, 100); },
  // away at camp, the bag unpacked, home in the thoughts
  hemlangtan: (p) => golv() + tanke('M150 26 C166 4 212 4 226 20 C260 8 292 36 282 66 C300 96 284 134 252 134 C234 152 196 152 184 138 C156 146 128 124 136 98 C114 76 126 38 150 26Z', 140, 150, 122, 172) + stor(208, 124, .56, K.hus(0, 0, 1) + rr(-18, -56, 36, 56, 4, F.sjo) + rr(34, -66, 24, 26, 3, F.sol)) + K.hjarta(260, 58, .7)
    + sh('M180 276 L236 186 L290 276Z', F.rav) + sh('M214 276 L236 214 L258 276Z', F.natt, 7)
    + fg(p, { cx: 78, s: .84, hals: [80, 208], hoft: [78, 250], huvud: [76, 152], lut: 6, inre: ogon(8, -3) + oro(6) + surmun(7) + tar(44, 18), vb: [[42, 246], [62, 264]], hb: [[116, 246], [100, 264]], v: [[46, 236], [64, 248]], h: null }) + at(154, 276, 1, st('M-14 -46 Q0 -66 14 -46', INK, 7) + rr(-32, -46, 64, 46, 12, F.sjo) + st('M-30 -28 H30', INK, 5) + rr(-7, -34, 14, 14, 4, F.sol, 5)) + armen(p, 78, .84, [102, 220], [128, 236], [142, 226]),
  // hard words from somebody, and the heart cracks
  sarad: (p) => { const q = van(p), x = 104; return golv() + blek(fg(q, { cx: 245, s: .6, blick: -8, inre: ogon(-8) + bryn(-22, -9, -5) + el(-7, 34, 13, 11, MUN, 6), v: null, h: [[272, 224], [268, 244]] })) + sh('M196 34 H270 Q288 34 288 52 V88 Q288 106 270 106 H262 L252 126 L238 106 H196 Q178 106 178 88 V52 Q178 34 196 34Z', VIT) + at(233, 70, .82, sh('M8 -30 L-20 6 H-4 L-10 32 L20 -8 H4Z', F.natt, 6))
    + fg(p, { cx: x, s: 1.04, hals: [x, 170], hoft: [x, 236], huvud: [x, 102], lut: -8, blick: -5, inre: ogon(-6, 5) + oro(-4) + surmun(-5, 2) + tar(-42, 20) + tar(34, 22), v: null, h: null }) + K.hjarta(x + 8, 206, 1.1) + st(`M${x + 8} 188 l-9 12 l14 9 l-8 14`, INK, 7) + arm(p, [x - 28, 186], [x - 62, 226], [x - 24, 222]); },
  // three with their arms round each other and their backs turned; one outside
  kanna_sig_utanfor: (p) => { const a = van(p), b = van2(p), c = Object.values(BARN).find((k) => k !== a && k !== b && k.skin !== p.skin && k.har !== 'tofsar') || BARN.mei, bak = (k, x) => { const s = .7; return at(x - 150 * s, 272 * (1 - s), s, figur(k, { huvud: [150, 60], hs: .01, face: 'ingen', v: null, h: null })) + nacke(x, 156, k, s * .92); };
    return golv() + blek(at(0, 0, 1, [[a, 162], [c, 248], [b, 205]].map(([k, x]) => bak(k, x)).join('') + ror('M176 214 Q190 206 208 209', a.shirt, 12) + ror('M236 214 Q222 206 204 212', c.shirt, 12) + ci(214, 209, 9, a.skin, 6) + ci(196, 215, 9, c.skin, 6)))
      + fg(p, { cx: 56, s: .84, hs: tofs(p) ? .6 : .92, lut: 8, inre: ogon(9, 2) + oro(6) + surmun(7), v: [[36, 228], [44, 246]], h: [[82, 224], [72, 244]] }); },
  // finger at the chin, one eyebrow up, looking up
  fundersam: (p) => nar(p, 'ingen', [-25, 25].map((x) => ci(x, 3, 15, VIT, 5) + ci(x + 6, -4, 7, INK, 0)).join('') + st('M-42 -14 L-14 -16 M12 -24 Q26 -36 42 -24', INK, 7) + st('M-14 34 Q2 28 14 34', INK, 6.5), { lut: 9 }) + narm(p, 'M50 306 L82 286 L112 250') + st('M116 226 L126 204', INK, 27) + st('M116 226 L126 204', p.skin, 13) + nh(p, 112, 240, 24, 1),
  // eyes on the bead, the tip of the tongue out; the noise behind is not heard
  koncentrerad: (p) => { const a = van(p), b = van2(p), c = inte(p, F.sol, F.sjo), skrik = (q, x, d) => at(0, -96, 1, fg(q, { cx: x, s: .47, lut: 7 * d, inre: st('M-37 6 Q-25 -7 -13 6 M13 6 Q25 -7 37 6', INK, 6.5) + sh('M-20 18 H20 Q22 48 0 48 Q-22 48 -20 18Z', MUN, 6), v: [[x - 32, 206], [x - 38, 156]], h: [[x + 32, 206], [x + 38, 156]] }));
    return blek(skrik(a, 52, -1) + skrik(b, 248, 1) + st('M10 182 H290', INK, 7))
      + fg(p, { cx: 150, s: 1.02, hals: [150, 184], hoft: [150, 300], huvud: [150, 116], hs: .98, vb: null, hb: null, v: null, h: null, inre: [-24, 24].map((x) => ci(x, 3, 15, VIT, 5) + ci(x * .84, 10, 8, INK, 0) + ci(x * .84 - 3, 7, 2.6, VIT, 0)).join('') + st('M-40 -19 Q-24 -22 -9 -13 M40 -19 Q24 -22 9 -13', INK, 6.5) + st('M-14 32 Q0 35 13 29', INK, 6.5) + sh('M1 33 Q14 26 19 32 Q22 49 12 49 Q3 48 1 33Z', F.ros, 5) })
      + arm(p, [122, 200], [52, 246], [92, 222]) + arm(p, [178, 200], [248, 246], [208, 222], { handen: false })
      + ror('M90 226 C84 286 150 296 216 274', VIT, 4) + [[91, 254, F.rod], [109, 273, F.blad], [136, 282, F.sol], [164, 282, F.sjo], [191, 279, F.rod]].map(([x, y, f]) => ci(x, y, 12.5, f, 6)).join('')
      + ror('M96 222 H142', VIT, 5) + ci(172, 222, 25, c) + el(154, 222, 6, 10, INK, 0) + ror('M100 222 H152', VIT, 5) + ci(94, 222, 15, p.skin, 7) + st('M94 218 H104 M94 227 H103', INK, 4.5) + ci(204, 222, 15, p.skin, 7) + st('M192 218 H203 M193 227 H203', INK, 4.5); },
  avslappnad: (p) => golv() + ror('M42 276 V60', F.brun, 14) + ror('M258 276 V60', F.brun, 14) + [62, 238].map((x) => at(x, 146, .88, sh('M0 -156 C38 -156 52 -128 48 -112 C74 -98 64 -54 32 -54 H-32 C-64 -54 -74 -98 -48 -112 C-52 -128 -38 -156 0 -156Z', F.tall))).join('') + st('M46 146 L70 178 M254 146 L232 178', INK, 8)
    + fg(p, { hals: [140, 194], hoft: [188, 208], huvud: [106, 152], hs: .9, lut: -24, vb: null, hb: null, v: null, h: [[186, 178], [170, 202]], inre: blund() + kinder() + le() })
    + at(218, 188, 1, sh('M-12 12 V-8 Q-10 -18 0 -16 L10 -14 V12Z', F.rav, 7), 16) + at(232, 184, 1, sh('M-12 12 V-10 Q-10 -20 0 -18 L10 -16 V12Z', F.rav, 7), 20) + sh('M56 168 Q70 176 84 192 Q150 232 222 194 Q236 178 246 168 Q250 236 200 252 Q150 262 100 252 Q50 236 56 168Z', F.sol) + st('M74 204 Q150 262 230 202', F.rav, 9) + st('M56 168 Q70 176 84 192 Q150 232 222 194 Q236 178 246 168 Q250 236 200 252 Q150 262 100 252 Q50 236 56 168Z'),
  // the belly large, full of butterflies
  fjarilar_i_magen: (p) => fg(p, { cx: 150, s: 1.02, hals: [150, 166], hoft: [150, 292], huvud: [150, 98], vb: null, hb: null, inre: ogon(6, 3) + oro(4) + kinder() + vag(4, 1), v: null, h: null }) + sh('M118 160 C86 176 74 230 84 296 H216 C226 230 214 176 182 160 Q150 176 118 160Z', p.shirt) + ci(150, 228, 56, VIT, 7) + fjaril(132, 212, .56, F.rav, -18) + fjaril(174, 226, .5, F.lila, 16) + fjaril(138, 258, .46, F.sol, -8)
    + arm(p, [112, 178], [52, 232], [92, 262]) + arm(p, [188, 178], [248, 232], [208, 262]),
  hjartat_slar_fort: (p) => fg(p, { cx: 150, s: 1.02, hals: [150, 166], hoft: [150, 292], huvud: [150, 98], vb: null, hb: null, inre: vidoga(0, 7) + oro() + el(0, 33, 9, 9, MUN, 6), v: null, h: null }) + sh('M120 160 C68 170 42 220 40 306 H260 C258 220 232 170 180 160 Q150 176 120 160Z', p.shirt)
    + K.hjarta(150, 222, 1.4).replace(INK, VIT).replace('stroke-width="7"', 'stroke-width="14"') + K.hjarta(150, 222, 1.4) + st('M92 196 q-12 20 0 42 M208 196 q12 20 0 42 M74 208 q-6 14 0 28 M226 204 q10 22 2 44', VIT, 8) + arm(p, [64, 224], [40, 290], [112, 276], { handen: false }) + nh(p, 126, 268, 78, -1),
  // tears held back, something big and hard in the throat
  klump_i_halsen: (p) => ror('M150 150 V250', p.skin, 62) + sh('M36 306 C36 266 80 254 106 252 Q150 284 194 252 C220 254 264 266 264 306Z', p.shirt) + huvud(150, 104, p, 'ingen', { s: 1.14 }) + at(150, 104, 1.14, stralar() + oro() + st('M-15 36 Q0 24 15 36', INK, 7) + fl('M-36 14 Q-25 24 -14 14 L-14 18 Q-25 28 -36 18Z M36 14 Q25 24 14 14 L14 18 Q25 28 36 18Z', F.sjo)) + sh('M128 214 C124 196 140 188 154 190 C172 190 180 206 174 222 C170 238 142 242 132 232 Q126 226 128 214Z', F.gra, 7) + st('M142 206 q6 -6 12 -4', VIT, 5),
};

// pictures that would touch the edge: a little smaller, [scale, x, y]
for (const [id, [k, x, y]] of Object.entries({ envis: [.95, 1, 0], lat: [.97, 1, 0], pinsamt: [.95, 0, 0], sorg: [.97, 0, 0], rasande: [.95, 0, 0], kanna_sig_utanfor: [.93, 3, 4], klump_i_halsen: [.97, 0, 4.5], utmattad: [.98, 2, 0] })) { const f = B[id], i = (t) => at(150 * (1 - k) + x, 150 * (1 - k) + y, k, t); B[id] = typeof f === 'function' ? (p) => i(f(p)) : i(f); }
