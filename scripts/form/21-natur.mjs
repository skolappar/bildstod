// Weather, ground, trees, berries and small landscapes. Sun, cloud, drop and flower are the ones of 7-djur.
import * as K from './kit.mjs';
import { ogon, oro, kinder, tofs, barn } from './delar.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at } = K;
const VIT = '#fff';

// ---- parts
const stor = (d, s, x, y) => { let i = 0, c = ''; return d.replace(/[A-Z]|-?[\d.]+/g, (t) => { if (/[A-Z]/.test(t)) { c = t; i = 0; return t; } const v = t * s + (c === 'V' ? y : c === 'H' ? x : i % 2 ? y : x); i++; return +v.toFixed(1); }); }; // as in 7-djur: larger with the line kept
const MOLN = 'M-50 26 C-80 26 -80 -10 -50 -10 C-50 -44 -4 -50 6 -24 C28 -40 56 -22 48 -2 C74 0 72 26 48 26Z', molnet = (x, y, s, c = VIT, w = 8) => sh(stor(MOLN, s, x, y), c, w);
const flinga = (x, y, r = 16) => st([0, 60, 120].map((v) => { const c = Math.cos(v * Math.PI / 180 + Math.PI / 6) * r, s = Math.sin(v * Math.PI / 180 + Math.PI / 6) * r; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)} L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(' '), F.sjo, 7);
const ram = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';       // the frame of a landscape, as the beach in 5-skola-platser
const tavla = (himmel, i) => sh(ram, himmel) + i + st(ram);
const mark = (topp, c) => sh(`${topp} V264 Q284 284 264 284 H36 Q16 284 16 264Z`, c);                      // the ground in the frame: topp begins at x 16 and ends at x 284
const lov = (x, y, r = 0, s = 1, c = F.tall) => at(x, y, 1, sh(stor('M0 0 C-22 -14 -24 -48 0 -64 C24 -48 22 -14 0 0Z', s, 0, 0), c, 7) + st(`M0 ${-8 * s} V${-42 * s}`, INK, 5), r); // a small oval leaf from its stalk
const GRAN = 'M150 14 C160 44 178 62 202 78 Q190 88 176 86 C192 116 214 134 238 146 Q222 158 204 154 C222 188 246 208 278 222 C240 252 60 252 22 222 C54 208 78 188 96 154 Q78 158 62 146 C86 134 108 116 124 86 Q110 88 98 78 C122 62 140 44 150 14Z';
const spade = (x, y, s = 1, r = 0, c = F.stal) => at(x, y, s, ror('M0 0 V-118', F.tra, 9) + ror('M-20 -122 H20', F.tra, 9) + sh('M-28 -14 H28 V34 Q22 62 0 74 Q-22 62 -28 34Z', c), r);
const prick = (l, c, r = 4) => l.map(([x, y]) => ci(x, y, r, c, 0)).join('');

// ---- the same child in the same place, a hot day and a cold day
const varm = (p) => { const q = tofs(p) ? { hs: .88, huvud: [116, 108] } : {}, [hx, hy] = q.huvud || [108, 104];
  return K.solen(240, 62, 28) + K.trad(244, 274, .78) + K.golv(276, 12, 288) + K.figur(p, { x: 108, kort: true, bar: true, face: 'ingen', ...q, v: [[70, 210], [58, 240]], h: [[146, 210], [158, 240]],
    pa: sh('M64 214 Q108 226 152 214 L157 246 Q132 252 111 246 H105 Q84 252 59 246Z', p.pants),
    framfor: at(hx, hy, q.hs || 1, ogon() + kinder() + sh('M-19 21 H19 Q17 42 0 42 Q-17 42 -19 21Z', '#8c2f2a', 6) + sh('M-8 32 Q0 27 8 32 V46 Q8 55 0 55 Q-8 55 -8 46Z', F.ros, 5) + K.droppe(2, -13, .72) + K.droppe(53, 6, .78) + K.droppe(-54, 14, .72)) }); };
