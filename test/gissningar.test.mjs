import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { gissningar } from '../gissningar.js';

const katalog = new Map(['hund', 'katt', 'bil', 'sol'].map((id) => [id, { id, namn: id }]));
const v = (id) => createHash('sha256').update('<svg>' + id).digest('hex').slice(0, 10);
const ny = () => { const db = new DatabaseSync(':memory:'); return { db, g: gissningar({ db, katalog, svg: (id) => '<svg>' + id }) }; };
const s = (id, valt, val = ['hund', 'katt', 'bil'], mer = {}) => ({ id, v: v(id), val, valt, niva: 2, ...mer });

test('counts what was shown and chosen, and shows what a picture is taken for', () => {
  const { g } = ny();
  for (let i = 0; i < 4; i++) g.spara({ svar: [s('hund', 'hund')] });
  assert.equal(g.resultat().bilder.length, 0); // too few to say anything
  g.spara({ svar: [s('hund', 'katt')] });
  const [b] = g.resultat().bilder;
  assert.deepEqual([b.id, b.visad, b.ratt, b.andel], ['hund', 5, 4, 0.8]);
  assert.deepEqual(b.forvaxlas, [{ id: 'katt', namn: 'katt', valdes: 1, visades: 5 }]);
});
test('leaves out answers that do not fit', () => {
  const { g } = ny();
  const fel = [s('hund', 'sol'), s('hund', 'katt', ['katt', 'bil', 'sol']), s('hund', 'hund', ['hund', 'hund', 'bil']), s('hund', 'hund', undefined, { v: 'gammal' }), s('hund', 'hund', undefined, { niva: 9 }), s('hund', 'hund', ['hund', 'katt', '<b>']), null, 'x', { id: 'okand' }];
  assert.equal(g.spara({ svar: fel }).antal, 0);
  assert.equal(g.spara({ svar: [s('hund', 'hund'), s('hund', 'hund')] }).antal, 1); // the first answer about a picture
  assert.throws(() => g.spara({}), /saknas/);
});
test('keeps sums only', () => { const { db, g } = ny(); g.spara({ svar: [s('hund', 'hund')] }); assert.deepEqual(db.prepare("select name from pragma_table_info('gissningar')").all().map((r) => r.name), ['bild', 'version', 'niva', 'val', 'visad', 'vald']); });
