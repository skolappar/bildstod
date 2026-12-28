// More people: the family, somebody we do not know, and beings of the tales. Relatives as in 19-familj: the one meant in full colour, the others pale.
import * as K from './kit.mjs';
import { armen, tofs, inte, nacke, palm, ogon, kinder, blek, mamma, pappa, MUN } from './delar.mjs';
import { B as DJUR } from './30-djur2.mjs';
const { figur, huvud, arm, F, INK, BARN, VUXEN, ci, el, st, sh, fl, rr, ror, at } = K;
const VIT = '#fff', { mormor } = VUXEN, GRA = '#e3e1dd', golv = K.golv(278, 10, 290);

// ---- helpers
// a figure of size s with its middle at cx, every point in picture coordinates (as in 16-kanslor2); pa, framfor and hatt in its own
const fg = (p, { cx = 150, s = 1, inre, hatt = '', ...o } = {}) => {
  const q = ([x, y]) => [(x - cx) / s + 150, (y - 272) / s + 272], r = { ...o }, vux = p.vuxen;
  for (const k of ['hals', 'hoft', 'huvud']) if (o[k]) r[k] = q(o[k]);
  for (const k of ['v', 'h', 'vb', 'hb']) if (o[k]) r[k] = o[k].map(q);
  r.huvud ||= r.hals ? [r.hals[0], r.hals[1] - (vux ? 54 : 64)] : [150, vux ? 78 : 104];
  if (tofs(p)) { const b = 106 * s * .84 * (vux ? .84 : 1) + 6, x = cx + (r.huvud[0] - 150) * s; r.hs = Math.min(.84, o.hs || 1); r.huvud = [r.huvud[0] + (Math.min(Math.max(x, b), 300 - b) - x) / s, r.huvud[1] + 4]; }
  if (inre) r.face = 'ingen';
  r.framfor = at(r.huvud[0], r.huvud[1], (r.hs || 1) * (vux ? .84 : 1), (inre || '') + hatt, o.lut || 0) + (r.framfor || '');
  return figur(p, { ...r, s, dx: cx - 150 });
};
const V = (o) => ({ ...mamma, skagg: false, glasogon: false, ...o });
const egen = (cx, s, i) => at(cx - 150 * s, 272 * (1 - s), s, i);                                      // in the figure's own coordinates, behind it
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);
const grepp = (p, x, y, r = 12) => ci(x, y, r, p.skin, 7);
const natt = (i) => rr(12, 12, 276, 276, 28, F.natt) + i;
const stjarna = (x, y, r, c = F.sol, w = 6) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; return `${(x + q * Math.cos(v)).toFixed(1)} ${(y + q * Math.sin(v)).toFixed(1)}`; }).join(' L') + 'Z', c, w);
const skratt = (b = 0, c = 0) => sh(`M${-19 + b} ${21 + c} H${19 + b} Q${17 + b} ${44 + c} ${b} ${44 + c} Q${-17 + b} ${44 + c} ${-19 + b} ${21 + c}Z`, MUN, 6);
const krona = (y = 0) => at(0, y, 1, sh('M-48 -38 L-58 -82 L-27 -64 L0 -94 L27 -64 L58 -82 L48 -38 Q0 -52 -48 -38Z', F.sol) + ci(0, -64, 7, F.rod, 5) + ci(-30, -54, 5, F.sjo, 0) + ci(30, -54, 5, F.sjo, 0));   // as in 58-saga
const spira = (x1, y1, x2, y2) => ror(`M${x1} ${y1} L${x2} ${y2}`, F.sol, 7) + ci(x2, y2 - 4, 13, F.rod, 7) + ci(x2, y2 - 22, 5, F.sol, 4);
const sjalv = (p) => ({ ...(p.kotte ? BARN.alva : p), glasogon: false, horapparat: false, rullstol: false, ...(p.har === 'sjal' && { hair: BARN.mei.hair }) });      // the same three as in 19-familj
const syst = (p) => ({ ...sjalv(p), har: tofs(p) ? 'lang' : 'tofsar', shirt: inte(p, F.rod, F.sol), pants: F.natt });
const brod = (p) => ({ ...sjalv(p), har: p.har === 'lugg' ? 'krull' : 'lugg', shirt: inte(p, F.blad, F.rod), pants: F.natt });
const nalle = (x, y, s = 1) => at(x, y, s, el(-13, 34, 9, 11, F.tra, 6) + el(13, 34, 9, 11, F.tra, 6) + el(0, 20, 19, 20, F.tra, 7) + ci(-15, -18, 8, F.tra, 6) + ci(15, -18, 8, F.tra, 6) + el(0, -4, 22, 20, F.tra, 7) + el(0, 4, 9, 7, F.gradde, 0) + ci(-8, -7, 3.5, INK, 0) + ci(8, -7, 3.5, INK, 0) + ci(0, 1, 3, INK, 0));
const hermelin = (d, prick) => sh(d, VIT) + prick.map(([x, y]) => el(x, y, 3.5, 6, INK, 0)).join('');

