// A fixed figure with joints: every picture sets the pose, never the anatomy.
export const INK = '#2b2a33', W = 7;
const P = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
export const limb = (pts, color, w = 20) =>
  `<path d="${P(pts)}" fill="none" stroke="${INK}" stroke-width="${w + 2 * W}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${P(pts)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const line = (d, color = INK, w = W) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const shape = (d, fill, w = W) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const circ = (x, y, r, fill, w = W) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`;
export const PEOPLE = {
  a: { skin: '#f2c39b', hair: '#5b3a29', shirt: '#3b8fd9', pants: '#4a5a78' },
  b: { skin: '#a86b43', hair: '#2b2a33', shirt: '#f2a93b', pants: '#3f7d58' },
};
const FACE = {
  neutral: (l) => dot(-15 + l, 2) + dot(15 + l, 2) + line(`M${-9 + l} 20 Q${l} 24 ${9 + l} 20`),
  glad: (l) => dot(-15 + l, 0) + dot(15 + l, 0) + line(`M${-15 + l} 15 Q${l} 33 ${15 + l} 15`),
  ledsen: (l) => dot(-15 + l, 4) + dot(15 + l, 4) + line(`M${-12 + l} 26 Q${l} 14 ${12 + l} 26`) + line(`M${-24 + l} -8 L${-10 + l} -14 M${24 + l} -8 L${10 + l} -14`, INK, 5),
  ont: (l) => line(`M${-22 + l} -4 L${-9 + l} 2 L${-22 + l} 8 M${22 + l} -4 L${9 + l} 2 L${22 + l} 8`, INK, 5) + line(`M${-13 + l} 26 Q${-6 + l} 17 ${l} 24 T${13 + l} 23`, INK, 6),
  trott: (l) => line(`M${-23 + l} 2 L${-8 + l} 2 M${8 + l} 2 L${23 + l} 2`, INK, 6) + dot(-14 + l, 7, 4.5) + dot(16 + l, 7, 4.5) + line(`M${-9 + l} 24 L${10 + l} 24`),
  arg: (l) => dot(-15 + l, 5) + dot(15 + l, 5) + line(`M${-28 + l} -13 L${-8 + l} -3 M${28 + l} -13 L${8 + l} -3`, INK, 6) + line(`M${-12 + l} 28 Q${l} 14 ${12 + l} 28`),
  forvanad: (l) => dot(-15 + l, 0, 7) + dot(15 + l, 0, 7) + `<ellipse cx="${l}" cy="23" rx="7" ry="9" fill="${INK}"/>`,
  blund: (l) => line(`M${-23 + l} 0 Q${-15 + l} 8 ${-7 + l} 0 M${7 + l} 0 Q${15 + l} 8 ${23 + l} 0`, INK, 6) + line(`M${-12 + l} 16 Q${l} 28 ${12 + l} 16`),
  nervos: (l) => dot(-15 + l, 2) + dot(15 + l, 2) + line(`M${-24 + l} -8 L${-10 + l} -14 M${24 + l} -8 L${10 + l} -14`, INK, 5) + line(`M${-15 + l} 22 L${-7 + l} 16 L${l} 24 L${7 + l} 16 L${15 + l} 22`, INK, 6),
  ropar: (l) => dot(-15 + l, -2) + dot(15 + l, -2) + `<ellipse cx="${l}" cy="21" rx="13" ry="14" fill="#7a2e2e" stroke="${INK}" stroke-width="5"/>`,
  bestamd: (l) => dot(-15 + l, 4) + dot(15 + l, 4) + line(`M${-26 + l} -12 L${-9 + l} -6 M${26 + l} -12 L${9 + l} -6`, INK, 6) + line(`M${-11 + l} 24 L${11 + l} 24`),
};
const dot = (x, y, r = 5.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
// look: -12 … 12 turns the face left/right; tilt in degrees.
export function head(x, y, who, face = 'neutral', { look = 0, tilt = 0, s = 1 } = {}) {
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})">` +
    circ(-41 + look * 0.4, 6, 8, who.skin) + circ(41 + look * 0.4, 6, 8, who.skin) + circ(0, 0, 42, who.skin) +
    shape('M-42 -2 C-44 -36 -20 -48 0 -48 C22 -48 45 -36 42 -2 C32 -8 30 -18 22 -22 C6 -14 -22 -14 -30 -20 C-34 -14 -36 -6 -42 -2 Z', who.hair) +
    FACE[face](look) + `</g>`;
}
// Joints: neck, hip, armL/armR = [shoulder, elbow, hand], legL/legR = [hip, knee, foot]
export function body({ neck, hip, back = [], front = [], legs = [], who, w = 46 }) {
  const arm = (a) => limb(a, who.shirt, 18) + limb([mid(a[1], a[2], 0.55), a[2]], who.skin, 15) + circ(a[2][0], a[2][1], 11, who.skin);
  const leg = (l) => limb(l, who.pants, 22) + limb([l[2], [l[2][0] + (l[3] ?? 10), l[2][1]]], '#e0503f', 17);
  return back.map(arm).join('') + legs.map(leg).join('') + limb([neck, hip], who.shirt, w) +
    front.map(arm).join('');
}
const mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const kryss = (x, y, r) => line(`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`, INK, 26) + line(`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`, '#e0503f', 13);
export const bock = (x, y, k = 1) => { const d = `M${x - 28 * k} ${y} L${x - 8 * k} ${y + 22 * k} L${x + 32 * k} ${y - 26 * k}`; return line(d, INK, 28) + line(d, '#43b05c', 15); };
export const svg = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${inner}</svg>`;
