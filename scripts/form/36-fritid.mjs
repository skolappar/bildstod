// What we do when we are free: music, games, athletics, on and under the water, out with the animals and in the wood.
import * as K from './kit.mjs';
const { figur, arm, F, INK, BARN, ci, el, st, sh, fl, rr, ror, at, fart, golv } = K;
import { MUN, ogon, kinder, van, tofs, inte, not, vrid } from './delar.mjs';
import { B as DJUR } from './7-djur.mjs';

// ---- a person in action, everything in picture coordinates: s = size, hals, hoft, v/h = [elbow, hand], vb/hb = [knee, foot, turn of the shoe]
const nv = (a, b, x, y) => { const u = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...u) || 1; return [a[0] - u[1] / L * x + u[0] / L * y, a[1] + u[0] / L * x + u[1] / L * y]; };   // from a: x to the left of the body, y down along it
const ax = (o, s, d) => nv(o.hals, o.hoft, -27 * d * s, 14 * s);                             // the shoulder (d -1 left, 1 right)
const fig = (p, s, o) => {
  const q = ([x, y]) => [(x - 150) / s + 150, (y - 150) / s + 150], hals = q(o.hals), hoft = q(o.hoft), hs = (o.hs || .9) * (tofs(p) ? .92 : 1), t = o.tar || [-1, 1], sko = o.sko || F.rav;
  const hu = o.huvud ? q(o.huvud) : [hals[0] + (o.fram || 0) / s, hals[1] - 57];
  if (tofs(p) && !o.fri) { const m = (108 * hs * s + 7 - 150) / s + 150; hu[0] = Math.min(Math.max(hu[0], m), 300 - m); }
  const lem = (b, sida, t) => { if (!b) return ''; const h = nv(hals, hoft, 16 * sida, Math.hypot(hoft[0] - hals[0], hoft[1] - hals[1]) - 2), [k, f] = [q(b[0]), q(b[1])];
    return ror([h, k, f], p.pants, 19) + at(f[0], f[1], 1, sh(`M${-12 * t} 12 V-4 Q${-12 * t} -10 ${-4 * t} -10 Q${22 * t} -10 ${24 * t} 12Z`, sko, 7), b[2] || 0); };
  const par = (a) => a && a.map(q), bol = [nv(hals, hoft, 17, -10), nv(hals, hoft, 36, 6), nv(hoft, hals, -41, 14), nv(hoft, hals, -39, -10), nv(hoft, hals, 0, -20), nv(hoft, hals, 39, -10), nv(hoft, hals, 41, 14), nv(hals, hoft, -36, 6), nv(hals, hoft, -17, -10)].map((c) => c.map((v) => v.toFixed(1)).join(' '));
  const mage = o.vast ? sh(`M${bol[0]} C${bol[1]} ${bol[2]} ${bol[3]} Q${bol[4]} ${bol[5]} C${bol[6]} ${bol[7]} ${bol[8]}Z`, o.vast) + st([nv(hals, hoft, 0, 4), nv(hoft, hals, 0, -14)], INK, 5) + st([nv(hals, hoft, 20, 34), nv(hals, hoft, -20, 34)], INK, 6) : '';
  const rull = p.rullstol && o.vb && o.hb && K.star(hals, hoft, q(o.vb[1]), q(o.hb[1]));
  return at(150 * (1 - s), 150 * (1 - s), s, (o.bak || '') + (rull ? '' : lem(o.vb, 1, t[0]) + lem(o.hb, -1, t[1])) + figur(p, { hs, hals, hoft, huvud: hu, face: o.inre ? 'ingen' : o.face || 'glad', blick: o.blick, lut: o.lut, vb: rull ? undefined : null, hb: rull ? undefined : null, v: par(o.v) || null, h: par(o.h) || null, bakom: o.bakom, pa: mage,
    framfor: o.inre || o.hatt ? at(hu[0], hu[1], hs, (o.inre || '') + (o.hatt || ''), o.lut || 0) : '' }));
};
const armar = (p, s, o, d, ...pt) => { const q = ([x, y]) => [(x - 150) / s + 150, (y - 150) / s + 150]; return at(150 * (1 - s), 150 * (1 - s), s, arm(p, q(ax(o, s, d)), ...pt.map(q))); };   // an arm on top of the thing
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);     // another size, the same line
const vatten = (y, y2 = 288, x1 = 10, n = 7) => { const b = (300 - 2 * x1) / n; return sh(`M${x1} ${y} ` + Array.from({ length: n }, () => `q${b / 2} -18 ${b} 0`).join(' ') + ` V${y2 - 16} Q${300 - x1} ${y2} ${284 - x1} ${y2} H${x1 + 16} Q${x1} ${y2} ${x1} ${y2 - 16}Z`, F.sjo); };
const vag = (x, y) => st(`M${x} ${y} q12 -11 24 0 t24 0`, '#fff', 7);
const bana = (y = 240, x1 = 10, x2 = 290) => rr(x1, y, x2 - x1, 288 - y, 12, F.rod) + st(`M${x1 + 10} ${y + 24} H${x2 - 10}`, '#fff', 6);      // the red running track with a white line
const grasmatta = (y = 250) => rr(10, y, 280, 288 - y, 14, F.blad);
const vastfarg = (p) => inte(p, F.rav, F.sol);
const TRYCK = (b = 0) => ogon(b) + kinder(b) + ci(b, 30, 7, MUN, 6);