// siblings: the big one reaches down to the little one's hand. S = the size of the one in front, L = of the other
const STOR = 1, LITEN = .56;
const stora = (p, s, o) => golv + blek(fg(p, { cx: 236, s: LITEN, blick: -6, face: 'skrattar', v: null }) + armen(p, 236, LITEN, [221, 222], [212, 230], [204, 222])) + fg(s, { cx: 100, s: STOR, blick: 6, face: 'skrattar', h: null, ...o }) + arm(s, [127, 182], [164, 210], [200, 224]);
const lilla = (p, s, o) => golv + blek(fg(p, { cx: 100, s: STOR, blick: 6, h: null }) + arm(p, [127, 182], [166, 212], [198, 226])) + fg(s, { cx: 236, s: LITEN * 1.06, blick: -5, face: 'skrattar', v: null, ...o }) + armen(s, 236, LITEN * 1.06, [220, 220], [208, 230], [202, 224]);
const ryggan = st('M126 160 V206 M174 160 V206', INK, 19) + st('M126 160 V206 M174 160 V206', F.sol, 8);       // the straps of a school bag

// the child between both its parents, pale and small; plus; the new grown-up, large and in colour, who waves to the child
const bonus = (p, b, o) => golv + blek(fg(mamma, { cx: 42, s: .56, hs: .94, blick: 6, face: 'glad' }) + fg(pappa, { cx: 128, s: .56, hs: .94, blick: 6, face: 'glad' }) + fg(p, { cx: 85, s: .4, blick: 7, face: 'skrattar' }))
  + ror('M138 38 V90 M112 64 H164', F.sol, 17) + fg(b, { cx: 236, s: .92, blick: -8, lut: -4, face: 'skrattar', v: null, ...o }) + arm(b, [208, 156], [190, 198], [180, 170], { handen: false }) + palm(b, 180, 172, .4, -10, 1);
const BM = V({ skin: '#f8d3b0', hair: '#c4622d', shirt: F.lila, pants: F.natt, har: 'page' }), BP = V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.rav, pants: F.natt, har: 'lugg' });

// two teenagers, as tall as grown-ups
const TJEJ = V({ skin: '#c98a5c', hair: '#4a2a18', shirt: F.rod, pants: F.natt, har: 'lang' }), KILLE = V({ skin: '#f8d3b0', hair: '#e5a93c', shirt: F.sjo, pants: '#5a4a3f', har: 'lugg' });
const luva = sh('M118 130 Q150 168 182 130 Q178 152 150 156 Q122 152 118 130Z', F.is, 7) + st('M140 154 V178 M160 154 V178', INK, 5);
const par = (a, b, c) => golv + blek(fg(b, { cx: 224, s: .9, blick: -7, lut: -5, face: 'glad', v: null, pa: b === KILLE ? luva : '' }) + arm(b, [196, 158], [180, 200], [154, 214])) + fg(a, { cx: 82, s: .9, blick: 7, lut: 5, face: 'skrattar', h: null, pa: a === KILLE ? luva : '', hatt: fl('M-54 23 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z M30 23 a12 9 0 1 0 24 0 a12 9 0 1 0 -24 0Z', F.rod, .5) }) + arm(a, [110, 158], [122, 200], [148, 214]) + K.hjarta(153, 62, 1.35);

