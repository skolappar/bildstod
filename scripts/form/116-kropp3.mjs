// More of the body, outside and inside. As in 18-kropp: the part in full colour, the same drawing around it pale.
import * as K from './kit.mjs';
const { huvud, F, INK, VUXEN, ci, el, st, sh, fl, rr, ror, at, spegla } = K;
import { blek, ogon, nacke, tofs, MUN } from './delar.mjs';
import { B as SAKER } from './8-saker.mjs';

const VIT = '#fff';
const par = (i) => i + spegla(i);
const par0 = (i) => i + spegla(i, 0);
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);

// ---- one open hand for all fingers: vald = the finger in full colour, 'alla' = the whole hand
const FINGRAR = { tumme: 'M112 226 L46 158', pek: 'M106 178 L88 84', lang: 'M138 172 L132 48', ring: 'M170 174 L178 62', lill: 'M200 186 L226 108' };
const HAND = 'M90 174 Q90 166 98 166 H206 Q214 166 214 178 C214 214 206 236 192 252 V312 H112 V256 C94 236 90 208 90 174Z';
const LEDER = { tumme: 'M66 194 L80 180', pek: 'M82 118 L104 114 M88 152 L108 148', lang: 'M124 86 H144 M127 130 H146', ring: 'M165 98 L186 100 M163 138 L182 140', lill: 'M206 134 L226 141 M198 162 L216 168' };
const hand = (p, vald) => { const c = (k) => vald === 'alla' || k === vald, bred = (k) => (k === 'lill' ? 34 : k === 'tumme' ? 42 : 40), n = Object.keys(FINGRAR), lag = (v) => n.filter((k) => c(k) === v);
  const f = (k) => st(FINGRAR[k], INK, bred(k)), s = (k) => st(FINGRAR[k], p.skin, bred(k) - 14), l = (k) => st(LEDER[k], INK, 4.5);
  const blekt = lag(false).map(f).join('') + sh(HAND, p.skin) , inne = fl(HAND, p.skin) + lag(false).map(s).join('') + lag(false).map(l).join('');
  return vald === 'alla' ? n.map(f).join('') + sh(HAND, p.skin) + n.map(s).join('') + n.map(l).join('') : blek(blekt) + lag(true).map(f).join('') + blek(inne) + lag(true).map((k) => s(k) + l(k)).join(''); };

// ---- the legs from the waist down, from the front or from behind
const LAR = 'M58 78 C58 120 70 144 73 166 Q100 178 127 166 C130 144 142 120 144 78Z', SMAL = 'M73 166 C62 194 72 228 80 256 H118 C128 228 138 194 127 166 Q100 178 73 166Z', VAD = 'M73 166 C50 196 66 232 82 256 H118 C132 232 150 196 127 166 Q100 178 73 166Z';
const benen = (p, bak, vad) => blek(par(sh(LAR, p.skin) + sh(bak ? VAD : SMAL, p.skin) + (bak ? st('M84 164 Q100 174 116 164', INK, 5) + sh('M72 290 V264 Q72 248 88 248 H112 Q128 248 128 264 V290Z', F.rav) + st('M100 250 V272', INK, 6) : st('M86 162 Q100 176 114 162', INK, 5) + sh('M58 290 V276 Q60 252 84 250 H114 Q130 252 130 268 V290Z', F.rav) + st('M58 276 H128', INK, 5)))
    + sh('M54 18 H246 L254 96 Q206 106 158 96 L150 70 L142 96 Q94 106 46 96Z', p.pants) + st('M52 38 H248 M150 38 V70', INK, 6))
  + par(vad);
const KANT = (d, f, i = '') => (q) => fl(f, q.skin) + st(d, INK) + i;

// ---- a grown-up in a short top and tights, for the waist and the hips
const KVINNA = { ...VUXEN.mamma, shirt: F.ros, pants: F.natt };
const TOPP = 'M112 108 C80 112 70 126 72 148 L92 184 Q150 196 208 184 L228 148 C230 126 220 112 188 108 Q150 142 112 108Z', MIDJA = 'M92 184 C104 200 104 208 90 236 Q150 250 210 236 C196 208 196 200 208 184 Q150 196 92 184Z', HOFT = 'M90 234 C68 258 62 286 66 314 H144 L150 298 L156 314 H234 C238 286 232 258 210 234 Q150 250 90 234Z';
const kvinna = blek(ror('M150 80 V112', KVINNA.skin, 28) + ror('M84 128 L40 182 L34 244 M216 128 L260 182 L266 244', KVINNA.skin, 25) + sh(MIDJA, KVINNA.skin) + sh(HOFT, KVINNA.pants) + sh(TOPP, KVINNA.shirt) + huvud(150, 60, KVINNA, 'glad', { s: .62 }));

