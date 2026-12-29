// Cleaning and jobs at home, step by step: close to, the hands and the thing in the middle of the step. The washing machine
// is the same one, in the same place, in every picture it is in.
import * as K from './kit.mjs';
import { barn, armen, blek, pek, inte, ga, tofs } from './delar.mjs';
import { arma, grepp, greppv, nyp, flat } from './221-steg3.mjs';
import { B as B7 } from './7-djur.mjs';
import { B as B8 } from './8-saker.mjs';
import { B as B38 } from './38-hemma3.mjs';
import { B as B175 } from './175-hus3.mjs';
const { F, INK, st, sh, fl, el, ci, rr, ror, at, fart } = K, VIT = '#fff';

const linje = (i, k) => i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(1)}"`);
const lit = (i, s, x, y, { ax = 150, ay = 266, w = .8, sp = false } = {}) => at(x, y, 1, `<g transform="scale(${sp ? -s : s} ${s}) translate(${-ax} ${-ay})">${linje(i, w / s)}</g>`); // a finished picture made small, with a line one can see
const rad = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const prick = (l, c, r = 5) => l.map(([x, y, q]) => ci(x, y, q || r, c, 0)).join('');
const skum = (l) => l.map(([x, y, r]) => ci(x, y, r, VIT, 6)).join('') + l.map(([x, y, r]) => ci(x, y, r - 2.5, VIT, 0)).join('');
const bubbla = (x, y, r) => ci(x, y, r, F.is, 6) + st(`M${x - r * .45} ${y - r * .1} Q${x - r * .4} ${y - r * .45} ${x - r * .05} ${y - r * .5}`, VIT, 4);
const glans = (x, y, r) => sh(`M${x} ${y - r} Q${x + r * .18} ${y - r * .18} ${x + r} ${y} Q${x + r * .18} ${y + r * .18} ${x} ${y + r} Q${x - r * .18} ${y + r * .18} ${x - r} ${y} Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z`, F.sol, 6);
const varme = (x, y) => { const d = `M${x} ${y} q-11 -9 0 -18 q11 -9 0 -18`; return st(d, INK, 19) + st(d, F.rod, 8); };                       // warm air, as over the tumble dryer of 14-hemsaker
const tshirt = (c) => sh('M-24 -46 Q0 -30 24 -46 L58 -26 L44 4 L30 -4 V58 H-30 V-4 L-44 4 L-58 -26Z', c);
const sock = (c, s) => sh('M-15 -34 H15 V8 L36 20 Q44 38 24 40 Q-15 36 -15 8Z', c) + fl('M-11 -22 H11 V-12 H-11Z', s);
const kula = (x, y, r = 1, s = 1) => at(x, y, s, sh('M-26 6 L-22 -16 L-6 -28 L14 -24 L27 -8 L24 14 L8 26 L-14 23Z', VIT, 7) + st('M-12 -10 L2 -4 L12 -14 M2 -4 L-4 12 M8 10 L16 4', INK, 4.5), r); // a crumpled paper, as in 25-skolsaker
const ring = (x, y, r, c, w = 16) => ci(x, y, r, 'none', w + 14) + ci(x, y, r, 'none', w).replace(INK, c);
const nypa = (x, y, r = 0) => at(x, y, 1, rr(-7, -18, 14, 36, 4, F.sol, 6) + st('M-7 -2 H7', INK, 4), r);
const tass = (x, y, s) => at(x, y, s, el(0, 8, 16, 13, VIT, 0) + [[-22, -4], [-8, -16], [8, -16], [22, -4]].map(([a, b]) => el(a, b, 6.5, 8, VIT, 0)).join(''));
const hink = (x, y, s = 1, c = F.sjo) => at(x, y, s, st('M-46 -66 C-46 -124 46 -124 46 -66', INK, 8) + skum([[-32, -76, 15], [0, -82, 18], [32, -76, 15]]) + sh('M-52 -70 H52 L40 0 H-40Z', c));
// the washing machine: the drawer to the left, the button to the right, the round door at 124,166
const maskin = (inne, knapp = F.sjo, c = VIT) => rr(36, 270, 32, 16, 5, F.gra) + rr(180, 270, 32, 16, 5, F.gra) + rr(14, 12, 220, 262, 16, c) + st('M14 70 H234', INK, 7) + rr(30, 28, 70, 26, 7, F.stal, 6) + ci(202, 41, 13, knapp, 6) + ci(166, 41, 6, INK, 0) + ci(140, 41, 6, INK, 0) + inne;
const gaffeln = () => ror('M0 -14 V6', F.stal, 6) + rr(-9, -4, 18, 74, 8, F.stal, 6) + sh('M-15 -66 V-26 Q-15 -6 0 -6 Q15 -6 15 -26 V-66 H8 V-34 H4 V-66 H-4 V-34 H-8 V-66Z', F.stal, 6);
const sko = (x, y, s, c, r = 0) => at(x, y, s, sh('M-72 38 V-42 Q-72 -56 -58 -54 Q-32 -46 -10 -56 Q0 -58 4 -46 Q16 -18 48 -10 Q78 -2 78 38Z', c) + rr(-80, 34, 164, 20, 9, F.natt) + st('M-6 -30 L14 -44 M8 -12 L28 -28', INK, 6), r);
const ved = (x, y, l = 110, r = 0) => at(x, y, 1, rr(-l / 2, -15, l, 30, 13, F.bark, 7) + st(`M${-l / 2 + 34} -4 H${l / 2 - 40} M${-l / 2 + 50} 6 H${l / 2 - 20}`, F.brun, 5) + el(-l / 2 + 8, 0, 11, 15, F.ljus, 6) + ci(-l / 2 + 8, 0, 3, F.bark, 0), r);      // a log, the sawn end to the left
const { nara } = K;
const stolen = (x, y, s = 1) => at(x, y, s, st('M-42 4 L-52 48 M40 4 L52 48', INK, 17) + st('M-42 4 L-52 48 M40 4 L52 48', F.stal, 6) + sh('M-70 -84 Q-56 -94 -46 -82 L-32 -14 Q-28 -8 -20 -8 H50 Q62 -6 60 4 Q58 12 48 12 H-34 Q-48 12 -52 0Z', F.sjo));   // a school chair from the side
const oppen = ci(124, 166, 74, F.stal) + ci(124, 166, 57, F.natt);

