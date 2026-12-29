// More from the tales: beings, the things of kings, witches and pirates, and a few moments. The others are in 58-saga, 93-saga and 145-sagor2.
import * as K from './kit.mjs';
import { tofs, ogon, kinder, armen, blek, nacke } from './delar.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as DJUR2 } from './30-djur2.mjs';
const { figur, huvud, ben, min, F, INK, BARN, ci, el, st, sh, fl, rr, ror, at, fart } = K;
const VIT = '#ffffff', golv = K.golv(280, 12, 288);

// ---- helpers, as in 93-saga and 145-sagor2
const fg = (p, { cx = 150, s = 1, inre, hatt = '', ...o } = {}) => {
  const q = ([x, y]) => [(x - cx) / s + 150, (y - 272) / s + 272], r = { ...o }, vux = p.vuxen;
  for (const k of ['hals', 'hoft', 'huvud']) if (o[k]) r[k] = q(o[k]);
  for (const k of ['v', 'h', 'vb', 'hb']) if (o[k]) r[k] = o[k].map(q);
  r.huvud ||= r.hals ? [r.hals[0], r.hals[1] - (vux ? 54 : 64)] : [150, vux ? 78 : 104];
  if (tofs(p)) { const b = 106 * s * .84 + 6, x = cx + (r.huvud[0] - 150) * s; r.hs = Math.min(.84, o.hs || 1); r.huvud = [r.huvud[0] + (Math.min(Math.max(x, b), 300 - b) - x) / s, r.huvud[1] + 4]; }
  if (inre) r.face = 'ingen';
  r.framfor = at(r.huvud[0], r.huvud[1], (r.hs || 1) * (vux ? .84 : 1), (inre || '') + hatt, o.lut || 0) + (r.framfor || '');
  return figur(p, { ...r, s, dx: cx - 150 });
};
const stor = (x, y, s, i, r = 0, t = 1) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * t / s).toFixed(2)}"`), r); // another size, the same line
const RAM = 'M36 14 H264 Q286 14 286 36 V264 Q286 286 264 286 H36 Q14 286 14 264 V36 Q14 14 36 14Z';
const ram = (c, i) => sh(RAM, c) + i + st(RAM);
const stjarna = (x, y, r, c = F.sol, w = 6) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; return `${(x + q * Math.cos(v)).toFixed(1)} ${(y + q * Math.sin(v)).toFixed(1)}`; }).join(' L') + 'Z', c, w);
const glans = (x, y, r, c = F.sol, w = 6) => sh(`M${x} ${y - r} Q${x + r * .16} ${y - r * .16} ${x + r * .8} ${y} Q${x + r * .16} ${y + r * .16} ${x} ${y + r} Q${x - r * .16} ${y + r * .16} ${x - r * .8} ${y} Q${x - r * .16} ${y - r * .16} ${x} ${y - r}Z`, c, w);
const krona = (y = 0) => at(0, y, 1, sh('M-48 -38 L-58 -82 L-27 -64 L0 -94 L27 -64 L58 -82 L48 -38 Q0 -52 -48 -38Z', F.sol) + ci(0, -64, 7, F.rod, 5) + ci(-30, -54, 5, F.sjo, 0) + ci(30, -54, 5, F.sjo, 0));
const par = (i) => i + `<g transform="scale(-1 1)">${i}</g>`;
const flicka = (p) => ({ ...p, har: p.har === 'sjal' ? 'sjal' : 'lang' });
const laga = (x, y, s = 1, c = F.orange, k = F.sol) => at(x, y, s, sh('M0 0 C-30 -4 -26 -34 -4 -62 C2 -44 26 -30 20 -10 Q14 0 0 0Z', c, 7 / Math.max(s, .8)) + fl('M0 -5 C-12 -8 -10 -20 -1 -34 C4 -22 12 -16 9 -10 Q6 -5 0 -5Z', k));
const skalle = (x, y, s) => stor(x, y, s, ror('M-30 14 L30 36 M30 14 L-30 36', VIT, 6) + [[-32, 9], [-36, 18], [32, 9], [36, 18], [-32, 41], [-36, 32], [32, 41], [36, 32]].map(([a, b]) => ci(a, b, 5.5, VIT, 0)).join('') + sh('M-13 14 V6 C-31 -4 -25 -34 0 -34 C25 -34 31 -4 13 6 V14Z', VIT, 6) + ci(-9, -10, 6, INK, 0) + ci(9, -10, 6, INK, 0) + fl('M0 -4 L4 3 H-4Z', INK) + st('M-5 8 V13 M5 8 V13', INK, 4));
const valv = (x, y, w, h, c = INK, l = 6) => sh(`M${x - w / 2} ${y} V${y - h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y}Z`, c, l);           // an arched window or door, its foot at x, y
const flagga = (x, y, c, s = 1) => st(`M${x} ${y} V${y - 30 * s}`, INK, 7) + sh(`M${x} ${y - 32 * s} L${x + 30 * s} ${y - 22 * s} L${x} ${y - 11 * s}Z`, c, 6);
const tinnar = (x1, x2, y, n, b, c = F.stal) => { const w = (x2 - x1) / (2 * n - 1); return sh(`M${x1} ${b} V${y} ` + Array.from({ length: n }, (_, i) => `h${w} ${i < n - 1 ? `v14 h${w} v-14` : ''}`).join(' ') + ` V${b}Z`, c); };
const torn = (x, w, y, b, c) => rr(x - w / 2, y, w, b - y, 4, F.stal) + sh(`M${x - w / 2 - 9} ${y + 2} L${x} ${y - 62} L${x + w / 2 + 9} ${y + 2}Z`, c); // as in 75-platser2
const hjul = (x, y, r) => ci(x, y, r, VIT, 0) + st([0, 1, 2, 3].map((i) => { const v = i * Math.PI / 4, c = Math.cos(v) * r, s = Math.sin(v) * r; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)} L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(' '), INK, 7) + ci(x, y, r, 'none', 19) + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${F.sol}" stroke-width="7"/>` + ci(x, y, 9, F.sol, 6);
const ande = { skin: F.lila, hair: INK, shirt: F.rav, pants: F.lila, har: 'inget', vuxen: true };
const vagor = (y, c = F.sjo) => sh(`M12 ${y} ` + 'q17.25 -18 34.5 0 '.repeat(8) + 'V286 H12Z', c);