const luva = (x, y, s) => at(x, y, s, ci(0, -98, 16, F.gradde) + sh('M-68 -22 C-72 -80 -38 -92 0 -92 C38 -92 72 -80 68 -22Z', F.rod) + st('M-50 -52 L-34 -66 L-17 -52 L0 -66 L17 -52 L34 -66 L50 -52', VIT, 6) + rr(-75, -42, 150, 28, 13, F.gradde));
const vante = (x, y, v) => at(x, y, 1, rr(-18, -13, 32, 26, 13, F.rod, 7) + rr(8, -15, 13, 30, 5, F.gradde, 6), v);  // a mitten at the end of an arm, the cuff to the right
const kall = (p) => { const s = tofs(p) ? .86 : 1, x = tofs(p) ? 118 : 108, q = { ...p, shirt: F.sjo };
  return flinga(222, 34) + flinga(270, 74) + flinga(212, 92, 14) + flinga(24, 40, 14)
    + ror('M250 270 V182 M250 230 L226 204 M250 218 L276 192 M250 200 L238 170', F.brun, 8) + st('M218 194 L228 201 M270 185 L282 186 M231 160 H244 M247 174 H257', INK, 15) + st('M218 194 L228 201 M270 185 L282 186 M231 160 H244 M247 174 H257', VIT, 5)
    + sh('M12 282 Q20 252 62 262 Q100 248 150 260 Q206 244 244 262 Q280 254 288 282Z', VIT)
    + at(7.5, 21, .92, K.figur(q, { x: 108, hs: s, huvud: [x, 106], face: 'ingen', v: null, h: null, sko: F.brun, vb: [[92, 238], [90, 258]], hb: [[124, 238], [126, 258]] })
    + at(x, 106, s, ogon() + oro() + kinder() + st('M-21 32 q5 -9 10.5 0 q5 9 10.5 0 q5 -9 10.5 0 q5 9 10.5 0', INK, 6.5)) + luva(x, 106, s)
    + sh('M70 164 Q108 184 146 164 L152 184 Q108 206 64 184Z', F.sol, 7)
    + K.arm(q, [81, 194], [60, 234], [130, 212], { handen: false }) + K.arm(q, [135, 194], [156, 234], [88, 218], { handen: false }) + vante(80, 215, 14) + vante(138, 208, 164)
    + K.fart('M34 204 q-9 9 0 18 q9 9 0 18 M182 204 q9 9 0 18 q-9 9 0 18')) + sh(stor(MOLN, .36, 200, 142), VIT, 6) + K.fart('M168 146 h6'); };

// ---- weather
const kula = (x, y, r) => ci(x, y, r, F.is, 7) + ci(x - r * .3, y - r * .35, r * .24, VIT, 0);
const hagel = K.fart('M76 130 V146 M144 132 V152 M212 130 V146 M46 176 V190 M242 176 V190') + kula(76, 172, 17) + kula(144, 182, 20) + kula(212, 172, 17) + kula(46, 218, 16) + kula(242, 218, 16) + kula(106, 224, 15) + kula(184, 226, 15) + K.golv(286, 12, 288)
  + kula(40, 266, 16) + kula(80, 262, 20) + kula(122, 266, 16) + kula(164, 262, 20) + kula(206, 266, 16) + kula(248, 262, 20) + molnet(156, 76, 1.6, F.gra);
