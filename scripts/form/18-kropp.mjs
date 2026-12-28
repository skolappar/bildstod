// The body, part by part, and a few things for the talking board.
// One system for the body: the part in full colour, the same child around it pale. No arrows, no pointing fingers.
import * as K from './kit.mjs';
const { figur, nara, huvud, F, INK, BARN, ci, el, st, sh, fl, rr, ror, at } = K;
import { MUN, ogon, kinder, nacke, tofs, blek } from './delar.mjs';
import { profil } from './8-saker.mjs';

// A part in another size with the line as wide as everywhere else.
const stor = (x, y, s, i, r = 0) => at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w / s).toFixed(2)}"`), r);
const rak = (d, c, w) => st(d, c, w).replace('stroke-linecap="round"', 'stroke-linecap="butt"');
// A piece of an arm, a leg or a neck: outlined along the sides, open at both ends.
const stycke = (d, c, w) => rak(d, INK, w + 14) + rak(d, c, w);
const ringar = (d) => st(d, INK, 5);

// A head from the front with the hair combed back, so that the forehead and the brows are seen. In the head's own coordinates.
const ANSIKTE = 'M0 -56 C44 -56 64 -26 64 4 C64 38 38 60 0 60 C-38 60 -64 38 -64 4 C-64 -26 -44 -56 0 -56Z';
const HOGT = 'M0 -64 C46 -64 64 -30 64 4 C64 38 38 60 0 60 C-38 60 -64 38 -64 4 C-64 -30 -46 -64 0 -64Z'; // with a higher forehead
const bakat = (p, ansikte = ANSIKTE) => (tofs(p) ? sh('M-60 -8 C-97 -26 -105 26 -82 48 C-72 40 -66 20 -58 10Z M60 -8 C97 -26 105 26 82 48 C72 40 66 20 58 10Z', p.hair) : p.har === 'page' ? sh('M-66 -6 C-78 30 -74 50 -60 58 H60 C74 50 78 30 66 -6Z', p.hair) : '')
  + sh(p.har === 'krull' ? 'M-64 6 C-80 0 -80 -18 -68 -24 C-76 -42 -58 -56 -44 -52 C-42 -68 -18 -74 -8 -66 C0 -84 6 -88 10 -84 C14 -76 14 -72 18 -66 C34 -72 46 -62 46 -52 C62 -54 76 -40 68 -24 C80 -18 80 0 64 6Z' : 'M-66 6 C-74 -46 -38 -66 6 -88 C20 -68 74 -50 66 6Z', p.hair)
  + ci(-65, 14, 10, p.skin) + ci(65, 14, 10, p.skin) + sh(ansikte, p.skin);
const axlar = (p) => ror('M150 196 V232', p.skin, 34) + sh('M44 306 C44 246 84 226 122 222 Q150 246 178 222 C216 226 256 246 256 306Z', p.shirt);
const nar2 = (p, i, ansikte) => axlar(p) + at(150, 132, 1.37, bakat(p, ansikte) + i);
const pa = (i) => at(150, 132, 1.37, i);
const glad = (y = 27, w = 15) => st(`M${-w} ${y} Q0 ${y + 17} ${w} ${y}`, INK, 6.5);

// The foot from 8-saker.
const FOT = 'M92 76 V160 C92 186 54 200 52 236 Q52 268 84 268 H232 Q286 268 278 232 Q268 206 236 200 C196 190 178 180 178 150 V76Z';
const foten = (p) => sh(FOT, p.skin) + el(260, 240, 27, 26, p.skin) + el(226, 252, 16, 17, p.skin) + el(200, 254, 14, 15, p.skin) + el(177, 256, 12, 13, p.skin) + el(157, 258, 10, 11, p.skin) + st('M268 226 Q280 234 276 246', INK, 5) + rr(74, 18, 122, 70, 16, p.pants) + st('M78 62 H192', INK, 6);

