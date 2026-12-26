// Parts every round shares: colours, a standing figure, hands, arrows, a table.
import * as K from './figur.mjs';
const { a, b } = K.PEOPLE; const { body, head, line, shape, circ, limb, svg, INK } = K;
export const RED = '#e0503f', BLUE = '#3b8fd9', YEL = '#f6c445', WOOD = '#d9a066', GREEN = '#43b05c', LBLUE = '#bfe3f5', PINK = '#f29c9c';
export const at = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
export const two = (d, color, w = 12) => line(d, INK, w + 13) + line(d, color, w);
export const arc = (d) => line(d, INK, 6);
export const legsAt = (x, y = 206) => [[[x - 12, y], [x - 14, y + 30], [x - 18, y + 62], -10], [[x + 12, y], [x + 14, y + 30], [x + 18, y + 62], 10]];
export const stand = (x, who, face, o = {}) => body({ who, neck: [x, 152], hip: [x, 198], legs: legsAt(x), front: o.front || [], back: o.back || [] }) + head(x, 86, who, face, o);
export const down = (x, side) => [[x + side * 22, 146], [x + side * 38, 176], [x + side * 32, 206]];
// Open hand, wrist at 0,0, fingers up. thumb: -1 left, 1 right.
export const hand = (who, { thumb = -1, nails = false, sleeve = true } = {}) => {
  const f = [[-23, -62, -33, -106], [-8, -66, -11, -121], [8, -66, 12, -119], [23, -62, 34, -101]], t = [[thumb * 22, -30], [thumb * 50, -50], [thumb * 62, -74]];
  const pts = f.map((q) => `M${q[0]} ${q[1]} L${q[2]} ${q[3]}`).join(' ') + ` M${t[0]} L${t[1]} L${t[2]}`, palm = 'M-20 -58 L20 -58 L16 -22 L-16 -22 Z M0 -30 L0 6';
  return line(pts, INK, 33) + line(palm, INK, 47) + line(pts, who.skin, 19) + line(palm, who.skin, 33) +
    (nails ? f.map((q) => `<ellipse cx="${q[2]}" cy="${q[3] - 1}" rx="6" ry="8" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join('') : '') +
    (sleeve ? limb([[0, 24], [0, 60]], who.shirt, 40) : '');
};
// Closed hand gripping something at 0,0, arm down.
export const grip = (who) => limb([[0, 30], [0, 74]], who.shirt, 36) + shape('M-27 -14 Q-27 -26 -15 -26 H15 Q27 -26 27 -14 V12 Q27 30 8 30 H-8 Q-27 30 -27 12 Z', who.skin) + line('M-26 -8 H4 M-26 6 H4 M-24 19 H4', INK, 5);
export const arrow = (x, y, rot, color = BLUE, s = 1) => at(x, y, s, two('M0 34 V-34 M-22 -12 L0 -34 L22 -12', color), rot);
export const lamp = (x, y, on) => circ(x, y, 34, on ? '#ffe066' : '#c9ccd2') + shape(`M${x - 14} ${y + 34} H${x + 14} V${y + 52} H${x - 14} Z`, '#8a8f98') + (on ? arc(`M${x - 52} ${y} H${x - 62} M${x + 52} ${y} H${x + 62} M${x} ${y - 50} V${y - 60} M${x - 37} ${y - 37} L${x - 44} ${y - 44} M${x + 37} ${y - 37} L${x + 44} ${y - 44}`) : '');
export const q = (x, y, s = 1) => at(x, y, s, line('M-14 -18 Q-12 -34 4 -34 Q20 -32 18 -16 Q16 -4 2 2 V14', INK, 9) + `<circle cx="2" cy="32" r="6" fill="${INK}"/>`);
export const klocka = (x, y, r) => circ(x, y, r, '#fff') + line(`M${x} ${y} V${y - r * 0.6} M${x} ${y} L${x + r * 0.45} ${y + r * 0.15}`);
export const wave = (x, side, who, face, look = 0) => stand(x, who, face, { look, front: [down(x, -side)] }) + limb([[x + side * 22, 146], [x + side * 52, 138]], who.shirt, 18) + limb([[x + side * 52, 138], [x + side * 62, 92]], who.skin, 15) + at(x + side * 63, 92, 0.42, hand(who, { thumb: -side, sleeve: false }), side * 8);
export const bust = (who, x = 150) => limb([[x, 170], [x, 226]], who.skin, 40) + shape(`M${x - 88} 310 V262 Q${x - 86} 218 ${x - 38} 212 Q${x} 240 ${x + 38} 212 Q${x + 86} 218 ${x + 88} 262 V310 Z`, who.shirt);
export const flash = (x, y) => shape(`M${x} ${y - 24} L${x + 7} ${y - 8} L${x + 24} ${y - 8} L${x + 11} ${y + 4} L${x + 16} ${y + 22} L${x} ${y + 11} L${x - 16} ${y + 22} L${x - 11} ${y + 4} L${x - 24} ${y - 8} L${x - 7} ${y - 8} Z`, RED, 5);
export const table = shape('M14 200 H286 V222 H14 Z', WOOD) + line('M44 226 V284 M256 226 V284', INK, 12);