export const B = {
  storasyster: (p) => stora(p, syst(p), { klanning: true }),
  storebror: (p) => stora(p, brod(p), { pa: ryggan }),
  lillasyster: (p) => lilla(p, syst(p), { klanning: true }) + nalle(270, 246, .62),
  lillebror: (p) => lilla(p, brod(p), {}) + nalle(270, 246, .62),
  bonusmamma: (p) => bonus(p, { ...BM, shirt: inte(p, F.lila, F.rod) }, { klanning: true }),
  bonuspappa: (p) => bonus(p, { ...BP, shirt: inte(p, F.rav, F.lila) }, {}),
  // on grandmother's lap, in her armchair
  barnbarn: (p) => { const m = mormor; return blek(ror('M52 268 V278 M248 268 V278', F.brun, 9) + rr(42, 40, 216, 216, 46, F.rav) + fg(m, { hals: [146, 128], huvud: [118, 74], lut: 2, hoft: [150, 216], blick: 6, face: 'glad', vb: [[122, 226], [118, 264]], hb: [[178, 226], [182, 264]], v: null, h: null }) + rr(16, 160, 44, 106, 21, F.rav) + rr(240, 160, 44, 106, 21, F.rav))
    + fg(p, { cx: 174, s: .78, hals: [180, 198], hoft: [170, 236], huvud: [186, 150], face: 'skrattar', blick: -4, vb: [[140, 246], [134, 258]], hb: [[182, 250], [188, 260]], v: [[146, 222], [154, 240]], h: [[212, 224], [202, 240]] }) + blek(arm(m, [118, 152], [84, 214], [126, 232])); },
  // the door is open, two grown-ups welcome a child who comes with a bag
  fosterfamilj: (p) => golv + rr(16, 104, 172, 174, 6, F.gradde) + sh('M4 112 L102 20 L200 112Z', F.rod) + K.hjarta(102, 78, .85, VIT) + rr(68, 134, 60, 144, 4, F.sol) + sh('M68 134 L40 146 V276 H68Z', F.rav)
    + fg(mamma, { cx: 50, s: .6, blick: 8, face: 'skrattar' }) + fg(pappa, { cx: 142, s: .62, blick: 8, face: 'skrattar', v: null, h: null }) + arm(pappa, [161, 196], [178, 214], [196, 208]) + arm(pappa, [123, 196], [108, 214], [98, 198])
    + fg(p, { cx: 242, s: .6, blick: -7, face: 'glad', v: null, h: null }) + at(272, 276, .9, st('M-12 -46 V-58 H12 V-46', INK, 7) + rr(-20, -48, 38, 46, 8, F.sjo, 7) + st('M-9 -44 V-6 M8 -44 V-6', INK, 4)) + armen(p, 242, .6, [258, 218], [274, 212], [272, 222]) + armen(p, 242, .6, [226, 218], [216, 222], [206, 210]),
  flickvan: par(TJEJ, KILLE),
  pojkvan: par(KILLE, TJEJ),
  // somebody nobody here knows, at a distance: the child stays behind the leg
  framling: (p) => { const m = V({ skin: '#f8d3b0', hair: '#5a4a3f', shirt: F.gra, pants: F.natt, har: 'lugg' }); return golv + blek(fg(p, { cx: 88, s: .6, blick: 8, inre: ogon(8) + st('M-6 32 H16', INK, 6.5), v: null, h: null }) + fg(mamma, { cx: 48, s: .84, blick: 7, face: 'lugn', h: null, v: null }) + arm(mamma, [74, 166], [86, 196], [82, 226]))
    + fg(m, { cx: 218, s: .92, blick: -4, inre: ogon(-4, 2) + st('M-15 30 H9', INK, 6.5), sko: INK, klanning: true, pa: sh('M118 128 L150 168 L182 128 L196 150 L150 206 L104 150Z', F.gra, 7) + st('M150 206 V252', INK, 6) + ci(162, 216, 4.5, INK, 0) + ci(162, 236, 4.5, INK, 0),
      hatt: sh('M-60 -22 C-60 -62 -46 -92 -22 -90 Q0 -78 22 -90 C46 -92 60 -62 60 -22Z', F.brun) + st('M-58 -34 H58', F.natt, 13) + sh('M-90 -14 Q-60 -34 0 -32 Q60 -34 90 -14 Q86 -4 60 -10 Q0 -20 -60 -10 Q-86 -4 -90 -14Z', F.brun) }); },
  pensionar: (() => { const m = V({ hair: GRA, shirt: F.tall, pants: '#5a4a3f', har: 'inget', glasogon: true }), due = (x, y, s, d = 1) => `<g transform="translate(${x} ${y}) scale(${d * s} ${s}) translate(-150 -278)">` + DJUR.duva.replace(/<path d="M14 278[^>]*>/, '').replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(w * .62 / s).toFixed(1)}"`) + '</g>';
    return golv + rr(14, 118, 178, 20, 8, F.tra) + rr(14, 150, 178, 20, 8, F.tra) + ror('M30 120 V274 M176 120 V274', F.gra, 7) + rr(10, 206, 186, 18, 8, F.tra)
      + fg(m, { cx: 104, s: 1, hals: [100, 136], hoft: [102, 200], huvud: [102, 80], blick: 6, face: 'glad', vb: [[80, 212], [76, 262]], hb: [[126, 212], [128, 262]], v: null, h: null, hatt: sh('M-60 -18 C-82 -26 -90 12 -74 30 Q-60 26 -62 8Z M60 -18 C82 -26 90 12 74 30 Q60 26 62 8Z', GRA, 7) + st('M-36 -26 Q-25 -33 -14 -27 M14 -27 Q25 -33 36 -26', GRA, 8) })
      + ror('M42 270 V190 Q42 172 58 172 Q70 172 70 184', F.brun, 7) + arm(m, [70, 152], [28, 176], [46, 182]) + arm(m, [130, 152], [160, 182], [190, 176]) + [[204, 190], [212, 206], [222, 222], [206, 222], [232, 240]].map(([x, y]) => ci(x, y, 4.5, F.bark, 0)).join('') + due(254, 276, .3, -1) + due(190, 276, .27); })(),
  // heads from behind and hands that clap, a pale stage
  publik: (() => { const q = [BARN.omar, mamma, BARN.nils, BARN.mei, mormor, pappa, BARN.alva];
    const rad = (l, y, s) => l.map(([c, x]) => { const k = s / .7; return sh(`M${x - 62 * k} ${y + 100 * k} C${x - 62 * k} ${y + 56 * k} ${x - 34 * k} ${y + 44 * k} ${x} ${y + 44 * k} C${x + 34 * k} ${y + 44 * k} ${x + 62 * k} ${y + 56 * k} ${x + 62 * k} ${y + 100 * k}Z`, c.shirt) + nacke(x, y, { ...c, har: c.har === 'lang' ? 'page' : c.har === 'knut' ? 'lugg' : c.har }, s); }).join('');
    const klapp = (x, y, c, k = 1) => ror(`M${x - 22} ${y + 74} L${x - 13} ${y + 14} M${x + 22} ${y + 74} L${x + 13} ${y + 14}`, c.shirt, 13) + at(x, y, k, [-1, 1].map((d) => `<g transform="scale(${d} 1) rotate(12)">${sh('M2 16 V-30 Q8 -40 15 -32 Q22 -20 24 -4 Q26 10 18 18Z', c.skin, 6)}</g>`).join(''));
    return blek(rr(14, 10, 272, 160, 8, F.gradde) + rr(14, 112, 272, 60, 4, F.tra) + at(87, 4, .42, figur(BARN.sara, { face: 'skrattar', klanning: true, v: [[92, 170], [62, 130]], h: [[208, 170], [238, 130]] })) + sh('M14 10 H66 Q66 70 32 112 V160 H14Z', F.rod) + sh('M286 10 H234 Q234 70 268 112 V160 H286Z', F.rod))
      + klapp(78, 124, q[1]) + klapp(222, 124, q[2]) + K.fart('M52 100 L44 92 M78 80 V70 M104 100 L112 92 M196 100 L188 92 M222 80 V70 M248 100 L256 92') + rad([[q[0], 42], [q[1], 114], [q[2], 186], [q[3], 258]], 184, .46) + rad([[q[4], 78], [q[5], 150], [q[6], 222]], 246, .56); })(),
  kung: (() => { const m = V({ skin: '#f4c9a0', hair: F.bark, shirt: F.natt, pants: F.natt, har: 'lugg', skagg: true }), s = .92; return golv
    + egen(136, s, sh('M116 138 C84 170 62 224 50 274 H250 C238 224 216 170 184 138Z', F.rod) + hermelin('M50 254 Q150 268 250 254 L254 278 H46Z', [[72, 266], [100, 270], [200, 270], [228, 266]]))
    + fg(m, { cx: 136, s, face: 'glad', sko: INK, v: [[80, 192], [106, 208]], h: null, hatt: krona(4), pa: st('M110 206 Q150 220 190 206', INK, 19) + st('M110 206 Q150 220 190 206', F.sol, 8) + rr(138, 202, 24, 22, 5, F.sol, 6) + hermelin('M106 146 Q112 126 134 124 Q150 146 166 124 Q188 126 194 146 Q190 172 150 178 Q110 172 106 146Z', [[118, 146], [128, 162], [143, 154], [150, 169], [157, 154], [172, 162], [182, 146]]) })
    + spira(232, 262, 232, 116) + arm(m, [164, 156], [206, 196], [232, 184]); })(),
  drottning: (() => { const m = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.lila, pants: F.natt, har: 'knut' }), s = .92; return golv
    + fg(m, { cx: 146, s, face: 'glad', vb: null, hb: null, v: null, h: null, hatt: krona(2) + ci(-68, 32, 7, VIT, 5) + ci(68, 32, 7, VIT, 5) + fl('M-13 27 Q-6 22 0 25 Q6 22 13 27 Q0 38 -13 27Z', F.rod),
      pa: sh('M128 124 C108 142 118 178 116 196 C80 212 46 246 34 276 H266 C254 246 220 212 184 196 C182 178 192 142 172 124 Q150 146 128 124Z', F.lila) + sh('M150 206 C132 226 122 252 118 276 H182 C178 252 168 226 150 206Z', F.sol) + st('M116 198 Q150 212 184 198', INK, 17) + st('M116 198 Q150 212 184 198', F.sol, 7) + hermelin('M104 150 Q110 126 132 122 Q150 144 168 122 Q190 126 196 150 Q184 172 150 172 Q116 172 104 150Z', [[117, 146], [128, 160], [143, 152], [150, 165], [157, 152], [172, 160], [183, 146]]) })
    + spira(254, 238, 246, 118) + arm(m, [174, 156], [226, 208], [249, 178]) + arm(m, [118, 156], [84, 196], [128, 212]); })(),
  prins: (p) => { const q = { ...p, shirt: F.sjo, pants: VIT, har: ['tofsar', 'page', 'sjal'].includes(p.har) ? 'lugg' : p.har }, s = .93; return golv + egen(150, s, sh('M124 164 C96 196 78 236 72 268 Q150 286 228 268 C222 236 204 196 176 164Z', F.rod))
    + fg(q, { s, face: 'glad', sko: INK, v: [[96, 196], [118, 226]], h: [[204, 196], [182, 226]], hatt: sh('M-38 -46 L-46 -80 L-22 -68 L0 -90 L22 -68 L46 -80 L38 -46 Q0 -58 -38 -46Z', F.sol, 7) + ci(0, -68, 5, F.rod, 0),
      pa: st('M122 176 L176 232', INK, 19) + st('M122 176 L176 232', F.sol, 8) + [184, 204].map((y) => ci(163, y, 4.5, F.sol, 4)).join('') + st('M112 172 h16 M172 172 h16', INK, 17) + st('M112 172 h16 M172 172 h16', F.sol, 7) + st('M110 230 Q150 244 190 230', INK, 15) + st('M110 230 Q150 244 190 230', F.brun, 5) }); },
  // the face free: visor up, shield in front, the sword points down
  riddare: (p) => { const q = { ...p, shirt: F.stal, pants: F.gra, har: 'sjal', hair: F.stal, horapparat: false }, s = .92, c = 164; return golv + fg(q, { cx: c, s, face: 'glad', blick: 0, sko: F.stal, hs: 1, v: null, h: null, pa: st('M118 200 Q150 212 182 200 M114 222 Q150 236 186 222', INK, 6),
      hatt: sh('M-6 -78 C-30 -100 -18 -122 6 -118 C40 -122 72 -96 74 -58 C54 -78 28 -82 -6 -78Z', F.rod) + sh('M-76 -20 C-70 -66 -36 -84 0 -84 C36 -84 70 -66 76 -20 Q0 -52 -76 -20Z', F.stal) + st('M-34 -56 L-28 -42 M0 -64 V-48 M34 -56 L28 -42', INK, 6) })
    + ror('M250 170 V262', F.stal, 9) + st('M250 176 V258', VIT, 4) + ror('M228 172 H272', F.sol, 7) + ror('M250 168 V146', F.brun, 8) + arm(q, [c + 25, 189], [226, 200], [250, 154])
    + sh('M36 170 Q80 178 124 170 V214 Q122 250 80 270 Q38 250 36 214Z', F.sjo) + sh('M80 176 V262 Q42 244 42 214 V176 Q60 179 80 176Z', F.rod, 0).replace(/stroke="[^"]*"/, '') + sh('M36 170 Q80 178 124 170 V214 Q122 250 80 270 Q38 250 36 214Z', 'none') + stjarna(80, 214, 24); },
  alva: (p) => { const q = { ...p, shirt: F.blad, har: p.har === 'sjal' ? 'sjal' : 'lang' }, s = .8, vinge = (d) => `<g transform="translate(150 150) scale(${d} 1)">` + sh('M8 0 C30 -60 104 -92 128 -62 C140 -30 96 20 14 16Z', F.is) + sh('M10 14 C60 10 104 34 96 64 C76 88 30 60 8 26Z', F.is) + st('M24 -4 Q66 -46 104 -50 M26 24 Q56 30 74 50', F.sjo, 5) + '</g>';
    return ror('M150 292 V262', F.tall, 8) + [0, 1, 2, 3, 4, 5].map((i) => at(150, 262, 1, el(0, -26, 15, 22, F.ros, 7), -100 + i * 40)).join('') + el(150, 258, 28, 15, F.sol) + vinge(1) + vinge(-1)
      + at(0, -28, 1, fg(q, { s, face: 'skrattar', bar: true, vb: [[140, 252], [138, 274]], hb: [[162, 250], [170, 268]], v: [[112, 214], [98, 228]], h: null, pa: sh('M134 160 C118 176 118 200 114 214 L88 246 L112 244 L124 262 L150 246 L176 262 L188 244 L212 246 L186 214 C182 200 182 176 166 160Z', F.blad), hatt: [-44, -22, 0, 22, 44].map((x, i) => ci(x, -44 - 14 * Math.cos(x / 34), 9, [F.sol, F.rod, F.ros, F.rod, F.sol][i], 5)).join('') }))
      + ror('M204 164 L236 116', F.tra, 5) + stjarna(244, 100, 22) + arm(q, [172, 170], [194, 188], [207, 160]) + K.fart('M268 78 L278 68 M276 104 H290'); },
  // so tall that the house and the tree reach the knees
  jatte: (() => { const m = V({ skin: '#f4c9a0', hair: '#c4622d', shirt: F.tall, pants: F.brun, har: 'lugg', skagg: true }), liten = (i) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(w * 1.7).toFixed(1)}"`); return golv
    + K.moln(48, 66, .7) + K.moln(258, 48, .62) + fg(m, { cx: 140, s: 1, hals: [140, 108], hoft: [140, 190], huvud: [142, 62], hs: .84, lut: 6, face: 'glad', blick: 6, sko: INK, v: [[78, 150], [88, 196]], h: [[202, 146], [212, 188]], vb: [[112, 230], [108, 262]], hb: [[166, 230], [170, 262]], pa: st('M94 184 Q140 200 186 184', INK, 21) + st('M94 184 Q140 200 186 184', F.sol, 9) + rr(127, 180, 26, 24, 5, F.sol, 6) })
    + liten(K.trad(46, 278, .42)) + at(242, 278, .5, liten(K.hus(0, 0, 1) + rr(-16, -52, 32, 52, 4, F.sjo) + rr(30, -66, 26, 26, 3, F.is))); })(),
  sjojungfru: (p) => { const q = { ...p, shirt: F.lila, har: p.har === 'sjal' ? 'sjal' : 'lang' }; return sh('M10 250 Q30 236 52 250 T96 250 T140 250 T184 250 T228 250 T272 250 L290 246 V286 H10Z', F.sjo) + sh('M36 262 C30 218 62 200 98 204 C150 196 178 214 182 262Z', F.gra)
      + ror('M112 208 C160 214 196 226 214 206 C230 186 224 166 232 150', F.tall, 34) + sh('M232 152 C200 142 186 112 196 96 C214 100 230 112 236 130 C244 110 262 100 282 102 C286 124 268 146 232 152Z', F.tall) + st('M150 204 q8 12 0 24 M176 210 q6 10 -2 20 M202 200 q10 4 14 16', F.blad, 6)
      + fg(q, { cx: 106, s: .98, hals: [106, 156], hoft: [110, 206], huvud: [108, 92], vb: null, hb: null, face: 'skrattar', kort: true, v: [[62, 190], [66, 220]], h: [[152, 186], [148, 214]], hatt: stjarna(42, -34, 17, F.rav, 5), pa: at(150, 184, 1, sh('M0 18 L-26 -2 Q-24 -22 0 -24 Q24 -22 26 -2Z', F.ros, 6) + st('M0 14 V-20 M-3 12 L-14 -16 M3 12 L14 -16', INK, 4)) })
      + st('M30 270 q10 -7 20 0 t20 0 M196 266 q10 -7 20 0 t20 0', VIT, 6); },
  // grey clothes, a red cap and his porridge
  tomtenisse: (() => { const m = { skin: '#f4c9a0', hair: VIT, shirt: F.gra, pants: F.brun, har: 'inget' }, s = .84, c = 104; return golv + fg(m, { cx: c, s, face: 'ingen', sko: F.tra, klanning: true, v: null, h: null, pa: st('M108 226 Q150 240 192 226', INK, 17) + st('M108 226 Q150 240 192 226', F.brun, 7),
      hatt: sh('M-62 6 C-70 60 -34 96 0 100 C34 96 70 60 62 6 C44 24 22 16 0 16 C-22 16 -44 24 -62 6Z', VIT) + ogon() + kinder(0, -4) + el(0, 16, 11, 9, F.ros, 5) + st('M-11 34 Q0 44 11 34', INK, 6) + sh('M-70 -18 C-56 -70 -40 -104 30 -116 C62 -118 84 -94 88 -70 C66 -82 52 -78 50 -66 C62 -52 66 -36 70 -18 Q0 -46 -70 -18Z', F.rod) + ci(88, -66, 10, F.rod, 6) })
    + at(212, 214, 1.24, sh('M-46 0 C-40 -22 40 -22 46 0Z', F.gradde, 7) + sh('M-14 -10 L0 -18 L16 -11 L2 -3Z', F.sol, 5) + sh('M-52 0 H52 Q48 50 18 50 H-18 Q-48 50 -52 0Z', F.tra) + st('M-48 18 H48', F.brun, 6))
    + ror('M150 140 L186 192', F.ljus, 6) + arm(m, [c + 23, 196], [150, 202], [160, 156]) + arm(m, [c - 23, 196], [82, 238], [152, 238]); })(),
  vampyr: (() => { const m = V({ skin: F.gradde, hair: '#2a1a14', shirt: VIT, pants: INK, har: 'inget' }), s = .92, bat = (x, y, k) => stor(x, y, k, sh('M0 -4 L-6 -14 L-10 -2 C-26 -20 -44 -18 -58 -6 Q-46 -4 -44 8 Q-32 0 -26 12 Q-14 6 0 20 Q14 6 26 12 Q32 0 44 8 Q46 -4 58 -6 C44 -18 26 -20 10 -2 L6 -14Z', INK, 4)); return natt(ci(150, 132, 112, F.sol) + bat(66, 62, .8) + bat(238, 76, .62)
    + egen(150, s, sh('M150 150 C70 160 46 210 34 268 Q58 256 78 272 Q98 258 120 274 H180 Q202 258 222 272 Q242 256 266 268 C254 210 230 160 150 150Z', F.rod) + sh('M112 142 L70 74 Q112 96 150 96 Q188 96 230 74 L188 142Z', F.rod))
    + fg(m, { s, blick: 0, face: 'ingen', sko: INK, v: null, h: null, pa: sh('M150 136 L130 128 V148Z M150 136 L170 128 V148Z', F.rod, 5) + sh('M118 150 C108 170 106 200 108 218 L150 212 L192 218 C194 200 192 170 182 150 L150 196Z', F.lila, 6) + ci(150, 178, 0, INK, 0),
      hatt: sh('M-66 8 C-76 -46 -38 -70 0 -70 C38 -70 76 -46 66 8 C58 -4 54 -20 46 -32 C28 -42 10 -34 0 -12 C-10 -34 -28 -42 -46 -32 C-54 -20 -58 -4 -66 8Z', '#2a1a14') + ogon() + kinder() + st('M-20 24 Q0 40 20 24', INK, 6.5) + sh('M-15 28 L-10 42 L-4 32Z M15 28 L10 42 L4 32Z', VIT, 4) })
    + egen(150, s, sh('M118 142 C80 170 52 214 34 268 Q50 258 66 266 C76 226 96 186 122 158Z M182 142 C220 170 248 214 266 268 Q250 258 234 266 C224 226 204 186 178 158Z', INK, 7))); })(),
  mumie: (() => { const m = { skin: F.gradde, hair: F.gradde, shirt: F.gradde, pants: F.gradde, har: 'inget' }; return golv + sh('M150 278 L236 150 L292 236 V278Z', F.sol, 7) + fl('M236 154 L289 236 V274 H252Z', F.orange) + sh('M150 278 L236 150 L292 236', 'none', 7)
    + fg(m, { cx: 118, s: 1, hals: [118, 164], huvud: [118, 98], face: 'ingen', sko: F.gradde, v: null, h: null, pa: st('M122 180 L176 194 M112 212 L184 200 M112 226 L186 238', INK, 5), hatt: sh('M-70 6 C-74 -46 -36 -70 0 -70 C36 -70 74 -46 70 6 C72 46 40 64 0 64 C-40 64 -72 46 -70 6Z', F.gradde) + sh('M-68 -8 Q0 -24 68 -12 L70 20 Q0 12 -69 24Z', F.bark, 6) + ogon(0, 0) + st('M-58 -34 Q0 -56 46 -48 M-30 -62 Q20 -52 60 -32 M-62 38 Q0 26 64 36 M-44 54 Q0 42 48 52', INK, 5) + st('M-14 32 Q0 44 14 32', INK, 6) })
    + st('M98 246 l18 -6 M98 256 l18 4 M122 242 l18 6 M122 258 l18 -4', INK, 4.5) + arm(m, [145, 178], [186, 176], [226, 158]) + arm(m, [91, 178], [60, 206], [36, 186]) + st('M158 168 L166 188 M178 166 L184 184 M198 160 L206 178 M78 184 L64 196 M66 190 L50 204', INK, 4.5) + ror('M226 168 C240 190 214 200 228 222', F.gradde, 8) + ror('M176 64 C200 58 196 38 216 42', F.gradde, 8); })(),
  // a plain round helmet, a round shield and the ship with the striped sail
  viking: (() => { const m = V({ skin: '#f8d3b0', hair: '#c4622d', shirt: F.tall, pants: F.brun, har: 'inget', skagg: true }), s = .92, c = 92; return ror('M212 40 V226', F.brun, 10) + sh('M146 56 H278 Q292 110 278 164 Q212 178 146 164 Q160 110 146 56Z', VIT) + fl('M166 60 H188 Q198 112 188 166 Q176 166 166 165 Q178 112 166 60Z M210 60 H232 Q242 112 232 166 H210 Q220 112 210 60Z M254 60 H274 Q286 112 274 161 L254 164 Q264 112 254 60Z', F.rod) + sh('M146 56 H278 Q292 110 278 164 Q212 178 146 164 Q160 110 146 56Z', 'none')
      + sh('M110 214 Q200 236 262 206 C274 196 262 176 274 168 C290 164 296 180 288 190 C292 236 262 270 226 272 H120Z', F.tra) + st('M130 240 Q210 256 274 226', INK, 5) + [160, 196, 232].map((x, i) => ci(x, 226 - i * 3, 13, [F.sol, F.sjo, F.sol][i], 6)).join('') + sh('M8 270 q16 -12 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 l28 0 V290 H8Z', F.sjo)
      + fg(m, { cx: c, s, sko: F.brun, face: 'skrattar', v: null, h: null, hatt: sh('M0 96 C-26 90 -44 66 -52 36 H52 C44 66 26 90 0 96Z', m.hair, 7) + sh('M-56 14 C-44 24 -30 16 0 14 C30 16 44 24 56 14 L52 50 H-52Z', m.hair, 0).replace(/stroke="[^"]*"/, '') + skratt(0, 2)
        + sh('M-70 -8 C-72 -62 -40 -84 0 -84 C40 -84 72 -62 70 -8 Q0 -30 -70 -8Z', F.stal) + st('M0 -82 V-24', INK, 5) + sh('M-7 -22 H7 V14 Q0 20 -7 14Z', F.stal, 6) + st('M-70 -14 Q0 -36 70 -14', INK, 18) + st('M-70 -14 Q0 -36 70 -14', F.sol, 7), pa: st('M106 206 Q150 220 194 206', INK, 18) + st('M106 206 Q150 220 194 206', F.brun, 8) })
      + ci(60, 214, 44, F.sjo) + st('M60 172 V256 M18 214 H102', F.sol, 11) + ci(60, 214, 44, 'none') + ci(60, 214, 13, F.stal, 7) + arm(m, [c + 28, 156], [146, 192], [128, 216]); })(),
  utomjording: (() => { const m = { skin: F.blad, hair: F.blad, shirt: F.stal, pants: F.stal, har: 'inget' }; return natt([[40, 50], [130, 34], [262, 150], [30, 150], [250, 206]].map(([x, y]) => ci(x, y, 4, F.sol, 0)).join('') + fl('M176 100 L156 176 H282 L262 100Z', F.sol, .35) + sh('M180 74 C180 30 258 30 258 74Z', F.is) + el(219, 84, 66, 20, F.stal) + [178, 219, 260].map((x) => ci(x, 86, 6, F.rod, 4)).join(''))
    + fl('M14 262 Q80 232 150 244 Q230 236 286 262 Q286 286 260 286 H40 Q16 286 14 262Z', F.lila) + st('M14 262 Q80 232 150 244 Q230 236 286 262') + rr(12, 12, 276, 276, 28, 'none')
    + at(-14, -14, 1, st('M104 92 Q92 60 72 52 M148 92 Q160 64 176 60', INK, 8) + ci(70, 50, 11, F.sol, 7) + ci(178, 58, 11, F.sol, 7) + fg(m, { cx: 126, s: .94, sko: F.gra, bar: false, hals: [126, 200], hoft: [126, 240], face: 'ingen', v: [[88, 224], [82, 250]], h: null, pa: ci(150, 212, 9, F.rod, 5) })
      + sh('M126 78 C184 78 212 108 204 142 C196 178 160 200 126 200 C92 200 56 178 48 142 C40 108 68 78 126 78Z', F.blad) + [94, 158].map((x) => el(x, 134, 19, 25, INK, 0, x < 126 ? -14 : 14) + ci(x - 6, 124, 6.5, VIT, 0)).join('') + st('M108 174 Q126 188 144 174', INK, 7)
      + ror('M150 216 C184 222 200 212 204 190', F.stal, 14) + st('M204 188 L192 166 M206 186 V160 M208 188 L222 168', INK, 23) + st('M204 188 L192 166 M206 186 V160 M208 188 L222 168', F.blad, 10)); })(),
};

// pictures that would touch the edge: a little smaller, [scale, x, y]
for (const [id, [k, x, y]] of Object.entries({ barnbarn: [.96, 0, 2], fosterfamilj: [.97, 2, 0], framling: [.94, 8, 4], publik: [.95, 0, 0], jatte: [.95, 3, 2] })) { const f = B[id], i = (t) => at(150 * (1 - k) + x, 150 * (1 - k) + y, k, t); B[id] = typeof f === 'function' ? (p) => i(f(p)) : i(f); }