// ---- cards in a row, the family of forst_sedan (15-gora)
const maten = (x, y, s = 1) => at(x, y, s, ci(0, 0, 48, '#fff', 7) + [[-17, -14], [6, -20], [-5, 4]].map(([a, b]) => ci(a, b, 12.5, F.bark, 6)).join('') + sh('M9 18 Q11 -4 27 -6 Q37 6 25 22 Q15 28 9 18Z', F.sol, 6) + [[-21, 22], [-9, 30], [1, 21]].map(([a, b]) => ci(a, b, 5.5, F.blad, 4)).join(''));
const glassen = (x, y, s = 1) => at(x, y, s, sh('M-27 -8 L-6 48 Q0 56 6 48 L27 -8Z', F.tra, 7) + st('M-17 0 L11 32 M17 0 L-11 32', INK, 4) + ci(-20, -24, 19, F.brun, 7) + ci(20, -24, 19, F.gradde, 7) + ci(0, -44, 21, F.ros, 7));
const bollen = (x, y, r) => ci(x, y, r, F.rod) + sh(`M${x - r * .9} ${y - r * .44} Q${x} ${y + r * .2} ${x + r * .9} ${y - r * .44} Q${x + r * 1.02} ${y - r * .2} ${x + r} ${y} Q${x} ${y + r * .58} ${x - r} ${y} Q${x - r * 1.02} ${y - r * .2} ${x - r * .9} ${y - r * .44}Z`, '#fff', 7);
const kort = (x, y, w, h, c, i) => rr(x, y, w, h, 16, c) + i;
const pil = (x1, x2, y, c) => ror(`M${x1} ${y} H${x2} M${x2 - 17} ${y - 17} L${x2} ${y} L${x2 - 17} ${y + 17}`, c, 9);

const isbit = (x, y, s, r, d = 24) => at(x, y, 1, sh(`M${-s / 2} ${-s / 2} L${-s / 2 + d} ${-s / 2 - d} H${s / 2 + d} V${s / 2 - d} L${s / 2} ${s / 2}Z`, F.sjo) + rr(-s / 2, -s / 2, s, s, 10, F.is) + st(`M${s / 2} ${-s / 2} L${s / 2 + d - 3} ${-s / 2 - d + 3}`, INK, 8)
  + fl(`M${-s / 2 + 6} ${-s / 2 - 4} L${-s / 2 + d + 2} ${-s / 2 - d + 4} H${s / 2 + d - 10} L${s / 2 - 2} ${-s / 2 - 4}Z`, '#fff') + st(`M${-s / 2 + 18} ${s * .08} V${-s / 2 + 18} H${s * .02}`, '#fff', 9) + st(`M${s * .3} ${s * .1} L${s * .1} ${s * .3}`, '#fff', 6), r);

// a tuft of pine needles
const tott = (x, y, k = 1) => at(x, y, 1, sh(`M${-52 * k} ${12 * k} L${-54 * k} ${-8 * k} L${-38 * k} ${-8 * k} L${-38 * k} ${-26 * k} L${-20 * k} ${-20 * k} L${-12 * k} ${-38 * k} L0 ${-26 * k} L${12 * k} ${-38 * k} L${20 * k} ${-20 * k} L${38 * k} ${-26 * k} L${38 * k} ${-8 * k} L${54 * k} ${-8 * k} L${52 * k} ${12 * k} Q0 ${36 * k} ${-52 * k} ${12 * k}Z`, F.tall, 7));

