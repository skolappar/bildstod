import test from 'node:test';
import assert from 'node:assert/strict';
import { ritaPng } from '../png.js';

const matt = (b) => { assert.equal(b.toString('latin1', 1, 4), 'PNG'); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

test('pictures and share images are drawn when asked for, one at a time', async () => {
  const [a, b, igen, og] = await Promise.all([ritaPng('bild', 'cykel'), ritaPng('bild', 'glass'), ritaPng('bild', 'cykel'), ritaPng('og', 'morgonrutin')]);
  assert.deepEqual(matt(a), [600, 600]);
  assert.deepEqual(matt(og), [1200, 630]);
  assert.equal(a, igen); // asked for twice, drawn once
  assert.notDeepEqual(a, b);
});

test('a picture that cannot be drawn is an error, and the next one is drawn', async () => {
  await assert.rejects(ritaPng('bild', 'finns_inte_har'));
  assert.deepEqual(matt(await ritaPng('bild', 'glass')), [600, 600]);
});

test('too many at once are turned away', async () => {
  const alla = await Promise.allSettled(Array.from({ length: 70 }, (_, i) => ritaPng('bild', `finns_inte_${i}`)));
  assert.equal(alla.filter((r) => r.reason.status === 503).length, 9);
});
