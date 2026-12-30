import test from 'node:test';
import assert from 'node:assert/strict';
import { inflateSync } from 'node:zlib';
import { png8 } from '../scripts/png8.mjs';

// Reads the picture back: palette, rows, colours.
const las = (b) => {
  const d = {};
  for (let i = 8; i < b.length;) { const n = b.readUInt32BE(i); d[b.toString('latin1', i + 4, i + 8)] = b.subarray(i + 8, i + 8 + n); i += 12 + n; }
  const w = d.IHDR.readUInt32BE(0), h = d.IHDR.readUInt32BE(4), r = inflateSync(d.IDAT), ut = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = r[y * (w + 1) + 1 + x] * 3; ut.push([d.PLTE[k], d.PLTE[k + 1], d.PLTE[k + 2]]); }
  return { w, h, ut, farger: d.PLTE.length / 3 };
};

test('a picture in few colours comes back exactly', () => {
  const px = [[255, 0, 0], [255, 0, 0], [0, 128, 7], [0, 0, 0], [255, 255, 255], [0, 128, 7]];
  const { w, h, ut, farger } = las(png8(Buffer.from(px.flatMap((c) => [...c, 255])), 3, 2));
  assert.deepEqual([w, h, farger], [3, 2, 4]);
  assert.deepEqual(ut, px);
});

test('more than 256 shades: the rare ones get a near one, the common ones stay', () => {
  const px = Array.from({ length: 40 * 40 }, (_, i) => (i < 800 ? [10, 20, 30] : [i % 256, i % 256, Math.floor(i / 256) * 3]));
  const { ut, farger } = las(png8(Buffer.from(px.flatMap((c) => [...c, 255])), 40, 40));
  assert.equal(farger, 256);
  px.forEach((c, i) => c.forEach((v, k) => assert.ok(Math.abs(v - ut[i][k]) <= (i < 800 ? 0 : 20), `${i}: ${c} ${ut[i]}`)));
});
