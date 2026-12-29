// A Swedish lesson: what the worksheet tells you to do, the signs between the words, letters and handwriting, and reading for others.
// The worksheets are seen from above, a pencil makes the mark, and the mark is the large coloured thing. Letters only where the letters are the word.
import * as K from './kit.mjs';
import { nacke, barn, armen, van, tofs, blek, nh, narm } from './delar.mjs';
import { bokstav } from './95-skola4.mjs';
import { B as GOR } from './3-rorelse.mjs';
import { B as DJUR3 } from './54-djur3.mjs';
import { B as SAGA } from './58-saga.mjs';
import { B as PLATS } from './75-platser2.mjs';
const { huvud, F, INK, BARN, st, sh, fl, ci, rr, ror, at } = K;
const VIT = '#fff';

// ---- helpers
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);   // another size, the line as wide as everywhere else
const bild = (x, y, s, i) => stor(x, y, s, at(-150, -150, 1, i));                                                          // a whole picture, small, its middle at x, y
const utan = (i) => i.replace(/^<path[^>]*\/>/, '');                                                                   // without its floor
const vrid = (a, x, y, i) => at(x, y, 1, i, a);
const vag = (x, y, n, a = 9) => `M${x} ${y} q${a} -13 ${2 * a} 0` + ` t${2 * a} 0`.repeat(n - 1) + ' ';                    // writing without letters
const andra = (p, n) => { const v = van(p); return [v, ...Object.values(BARN).filter((b) => b !== v && b !== p && b.har !== 'tofsar' && b.hair !== p.hair), ...Object.values(BARN)].filter((b, i, a) => a.indexOf(b) === i && b !== p).slice(0, n); };
const penna = (x, y, r, L = 120, c = F.sol) => vrid(r, x, y, sh('M0 0 L30 -14 V14Z', F.ljus, 7) + fl('M-1 0 L14 -6 V6Z', INK) + rr(30, -14, L - 30, 28, 4, c) + rr(L - 5, -14, 13, 28, 2, F.stal, 6) + sh(`M${L + 8} -14 H${L + 16} Q${L + 27} -14 ${L + 27} 0 Q${L + 27} 14 ${L + 16} 14 H${L + 8}Z`, F.ros, 7));   // 67-skola3
const pennhand = (p, x, y, s = 1.05) => at(x, y, s, sh('M-26 -20 Q-20 -36 0 -32 Q32 -28 38 0 Q40 28 14 32 Q-10 34 -16 14 Q-30 0 -26 -20Z', p.skin, 7) + st('M-22 -4 Q-8 -8 4 -2 M-14 14 Q0 8 10 14', INK, 5));  // 23-amnen
const skriver = (p, x, y, r = -34, L = 104, c = F.sol) => { const a = r * Math.PI / 180, X = x + 60 * Math.cos(a), Y = y + 60 * Math.sin(a) + 12; return ror(`M${X + 48} 340 L${X + 24} ${Y + 24}`, p.shirt, 38) + penna(x, y, r, L, c) + pennhand(p, X, Y); };   // the tip at x, y; the arm leaves the picture below
const papper = rr(10, 10, 280, 280, 14, VIT);
const stjarna = (x, y, r, c = F.sol) => sh([...Array(10)].map((_, i) => { const v = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .52 : r; return (i ? 'L' : 'M') + (x + Math.cos(v) * q).toFixed(1) + ' ' + (y + Math.sin(v) * q).toFixed(1); }).join(' ') + 'Z', c);
const hjarta = (x, y, s) => stor(x, y, s, K.hjarta(0, 0, 1, F.ros));
const tre = stjarna(80, 76, 44) + hjarta(214, 78, 1.2) + K.boll(112, 194, 42, F.sjo);                                       // three things on a worksheet
const blomma = (x, y, s = 1, c = F.rod) => stor(x, y, s, st('M0 10 V70', F.tall, 8) + sh('M0 62 Q-30 58 -34 34 Q-6 34 0 62Z M0 62 Q30 58 34 34 Q6 34 0 62Z', F.blad, 6) + [0, 1, 2, 3, 4].map((i) => ci(+(18 * Math.sin(i * 1.257)).toFixed(1), +(-18 * Math.cos(i * 1.257)).toFixed(1), 13, c, 6)).join('') + ci(0, 0, 10, F.sol, 6));
const skrift = (o, x, y, s, d, w, c) => [...o].map((b, i) => bokstav(b, x + i * d, y, s, Array.isArray(c) ? c[i] : c, w)).join('');
const vante = sh('M-40 44 C-54 0 -48 -66 -4 -70 C24 -72 38 -46 38 -14 C44 -30 60 -40 70 -26 C78 -10 58 14 40 32 L38 48Z', F.rod) + st('M-42 -20 L-24 -34 L-8 -18 L10 -34 L28 -20', VIT, 8) + rr(-50, 40, 98, 32, 11, F.gradde);
const rygg = (k, x, y, s) => sh(`M${x - 96 * s} 304 C${x - 96 * s} ${y + 66 * s} ${x - 52 * s} ${y + 50 * s} ${x} ${y + 50 * s} C${x + 52 * s} ${y + 50 * s} ${x + 96 * s} ${y + 66 * s} ${x + 96 * s} 304Z`, k.shirt) + nacke(x, y, k, tofs(k) ? s * .86 : s);   // somebody seen from behind
const rad = (y, n = 13) => st(vag(34, y, n, 9), F.gra, 7);
const tavla = rr(8, 8, 284, 186, 12, F.tra) + rr(22, 22, 256, 158, 6, F.tall, 6);

