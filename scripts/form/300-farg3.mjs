// The colour and the thing: one large thing, almost all of it in that colour, the same drawing for its sister words
// (relatives: rod_bil, gul_boll, bla_troja, rod_ballong in 260-tvaord3, gront_apple, bla_bil, svart_katt, vit_katt, rott_hus in 281-tvaord4).
import * as K from './kit.mjs';
import { stor } from './120-lugn2.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
import { B as MAT } from './6-mat.mjs';
const { F, INK, ci, el, st, sh, fl, rr, ror, at } = K, VIT = '#fff', golv = K.golv(280, 10, 290);
const SVART = '#17161a', MORK = '#3d3c45', LINJE = '#8d99a3';                     // black, its lighter parts, and the lines that are seen on it
const mitt = (i, x = 150, y = 150) => at(-x, -y, 1, i);
const falt = (c) => `<path d="M36 10 H264 Q290 10 290 36 V264 Q290 290 264 290 H36 Q10 290 10 264 V36 Q10 10 36 10Z" fill="${c}" stroke="${INK}" stroke-width="8"/>`;   // a pale field, so that white is seen as white

const TROJA = (c) => ror('M92 86 L50 208', c, 44) + ror('M208 86 L250 208', c, 44) + st('M36 194 L70 206 M264 194 L230 206', INK, 7) + fl('M112 48 H188 L176 78 H124Z', F.natt) + el(150, 48, 38, 14, F.natt, 6) + sh('M110 50 Q80 56 74 82 L78 258 Q78 270 90 270 H210 Q222 270 222 258 L226 82 Q220 56 190 50 Q150 92 110 50Z', c) + st('M80 246 H220 M108 250 V264 M136 250 V264 M164 250 V264 M192 250 V264', INK, 6);   // 1-morgon
const troja = (c) => at(150, 150, 1.08, mitt(TROJA(c), 150, 154));
const mossa = (c) => ci(150, 52, 36, c) + sh('M44 214 C36 56 264 56 256 214Z', c) + st('M98 196 C97 156 104 124 118 104 M202 196 C203 156 196 124 182 104 M150 196 V100', INK, 6) + rr(26, 200, 248, 72, 26, c) + st('M72 216 V256 M111 216 V256 M150 216 V256 M189 216 V256 M228 216 V256', INK, 6);   // 2-hemma, in one colour
const bil = (c) => stor(150, 150, 1.05, mitt(FORDON.bil.replaceAll(F.rod, c), 150, 162));
const boll = (c) => ci(150, 150, 134, c) + at(150, 150, 1, st('M-126 4 Q0 62 126 4 M-120 38 Q0 96 120 38', VIT, 9), -28) + st('M66 92 Q82 66 110 54', VIT, 12);                        // the ball of the kit, large
const penna = (c) => at(150, 150, 1, sh('M-168 0 L-98 -34 V34Z', F.ljus) + sh('M-168 0 L-133 -17 Q-126 0 -133 17Z', c) + sh('M-98 -34 H146 Q164 -34 164 -16 V16 Q164 34 146 34 H-98 Q-86 22 -98 11 Q-86 0 -98 -11 Q-86 -22 -98 -34Z', c) + st('M-92 -11 H162 M-92 11 H162', INK, 5), -45);   // a colouring pencil as in 25-skolsaker
const ballong = (c) => at(150, 124, 1.04, st('M0 100 C34 120 -38 136 0 162', INK, 7) + sh('M0 84 L-17 112 H17Z', c) + sh('M0 -108 C66 -108 98 -60 92 -6 C86 50 38 92 0 98 C-38 92 -86 50 -92 -6 C-98 -60 -66 -108 0 -108Z', c) + st('M-60 -22 Q-56 -58 -30 -72', VIT, 12));   // 260-tvaord3
const huset = (c) => stor(150, 277, 1.16, sh('M34 -186 V-226 H62 V-160Z', F.bark) + rr(-90, -124, 180, 124, 3, c) + sh('M-90 -122 L0 -206 L90 -122Z', c) + rr(-92, -124, 16, 124, 2, VIT, 6) + rr(76, -124, 16, 124, 2, VIT, 6) + st('M-106 -108 L0 -206 L106 -108', INK, 29) + st('M-106 -108 L0 -206 L106 -108', F.natt, 14)
  + ci(0, -150, 15, F.is, 7) + rr(-19, -70, 38, 70, 3, VIT, 7) + ci(9, -34, 3.5, INK, 0) + [-48, 48].map((x) => rr(x - 19, -88, 38, 44, 3, F.is, 7) + st(`M${x} -88 V-44 M${x - 19} -66 H${x + 19}`, INK, 5)).join(''));   // 281-tvaord4

