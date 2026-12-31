// Long ago, once more: helmets, weapons and buildings as museum pieces, and the people who had them.
import * as K from './kit.mjs';
import { barn, armen, blek, mamma, MUN } from './delar.mjs';
import { B as D6 } from './73-djur6.mjs';
const { F, INK, ci, el, st, sh, fl, rr, ror, at } = K;
const VIT = '#fff', golv = K.golv(280, 10, 290), V = (o) => ({ ...mamma, skagg: false, glasogon: false, ...o });
const rak = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const lit = (i, s) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(1)}"`);       // the line keeps its width when the thing is made small
const man = (m, cx, s, g) => barn(m, cx, s, (q) => ({ huvud: [150, 78], face: 'lugn', ...g(q) }));                     // a grown-up, feet at 272
const pa = (i) => at(150, 78, .84, i);                                                                                // on the head of a grown-up
const ram = (i, bak) => rr(10, 10, 280, 280, 26, bak) + i + rr(10, 10, 280, 280, 26, 'none');
const botten = (d, c) => sh(`${d} V264 Q290 290 264 290 H36 Q10 290 10 264Z`, c);  // ground inside a frame, d begins at the left edge
const huva = (c1, c2, w = 7) => { // the striped cloth of a pharaoh, around a face at 0,0
  const d = 'M0 -80 C-44 -80 -70 -52 -76 -10 L-96 78 Q-72 98 -46 88 L-52 20 C-54 -14 -44 -34 0 -34 C44 -34 54 -14 52 20 L46 88 Q72 98 96 78 L76 -10 C70 -52 44 -80 0 -80Z';
  return sh(d, c1) + st('M-70 -24 L-50 -14 M-77 4 L-53 10 M-83 30 L-51 34 M-89 56 L-49 60 M70 -24 L50 -14 M77 4 L53 10 M83 30 L51 34 M89 56 L49 60 M-52 -54 L-34 -36 M52 -54 L34 -36 M-22 -72 L-14 -42 M22 -72 L14 -42', c2, 10) + sh(d, 'none', w);
};
const kobra = (y = -46) => at(0, y, 1, sh('M-9 12 C-18 -8 -12 -30 0 -32 C12 -30 18 -8 9 12Z', F.sol, 6) + ci(0, -14, 4, F.rod, 0));

const skepp = (() => { // Vasa: the high carved stern to the left, two rows of open ports, the sails full
  const lucka = (x, y) => rr(x, y, 17, 14, 2, INK, 4) + rr(x - 2, y - 11, 21, 12, 2, F.rod, 4), segel = (x, y, w, h) => sh(`M${x - w} ${y} H${x + w} Q${x + w + 13} ${y + h * .5} ${x + w - 1} ${y + h} Q${x + 4} ${y + h - 9} ${x - w - 3} ${y + h} Q${x - w + 9} ${y + h * .5} ${x - w} ${y}Z`, F.gradde, 7);
  return st('M92 150 V26 M158 190 V18 M222 190 V34 M250 186 L290 146', INK, 15) + st('M92 150 V26 M158 190 V18 M222 190 V34 M250 186 L290 146', F.tra, 5)
    + sh('M158 8 H128 L136 16 L128 26 H158Z', F.sjo, 5) + st('M130 17 H156 M147 9 V25', F.sol, 4)
    + segel(92, 44, 20, 58) + segel(158, 40, 24, 44) + segel(158, 98, 31, 62) + segel(222, 52, 19, 38) + segel(222, 102, 26, 58)
    + sh('M18 92 L76 104 L84 148 L120 158 L128 180 H238 Q262 182 282 166 Q280 226 236 262 H54 Q26 232 18 92Z', F.brun) + sh('M18 92 L76 104 L84 148 L88 210 L42 214 Q22 170 18 92Z', F.sol) + st('M24 124 L80 128 M30 158 L85 160 M36 188 L87 188', INK, 5)
    + [[36, 109], [58, 113], [40, 143], [66, 144], [46, 174], [70, 174]].map(([x, y]) => ci(x, y, 7, F.rod, 4)).join('') + st('M90 172 Q180 212 270 190', F.sol, 7) + rak(5, (i) => lucka(102 + i * 32, 199 + [0, 5, 7, 5, 0][i])) + rak(5, (i) => lucka(88 + i * 33, 231 + [0, 2, 3, 2, 0][i]))
    + sh('M8 262 q16 -13 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 l28 0 V288 H8Z', F.sjo);
})();