const PAPEGOJA = sh('M116 196 C104 230 100 262 106 288 Q122 284 128 268 Q134 288 148 290 C156 262 162 226 160 196Z', F.rod) + st('M130 214 L128 266', INK, 6)
  + sh('M104 100 C104 52 132 18 172 20 C210 22 228 50 222 84 C216 104 218 124 216 144 C212 190 180 216 146 216 C112 214 94 180 104 100Z', F.blad) + fl('M130 40 C150 20 192 18 212 42 C196 54 156 58 130 40Z', F.rod) + st('M104 100 C104 52 132 18 172 20 C210 22 228 50 222 84') + sh('M96 112 C82 150 88 204 116 226 C146 206 162 160 146 120 C130 104 110 104 96 112Z', F.tall) + fl('M92 160 C110 172 134 170 150 156 C148 174 142 190 133 203 C116 204 100 196 92 178Z', F.sjo) + st('M92 160 Q120 176 150 156 M94 182 Q114 200 134 200', INK, 6)
  + sh('M210 62 C238 56 256 78 250 108 Q246 122 236 126 Q234 108 222 104 Q210 100 208 88Z', F.sol) + st('M212 92 Q226 86 236 92', INK, 5) + ci(184, 70, 19, VIT, 5) + el(185, 70, 11, 14, INK, 0) + ci(181.5, 65, 4.2, VIT, 0) + st('M158 206 V222 M172 206 V222 M186 202 V220', INK, 17) + st('M158 206 V222 M172 206 V222 M186 202 V220', F.gra, 6); // as in 30-djur2, without its perch

const HONA = DJUR2.hona.slice(0, DJUR2.hona.indexOf('</g>') + 4);                    // the hen of 30-djur2 without her nest