export const B = {
  // the basket upside down over the sack
  tomma_papperskorgen: (p) => sh('M96 176 L112 160 L132 174 L156 160 L180 174 L204 160 L228 174 L250 160 L268 178 L250 196 H112Z', INK) + kula(222, 72, 30, .95) + kula(236, 122, 100, 1.05) + kula(184, 156, 10, 1.1) + kula(218, 164, 50, 1.1) + kula(150, 164, 60, 1) + kula(190, 118, 80, 1.1)
    + at(92, 74, .86, sh('M-84 -94 H84 L58 80 H-58Z', F.stal) + st('M-42 -90 L-28 76 M0 -90 V76 M42 -90 L28 76 M-78 -46 H78 M-72 -4 H72 M-66 38 H66', INK, 6) + rr(-94, -108, 188, 26, 12, F.gra), 116) + sh('M96 176 L118 192 L140 180 L162 194 L184 182 L206 194 L228 180 L250 192 L268 178 C280 214 298 260 280 284 Q272 292 260 292 H104 Q92 292 84 284 C66 260 84 214 96 176Z', F.natt) + st('M98 226 Q90 250 98 270', VIT, 8) + st('M150 212 Q144 232 148 250 M222 212 Q230 232 226 250', INK, 5)
    + arma(p, 'M-20 186 L10 132') + greppv(p, 40, 104, -20, 1.15) + arma(p, 'M136 -30 L122 8') + grepp(p, 108, 24, 110, 1.1) + fart('M262 78 L268 96 M254 44 L262 60'),

  // the broom in between the legs of the table
  sopa_under_bordet: (p) => K.golv(284, 6, 294) + ror('M40 92 V276 M222 92 V276', F.tra, 17) + rr(6, 60, 252, 32, 10, F.tra) + el(96, 54, 50, 11, VIT, 7) + K.mugg(186, 34, F.sjo, .76) + prick([[42, 270, 6], [64, 262, 5], [60, 276, 6], [80, 272, 7], [24, 274, 5], [84, 254, 4], [100, 274, 5]], F.brun)
    + ror('M144 216 L292 78', F.rod, 12) + at(140, 218, 1, sh('M-24 -10 H24 L42 58 H-42Z', F.sol) + rr(-27, -20, 54, 20, 7, F.rod, 7) + st('M-14 16 L-20 48 M0 16 V48 M14 16 L20 48', INK, 5), 30) + arma(p, 'M336 230 L262 158') + arma(p, 'M336 150 L302 108') + grepp(p, 230, 136, -42, 1.1) + grepp(p, 272, 98, -42, 1.1) + fart('M112 190 Q96 196 88 210 M96 180 Q80 188 72 202'),

  // two feet press the box flat; the flat ones lie under it
  platta_till_kartong: (p) => rr(10, 270, 280, 18, 5, F.tra) + rr(22, 252, 256, 18, 5, F.ljus) + st('M150 252 V270', F.bark, 7)
    + sh('M54 176 L14 156 L4 184 L40 206Z M246 176 L286 156 L296 184 L260 206Z', F.ljus) + sh('M54 176 H246 L262 206 L240 226 L256 250 H44 L60 226 L38 206Z', F.tra) + st('M38 206 H262 M60 226 H240', INK, 5) + st('M150 180 V204 M150 230 V246', F.bark, 8)
    + [1, -1].map((d) => { const i = ror('M108 -30 L104 128', p.pants, 46) + sh('M76 176 V136 Q76 124 90 126 H118 Q130 124 130 138 V176Z', F.rod) + rr(64, 166, 76, 20, 8, VIT) + st('M92 142 H114 M92 154 H114', VIT, 6); return d > 0 ? i : K.spegla(i); }).join('') + fart('M20 104 V134 M40 90 V126 M280 104 V134 M260 90 V126'),

  // dirty clothes on their way in
  lagga_i_tvattmaskinen: (p) => { const c = inte(p, F.rod, F.sol); return maskin(oppen + el(20, 166, 13, 66, F.is, 7) + sh('M76 188 Q82 150 108 160 Q124 140 142 160 Q168 156 172 190 Q148 216 124 215 Q96 214 76 188Z', F.sjo, 7) + at(108, 158, .95, sock(F.blad, VIT), 100)) + at(180, 168, 1.12, tshirt(c) + prick([[-10, 6, 8], [6, 20, 6], [12, -10, 6]], F.brun), 74)
    + arma(p, 'M324 110 L262 152') + grepp(p, 232, 168, -10, 1.2) + fart('M268 196 H290 M262 214 H284'); },

  // the cap over the drawer, the bottle on top
  halla_i_tvattmedel: (p) => at(0, 112, 1, maskin(oppen + ci(124, 166, 57, F.is) + at(118, 160, .95, tshirt(F.rod), -24), F.sjo) + rr(30, 26, 116, 32, 5, INK) + sh('M26 44 H150 L160 86 H16Z', F.is) + sh('M36 50 H84 L82 76 H30Z M96 50 H140 L146 76 H96Z', F.natt, 5) + rr(12, 78, 152, 24, 7, F.stal, 7))
    + at(248, 68, 1, sh('M-36 -20 Q-36 -30 -26 -30 H18 Q38 -14 38 6 V46 Q38 56 28 56 H-26 Q-36 56 -36 46Z', F.sjo) + rr(-20, -46, 30, 20, 4, F.sjo, 7) + el(-1, 18, 25, 22, VIT, 5) + at(-1, 20, .3, tshirt(F.sol)).replace(/stroke-width="8"/, 'stroke-width="15"'))
    + st('M118 84 C124 100 120 120 120 160', INK, 24) + st('M118 84 C124 100 120 120 120 164', F.sjo, 11) + at(86, 60, 1, sh('M-32 -34 H32 L26 34 Q24 40 16 40 H-16 Q-24 40 -26 34Z', F.rod) + st('M-14 -14 V22 M2 -14 V22 M16 -14 V22', INK, 5) + el(0, -34, 32, 10, F.sjo, 7), 78) + arma(p, 'M-20 -16 L26 24') + greppv(p, 56, 46, 20, 1.15),

  // the finger on the lamp, the water already turning
  starta_tvattmaskinen: (p) => maskin(ci(124, 166, 66, F.is) + at(102, 150, .9, tshirt(F.rod), -24) + at(158, 146, .95, sock(F.sol, VIT), 30) + sh('M56 178 Q78 162 102 178 T148 178 T192 178 Q182 234 124 236 Q66 234 56 178Z', F.sjo, 7) + bubbla(98, 204, 11) + bubbla(134, 200, 13) + bubbla(160, 210, 8) + ring(124, 166, 74, F.stal), F.blad) + ci(198, 41, 18, F.blad)
    + st('M198 14 V9 M174 26 L166 20 M172 54 L164 60 M222 24 L228 18', F.blad, 7) + arma(p, 'M330 176 L276 116') + at(258, 98, 1.25, pek(p, 0, 0, -138, 54)) + fart('M46 254 Q38 262 30 258 M206 254 Q214 262 222 258'),

  // the line is empty but for the pegs, the last sweater goes down to the folded pile
  ta_ner_tvatten: (p) => { const c = inte(p, F.rod, F.sjo), hog = [[218, F.is], [200, F.blad], [182, F.gradde]]; return at(0, -2, 1, ci(48, 104, 21, F.sol) + st('M48 72 V64 M48 136 V144 M16 104 H8 M80 104 H88 M71 81 L77 75 M25 81 L19 75 M71 127 L77 133 M25 127 L19 133', F.sol, 7)) + st('M6 26 Q150 52 294 22', INK, 8) + [[30, 31], [72, 37], [116, 40], [160, 40], [252, 31]].map(([x, y]) => nypa(x, y)).join('')
    + hog.map(([y, k]) => rr(24, y - 8, 92, 24, 10, k, 7) + st(`M38 ${y + 4} H74`, INK, 5)).join('')
    + at(182, 166, .92, ror('M-54 -48 L-72 40', c, 32) + sh('M-26 -78 Q-60 -80 -60 -52 L-52 82 Q6 96 56 82 L62 -30 Q60 -50 32 -52 Q4 -40 -26 -78Z', c) + ror('M52 -28 L80 42', c, 32) + st('M-54 28 Q4 42 58 28 M-54 4 Q4 18 60 4', VIT, 10), 0)
    + sh('M18 240 H246 L230 290 H34Z', F.tra) + rr(6, 226, 252, 24, 11, F.ljus) + st('M36 270 H228', INK, 5) + arma(p, 'M336 146 L272 112') + grepp(p, 230, 102, 14, 1.15) + fart('M134 70 V86 M184 58 V80'); },

  // the dryer is orange and warm, on top of the washing machine
  lagga_i_torktumlaren: (p) => { const c = inte(p, F.sjo, F.tall); return varme(70, 46) + varme(124, 46) + varme(178, 46) + rr(14, 54, 220, 186, 16, F.orange) + rr(30, 68, 44, 16, 6, VIT, 5) + ci(208, 78, 9, VIT, 6) + rr(14, 244, 220, 70, 14, VIT) + rr(30, 258, 56, 20, 6, F.stal, 6) + ci(204, 268, 10, F.sjo, 6) + ci(172, 268, 5, INK, 0)
    + ci(124, 154, 70, F.stal) + ci(124, 154, 53, F.brun) + el(20, 154, 13, 62, F.is, 7) + at(102, 158, .95, sock(F.rod, VIT), 80) + at(182, 150, 1.12, tshirt(c), 74) + [[176, 222, 1], [204, 226, 1.1], [150, 214, .8], [226, 212, .8]].map(([x, y, s]) => K.droppe(x, y, s)).join('') + arma(p, 'M324 96 L262 134') + grepp(p, 232, 150, -10, 1.2) + fart('M268 178 H290 M262 196 H284'); },

  // the towel folded double, folded ones beside it
  vika_handdukar: (p) => rr(6, 266, 288, 22, 9, F.tra) + [[246, F.sol], [224, F.blad], [202, F.ros]].map(([y, c]) => rr(208, y - 2, 84, 24, 10, c, 7) + st(`M220 ${y + 10} H264`, VIT, 5)).join('')
    + st(rad(8, (i) => `M${32 + i * 19} 250 V264 `), INK, 11) + st(rad(8, (i) => `M${32 + i * 19} 248 V262 `), VIT, 4) + sh('M22 40 Q22 28 34 28 H174 Q186 28 186 40 V252 H22Z', F.sjo) + st('M26 220 H182 M26 236 H182', VIT, 8)
    + st(rad(8, (i) => `M${26 + i * 22} 158 V176 `), INK, 11) + st(rad(8, (i) => `M${26 + i * 22} 156 V174 `), VIT, 4) + sh('M22 44 Q22 28 38 28 H170 Q186 28 186 44 C190 84 194 118 200 152 Q104 174 8 152 C14 118 18 84 22 44Z', F.is) + st('M16 118 Q104 138 193 118 M13 134 Q104 156 196 134', F.sjo, 8)
    + arma(p, 'M-24 60 L4 118') + greppv(p, 30, 146, 30, 1.05) + arma(p, 'M330 60 L224 120') + grepp(p, 188, 146, -30, 1.05) + fart('M76 186 V204 M104 190 V210 M132 186 V204'),

  // tidy to the left, still a mess to the right
  stada_skrivbordet: (p) => sh('M34 96 H266 L294 262 H6Z', F.tra) + rr(4, 258, 292, 30, 8, F.brun) + [[0, 0], [-3, -10], [2, -20], [0, -30]].map(([a, b]) => sh(`M${40 + a} ${244 + b} L${54 + a} ${200 + b} H${134 + a} L${128 + a} ${244 + b}Z`, VIT, 6)).join('') + st('M66 184 H118 M62 196 H112', F.gra, 5)
    + ror('M76 100 L66 48', F.blad, 7) + ror('M94 100 L96 40', F.rod, 7) + ror('M112 100 L124 52', F.sjo, 7) + sh('M58 88 H130 L124 156 H64Z', F.orange) + at(196, 128, 1, sh('M-34 -20 H30 L38 22 H-40Z', F.is, 6) + st('M-22 -6 H18 M-22 6 H10', F.sjo, 5), 14) + at(250, 136, 1, sh('M-24 -24 H20 L28 22 H-28Z', VIT, 6), -24) + kula(166, 178, 20, .8) + at(228, 214, 1, sh('M-40 -26 H36 L44 26 H-44Z', F.sjo, 7) + rr(-18, -10, 36, 16, 3, VIT, 5), -16) + ror('M168 232 L206 176', F.sol, 7) + ror('M240 172 L280 188', F.blad, 7) + kula(182, 236, 80, .7)
    + ror('M116 74 L170 20', F.sol, 8) + arma(p, 'M330 -14 L226 14') + nyp(p, 150, 38, -8) + fart('M144 78 L132 92 M158 84 L146 98'),

  // the brush down in the glass
  diska_glaset: (p) => rr(8, 230, 284, 62, 14, F.sjo) + skum([[34, 226, 20], [72, 220, 24], [112, 226, 22], [154, 220, 24], [196, 226, 22], [238, 220, 24], [272, 228, 17]]) + fl('M12 236 H288 V252 H12Z', F.sjo)
    + at(134, 152, 1, sh('M-68 -78 H68 L52 92 H-52Z', F.is) + st('M0 -150 V-50', INK, 22) + st('M0 -150 V-46', F.rod, 11) + rr(-30, -50, 60, 112, 26, F.gradde, 7) + st('M-30 -28 H30 M-30 -6 H30 M-30 16 H30 M-30 38 H30', INK, 5) + skum([[-30, 72, 14], [0, 76, 15], [30, 72, 13]]) + st('M-68 -78 L-52 92 H52 L68 -78') + st('M-52 -60 L-46 0', VIT, 7), 10)
    + skum([[104, 62, 14], [84, 74, 11], [196, 88, 13]]) + bubbla(40, 96, 14) + bubbla(24, 136, 9) + bubbla(250, 160, 12) + bubbla(230, 188, 8) + arma(p, 'M-20 270 L20 220') + greppv(p, 58, 190, 10, 1.2) + arma(p, 'M330 -4 L214 12') + grepp(p, 166, 30, 10, 1.2) + fart('M214 62 V86 M232 72 V92'),

  // both doors open, a pile already there
  stalla_in_tallrikar_i_skapet: (p) => rr(58, 14, 184, 228, 6, F.brun) + sh('M58 14 L10 34 V262 L58 242Z M242 14 L290 34 V262 L242 242Z', F.sjo) + ci(22, 152, 6, F.sol, 5) + ci(278, 152, 6, F.sol, 5) + rr(58, 116, 184, 14, 3, F.tra, 7) + rr(50, 236, 200, 18, 5, F.tra, 7)
    + [106, 96, 86].map((y) => el(104, y, 36, 10, VIT, 6)).join('') + K.mugg(188, 90, F.rod, .8) + [228, 218, 208, 198].map((y) => el(96, y, 34, 10, VIT, 6)).join('') + ci(178, 184, 54, VIT) + ci(178, 184, 34, F.is, 5) + arma(p, 'M180 330 L128 246') + greppv(p, 128, 214, 40, 1.05) + arma(p, 'M330 300 L254 232') + grepp(p, 230, 206, -30, 1.1),

  // a fork goes to the forks
  lagga_besticken_i_ladan: (p) => sh('M20 124 H280 L292 292 H8Z', F.tra) + [[30, 78], [112, 76], [192, 78]].map(([x, w]) => rr(x, 136, w, 144, 9, F.gradde, 7)).join('')
    + [138, 162].map((x) => at(x, 212, .92, sh('M-8 -66 Q10 -58 8 -6 H-8Z', F.stal, 6) + rr(-9, -8, 18, 70, 8, F.stal, 6))).join('') + [218, 244].map((x) => at(x, 212, .92, ror('M0 -20 V58', F.stal, 7) + el(0, -44, 14, 22, F.stal, 6))).join('')
    + [54, 84].map((x) => at(x, 212, .92, gaffeln())).join('') + at(116, 74, 1.25, gaffeln(), -78) + arma(p, 'M330 -10 L252 38') + grepp(p, 210, 58, -6, 1.2) + fart('M44 104 V122 M68 100 V116'),

  // the door of the cage open, the hamster waits beside
  stada_buren: (p) => rr(6, 270, 288, 18, 8, F.tra) + rr(12, 28, 190, 178, 26, F.is) + st(rad(6, (i) => `M${40 + i * 27} 30 V204 `), F.gra, 6) + sh('M4 200 H210 L198 268 H16Z', F.sjo) + sh('M22 226 Q30 206 52 212 Q76 200 98 212 Q126 202 146 212 Q176 204 192 226Z', F.ljus, 6) + st('M107 28 V18 M92 18 H122', INK, 7)
    + sh('M92 78 H202 V210 H92Z', VIT) + sh('M202 78 L246 62 V196 L202 210Z', F.is, 7) + st('M217 74 V206 M231 68 V200', F.gra, 5) + sh('M92 210 Q120 196 150 206 Q176 200 202 210Z', F.ljus, 6) + prick([[118, 206, 5], [176, 206, 5]], F.bark)
    + ror('M144 160 L186 118', F.rod, 13) + at(126, 180, 1, st('M-20 8 L-26 26 M-8 14 L-14 32 M6 18 L2 36', INK, 16) + st('M-20 8 L-26 26 M-8 14 L-14 32 M6 18 L2 36', F.sol, 6) + rr(-30, -8, 52, 22, 9, F.rod), 24) + arma(p, 'M330 40 L238 92') + grepp(p, 194, 112, -30, 1.1) + lit(B38.hamster, .42, 248, 272, { w: .85 }) + fart('M96 160 Q88 172 92 184'),

  fylla_vattenskalen: (p) => K.golv(282, 8, 292) + lit(B7.hund, .64, 210, 280, { sp: true, w: .88 }) + st('M88 62 Q74 72 74 104 V226', INK, 26) + st('M88 62 Q74 72 74 104 V230', F.sjo, 13) + sh('M22 224 H142 L158 280 H6Z', F.rod) + el(82, 224, 60, 14, F.rod) + el(82, 226, 46, 8, F.sjo, 6) + tass(82, 254, .8) + K.droppe(110, 198, .8) + K.droppe(42, 198, .8)
    + at(160, 64, 1, ror('M34 -30 H48 Q66 -28 64 -10 L62 12 Q60 26 46 26 H34', F.is, 9) + sh('M-46 -56 L-34 -46 H36 L32 50 Q30 60 20 60 H-20 Q-30 60 -32 50 L-36 -38Z', F.is) + fl('M-30 -38 L32 26 L29 50 Q27 56 20 56 H-20 Q-28 56 -29 50Z', F.sjo) + st('M-32 -42 L33 28', INK, 5), -50) + arma(p, 'M330 0 L250 20') + grepp(p, 204, 26, 24, 1.1),

  // nothing left on the shelves, the cloth goes over one of them
  tvatta_kylskapet: (p) => rr(40, 276, 26, 14, 4, F.gra) + rr(162, 276, 26, 14, 4, F.gra) + rr(12, 8, 196, 272, 16, F.stal) + rr(28, 24, 164, 240, 8, F.is, 7) + sh('M208 14 L286 34 V270 L208 276Z', F.stal) + sh('M222 40 L272 52 V250 L222 254Z', VIT, 6) + st('M222 108 L272 112 M222 180 L272 180', INK, 7) + [96, 168].map((y) => rr(28, y, 164, 12, 3, VIT, 6)).join('') + sh('M36 216 H184 V260 H36Z', VIT, 6) + st('M96 232 H124', INK, 6)
    + glans(66, 62, 20) + glans(108, 48, 11) + skum([[52, 162, 11], [72, 158, 14], [94, 162, 11]]) + bubbla(58, 128, 9) + bubbla(82, 122, 7) + at(136, 146, 1, sh('M-40 -14 Q-20 -26 8 -24 Q38 -26 42 -8 Q50 12 36 22 H-36 Q-48 10 -40 -14Z', F.sol)) + arma(p, 'M336 226 L196 160') + grepp(p, 148, 136, 14, 1.2) + fart('M92 194 H70 M108 206 H84'),

  // the strip half-way over the lid
  tejpa_ladan: (p) => sh('M54 124 H250 L288 176 H12Z', F.ljus) + sh('M12 176 H288 V288 H12Z', F.tra) + st('M34 150 H266', INK, 5) + sh('M12 138 H40 V214 H12Z', F.sol, 6) + sh('M30 138 H184 V162 H30Z', F.sol, 6)
    + sh('M178 162 L198 96 H226 L190 164Z', F.sol, 6) + ci(212, 86, 54, F.sol) + ci(212, 86, 40, F.sol, 4) + ci(212, 86, 27, F.ljus) + ci(212, 86, 17, VIT, 6) + arma(p, 'M336 10 L284 42') + grepp(p, 252, 54, -30, 1.2) + arma(p, 'M-20 60 L38 100') + greppv(p, 74, 128, 40, 1.15) + fart('M150 78 H126 M150 98 H134'),

  // glue on the stumps, the handle on its way back
  limma_ihop_muggen: (p) => sh('M14 92 H150 V236 Q150 270 116 270 H48 Q14 270 14 236Z', F.rod) + el(82, 92, 68, 20, VIT) + st('M34 128 V166', VIT, 9) + rr(144, 124, 20, 32, 4, VIT, 6) + rr(144, 206, 20, 32, 4, VIT, 6) 
    + st('M200 140 H214 Q252 140 252 180 Q252 222 214 222 H200', INK, 40) + st('M200 140 H214 Q252 140 252 180 Q252 222 214 222 H200', F.rod, 24) + st('M196 126 V154 M196 208 V236', INK, 15) + st('M196 128 V152 M196 210 V234', VIT, 6) + K.droppe(160, 104, .7, VIT)
    + at(212, 36, .74, sh('M-10 40 H10 L6 76 H-6Z', F.rav) + sh('M-30 8 H30 L20 44 H-20Z', F.rav) + rr(-46, -98, 92, 108, 22, VIT) + sh('M-46 -66 H46 V-20 H-46Z', F.sol), 52) + arma(p, 'M200 -40 L236 -10') + grepp(p, 252, 12, 70, 1.05) + arma(p, 'M336 270 L294 214') + grepp(p, 264, 188, 24, 1.15) + fart('M184 178 H172 M186 192 H176') + K.golv(284, 6, 294),

  // a grown-up lifts the loop to the hook; the lamp is not lit
  hanga_upp_lampan: () => { const m = K.VUXEN.mamma, dit = (i) => at(0, -84, 1, i); return rr(120, 6, 172, 20, 6, F.stal) + st('M216 26 V34 Q236 36 234 50 Q230 62 214 57', INK, 8) + K.golv(284, 10, 290) + ror('M66 206 L30 280 M126 206 L162 280', F.tra, 11) + ror('M54 234 H138 M42 260 H150', F.stal, 9) + rr(48, 190, 96, 18, 6, F.tra) + dit(barn(m, 92, .64, () => ({ blick: 10, v: null, h: null })))
    + dit(armen(m, 92, .64, [75, 214], [106, 250], [150, 244])) + st('M216 104 V84', INK, 8) + el(216, 76, 9, 11, 'none', 7) + ci(216, 162, 19, F.stal) + sh('M202 102 H230 V114 C264 118 284 138 286 160 H146 C148 138 168 118 202 114Z', F.sjo) + st('M168 148 Q176 136 192 130', VIT, 7) + ci(152, 160, 9, m.skin, 6) + dit(armen(m, 92, .64, [109, 214], [160, 232], [200, 190])) + fart('M250 96 V74 M268 104 V84'); },

  // one more chair on top of the others
  stapla_stolar: (p) => K.golv(290, 30, 270) + [242, 224, 206].map((y, i) => stolen(122 + i * 4, y, .92)).join('') + stolen(166, 90, .92) + arma(p, 'M-20 10 L48 32') + greppv(p, 92, 46, 16, 1.1) + arma(p, 'M336 40 L276 74') + grepp(p, 234, 92, -20, 1.1) + fart('M150 152 V172 M176 152 V178 M202 152 V172'),

  // away from the box, which stands open and empty, the paper under the arm
  hamta_tidningen: (p) => rr(6, 270, 288, 20, 8, F.blad) + ror('M46 176 V272', F.tra, 16) + sh('M8 178 V112 Q8 78 40 78 H62 Q94 78 94 112 V178Z', F.sjo) + sh('M44 178 V114 Q44 78 69 78 Q94 78 94 114 V178Z', INK, 7) + sh('M44 178 H94 L118 200 H66Z', F.sjo, 7) + ror('M24 80 V56', F.stal, 5) + sh('M24 40 H54 V60 H24Z', F.rod, 6)
    + barn(p, 196, .94, () => ({ ...ga, v: null, h: null })) + armen(p, 196, .94, [171, 190], [150, 212], [140, 234]) + at(214, 220, 1, sh('M-64 -30 H60 Q70 -30 70 -20 V24 Q70 34 60 34 H-64Z', F.stal, 7) + sh('M-64 -34 H52 Q60 -34 60 -26 V20 Q60 28 52 28 H-64Z', VIT, 7) + rr(-54, -25, 100, 12, 2, INK, 0) + rr(-54, -7, 36, 27, 2, F.is, 5) + fl('M-51 10 Q-38 0 -21 8 V17 H-51Z', F.blad), -10)
    + armen(p, 196, .94, [218, 190], [206, 224], [236, 238]) + fart('M112 140 H132 M108 158 H126 M122 230 H104'),

  // in from the cold with the arms full, to the stove
  bara_in_ved: (p) => { const x = tofs(p) ? 114 : 112, s = .94; return lit(B175.vedkamin, .48, 230, 280, { ay: 286, w: .9 }) + rr(8, 24, 76, 254, 6, F.is) + prick([[26, 60, 5], [44, 96, 5], [24, 140, 5], [40, 184, 5], [56, 54, 4]], VIT) + fl('M12 236 Q40 222 80 236 V274 H12Z', VIT) + rr(8, 24, 76, 254, 6, 'none') + K.golv(280, 8, 292)
    + barn(p, x, s, () => ({ hoft: [148, 222], vb: [[128, 246], [106, 260]], hb: [[172, 240], [184, 262]], tar: [1, 1], blick: 8, v: null, h: null })) + ved(112, 240, 172) + ved(116, 211, 160) + ved(108, 182, 146) + armen(p, x, s, [x - 25, 184], [x - 38, 216], [x - 22, 250]) + armen(p, x, s, [x + 25, 184], [x + 40, 216], [x + 24, 250]); },

  putsa_skorna: (p) => rr(6, 262, 288, 22, 9, F.tra) + at(130, 190, 1.45, sh('M-72 38 V-42 Q-72 -56 -58 -54 Q-32 -46 -10 -56 Q0 -58 4 -46 Q16 -18 48 -10 Q78 -2 78 38Z', F.bark, 6) + st('M-72 8 Q-46 12 -40 36 M44 34 Q34 12 46 -8', INK, 4) + rr(-80, 34, 164, 16, 7, INK, 0) + rr(-80, 36, 40, 16, 4, INK, 0) + st('M-10 -34 L10 -46 M-2 -18 L18 -32 M10 -4 L30 -18', INK, 10) + st('M-10 -34 L10 -46 M-2 -18 L18 -32 M10 -4 L30 -18', F.gradde, 4) + st('M-58 -36 V-18', F.ljus, 5) + st('M56 8 Q66 12 68 22', F.gradde, 5))
    + at(222, 158, 1, sh('M-40 -14 Q-20 -30 12 -28 Q44 -28 46 -6 Q58 18 34 22 Q14 34 -10 22 Q-40 26 -42 6Z', F.sol) + st('M-22 8 Q-10 14 4 8', F.orange, 6), 24) + arma(p, 'M330 40 L272 96') + at(230, 130, 1, grepp(p, 0, 0, -50, 1.2)) + arma(p, 'M-20 300 L10 236') + greppv(p, 36, 204, 0, 1.1)
    + glans(140, 60, 24) + glans(188, 82, 15) + glans(96, 92, 12) + fart('M176 118 Q182 104 196 96 M278 186 Q270 200 258 206'),

  // sponge and foam on the frame
  tvatta_cykeln: (p) => at(0, 28, .98, B8.cykel) + skum([[76, 262, 13], [54, 252, 11], [94, 254, 10], [220, 158, 13], [238, 170, 11], [204, 172, 10]]) + skum([[114, 156, 14], [134, 148, 17], [158, 144, 16], [178, 156, 14], [148, 166, 13]]) + at(142, 124, 1, rr(-42, -22, 84, 44, 13, F.sol) + ci(-20, 4, 5, F.orange, 0) + ci(4, 10, 4, F.orange, 0) + ci(24, 2, 5, F.orange, 0), -8) + arma(p, 'M106 -30 L122 56') + at(138, 96, 1, grepp(p, 0, 0, -96, 1.3))
    + [[108, 200, 1], [150, 214, .9], [184, 196, .9]].map(([x, y, s]) => K.droppe(x, y, s)).join('') + bubbla(56, 122, 13) + bubbla(34, 90, 9) + bubbla(256, 76, 13) + bubbla(230, 48, 9) + fart('M84 116 Q78 130 84 144 M202 104 Q208 116 202 128'),

  // the tube drawn out of the tyre, a patch pressed on the hole
  laga_punkteringen: (p) => blek(ci(98, 98, 84, VIT, 20) + st(rad(6, (i) => { const v = i * Math.PI / 6 + .26, c = Math.cos(v) * 72, s = Math.sin(v) * 72; return `M${(98 - c).toFixed(1)} ${(98 - s).toFixed(1)} L${(98 + c).toFixed(1)} ${(98 + s).toFixed(1)} `; }), F.gra, 5) + ci(98, 98, 12, F.stal))
    + ror('M150 96 C224 90 272 120 270 172 C268 226 214 250 148 250 C82 250 28 226 28 172 C28 122 84 100 150 96Z', F.natt, 30) + st('M40 196 Q56 226 92 238', F.sjo, 6) + ror('M150 114 V140', F.sol, 7) + at(176, 246, 1, rr(-40, -26, 80, 52, 18, F.rav) + ci(-6, 0, 12, F.sol, 5), -8)
    + at(136, 186, 1, sh('M-44 -15 H20 L36 -7 V7 L20 15 H-44Z', F.stal, 7) + fl('M-40 -11 H2 V11 H-40Z', F.rod) + rr(34, -9, 15, 18, 3, F.natt, 5), 20) + arma(p, 'M-20 236 L56 188') + greppv(p, 104, 172, 20, 1.05) + arma(p, 'M336 320 L262 284') + at(228, 266, 1.25, pek(p, 0, 0, -160, 44)),
};
