import * as K from './figur.mjs'; import { mkdirSync, writeFileSync } from 'node:fs';
const { a, b } = K.PEOPLE; const { body, head, line, shape, circ, limb, kryss, bock, svg, INK } = K;
const klocka = (x, y, r) => circ(x, y, r, '#fff') + line(`M${x} ${y} L${x} ${y - r * 0.6} M${x} ${y} L${x + r * 0.45} ${y + r * 0.15}`);
const B = {
  nej: body({ who: a, neck: [130, 150], hip: [130, 196], legs: [[[118, 205], [116, 235], [112, 268], -10], [[142, 205], [144, 235], [148, 268], 10]], front: [[[106, 142], [84, 172], [96, 204]], [[154, 142], [176, 172], [164, 204]]] }) +
    head(130, 84, a, 'bestamd') + line('M66 58 Q52 82 66 108 M194 58 Q208 82 194 108') + kryss(248, 84, 24),
  uttrakad: body({ who: b, neck: [150, 170], hip: [150, 215], front: [] }) + limb([[196, 176], [214, 214], [196, 216]], b.shirt, 18) + head(142, 108, b, 'trott', { tilt: 14 }) +
    limb([[104, 172], [92, 214]], b.shirt, 18) + limb([[92, 214], [104, 150]], b.skin, 15) + circ(106, 142, 13, b.skin) + shape('M30 222 H270 V244 H30 Z', '#d9a066') + line('M56 246 V284 M244 246 V284', INK, 12),
  krypa: body({ who: a, neck: [186, 168], hip: [104, 172], w: 44, back: [], legs: [[[98, 180], [122, 246], [80, 252], -8]] }) +
    limb([[100, 180], [88, 248], [44, 252]], a.pants, 22) + limb([[44, 252], [40, 244]], '#e0503f', 17) + limb([[180, 176], [168, 246]], a.shirt, 18) + circ(170, 252, 11, a.skin) + limb([[192, 172], [214, 212], [222, 244]], a.shirt, 18) + circ(224, 252, 11, a.skin) +
    head(226, 116, a, 'glad', { look: 10 }) + line('M20 270 H280'),
  peka: body({ who: b, neck: [96, 152], hip: [96, 198], legs: [[[86, 206], [84, 236], [80, 268], -10], [[108, 206], [110, 236], [114, 268], 10]], back: [[[76, 146], [60, 176], [66, 206]]] }) + head(96, 86, b, 'glad', { look: 12 }) +
    limb([[116, 146], [180, 136]], b.shirt, 18) + limb([[160, 139], [184, 135]], b.skin, 15) + circ(190, 134, 13, b.skin) + limb([[196, 131], [216, 128]], b.skin, 7) + circ(258, 122, 28, '#e0503f') + line('M234 112 Q258 128 282 112', '#fff', 5),
  klar: body({ who: a, neck: [112, 158], hip: [112, 202], legs: [[[100, 210], [98, 238], [94, 270], -10], [[124, 210], [126, 238], [130, 270], 10]], front: [[[88, 150], [56, 126], [44, 86]], [[136, 150], [168, 126], [180, 86]]] }) + head(112, 92, a, 'glad') + bock(240, 170, 1.15),
  tugga: head(128, 134, b, 'neutral', { s: 2.05 }).replace(/<path d="M-9 20[^>]*>/, '') + `<ellipse cx="82" cy="172" rx="25" ry="21" fill="${b.skin}" stroke="${INK}" stroke-width="7"/>` + line('M112 186 Q132 194 150 186', INK, 9) + line('M34 214 Q48 236 72 244 M228 176 Q222 214 196 234') +
    shape('M222 254 L222 214 Q214 206 220 196 Q228 202 234 194 Q242 200 248 192 Q258 176 276 188 Q288 200 278 214 L278 254 Z', '#e9b872'),
  hjalpa: body({ who: b, neck: [214, 186], hip: [226, 226], legs: [[[222, 236], [184, 222], [170, 262], -12], [[232, 240], [206, 246], [196, 270], -12]] }) + head(212, 128, b, 'neutral', { look: -10 }) +
    body({ who: a, neck: [84, 142], hip: [70, 190], legs: [[[60, 198], [46, 230], [40, 266], 10], [[78, 198], [94, 230], [92, 266], 12]], back: [[[66, 140], [46, 168], [44, 196]]] }) + head(94, 76, a, 'glad', { look: 10 }) +
    limb([[102, 136], [146, 164]], a.shirt, 18) + limb([[198, 184], [158, 172]], b.shirt, 18) + circ(152, 169, 13, a.skin) + line('M14 284 H286'),
  vanta: shape('M40 206 H190 V224 H40 Z', '#d9a066') + line('M58 226 V276 M172 226 V276', INK, 12) + body({ who: a, neck: [112, 146], hip: [112, 188], legs: [[[100, 198], [98, 214], [98, 262], -10], [[126, 198], [128, 214], [128, 262], 10]], front: [[[88, 140], [78, 172], [100, 188]], [[136, 140], [146, 172], [124, 188]]] }) + head(112, 82, a, 'neutral', { look: 10 }) + klocka(238, 74, 40),
  ont: body({ who: b, neck: [150, 154], hip: [150, 200], w: 52, legs: [[[136, 210], [134, 238], [128, 270], -10], [[164, 210], [166, 238], [172, 270], 10]], front: [[[122, 148], [94, 180], [138, 190]], [[178, 148], [206, 180], [162, 190]]] }) + head(150, 86, b, 'ont') + line('M54 168 L70 178 L56 188 L74 198 M246 168 L230 178 L244 188 L226 198', '#e0503f', 9),
  sitt_ner: line('M62 120 V276', INK, 26) + line('M62 120 V276', '#d9a066', 13) + shape('M56 204 H172 V222 H56 Z', '#d9a066') + line('M162 226 V276', INK, 12) + body({ who: b, neck: [112, 146], hip: [108, 184], legs: [[[112, 192], [178, 194], [180, 262], 12]] }) + head(116, 82, b, 'glad', { look: 10 }) + limb([[112, 146], [130, 174], [160, 178]], b.shirt, 18) + circ(162, 178, 11, b.skin) +
    line('M250 84 V170 M228 148 L250 172 L272 148', INK, 26) + line('M250 84 V170 M228 148 L250 172 L272 148', '#3b8fd9', 12),
};
// node scripts/figur/prov.mjs [mapp] – skriver de tio provbilderna (standard: prov/ bredvid filen, inte i biblioteket)
const ut = process.argv[2] || new URL('./prov', import.meta.url).pathname;
mkdirSync(ut, { recursive: true });
for (const [k, v] of Object.entries(B)) writeFileSync(`${ut}/${k}.svg`, svg(v));