const blixt = at(150, 0, 1, sh('M30 104 L-46 196 H-4 L-28 288 L64 166 H18 L46 104Z', F.sol)) + molnet(156, 84, 1.75, F.natt);
const vitna = (i, k) => i.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi, (h) => { const c = (h.length === 4 ? h.slice(1).split('').map((a) => a + a) : h.slice(1).match(/../g)).map((a) => parseInt(a, 16)), g = c[0] * .3 + c[1] * .59 + c[2] * .11, m = [207, 216, 220]; return '#' + c.map((v, j) => Math.round((v * .5 + g * .5) * (1 - k) + m[j] * k).toString(16).padStart(2, '0')).join(''); }); // a thing behind fog
const strak = (y, x1, x2, h, o = .85) => fl(`M${x1} ${y} Q${x1 + 6} ${y - h} ${x1 + 40} ${y - h * .8} Q${(x1 + x2) / 2 - 20} ${y - h * 1.5} ${(x1 + x2) / 2 + 14} ${y - h * .8} Q${x2 - 34} ${y - h * 1.3} ${x2} ${y} Q${x2 - 10} ${y + h} ${x2 - 44} ${y + h * .7} Q${(x1 + x2) / 2} ${y + h * 1.4} ${x1 + 36} ${y + h * .7} Q${x1 + 4} ${y + h * .8} ${x1} ${y}Z`, VIT, o); // a long soft streak of fog
const dimma = tavla(F.stal, vitna(K.gran(232, 158, .7) + K.gran(192, 152, .56), .84) + strak(66, 130, 262, 9, .7) + vitna(mark('M16 214 Q90 200 150 210 Q220 216 284 202', F.blad), .45) + vitna(K.hus(200, 226, .84) + rr(189, 176, 22, 50, 4, F.brun), .62) + strak(168, 26, 274, 30, .55) + strak(150, 128, 278, 13) + strak(196, 132, 276, 15, .9)
  + mark('M16 252 Q90 238 150 246 Q220 254 284 240', F.blad) + K.gran(92, 268, 1.12) + strak(232, 150, 274, 11, .9) + strak(212, 24, 158, 13, .88) + strak(150, 26, 122, 9, .8));
const fjader = (x, y, r, l = 92) => at(x, y, 1, st(`M0 0 V${-l}` + [.2, .4, .6, .8].map((t) => { const b = (1.05 - t) * l * .42, yy = -l * t; return ` M${-b} ${yy - b * .8} L0 ${yy} L${b} ${yy - b * .8}`; }).join(''), VIT, 7), r);
const RUTA = 'M30 34 H270 V236 H30Z', frost = fl(RUTA, F.sjo) + [[40, 232, 42, 128], [40, 226, 4, 92], [46, 232, 78, 86], [260, 232, -42, 128], [260, 226, -4, 92], [254, 232, -78, 86], [40, 40, 140, 104], [260, 40, -140, 104], [50, 40, 100, 70], [250, 40, -100, 70], [138, 232, -8, 78], [162, 232, 8, 78], [146, 40, -160, 62], [154, 40, 160, 62]].map(([x, y, r, l]) => fjader(x, y, r, l)).join('')
  + st('M150 34 V236', INK, 22) + st('M150 34 V236', F.tra, 7) + st(RUTA, INK, 34) + st(RUTA, F.tra, 18) + rr(8, 250, 284, 32, 10, F.tra);
const pol = (p) => rr(8, 204, 284, 84, 26, F.gra) + sh('M34 244 C32 222 62 224 78 220 C108 210 196 210 222 220 C242 224 270 224 266 246 C264 264 236 262 218 268 C186 276 112 276 84 268 C62 262 36 264 34 244Z', F.sjo, 7)
  + barn(p, 150, .8, () => ({ hals: [150, 112], hoft: [150, 164], face: 'skrattar', v: [[98, 140], [60, 126]], h: [[202, 140], [240, 126]], vb: [[128, 194], [118, 222]], hb: [[172, 194], [182, 222]], sko: F.sol,
    framfor: at(118, 218, 1, sh('M-15 -16 H15 V0 H-15Z', F.sol, 7)) + at(182, 218, 1, sh('M-15 -16 H15 V0 H-15Z', F.sol, 7)) }))
  + st('M92 246 Q122 258 146 246 M154 246 Q178 258 208 246', VIT, 6) + K.droppe(54, 196, 1.05) + K.droppe(96, 200, .9) + K.droppe(246, 196, 1.05) + K.droppe(204, 200, .9) + K.droppe(34, 158, .85) + K.droppe(266, 158, .85);