// ---- a child's body for what is inside it: a small head, a large belly
const kropp = (p, bak = false) => blek(ror('M150 82 V106', p.skin, 26) + ror('M76 128 L36 180 L34 236 M224 128 L264 180 L266 236', p.shirt, 27) + ci(34, 240, 15, p.skin) + ci(266, 240, 15, p.skin) + sh('M112 100 C74 104 58 122 62 158 L74 244 H226 L238 158 C242 122 226 104 188 100 Q150 118 112 100Z', p.shirt)
  + sh('M72 236 Q150 250 228 236 L242 314 H164 L150 290 L136 314 H58Z', p.pants) + (bak ? nacke(150, 55, p, .56) : huvud(150, 55, p, 'glad', { s: .56 })));

const oga = (p) => SAKER.oga(p).replace(/^<path[^>]*>/, '');      // the eye of 8-saker without its lashes
const frans = (l, w) => st(l.map(([x, y, a, b]) => `M${x} ${y} Q${x + a * .35} ${y + b * .75} ${x + a} ${y + b}`).join(' '), INK, w);
const liten = (x, y, s = 1, r = 0) => at(x, y, s, sh('M0 -26 C12 -38 38 -34 36 -4 C34 14 26 20 22 30 Q14 38 8 26 Q0 16 -8 26 Q-14 38 -22 30 C-26 20 -34 14 -36 -4 C-38 -34 -12 -38 0 -26Z', VIT, 7) + st('M-22 -6 Q-22 -18 -13 -20', F.is, 7), r); // a milk tooth: a wide crown, short roots
const gnista = (x, y, s = 1) => at(x, y, s, sh('M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20Z', F.sol, 5));

const FOT = 'M70 134 C60 172 84 200 86 236 C86 270 104 292 138 292 C176 292 190 268 188 234 C186 200 220 178 218 138 C214 108 176 100 142 98 C104 94 78 104 70 134Z';
const TAR = [[92, 62, 30, 40, -6], [139, 58, 18, 26, 0], [172, 68, 17, 23, 6], [201, 86, 15, 20, 14], [224, 110, 13, 17, 22]];