// ---- things
const frisbee = (x, y, r) => at(x, y, 1, sh('M-66 0 V10 C-62 42 62 42 66 10 V0Z', F.sjo) + el(0, 0, 66, 23, F.sjo) + `<ellipse cx="0" cy="-1" rx="42" ry="12" fill="none" stroke="${F.sol}" stroke-width="7"/>`, r);
const tvarflojt = ror('M34 0 H-150', F.stal, 13) + st('M10 -7 V7 M-128 -7 V7', INK, 5) + rr(-16, -12, 26, 14, 6, F.stal, 5) + [-46, -62, -78, -94, -110].map((x) => ci(x, -7, 5.5, '#fff', 5)).join('');
const fiolen = st('M-10 -84 H10 M-10 -72 H10', INK, 8) + ci(0, -96, 8, F.brun, 7) + rr(-7, -92, 14, 62, 4, F.brun, 7)
  + sh('M0 -34 C-26 -36 -34 -20 -29 -4 C-26 6 -17 8 -18 18 C-18 27 -31 28 -35 42 C-40 66 -20 76 0 76 C20 76 40 66 35 42 C31 28 18 27 18 18 C17 8 26 6 29 -4 C34 -20 26 -36 0 -34Z', F.bark) + rr(-6, -40, 12, 48, 3, INK, 0) + st('M-9 34 H9', F.gradde, 6) + sh('M-6 46 H6 L4 68 H-4Z', INK, 3) + st('M-20 22 q5 7 0 16 M20 22 q-5 7 0 16', INK, 5) + st('M-3 -80 V48 M3 -80 V48', F.gradde, 2);
const trumpeten = ror('M44 0 Q24 0 24 17 Q24 36 44 36 H114 Q134 36 134 17 Q134 0 114 0', F.sol, 7) + ror('M4 0 H130', F.sol, 7) + sh('M124 -7 Q156 -10 172 -42 Q182 -44 184 -34 V36 Q182 46 172 42 Q156 10 124 7Z', F.sol)
  + [62, 82, 102].map((x) => st(`M${x} -20 V-10`, INK, 7) + ci(x, -25, 6, F.stal, 5) + rr(x - 8, -12, 16, 58, 5, F.sol, 6)).join('') + sh('M-6 -9 H4 L12 -4 V4 L4 9 H-6Z', F.stal, 6);
const kula = (x, y, r = 25) => ci(x, y, r, F.stal) + st(`M${x - r * .82} ${y - r * .2} Q${x} ${y + r * .3} ${x + r * .82} ${y - r * .2} M${x - r * .66} ${y + r * .32} Q${x} ${y + r * .78} ${x + r * .66} ${y + r * .32}`, F.gra, 5) + st(`M${x - r * .4} ${y - r * .55} L${x - r * .15} ${y - r * .62}`, '#fff', 7);
const skarm = (x, y, s, r = 0) => at(x, y, s, sh('M-60 0 V-32 H60 V0Z', F.is, 6), r);
const blabar = (x, y, r = 11) => ci(x, y, r, F.natt, 6) + ci(x - 3, y - 3, 2.4, F.is, 0);
const pjas = (x, y, c) => at(x, y, 1, sh('M-13 0 Q-12 -10 -6 -20 H6 Q12 -10 13 0 Q0 7 -13 0Z', c, 6) + ci(0, -25, 9, c, 6));

