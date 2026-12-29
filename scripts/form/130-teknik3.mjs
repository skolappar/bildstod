// Space, power and what one does on a screen. In space the sky is the night panel of 56-natur2; the sign of a button is drawn very large.
import * as K from './kit.mjs';
const { huvud, F, INK, ci, el, st, sh, fl, rr, ror, at, fart, golv } = K;
import { barn, armen, vrid, pek, blek, mamma, pappa } from './delar.mjs';
import { B as DJUR } from './7-djur.mjs';
const VIT = '#ffffff';
const linje = (i, s) => i.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${(v / s).toFixed(1)}"`);
const sak = (i, x, y, s, k = .8) => at(x, y, s, linje(i, s / k));                                       // a finished drawing made smaller, its line kept

// ---- the sky
const stjarna = (x, y, r = 13, w = 5) => sh('M' + Array.from({ length: 10 }, (_, i) => { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; return `${x + q * Math.cos(v)} ${y + q * Math.sin(v)}`; }).join(' L') + 'Z', F.sol, w);
const prickar = (q) => q.map(([x, y]) => ci(x, y, 4, VIT, 0)).join('');
const rymd = (q, i) => rr(8, 8, 284, 284, 28, F.natt) + prickar(q) + i;
const jordkant = sh('M8 262 Q150 200 292 262 V266 Q292 292 266 292 H34 Q8 292 8 266Z', F.sjo) + fl('M40 256 Q70 240 104 238 Q126 250 108 264 Q92 270 84 288 H52 Q36 276 40 256Z M176 240 Q222 240 262 258 Q256 280 226 276 Q214 290 196 282 Q196 264 178 258Z', F.blad);

// ---- screens (as in 86-teknik2.mjs)
const bildskarm = (x, y, w, h, inre) => ror(`M${x + w / 2} ${y + h} V${y + h + 24}`, F.gra, 20) + rr(x + w / 2 - 50, y + h + 22, 100, 17, 8, F.gra) + rr(x, y, w, h, 14, F.gra) + inre;
const mobil = (x, y, w, h, inre, c = VIT) => rr(x, y, w, h, 24, F.natt) + rr(x + 13, y + 26, w - 26, h - 54, 7, c, 6) + inre + st(`M${x + w / 2 - 11} ${y + 13} H${x + w / 2 + 11}`, F.stal, 4) + ci(x + w / 2, y + h - 14, 6, F.stal, 4);
const vy = (x, y, w, h) => { const X = (a) => x + a * w, Y = (a) => y + a * h, k = `M${X(0)} ${Y(.68)} Q${X(.26)} ${Y(.36)} ${X(.5)} ${Y(.64)} Q${X(.74)} ${Y(.46)} ${X(1)} ${Y(.7)}`;
  return rr(x, y, w, h, 5, F.is, 0) + fl(`${k} V${Y(1)} H${X(0)}Z`, F.blad) + st(k, INK, 5) + ci(X(.78), Y(.25), 13, F.sol, 5) + rr(x, y, w, h, 5, 'none', 6); };
const surfplatta = (inre, y = 40, h = 200, c = VIT) => rr(8, y, 284, h, 24, F.natt) + rr(30, y + 18, 230, h - 36, 7, c, 6) + inre + ci(276, y + h / 2, 5, F.stal, 4);
const arma = (p, d) => ror(d, p.shirt, 38);
const blomma = (x, y, s, l = 54) => at(x, y, s, linje(st(`M0 0 V${l}`, INK, 13) + st(`M0 0 V${l}`, F.tall, 5) + [0, 60, 120, 180, 240, 300].map((a) => vrid(a, 0, 0, el(0, -20, 11, 15, F.rod, 5))).join('') + ci(0, 0, 11, F.sol, 5), s));

