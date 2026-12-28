// Places 3: buildings and what stands in a town or a garden. Shops share one front and are told apart by the window and the drawn sign.
import * as K from './kit.mjs';
import { barn, armen, van, tofs, blek, inte, inom } from './delar.mjs';
import { B as B1 } from './1-morgon.mjs';
import { B as B5 } from './5-skola-platser.mjs';
import { B as B6 } from './6-mat.mjs';
import { B as B9 } from './9-fordon-fest.mjs';
import { B as B30 } from './30-djur2.mjs';
import { B as B38 } from './38-hemma3.mjs';
import { B as B45 } from './45-hemma4.mjs';
import { B as B46 } from './46-klader.mjs';
import { B as B57 } from './57-lek.mjs';
const { figur, huvud, F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff', golv = K.golv(278, 14, 286);

// ---- helpers
const V = (o) => ({ ...K.VUXEN.mamma, ...o });
const linje = (i, k) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`);
// a finished picture made small: its point ax, ay lands on x, y; the line is w times the ordinary one
const lit = (i, s, x, y, { ax = 150, ay = 150, w = .72, sp = false } = {}) => at(x, y, 1, `<g transform="scale(${sp ? -s : s} ${s}) translate(${-ax} ${-ay})">${linje(i, w / s)}</g>`);
const vuxen = (p, cx, s, o = {}) => at(cx - 150 * s, 272 * (1 - s), s, linje(figur(p, o), Math.max(1, .74 / s)));
const RAM = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';
const rum = (vagg, golvet, y, i) => sh(RAM, vagg) + sh(`M16 ${y} H284 V264 Q284 284 264 284 H36 Q16 284 16 264Z`, golvet) + i + st(RAM);
const mark = (y, c = F.blad, y2 = 286) => sh(`M12 ${y + 10} Q12 ${y} 22 ${y} H278 Q288 ${y} 288 ${y + 10} V${y2 - 12} Q288 ${y2} 276 ${y2} H24 Q12 ${y2} 12 ${y2 - 12}Z`, c);
const markis = (x, y, n, b, h, c) => Array.from({ length: n }, (_, i) => sh(`M${x + i * b} ${y} H${x + (i + 1) * b} V${y + h - b / 2} a${b / 2} ${b / 2} 0 0 1 ${-b} 0Z`, i % 2 ? VIT : c, 7)).join('');
const lok = (x, y, w, h, c, l = 7) => sh(`M${x - w / 2} ${y} V${y - h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y}Z`, c, l);      // an arched door or window, its foot at x, y
const eld = (x, y, s = 1) => at(x, y, s, linje(sh('M0 0 C-40 0 -46 -36 -26 -58 C-22 -48 -16 -46 -12 -48 C-18 -74 -2 -92 12 -100 C10 -76 40 -62 38 -30 C38 -10 24 0 0 0Z', F.rav) + sh('M2 -4 C-18 -4 -20 -24 -4 -44 C2 -32 20 -30 18 -16 C17 -8 12 -4 2 -4Z', F.sol, 5), 1 / Math.max(s, 1)));
const blomma = (x, y, c, h = 16) => st(`M${x} ${y} v${h}`, F.tall, 5) + ci(x, y, 7.5, c, 5) + ci(x, y, 2.5, F.sol, 0);
const lapp = (x, y, r = 14) => st(`M${x} ${y} L${x + 3} ${y + 9}`, INK, 4) + at(x + 5, y + 17, 1, sh('M-9 -6 L0 -13 L9 -6 V15 H-9Z', F.sol, 5) + ci(0, -4, 1.8, INK, 0), r); // a price tag, as in loppis
const stjarna = (x, y, r, c = F.sol, w = 5) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .52 : r; return `${(x + Math.cos(v) * q).toFixed(1)} ${(y + Math.sin(v) * q).toFixed(1)}`; }).join(' L') + 'Z', c, w);
const flagga = (x, y, c) => st(`M${x} ${y} V${y - 26}`, INK, 6) + sh(`M${x} ${y - 28} L${x + 24} ${y - 20} L${x} ${y - 11}Z`, c, 5);
const pase = (x, y, c, s = 1) => at(x, y, s, st('M-8 2 V-6 Q-8 -14 0 -14 Q8 -14 8 -6 V2', INK, 5) + sh('M-16 0 H16 L18 36 H-18Z', c, 6));      // a shopping bag, its handle at x, y

// ---- the castle: a wall with teeth from x1 to x2, the top of the teeth at y
const tinnar = (x1, x2, y, n, b) => { const w = (x2 - x1) / (2 * n - 1); return sh(`M${x1} ${b} V${y} ` + Array.from({ length: n }, (_, i) => `h${w} ${i < n - 1 ? `v14 h${w} v-14` : ''}`).join(' ') + ` V${b}Z`, F.stal); };
const torn = (x, w, y, b, c) => rr(x - w / 2, y, w, b - y, 4, F.stal) + sh(`M${x - w / 2 - 9} ${y + 2} L${x} ${y - 62} L${x + w / 2 + 9} ${y + 2}Z`, c);

// ---- the fence and the gate: the same drawing, the word's part in full colour
const planka = (x, y1, y2, w, c) => sh(`M${x - w / 2} ${y2} V${y1 + 14} L${x} ${y1} L${x + w / 2} ${y1 + 14} V${y2}Z`, c, 7);
const staketet = [[10, 88], [212, 290]].map(([a, b]) => rr(a, 152, b - a, 17, 5, F.tra, 7) + rr(a, 214, b - a, 17, 5, F.tra, 7)).join('') + [26, 56, 244, 274].map((x) => planka(x, 116, 262, 22, F.ljus)).join('');
const stolpar = [88, 212].map((x) => rr(x - 12, 92, 24, 176, 5, F.brun, 7) + ci(x, 86, 14, F.brun, 7)).join('');
const grinden = rr(100, 150, 100, 17, 4, F.rod, 7) + rr(100, 222, 100, 17, 4, F.rod, 7) + ror('M108 226 L192 162', F.rod, 9) + [[116, 122], [139, 110], [162, 110], [185, 122]].map(([x, y]) => planka(x, y, 256, 18, F.rav)).join('') + rr(180, 184, 34, 13, 5, F.sol, 6) + rr(92, 150, 20, 13, 4, INK, 0) + rr(92, 224, 20, 13, 4, INK, 0);
const gras = sh('M12 262 Q12 254 22 254 H278 Q288 254 288 262 V276 Q288 288 276 288 H24 Q12 288 12 276Z', F.blad);
const gangen = sh('M104 256 H196 L222 288 H78Z', F.ljus);

// ---- the shops
const butik = (c, skylt, fonster, dorr) => golv + rr(26, 74, 248, 202, 6, F.gradde) + rr(38, 124, 156, 122, 6, F.is) + fonster + st('M38 246 H194', INK, 8) + rr(30, 244, 172, 14, 5, c, 7) + rr(208, 124, 54, 152, 6, dorr) + rr(219, 138, 32, 62, 4, F.is, 6) + ci(218, 220, 4, INK, 0)
  + markis(18, 72, 6, 44, 44, c) + rr(78, 10, 144, 64, 14, VIT) + skylt;
const omslag = (x, y, c, i, r = 0) => at(x, y, 1, rr(-20, -28, 40, 56, 4, c, 6) + st('M-13 -26 V26', INK, 4) + i, r);                   // a book from the front, a picture on the cover
const ryggar = (x, y, bocker) => { let u = '', n = x; for (const [w, h, c] of bocker) { u += rr(n, y - h, w, h, 2, c, 5); n += w; } return u; };

// ---- people who live and work here
const TANT = { ...K.VUXEN.mormor }, FARBROR = V({ skin: '#9a5f3a', hair: '#e3e1dd', shirt: F.rav, pants: F.natt, har: 'krull', skagg: true });
const VARD = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.sjo, pants: F.sjo, har: 'knut' });
const FORSALJARE = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.tall, har: 'knut' });
const TJANSTEMAN = V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.lila, har: 'page' });
const STEN = { skin: F.stal, hair: F.gra, shirt: F.stal, pants: F.stal, har: 'lugg', vuxen: true };

// ---- the signs on a toilet door, the feet at y 0
const man = (x, y, s, c = VIT) => at(x, y, s, ci(0, -68, 9, c, 0) + st('M0 -46 V-28', c, 21) + st('M-15 -48 V-26 M15 -48 V-26', c, 7) + st('M-6 -26 V-3 M6 -26 V-3', c, 9));
const dam = (x, y, s, c = VIT) => at(x, y, s, ci(0, -68, 9, c, 0) + `<path d="M-7 -52 H7 L20 -20 H-20Z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>` + st('M-12 -50 L-23 -28 M12 -50 L23 -28', c, 7) + st('M-6 -20 V-3 M6 -20 V-3', c, 8));
const rullf = (x, y, s, c = VIT) => at(x, y, s, ci(-6, -68, 9, c, 0) + st('M-6 -50 V-26 H14 L24 -4 H31', c, 9) + st('M-6 -42 H11', c, 7) + st('M-15 -36 A20 20 0 1 0 13 -13', c, 7));

const gravsten = (x, y, s, i) => at(x, y, s, sh('M-26 0 V-44 Q-26 -70 0 -70 Q26 -70 26 -44 V0Z', F.stal, 7 / s) + rr(-34, -8, 68, 14, 4, F.gra, 7 / s) + i);
const lykta = (x, y, s = 1) => at(x, y, s, st('M-8 -40 Q0 -52 8 -40', INK, 5) + sh('M-14 -30 L-8 -40 H8 L14 -30Z', F.gra, 6) + rr(-13, -30, 26, 30, 3, F.sol, 6) + sh('M0 -23 Q-8 -11 0 -5 Q8 -11 0 -23Z', F.rav, 4));

const alla = {
  slott: golv + torn(150, 66, 84, 200, F.sjo) + flagga(150, 24, F.rod) + sh('M140 122 V108 a10 10 0 0 1 20 0 V122Z', INK, 5) + tinnar(74, 226, 142, 5, 276) + torn(48, 60, 108, 276, F.rod) + torn(252, 60, 108, 276, F.rod) + flagga(48, 48, F.sol) + flagga(252, 48, F.sol)
    + [48, 252].map((x) => sh(`M${x - 9} 160 V144 a9 9 0 0 1 18 0 V160Z`, INK, 5) + st(`M${x - 28} 196 h14 M${x + 8} 226 h16 M${x - 26} 250 h14`, F.gra, 5)).join('') + st('M92 184 h14 M196 190 h14 M90 240 h12 M200 246 h12', F.gra, 5) + lok(150, 276, 76, 92, F.brun, 8) + st('M131 200 V274 M150 188 V274 M169 200 V274 M114 222 H186 M114 248 H186', INK, 5),
  fyr: sh(RAM, F.natt) + sh('M126 66 L22 26 V112Z', F.sol, 0).replace(/stroke="[^"]*"/, '') + sh('M174 66 L278 26 V112Z', F.sol, 0).replace(/stroke="[^"]*"/, '') + sh('M16 236 q17 -14 34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t30 0 V264 Q284 284 264 284 H36 Q16 284 16 264Z', F.sjo)
    + sh('M70 262 Q74 226 108 228 Q150 206 192 228 Q228 226 232 262 Q150 280 70 262Z', F.gra) + sh('M112 236 L126 98 H174 L188 236Z', VIT) + fl('M119 168 H181 L184 200 H116Z M125 110 H175 L178 138 H122Z', F.rod) + st('M112 236 L126 98 H174 L188 236Z') + lok(150, 234, 24, 30, F.brun, 6) + rr(112, 88, 76, 14, 5, F.gra) + rr(130, 50, 40, 38, 4, F.sol) + st('M150 52 V86', INK, 5) + sh('M120 52 L150 22 L180 52Z', F.rod) + st('M34 262 q9 -8 18 0 M246 262 q9 -8 18 0', VIT, 6) + st(RAM),
  vaderkvarn: mark(252) + sh('M98 262 L118 116 H182 L202 262Z', F.gradde) + sh('M112 118 Q114 70 150 70 Q186 70 188 118Z', F.rod) + lok(150, 262, 40, 58, F.brun) + rr(138, 158, 24, 26, 4, F.is, 6)
    + [14, 104, 194, 284].map((r) => at(150, 104, 1, rr(3, -98, 30, 74, 3, VIT, 6) + st('M18 -96 V-26 M6 -74 H30 M6 -50 H30', INK, 4) + ror('M0 0 V-98', F.tra, 5), r)).join('') + ci(150, 104, 12, F.sol) ,
  igloo: sh(RAM, F.sjo) + sh('M16 226 Q90 210 150 222 Q220 212 284 228 V264 Q284 284 264 284 H36 Q16 284 16 264Z', VIT) + [[40, 60], [84, 34], [226, 36], [262, 70], [36, 124], [150, 40]].map(([x, y]) => ci(x, y, 6, VIT, 0)).join('')
    + sh('M52 252 C48 130 96 78 158 78 C220 78 268 130 262 252Z', VIT) + st('M56 206 H260 M66 160 H250 M92 116 H222 M120 118 V158 M176 118 V158 M92 162 V204 M206 162 V204 M236 208 V250 M158 80 V114', F.sjo, 6) + st('M52 252 C48 130 96 78 158 78 C220 78 268 130 262 252')
    + sh('M84 262 V214 Q84 164 138 164 Q192 164 192 214 V262Z', F.is) + st('M98 180 L112 194 M138 166 V184 M178 180 L164 194 M86 222 H106 M190 222 H170', F.sjo, 5) + lok(138, 262, 58, 70, F.natt, 8) + st('M44 262 H270', INK, 8) + st(RAM),
  talt: K.gran(52, 224, .74) + K.gran(248, 224, .74) + mark(216) + st('M150 44 L18 262 M150 44 L282 262', INK, 5) + ror('M16 254 L24 272 M284 254 L276 272', F.stal, 5) + sh('M34 266 L150 48 L266 266Z', F.rav) + sh('M96 266 L150 128 L204 266Z', F.natt) + sh('M118 266 V250 Q118 236 134 236 H166 Q182 236 182 250 V266Z', F.sjo, 7) + rr(128, 226, 44, 18, 9, VIT, 6)
    + sh('M150 124 L92 266 H70 Q104 218 150 124Z', F.sol, 7) + sh('M150 124 L208 266 H230 Q196 218 150 124Z', F.sol, 7) + st('M150 48 L138 28 M150 48 L162 28', INK, 9),
  lagenhetshus: K.trad(46, 278, .56) + K.trad(254, 278, .56) + golv + rr(60, 22, 180, 254, 6, F.ros) + rr(50, 12, 200, 18, 6, F.gra)
    + [0, 1, 2, 3, 4].map((r) => [92, 150, 208].map((x, k) => { const y = 38 + r * 47; if (k === 1) return r === 4 ? '' : rr(x - 13, y + 4, 26, 28, 3, F.is, 6); return rr(x - 17, y, 34, 34, 3, F.is, 6) + st(`M${x} ${y} V${y + 30}`, INK, 4) + rr(x - 23, y + 18, 46, 20, 3, [F.sol, F.gradde][(r + k / 2) % 2], 6) + ((r + k) % 3 ? '' : ci(x - 11, y + 13, 6, F.tall, 4) + ci(x + 1, y + 12, 6, F.rod, 4)); }).join('')).join('') + rr(132, 228, 36, 48, 4, F.brun, 7) + st('M150 230 V274', INK, 5),
  villa: mark(228) + K.trad(240, 244, .8) + [[218, 146], [242, 134], [262, 156], [236, 172], [258, 184]].map(([x, y]) => ci(x, y, 8, F.rod, 5)).join('') + rr(150, 30, 26, 54, 4, F.bark) + rr(34, 116, 162, 134, 5, F.sol) + sh('M14 122 L115 30 L216 122Z', F.brun) + ci(115, 88, 15, F.is, 6) + [66, 115, 164].map((x) => K.fonster(x - 15, 130, 30, 34).replace(/stroke-width="7"/, 'stroke-width="5"')).join('') + st('M36 176 H194', INK, 5)
    + rr(98, 190, 36, 60, 4, F.rod, 7) + ci(126, 222, 3, INK, 0) + K.fonster(48, 192, 36, 36) + K.fonster(148, 192, 36, 36) + sh('M98 250 H134 L150 286 H82Z', F.ljus, 7) + [26, 46, 66].map((x) => ci(x, 254, 13, F.tall, 6)).join('') + [172, 194, 216, 238, 260].map((x) => planka(x, 240, 274, 14, VIT)).join('') + st('M164 262 H270', INK, 5),
  skorsten: blek(rr(46, 236, 208, 50, 4, F.gradde) + K.fonster(82, 250, 40, 30) + sh('M14 250 L150 146 L286 250Z', F.rod)) + sh('M176 96 H244 V218 L176 166Z', F.rav) + st('M178 122 H242 M178 148 H242 M190 174 H242 M212 198 H242 M210 98 V120 M194 124 V146 M226 124 V146 M210 150 V172 M226 176 V196', INK, 5) + rr(164, 80, 92, 24, 6, F.gra)
    + K.moln(222, 50, .74, F.stal) + K.moln(150, 38, .66, F.stal) + K.moln(84, 30, .5, F.stal),
  oppen_spis: rum(F.gradde, F.ljus, 240, rr(38, 88, 224, 164, 4, F.rav) + st('M42 118 H258 M42 148 H92 M42 178 H84 M42 208 H84 M208 148 H258 M216 178 H258 M216 208 H258 M74 90 V116 M122 90 V116 M178 90 V116 M226 90 V116 M62 150 V176 M238 150 V176 M62 210 V238 M238 210 V238', INK, 5)
    + sh('M84 252 V174 Q84 126 150 126 Q216 126 216 174 V252Z', F.natt) + eld(118, 236, .72) + eld(184, 236, .72) + eld(150, 238, 1.05) + ror('M104 240 L190 226 M112 226 L196 240', F.brun, 13) + rr(22, 72, 256, 24, 7, F.tra) + rr(30, 246, 240, 20, 6, F.gra) + [52, 248].map((x) => rr(x - 8, 38, 16, 32, 4, VIT, 6) + sh(`M${x} 18 Q${x - 9} 30 ${x} 34 Q${x + 9} 30 ${x} 18Z`, F.sol, 5)).join('') + rr(116, 26, 68, 42, 4, F.tra, 6) + rr(127, 36, 46, 22, 2, F.is, 5)),
  staket: blek(gras) + [152, 214].map((y) => rr(10, y, 280, 18, 6, F.tra, 7)).join('') + [30, 70, 110, 150, 190, 230, 270].map((x) => planka(x, 96, 264, 30, F.ljus)).join('') + st([30, 70, 110, 150, 190, 230, 270].map((x) => `M${x} 161 h.1 M${x} 223 h.1`).join(' '), INK, 7),
  grind: blek(gras + staketet) + gangen + stolpar + grinden,
  brunn: golv + ror('M86 92 V194 M214 92 V194', F.tra, 11) + sh('M58 194 V252 Q58 276 150 276 Q242 276 242 252 V194Z', F.stal) + st('M62 224 Q150 248 238 224 M100 208 V232 M150 214 V240 M200 208 V232 M78 234 V262 M126 242 V272 M176 242 V272 M222 234 V262', INK, 5) + el(150, 194, 92, 22, F.stal) + el(150, 195, 72, 14, F.natt, 6)
    + ror('M78 114 H226', F.tra, 11) + st('M226 114 H246 V136 H262', INK, 9) + rr(130, 104, 40, 20, 6, F.ljus, 6) + st('M150 122 V150', INK, 6) + st('M126 170 Q126 146 150 146 Q174 146 174 170', INK, 6) + sh('M120 166 H180 L172 212 H128Z', F.sjo) + st('M124 184 H176', INK, 5) + sh('M34 96 L150 20 L266 96Z', F.rod),
  fontan: golv + ror('M150 60 V130', F.sjo, 10) + ror('M150 70 Q150 28 118 34 Q82 44 74 148 V218 M150 70 Q150 28 182 34 Q218 44 226 148 V218', F.sjo, 9) + ror('M150 66 Q132 48 116 76 Q106 96 106 128 M150 66 Q168 48 184 76 Q194 96 194 128', F.is, 7)
    + sh('M136 160 H164 L172 224 H128Z', F.stal) + sh('M86 132 H214 Q208 168 150 170 Q92 168 86 132Z', F.stal) + el(150, 132, 64, 12, F.sjo) + sh('M20 222 H280 L262 270 Q258 278 246 278 H54 Q42 278 38 270Z', F.stal) + el(150, 222, 130, 18, F.sjo) + st('M58 220 q8 -7 16 0 t16 0 M210 220 q8 -7 16 0 t16 0', VIT, 6) + K.droppe(38, 120, .9) + K.droppe(262, 120, .9) + K.droppe(44, 176, .8) + K.droppe(256, 176, .8),
  staty: K.trad(56, 262, .72) + K.trad(244, 262, .72) + mark(250) + rr(92, 206, 116, 56, 5, F.gra) + rr(78, 254, 144, 22, 6, F.gra) + rr(84, 194, 132, 18, 6, F.stal) + at(150 - 150 * .66, 196 - 276 * .66, .66, linje(figur(STEN, { face: 'lugn', sko: F.stal, h: [[212, 148], [226, 96]], v: [[92, 176], [118, 200]], pa: sh('M112 134 Q150 156 188 134 L176 160 Q150 170 124 160Z', F.gra), framfor: at(150, 78, .84, sh('M-50 -36 L-58 -80 L-27 -62 L0 -90 L27 -62 L58 -80 L50 -36 Q0 -48 -50 -36Z', F.stal)) }).replaceAll(F.ros, F.stal), 1.1))
    + lit(B30.duva.replace(/<path d="M14 [^>]*\/>/, ''), .26, 236, 236, { ay: 246, w: .6, sp: true }),
  kopcentrum: (p) => { const q = van(p), shop = (x, y, c, i) => rr(x - 34, y - 78, 68, 78, 3, F.is, 6) + i + markis(x - 38, y - 88, 4, 19, 27, c).replace(/stroke-width="7"/g, 'stroke-width="5"');
    return sh('M18 62 Q150 -22 282 62Z', F.is) + st('M84 32 V58 M150 22 V58 M216 32 V58', INK, 5) + rr(14, 56, 272, 224, 6, F.gradde) + shop(58, 150, F.rod, lit(B46.klanning, .19, 58, 118, { w: .55 })) + shop(150, 150, F.sjo, lit(B38.gosedjur, .19, 150, 119, { w: .55 })) + shop(242, 150, F.tall, K.bok(242, 124, .36).replace(/stroke-width="\d"/g, 'stroke-width="13"'))
      + rr(14, 148, 272, 14, 3, F.stal, 7) + rr(20, 266, 260, 14, 3, F.stal, 7) + [[q, 72, -26], [Object.values(K.BARN).find((b) => b.hair !== p.hair && b.hair !== q.hair && b.har !== 'tofsar'), 112, -64]].map(([c, x, y]) => at(0, y, 1, barn(c, x, .36, () => ({ hs: 1, face: 'glad', blick: 6 })))).join('') + ror('M28 260 H52 L160 158 H184', F.gra, 24) + st('M44 264 h12 v-11 h12 v-11 h12 v-11 h12 v-11 h12 v-11 h12 v-11 h12 v-11 h12 v-11 h12 v-11 h12', VIT, 5)
      + barn(p, 228, .56, () => ({ hs: tofs(p) ? .8 : 1, face: 'skrattar', v: [[96, 208], [84, 220]], h: [[204, 208], [216, 220]] })) + pase(190, 244, inte(p, F.rod, F.sjo), .8) + pase(266, 244, F.sol, .8); },
  kladaffar: butik(F.lila, st('M150 34 q0 -10 10 -8 q8 6 -10 16 L116 62 H184 L150 42', INK, 8), lit(B46.klanning, .42, 82, 196, { ay: 160 }) + ror('M82 238 V246', F.tra, 5) + st('M130 134 H192', INK, 6) + st('M160 134 V146 M146 154 L160 146 L174 154', INK, 5) + lit(B46.jeans, .34, 160, 196, { w: .66 }) + lapp(112, 172), F.rav),
  leksaksaffar: butik(F.rod, K.boll(110, 42, 20, F.sjo) + at(150, 42, 1, rr(-15, -4, 26, 26, 4, F.sol, 6) + rr(-9, -24, 22, 22, 4, F.rod, 6)) + stjarna(192, 42, 21), lit(B38.gosedjur, .4, 80, 192, { ay: 160 }) + rr(120, 180, 72, 9, 3, F.tra, 5) + K.boll(156, 158, 20, F.rod) + lit(B57.leksakstag, .27, 154, 242, { ay: 270, w: .6 }), F.sjo),
  bokhandel: butik(F.tall, K.bok(150, 42, .72, F.rod), omslag(68, 158, F.rod, stjarna(3, 0, 11, F.sol, 4)) + omslag(116, 158, F.sjo, K.hjarta(3, 0, .4, F.rosa)) + omslag(164, 158, F.sol, ci(3, 0, 9, F.rod, 5)) + rr(40, 188, 152, 9, 3, F.tra, 5) + ryggar(46, 244, [[13, 38, F.rod], [12, 32, F.sjo], [14, 40, F.sol], [12, 34, F.lila], [13, 38, F.blad]]) + at(154, 244, 1, rr(-34, -12, 66, 12, 2, F.rav, 5) + rr(-28, -24, 58, 12, 2, F.lila, 5) + rr(-32, -36, 60, 12, 2, F.tall, 5)), F.rod),
  kiosk: golv + rr(48, 116, 204, 160, 6, F.sol) + rr(66, 132, 168, 82, 4, F.natt) + vuxen(FORSALJARE, 150, .66, { vb: null, hb: null, face: 'skrattar', v: null, h: null, huvud: [150, 70] }).replace(/^<g transform="translate\(([\d.]+) ([\d.]+)\)/, (_, x, y) => `<g transform="translate(${x} ${+y + 22})`)
    + [[88, F.rod], [212, F.blad]].map(([x, c]) => [-9, 9, 0].map((d, i) => st(`M${x + d} 196 V${172 - (i === 2) * 6}`, INK, 4) + ci(x + d, 170 - (i === 2) * 10, 8, i === 2 ? F.rosa : c, 5)).join('') + rr(x - 16, 186, 32, 24, 4, F.is, 6)).join('') + rr(38, 208, 224, 16, 6, F.tra) + lit(B6.godis, .2, 92, 250, { w: .55 }) + lit(B6.popcorn, .19, 150, 250, { w: .55 }) + lit(B6.glass, .19, 208, 250, { w: .55 })
    + markis(30, 100, 6, 40, 40, F.rod) + lit(B6.glass, .33, 150, 50, { w: .72 }),
  aldreboende: golv + rr(20, 70, 260, 206, 5, F.gradde) + sh('M8 74 L44 18 H256 L292 74Z', F.rod) + [50, 117, 183, 250].map((x) => K.fonster(x - 20, 88, 40, 42) + rr(x - 24, 126, 48, 11, 3, F.tra, 5)).join('') + rr(196, 152, 72, 124, 4, F.is, 7) + st('M232 154 V274', INK, 5)
    + vuxen(FARBROR, 54, .62, { face: 'glad', v: null, h: null, blick: 4 }) + ror('M88 218 V274', F.tra, 6) + armen(FARBROR, 54, .62, [73, 194], [84, 206], [88, 216]) + vuxen(VARD, 238, .66, { face: 'skrattar', blick: -8, v: null, pa: sh('M130 122 L150 146 L170 122Z', VIT, 6) + rr(160, 158, 16, 18, 3, VIT, 5) })
    + vuxen(TANT, 148, .62, { face: 'skrattar', v: null, h: null, klanning: true }) + armen(VARD, 238, .66, [217, 189], [202, 208], [184, 204]) + ror('M122 212 L108 262 M174 212 L188 262', F.rod, 7) + rr(118, 232, 60, 20, 5, F.sol, 6) + ci(108, 264, 12, INK, 0) + ci(188, 264, 12, INK, 0) + ci(108, 264, 4, F.stal, 0) + ci(188, 264, 4, F.stal, 0) + armen(TANT, 148, .62, [129, 194], [116, 204], [118, 214]) + armen(TANT, 148, .62, [167, 194], [180, 204], [178, 214]),
  kontor: rum(F.is, F.ljus, 236, rr(150, 86, 122, 12, 4, F.tra, 6) + [[156, F.rod], [178, F.sjo], [200, F.sol], [222, F.tall], [244, F.lila]].map(([x, c]) => rr(x, 34, 22, 52, 3, c, 6) + rr(x + 6, 44, 10, 14, 2, VIT, 0) + ci(x + 11, 72, 3.5, INK, 0)).join('')
    + rr(30, 128, 132, 90, 22, F.rod) + at(0, 8, 1, vuxen(TJANSTEMAN, 96, .86, { vb: null, hb: null, v: null, h: null, blick: 7, face: 'glad' })) + rr(24, 214, 252, 20, 7, F.tra) + ror('M44 238 V280 M256 238 V280', F.tra, 8) + rr(170, 122, 100, 72, 8, F.gra) + rr(180, 132, 80, 52, 3, VIT, 5) + fl('M190 178 V164 H202 V178Z M208 178 V152 H220 V178Z M226 178 V140 H238 V178Z', F.sjo) + st('M220 196 V210 M198 211 H242', INK, 10)
    + rr(112, 204, 62, 11, 4, F.stal, 6) + armen(TJANSTEMAN, 96, .92, [68, 172], [60, 200], [122, 202]) + armen(TJANSTEMAN, 96, .92, [124, 172], [146, 178], [156, 200]) + lit(B45.krukvaxt, .3, 226, 282, { ay: 284, w: .6 })),
  fabrik: golv + [[206, 0], [250, 1]].map(([x, i]) => sh(`M${x - 13} 276 L${x - 9} ${88 - i * 22} H${x + 9} L${x + 13} 276Z`, F.rav) + rr(x - 13, 80 - i * 22, 26, 14, 4, F.gra, 6)).join('') + K.moln(196, 48, .56, F.stal) + K.moln(252, 28, .5, F.stal) + sh('M18 276 V146 L74 104 V146 L130 104 V146 L186 104 V146 H282 V276Z', F.ros) + [[30, 72], [86, 128], [142, 184]].map(([a, b]) => sh(`M${b - 10} 146 V124 L${a + 6} 146Z`, F.is, 5)).join('')
    + [212, 246].map((x) => rr(x, 162, 24, 28, 3, F.is, 6)).join('') + rr(38, 168, 70, 80, 4, INK) + rr(20, 246, 200, 20, 10, F.natt) + [36, 74, 112, 150, 188, 206].slice(0, 5).map((x) => ci(x + 8, 256, 5, F.stal, 0)).join('') + [[78, 0], [130, 1], [184, 2]].map(([x]) => rr(x - 19, 208, 38, 36, 3, F.ljus, 7) + st(`M${x} 210 V222`, F.sol, 9)).join('') + rr(236, 212, 34, 64, 4, F.brun, 6),
  offentlig_toalett: golv + rr(22, 110, 256, 166, 5, F.gradde) + rr(44, 130, 88, 146, 5, F.tall) + ci(118, 208, 6, F.sol, 5) + rr(166, 130, 88, 146, 5, F.is) + lit(B1.toalett, .42, 210, 270, { ay: 284 }) + sh('M254 130 L284 118 V286 L254 276Z', F.tall) + ci(274, 206, 5, F.sol, 5) + rr(14, 12, 272, 104, 14, F.sjo) + man(66, 104, 1.05) + dam(150, 104, 1.05) + rullf(230, 104, 1.05),
  ridskola: (p) => { const q = van(p), st_ = (x) => ror(`M${x} 118 V164`, F.tra, 8);
    return rr(170, 44, 104, 88, 4, F.rod) + sh('M158 50 L222 12 L286 50Z', F.gra) + rr(196, 66, 52, 62, 3, INK, 6) + K.trad(50, 140, .74) + mark(140, F.ljus) + [16, 72, 128, 184, 240, 284].map(st_).join('') + ror('M14 126 H286 M14 150 H286', F.tra, 6) + lit(B9.rida(q), .5, 214, 218, { ay: 272 }) + lit(B9.rida(p), .62, 104, 274, { ay: 272 }); },
  kyrkogard: rr(14, 14, 272, 272, 20, F.is) + lit(B5.kyrka, .4, 92, 146, { ay: 280 }) + K.trad(226, 150, .78) + sh('M14 140 Q150 124 286 140 V266 Q286 286 266 286 H34 Q14 286 14 266Z', F.blad) + sh('M122 134 H140 Q148 210 180 286 H112 Q128 200 122 134Z', F.ljus, 7) + gravsten(46, 188, .7, '') + gravsten(98, 188, .7, '') + gravsten(182, 188, .7, '') + gravsten(242, 188, .7, '') + gravsten(68, 268, .98, K.hjarta(0, -36, .5, F.gra).replace(/stroke-width="7"/, 'stroke-width="0"')) + gravsten(238, 268, .98, st('M-10 -38 Q0 -50 10 -38 M0 -44 V-22', F.gra, 5)) + blomma(112, 252, F.rod) + blomma(28, 252, F.sol) + lykta(192, 268, .95) + rr(14, 14, 272, 272, 20, 'none'),
};
// a few reach out to the very edge: a little smaller
const MINDRE = { slott: .94, vaderkvarn: .97, ridskola: .97 };
export const B = Object.fromEntries(Object.entries(alla).map(([k, b]) => [k, !MINDRE[k] ? b : typeof b === 'function' ? (p) => inom(b(p), MINDRE[k], 270) : inom(b, MINDRE[k], 270)]));