const bilder = {
  frisbee: (p) => { const o = { hals: [92, 168], hoft: [90, 216] };
    return grasmatta(254) + fig(p, .92, { ...o, blick: 8, face: 'skrattar', tar: [-1, 1], vb: [[70, 238], [58, 258]], hb: [[122, 236], [134, 258]], v: [[52, 190], [44, 218]], h: [[142, 182], [172, 150]] }) + frisbee(218, 74, -12) + fart('M196 124 L210 146 M224 122 L236 140'); },
  flojt: (p) => { const s = .96, o = { hals: [182, 172], hoft: [182, 222] };
    return golv() + fig(p, s, { ...o, huvud: [182, 114], lut: -9, inre: TRYCK(), vb: [[168, 242], [166, 262]], hb: [[196, 242], [198, 262]] }) + at(184, 159, 1, tvarflojt, -10) + armar(p, s, o, 1, [196, 226], [128, 176]) + armar(p, s, o, -1, [112, 216], [76, 186]) + not(48, 70, 1, F.lila); },
  fiol: (p) => { const s = .96, o = { hals: [100, 172], hoft: [100, 222] }, i = at(184, 160, 1, fiolen, 72);
    return golv() + fig(p, s, { ...o, huvud: [94, 112], lut: 8, blick: 6, vb: [[86, 242], [84, 262]], hb: [[114, 242], [116, 262]] }) + i + armar(p, s, o, 1, [180, 214], [240, 152]) + st('M152 238 L224 86', INK, 14) + st('M152 238 L224 86', F.tra, 5) + armar(p, s, o, -1, [74, 232], [148, 236]); },
  trumpet: (p) => { const s = .96, o = { hals: [92, 172], hoft: [92, 222] };
    return golv() + fig(p, s, { ...o, huvud: [92, 114], inre: TRYCK(7), vb: [[78, 242], [76, 262]], hb: [[106, 242], [108, 262]] }) + at(102, 142, 1, trumpeten, 8) + armar(p, s, o, 1, [158, 228], [206, 186]) + armar(p, s, o, -1, [90, 230], [150, 192]) + not(236, 60, .9, F.lila); },
  mobilspel: (p) => { const s = 1.06;
    return fig(p, s, { hals: [150, 158], hoft: [150, 262], huvud: [150, 88], hs: .9, inre: ogon(0, 6) + kinder(0, 4) + st('M-14 31 Q0 45 14 31', INK, 6.5), v: [[64, 240], [84, 244]], h: [[236, 240], [216, 244]] })
      + rr(92, 146, 116, 146, 18, F.natt) + rr(104, 164, 92, 106, 5, F.is, 6) + st('M140 155 H160', F.stal, 5) + ci(150, 281, 5, F.stal, 0) + fl('M107 250 H193 V267 H107Z', F.blad) + st('M107 250 H193', INK, 5) + rr(156, 222, 34, 28, 4, F.tall, 5) + ci(150, 180, 7, F.sol, 5) + ci(176, 188, 7, F.sol, 5)
      + st('M128 222 L118 210 M130 222 L143 211 M127 230 L117 242 M130 230 L142 238', INK, 6) + rr(120, 212, 18, 21, 5, F.rod, 5) + ci(129, 201, 9.5, F.ljus, 5)
      + [-1, 1].map((d) => at(150 + 62 * d, 244, 1, `<g transform="scale(${d} 1)">` + ror('M8 6 L-19 -8', p.skin, 14) + sh('M-6 -16 Q18 -20 20 4 Q22 30 2 32 Q-12 32 -12 14Z', p.skin, 7) + '</g>')).join(''); },
  orientering: (p) => { const s = .8, o = { hals: [118, 168], hoft: [100, 208] };
    return K.gran(76, 252, 1.05) + K.gran(178, 252, 1.4) + K.gran(222, 256, 1) + grasmatta(246)
      + ror('M250 128 V272', F.tra, 7) + rr(214, 118, 66, 66, 4, '#fff') + fl('M276 122 V180 H218Z', F.rav) + st('M218 180 L276 122', INK, 5) + rr(214, 118, 66, 66, 4, 'none')
      + fig(p, s, { ...o, fram: 8, face: 'skrattar', blick: 9, tar: [1, 1], vb: [[78, 232], [44, 226], 60], hb: [[138, 220], [144, 258]], v: [[76, 180], [62, 206]] })
      + at(176, 196, 1, sh('M-32 -24 L-10 -30 L12 -24 L34 -30 V22 L12 28 L-10 22 L-32 28Z', F.gradde, 7) + fl('M-28 -8 Q-14 -18 -10 -4 Q-6 14 -28 12Z M14 -18 L30 -22 V4 Q18 4 14 -18Z', F.blad) + st('M-10 -28 V20 M12 -22 V26', INK, 3) + st('M-18 14 L2 -8 L22 12', F.rod, 5) + ci(22, 12, 5, '#fff', 0) + `<circle cx="22" cy="12" r="6" fill="none" stroke="${F.rod}" stroke-width="4"/>`, 6) + armar(p, s, o, 1, [132, 216], [150, 210]); },
  friidrott: (p) => { const q = van(p), a = { hals: [238, 112], hoft: [232, 140] }, s = .76, o = { hals: [92, 134], hoft: [76, 174] };
    return rr(10, 122, 280, 90, 12, F.blad) + rr(10, 196, 280, 92, 12, F.rod) + st('M20 226 H280 M20 258 H280', '#fff', 6)
      + fig(q, .6, { ...a, hs: .86, blick: 7, tar: [1, 1], vb: [[218, 160], [202, 178]], hb: [[250, 158], [258, 180]], h: [[262, 118], [276, 104]], v: null, bakom: 'v' }) + st('M164 60 L268 26', INK, 13) + st('M164 60 L268 26', F.sol, 5) + sh('M262 18 L288 19 L268 36Z', F.stal, 6) + armar(q, .6, a, -1, [202, 100], [198, 50])
      + ror('M132 210 V270 M196 210 V270', F.stal, 8) + rr(112, 196, 104, 24, 5, '#fff') + fl('M134 200 H154 V216 H134Z M174 200 H194 V216 H174Z', F.rod)
      + fig(p, s, { ...o, fram: 8, face: 'skrattar', blick: 9, tar: [1, 1], vb: [[42, 184], [24, 216], 50], hb: [[122, 176], [164, 172], -50], h: [[130, 150], [154, 138]], v: [[52, 142], [34, 162]] }); },
  stafett: (p) => { const s = .8, q = { ...van(p), shirt: p.shirt }, a = { hals: [78, 158], hoft: [62, 198] }, b = { hals: [232, 154], hoft: [216, 196] };
    return bana(246) + fig(q, s, { ...b, fram: 4, blick: -8, face: 'glad', tar: [1, 1], vb: [[194, 222], [162, 228], 50], hb: [[256, 210], [262, 250]], h: [[262, 176], [276, 152]] })
      + fig(p, s, { ...a, fram: 2, blick: 9, face: 'skrattar', tar: [1, 1], vb: [[50, 226], [22, 228], 50], hb: [[104, 212], [104, 252]], v: [[44, 176], [26, 198]] }) + ror('M112 198 L184 176', F.sol, 13) + armar(p, s, a, 1, [92, 208], [118, 197]) + armar(q, s, b, -1, [196, 198], [178, 181]); },
  langdhopp: (p) => { const s = .86, o = { hals: [150, 118], hoft: [136, 166] };
    return rr(10, 246, 116, 42, 10, F.rod) + rr(92, 242, 32, 20, 5, '#fff') + sh('M126 248 Q170 232 206 246 Q246 236 290 246 V276 Q290 288 278 288 H138 Q126 288 126 276Z', F.ljus) + ci(160, 266, 4, F.tra, 0) + ci(196, 274, 4, F.tra, 0) + ci(236, 262, 4, F.tra, 0) + ci(266, 274, 4, F.tra, 0)
      + st('M214 236 L206 222 M262 236 L274 218 M240 234 V228', INK, 6) + fig(p, s, { ...o, fram: 4, face: 'skrattar', blick: 9, tar: [1, 1], vb: [[180, 178], [212, 208], -28], hb: [[188, 164], [230, 196], -28], h: [[194, 128], [230, 126]], v: [[98, 120], [82, 90]] }) + fart('M60 222 Q68 200 82 184 M34 228 Q40 210 48 198'); },
  hojdhopp: (p) => { const s = .82, o = { hals: [178, 100], hoft: [130, 88] };
    return golv(280, 10, 290) + ror('M182 96 V256', F.stal, 9) + sh('M150 278 V230 L176 212 H276 Q290 212 290 226 V264 Q290 278 276 278Z', F.sjo) + st('M154 246 H286', INK, 6)
      + ror('M84 168 L182 144', F.rod, 8) + st('M104 163 L118 160 M140 154 L154 151', '#fff', 8) + ror('M84 116 V274', F.stal, 9) + ror('M66 276 H102', F.stal, 7)
      + fig(p, s, { ...o, huvud: [226, 110], lut: 84, tar: [-1, -1], fri: true, vb: [[86, 66], [58, 96], 14], hb: [[84, 84], [62, 124], 14], h: [[202, 146], [236, 178]], v: null }) + fart('M22 230 Q24 196 36 170 M46 238 Q48 212 56 194'); },
  paddla: (p) => { const s = .88, o = { hals: [150, 150], hoft: [150, 202] };
    return fig(p, s, { ...o, huvud: [150, 98], face: 'skrattar', vast: vastfarg(p) }) + sh('M10 186 Q62 206 108 204 H192 Q238 206 290 186 Q262 252 150 252 Q38 252 10 186Z', F.rod) + st('M52 218 Q150 234 248 218', '#fff', 6)
      + ror('M44 223 L256 143', F.tra, 8) + at(42, 224, 1, el(0, 0, 32, 15, F.sol), -21) + at(258, 142, 1, el(0, 0, 32, 15, F.sol), -21) + armar(p, s, o, -1, [90, 176], [104, 200]) + armar(p, s, o, 1, [214, 186], [200, 164]) + vatten(238) + vag(70, 264) + vag(182, 266) + K.droppe(24, 196, .8) + K.droppe(52, 200, .7); },
  rodd: (p) => { const s = .88, o = { hals: [150, 120], hoft: [150, 172] };
    const ara = (d) => ror([[150 + 24 * d, 152], [150 + 128 * d, 222]], F.ljus, 8) + at(150 + 118 * d, 216, 1, rr(-24, -12, 52, 24, 9, F.sol), 34 * d + (d < 0 ? 180 : 0));
    return fig(p, s, { ...o, huvud: [150, 70], face: 'skrattar', vast: vastfarg(p) }) + sh('M74 176 H226 Q222 262 150 266 Q78 262 74 176Z', F.tra) + st('M80 206 H220 M88 232 H212', INK, 6) + rr(64, 166, 172, 20, 9, F.ljus) + ara(-1) + ara(1) + st('M80 168 V188 M220 168 V188', INK, 7)
      + armar(p, s, o, -1, [88, 146], [122, 150]) + armar(p, s, o, 1, [212, 146], [178, 150]) + vatten(238) + vag(66, 266) + vag(186, 266); },
  segla: (p) => { const s = .8, o = { hals: [76, 158], hoft: [84, 200] };
    return '<g transform="rotate(-4 150 250)">' + (ror('M186 22 V212', F.tra, 8) + sh('M176 30 V184 H116 Q124 92 176 30Z', F.sol) + sh('M200 30 Q272 98 284 184 H200Z', '#fff') + st('M201 118 H254', F.rod, 12) + sh('M186 14 H160 L170 24 L160 34 H186Z', F.rod, 6)
      + st('M118 184 L118 200', INK, 5) + fig(p, s, { ...o, face: 'skrattar', blick: 8, vast: vastfarg(p), v: [[42, 184], [34, 208]] }) + ror('M12 214 L44 208', F.tra, 6) + sh('M18 208 H288 Q274 268 222 270 H60 Q28 264 18 208Z', F.rod) + st('M34 232 H278', '#fff', 7) + st('M112 200 L118 184', INK, 5) + armar(p, s, o, 1, [112, 208], [120, 184])) + '</g>' + vatten(250); },
  surfa: (p) => { const s = .84;
    return sh('M10 272 V120 C10 40 66 10 112 28 C138 40 142 68 124 80 C102 68 76 84 74 118 C74 176 140 232 290 218 V272 Q290 288 274 288 H26 Q10 288 10 272Z', F.sjo) + sh('M46 44 C64 20 92 16 114 28 C138 40 142 68 124 80 C116 72 104 74 100 66 C88 68 84 58 74 60 C66 58 58 58 46 44Z', '#fff', 7) + st('M34 122 Q36 196 98 238 M60 262 Q90 268 116 262', '#fff', 7)
      + at(204, 212, 1, sh('M-88 14 Q-60 -8 10 -10 Q62 -12 86 -22 Q80 6 40 12 Q-20 22 -88 14Z', F.sol) + st('M-60 9 Q0 6 58 -8', F.rod, 5), 0)
      + fig(p, s, { hals: [202, 128], hoft: [196, 164], fram: 2, face: 'skrattar', blick: 6, sko: p.skin, vb: [[164, 172], [162, 198], 0], hb: [[232, 172], [232, 192], -8], v: [[158, 130], [134, 150]], h: [[246, 130], [274, 112]] }); },
  dykning: (p) => { const s = .86, o = { hals: [180, 158], hoft: [128, 172] };
    const fena = (x, y, r) => at(x, y, 1, sh('M14 -11 Q18 0 14 11 L-10 13 L-48 22 Q-56 0 -48 -22 L-10 -13Z', F.sol, 7) + st('M-40 -7 L-18 -4 M-40 7 L-18 4', INK, 5), r);
    return rr(8, 8, 284, 284, 30, F.sjo) + fl('M12 258 Q80 240 150 256 T288 252 V262 Q288 288 262 288 H38 Q12 288 12 262Z', F.ljus) + st('M12 258 Q80 240 150 256 T288 252', INK, 6) + ror('M250 262 q-12 -16 0 -30 q10 -14 0 -28 M270 264 q-8 -12 0 -22', F.tall, 8)
      + at(138, 122, 1, rr(-36, -17, 72, 34, 15, F.sol) + rr(34, -8, 12, 16, 4, F.gra, 6), -14)
      + fig(p, s, { ...o, huvud: [220, 112], lut: 6, vb: [[98, 176], [70, 166]], hb: [[98, 194], [72, 202]], sko: p.skin, tar: [-1, -1], h: [[196, 208], [228, 216]], v: null,
        inre: st('M-62 -2 H62', INK, 14) + rr(-50, -24, 100, 48, 20, F.is, 8) + ogon() + rr(-17, 26, 34, 22, 9, F.gra, 6) }) + fena(72, 165, 12) + fena(72, 203, -10) + ror('M212 144 C204 176 164 172 140 124', F.gra, 5) + ci(139, 122, 8, F.stal, 6)
      + ci(168, 66, 9, F.is, 6) + ci(150, 40, 12, F.is, 6) + ci(174, 24, 7, F.is, 6)
      + at(62, 70, 1, sh('M24 0 L48 -18 Q42 0 48 18Z', F.rav, 7) + el(0, 0, 32, 20, F.rav, 7) + el(-14, -5, 4.5, 5.5, INK, 0) + st('M4 -9 Q12 0 4 9', INK, 5)); },
  hastskotsel: (p) => { const s = .82, o = { hals: [64, 174], hoft: [64, 218] };
    return golv(276, 8, 292) + at(24, 26, .9, DJUR.hast) + fig(p, s, { ...o, huvud: [62, 124], blick: 9, vb: [[52, 240], [50, 264]], hb: [[76, 240], [78, 264]], v: [[28, 204], [34, 228]] })
      + at(150, 176, 1, sh('M-22 8 L-20 22 H20 L22 8Z', F.sol, 5) + st('M-10 11 V20 M0 11 V20 M10 11 V20', INK, 4) + rr(-28, -10, 56, 20, 9, F.rod, 7), -14) + armar(p, s, o, 1, [106, 214], [142, 174]); },
  hundpromenad: (p) => { const o = { hals: [78, 162], hoft: [76, 212] };
    return K.trad(214, 262, 1.2) + grasmatta(254) + fig(p, .9, { ...o, blick: 8, face: 'glad', tar: [1, 1], vb: [[60, 236], [38, 254], 8], hb: [[98, 232], [108, 260]], v: [[40, 192], [30, 216]], h: [[118, 200], [138, 184]] })
      + stor(142, 140, .5, DJUR.hund) + st('M138 184 Q170 222 218 226', INK, 14) + st('M138 184 Q170 222 218 226', F.rod, 5) + ci(138, 184, 11, p.skin, 7); },
  cirkus: (() => { const c = { skin: '#f8d3b0', hair: F.rav, shirt: F.sol, pants: F.sjo, har: 'krull' };
    return st('M150 40 V12', INK, 8) + sh('M150 10 H184 L172 20 L184 30 H150Z', F.sol, 6) + sh('M36 128 H264 V262 H36Z', '#fff') + fl('M40 132 H72 V258 H40Z M104 132 H196 V258 H104Z M228 132 H260 V258 H228Z', F.rod) + st('M72 130 V260 M104 130 V260 M196 130 V260 M228 130 V260', INK, 5)
      + sh('M14 128 Q110 100 150 38 Q190 100 286 128 Q286 146 268 146 Q252 146 247 134 Q242 148 223 148 Q206 148 199 134 Q192 148 174 148 Q156 148 150 134 Q144 148 126 148 Q108 148 101 134 Q94 148 77 148 Q58 148 53 134 Q48 146 32 146 Q14 146 14 128Z', '#fff')
      + fl('M150 44 Q134 96 101 132 Q94 144 77 144 Q60 144 55 132 Q126 100 150 44Z M150 44 Q166 96 199 132 Q206 144 223 144 Q240 144 245 132 Q174 100 150 44Z', F.rod) + st('M150 40 Q134 96 101 134 M150 40 Q166 96 199 134 M150 40 Q126 104 53 134 M150 40 Q174 104 247 134', INK, 5) + sh('M112 262 Q118 190 150 158 Q182 190 188 262Z', F.natt)
      + el(150, 262, 138, 26, F.rod) + el(150, 256, 112, 16, F.ljus, 6) + [[34, 270], [70, 280], [230, 280], [266, 270], [150, 283], [110, 283], [190, 283]].map(([x, y]) => ci(x, y, 4, F.sol, 0)).join('')
      + fig(c, .72, { hals: [150, 194], hoft: [150, 226], hs: .86, sko: F.rod, vb: [[136, 240], [132, 254]], hb: [[164, 240], [168, 254]], v: [[108, 200], [84, 172]], h: [[192, 200], [216, 172]],
        inre: ogon() + el(0, 34, 34, 17, '#fff', 5) + sh('M-20 29 Q0 34 20 29 Q14 44 0 44 Q-14 44 -20 29Z', F.rod, 5) + ci(0, 16, 11, F.rod, 6), hatt: sh('M-26 -58 L4 -112 L30 -58 Q2 -48 -26 -58Z', F.lila) + ci(4, -112, 9, '#fff', 6) })
      + sh('M150 196 L130 184 V208Z M150 196 L170 184 V208Z', F.lila, 6) + ci(150, 196, 5, F.lila, 5) + ci(150, 216, 5, F.rod, 0); })(),
  jonglering: (p) => { const s = .92, o = { hals: [150, 176], hoft: [150, 222] };
    return golv() + fig(p, s, { ...o, huvud: [150, 126], hs: .86, face: 'skrattar', vb: [[136, 242], [132, 262]], hb: [[164, 242], [168, 262]], v: [[92, 218], [68, 190]], h: [[208, 218], [232, 190]] })
      + [[56, 148, F.rod], [44, 92, F.sol], [82, 44, F.sjo], [150, 24, F.blad], [218, 44, F.lila], [256, 100, F.rav]].map(([x, y, c]) => ci(x, y, 17, c)).join(''); },
  bradspel: (p) => { const q = van(p), s = .82, a = { hals: [82, 140], hoft: [82, 190] }, b = { hals: [218, 140], hoft: [218, 190] };
    const P = (u, v) => { const y = 176 + v * 78, w = 74 + v * 26; return [+(150 + (u * 2 - 1) * w).toFixed(1), +y.toFixed(1)]; }, r = (u1, v1, u2, v2, c) => sh([P(u1, v1), P(u2, v1), P(u2, v2), P(u1, v2)].map((k, i) => (i ? 'L' : 'M') + k.join(' ')).join(' ') + 'Z', c, 5);
    const falt = []; const C = [F.rod, F.sol, F.sjo, F.blad]; let n = 0; for (let i = 0; i < 6; i++) falt.push([i, 0]); falt.push([5, 1]); falt.push([5, 2]); for (let i = 4; i >= 0; i--) falt.push([i, 2]); falt.push([0, 1]);
    return fig(q, s, { ...b, blick: -7, face: 'glad' }) + fig(p, s, { ...a, blick: 7, face: 'skrattar' }) + ror('M44 272 V286 M256 272 V286', F.tra, 8) + sh('M34 164 H266 L292 262 H8Z', F.tra) + rr(6, 256, 288, 20, 9, F.tra) + r(-.03, -.05, 1.03, 1.05, F.gradde) + falt.map(([i, j]) => r(i / 6, j / 3, (i + 1) / 6, (j + 1) / 3, C[n++ % 4])).join('')
      + pjas(214, 206, F.lila) + pjas(150, 222, F.rav) + pjas(124, 196, F.natt) + at(262, 226, 1, rr(-17, -17, 34, 34, 8, '#fff', 6) + ci(-7, -7, 3.6, INK, 0) + ci(7, 7, 3.6, INK, 0) + ci(0, 0, 3.6, INK, 0) + ci(7, -7, 3.6, INK, 0) + ci(-7, 7, 3.6, INK, 0), 12)
      + armar(p, s, a, 1, [126, 172], [124, 168]) + armar(q, s, b, 1, [264, 172], [256, 194]); },
  boule: (p) => { const o = { hals: [92, 150], hoft: [76, 198] };
    return rr(10, 232, 280, 56, 14, F.ljus) + [[30, 256], [60, 276], [118, 278], [146, 250], [178, 280], [278, 246], [200, 248]].map(([x, y]) => ci(x, y, 4, F.gra, 0)).join('') + fig(p, .9, { ...o, fram: 8, blick: 8, tar: [1, 1], vb: [[52, 224], [44, 250]], hb: [[114, 218], [106, 252]], v: [[54, 176], [36, 196]], h: [[132, 180], [160, 158]] })
      + kula(246, 132) + fart('M196 128 H212 M200 146 L214 143') + ci(212, 254, 11, F.rod, 7) + kula(248, 242) + kula(170, 262, 23); },
  faktning: (p) => { const q = van(p), s = .82;
    const en = (r) => { const k = { ...r, shirt: '#fff', pants: '#fff', har: 'inget' }, o = { hals: [74, 162], hoft: [64, 204] };
      return fig(k, s, { ...o, fram: 4, tar: [-1, 1], sko: F.gra, vb: [[38, 226], [28, 262]], hb: [[102, 218], [108, 262]], v: [[34, 176], [24, 146]], blick: 8,
        hatt: sh('M0 -66 C52 -66 74 -34 74 4 C74 46 44 64 0 64 C-44 64 -74 46 -74 4 C-74 -34 -52 -66 0 -66Z', F.stal, 0).replace('/>', ' opacity=".5"/>') + st('M-54 -40 L36 52 M-26 -60 L62 28 M-70 -6 L-8 58 M4 -62 L70 4 M54 -40 L-36 52 M26 -60 L-62 28 M70 -6 L8 58 M-4 -62 L-70 4', '#5d6872', 4)
          + sh('M0 -66 C52 -66 74 -34 74 4 C74 46 44 64 0 64 C-44 64 -74 46 -74 4 C-74 -34 -52 -66 0 -66Z', 'none') + sh('M-67 34 Q0 70 67 34 Q64 74 34 88 H-34 Q-64 74 -67 34Z', '#fff') })
        + st('M116 186 L178 66', INK, 12) + st('M116 186 L178 66', F.stal, 4) + ci(178, 66, 6, F.rod, 5) + armar(k, s, o, 1, [98, 200], [118, 182]) + at(122, 174, 1, el(0, 0, 15, 6, F.sol, 6), 31); };
    return golv(278, 10, 290) + en(p) + K.spegla(en(q)); },
  barplockning: (p) => { const s = .9, o = { hals: [92, 160], hoft: [76, 206] };
    const buske = (x, y, s) => at(x, y, s, sh('M-66 40 C-84 20 -72 -6 -54 -8 C-54 -36 -24 -44 -8 -30 C10 -48 44 -38 46 -14 C70 -12 80 18 66 40Z', F.tall));
    return K.gran(212, 246, 1.15) + K.gran(146, 246, 1.4) + K.gran(76, 246, 1) + grasmatta(240) + buske(220, 222, .94) + [[190, 214], [204, 196], [228, 206], [252, 214], [232, 236], [202, 240], [266, 240]].map(([x, y]) => blabar(x, y)).join('')
      + fig(p, s, { ...o, fram: 6, blick: 8, tar: [1, 1], vb: [[62, 236], [30, 256], 10], hb: [[120, 214], [112, 258]], v: null }) + armar(p, s, o, 1, [142, 192], [174, 200]) + blabar(186, 208)
      + at(142, 252, 1, st('M-26 -22 Q0 -62 26 -22', INK, 6) + sh('M-30 -22 H30 L22 30 H-22Z', F.rod) + [-16, 0, 16].map((x) => blabar(x, -26, 10)).join('') + st('M-28 -12 H28', INK, 5)); },
  drake: (p) => { const s = .82, o = { hals: [76, 184], hoft: [72, 224] };
    return golv(278) + K.moln(66, 48, .7, F.is) + st('M190 178 Q232 184 218 208 Q204 232 236 250', INK, 5) + [[212, 188, 40, F.sol], [215, 213, -50, F.rod], [222, 240, 40, F.sjo]].map(([x, y, r, c]) => at(x, y, 1, sh('M0 0 L-15 -9 V9Z M0 0 L15 -9 V9Z', c, 5), r)).join('')
      + fig(p, s, { ...o, fram: -2, blick: 8, face: 'skrattar', vb: [[60, 244], [56, 264]], hb: [[86, 244], [92, 264]], v: null }) + st('M122 198 Q160 170 204 104', INK, 4)
      + at(204, 98, 1, sh('M0 -84 L56 -20 L0 80 L-56 -20Z', F.rod) + fl('M0 -78 L50 -20 H0Z', F.sol) + fl('M0 -20 H50 L0 72Z', F.sjo) + fl('M0 -20 H-50 L0 72Z', F.blad) + st('M0 -84 V80 M-56 -20 H56', INK, 6), 12) + armar(p, s, o, -1, [88, 222], [112, 206]) + armar(p, s, o, 1, [118, 216], [128, 194]); },
};
// Each picture in the middle of its surface: [dx, dy, scale]
const PASSA = { mobilspel: [5, 5, .97], stafett: [5, 4, .97], langdhopp: [3, 9, .96], rodd: [6, 9, .96], segla: [9, 6, .96], dykning: [3, 3, .98], hastskotsel: [5, -3, .97], hundpromenad: [5, 0, .97], jonglering: [0, 8, .98], bradspel: [6, 3, .96], faktning: [3, -12, .98] };
export const B = Object.fromEntries(Object.entries(bilder).map(([k, b]) => { const [x, y, z] = PASSA[k] || []; return [k, !z ? b : (p) => at(x, y, z, b(p))]; }));