export const B = {
  vikingahjalm: sh('M34 172 C28 76 84 26 150 26 C216 26 272 76 266 172Z', F.stal) + st('M62 128 Q70 82 104 58', VIT, 9) + sh('M130 28 H170 V172 H130Z', F.gra) + [52, 86, 120].map((y) => ci(150, y, 5, F.stal, 4)).join('')
    + ror('M58 196 A46 40 0 1 0 150 196 A46 40 0 1 0 58 196 M150 196 A46 40 0 1 0 242 196 A46 40 0 1 0 150 196', F.gra, 15) + sh('M136 178 H164 L170 262 Q150 280 130 262Z', F.gra) + rr(22, 146, 256, 38, 14, F.gra) + [50, 84, 118, 150, 182, 216, 250].map((x) => ci(x, 165, 5, F.stal, 4)).join(''),
  langhus: sh('M8 288 V240 Q150 226 292 240 V288Z', F.blad) + sh('M150 90 C118 70 166 54 142 30 Q138 18 148 10 C186 22 192 44 176 58 C166 68 180 74 176 90Z', F.stal, 6)
    + sh('M24 176 Q150 158 276 176 L272 260 Q150 270 28 260Z', F.tra) + st('M46 188 V258 M66 186 V260 M86 184 V260 M106 184 V262 M194 184 V262 M214 184 V260 M234 186 V260 M254 188 V258', INK, 5) + sh('M8 198 L36 126 Q150 56 264 126 L292 198 Q150 166 8 198Z', F.ljus) + st('M52 136 L36 172 M78 122 L66 164 M106 112 L98 158 M134 108 L130 152 M166 108 L170 152 M194 112 L202 158 M222 122 L234 164 M248 136 L264 172', F.bark, 6)
    + st('M34 128 Q150 54 266 128', INK, 21) + st('M34 128 Q150 54 266 128', F.bark, 9) + rr(126, 182, 48, 84, 5, F.brun) + st('M142 186 V262 M158 186 V262', INK, 4)
    + [[78, F.sjo], [222, F.rod]].map(([x, c]) => ci(x, 222, 24, c, 7) + st(`M${x} 202 V242 M${x - 20} 222 H${x + 20}`, F.sol, 7) + ci(x, 222, 7, F.stal, 5)).join(''),
  torshammare: ror('M150 96 C96 74 58 54 46 17 M150 96 C204 74 242 54 254 17', F.brun, 8) + ci(150, 88, 20, F.stal) + ci(150, 88, 7, VIT, 5) + sh('M128 108 H172 L178 194 H122Z', F.stal) + sh('M50 190 Q150 172 250 190 L262 232 L176 252 L150 286 L124 252 L38 232Z', F.stal)
    + st('M142 124 L158 140 L142 156 L158 172', INK, 6) + st('M74 214 q14 -18 28 0 t28 0 M170 214 q14 -18 28 0 t28 0', INK, 6) + ci(150, 222, 13, F.sol, 6),
  grottmalning: (() => {
    const R = MUN, kropp = (d, b, w = 9) => fl(d, R) + st(b, R, w);
    return sh('M20 54 Q28 14 84 22 Q150 6 214 20 Q276 14 282 66 Q296 140 280 214 Q284 282 214 280 Q140 294 74 280 Q16 282 20 214 Q6 130 20 54Z', F.ljus) + st('M24 176 L48 184 L56 204 M276 118 L254 124 M212 24 L206 42 M92 278 L98 262', F.tra, 7)
      // a bison, a deer and a horse, the hand of the painter, two hunters
      + kropp('M46 96 C50 60 84 46 108 62 C130 72 150 72 160 88 C166 104 158 124 146 126 L72 126 C52 130 38 120 46 96Z', 'M70 120 V152 M88 122 V150 M130 122 V150 M146 116 V152 M158 88 Q172 98 168 116') + st('M48 82 Q32 76 38 60 M58 76 Q50 62 60 50', INK, 6) + fl('M44 112 L56 140 L74 122Z', INK)
      + kropp('M56 214 C70 200 116 202 126 212 L142 184 L160 188 L146 204 C142 226 134 234 124 236 H70 C56 236 48 224 56 214Z', 'M66 230 L58 262 M80 232 L84 262 M114 232 L110 262 M126 228 L134 260', 7) + st('M146 184 Q138 164 122 160 M154 184 Q156 162 172 154 M140 168 L146 154 M158 168 L150 158', R, 5)
      + at(224, 124, .74, st('M-24 -58 L-32 -98 M-8 -62 L-10 -112 M9 -62 L12 -110 M25 -58 L34 -92 M-22 -30 L-48 -46 L-60 -68', R, 20) + st('M-19 -54 H19 V-22 H-19Z M0 -30 V6', R, 34))
      + [[204, 178], [246, 186]].map(([x, y]) => ci(x, y, 9, INK, 0) + st(`M${x} ${y + 6} V${y + 38} L${x - 12} ${y + 62} M${x} ${y + 38} L${x + 12} ${y + 62} M${x} ${y + 16} L${x - 18} ${y + 22}`, INK, 6)).join('') + st('M182 180 V244 M224 188 V250', INK, 5);
  })(),
  mammutjagare: (() => {
    const m = V({ skin: '#f4c9a0', hair: '#7a4322', shirt: F.bark, pants: F.brun, har: 'krull', skagg: true });
    return ram(sh('M10 170 L58 104 L104 158 L170 82 L240 158 L290 116', F.stal).replace('116"', '116 V230 H10Z"') + fl('M58 108 L42 130 L60 126 L74 130Z M170 88 L148 114 L168 110 L190 114Z', VIT) + botten('M10 206 Q150 176 290 196', VIT)
      + at(166, 112, .39, lit(D6.mammut, .39 / .75)), F.is)
      + man(m, 84, .96, () => ({ blick: 7, sko: F.ljus, v: null, h: null, pa: sh('M118 130 Q150 142 182 130 L194 150 L204 226 L192 240 L180 228 L166 244 L150 230 L134 244 L120 228 L108 240 L96 226 L106 150Z', F.bark) + st('M126 172 V184 M150 164 V176 M174 172 V184 M130 204 V214 M168 204 V214', INK, 5) + ror('M114 138 Q150 166 186 138', F.ljus, 13) }))
      + ror('M158 268 V72', F.tra, 7) + sh('M158 26 L174 58 L166 80 H150 L142 58Z', F.gra) + st('M148 84 H168 M148 93 H168', INK, 6) + armen(m, 84, .96, [112, 151], [136, 182], [158, 172]) + armen(m, 84, .96, [55, 151], [36, 184], [46, 210]);
  })(),
  flintyxa: at(150, 150, 1, ror('M0 138 V-116', F.tra, 25) + st('M-6 120 V40 M6 20 V-10', F.bark, 5) + sh('M-52 -106 L-24 -116 L44 -128 L96 -138 Q118 -96 100 -48 L44 -62 L-22 -66 L-54 -76Z', F.gra) + fl('M96 -134 Q114 -96 98 -52 L70 -60 L78 -94 L68 -128Z', F.stal) + st('M68 -130 L78 -94 L70 -58 M78 -94 L106 -96 M36 -124 L48 -100 L38 -66 M48 -100 L76 -94', INK, 5)
      + ror('M-24 -44 L26 -122 M26 -44 L-24 -122', F.ljus, 9) + ror('M-22 -34 H22 M-22 -18 H22', F.ljus, 7), 24),
  pil_och_bage: at(163, 150, .95, st('M-70 -136 L18 0 L-70 136', INK, 7) + ror('M-70 -138 C-88 -128 -78 -112 -90 -84 C-108 -40 -108 40 -90 84 C-78 112 -88 128 -70 138', F.bark, 12) + ror('M-103 -20 V20', F.rod, 15)
      + ror('M-112 0 H104', F.ljus, 6) + sh('M-148 0 L-112 -18 L-120 0 L-112 18Z', F.gra, 7) + sh('M62 -4 L78 -26 H122 L108 0 L122 26 H78 L62 4Z', F.rod, 7) + st('M66 0 H108 M84 -20 L92 -6 M84 20 L92 6', INK, 5), 0),
  spjut: at(150, 150, 1, ror('M0 172 V-64', F.tra, 15) + st('M-3 150 V20', F.bark, 5) + sh('M0 -186 C34 -150 38 -110 14 -74 H-14 C-38 -110 -34 -150 0 -186Z', F.stal) + st('M0 -166 V-84', INK, 6) + rr(-15, -78, 30, 30, 5, F.gra) + ror('M-14 -38 H14 M-14 -24 H14 M-14 -10 H14', F.rod, 6), 45),
  rustning: golv + sh('M84 278 L96 256 H204 L216 278Z', F.tra) + sh('M148 40 C120 22 126 2 152 8 C186 4 216 22 216 60 C196 42 176 36 148 40Z', F.rod)
    + [-1, 1].map((d) => at(150, 0, 1, `<g transform="scale(${d} 1)">` + sh('M6 184 H42 L38 222 H10Z', F.stal, 7) + sh('M10 226 H38 L36 252 H54 Q62 254 60 264 H10Z', F.stal, 7) + ci(24, 222, 13, F.gra, 7) + ror('M58 116 L70 152 L60 184', F.stal, 17) + ci(70, 152, 12, F.gra, 7) + sh('M46 178 H78 L76 206 Q62 216 48 206Z', F.gra, 7) + '</g>')).join('')
    + sh('M106 100 Q150 116 194 100 L200 144 Q196 174 184 180 H116 Q104 174 100 144Z', F.stal) + st('M150 110 V178 M114 128 Q120 156 138 170 M186 128 Q180 156 162 170', INK, 5) + sh('M112 176 H188 L200 206 Q150 220 100 206Z', F.stal) + st('M106 192 Q150 206 194 192', INK, 5)
    + [-1, 1].map((d) => at(150, 0, 1, `<g transform="scale(${d} 1)">` + sh('M34 98 Q72 84 84 122 Q66 138 46 130Z', F.gra) + st('M46 114 Q62 104 78 112', INK, 5) + '</g>')).join('')
    + sh('M106 76 C104 38 122 22 150 22 C178 22 196 38 194 76 L184 100 Q150 116 116 100Z', F.stal) + sh('M100 58 H200 L190 84 L150 100 L110 84Z', F.gra, 7) + st('M114 68 H140 M160 68 H186', INK, 8) + st('M132 82 V86 M150 82 V90 M168 82 V86', INK, 5) + ci(104, 58, 7, F.sol, 5) + ci(196, 58, 7, F.sol, 5),
  borg: (() => {
    const tinn = (x, y, w, h, n) => { const b = w / (2 * n - 1); let d = `M${x} ${y + h} V${y}`; for (let i = 0; i < n; i++) d += ` H${(x + b * (2 * i + 1)).toFixed(1)}` + (i < n - 1 ? ` V${y + 15} H${(x + b * (2 * i + 2)).toFixed(1)} V${y}` : ''); return sh(d + ` V${y + h}Z`, F.gra); };
    const glugg = (x, y) => st(`M${x} ${y} v20`, INK, 10), sten = (a) => st(a.map(([x, y]) => `M${x} ${y} h16`).join(' '), INK, 5);
    return sh('M8 288 Q10 250 40 236 H260 Q290 250 292 288Z', F.blad) + tinn(104, 34, 92, 130, 4) + tinn(56, 120, 188, 130, 8) + tinn(16, 70, 68, 182, 3) + tinn(216, 70, 68, 182, 3) + [[50, 112], [50, 170], [250, 112], [250, 170], [132, 72], [168, 72]].map(([x, y]) => glugg(x, y)).join('') + sten([[26, 148], [54, 216], [226, 148], [252, 214], [142, 108], [96, 162], [186, 160], [92, 206], [192, 212]])
      + sh('M118 250 V186 Q118 152 150 152 Q182 152 182 186 V250Z', INK) + st('M134 172 V204 M150 162 V204 M166 172 V204 M124 188 H176', F.stal, 5) + sh('M8 262 q16 -10 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 l28 0 V290 H8Z', F.sjo) + sh('M120 208 H180 L194 290 H106Z', F.tra) + st('M116 234 H184 M111 262 H189', INK, 5) + st('M122 176 V210 M178 176 V210', INK, 5);
  })(),
  fangelsehala: ram(st('M10 62 H92 M150 62 H290 M10 112 H86 M156 112 H290 M10 162 H176 M10 212 H176 M52 14 V60 M200 14 V60 M250 62 V110 M34 62 V110 M200 112 V120 M60 112 V160 M120 162 V210 M40 162 V210 M84 212 V234', INK, 5) + botten('M10 238 H290', F.stal) + fl('M98 104 L60 236 H176 L146 104Z', F.sol, .35)
      + sh('M90 106 V60 Q90 32 120 32 Q150 32 150 60 V106Z', F.is) + st('M108 38 V104 M132 38 V104 M92 72 H148', INK, 8)
      + sh('M182 238 V146 Q182 104 228 104 Q274 104 274 146 V238Z', F.natt) + st('M202 116 V236 M228 106 V236 M254 116 V236 M184 160 H272 M184 204 H272', INK, 15) + st('M202 116 V236 M228 106 V236 M254 116 V236 M184 160 H272 M184 204 H272', F.stal, 5) + rr(174, 170, 24, 28, 4, F.sol, 6) + st('M186 180 V188', INK, 5)
      + ci(40, 128, 8, F.stal, 5) + [0, 1, 2].map((i) => el(40, 146 + i * 17, 6, 10, 'none', 6)).join('') + `<ellipse cx="40" cy="206" rx="17" ry="15" fill="none" stroke="${INK}" stroke-width="9"/>`
      + sh('M26 274 Q34 252 58 256 Q80 240 104 254 Q132 250 138 274Z', F.sol) + st('M50 270 L62 258 M78 270 L84 254 M108 270 L100 258', F.bark, 5) + sh('M166 270 C164 250 190 246 204 256 L218 266 Q214 274 200 274 H170Z', F.gra, 6) + ci(192, 250, 7, F.ros, 5) + ci(204, 262, 3, INK, 0) + st('M166 270 Q152 272 154 260', F.ros, 5), F.gra),
  kanon: golv + at(158, 138, .95, sh('M-122 -34 Q-134 -34 -134 -20 V20 Q-134 34 -122 34 L96 26 H126 V-26 H96Z', F.natt) + ci(-140, 0, 11, F.natt) + sh('M-92 -36 H-74 V36 H-92Z M20 -33 H36 V33 H20Z', F.sol, 7) + sh('M108 -34 H136 V34 H108Z', F.natt) + st('M-56 -18 L4 -16', F.sjo, 7) + st('M-116 -34 V-48', INK, 7), -14)
    + sh('M30 250 L48 206 L144 158 L172 176 L150 214 L86 252 Q58 262 30 250Z', F.tra) + ci(140, 214, 60, F.tra) + ci(140, 214, 40, VIT, 7) + rak(8, (i) => { const v = i * Math.PI / 4 + .39; return st(`M140 214 L${(140 + 40 * Math.cos(v)).toFixed(1)} ${(214 + 40 * Math.sin(v)).toFixed(1)}`, INK, 17) + st(`M140 214 L${(140 + 44 * Math.cos(v)).toFixed(1)} ${(214 + 44 * Math.sin(v)).toFixed(1)}`, F.tra, 6); }) + ci(140, 214, 14, F.gra) + [[230, 262], [264, 262], [247, 234]].map(([x, y]) => ci(x, y, 17, F.natt, 7) + ci(x - 5, y - 6, 3.5, F.stal, 0)).join(''),
  vasaskeppet: skepp,
  farao: (() => {
    const p = V({ skin: '#c98a5c', hair: INK, shirt: '#c98a5c', har: 'inget' }), s = 1.02;
    return sh('M34 296 C32 232 74 196 124 190 H176 C226 196 268 232 266 296Z', p.skin) + sh('M70 212 Q150 176 230 212 L214 252 Q150 288 86 252Z', F.sol) + st('M80 230 Q150 268 220 230', F.sjo, 10) + st('M92 246 Q150 278 208 246 M76 220 Q150 254 224 220', INK, 5)
      + sh('M96 130 L74 180 Q88 200 112 194 L120 140Z M204 130 L226 180 Q212 200 188 194 L180 140Z', F.sjo) + K.huvud(150, 104, p, 'ingen', { s }) + at(150, 104, s, huva(F.sol, F.sjo) + kobra() + st('M-42 -4 Q-25 -20 -8 0 L-10 4 M42 -4 Q25 -20 8 0 L10 4 M-38 8 L-48 12 M38 8 L48 12 M-40 -16 Q-25 -26 -10 -16 M40 -16 Q25 -26 10 -16', INK, 5) + [-25, 25].map((x) => el(x, 3, 9, 10, INK, 0) + ci(x - 3, -1, 3.2, VIT, 0)).join('') + st('M-13 30 Q0 37 13 30', INK, 6) + sh('M-10 52 H10 L13 94 Q0 104 -13 94Z', F.natt, 6) + st('M-9 66 H9 M-10 80 H10', F.sol, 5))
      + ror('M196 262 L74 132 Q58 112 40 126 Q28 138 40 152', F.sol, 9) + st('M176 242 L166 231 M140 203 L130 192 M106 167 L96 156', F.sjo, 9) + ror('M104 262 L224 130', F.sol, 9) + st('M124 240 L134 229 M160 200 L170 189 M194 163 L204 152', F.sjo, 9) + ror('M224 130 L248 162 M224 130 L262 144 M224 130 L268 122', F.rod, 6)
      + ror('M52 292 L158 266 L186 250', p.skin, 21) + ror('M248 292 L142 268 L116 250', p.skin, 21) + ci(186, 250, 15, p.skin, 7) + ci(116, 250, 15, p.skin, 7) + st('M74 276 L80 298 M226 276 L220 298', INK, 17) + st('M74 277 L80 297 M226 277 L220 297', F.sol, 7);
  })(),
  sfinx: ram(K.solen(48, 50, 16) + blek(sh('M150 232 L228 60 L290 170 V232Z', F.sol)) + botten('M10 226 Q150 210 290 222', F.sol), F.is) + (() => {
    const c = F.tra;
    return ror('M258 236 Q286 220 272 192', c, 8) + sh('M104 128 C130 150 196 142 236 160 C272 178 276 244 252 256 H120 C94 240 92 170 104 128Z', c) + sh('M200 256 C184 214 204 184 236 188 C268 194 270 240 256 256Z', c) + sh('M36 256 Q28 228 52 226 L150 220 Q168 222 168 256Z', c) + st('M44 254 V242 M58 254 V240 M180 172 Q160 200 168 222', INK, 6) + sh('M182 256 Q178 238 198 236 H240 V256Z', c)
      + at(104, 114, .86, sh('M-34 40 H34 V84 H-34Z', c) + sh('M0 -56 C44 -56 64 -26 64 4 C64 38 38 56 0 56 C-38 56 -64 38 -64 4 C-64 -26 -44 -56 0 -56Z', c) + huva(F.ljus, F.bark, 9) + [-24, 24].map((x) => el(x, 4, 9, 11, INK, 0) + ci(x - 3, 0, 3.4, VIT, 0)).join('') + st('M-12 32 Q0 38 12 32', INK, 7));
  })(),
  hieroglyfer: (() => {
    const s = (x, y, i) => at(x, y, 1, i), v = (d, c, w = 8) => st(d, c, w);
    return sh('M30 40 Q28 18 54 20 L186 14 L214 26 L250 18 Q276 18 274 44 L280 158 L270 184 L276 256 Q276 282 250 280 L58 284 Q26 284 26 256Z', F.ljus) + st('M40 108 H262 M40 194 H262', F.bark, 6)
      + s(78, 66, sh('M-34 2 Q0 -30 34 2 Q0 26 -34 2Z', VIT, 6) + ci(0, 0, 10, F.sjo, 5) + v('M-36 -18 Q0 -44 36 -18 M-8 20 L-14 36 M10 18 Q18 38 34 30', INK, 6)) + s(154, 66, ci(0, -2, 25, F.rod, 6) + ci(0, -2, 6, INK, 0)) + s(222, 64, v('M-34 -14 l11 -14 l11 14 l11 -14 l11 14 l11 -14 l11 14 M-34 14 l11 -14 l11 14 l11 -14 l11 14 l11 -14 l11 14', F.sjo) )
      + s(80, 152, sh('M-34 26 L-10 2 C-14 -14 -8 -32 8 -32 C18 -32 22 -26 24 -20 L36 -14 L22 -10 C24 14 10 22 -8 20Z', F.tall, 6) + ci(10, -20, 3.5, INK, 0) + v('M2 20 V34 H12 M-10 18 V34 H0', INK, 6)) + s(154, 152, `<ellipse cx="0" cy="-18" rx="11" ry="14" fill="none" stroke="${INK}" stroke-width="9"/>` + v('M0 -2 V32 M-22 4 H22', INK, 9)) + s(222, 152, sh('M-6 32 C-20 0 -14 -26 8 -34 C20 -18 16 10 4 32Z', F.sol, 6) + v('M0 30 Q-2 0 6 -18 M-10 2 L2 8 M14 0 L4 8', INK, 5))
      + s(82, 238, v('M-36 16 q12 -26 24 -6 t24 -4 t12 -24', INK, 17) + v('M-36 16 q12 -26 24 -6 t24 -4 t12 -24', F.blad, 7) + ci(26, -20, 3, INK, 0)) + s(154, 238, sh('M-12 -30 H8 L6 10 L28 20 Q30 28 22 28 H-14Z', F.tra, 6)) + s(222, 238, sh('M-32 -8 H32 Q26 22 0 22 Q-26 22 -32 -8Z', F.rod, 6) + v('M-14 -20 Q-20 -28 -14 -34 M4 -20 Q-2 -28 4 -34', INK, 5));
  })(),
  colosseum: (() => {
    const bage = (x, y, w, h) => fl(`M${x - w} ${y + h} V${y + w} Q${x - w} ${y} ${x} ${y} Q${x + w} ${y} ${x + w} ${y + w} V${y + h}Z`, INK);
    const kurva = (x) => 12 * (1 - ((x - 150) / 136) ** 2), X = [32, 62, 98, 137, 176, 212, 244, 270], W = [6, 9, 12, 13, 13, 11, 9, 5];
    return sh('M8 262 Q150 250 292 262 V284 H8Z', F.blad)
      + sh('M152 132 Q230 128 286 146 L284 262 H150Z', F.ljus) + sh('M14 46 Q90 66 172 60 L176 76 L190 80 L186 98 L204 108 L202 126 L222 134 L220 150 Q258 150 286 142 L284 258 Q150 286 16 258Z', F.gradde)
      + st('M15 100 Q80 118 200 112 M15 150 Q110 168 222 156 M16 202 Q150 226 285 200', INK, 7)
      + rak(4, (i) => rr(X[i] - 5, 66 + kurva(X[i]) * .7, 10, 12, 1, INK, 0)) + rak(5, (i) => bage(X[i], 108 + kurva(X[i]) * .8, W[i], 34)) + rak(8, (i) => bage(X[i], 158 + kurva(X[i]), W[i], 36)) + rak(8, (i) => bage(X[i], 208 + kurva(X[i]) * 1.3, W[i], 42));
  })(),
  gladiator: (() => {
    const m = V({ skin: '#9a5f3a', hair: INK, shirt: F.bark, pants: '#9a5f3a', har: 'inget' }), G = F.sol;
    return ram(rak(3, (r) => rr(10, 34 + r * 30, 280, 30, 0, r % 2 ? F.stal : F.gradde, 5) + rak(9 - (r % 2), (i) => ci(34 + i * 29 + (r % 2) * 14, 49 + r * 30, 9, [F.rod, F.sjo, F.lila, F.blad, F.orange][(i * 2 + r) % 5], 4))) + rr(10, 124, 280, 62, 0, F.ljus, 7) + rak(4, (i) => fl(`M${28 + i * 68} 186 V156 q0 -18 18 -18 q18 0 18 18 V186Z`, INK)) + botten('M10 188 H290', F.gradde), F.is)
      + at(12, 24, .92, man(m, 150, .96, () => ({ face: 'ingen', bar: true, sko: F.bark, kort: true, v: null, h: null,
        pa: sh('M106 196 H194 L206 238 H94Z', F.rod) + st('M124 200 L120 236 M150 200 V236 M176 200 L180 236', INK, 6) + rr(102, 188, 96, 18, 6, F.brun) + ci(150, 197, 10, G, 6) + st('M112 150 L186 186', INK, 19) + st('M112 150 L186 186', F.brun, 7),
        framfor: pa(sh('M-14 -70 C-30 -118 60 -124 78 -62 L62 -36 L20 -64Z', F.rod) + sh('M-60 0 C-62 -50 -34 -76 0 -76 C34 -76 62 -50 60 0 L52 54 Q0 78 -52 54Z', G) + rr(-40, -8, 80, 52, 14, F.brun, 6) + el(-20, 10, 9, 11, INK, 0) + ci(-23, 6, 3.4, VIT, 0) + el(20, 10, 9, 11, INK, 0) + ci(17, 6, 3.4, VIT, 0) + st('M-40 28 H40 M-24 28 V44 M-8 28 V44 M8 28 V44 M24 28 V44 M0 -8 V28', G, 5) + sh('M-92 -18 Q0 -44 92 -18 Q88 -2 74 -4 Q0 -24 -74 -4 Q-88 -2 -92 -18Z', G)) }))
      + sh('M230 144 Q262 122 262 74 Q240 88 222 132Z', F.stal) + ror('M222 146 L208 170 M206 142 L236 156', F.bark, 7) + armen(m, 150, .96, [178, 154], [196, 188], [214, 162], { kort: true }) + armen(m, 150, .96, [122, 154], [104, 186], [82, 200], { kort: true }) + ci(74, 204, 42, F.sjo) + ci(74, 204, 27, G, 6) + ci(74, 204, 11, F.stal, 6));
  })(),
  romersk_soldat: (() => {
    const m = V({ skin: '#f4c9a0', hair: '#4a2a18', shirt: F.rod, pants: '#f4c9a0', har: 'inget' }), cx = 172;
    return golv + at(12, 14, .95, man(m, cx, 1, () => ({ bar: true, sko: F.brun, kort: true, v: null, h: null, blick: 0,
      pa: sh('M104 212 H196 L204 246 H96Z', F.rod) + sh('M108 134 Q150 150 192 134 L196 206 H104Z', F.stal) + st('M106 156 Q150 168 194 156 M106 172 Q150 184 194 172 M105 188 Q150 200 195 188', INK, 6) + st('M150 146 V204', INK, 5) + rr(102, 202, 96, 15, 5, F.brun, 7) + sh('M132 216 H144 V240 L138 246 L132 240Z M156 216 H168 V240 L162 246 L156 240Z', F.brun, 5) + sh('M104 134 Q126 124 138 142 L128 166 Q108 164 98 154Z M196 134 Q174 124 162 142 L172 166 Q192 164 202 154Z', F.stal, 7),
      framfor: pa(sh('M-70 -44 C-84 -120 84 -120 70 -44 Q0 -84 -70 -44Z', F.rod) + st('M-44 -86 L-34 -66 M-16 -98 L-12 -76 M16 -98 L12 -76 M44 -86 L34 -66', INK, 5) + sh('M-68 -4 C-70 -54 -40 -74 0 -74 C40 -74 70 -54 68 -4 L66 36 Q56 58 34 54 L42 18 Q46 -12 40 -18 H-40 Q-46 -12 -42 18 L-34 54 Q-56 58 -66 36Z', F.sol) + st('M-66 -24 Q0 -44 66 -24', INK, 7)) }))
      + ror('M262 276 V84', F.tra, 7) + st('M262 84 V44', INK, 15) + st('M262 82 V46', F.stal, 5) + sh('M262 12 L274 44 H250Z', F.stal, 6) + armen(m, cx, 1, [202, 148], [234, 180], [262, 160], { kort: true })
      + armen(m, cx, 1, [142, 148], [120, 170], [98, 184], { kort: true }) + sh('M22 122 Q74 104 126 122 V260 Q74 276 22 260Z', F.rod) + st('M36 136 Q74 122 112 136 V248 Q74 260 36 248Z', F.sol, 6) + sh('M74 128 L62 172 H86Z M74 254 L62 212 H86Z', F.sol, 5) + st('M44 172 L60 184 M44 212 L60 200 M104 172 L88 184 M104 212 L88 200', F.sol, 7) + ci(74, 192, 20, F.sol, 7));
  })(),
  grekiskt_tempel: sh('M8 288 Q20 254 60 262 H240 Q280 254 292 288Z', F.blad) + rr(30, 244, 240, 18, 3, F.stal) + rr(16, 260, 268, 18, 3, F.stal) + fl('M52 130 H248 V244 H52Z', F.natt) + rak(5, (i) => { const x = 58 + i * 46; return sh(`M${x - 12} 142 H${x + 12} L${x + 14} 238 H${x - 14}Z`, VIT, 7) + st(`M${x - 4} 148 V232 M${x + 5} 148 V232`, F.gra, 4) + rr(x - 18, 130, 36, 13, 4, VIT, 6) + rr(x - 18, 233, 36, 12, 4, VIT, 6); })
    + rr(30, 104, 240, 28, 3, F.gradde) + rak(6, (i) => st(`M${52 + i * 39} 112 V124`, F.sjo, 9)) + sh('M18 106 L150 26 L282 106Z', F.gradde) + sh('M68 94 L150 46 L232 94Z', F.sjo, 6) + ci(150, 78, 11, F.sol, 5) + st('M108 90 H128 M172 90 H192', F.gradde, 7) + ci(150, 22, 9, F.sol, 6),
  trojanska_hasten: golv + ror('M26 240 H246', F.brun, 18) + [58, 212].map((x) => ci(x, 252, 27, F.tra) + st(`M${x - 18} 234 L${x + 18} 270 M${x + 18} 234 L${x - 18} 270`, INK, 5) + ci(x, 252, 7, F.brun, 5)).join('')
    + ror('M46 118 C18 128 18 160 24 188', F.brun, 13) + sh('M62 150 H94 L90 232 H64Z M176 150 H208 L206 232 H180Z', F.bark) + sh('M46 112 H166 L190 34 L206 14 L220 32 L276 74 L278 104 L254 112 L230 92 L214 172 Q210 188 194 188 H60 Q42 188 42 170Z', F.tra) + st('M46 138 H172 M44 164 H212 M176 90 L226 108 M166 114 L222 136 M186 58 L240 82', F.bark, 6) + sh('M206 16 L186 28 L158 112 L172 116 L198 50Z', F.brun, 7) + rak(3, (i) => ci(190 + i * 4 - 6, 146 + i * 0 + (i === 1 ? 24 : 0), i === 2 ? 0 : 3.5, INK, 0)) + ci(224, 58, 8, INK, 0) + ci(221, 55, 3, VIT, 0) + st('M262 100 L272 92', INK, 5)
    // the hatch, a soldier looking out of it, and the ladder down
    + rr(86, 124, 66, 58, 3, INK) + at(119, 156, .36, lit(K.huvud(0, 4, V({ skin: '#efc396', hair: INK, har: 'inget' }), 'glad'), .5) + sh('M-70 0 C-74 -56 -40 -78 0 -78 C40 -78 74 -56 70 0 L46 -18 H-46Z', F.sol, 15) + sh('M-14 -74 Q0 -112 14 -74Z', F.rod, 13)) + sh('M86 182 L70 206 H136 L152 182Z', F.bark, 6) + st('M100 206 V278 M126 206 V278', INK, 12) + st('M100 224 H126 M100 244 H126 M100 264 H126', INK, 7) + st('M100 206 V278 M126 206 V278', F.ljus, 4),
  kinesiska_muren: (() => {
    const mur = (P, c = F.ljus) => { // a wall along points [x, y, half its width]: the way on top, battlements on both sides
      const L = [], R = []; P.forEach(([x, y, w], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * w, (b[0] - a[0]) / l * w]; L.push([x + n[0], y + n[1]]); R.push([x - n[0], y - n[1]]); });
      const f = (Q) => Q.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join(' L'); return { d: `M${f(L)} L${f([...R].reverse())}Z`, l: `M${f(L)}`, r: `M${f(R)}`, c };
    };
    const kurva = (a, b, c, d, w0, w1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t, q = (k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]; return [q(0), q(1), w0 + (w1 - w0) * t]; });
    const vag = (P, h) => { const m = mur(P), kant = (d) => st(d, INK, 13 * h + 6) + st(d, F.stal, 13 * h - 2) + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${13 * h}" stroke-dasharray="4 ${(13 * h).toFixed(0)}"/>`; return sh(m.d, F.ljus) + kant(m.l) + kant(m.r); };
    const torn = (x, y, s) => at(x, y, s, lit(rr(-30, -52, 60, 56, 3, F.stal) + sh('M-36 -52 V-70 H-22 V-60 H-8 V-70 H8 V-60 H22 V-70 H36 V-52Z', F.stal) + fl('M-9 4 V-18 Q-9 -28 0 -28 Q9 -28 9 -18 V4Z', INK) + fl('M-22 -42 h9 v10 h-9Z M13 -42 h9 v10 h-9Z', INK), s));
    return ram(K.solen(54, 48, 15) + sh('M10 132 Q60 76 120 112 Q180 50 232 84 Q264 92 290 74 V250 H10Z', F.tall) + torn(214, 74, .5) + vag(kurva([214, 78], [250, 100], [170, 110], [130, 122], 4, 8), .5) + sh('M10 176 Q80 104 160 136 Q230 118 290 158 V260 H10Z', F.blad) + torn(128, 138, .72) + vag(kurva([128, 138], [170, 158], [250, 150], [236, 196], 9, 17), .8) + botten('M10 240 Q90 196 180 214 Q250 196 290 212', F.tall) + vag(kurva([232, 202], [214, 246], [110, 206], [54, 250], 19, 27), 1.05) + torn(230, 208, 1.1) + botten('M10 236 Q70 212 128 258 Q200 282 290 240', F.blad), F.is);
  })(),
  samuraj: (() => {
    const m = V({ skin: '#efc396', hair: INK, shirt: F.natt, pants: F.natt, har: 'inget' }), cx = 140;
    const rad = (x, y, w, n, h = 13, d = 0) => rak(n, (i) => sh(`M${x - w - d * i} ${y + i * h} H${x + w + d * i} l${d} ${h} H${x - w - d * (i + 1)}Z`, i % 2 ? F.rod : F.natt, 5));
    return golv + at(13, 24, .915, man(m, cx, 1, () => ({ sko: F.brun, v: null, h: null, blick: 0, bakom: '',
      pa: rad(150, 136, 36, 5) + rad(120, 206, 20, 3, 12, 2) + rad(180, 206, 20, 3, 12, 2) + ror('M108 204 H192', F.sol, 9) + sh('M150 204 L136 222 L150 216 L164 222Z', F.sol, 5),
      framfor: pa(sh('M-62 -30 L-104 34 Q-84 48 -58 40 L-52 -6Z M62 -30 L104 34 Q84 48 58 40 L52 -6Z', F.natt) + st('M-74 -6 L-54 4 M-90 16 L-56 24 M74 -6 L54 4 M90 16 L56 24', F.rod, 8) + st('M-52 40 Q0 78 52 40', INK, 15) + st('M-52 40 Q0 78 52 40', F.rod, 4) + sh('M-68 -14 C-70 -62 -38 -86 0 -86 C38 -86 70 -62 68 -14 Q0 -40 -68 -14Z', F.natt) + st('M-36 -72 Q-46 -50 -46 -32 M36 -72 Q46 -50 46 -32', INK, 5) + sh('M-76 -8 Q0 -56 76 -8 L62 0 Q0 -30 -62 0Z', F.rod, 7) + sh('M0 -40 C-40 -44 -62 -74 -54 -116 C-42 -84 -24 -74 0 -72 C24 -74 42 -84 54 -116 C62 -74 40 -44 0 -40Z', F.sol)) }))
      + armen(m, cx, 1, [110, 146], [84, 178], [94, 208]) + ror('M238 164 V206', F.brun, 9) + st('M232 172 L244 180 M232 186 L244 194', F.sol, 4) + sh('M230 156 C232 100 240 60 262 24 C268 74 256 120 246 156Z', F.stal, 7) + st('M242 146 C244 110 250 80 258 56', VIT, 4) + el(238, 160, 20, 7, F.sol, 6) + armen(m, cx, 1, [170, 146], [200, 188], [238, 184])
      + [-1, 1].map((d) => at(cx + d * 42, 132, 1, rak(4, (i) => rr(-17, i * 12, 34, 13, 2, i % 2 ? F.rod : F.natt, 5)), d * -14)).join(''));
  })(),
  totempale: (() => {
    const oga = (x, y, r = 15) => el(x, y, r + 5, r, VIT, 6) + ci(x, y, 7.5, INK, 0);
    return golv + [-1, 1].map((d) => at(150, 0, 1, `<g transform="scale(${d} 1)">` + sh('M38 60 L132 26 Q140 62 124 96 L38 104Z', F.rod) + fl('M52 66 L122 42 Q126 56 122 70 L52 84Z', F.tall) + st('M70 60 V96 M94 50 V98 M118 40 V96', INK, 6) + '</g>')).join('')
      + sh('M98 108 V44 Q98 10 150 10 Q202 10 202 44 V108Z', F.tra) + sh('M108 30 Q128 14 146 34 Q148 48 128 46 Q112 46 108 30Z M192 30 Q172 14 154 34 Q152 48 172 46 Q188 46 192 30Z', F.tall, 5) + oga(128, 54, 11) + oga(172, 54, 11) + sh('M134 62 H166 L160 92 Q150 106 140 92Z', F.sol, 7)
      + rr(94, 106, 112, 86, 8, F.sjo) + ci(100, 110, 14, F.sjo) + ci(200, 110, 14, F.sjo) + sh('M110 122 Q128 108 144 122 M190 122 Q172 108 156 122', 'none', 7) + oga(128, 138, 11) + oga(172, 138, 11) + el(150, 152, 13, 9, INK, 0) + sh('M114 164 H186 Q184 182 168 182 H132 Q116 182 114 164Z', F.rod, 6) + fl('M124 167 h12 l-6 11Z M176 167 h-12 l6 11Z', VIT)
      + rr(94, 190, 112, 88, 6, F.tra) + sh('M104 206 Q126 190 146 208 L144 216 Q126 204 106 216Z M196 206 Q174 190 154 208 L156 216 Q174 204 194 216Z', INK, 4) + oga(126, 224, 10) + oga(174, 224, 10) + sh('M150 212 L162 242 H138Z', F.rod, 6) + sh('M112 250 H188 Q186 268 150 268 Q114 268 112 250Z', F.tall, 6) + st('M122 259 H178', VIT, 5);
  })(),
  dinosaurieskelett: (() => { // a T. rex as it stands in a museum
    const b = (d, w = 8) => ror(d, VIT, w);
    return rr(20, 266, 260, 18, 5, F.tra) + ror('M146 264 V150', F.gra, 5) + b('M18 196 Q70 178 112 146 Q150 124 186 104 Q206 92 208 74', 9) + rak(6, (i) => { const x = [34, 52, 70, 88, 106, 122][i], y = [190, 183, 174, 163, 150, 140][i]; return st(`M${x} ${y} l-7 -15`, INK, 13) + st(`M${x} ${y} l-7 -15`, VIT, 4); })
      + b('M136 138 L128 122 M152 130 L144 114 M168 122 L161 106 M184 112 L178 96', 5) + b('M150 134 Q142 164 158 186 M166 126 Q160 156 176 178 M182 116 Q178 146 194 164 M196 106 Q198 130 208 146', 5)
      + b('M112 148 L148 176 L122 212 L132 252 L160 258', 11) + b('M126 146 L100 180 L82 210 L78 252 L104 258', 11) + el(118, 148, 20, 15, VIT, 7, -30) + b('M200 150 L216 166 L232 158 M232 158 L240 152 M232 158 L242 164', 5)
      + sh('M196 68 L250 88 L282 84 Q284 100 262 104 L212 92Z', VIT) + sh('M184 62 C182 28 212 14 236 24 L278 42 Q292 50 288 72 L250 78 L220 74 Q196 86 184 62Z', VIT) + fl('M224 78 l5 12 l6 -11Z M240 79 l5 12 l6 -12Z M257 77 l5 12 l6 -13Z M272 75 l4 11 l6 -12Z', INK) + el(214, 46, 11, 13, INK, 0) + el(244, 50, 8, 9, INK, 0) + ci(272, 54, 4, INK, 0);
  })(),
};