// ---- big and small letter
const STORA = ror('M36 236 L90 66 L144 236 M56 182 H124', F.rod, 26), LILLA = ror('M260 134 V236 M260 186 a36 46 0 1 0 -72 0 a36 46 0 1 0 72 0Z', F.rod, 26);

export const B = {
  // ---- what the worksheet says
  ringa_in: (p) => papper + tre + st('M166 246 C196 196 160 130 106 132 C56 134 32 176 42 214 C54 260 126 274 176 232', F.rod, 12) + skriver(p, 178, 230, -30, 100, F.rod),
  stryka_under: (p) => papper + rad(58) + skrift('SOL', 64, 122, 2.2, 58, 16, INK) + st('M34 184 H184', F.rod, 16) + skriver(p, 186, 184, 26, 90, F.rod),
  stryka_over: (p) => papper + tre + st('M36 226 L190 164', F.rod, 15) + skriver(p, 192, 163, 30, 96, F.rod),
  kryssa_i: (p) => papper + K.boll(64, 62, 30, F.sjo) + stjarna(64, 152, 33) + hjarta(64, 240, .9) + [62, 150, 238].map((y) => rr(114, y - 36, 72, 72, 8, VIT)).join('') + st('M128 40 L172 84 M172 40 L128 84', F.rod, 14) + skriver(p, 174, 86, 28, 100, F.rod),
  dra_streck: (p) => papper + stjarna(62, 66, 40) + K.boll(56, 226, 34, F.sjo) + K.boll(238, 62, 34, F.sjo) + stjarna(242, 230, 38) + st('M204 88 L92 196', F.rod, 13) + skriver(p, 92, 196, 34, 88, F.rod),
  para_ihop: (p) => { const kort = (d) => vrid(d * -3, 150 + d * 59, 172, rr(-53, -70, 106, 140, 14, F.is) + stor(-4 * d, 2, .72, d < 0 ? vante : K.spegla(vante, 0))), annat = (x, i) => rr(x - 36, 10, 72, 76, 12, VIT) + i;   // the odd cards stay behind, pale
    return blek(annat(62, K.boll(62, 48, 22, F.sjo)) + annat(150, stjarna(150, 49, 25)) + annat(238, hjarta(238, 48, .7))) + narm(p, 'M30 336 L56 256') + narm(p, 'M270 336 L244 256') + kort(-1) + kort(1) + nh(p, 64, 244, 14, 1) + nh(p, 236, 244, -14, -1); },
  fylla_i: (p) => K.solen(150, 56, 27) + [56, 150, 244].map((x, i) => rr(x - 42, 112, 84, 96, 10, i === 1 ? '#fff3dc' : VIT)).join('') + skrift('S', 56, 160, 2.2, 0, 15, INK) + skrift('L', 244, 160, 2.2, 0, 15, INK) + skrift('O', 150, 160, 2.2, 0, 15, F.rod) + skriver(p, 164, 188, 58, 100, F.rod),
  skriva_sitt_namn: (p) => papper + huvud(tofs(p) ? 80 : 74, 82, p, 'glad', { s: tofs(p) ? .54 : .66 }) + st('M136 112 H272', INK, 7) + st('M144 108 C134 70 156 38 160 62 C162 84 146 106 162 104 C178 100 174 74 184 76 C196 80 180 106 196 104 C210 102 202 80 214 78 C228 78 212 106 230 100', F.sjo, 9) + [176, 214, 252].map((y, i) => st(`M34 ${y} H${[266, 266, 150][i]}`, F.stal, 7)).join('') + skriver(p, 230, 100, 66, 96),
  spara_bokstaver: (p) => { const prickar = (d) => `<path d="${d}" fill="none" stroke="${F.gra}" stroke-width="15" stroke-linecap="round" stroke-dasharray="0.1 25"/>`;
    return papper + prickar('M42 258 L122 46 L202 258 M76 180 H172') + st('M42 258 L122 46 L160 146', F.rav, 19) + skriver(p, 162, 150, -30, 100, F.rav); },

  // ---- listening to words
  rimma: stor(82, 184, .88, K.hus(0, 0, .96) + rr(-18, -48, 36, 48, 4, F.brun) + rr(-54, -70, 28, 28, 4, F.is, 6)) + bild(222, 102, .54, DJUR3.mus_djur) + skrift('HUS', 38, 234, 1.6, 40, 12, [INK, F.rod, F.rod]) + skrift('MUS', 186, 234, 1.6, 40, 12, [INK, F.rod, F.rod]) + st('M64 276 H132 M212 276 H280', F.rod, 9),
  stavelse: (p) => stor(150, 110, .68, at(-150, -160, 1, GOR.klappa_hander(p))) + rr(6, 194, 168, 92, 16, F.rod) + rr(182, 194, 112, 92, 16, F.sjo) + skrift('SOF', 38, 240, 1.75, 52, 14, VIT) + skrift('FA', 214, 240, 1.75, 48, 14, VIT),

  // ---- the signs, very large, where they stand in the writing
  punkt: papper + rad(66) + rad(118) + st(vag(34, 224, 6, 11), INK, 11) + ci(216, 208, 42, F.rod),
  kommatecken: papper + rad(66) + st(vag(28, 190, 3, 11), INK, 11) + st(vag(210, 190, 3, 11), INK, 11) + sh('M106 158 A44 44 0 1 1 192 172 C188 222 158 258 112 268 C136 246 146 226 146 202 C122 200 106 182 106 158Z', F.sjo),
  fragetecken: ror('M88 104 C84 30 212 12 216 92 C216 142 150 138 150 196', F.sjo, 34) + ci(150, 260, 27, F.sjo),
  utropstecken: sh('M112 48 C112 2 188 2 188 48 L172 184 Q150 210 128 184Z', F.rav) + ci(150, 254, 30, F.rav),
  stor_bokstav: st('M10 256 H290', F.is, 7) + blek(LILLA) + STORA,
  liten_bokstav: st('M10 256 H290', F.is, 7) + blek(STORA) + LILLA,
  skrivstil: (() => { let x = 26; const y = 206, l = () => { const d = ` C${x + 40} ${y - 14} ${x + 66} ${y - 136} ${x + 42} ${y - 140} C${x + 18} ${y - 142} ${x + 16} ${y} ${x + 54} ${y}`; x += 54; return d; }, e = () => { const d = ` C${x + 34} ${y - 6} ${x + 52} ${y - 66} ${x + 30} ${y - 68} C${x + 8} ${y - 68} ${x + 8} ${y} ${x + 44} ${y}`; x += 44; return d; };
    const d = `M${x} ${y}` + l() + e() + l() + e(); return papper + st('M10 62 H290 M10 134 H290 M10 210 H290 M10 262 H290', F.is, 6) + papper.replace(VIT, 'none') + st(d, F.sjo, 13) + penna(x + 1, y, -70, 108); })(),

  // ---- what is written
  berattelse: stor(156, 176, .8, K.trad(0, 0)) + bild(82, 112, .5, utan(PLATS.slott)) + bild(208, 104, .6, utan(SAGA.drake_saga)) + stor(150, 236, 1.7, K.bok(0, 0)),
  dikt: rr(28, 10, 244, 280, 12, VIT) + [[52, 5], [80, 3], [108, 5], [136, 3]].map(([y, n]) => st(vag(56, y, n, 9), INK, 8)).join('') + [[186, 4], [214, 3], [242, 4]].map(([y, n]) => st(vag(56, y, n, 9), INK, 8)).join('') + stor(212, 78, 1.35, K.hjarta(0, 0)) + blomma(204, 176, 1.32, F.lila),
  rubrik: rr(28, 8, 244, 284, 12, VIT) + skrift('SOL', 84, 66, 2.5, 66, 18, F.rod) + blek(rr(52, 122, 88, 88, 6, F.is, 7) + K.solen(96, 166, 17) + st(vag(160, 138, 5) + vag(160, 168, 5) + vag(160, 198, 5) + vag(56, 236, 10) + vag(56, 264, 7), INK, 7)),
  sida_bok: (() => { const v = sh('M150 78 Q86 42 14 60 V256 Q86 238 150 272Z', VIT) + st(vag(38, 104, 5) + vag(38, 138, 5) + vag(38, 172, 5) + vag(38, 206, 3), INK, 7);
    return blek(v) + sh('M150 78 Q214 42 286 60 V256 Q214 238 150 272Z', F.sol) + stor(214, 124, .7, K.hus(0, 40, .8, VIT) + rr(-14, 6, 28, 34, 3, F.brun)) + st('M172 156 Q214 146 266 150', F.tall, 9) + st(vag(172, 190, 5) + vag(172, 218, 5), INK, 7); })(),
  vanda_blad: (p) => sh('M150 112 Q84 76 14 92 V274 Q84 256 150 288 Q216 256 286 274 V92 Q216 76 150 112Z', F.rod) + sh('M150 106 Q88 76 28 90 V256 Q88 240 150 270 Q212 240 272 256 V90 Q212 76 150 106Z', VIT, 7) + st(vag(48, 130, 4) + vag(48, 160, 4) + vag(48, 190, 4), INK, 6)
    + sh('M150 106 C156 50 184 16 226 14 V176 C184 184 156 214 150 270Z', F.is) + st('M172 96 Q186 72 206 64 M172 126 Q186 102 206 94', INK, 6) + ror('M300 330 L262 164', p.shirt, 36) + at(236, 120, 1.05, sh('M34 34 C44 10 34 -24 8 -30 Q-20 -36 -26 -22 Q-26 -12 -10 -10 Q-28 -6 -26 6 Q-24 14 -8 12 Q-16 20 -8 28 Q6 42 34 34Z', p.skin, 7) + st('M-8 -10 H8 M-6 12 H8', INK, 5)) + K.fart('M118 44 Q132 24 154 16 M92 62 Q96 54 102 48'),

  // ---- in class
  lasa_for_klassen: (p) => { const [a, b, c] = andra(p, 3), s = .78; return at(0, -64, 1, barn(p, 150, s, () => ({ face: 'oppen', v: null, h: null })) + stor(150, 228, .84, K.bok(0, 0)) + armen(p, 150, s, [128, 200], [90, 222], [92, 242]) + armen(p, 150, s, [172, 200], [210, 222], [208, 242])) + rygg(a, 58, 238, .52) + rygg(b, 242, 238, .52) + rygg(c, 150, 254, .5); },
  titta_pa_tavlan: (p) => { const [a, b] = andra(p, 2); return tavla + K.solen(72, 68, 17) + blomma(178, 82, 1.2, F.ros) + rygg(a, 58, 230, .52) + rygg(b, 242, 230, .52) + rygg(p, 150, 224, .6); },
};