export const B = {
  // ---- hands
  tumme: (p) => hand(p, 'tumme'),
  pekfinger: (p) => hand(p, 'pek'),
  lillfinger: (p) => hand(p, 'lill'),
  handflata: (p) => blek(hand(p, 'alla')) + fl('M94 176 Q152 160 210 178 C210 212 202 236 188 254 Q150 262 114 254 C96 236 92 208 94 176Z', p.skin) + st('M214 178 C214 214 206 236 191 254 M113 256 C102 244 97 234 94 222', INK) + st('M122 184 C150 190 134 232 138 250 M124 214 Q160 212 196 224 M132 190 Q166 206 204 190', INK, 5),
  knytnave: (p) => ror('M150 244 V282', p.shirt, 86) + sh('M98 196 H202 L198 256 H102Z', p.skin) + sh('M62 96 Q62 70 86 70 H216 Q242 70 242 96 V174 Q242 218 204 220 H104 Q62 216 62 174Z', p.skin) + [66, 110, 154, 198].map((x, i) => rr(x - 6, [58, 46, 48, 60][i], 48, [108, 122, 120, 104][i], 23, p.skin)).join('') + ror('M66 176 Q84 206 126 192 L170 172', p.skin, 34) + st('M168 160 Q182 166 178 178', INK, 5),
  // ---- legs and hips
  vad_kroppsdel: (p) => benen(p, true, KANT('M73 170 C50 198 66 230 80 252 M127 170 C150 198 134 230 120 252', 'M73 168 Q100 180 127 168 C150 198 132 232 119 250 Q100 244 81 250 C68 232 50 198 73 168Z', st('M100 190 V210 L88 226 M100 210 L112 226', INK, 6))(p)),
  lar: (p) => benen(p, false, KANT('M60 98 C62 128 70 146 73 164 M144 98 C140 128 130 146 127 164', 'M59 101 Q94 108 141 98 L144 98 C140 128 130 146 127 164 Q100 150 73 164 C70 146 62 128 59 101Z')(p)),
  smalben: (p) => benen(p, false, KANT('M73 170 C62 196 72 226 79 250 M127 170 C138 196 128 226 121 250', 'M73 172 Q100 188 127 172 C138 196 128 226 119 248 Q100 246 81 248 C72 226 62 196 73 172Z', st('M100 194 V232', INK, 6))(p)),
  midja: kvinna + fl(MIDJA, KVINNA.skin) + st('M92 184 C104 200 104 208 90 236 M208 184 C196 200 196 208 210 236', INK, 9),
  hoft: kvinna + par(fl('M92 238 C70 260 64 282 66 302 Q100 296 118 272 Q124 254 118 243Z', KVINNA.pants) + st('M90 236 C70 258 63 282 66 304', INK, 9)),
  // ---- the face, close to
  nasborre: (q) => { const p = tofs(q) ? { ...q, har: 'lugg' } : q; return blek(ror('M150 236 V276', p.skin, 34) + sh('M36 312 C36 288 76 280 118 272 Q150 296 182 272 C224 280 264 288 264 312Z', p.shirt) + stor(150, 158, 1.72, huvud(0, 0, p, 'ingen') + par0(el(-34, -8, 9.5, 12, INK, 0) + ci(-37, -12, 3.6, VIT, 0)) + st('M-14 47 Q0 53 14 47', INK, 6.5)))
    + stor(150, 158, 1.72, par0(sh('M17 2 C38 -2 47 16 41 29 Q34 41 14 36Z', p.skin)) + sh('M-9 -14 C-10 2 -18 4 -19 18 C-20 32 -14 36 -9 40 Q0 46 9 40 C14 36 20 32 19 18 C18 4 10 2 9 -14', p.skin) + fl('M-6.5 -19 H6.5 V-10 H-6.5Z', p.skin) + par0(el(-22, 29, 12.5, 9, INK, 0, 14))); },
  ogonfransar: (p) => blek(oga(p)) + frans([[34, 158, -24, -30], [58, 128, -24, -40], [86, 105, -18, -48], [118, 91, -10, -54], [150, 86, 0, -58], [182, 91, 10, -54], [214, 105, 18, -48], [242, 128, 24, -40], [266, 158, 24, -30]], 11) + st('M24 174 C64 110 106 86 150 86 C194 86 236 110 276 174', INK, 13)
    + frans([[62, 214, -14, 26], [92, 230, -10, 30], [122, 239, -5, 32], [150, 242, 0, 33], [178, 239, 5, 32], [208, 230, 10, 30], [238, 214, 14, 26]], 8),
  pupill: (p) => blek(oga(p) + st('M150 110 V122 M150 206 V218 M96 164 H108 M192 164 H204 M112 126 L120 134 M188 126 L180 134 M112 202 L120 194 M188 202 L180 194', INK, 5)) + ci(150, 164, 40, INK) + ci(135, 148, 13, VIT, 0),
  tandkott: blek(sh('M10 150 C30 78 92 28 128 38 Q150 46 172 38 C208 28 270 78 290 150 C270 226 206 270 150 270 C94 270 30 226 10 150Z', F.rod)) + sh('M34 148 C54 96 100 64 150 66 C200 64 246 96 266 148 C246 204 198 238 150 238 C102 238 54 204 34 148Z', MUN, 7)
    + sh('M34 148 C54 96 100 64 150 66 C200 64 246 96 266 148 L244 128 H56Z', F.ros, 7) + sh('M44 166 C68 212 106 238 150 238 C194 238 232 212 256 166 L236 180 H64Z', F.ros, 7)
    + blek([[62, 28, 26], [92, 34, 34], [130, 38, 40], [170, 38, 40], [208, 34, 34], [238, 28, 26]].map(([x, w, h]) => sh(`M${x - w / 2} 142 V${142 - h * .5} Q${x} ${142 - h * 1.35} ${x + w / 2} ${142 - h * .5} V142 Q${x} 152 ${x - w / 2} 142Z`, VIT, 6)).join('') + [[84, 28, 24], [116, 32, 30], [150, 34, 34], [184, 32, 30], [216, 28, 24]].map(([x, w, h]) => sh(`M${x - w / 2} 172 V${172 + h * .5} Q${x} ${172 + h * 1.35} ${x + w / 2} ${172 + h * .5} V172 Q${x} 164 ${x - w / 2} 172Z`, VIT, 6)).join('')),
  mjolktand: (p) => hand(p, 'alla') + liten(150, 210, 1) + gnista(204, 182, .9) + gnista(110, 186, .7),
  finnar: (() => { const p = { skin: '#f4c9a0', hair: '#7a4322', har: 'inget' }, f = (x, y, r = 5.5) => ci(x, y, r + .4, F.rod, 0) + ci(x - .8, y - 1.2, 1.6, F.rosa, 0);
    return blek(ror('M150 236 V276', p.skin, 34) + sh('M36 312 C36 288 76 280 118 272 Q150 296 182 272 C224 280 264 288 264 312Z', F.natt) + stor(150, 158, 1.72, huvud(0, 0, p, 'ingen') + ogon(0, 2) + st('M-14 34 Q0 44 14 34', INK, 6.5) + sh('M-65 6 C-80 -40 -50 -82 -8 -76 C20 -92 80 -60 65 6 C62 -14 58 -30 48 -42 Q0 -56 -48 -42 C-58 -30 -62 -14 -65 6Z', p.hair)))
      + at(150, 158, 1.72, f(-30, -30) + f(-12, -36, 4.6) + f(8, -27, 6) + f(29, -33, 4.6) + f(-46, 20, 6) + f(-33, 28, 4.8) + f(-50, 34, 4.4) + f(45, 22, 5) + f(34, 33, 6) + f(51, 9, 4.2) + f(6, 47, 4.8) + f(1, 14, 4.2)); })(),
  // ---- inside
  ryggrad: (p) => kropp(p, true) + [...Array(10)].map((_, i) => { const y = 92 + i * 17, w = 20 + i * 2.2; return st(`M${150 - w} ${y + 3} L${150 + w} ${y + 3}`, INK, 14) + st(`M${150 - w} ${y + 3} L${150 + w} ${y + 3}`, VIT, 5) + rr(150 - w * .55, y - 7, w * 1.1, 17, 6, VIT, 5); }).join('') + sh('M126 262 Q150 254 174 262 L156 294 Q150 300 144 294Z', VIT, 6) + ci(143, 272, 2.6, INK, 0) + ci(157, 272, 2.6, INK, 0),
  skalle: stor(150, 148, 2.2, sh('M0 -58 C48 -58 66 -24 60 8 C57 24 46 28 44 34 V46 Q44 58 32 58 H-32 Q-44 58 -44 46 V34 C-46 28 -57 24 -60 8 C-66 -24 -48 -58 0 -58Z', VIT) + el(-25, 0, 15, 17, INK, 0) + el(25, 0, 15, 17, INK, 0) + ci(-29, -6, 5, VIT, 0) + ci(21, -6, 5, VIT, 0) + sh('M0 12 Q-9 22 -5 24 L0 21 L5 24 Q9 22 0 12Z', INK, 4) + st('M-30 36 Q0 46 30 36 M-18 39 V52 M-6 41 V54 M6 41 V54 M18 39 V52', INK, 6) + st('M-40 -26 Q-32 -42 -16 -46', F.stal, 8)),
  magsack: (p) => kropp(p) + ror('M150 112 V156', F.ros, 14) + ror('M112 226 Q88 222 88 246 V262', F.ros, 14) + sh('M140 152 Q152 166 162 148 C184 124 226 142 224 186 C222 236 176 260 138 248 Q122 242 110 246 Q98 232 106 214 Q124 206 138 208 C158 208 164 190 150 172 Q142 162 140 152Z', F.ros) + fl('M144 146 H156 V156 H144Z', F.ros) + st('M188 160 Q204 172 200 196 M178 178 Q188 190 178 212 M152 230 Q172 230 184 220', MUN, 6),
  tarmar: (p) => { const d = 'M92 254 V172 Q92 152 112 156 Q150 170 188 156 Q208 152 208 172 V236 Q208 262 184 258 Q150 252 150 284', t = 'M118 188 H176 Q188 188 188 199 Q188 210 176 210 H126 Q114 210 114 221 Q114 232 126 232 H176 M126 232 Q114 232 114 243 Q114 254 128 254'; return kropp(p) + st(t, INK, 22) + st(t, F.rosa, 10) + st(d, INK, 33) + st(d, F.ros, 20) + st('M83 232 Q92 238 101 232 M83 206 Q92 212 101 206 M83 180 Q92 186 101 180 M124 151 Q120 160 124 169 M150 156 Q146 164 150 173 M176 151 Q180 160 176 169 M199 184 Q208 190 217 184 M199 210 Q208 216 217 210 M199 236 Q208 242 217 236', MUN, 5); },
  urinblasa: (p) => kropp(p) + ror('M112 150 C112 190 130 196 134 222 M188 150 C188 190 170 196 166 222', F.sol, 5) + ror('M150 276 V292', F.ros, 10) + sh('M150 206 C188 206 204 226 198 250 C192 272 168 284 150 284 C132 284 108 272 102 250 C96 226 112 206 150 206Z', F.ros) + sh('M114 240 Q132 232 150 240 T186 240 C184 260 166 270 150 270 C134 270 116 260 114 240Z', F.sol, 5),
  blodadror: (p) => { const r = 'M143 124 C140 96 138 92 128 74 M143 124 C112 122 92 140 78 164 S54 200 44 230 M66 184 Q68 206 64 224 M143 124 C140 170 140 196 126 214 S124 250 122 272 M126 214 C112 228 112 246 110 262 M143 158 Q122 162 112 182 M142 180 Q124 188 118 200', d = (s) => st(s, F.rod, 7);
    return blek(ror('M150 80 V116', p.skin, 32) + ror('M104 138 L64 194 L48 232 M196 138 L236 194 L252 232', p.skin, 42) + ror('M120 224 V268 M180 224 V268', p.skin, 50) + sh('M112 106 C84 110 74 126 78 150 L90 236 Q150 250 210 236 L222 150 C226 126 216 110 188 106 Q150 124 112 106Z', p.skin) + fl('M95 206 H146 V246 H95Z M154 206 H205 V246 H154Z', p.skin) + fl('M80 130 L108 128 L96 168 L76 172Z M220 130 L192 128 L204 168 L224 172Z', p.skin) + huvud(150, 63, p, 'glad', { s: .66 }))
      + spegla(st(r, F.sjo, 7)) + d(r) + K.hjarta(150, 132, .72); },
  // ---- skin and feet
  arr: (p) => at(2, 26, 1.04, ror('M62 82 H122 Q190 82 190 150 V194', p.skin, 78) + rr(14, 30, 58, 106, 10, p.pants) + st('M56 34 V132', INK, 6) + sh('M146 210 V194 H234 V210Z', VIT, 7) + sh('M144 246 V214 Q144 206 154 206 H226 Q234 206 238 214 Q246 226 264 230 Q276 234 276 246Z', F.sjo) + st('M122 62 Q172 70 196 122', F.ros, 17) + st('M122 62 Q172 70 196 122 M134 52 L130 76 M154 56 L145 80 M174 68 L160 88 M190 84 L173 100 M203 104 L183 114', MUN, 5)),
  fotsula: (p) => blek(TAR.map(([x, y, a, b, r]) => el(x, y, a, b, p.skin, 8, r)).join('')) + sh(FOT, p.skin) + st('M92 132 Q140 118 196 142 M176 196 Q160 214 164 238', INK, 6),
  storta: (p) => blek(TAR.slice(1).map(([x, y, a, b, r]) => el(x, y, a, b, p.skin, 8, r) + el(x, y - b * .35, a * .5, b * .36, F.gradde, 5, r)).join('') + sh(FOT, p.skin) + sh('M70 306 L76 246 Q138 232 200 246 L206 306Z', p.pants) + st('M76 262 Q138 248 201 262', INK, 5)) + fl('M66 124 C54 84 56 20 92 18 C128 20 126 72 116 110 Q94 136 66 124Z', p.skin) + st('M67 122 C54 84 56 20 92 18 C126 20 126 68 118 98', INK) + sh('M73 52 Q71 30 91 28 Q111 28 111 50 Q111 64 92 65 Q74 65 73 52Z', F.gradde, 6),
};