// a film on a screen with one large round button; t = how far the film has come
const film = (c, tecken, t) => rr(8, 26, 284, 238, 22, F.natt) + vy(24, 42, 252, 170) + st('M30 238 H270', INK, 16) + st('M30 238 H270', F.stal, 7) + st(`M30 238 H${t}`, F.rod, 7) + ci(t, 238, 11, F.rod, 6) + ci(150, 126, 78, c) + tecken;
// the phone with a large battery: how much is left
const batteritelefon = (skarm, kant, inre) => mobil(58, 8, 184, 284, rr(130, 58, 40, 24, 6, kant, 0) + rr(94, 74, 112, 164, 16, kant, 0) + rr(105, 85, 90, 142, 8, skarm, 0) + inre, skarm);
const las = (x, y, s = 1) => at(x, y, s, st('M-32 -12 V-42 Q-32 -76 0 -76 Q32 -76 32 -42 V-12', INK, 27) + st('M-32 -12 V-42 Q-32 -76 0 -76 Q32 -76 32 -42 V-12', F.stal, 12) + rr(-56, -20, 112, 90, 16, F.sol) + ci(0, 16, 12, INK, 0) + st('M0 18 V42', INK, 10));
const lurar = (c) => st('M-68 4 C-78 -92 78 -92 68 4', INK, 23) + st('M-68 4 C-78 -92 78 -92 68 4', c, 10) + rr(-84, -14, 26, 48, 12, c) + rr(58, -14, 26, 48, 12, c);
const V = (o) => ({ ...mamma, skagg: false, glasogon: false, ...o });
const PRA = V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.sol, pants: F.natt, har: 'knut' }), PRB = V({ skin: '#f8d3b0', hair: '#c4622d', shirt: F.tall, pants: F.natt, har: 'lugg', skagg: true });