// ---- the animals of the bank in other colours
const HUND = DJUR.hund.replace(K.fart('M12 86 Q6 100 8 114'), ''), byt = (i, ...l) => { l.forEach(([a], n) => { i = i.replaceAll(a, `@${n}@`); }); l.forEach(([, b], n) => { i = i.replaceAll(`@${n}@`, b); }); return i; };
const katt = (c, ljus) => byt(DJUR.katt, [F.gra, c]).replace('fill="#fff"', `fill="${ljus}"`);
const oga = (x, y, r = 18) => ci(x, y, r, F.tra, 0) + el(x, y, 11.5, 14.5, INK, 0) + ci(x - 3.6, y - 5.4, 4.4, VIT, 0), ros = (x, y) => el(x, y, 11, 7, F.ros, 0).replace('/>', ' opacity=".6"/>');
const hela = (...d) => d.map((q) => sh(q, SVART)).join('') + d.map((q) => fl(q, SVART)).join('');                                  // shapes that grow together
const lem = (x, y, w, y2, r = 13) => `M${x} ${y} V${y2 - r} q0 ${r} ${r} ${r} H${x + w - r} q${r} 0 ${r} ${-r} V${y}Z`;
const svarthund = st('M50 160 C26 146 20 118 34 96', INK, 29) + st('M52 161 C26 146 20 118 34 96', SVART, 18) + hela('M42 180 C40 140 72 126 120 128 C168 130 214 138 216 182 C218 222 184 232 130 232 C76 232 44 222 42 180Z', lem(51, 180, 36, 266), lem(92, 180, 32, 264), lem(156, 180, 36, 266), lem(182, 180, 32, 264))
  + st('M89 262 V218 Q112 200 104 168 M194 262 V216 M154 216 Q150 200 156 190 M69 256 V264 M174 256 V264', LINJE, 5)
  + st('M144 160 Q184 190 226 164', INK, 25) + st('M144 160 Q184 190 226 164', F.rod, 11) + ci(186, 186, 11, F.sol, 6)
  + at(190, 104, 1, sh('M-24 -56 Q-14 -80 8 -88 Q6 -76 12 -72 Q20 -78 28 -76 Q22 -66 26 -54 Q0 -44 -24 -56Z', SVART) + sh('M0 -62 C52 -62 76 -30 76 6 C76 44 46 62 0 62 C-46 62 -76 44 -76 6 C-76 -30 -52 -62 0 -62Z', SVART) + el(0, 32, 38, 26, LINJE, 0) + oga(-30, 0) + oga(30, 0) + ros(-56, 28) + ros(56, 28)
    + sh('M-9 42 V52 Q0 64 9 52 V42Z', F.ros, 5) + st('M-19 38 Q-9.5 54 0 38 Q9.5 54 19 38', INK, 6) + sh('M-13 9 Q0 4 13 9 Q13 23 0 28 Q-13 23 -13 9Z', INK, 5)
    + sh('M-46 -52 C-84 -66 -106 -28 -98 18 C-94 42 -70 40 -66 16 C-64 -10 -58 -26 -46 -52Z M46 -52 C84 -66 106 -28 98 18 C94 42 70 40 66 16 C64 -10 58 -26 46 -52Z', MORK) + st('M-46 -52 C-58 -26 -64 -10 -66 16 M46 -52 C58 -26 64 -10 66 16', LINJE, 5));