const solkram = (p) => at(226, 224, 1.04, K.oppenhand(p, -1)) + at(12, 4, 1, sh('M196 196 C180 184 196 166 210 172 C210 156 232 154 230 168 C250 168 248 190 234 194 C222 204 206 204 196 196Z', VIT, 7) + st('M212 184 Q220 176 228 184', INK, 5)) + at(-30, 20, 1, sh('M48 60 Q48 22 86 22 H124 Q162 22 162 60 L156 206 H54Z', F.sol) + rr(64, 204, 82, 44, 8, F.orange) + ci(105, 118, 27, F.rav, 7) + st([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const v = i * Math.PI / 4, c = Math.cos(v), s = Math.sin(v); return `M${(105 + c * 37).toFixed(1)} ${(118 + s * 37).toFixed(1)} L${(105 + c * 46).toFixed(1)} ${(118 + s * 46).toFixed(1)}`; }).join(' '), INK, 6));
const termometer = rr(78, 12, 144, 276, 40, VIT) + st([54, 82, 110, 138, 166, 194].map((y, i) => `M176 ${y} H${i % 2 ? 194 : 204}`).join(' '), INK, 7) + sh('M128 54 Q128 32 146 32 Q164 32 164 54 V196 A36 36 0 1 1 128 196Z', F.is) + ci(146, 228, 25, F.rod, 0) + st('M146 118 V222', F.rod, 17) + st('M136 220 Q136 212 143 210', VIT, 6);
const regndroppe = K.fart('M96 128 V152 M204 128 V152') + sh('M150 104 C120 156 84 186 84 224 A66 60 0 0 0 216 224 C216 186 180 156 150 104Z', F.sjo) + st('M110 222 Q112 248 134 258', VIT, 10) + molnet(156, 62, 1.24, F.gra);
const mulet = tavla(F.stal, mark('M16 232 Q80 208 150 224 Q220 238 284 214', F.blad) + K.hus(150, 262, .7) + rr(139, 228, 22, 34, 3, F.brun) + [[80, 62, .74, F.gra], [222, 60, .74, F.gra], [150, 58, .86, F.stal], [92, 114, .84, F.stal], [210, 118, .88, F.gra]].map(([x, y, s, c]) => molnet(x, y, s, c)).join(''));

// ---- trees
const bjork = K.golv(284, 40, 260) + sh('M150 14 C196 12 226 46 222 84 C252 104 258 150 240 192 C232 206 218 202 214 186 C206 206 188 204 186 180 H114 C112 204 94 206 86 186 C82 202 68 206 60 192 C42 150 48 104 78 84 C74 46 104 12 150 14Z', F.blad)
  + ror('M150 160 L108 118 M150 140 L188 96', VIT, 9) + sh('M130 284 C134 230 136 150 142 78 H158 C164 150 166 230 170 284Z', VIT) + st('M138 178 H150 M166 200 H154 M134 226 H148 M168 250 H152 M133 262 H143 M160 150 H152 M142 126 H149', INK, 8) + st('M82 130 q8 10 18 2 M196 146 q10 10 20 0 M116 52 q10 10 20 0 M176 62 q10 8 18 -2', F.tall, 6);
const gran = K.golv(284, 40, 260) + rr(133, 228, 34, 56, 4, F.brun) + sh(GRAN, F.tall) + st('M118 98 Q136 112 150 104 Q166 112 182 98 M92 168 Q112 184 130 174 Q150 186 170 174 Q190 184 208 168', INK, 6);

