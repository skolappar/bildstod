// Every picture is a well-formed drawing. A browser forgives an attribute written twice; the PNG renderer
// of the build does not, and one such picture stops the whole build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../public/bilder/', import.meta.url);

test('no tag of a picture has the same attribute twice', () => {
  const bad = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.svg'))) {
    for (const [tag] of readFileSync(new URL(f, dir), 'utf8').matchAll(/<[a-z][^>]*>/gi)) {
      const names = [...tag.matchAll(/\s([a-z][\w:-]*)="[^"]*"/gi)].map((m) => m[1]);
      if (new Set(names).size !== names.length) { bad.push(f); break; }
    }
  }
  assert.deepEqual(bad, []);
});