const svarthast = st('M48 150 C20 158 24 200 20 226', INK, 35) + st('M48 150 C20 158 24 200 20 226', MORK, 22)
  + hela('M40 170 C40 136 72 128 112 132 C146 136 150 104 164 74 L214 92 C206 120 222 146 218 180 C212 216 170 222 126 222 C74 220 42 212 40 170Z', lem(50, 180, 34, 270), lem(144, 180, 34, 270), lem(92, 190, 30, 268), lem(172, 190, 30, 268))
  + [[50, 34, 270], [144, 34, 270], [92, 30, 268], [172, 30, 268]].map(([x, w, y]) => fl(lem(x, 250, w, y), LINJE)).join('') + st('M88 268 V214 Q108 196 100 164 M181 268 V214 M142 212 Q138 194 146 180', LINJE, 5)
  + sh('M206 44 L212 14 Q228 22 228 46Z M172 48 L168 14 Q188 18 196 40Z', SVART) + sh('M170 78 C164 44 194 32 222 42 C250 54 282 84 284 108 C286 132 262 142 244 130 C228 120 214 120 200 118 C182 116 172 100 170 78Z', SVART)
  + fl('M250 70 C268 84 281 98 280 110 C280 126 264 134 247 126 C238 110 238 86 250 70Z', LINJE) + ci(266, 98, 4.5, INK, 0) + st('M254 116 Q264 120 272 114', INK, 6) + oga(214, 74)
  + sh('M196 30 C170 20 138 44 132 78 C126 104 118 116 112 130 C132 140 152 132 162 112 C172 94 172 74 184 62 C196 58 208 50 214 38 C208 32 202 30 196 30Z', MORK) + st('M112 130 C132 140 152 132 162 112 C172 94 172 74 184 62 C196 58 208 50 214 38 M190 44 C164 48 156 70 152 90', LINJE, 5) + st('M88 252 V262 M181 252 V262', INK, 5);
const vithast = byt(DJUR.hast, [`fill="${INK}" stroke="${INK}" stroke-width="2"`, `fill="${F.gra}" stroke="${F.gra}" stroke-width="2"`], [F.bark, VIT], [F.brun, F.stal], [F.ljus, F.rosa]) + at(5, 4, 1, st('M50 250 H84 M144 250 H178 M95 250 H122 M182 250 H202', INK, 5));

export const B = {
  rod_troja: troja(F.rod),
  gul_troja: troja(F.sol),
  gron_troja: troja(F.blad),
  rod_mossa: mossa(F.rod),
  bla_mossa: mossa(F.sjo),
  gul_bil: bil(F.sol),
  gron_bil: bil(F.blad),
  bla_boll: boll(F.sjo),
  rod_boll: boll(F.rod),
  gron_boll: boll(F.blad),
  svart_hund: at(5, 8, .98, svarthund),
  vit_hund: falt(F.is) + stor(152, 154, .92, mitt(byt(HUND, [F.tra, VIT], [F.bark, VIT]), 155, 150)),
  brun_hund: byt(HUND, [F.tra, F.bark], [F.bark, F.brun]),
  gra_katt: katt(F.gra, F.stal),
  orange_katt: katt(F.orange, VIT),
  gult_apple: stor(150, 150, 1.08, mitt(MAT.apple.replaceAll(F.rod, F.sol), 150, 158)),
  blatt_hus: golv + huset(F.sjo),
  bla_penna: penna(F.sjo),
  rod_penna: penna(F.rod),
  gron_penna: penna(F.blad),
  gul_penna: penna(F.sol),
  bla_ballong: ballong(F.sjo),
  gul_ballong: ballong(F.sol),
  svart_hast: at(5, 4, 1, svarthast),
  vit_hast: falt(F.is) + stor(150, 152, .92, mitt(vithast, 156, 146)),
};