// ---- the ground
const sten = K.golv(272, 14, 286) + sh('M34 270 C20 236 34 180 74 142 C104 96 170 78 214 112 C254 136 276 196 268 244 Q266 270 244 270Z', F.gra) + st('M82 172 Q104 134 140 122', F.stal, 13) + st('M196 160 L214 180 L206 202 M120 226 L142 232', INK, 6) + prick([[150, 176], [172, 236], [92, 214], [228, 224]], F.stal, 5) + sh('M22 270 C18 246 34 232 52 234 C72 236 80 252 76 270Z', F.stal) + sh('M74 270 C72 256 82 246 96 248 C110 250 114 260 112 270Z', F.gra, 7);
const bit = (x, y, r, c, v) => at(x, y, 1, sh([0, 1, 2, 3, 4].map((i) => { const a = i * Math.PI * .4 + v, q = r * [1, .86, 1.05, .9, 1][(i + Math.round(v * 5)) % 5]; return [+(Math.cos(a) * q * 1.12).toFixed(1), +(Math.sin(a) * q * .88).toFixed(1)]; }).map((q, i) => (i ? 'L' : 'M') + q.join(' ')).join(' ') + 'Z', c, 5));
const grus = (() => { const f = [F.gra, F.stal, F.gra, VIT, F.gra, F.stal], rad = [[128, 2], [150, 4], [172, 5], [194, 7], [216, 8], [238, 9], [260, 10]]; let k = 0;
  return spade(202, 158, 1, 16) + fl('M46 276 L128 122 H168 L252 276Z', F.gra) + rad.map(([y, n], r) => Array.from({ length: n }, (_, i) => { k++; const x = 148 + (i - (n - 1) / 2) * 25.5 + (r % 2 ? 3 : -3); return bit(x, y + (k % 3) * 2, 13 + (k % 4), f[(k * 5 + r) % 6], k * 1.3); }).join('')).join('') + K.golv(280, 12, 288); })();
const sand = sh('M10 280 C22 236 66 228 98 224 H186 C230 226 274 240 290 280Z', F.ljus) + sh('M56 232 L74 112 H166 L184 232 Q120 250 56 232Z', F.ljus) + el(120, 114, 46, 13, F.ljus)
  + prick([[96, 146], [130, 156], [150, 138], [88, 186], [120, 190], [156, 184], [104, 218], [142, 220], [44, 262], [84, 264], [124, 258], [170, 264], [270, 268]], F.bark, 4.5)
  + st('M196 178 C192 130 270 130 266 178', INK, 8) + sh('M188 178 H274 L262 258 Q260 266 252 266 H210 Q202 266 200 258Z', F.rod) + st('M198 202 H265', INK, 6);
const jord = (p) => { const h = sh('M150 262 C120 268 84 256 66 232 C48 208 38 176 46 156 Q56 142 70 156 C80 176 92 196 116 204 Q134 208 150 210Z', p.skin), d = ror('M50 330 L78 252', p.shirt, 40);
  return d + K.spegla(d) + sh('M56 176 C62 140 92 142 104 118 C122 92 160 82 178 108 C196 112 200 134 214 142 C236 150 242 164 244 176 Q200 230 150 230 Q100 230 56 176Z', F.brun) + prick([[126, 130], [156, 118], [104, 158], [142, 154], [178, 148], [208, 168], [164, 178], [122, 184]], F.bark, 6) + prick([[144, 138], [190, 180], [88, 172]], INK, 4) + h + K.spegla(h)
    + st('M88 226 Q110 240 138 240 M212 226 Q190 240 162 240 M78 206 Q98 220 122 222 M222 206 Q202 220 178 222', INK, 6) + ci(40, 122, 6, F.brun, 5) + ci(262, 116, 7, F.brun, 5); };
const stra = (x, y, h, b, l, c) => sh(`M${x - b} ${y} Q${x - b + l * .3} ${y - h * .6} ${x + l} ${y - h} Q${x + b + l * .5} ${y - h * .5} ${x + b} ${y}Z`, c, 7);
const gras = [[40, 130, -14], [80, 168, 8], [122, 150, -12], [164, 182, 10], [206, 154, -8], [252, 142, 16]].map(([x, h, l]) => stra(x, 262, h, 17, l, F.tall)).join('') + [[30, 92, -10], [62, 122, -16], [100, 108, 12], [142, 126, -6], [184, 112, 14], [226, 124, -4], [266, 96, 14]].map(([x, h, l]) => stra(x, 270, h, 18, l, F.blad)).join('') + fl('M16 250 H280 V276 H16Z', F.blad) + st('M12 270 V280 H284 V270');

