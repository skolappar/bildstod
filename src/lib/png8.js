// A drawn picture as a PNG with a palette. Our pictures are flat surfaces in few colours, so a palette holds them
// in 40 % of the bytes. Edges give some of them more than 256 shades: the rarest get the nearest kept one.
import { crc32, deflateSync } from 'node:zlib';

const del = (typ, data) => {
  const b = Buffer.alloc(12 + data.length);
  b.writeUInt32BE(data.length, 0);
  b.write(typ, 4, 'latin1');
  data.copy(b, 8);
  b.writeUInt32BE(crc32(b.subarray(4, 8 + data.length)), 8 + data.length);
  return b;
};

/** `pixels`: opaque RGBA, four bytes a pixel. */
export function png8(pixels, bredd, hojd) {
  const p = new Uint32Array(pixels.buffer.slice(pixels.byteOffset, pixels.byteOffset + bredd * hojd * 4));
  const antal = new Map();
  for (let i = 0; i < p.length;) { // counted a run at a time: a surface is one lookup, not a thousand
    const v = p[i]; let j = i + 1;
    while (j < p.length && p[j] === v) j++;
    antal.set(v, (antal.get(v) || 0) + j - i);
    i = j;
  }
  const palett = [...antal].sort((a, b) => b[1] - a[1]).slice(0, 256).map(([v]) => v);
  const plats = new Map(palett.map((v, i) => [v, i]));
  const rgb = (v) => [v & 255, (v >> 8) & 255, (v >> 16) & 255]; // little-endian, as every machine we build on
  const kanaler = palett.map(rgb);
  for (const v of antal.keys()) {
    if (plats.has(v)) continue;
    const [r, g, b] = rgb(v);
    let bast = 0, narmast = Infinity;
    for (let i = 0; i < kanaler.length; i++) {
      const [R, G, B] = kanaler[i], d = (r - R) ** 2 + (g - G) ** 2 + (b - B) ** 2;
      if (d < narmast) { narmast = d; bast = i; }
    }
    plats.set(v, bast);
  }
  const rader = Buffer.alloc((bredd + 1) * hojd); // each row begins with 0: no filter
  let forra = -1, nr = 0;
  for (let y = 0, k = 0; y < hojd; y++) {
    for (let x = 0, o = y * (bredd + 1) + 1; x < bredd; x++, k++, o++) {
      if (p[k] !== forra) { forra = p[k]; nr = plats.get(forra); }
      rader[o] = nr;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(bredd, 0); ihdr.writeUInt32BE(hojd, 4); ihdr[8] = 8; ihdr[9] = 3;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), del('IHDR', ihdr), del('PLTE', Buffer.from(kanaler.flat())),
    del('IDAT', deflateSync(rader, { level: 7 })), del('IEND', Buffer.alloc(0)),
  ]);
}