const bilder = {
  // two blue wings, a golden body and a dish that talks to the earth
  satellit: rymd([[40, 46], [262, 40], [252, 196], [36, 200], [150, 28], [268, 118]], jordkant + st('M114 206 Q132 218 152 212 M108 224 Q132 238 160 230', VIT, 7)
    + at(152, 112, .95, ror('M-56 0 H56', F.stal, 8) + [-1, 1].map((d) => { const x = d < 0 ? -134 : 52; return rr(x, -34, 82, 68, 5, F.sjo) + st(`M${x + 27} -32 V32 M${x + 55} -32 V32 M${x + 2} 0 H${x + 80}`, VIT, 4.5); }).join('') + st('M0 -44 V-66', INK, 7) + ci(0, -70, 7, F.rod, 6) + ror('M0 44 V56', F.stal, 7) + sh('M-32 84 Q-32 52 0 52 Q32 52 32 84Z', F.stal) + st('M0 82 V96', INK, 7) + rr(-34, -46, 68, 92, 10, F.sol) + st('M-32 -16 H32 M-32 14 H32', INK, 5), 14)),
  teleskop: rymd([[40, 44], [96, 30], [150, 60], [36, 116], [270, 178], [118, 96]], stjarna(66, 78) + ci(238, 64, 40, F.sol) + ci(224, 52, 8, F.ljus, 5) + ci(250, 74, 10, F.ljus, 5) + ci(228, 84, 5, F.ljus, 4) + sh('M8 262 Q150 246 292 262 V266 Q292 292 266 292 H34 Q8 292 8 266Z', F.tall)
    + ror('M126 190 L76 268 M126 190 L176 268 M126 190 V272', F.tra, 11) + at(118, 186, .96, rr(-98, -13, 36, 26, 6, F.stal) + rr(-68, -21, 74, 42, 7, F.rod) + rr(0, -28, 84, 56, 7, VIT) + rr(78, -35, 22, 70, 7, F.rod) + rr(-20, -25, 22, 50, 6, F.stal), -42) + ci(122, 188, 11, F.stal, 7)),
  // golden wings in rows, white rooms and somebody who lives there
  rymdstation: rymd([[36, 30], [264, 32], [150, 24], [34, 226], [272, 222]], jordkant + at(150, 128, 1, ror('M-126 0 H126', F.stal, 10) + [-132, -96, 68, 104].map((x) => [-88, 14].map((y) => rr(x, y, 28, 74, 4, F.orange, 6) + st(`M${x + 2} ${y + 25} h24 M${x + 2} ${y + 50} h24`, INK, 4)).join('')).join('')
    + rr(-20, -92, 40, 50, 12, VIT) + rr(-20, 42, 40, 40, 6, VIT) + sh('M-20 82 H20 L12 104 H-12Z', F.stal, 7) + st('M-18 -66 H18 M-18 58 H18', F.sjo, 7) + rr(-58, -54, 116, 108, 30, VIT) + ci(0, 0, 45, F.is, 7) + at(0, 7, 1, huvud(0, 0, V({ skin: '#f8d3b0', hair: '#c4622d', har: 'lugg' }), 'skrattar', { s: .52 })))),
  // nobody in it: the neck is open, it hangs on a hook, and the helmet stands beside
  rymddrakt: golv(280) + ror('M22 14 H178', F.stal, 9) + st('M100 16 V40', INK, 9) + rr(34, 70, 132, 104, 22, F.stal) + ror('M78 176 V232 M122 176 V232', VIT, 42) + rr(44, 236, 54, 38, 14, F.stal) + rr(102, 236, 54, 38, 14, F.stal) + ror('M58 88 L32 138 L34 182', VIT, 30) + ror('M142 88 L168 138 L166 182', VIT, 30) + st('M20 170 H48 M152 170 H180', F.rod, 7) + rr(18, 180, 32, 32, 13, F.rav, 7) + rr(150, 180, 32, 32, 13, F.rav, 7)
    + sh('M50 82 Q100 52 150 82 L146 192 H54Z', VIT) + st('M56 208 H94 M106 208 H144', F.stal, 7) + el(100, 64, 38, 16, F.stal) + el(100, 63, 25, 8, INK, 0) + st('M100 16 V62', INK, 7) + rr(70, 112, 60, 42, 8, F.stal, 7) + ci(86, 126, 5.5, F.rod, 0) + ci(102, 126, 5.5, F.sol, 0) + st('M84 141 H116', F.sjo, 6)
    + ci(236, 214, 52, VIT) + rr(196, 256, 80, 22, 10, F.stal) + sh('M200 214 C200 186 220 178 240 178 C262 178 276 190 276 214 C276 238 260 246 240 246 C218 246 200 240 200 214Z', F.is, 7) + st('M216 210 Q218 196 230 192', VIT, 8),
  // pale and striped, with ring outside ring
  saturnus: rymd([[44, 60], [92, 32], [262, 244], [214, 264], [36, 214], [262, 118]], (() => { const halv = (R, r, d, c) => sh(`M${-R} 0 A${R} ${R * .36} 0 0 ${d} ${R} 0 H${r} A${r} ${r * .36} 0 0 ${1 - d} ${-r} 0Z`, c, 6), ring = (d) => halv(138, 112, d, F.gradde) + halv(106, 84, d, F.rav);
    return at(150, 152, 1, ring(1) + ci(0, 0, 70, F.ljus) + fl('M-64 -28 Q0 -6 64 -28 L54 -44 Q0 -28 -54 -44Z M-54 44 Q0 62 54 44 L42 56 Q0 72 -42 56Z', F.tra) + fl('M-69 -6 Q0 18 69 -6 L68 10 Q0 34 -68 10Z', F.gradde) + ci(0, 0, 70, 'none') + ring(0), -20) + ci(56, 256, 14, F.stal, 6) + ci(244, 40, 10, F.stal, 6); })()),
  // a ball of ice and stone, the tail wider the further off
  komet: rymd([[252, 60], [270, 132], [60, 250], [120, 270], [196, 38], [30, 176]], sh('M172 246 Q86 190 20 106 Q46 106 64 112 Q38 72 30 30 Q62 48 82 70 Q90 42 108 20 Q176 84 246 172Z', F.is) + fl('M176 232 Q110 178 66 124 Q92 134 108 140 Q80 100 60 66 Q92 88 118 112 Q116 84 120 62 Q180 116 230 176Z', F.sjo) + fl('M184 216 Q140 170 104 108 Q170 150 216 186Z', VIT) + ci(212, 212, 54, F.is) + ci(212, 212, 38, F.gra) + ci(198, 200, 9, F.stal, 5) + ci(226, 222, 11, F.stal, 5) + ci(224, 194, 5, F.stal, 4)),
  solpanel: golv(284, 14, 286) + K.solen(66, 51, 23) + rr(46, 200, 208, 84, 6, F.gradde) + rr(78, 226, 44, 58, 5, F.brun) + K.fonster(158, 224, 66, 38) + sh('M8 214 L50 92 H250 L292 214Z', F.rod)
    + [[64, 101, 40, 91], [114, 186, 106, 194], [199, 236, 209, 260]].map(([a, b, c, d]) => sh(`M${a} 106 H${b} L${d} 200 H${c}Z`, F.natt) + st(`M${(a + b) / 2} 109 L${(c + d) / 2} 197 M${a + (c - a) / 3} 137 H${b + (d - b) / 3} M${a + (c - a) * .66} 168 H${b + (d - b) * .66}`, F.is, 4.5)).join(''),
  vindkraftverk: rr(8, 8, 284, 284, 28, F.is) + sh('M8 246 Q80 218 150 244 T292 236 V266 Q292 292 266 292 H34 Q8 292 8 266Z', F.blad) + sh('M144 122 L136 262 H164 L156 122Z', VIT) + [14, 134, 254].map((a) => vrid(a, 150, 120, sh('M-7 -6 Q-20 -34 -5 -100 Q0 -108 4 -100 Q9 -40 7 -6Z', VIT))).join('') + ci(150, 120, 14, F.stal) + fart('M196 34 Q216 46 226 64 M80 194 Q68 182 62 166'),
  // every line begins at the top of an insulator
  elstolpe: golv(280) + rr(136, 12, 28, 268, 6, F.tra) + rr(82, 56, 136, 20, 6, F.bark) + rr(40, 122, 220, 20, 6, F.bark) + [[100, 34], [200, 34], [60, 100], [240, 100]].map(([x, y]) => rr(x - 10, y, 20, 24, 6, F.is, 6)).join('')
    + st('M100 28 Q62 66 8 56 M200 28 Q238 66 292 56 M60 94 Q38 124 8 118 M240 94 Q262 124 292 118', INK, 7) + [[100, 28], [200, 28], [60, 94], [240, 94]].map(([x, y]) => ci(x, y, 7, F.stal, 5)).join('') + sh('M150 160 L194 236 H106Z', F.sol) + sh('M156 180 L138 210 H150 L146 228 L164 202 H152Z', INK, 0),
  starta_om: bildskarm(10, 12, 280, 220, rr(26, 28, 248, 188, 6, F.natt, 6) + (() => { const P = (v, r) => [150 + r * Math.cos(v * Math.PI / 180), 124 + r * Math.sin(v * Math.PI / 180)].join(' '); return st(`M${P(-34, 68)} A68 68 0 1 1 ${P(-96, 68)}`, F.sol, 17) + sh('M140 28 V84 L182 54Z', F.sol, 0) + st(`M${P(-52, 31)} A31 31 0 1 1 ${P(-128, 31)} M150 82 V120`, VIT, 13); })()),
  datorn_kranglar: (p) => barn(p, 76, .9, () => ({ blick: 8, face: 'arg', hoft: [150, 208], vb: null, hb: null, h: null, v: null })) + K.bord(216, 8, 292) + rr(156, 82, 132, 106, 12, F.gra) + rr(168, 94, 108, 82, 5, F.sjo, 6) + ci(202, 122, 7, VIT, 0) + ci(242, 122, 7, VIT, 0) + st('M200 156 Q222 134 244 156', VIT, 8) + sh('M150 188 H288 L292 212 H142Z', F.stal, 7) + st('M168 200 H262', INK, 6)
    + [[196, 62, 14], [216, 40, 18], [246, 52, 15], [226, 66, 12]].map(([x, y, r]) => ci(x, y, r, F.gra, 6)).join('') + [[196, 62, 11], [216, 40, 15], [246, 52, 12], [226, 66, 10]].map(([x, y, r]) => ci(x, y, r, F.gra, 0)).join('') + armen(p, 76, .9, [52, 192], [24, 170], [22, 118]) + armen(p, 76, .9, [100, 192], [122, 212], [158, 192]),
  batteriet_ar_slut: batteritelefon(INK, VIT, rr(111, 204, 78, 18, 4, F.rod, 0)),
  fullt_batteri: batteritelefon(VIT, INK, [92, 125, 158, 191].map((y) => rr(111, y, 78, 28, 4, F.blad, 0)).join('')),
  inget_internet: surfplatta(st('M74 118 Q144 58 214 118 M100 148 Q144 112 188 148', INK, 26) + st('M74 118 Q144 58 214 118 M100 148 Q144 112 188 148', F.stal, 13) + ci(144, 182, 14, F.stal) + ror('M74 200 L214 80', F.rod, 16)),
  pausa: film(F.sjo, rr(108, 82, 30, 88, 8, VIT) + rr(162, 82, 30, 88, 8, VIT), 128),
  spela_upp: film(F.rod, sh('M124 78 L198 126 L124 174Z', VIT), 52),
  spola_framat: film(F.orange, sh('M96 84 L148 126 L96 168Z', VIT) + sh('M150 84 L202 126 L150 168Z', VIT), 226),
  // the same flower, small under the closed fingers and large when they are spread
  zooma: (p) => { const ruta = (y, b, a, c) => rr(8, y, 284, 138, 20, F.natt) + rr(24, y + 15, 252, 108, 7, F.is, 6) + b + ror(`M330 ${y + 88} L252 ${y + 84}`, p.shirt, 38) + ror(`M236 ${y + 78} L${a}`, p.skin, 19) + ror(`M236 ${y + 92} L${c}`, p.skin, 19) + ci(240, y + 84, 24, p.skin, 7) + ci(230, y + 78, 9, p.skin, 0) + ci(230, y + 91, 9, p.skin, 0);
    return ruta(8, blomma(74, 60, .55), '156 72', '156 100') + ruta(154, fl('M27 172 H273 V274 H27Z', F.is) + blomma(94, 214, 1.5, 38) + rr(8, 154, 284, 138, 20, 'none') + st('M16 284 H284', F.natt, 8) + st('M24 276 H276', INK, 6), '166 188', '180 262'); },
  // one finger along the arrow: one picture on its way out under the edge, the next on its way in
  svepa: (p) => { const Y = 8, H = 214, b = 'M243 184 Q176 134 84 158', ram = `M32 ${Y} H268 Q292 ${Y} 292 ${Y + 24} V${Y + H - 24} Q292 ${Y + H} 268 ${Y + H} H32 Q8 ${Y + H} 8 ${Y + H - 24} V${Y + 24} Q8 ${Y} 32 ${Y}Z M30 26 V204 H260 V26Z`;
    return rr(20, 20, 250, 190, 0, VIT, 0) + fl('M20 38 H104 V128 H20Z', F.is) + fl('M20 104 Q62 66 104 106 V128 H20Z', F.blad) + st('M20 104 Q62 66 104 106', INK, 5) + ci(36, 62, 17, F.sol, 6) + st('M20 38 H104 V128 H20', INK, 7) + fl('M130 38 H270 V128 H130Z', F.gradde) + blomma(238, 78, 1.3, 36) + st('M270 38 H130 V128 H270', INK, 7)
      + sh(ram, F.natt) + ci(276, 115, 5, F.stal, 4) + st(b, INK, 25) + sh('M94 134 L46 164 L102 186Z', F.rav) + st(b, F.rav, 12) + arma(p, 'M204 340 L182 262') + at(174, 236, 1.4, pek(p, 0, 0, 252, 52)); },
  lasa_mobilen: mobil(56, 8, 188, 284, las(150, 156, 1.02), F.sjo),
  // only the words are in colour
  textning: rr(8, 26, 284, 226, 18, F.natt) + rr(24, 42, 252, 194, 6, VIT, 6) + blek(rr(27, 45, 246, 120, 3, F.is, 0) + [[92, PRB, 6, 'oppen'], [208, PRA, -6, 'glad']].map(([x, q, b, f]) => sh(`M${x - 46} 172 Q${x - 42} 140 ${x} 140 Q${x + 42} 140 ${x + 46} 172Z`, q.shirt) + huvud(x, 104, q, f, { s: .62, blick: b })).join('')) + rr(24, 166, 252, 70, 6, INK, 0) + st('M52 188 H92 M116 188 H176 M200 188 H248 M70 214 H128 M152 214 H182 M206 214 H230', F.sol, 14) + ror('M96 256 V272 M204 256 V272', F.gra, 10),
  podcast: [[74, PRA, 7], [226, PRB, -7]].map(([x, q, b]) => at(x - 150 * .9, 272 * .1 + 6, .9, K.figur(q, { v: null, h: null, vb: null, hb: null, blick: b, face: 'skrattar', framfor: at(150, 78, .84, lurar(F.rod)) }))).join('') + K.bord(222, 8, 292) + ror('M150 224 V178', F.gra, 10) + rr(120, 214, 60, 14, 7, F.gra) + st('M126 136 V150 Q126 176 150 176 Q174 176 174 150 V136', INK, 8) + rr(132, 82, 36, 78, 18, F.stal) + st('M134 104 H166 M134 120 H166 M134 136 H166', INK, 5)
    + [[108, 9], [129, 18], [150, 28], [171, 18], [192, 9]].map(([x, h]) => st(`M${x} ${36 - h} V${36 + h}`, F.sjo, 10)).join('') + armen(PRA, 74, .9, [50, 170], [32, 206], [70, 216]) + armen(PRB, 226, .9, [250, 170], [268, 206], [230, 216]),
  // the thumb-sized picture of a cat, and the heart under the finger
  gilla: (p) => mobil(42, 8, 176, 284, rr(58, 36, 144, 146, 4, F.is, 0) + sak(DJUR.katt, 62, 44, .45, .75) + st('M56 182 H204', INK, 6), VIT) + at(130, 214, 1, sh('M0 52 C-86 0 -56 -62 -18 -52 Q-3 -47 0 -31 Q3 -47 18 -52 C56 -62 86 0 0 52Z', F.rod)) + arma(p, 'M320 330 L276 284') + at(252, 262, 1.3, pek(p, 0, 0, 205, 66)),
  rostmeddelande: mobil(66, 8, 168, 284, rr(134, 196, 32, 48, 16, F.natt, 0) + st('M120 222 Q120 250 150 250 Q180 250 180 222', F.natt, 7), F.is) + sh('M32 56 H268 Q286 56 286 74 V142 Q286 160 268 160 H92 L58 190 L64 160 H32 Q14 160 14 142 V74 Q14 56 32 56Z', F.blad) + ci(66, 108, 32, VIT, 7) + sh('M57 92 L82 108 L57 124Z', INK, 5) + [[118, 10], [139, 24], [160, 34], [181, 16], [202, 28], [223, 36], [244, 20], [264, 9]].map(([x, h]) => st(`M${x} ${108 - h} V${108 + h}`, INK, 10)).join(''),
  // the figure grows layer by layer under the nozzle, the thread comes from the roll
  '3d_skrivare': rr(16, 62, 268, 222, 18, F.orange) + rr(42, 86, 216, 158, 8, VIT) + ror('M44 104 H256', F.stal, 9) + ci(232, 40, 30, F.blad) + ci(232, 40, 11, VIT, 6) + st('M204 32 Q150 24 150 70', INK, 14) + st('M204 32 Q150 24 150 74', F.blad, 5) + rr(56, 230, 188, 16, 5, F.stal)
    + ror('M126 200 L104 190 M174 200 L196 190', F.blad, 15) + sh('M124 228 Q112 184 136 184 H164 Q188 184 176 228 H157 V216 H143 V228Z', F.blad) + sh('M126 142 H174 Q190 158 178 176 Q150 196 122 176 Q110 158 126 142Z', F.blad) + ci(138, 162, 5, INK, 0) + ci(162, 162, 5, INK, 0) + st('M140 174 Q150 181 160 174', INK, 5) + st('M126 148 H174 M130 198 H170 M127 208 H173', F.tall, 4) + rr(120, 84, 60, 38, 8, F.natt) + sh('M138 122 H162 L153 138 H147Z', F.stal, 6) + st('M66 266 H120', INK, 7) + ci(222, 266, 7, F.rod, 5),
};
export const B = Object.fromEntries(Object.entries(bilder).map(([k, i]) => [k, typeof i === 'function' ? (p) => K.kort(i(p)) : K.kort(i)]));