// ---- berries and plants
const lingonbar = (x, y, r = 25) => ci(x, y, r, F.rod, 7) + ci(x + r * .28, y + r * .3, 4, INK, 0) + st(`M${x - r * .5} ${y - r * .1} Q${x - r * .45} ${y - r * .5} ${x - r * .1} ${y - r * .55}`, VIT, 6);
const lingon = ror('M44 268 C84 220 120 150 138 62', F.bark, 6) + [[138, 74, 8, 1], [130, 104, -62, .95], [132, 100, 64, .95], [116, 146, -66, 1], [96, 190, -70, .95], [72, 232, -72, .85]].map(([x, y, r, s]) => lov(x, y, r, s)).join('') + st('M122 136 Q170 128 196 160 M168 138 Q210 130 236 158 M150 134 Q160 150 158 176', INK, 7)
  + [[238, 176], [196, 178], [156, 196], [222, 216], [180, 226], [140, 238], [206, 256]].map(([x, y]) => lingonbar(x, y)).join('');
const smul = (x, y, s = 1, r = 0) => at(x, y, 1, sh(stor('M0 40 C-20 32 -32 4 -26 -12 Q-14 -24 0 -20 Q14 -24 26 -12 C32 4 20 32 0 40Z', s, 0, 0), F.rod, 7) + [[-11, 0], [11, 0], [0, 10], [-5, 24], [8, 22]].map(([a, b]) => el(a * s, b * s, 3, 4.5, F.sol, 0)).join('') + sh(stor('M0 -26 L-28 -24 L-16 -10 L0 -12 L16 -10 L28 -24Z', s, 0, 0), F.blad, 6), r);
const TAND = 'M0 0 C-20 -8 -32 -22 -34 -36 L-42 -44 L-36 -52 L-42 -64 L-33 -70 L-34 -84 L-22 -86 L-18 -100 L-8 -98 L0 -110 L8 -98 L18 -100 L22 -86 L34 -84 L33 -70 L42 -64 L36 -52 L42 -44 L34 -36 C32 -22 20 -8 0 0Z';
const treblad = (x, y, s, r = 0) => at(x, y, 1, [-74, 74, 0].map((v) => at(0, 0, 1, sh(stor(TAND, s, 0, 0), F.blad, 7) + st(`M0 ${-10 * s} V${-78 * s} M${-18 * s} ${-60 * s} L0 ${-42 * s} L${18 * s} ${-60 * s}`, INK, 5), v)).join(''), r);
const smultron = st('M160 284 C160 200 180 84 220 66 Q250 58 254 90 M160 284 C166 214 184 162 206 158 M160 284 C168 240 200 214 232 214 Q254 214 254 226 M160 284 C146 236 110 214 74 214 Q54 214 52 226 M160 284 C150 244 128 234 112 238', INK, 7) + ror('M160 284 C156 230 142 180 128 140', F.blad, 6) + treblad(126, 140, .98, -4)
  + smul(254, 112, .98) + smul(206, 184, .98) + smul(252, 246, .98) + smul(52, 246, .98) + smul(108, 260, .82) + at(196, 58, 1, [0, 72, 144, 216, 288].map((v) => at(0, 0, 1, ci(0, -16, 12, VIT, 6), v)).join('') + ci(0, 0, 9, F.sol, 5));
const NBL = (() => { const h = [], n = 7; for (let i = 0; i < n; i++) { const t = (i + .5) / n, b = 34 * Math.sin(Math.PI * Math.pow(t * .94 + .04, .62)); h.push([b * .82, -t * 104 + 7], [b + 5, -t * 104 - 6]); } return [[0, 0], ...h, [0, -116], ...h.reverse().map(([x, y]) => [-x, y])]; })(); // toothed all round, broad at the stalk, pointed at the end
const nablad = (x, y, v, s) => at(x, y, 1, sh(NBL.map(([a, b], i) => (i ? 'L' : 'M') + (a * s).toFixed(1) + ' ' + (b * s).toFixed(1)).join(' ') + 'Z', F.tall, 7) + st(`M0 ${-10 * s} V${-86 * s}`, INK, 5), v);
const nassla = (p) => ror('M96 288 V70', F.blad, 9) + nablad(96, 226, -106, .78) + nablad(96, 226, 106, .78) + nablad(96, 156, -100, .74) + nablad(96, 156, 100, .74) + nablad(96, 92, -82, .56) + nablad(96, 92, 82, .56) + nablad(96, 78, -24, .5) + nablad(96, 78, 24, .5)
  + ror('M242 262 L262 330', p.shirt, 30) + at(238, 258, .86, K.oppenhand(p, 1, false) + prick([[-30, -86], [-9, -102], [11, -92], [-14, -68], [10, -62], [-4, -38], [27, -74]], F.rod, 6.5), -36) + K.blixt(202, 88, 1.1) + K.blixt(252, 108, 1.1);