const alla = {
  // ---- the body
  huvud: (p) => blek(figur(p, { huvud: [150, 114], hs: 1.2, hals: [150, 190], hoft: [150, 232] })) + huvud(150, 114, p, 'glad', { s: 1.2 }),
  hals: (p) => blek(sh('M30 306 C30 252 70 232 112 224 H188 C230 232 270 252 270 306Z', p.shirt)) + stycke('M150 136 V226', p.skin, 58) + sh('M114 222 Q150 262 186 222', p.skin) + fl('M121 216 H179 V226 Q150 246 121 226Z', p.skin) + blek(huvud(150, 96, p, 'glad', { s: 1.08 })),
  nacke: (p) => blek(sh('M30 306 C30 252 70 232 112 222 H188 C230 232 270 252 270 306Z', p.shirt)) + stycke('M150 130 V224', p.skin, 72) + sh('M107 222 Q150 246 193 222', p.skin) + fl('M114 214 H186 V223 Q150 236 114 223Z', p.skin) + blek(nacke(150, 98, p, 1.08)),
  axel: (p) => blek(sh('M24 306 C24 226 40 196 84 188 L122 178 H178 L216 188 C260 196 276 226 276 306Z', p.skin) + st('M62 306 V262 M238 306 V262', INK, 7) + sh('M66 306 V262 C84 236 88 214 90 186 L112 180 Q116 222 150 222 Q184 222 188 180 L210 186 C212 214 216 236 234 262 V306Z', p.shirt))
    + fl('M208 186 L216 188 C260 196 274 222 276 272 Q256 282 236 268 C218 240 210 214 208 186Z', p.skin) + st('M212 187 C258 194 274 222 276 270', INK, 8) + blek(ror('M150 168 V188', p.skin, 34) + huvud(150, 98, p, 'glad', { s: 1.08 })),
  armbage: (p) => at(-6, 0, 1, blek(ror('M112 150 V182', p.skin, 28) + sh('M34 306 C30 250 34 198 60 186 L92 176 Q112 192 132 176 L158 188 C172 206 166 250 162 306Z', p.shirt) + huvud(tofs(p) ? 114 : 100, 98, p, 'glad', { s: tofs(p) ? .92 : 1, blick: 7 })
      + ror('M146 204 L206 256 L250 170', p.skin, 34) + ror('M144 202 L156 212.400', p.shirt, 38) + at(250, 176, .74, K.oppenhand(p, -1, false), 12))
    + fl('M193 222 L170 252 Q200 292 226 272 L246 228 L212 212 L204 230Z', p.skin) + st('M168.500 249.700 L188 267 Q212 288 227 262 L244 228 M194 220.500 L200 226 Q204 229 206 224 L213 210', INK, 8)),
  handled: (p) => blek(sh('M112 196 C112 230 96 250 96 306 H204 C204 250 188 230 188 196Z', p.skin) + at(150, 182, 1.42, K.oppenhand(p, -1, false)))
    + fl('M118 184 Q150 172 182 184 C182 206 186 222 193 240 Q150 256 107 240 C114 222 118 206 118 184Z', p.skin) + st('M114 184 C114 206 111 222 104 240 M186 184 C186 206 189 222 196 240', INK, 8) + ringar('M136 200 Q150 206 164 200 M140 214 Q150 218 160 214'),
  finger: (p) => blek(ror('M172 262 V330', p.shirt, 84) + sh('M94 176 V226 Q96 272 140 274 H204 Q252 272 256 226 V176Z', p.skin) + rr(218, 140, 40, 78, 20, p.skin) + rr(182, 128, 42, 88, 21, p.skin) + rr(144, 122, 44, 92, 22, p.skin))
    + sh('M92 206 C96 184 88 170 90 150 C91 136 96 130 94 112 C90 96 91 80 92 58 C92 8 150 8 150 58 C151 80 152 96 148 112 C146 130 151 136 152 150 C152 170 148 184 148 206', p.skin) + fl('M95 194 L145 194 V206 Q121 218 95 206Z', p.skin) + ringar('M112 92 H132 M112 146 H132') + blek(ror('M112 238 L184 220', p.skin, 28)),
  nagel: (p) => blek(sh('M76 306 V130 Q76 22 150 22 Q224 22 224 130 V306Z', p.skin) + st('M116 254 Q150 266 184 254 M124 272 Q150 280 176 272', INK, 6)) + sh('M100 124 Q100 48 150 48 Q200 48 200 124 V170 Q200 212 150 212 Q100 212 100 170Z', F.ros) + sh('M100 116 Q100 48 150 48 Q200 48 200 116 Q150 82 100 116Z', '#fff', 7) + st('M122 176 V138', F.rosa, 11),
  ben: (p) => blek(figur(p, { hs: .62, huvud: [150, 58], hals: [150, 98], hoft: [150, 122], vb: null, hb: null, v: [[92, 134], [80, 160]], h: [[208, 134], [220, 160]] }))
    + ror('M121 172 V256 M179 172 V256', p.skin, 34) + ringar('M112 204 Q121 213 130 204 M170 204 Q179 213 188 204')
    + blek([[121, -1], [179, 1]].map(([x, d]) => sh(`M${x - 27 * d} 284 V264 Q${x - 27 * d} 250 ${x - 14 * d} 250 H${x + 16 * d} Q${x + 48 * d} 254 ${x + 48 * d} 284Z`, F.rav)).join('') + sh('M107 132 Q150 146 193 132 L210 180 Q180 189 154 182 L150 166 L146 182 Q120 189 90 180Z', p.pants)),
  fotled: (p) => blek(foten(p)) + fl('M92 128 Q135 114 178 128 V150 C178 166 184 177 198 187 Q150 224 72 197 C85 184 92 174 92 160Z', p.skin) + st('M92 128 V160 C92 174 85 184 72 197 M178 128 V150 C178 166 184 177 198 187', INK, 8) + st('M122 170 Q138 154 154 170', INK, 6),
  hal: (p) => { const i = (q) => at(0, 0, 1, q, 0); return i(blek(foten(p)) + fl('M75 194 C62 205 52 218 52 236 Q52 268 84 268 H122 Q134 226 75 194Z', p.skin) + st('M75 194 C62 205 52 218 52 236 Q52 268 84 268 H122', INK, 8)); },
  ta: (p) => blek(sh('M104 -8 V96 C100 130 74 160 72 206 Q84 244 150 244 Q222 240 226 200 C222 160 196 130 196 96 V-8Z', p.skin) + rr(84, -20, 132, 60, 16, p.pants) + [[150, 236, 19, 25], [182, 228, 17, 23], [210, 216, 15, 20], [232, 200, 13, 17]].map(([x, y, a, b]) => el(x, y, a, b, p.skin) + el(x, y + b * .35, a * .42, b * .32, '#fff', 5)).join(''))
    + sh('M72 186 C44 206 44 284 92 284 C140 284 138 214 122 190', p.skin) + fl('M75 176 Q100 168 119 182 L122 206 H72Z', p.skin) + sh('M73 254 Q73 236 92 236 Q111 236 111 254 V260 Q110 274 92 274 Q74 274 73 260Z', F.gradde, 6),
  tunga: (p) => blek(nara(p, 'ingen') + at(150, 130, 1.37, ogon(0, -4) + kinder()) + sh('M104 152 Q150 162 196 152 Q196 200 150 200 Q104 200 104 152Z', MUN)) + sh('M120 176 Q150 164 180 176 V212 Q180 246 150 246 Q120 246 120 212Z', F.ros) + st('M150 184 V214', INK, 6),
  lappar: (p) => blek(nara(p, 'ingen') + at(150, 130, 1.37, ogon(0, -6) + kinder(0, -6))) + sh('M112 174 Q133 155 143 159 Q150 163 157 159 Q167 155 188 174 Q172 197 150 197 Q128 197 112 174Z', F.ros, 6) + st('M117 174 Q134 172 150 177 Q166 172 183 174', INK, 5),
  kind: (p) => blek(nara(p, 'ingen') + at(150, 130, 1.37, ogon(0, -8) + glad(24, 12))) + [101, 199].map((x) => ci(x, 164, 25, F.ros, 0)).join(''),
  panna: (p) => blek(nar2(p, ogon(0, 17) + kinder(0, 11) + glad(36, 13), HOGT)) + pa(fl('M0 -60 C42 -60 60 -30 60 -4 Q0 10 -60 -4 C-60 -30 -42 -60 0 -60Z', p.skin) + st('M-63 -4 C-62 -36 -42 -64 0 -64 C42 -64 62 -36 63 -4', INK, 5.8)),
  ogonbryn: (p) => blek(nar2(p, ogon(0, 10) + kinder(0, 6) + glad(31, 13))) + [-1, 1].map((d) => ror(`M${150 + 19 * d} 116 Q${150 + 38 * d} 96 ${150 + 60 * d} 114`, p.hair, 10)).join(''),
  haka: (p) => blek(profil(p, { haka: true })) + fl('M203 190 C224 194 226 228 200 236 C190 239 178 239.500 168 239 Q160 202 203 190Z', p.skin) + st('M203 190 C224 194 226 228 200 236 C190 239 178 239.500 168 239', INK, 8),
  hud: (p) => { const q = { ...p, shirt: p.skin }, i = figur(q, { hs: .96, huvud: [150, 88], hals: [150, 148], hoft: [150, 212], v: [[88, 188], [54, 160]], h: [[212, 188], [246, 160]], bar: true, pa: sh('M106 204 Q150 214 194 204 L197 238 Q172 244 152 238 H148 Q128 244 103 238Z', p.pants) + st('M145 188 Q150 193 155 188', INK, 6) });
    return i.replace(/<path [^>]*>/g, (m) => (m.includes(`fill="${p.hair}"`) || m.includes(`fill="${p.pants}"`) ? blek(m) : m)); },   // all of the skin in colour: the hair and the shorts are pale
  lunga: (p) => blek(ror('M150 128 V160', p.skin, 34) + sh('M26 306 C22 214 36 170 90 160 L126 152 Q150 166 174 152 L210 160 C264 170 278 214 274 306Z', p.shirt) + huvud(150, 78, p, 'lugn', { s: .8 }))
    + ror('M150 166 V206 M150 200 L122 220 M150 200 L178 220', F.is, 9) + sh('M132 210 C122 178 102 176 88 204 C72 234 64 262 72 280 Q80 292 112 282 Q134 276 134 256Z M168 210 C178 178 198 176 212 204 C228 234 236 262 228 280 Q220 292 188 282 Q166 276 166 256Z', F.ros),

  // ---- things
  medicin: at(-10, 0, 1, rr(74, 60, 82, 60, 6, F.orange) + sh('M74 104 C74 122 30 122 30 160 V256 Q30 282 56 282 H174 Q200 282 200 256 V160 C200 122 156 122 156 104Z', F.orange) + rr(60, 18, 110, 54, 12, '#fff') + st('M84 34 V56 M106 34 V56 M126 34 V56 M146 34 V56', INK, 5) + rr(30, 158, 170, 88, 0, '#fff')
    + at(115, 202, 1, rr(-46, -20, 92, 40, 20, F.rod, 7) + sh('M0 -20 H26 Q46 -20 46 0 Q46 20 26 20 H0Z', '#fff', 7), -24)) + at(245, 218, 1, ror('M0 -30 V-138', F.stal, 10) + el(0, 14, 34, 46, F.stal) + el(0, 18, 21, 31, F.rod, 6) + st('M-8 8 Q-8 0 -2 -4', '#fff', 6), 8), // a spoon of syrup beside the bottle
  forband: (p) => at(134, 186, 1, sh('M-36 0 C-38 40 -46 70 -46 150 H46 C46 70 38 40 36 0Z', p.skin) + stor(0, -4, 1.36, K.oppenhand(p, -1, false)) + sh('M-45 -72 Q0 -60 46 -76 L47 -26 C44 -4 40 8 42 24 L48 72 Q0 88 -48 72 L-42 24 C-40 6 -38 -8 -52 -30Z', '#fff')
    + st('M-47 -44 L45 -62 M-46 -24 L44 -40 M-40 4 L41 -16 M-42 28 L41 8 M-45 50 L44 30 M-46 70 L46 52', F.gra, 5) + sh('M36 40 C62 34 74 48 100 40 L104 66 C78 76 62 60 38 68Z', '#fff', 7), 16),
  juice: ror('M168 120 L190 34 L228 22', F.rod, 8) + sh('M74 84 H214 L196 282 H92Z', '#fff') + fl('M81.500 122 Q112 112 144 122 T206.500 122 L192 278 H96Z', F.orange) + st('M81 122 Q112 112 144 122 T207 122', INK, 6) + st('M108 150 L114 232', F.sol, 11) + stor(82, 84, 1, ci(0, 0, 50, F.orange) + ci(0, 0, 37, F.gradde, 0) + [0, 60, 120, 180, 240, 300].map((r) => at(0, 0, 1, fl('M0 -5 L-14 -28 Q0 -37 14 -28Z', F.orange), r)).join('')),
  is: sh('M20 262 C20 236 60 240 82 244 H226 C262 236 286 246 280 266 C276 286 214 284 150 284 C84 284 22 286 20 262Z', F.sjo, 7) + isbit(80, 212, 92, 0) + isbit(196, 210, 92, 0) + isbit(140, 104, 92, -8),
  tall: st('M30 284 H270', INK, 8) + sh('M126 284 C134 240 132 180 136 96 H164 C166 180 166 240 174 284Z', F.tra) + ror('M140 196 L108 182 M160 222 L190 208', F.tra, 6) + st('M146 262 V244 M158 238 V222 M146 214 V198 M156 184 V168', F.brun, 6)
    + fl('M108 70 H192 L210 124 H90Z', F.tall) + [[88, 122, .84], [212, 122, .84], [150, 128, .8], [108, 84, .88], [192, 84, .88], [150, 48, .95]].map(([x, y, k]) => tott(x, y, k)).join('') + at(230, 252, 1, sh('M0 -36 C26 -26 32 8 16 26 Q0 36 -16 26 C-32 8 -26 -26 0 -36Z', F.bark, 7) + st('M-15 -14 Q-7 -4 0 -14 Q7 -4 15 -14 M-22 4 Q-11 15 0 4 Q11 15 22 4 M-10 20 Q0 29 10 20', INK, 5), 28),
  horselkapor: (p) => at(0, 14, 1, nara(tofs(p) ? { ...p, har: 'lugg' } : p, 'lugn', { s: 1.08 })) + st('M66 142 C54 -10 246 -10 234 142', INK, 27) + st('M66 142 C54 -10 246 -10 234 142', F.natt, 13) + [66, 234].map((x) => rr(x - 29, 104, 58, 88, 27, F.rod) + rr(x + (x < 150 ? 18 : -34), 112, 16, 72, 8, F.natt, 7)).join(''),

  // ---- now, next, before
  nu: blek(kort(8, 98, 84, 118, F.is, maten(50, 157, .66)) + kort(208, 98, 84, 118, F.gradde, glassen(250, 160, .8))) + kort(70, 44, 160, 226, F.sol, bollen(150, 157, 45)),
  sedan: blek(kort(8, 92, 92, 130, F.is, maten(54, 157, .74))) + kort(150, 44, 142, 226, F.gradde, glassen(221, 162, 1.15)) + pil(108, 140, 157, F.tall),
  fore: kort(8, 44, 142, 226, F.is, maten(79, 157, .98)) + blek(kort(200, 92, 92, 130, F.gradde, glassen(246, 160, .92)) + pil(160, 190, 157, F.tall)),
};

// Each picture inside its surface: [dx, dy, scale]
const plats = { hals: [0, 7], nacke: [0, 6], axel: [0, 6], handled: [0, 7], panna: [0, 2], ogonbryn: [0, 2], ben: [0, 5], hud: [0, 7], nu: [0, 0, .98], sedan: [0, 0, .98], fore: [0, 0, .98] };
export const B = Object.fromEntries(Object.entries(alla).map(([id, b]) => { const [x, y, s = 1] = plats[id] || [0, 0], i = (v) => (plats[id] ? at(x + 150 * (1 - s), y + 150 * (1 - s), s, v) : v); return [id, typeof b === 'function' ? (p) => i(b(p)) : i(b)]; }));
B.hud.p = BARN.nils; // dark hair turned pale looks like the grey hair of an old person