export const B = {
  guldagget: ror('M68 160 V238 M124 160 V238', F.orange, 6) + stor(94, 112, .66, at(-150, -134, 1, HONA)) + sh('M14 244 Q40 226 80 236 Q150 222 220 236 Q260 226 286 244 C282 276 240 290 150 290 C60 290 18 276 14 244Z', F.ljus)
    + blek(sh('M96 194 C113 194 124 218 124 234 C124 250 113 258 96 258 C79 258 68 250 68 234 C68 218 79 194 96 194Z', VIT)) + sh('M210 96 C248 96 274 150 274 190 C274 230 248 256 210 256 C172 256 146 230 146 190 C146 150 172 96 210 96Z', F.sol, 9) + fl('M262 150 C278 200 262 246 214 250 C246 232 262 200 262 150Z', F.orange) + st('M168 178 Q172 146 192 126 M166 198 V202', VIT, 11)
    + sh('M14 244 Q24 238 38 236 Q60 262 100 254 Q160 264 210 254 Q250 258 268 236 Q280 240 286 244 C282 276 240 290 150 290 C60 290 18 276 14 244Z', F.ljus) + st('M44 262 L76 274 M104 268 L82 282 M126 280 L164 268 M178 280 L212 268 M226 276 L258 262', INK, 5)
    + glans(222, 48, 26) + glans(266, 84, 18) + glans(276, 34, 14),
  tummelisa: (p) => { const q = { ...flicka(p), shirt: p.shirt === F.blad ? F.sol : F.blad }, s = .74;
    return ror('M150 210 V292', F.tall, 13) + sh('M150 288 C110 290 66 272 46 226 C96 226 138 248 150 288Z', F.blad) + sh('M150 288 C190 290 234 272 254 226 C204 226 162 248 150 288Z', F.blad)
      + sh('M62 104 C40 140 60 190 110 214 H190 C240 190 260 140 238 104 C214 112 196 128 188 146 H112 C104 128 86 112 62 104Z', F.ros)
      + fg(q, { cx: 150, s, kort: true, hals: [150, 146], hoft: [150, 184], huvud: [150, 96], face: 'glad', vb: null, hb: null, v: [[112, 164], [106, 180]], h: [[188, 164], [194, 180]] })
      + sh('M58 128 C56 194 96 226 150 226 C204 226 244 194 242 128 C222 136 206 152 200 178 C190 162 170 158 150 176 C130 158 110 162 100 178 C94 152 78 136 58 128Z', F.rosa) + st('M100 178 Q104 200 118 212 M200 178 Q196 200 182 212', INK, 6) + ci(104, 176, 10, q.skin, 6) + ci(196, 176, 10, q.skin, 6)
      + at(252, 60, 1, sh('M-2 0 C-36 -36 -44 -2 -26 6 C-36 24 -10 28 -2 8Z', F.sol, 6) + sh('M2 0 C36 -36 44 -2 26 6 C36 24 10 28 2 8Z', F.sol, 6) + st('M0 -8 V18', INK, 10) + st('M0 -10 L-9 -24 M0 -10 L9 -24', INK, 5), 14); },
  pumpavagn: ror('M60 66 C36 60 30 86 46 92 M240 66 C264 60 270 86 254 92', F.tall, 7) + ror('M46 206 Q150 238 254 206', F.sol, 11) + el(72, 140, 46, 62, F.orange) + el(228, 140, 46, 62, F.orange) + el(108, 136, 48, 74, F.orange) + el(192, 136, 48, 74, F.orange) + sh('M136 62 Q142 34 122 18 L146 12 Q164 34 164 62Z', F.tall) + el(150, 136, 58, 80, F.orange)
    + valv(150, 206, 72, 116, F.sol, 7) + valv(150, 146, 42, 44, F.is, 6) + rr(129, 158, 42, 38, 5, F.orange, 6) + ci(166, 152, 4, INK, 0) + valv(74, 152, 30, 44, F.is, 6) + valv(226, 152, 30, 44, F.is, 6) + sh('M160 50 C178 24 210 26 222 42 C204 58 180 62 160 50Z', F.blad, 7)
    + hjul(74, 236, 40) + hjul(226, 236, 40) + rr(122, 214, 56, 16, 6, F.sol, 7) + glans(40, 36, 18) + glans(266, 30, 18),
  fortrollad_groda: st('M30 250 C-14 214 60 176 150 186', INK, 19) + st('M30 250 C-14 214 60 176 150 186', F.lila, 8) + stor(118, 176, .74, at(-150, -160, 1, DJUR.groda)) + stor(118, 88, .82, krona(48))
    + st('M150 270 C250 276 300 220 226 178 C196 160 180 140 196 112', INK, 19) + st('M150 270 C250 276 300 220 226 178 C196 160 180 140 196 112', F.lila, 8) + ror('M282 18 L226 74', F.brun, 9) + stjarna(212, 88, 34) + glans(256, 134, 17, F.rosa) + glans(36, 60, 18) + glans(166, 34, 16, F.rosa) + glans(262, 250, 18) + glans(22, 160, 14, F.sjo),
  haxkittel: ror('M52 276 L210 256 M90 256 L248 276', F.brun, 12) + laga(104, 262, 1.05, F.rod, F.sol) + laga(196, 262, 1.05, F.rod, F.sol) + laga(150, 268, 1.1, F.orange, F.sol)
    + ror('M196 84 L238 20', F.tra, 10) + sh('M44 96 C10 178 58 244 150 244 C242 244 290 178 256 96Z', INK) + st('M56 136 Q50 176 78 204', F.gra, 9) + st('M30 128 q-22 12 -8 34 M270 128 q22 12 8 34', INK, 9) + el(150, 92, 118, 34, INK) + el(150, 90, 98, 23, F.blad, 5)
    + sh('M66 98 V130 a10 10 0 0 0 20 0 V120 a9 9 0 0 1 18 0 V150 a11 11 0 0 0 22 0 V112Z', F.blad, 0) + ci(110, 80, 20, F.blad, 7) + ci(158, 88, 15, F.blad, 7) + ci(146, 44, 14, F.blad, 7) + ci(92, 32, 10, F.blad, 6) + ci(118, 14, 6, F.blad, 5) + ci(182, 26, 7, F.blad, 5) + st('M102 74 q3 -6 9 -6 M141 40 q2 -4 6 -4', VIT, 5),
  dvarg: (() => { const q = { skin: '#f4c9a0', hair: F.bark, shirt: F.sjo, pants: F.brun, har: 'lugg' }, x = 116;
    return golv + ror('M198 266 L242 72', F.tra, 11) + sh('M184 88 Q240 36 290 118 Q246 88 192 114Z', F.gra)
      + fg(q, { cx: x, sko: INK, hals: [x, 180], huvud: [x, 122], v: [[64, 214], [80, 238]], h: null, pa: st('M80 226 Q116 238 152 226', INK, 19) + st('M80 226 Q116 238 152 226', F.sol, 8),
        inre: sh('M-66 2 C-72 60 -54 122 0 146 C54 122 72 60 66 2 C54 20 40 22 26 22 Q0 12 -26 22 C-40 22 -54 20 -66 2Z', F.bark) + st('M-26 70 Q-24 96 -8 116 M20 72 Q20 92 8 108', F.brun, 6) + ogon(0, -4) + st('M-15 44 Q0 56 15 44', INK, 6.5) + sh('M0 28 C-16 20 -34 28 -46 46 C-24 52 -8 46 0 36 C8 46 24 52 46 46 C34 28 16 20 0 28Z', F.bark, 6) + el(0, 18, 14, 11, F.ros, 6),
        hatt: sh('M70 -6 C70 -62 40 -104 4 -110 C-30 -116 -60 -100 -88 -62 C-78 -58 -66 -58 -56 -62 C-66 -40 -70 -24 -70 -6 Q0 -34 70 -6Z', F.blad) + st('M-70 -10 Q0 -38 70 -10', INK, 22) + st('M-70 -10 Q0 -38 70 -10', F.tall, 10) + ci(-90, -58, 11, F.sol, 7) })
      + armen(q, x, 1, [144, 194], [180, 218], [210, 208]); })(),
  vatte: (() => { const q = { skin: F.stal, hair: F.gra, shirt: F.bark, pants: F.gra, har: 'inget' };
    return ram(F.is, fl('M14 74 Q150 54 286 74 V264 Q286 286 264 286 H36 Q14 286 14 264Z', F.brun) + fl('M14 62 Q150 44 286 62 V84 Q150 66 14 84Z', F.blad) + st('M14 62 Q150 44 286 62') + st('M14 86 Q150 68 286 86', INK, 5)
      + sh('M42 262 C20 200 40 112 150 104 C260 112 280 200 258 262Z', F.natt) + ci(216, 186, 50, F.sol, 0) + sh('M40 14 C44 40 40 54 18 70 L44 70 C34 110 34 130 24 156 C52 138 60 112 66 80 C84 100 110 104 150 112 C124 94 108 78 100 60 C96 44 98 30 100 14Z', F.bark)
      + fg(q, { cx: 128, s: .84, sko: F.stal, hals: [128, 208], huvud: [128, 160], hoft: [128, 236], vb: [[110, 248], [110, 258]], hb: [[146, 248], [146, 258]], v: [[92, 226], [100, 240]], h: [[176, 214], [212, 190]], pa: '',
        inre: par(sh('M52 -14 C80 -44 108 -44 122 -36 C116 -4 88 26 56 22Z', F.stal) + st('M104 -28 Q82 -18 70 2', F.gra, 6)) + ogon(0, -2) + kinder(0, 3) + st('M-20 34 Q0 48 20 34', INK, 6.5) + el(0, 18, 12, 9, F.gra, 6) + st('M-14 -54 Q-18 -74 -30 -80 M0 -56 V-82 M14 -54 Q18 -74 30 -80', F.gra, 7) })
      + st('M200 176 Q216 146 232 176', INK, 7) + rr(196, 176, 40, 50, 9, F.gradde, 7) + laga(216, 219, .56) + rr(192, 218, 48, 13, 5, F.gra, 6) + ci(216, 160, 11, q.skin, 6)); })(),
  monster_under_sangen: (p) => rr(20, 200, 260, 78, 6, F.natt, 0) + golv
    + at(150, 250, 1, par(sh('M30 -34 L52 -58 L58 -24Z', F.sol, 6)) + sh('M-80 28 C-84 -22 -48 -42 0 -42 C48 -42 84 -22 80 28Z', F.lila) + par(ci(28, -12, 18, VIT, 6) + ci(25, -8, 8, INK, 0)) + sh('M-26 12 Q0 20 26 12 Q18 26 0 26 Q-18 26 -26 12Z', '#8c2f2a', 5))
    + [66, 234].map((x) => st(`M${x - 13} 268 V282 M${x} 266 V284 M${x + 13} 268 V282`, INK, 23) + st(`M${x - 13} 268 V282 M${x} 266 V284 M${x + 13} 268 V282`, F.lila, 11) + rr(x - 20, 246, 40, 28, 12, F.lila, 0)).join('')
    + rr(10, 96, 22, 184, 10, F.tra) + rr(268, 140, 22, 140, 10, F.tra) + rr(30, 142, 240, 48, 20, VIT) + rr(16, 178, 268, 26, 9, F.tra) + rr(38, 112, 62, 44, 17, F.stal) + sh('M196 180 V160 Q196 138 218 138 H262 Q272 138 272 152 V180Z', F.rod)
    + stor(154, 66, .62, (() => { const T = tofs(p) ? .84 : 1; return figur(p, { x: 0, hals: [0, 58], huvud: [0, 0], hs: T, hoft: [0, 96], hb: [[40, 112], [2, 120]], vb: [[-40, 112], [-2, 120]], v: [[-40, 88], [-30, 106]], h: [[40, 88], [30, 106]], face: 'forvanad' }); })(), 0, .8),
  pegasus: stor(82, 262, .9, K.moln(0, 0)) + stor(212, 262, 1, K.moln(0, 0)) + stor(172, 150, .82, at(-150, -150, 1, DJUR.hast.replaceAll(F.bark, VIT).replaceAll(F.brun, F.sjo).replaceAll(F.ljus, F.rosa)))
    + sh('M168 152 C128 160 66 146 34 104 Q50 108 60 104 Q24 78 18 38 Q34 54 48 54 Q28 30 34 10 C64 30 112 44 146 82 Q164 104 168 152Z', F.is) + st('M60 104 Q94 122 124 122 M48 54 Q80 88 116 94', INK, 6) + glans(276, 34, 15),
  sjoodjur: at(8, 4, .97, ror('M34 262 C30 226 24 206 30 182', F.tall, 14) + sh('M30 190 L4 172 Q10 150 30 168 Q44 142 58 160 Q56 180 30 190Z', F.blad, 7)
    + sh('M78 186 L94 162 L110 186Z M150 168 L168 140 L186 168Z', F.blad, 6) + sh('M48 266 C50 156 138 156 140 266Z M116 266 C118 130 216 130 218 266Z', F.tall)
    + sh('M252 108 L282 116 L262 138Z M258 154 L286 170 L256 184Z', F.blad, 6) + st('M222 256 C206 200 258 170 226 86', INK, 62) + st('M222 256 C206 200 258 170 226 86', F.tall, 46) + sh('M232 34 L240 6 L254 36Z M206 32 L206 6 L224 30Z', F.sol, 6)
    + sh('M252 62 C254 92 240 108 210 108 C176 112 140 112 138 86 C138 66 164 66 182 58 C194 30 246 22 252 62Z', F.tall) + el(210, 62, 11, 14, INK, 0) + ci(206, 57, 4.4, VIT, 0) + ci(154, 78, 4, INK, 0) + st('M150 96 Q172 104 190 92', INK, 6) + fl('M206 88 a10 7 0 1 0 20 0 a10 7 0 1 0 -20 0Z', F.ros, .7)
    + vagor(248) + st('M40 270 h30 M130 274 h34 M226 268 h28', VIT, 6)),
  // the bridge half way down over the moat, held by its chain
  vindbrygga: rr(8, 214, 284, 78, 6, F.sjo, 0) + sh('M8 206 H118 V292 H8Z', F.gra) + sh('M250 206 H292 V292 H250Z', F.blad) + st('M128 246 q12 -10 24 0 t24 0 t24 0 t24 0 M140 272 q12 -10 24 0 t24 0 t24 0', VIT, 6) + st('M118 292 H250', INK)
    + tinnar(12, 112, 62, 4, 208) + valv(62, 208, 60, 108, INK) + st('M22 88 h16 M84 84 h16 M22 116 h12', F.gra, 6) + flagga(28, 60, F.rod, 1.2)
    + st('M100 88 L250 98', INK, 13) + `<path d="M100 88 L250 98" fill="none" stroke="${F.stal}" stroke-width="5" stroke-linecap="round" stroke-dasharray="9 11"/>` + ci(100, 88, 11, F.stal, 6)
    + ror('M108 204 L254 104', F.tra, 22) + st('M138 170 L152 189 M166 151 L180 170 M194 132 L208 151 M222 113 L236 132', INK, 5) + ci(108, 206, 12, F.stal, 7) + ci(250, 100, 9, F.stal, 6),
  slottstorn: golv + sh('M82 280 V266 Q82 254 96 254 H204 Q218 254 218 266 V280Z', F.gra) + rr(104, 124, 92, 132, 4, F.stal) + tinnar(86, 214, 98, 5, 134) + sh('M94 98 L150 28 L206 98Z', F.rod) + flagga(150, 42, F.sol, 1.05)
    + valv(150, 256, 42, 54, F.brun, 7) + ci(161, 232, 3.5, F.sol, 0) + valv(128, 192, 20, 34, F.natt, 6) + valv(170, 174, 20, 34, F.natt, 6) + valv(150, 92, 20, 28, F.natt, 6) + st('M116 212 h12 M178 206 h10 M114 152 h12 M140 152 h10 M178 236 h10 M112 238 h10', F.gra, 6),
  tron: sh('M20 286 V262 H280 V286Z', F.gra) + sh('M44 262 V242 H256 V262Z', F.stal) + sh('M84 150 V74 L70 44 L104 58 L124 24 L150 50 L176 24 L196 58 L230 44 L216 74 V150Z', F.sol) + [[70, 42], [124, 22], [176, 22], [230, 42]].map(([x, y]) => ci(x, y, 10, F.rod, 6)).join('') + sh('M84 140 H216 V206 H84Z', F.sol) + sh('M104 176 V98 Q104 74 128 74 H172 Q196 74 196 98 V176Z', F.rod, 7) + [[128, 100], [172, 100], [150, 122], [128, 144], [172, 144]].map(([x, y]) => ci(x, y, 5, F.sol, 0)).join('')
    + rr(76, 198, 148, 44, 6, F.sol) + st('M104 220 H196', F.orange, 7) + rr(82, 162, 136, 38, 16, F.rod) + [62, 238].map((x) => rr(x - 14, 150, 28, 92, 8, F.sol) + ci(x, 146, 21, F.sol) + ci(x, 146, 8, F.rod, 5)).join(''),
  // the king's hand with an ermine cuff
  spira: sh('M290 312 C292 246 262 204 220 186 L196 246 C214 262 222 284 222 312Z', F.rod) + sh('M224 178 L250 190 Q246 224 222 256 L192 242 Q214 214 224 178Z', VIT, 7) + [[226, 202], [214, 228], [234, 216]].map(([x, y]) => el(x, y, 3.5, 6, INK, 0)).join('')
    + at(150, 150, 1, ror('M0 -52 V138', F.sol, 17) + st('M-10 -30 H10 M-10 118 H10', INK, 7) + ci(0, 140, 14, F.sol, 7) + sh('M-20 -44 C-60 -62 -58 -104 -44 -116 C-42 -92 -24 -84 0 -84 C24 -84 42 -92 44 -116 C58 -104 60 -62 20 -44Z', F.sol) + ci(0, -92, 32, F.rod) + st('M-14 -100 Q-10 -110 0 -112', VIT, 7) + sh('M-11 -124 L-14 -140 L0 -132 L14 -140 L11 -124Z', F.sol, 5), -14)
    + sh('M210 200 L196 236 C176 244 146 232 142 214 C138 198 150 184 172 186 Z', '#f4c9a0', 7) + st('M146 200 H176 M144 214 H174 M152 228 H176', INK, 5) + glans(222, 50, 22) + glans(40, 72, 18) + glans(210, 110, 13),
  piratflagga: ror('M36 18 V282', F.tra, 11) + ci(36, 18, 9, F.sol, 6) + sh('M44 34 C90 12 130 60 176 40 C216 22 250 30 288 44 C276 92 278 146 288 196 C244 178 214 176 176 194 C132 214 90 168 44 192Z', INK) + skalle(166, 112, 1.72),
  krokhand: ror('M196 104 V72 C196 14 284 22 270 82 Q262 108 240 100', F.stal, 15).replace(/M196 104/g, 'M196 120') + sh('M150 172 L176 114 L228 136 L206 196Z', F.gra) + st('M168 134 L220 156', INK, 6)
    + sh('M8 300 V212 L122 140 L212 200 L128 300Z', F.rod) + sh('M124 122 Q104 136 108 150 Q96 158 102 172 L190 232 Q206 232 206 218 Q222 212 218 196 Q230 186 220 174Z', VIT) + st('M92 188 L170 244', F.sol, 9) + ci(80, 226, 11, F.sol, 6) + ci(108, 250, 11, F.sol, 6),
  papegoja_pa_axeln: (p) => { const T = tofs(p) ? .86 : 1.14, q = { ...p, shirt: VIT };
    return at(4, 0, 1, ror('M104 196 V232', p.skin, 30) + sh('M6 306 C6 250 40 230 78 226 Q104 248 132 226 H214 C254 232 268 262 268 306Z', q.shirt) + st('M14 262 Q104 288 262 262 M10 290 Q110 312 266 290', F.rod, 12) + sh('M6 306 C6 250 40 230 78 226 Q104 248 132 226 H214 C254 232 268 262 268 306Z', 'none')
      + huvud(tofs(p) ? 104 : 96, 138, p, 'glad', { s: T, blick: 7 }) + at(226, 226, 1, stor(0, 0, .74, at(-172, -224, 1, PAPEGOJA)))); },
  // rises out of the bottle, the tail still in it
  ande_i_flaskan: (() => { const f = 'M130 146 H170 V184 C206 190 234 206 234 240 Q234 288 200 288 H100 Q66 288 66 240 C66 206 94 190 130 184Z';
    return fg(ande, { cx: 150, s: .72, hals: [150, 96], hoft: [150, 118], huvud: [150, 62], hs: 1, face: 'ingen', vb: null, hb: null, v: [[104, 116], [80, 88]], h: [[196, 116], [220, 88]], kort: true,
      pa: at(0, -80, 1, fl('M138 124 H162 L156 196 H144Z', F.lila) + st('M136 110 L144 170 M164 110 L156 170', INK, 6) + st('M108 162 Q150 178 192 162', INK, 21) + st('M110 162 Q150 178 190 162', F.sol, 9)),
      inre: ogon(0, 0) + kinder(0, 2) + st('M-17 38 Q0 52 17 38', INK, 6) + st('M0 26 C-10 36 -30 36 -38 22 M0 26 C10 36 30 36 38 22', INK, 8),
      hatt: sh('M-72 -14 C-88 -56 -44 -92 0 -90 C44 -92 88 -56 72 -14 Q0 -42 -72 -14Z', F.gradde) + st('M-62 -24 C-46 -56 -14 -72 10 -84 M62 -24 C48 -50 22 -64 -4 -72', INK, 6) + ci(0, -42, 13, F.rod, 6) })
    + sh(f, F.is) + sh('M134 130 H166 L163 190 C164 206 206 212 206 240 C206 272 122 278 98 260 Q84 242 104 232 Q122 248 158 240 C168 230 136 220 137 190Z', F.lila, 7) + st('M84 244 Q86 220 106 208', VIT, 8) + sh(f, 'none') + rr(118, 142, 64, 17, 8, F.sjo)
    + at(264, 268, 1, sh('M-14 -18 H14 L10 18 H-10Z', F.tra, 7), 90) + glans(38, 60, 20) + glans(262, 48, 22) + glans(34, 180, 15); })(),
  magisk_spegel: sh('M104 262 H196 L214 290 H86Z', F.sol) + sh('M150 8 L166 26 H134Z', F.sol, 6) + el(150, 146, 108, 126, F.sol) + el(150, 146, 84, 102, F.is) + sh('M150 68 C200 68 216 100 214 138 C212 184 184 222 150 222 C116 222 88 184 86 138 C84 100 100 68 150 68Z', F.lila, 7) + at(150, 140, 1.1, min('glad')) + st('M80 118 Q84 90 100 74', VIT, 8)
    + ci(150, 28, 14, F.rod, 7) + [[56, 90], [56, 202], [244, 90], [244, 202]].map(([x, y]) => ci(x, y, 9, F.sjo, 6)).join('') + ci(150, 264, 10, F.sjo, 6) + glans(30, 42, 22) + glans(272, 40, 20) + glans(276, 262, 18) + glans(26, 262, 16, F.rosa),
  // the head, the hand and the feet are there; where the cloak hangs one sees the wall behind
  osynlighetsmantel: (p) => { const d = (a, c = INK, w = 7) => `<path d="${a}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="11 15"/>`;
    return ram(F.gradde, [50, 100, 150, 200, 250].map((x) => fl(`M${x - 10} 17 H${x + 10} V212 H${x - 10}Z`, F.rosa)).join('') + fl('M17 212 H283 V264 Q283 283 264 283 H36 Q17 283 17 264Z', F.ljus) + st('M14 212 H286')
      + ben(p, [132, 246], [132, 252], [130, 262], -1) + ben(p, [172, 246], [172, 252], [174, 262], 1) + fl('M102 236 Q150 246 204 236 V217 H102Z', F.ljus) + d('M118 238 H188')
      + d('M178 148 C218 160 236 194 244 232 M178 170 C188 190 190 210 188 228', F.lila, 10)
      + sh('M124 146 C84 150 42 168 30 206 C26 224 30 242 38 254 Q66 266 100 252 C88 220 98 180 132 160Z', F.lila) + stjarna(68, 192, 14, F.sol, 5) + stjarna(62, 234, 11, F.sol, 5) + stjarna(100, 166, 8, F.sol, 4)
      + huvud(150, 94, p, 'skrattar', { s: tofs(p) ? .84 : .98 }) + ror('M122 154 Q150 170 178 154', F.lila, 11) + ci(150, 164, 10, F.sol, 6) + ci(102, 212, 13, p.skin, 7)); },
  supermantel: (p) => at(-55, -40, 1.18, blek(ben(p, [134, 226], [132, 246], [130, 262], -1) + ben(p, [166, 226], [168, 246], [170, 262], 1) + nacke(150, 116, p, tofs(p) ? .8 : .86))
    + sh('M118 154 Q150 170 182 154 C210 164 218 190 236 212 Q256 232 288 226 Q278 254 248 256 Q222 280 194 262 Q168 286 142 262 Q114 280 78 256 C90 220 92 176 118 154Z', F.rod) + st('M198 186 C206 214 222 236 246 254 M108 188 Q104 226 106 258', '#8c2f2a', 5) + ror('M120 156 Q150 172 180 156', F.sol, 9) + stjarna(154, 214, 34, F.sol, 6)) + fart('M12 176 H36 M8 208 H30'),
  tidsmaskin: (p) => rr(10, 10, 280, 280, 30, F.natt) + `<path d="M150 128 C150 106 186 106 188 134 C190 172 124 180 104 140 C84 88 146 48 198 70 C258 96 262 184 206 222 C140 260 46 224 34 144 C28 96 50 56 84 34" fill="none" stroke="${F.lila}" stroke-width="15" stroke-linecap="round"/>` + st('M262 44 C284 80 284 220 244 262 M34 214 C44 246 70 270 100 278', F.sjo, 12)
    + ror('M70 214 V150', F.stal, 9) + K.klocka(72, 104, 50, [-.36, -.26], [.08, -.66]) + st('M72 62 V68 M72 140 V146 M30 104 H36 M108 104 H114', INK, 5)
    + fg(p, { cx: 176, s: .74, hals: [174, 172], hoft: [174, 216], vb: null, hb: null, face: 'skrattar', blick: 6, v: [[148, 194], [160, 208]], h: null })
    + ror('M250 214 V160', F.stal, 8) + armen(p, 176, .74, [194, 182], [220, 196], [246, 168]) + ci(250, 150, 12, F.rod, 6)
    + sh('M30 196 H272 Q282 196 280 208 C274 244 254 262 226 262 H76 C48 262 28 244 22 208 Q20 196 30 196Z', F.orange) + rr(64, 212, 172, 28, 9, F.gradde, 6) + [84, 106, 128].map((x, i) => ci(x, 226, 7, [F.rod, F.blad, F.sjo][i], 4)).join('') + st('M152 218 V234 M168 218 V234 M184 218 V234 M200 218 V234 M216 218 V234', INK, 5) + ror('M74 278 H226 M96 262 V276 M204 262 V276', F.stal, 7),
  dinosaurieagg: sh('M18 274 Q30 236 80 240 H220 Q270 236 282 274 Q270 292 150 292 Q30 292 18 274Z', F.tra) + st('M40 268 L84 256 M96 280 L140 262 M170 282 L214 262 M222 276 L260 262', INK, 6)
    + sh('M118 190 C112 150 118 120 122 96 C122 58 150 46 178 48 C216 50 238 76 234 98 C230 118 204 122 180 118 C176 140 182 170 190 190Z', F.blad) + fl('M168 122 C166 146 172 168 178 186 H152 C150 160 154 140 158 118Z', F.sol) + st('M176 118 C172 140 178 166 186 186') + el(172, 80, 10, 13, INK, 0) + ci(168, 75, 4, VIT, 0) + ci(220, 80, 4, INK, 0) + st('M196 102 Q210 106 222 98', INK, 6) + fl('M172 102 a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z', F.ros, .8) + [[134, 112, 7], [138, 140, 6], [130, 160, 5]].map(([x, y, r]) => ci(x, y, r, F.tall, 0)).join('')
    + at(146, 40, 1, sh('M-40 18 C-38 -14 -16 -30 4 -30 C28 -28 44 -6 46 16 L32 8 L20 22 L6 8 L-8 24 L-24 10Z', F.gradde), -12) + sh('M64 158 L86 178 L104 158 L126 182 L150 160 L174 182 L196 158 L214 178 L236 158 C250 224 214 270 150 270 C86 270 50 224 64 158Z', F.gradde) + [[96, 210, 13], [142, 226, 10], [196, 206, 14], [176, 246, 8], [110, 246, 8], [150, 196, 6]].map(([x, y, r]) => ci(x, y, r, F.sjo, 0)).join(''),
  sabeltandad_tiger: at(-4, -4, 1, DJUR.tiger.replaceAll(F.orange, F.tra)) + [180, 220].map((x) => sh(`M${x - 11} 138 Q${x} 142 ${x + 11} 138 Q${x + 12} 176 ${x} 204 Q${x - 12} 176 ${x - 11} 138Z`, VIT, 7)).join(''),
  lyckligt_slut: (() => { const a = { ...BARN.sara, har: 'lang', shirt: F.ros }, b = { ...BARN.nils, shirt: F.sjo, pants: F.natt }, s = .66, slott = (x, c) => rr(x - 25, 92, 50, 140, 4, F.stal) + sh(`M${x - 34} 94 L${x} 40 L${x + 34} 94Z`, c) + flagga(x, 44, F.sol, .8);
    return sh('M20 230 V100 Q20 12 108 12 H192 Q280 12 280 100 V230Z', F.orange) + ci(150, 150, 84, F.sol, 0) + slott(52, F.lila) + slott(248, F.lila)
      + at(0, -44, 1, fg(b, { cx: 194, s, hatt: krona(4), v: [[166, 226], [150, 238]], h: [[222, 220], [226, 240]], blick: -6, sko: INK, pa: st('M114 210 Q150 224 186 210', F.sol, 9) })
        + fg(a, { cx: 106, s, hatt: krona(2), kort: true, v: [[78, 222], [72, 238]], h: [[134, 226], [150, 238]], blick: 6, pa: sh('M134 160 C116 172 118 198 114 208 C76 220 48 250 40 272 Q150 292 260 272 C252 250 224 220 186 208 C182 198 184 172 166 160Z', F.ros) + st('M114 208 Q150 222 186 208', F.sol, 9) }) + ci(150, 238, 9, b.skin, 6)) + K.hjarta(150, 54, .95)
      + sh('M34 236 H280 V280 H34Z', VIT) + st('M44 250 H272 M44 264 H272', F.gra, 5) + ror('M284 230 H40 Q18 230 18 257 Q18 284 40 284 H284', F.rod, 11); })(),
};