// ---- small landscapes
const vag = (x, y) => st(`M${x} ${y} q7 -8 14 0 q7 8 14 0`, VIT, 6);
const stenen = (x, y, s = 1) => sh(stor('M-24 14 C-28 -6 -14 -18 2 -16 C20 -16 28 0 24 14Z', s, x, y), F.gra, 7);
const back = tavla(F.is, mark('M16 104 Q80 82 150 96 Q220 84 284 102', F.blad) + sh('M140 96 C120 120 196 134 178 160 C160 184 70 186 84 224 C90 250 96 270 92 284 H204 C214 262 190 240 206 222 C232 196 254 178 236 146 C222 124 164 118 162 95Z', F.sjo) + vag(188, 158) + vag(122, 208) + vag(150, 236) + vag(112, 264) + K.gran(62, 170, .78) + K.gran(248, 132, .6) + stenen(82, 236) + stenen(222, 226, 1.05) + stenen(168, 196, .7) + stenen(212, 262, .8) + st('M40 256 l-4 -14 M48 256 l3 -15 M262 256 l-3 -14 M270 256 l4 -14', INK, 6));
const berg = sh('M118 276 L206 92 Q214 78 224 92 L292 276Z', F.gra) + sh('M184 138 L206 92 Q214 78 224 92 L242 142 L224 132 L212 148 L198 132Z', VIT) + sh('M8 276 L112 38 Q122 20 134 38 L236 276Z', F.gra) + sh('M80 112 L112 38 Q122 20 134 38 L166 114 L146 102 L128 126 L108 102Z', VIT) + st('M96 168 L84 198 M150 158 L164 194 M124 190 L118 222', INK, 6) + K.golv(278, 8, 292);
const blom = (x, y, c, s = 1, h = 40) => st(`M${x} ${y} V${y + h}`, F.tall, 8) + at(x, y, 1, [0, 72, 144, 216, 288].map((v) => at(0, 0, 1, ci(0, -14 * s, 10 * s, c, 6), v)).join('') + ci(0, 0, 8 * s, c === F.sol ? F.orange : F.sol, 5));
const ang = tavla(F.is, K.solen(238, 62, 17) + mark('M16 124 Q90 98 160 116 Q230 130 284 112', F.blad) + st([[40, 150], [92, 134], [140, 146], [190, 140], [252, 150], [70, 200], [120, 214], [176, 200], [226, 208], [264, 226], [36, 254], [98, 262], [150, 258], [206, 264]].map(([x, y]) => `M${x - 7} ${y - 12} L${x} ${y} L${x + 7} ${y - 14}`).join(' '), F.tall, 6)
  + [[56, 160, F.rod, .8, 24], [112, 158, VIT, .8, 24], [164, 152, F.lila, .8, 24], [218, 164, F.sol, .8, 24], [84, 222, F.lila, 1.1, 40], [146, 216, F.rod, 1.1, 44], [204, 226, VIT, 1.1, 38], [252, 208, F.ros, 1.05, 40], [42, 214, F.sol, 1, 40]].map((a) => blom(...a)).join(''));
const ax = (x, y, s = 1) => st(`M${x} ${y + 30 * s} V${y + 98 * s}`, F.brun, 7) + [[-9, 26, 24], [9, 26, -24], [-9, 6, 24], [9, 6, -24], [0, -14, 0]].map(([a, b, r]) => el(x + a * s, y + b * s, 8.5 * s, 14 * s, F.sol, 6, -r)).join('');
const aker = tavla(F.is, K.moln(80, 54, .7) + mark('M16 112 Q150 92 284 112', F.sol) + st('M150 104 V284 M128 104 L70 284 M172 104 L230 284 M104 105 L20 226 M196 105 L280 226', F.bark, 7) + [[54, 176], [102, 170], [150, 176], [198, 170], [246, 176]].map(([x, y]) => ax(x, y, 1)).join(''));

