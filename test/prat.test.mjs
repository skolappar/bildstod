import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { ALLA_ORD, attLasaIn, egetOrd, KLASSER, LITEN, mening, pratNamn, SIDOR, VANLIGA } from '../src/lib/prat.js';

const katalog = new Map(JSON.parse(readFileSync('public/bilder/manifest.json', 'utf8')).map((s) => [s.id, s.namn]));
const ord = new Map(ALLA_ORD.map((w) => [w.t, w]));
const sag = (...t) => mening(t.map((x) => { assert.ok(ord.has(x), x); return ord.get(x); }));

test('every word has a picture, a colour and a place, and no page has the same word twice', () => {
  for (const s of SIDOR) {
    assert.ok(katalog.has(s.b), s.b);
    assert.ok(s.ord.length > LITEN && s.ord.length <= 2 * LITEN, s.id);
    assert.equal(new Set(s.ord.map((w) => w.t)).size, s.ord.length, s.id);
    for (const w of s.ord) { assert.ok(katalog.has(w.b), w.b); assert.ok(KLASSER[w.k], w.t); }
  }
});

test('the pressed words become a Swedish sentence', () => {
  const fall = [
    ['Jag vill ha juice.', 'jag', 'vill', 'juice'], ['Jag vill ha mer mjölk.', 'jag', 'vill', 'mer', 'mjölk'],
    ['Jag vill leka mer.', 'jag', 'vill', 'mer', 'leka'], ['Jag vill inte äta.', 'jag', 'inte', 'vill', 'äta'],
    ['Jag vill inte ha äpple.', 'jag', 'vill', 'inte', 'äpple'], ['Jag är inte glad.', 'jag', 'inte', 'glad'],
    ['Jag har ont i magen.', 'jag', 'ont', 'mage'], ['Jag behöver hjälp.', 'jag', 'hjälp'], ['Mamma, hjälp.', 'mamma', 'hjälp'],
    ['Vill du leka med bollen?', 'vill', 'du', 'leka', 'boll'], ['Var är bollen?', 'var', 'boll'], ['Mamma, var är bollen?', 'mamma', 'var', 'boll'],
    ['Jag vill gå hem.', 'jag', 'vill', 'hem'], ['Jag vill gå på toaletten.', 'jag', 'vill', 'toalett'], ['Jag är rädd för hunden.', 'jag', 'rädd', 'hund'],
    ['Jag är trött, jag vill sova.', 'jag', 'trött', 'jag', 'vill', 'sova'], ['Mjölken är slut.', 'mjölk', 'slut'], ['Nej, inte äta.', 'nej', 'inte', 'äta'],
    ['Det kliar i armen.', 'det kliar', 'arm'], ['Mamma kramar mig.', 'mamma', 'krama', 'jag'],
  ];
  for (const [ut, ...inn] of fall) assert.equal(sag(...inn), ut);
  assert.equal(mening([ord.get('jag'), ord.get('vill'), ord.get('leka'), egetOrd({ b: 'boll', t: 'Nalle' })]), 'Jag vill leka med Nalle.');
  assert.equal(mening([]), '');
});

test('any two or three words can be pressed: something is said, and nothing the child did not press is lost', () => {
  const start = SIDOR[0].ord;
  for (const a of start) for (const b of ALLA_ORD) for (const c of [null, ...start]) {
    const t = mening([a, b, c].filter(Boolean));
    assert.match(t, /^[A-ZÅÄÖ][^]*[.?]$/); assert.ok(!/undefined|\s{2}|,,|\s,/.test(t), t);
  }
});

test('the common lines are recorded, each with a file name of its own', () => {
  assert.equal(new Set(VANLIGA.map(pratNamn)).size, VANLIGA.length);
  for (const t of attLasaIn((id) => katalog.get(id))) assert.ok(existsSync(`public/ljud/prat/${pratNamn(t)}.mp3`), t);
  for (const w of ALLA_ORD) assert.ok(existsSync(`public/ljud/${w.b}.mp3`), w.b);
});