const stubbe = K.golv(276, 10, 290) + sh('M66 110 C70 180 66 220 28 262 Q22 276 44 276 H256 Q278 276 272 262 C234 220 230 180 234 110Z', F.brun) + el(150, 108, 85, 40, F.ljus) + el(150, 108, 54, 24, 'none', 6).replace(INK, F.bark) + el(150, 108, 25, 10, 'none', 6).replace(INK, F.bark) + st('M98 178 V214 M130 200 V250 M172 180 V226 M204 204 V244', INK, 6);
const EK = 'M0 0 C-10 -16 -34 -8 -36 -28 C-36 -40 -26 -44 -22 -46 C-46 -46 -54 -62 -48 -76 C-42 -88 -30 -86 -24 -88 C-40 -98 -42 -116 -28 -126 C-14 -134 14 -134 28 -126 C42 -116 40 -98 24 -88 C30 -86 42 -88 48 -76 C54 -62 46 -46 22 -46 C26 -44 36 -40 36 -28 C34 -8 10 -16 0 0Z';
const ekblad = (x, y, s, r) => at(x, y, 1, sh(stor(EK, s, 0, 0), F.blad) + st(`M0 ${-6 * s} V${-104 * s}`, INK, 6), r);
const ekollon = ekblad(132, 80, .92, -108) + ekblad(168, 80, .92, 108) + st('M150 60 Q148 32 164 18', INK, 16) + sh('M88 128 C84 200 110 252 150 276 C190 252 216 200 212 128Z', F.bark) + st('M112 160 Q112 196 128 220', F.ljus, 10) + sh('M76 134 C70 84 106 58 150 58 C194 58 230 84 224 134 Q150 156 76 134Z', F.brun) + st('M94 112 q12 10 24 2 q10 10 22 2 q10 10 22 2 q10 8 22 0 q10 6 20 -2 M112 86 q12 10 24 2 q12 10 26 2 q12 8 24 -2', F.tra, 6);
const kron = (v, l, b, c) => at(150, 196, 1, sh(`M0 0 C${-b} ${-l * .3} ${-b} ${-l * .75} 0 ${-l} C${b} ${-l * .75} ${b} ${-l * .3} 0 0Z`, c), v);
const nackros = sh('M8 214 C8 186 60 176 150 176 C240 176 292 186 292 214 V262 Q292 284 270 284 H30 Q8 284 8 262Z', F.sjo) + sh('M160 224 L239 244 A116 34 0 1 0 204 254Z', F.tall) + [[-82, 96, 26], [82, 96, 26], [-54, 116, 28], [54, 116, 28], [-27, 130, 29], [27, 130, 29], [0, 118, 30]].map(([v, l, b]) => kron(v, l, b, VIT)).join('') + sh('M124 196 C124 168 134 158 150 158 C166 158 176 168 176 196 Q150 212 124 196Z', F.sol, 7) + st('M28 256 q10 -8 20 0 q10 8 20 0 M120 270 q10 -8 20 0 q10 8 20 0', VIT, 6);

const alla = { varmt: varm, blixt, hagel, dimma, frost, pol, solkram, termometer, regndroppe, mulet, kallt: kall, bjork, gran, sten, grus, sand, jord, gras, lingon, smultron, nassla, back, berg, ang, aker, stubbe, ekollon, nackros };
// Each picture inside its surface: the scale round the middle
const plats = { varmt: .97, frost: .97, pol: .97, berg: .97, nackros: .97, nassla: .98 };
export const B = Object.fromEntries(Object.entries(alla).map(([id, b]) => { const s = plats[id], i = (v) => (s ? at(150 * (1 - s), 150 * (1 - s), s, v) : v); return [id, typeof b === 'function' ? (p) => i(b(p)) : i(b)]; }));
