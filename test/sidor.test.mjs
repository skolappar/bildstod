import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { MALLAR, GRUPPER } from '../src/lib/mallar.js';
import { ARTIKLAR } from '../src/lib/artiklar.js';
import { KATEGORIER, KATEGORI_TEXT } from '../src/lib/kategorier.js';
import { FRASER, frasNamn } from '../src/lib/fraser.js';
import { packa, packaUpp } from '../src/lib/dela.js';
import { allaVagar, sidinfo, stig } from '../src/lib/sidor.js';
import { vag } from '../src/lib/vagar.js';
import { llmsTxt, sitemap, skrivSida } from '../pages.js';

const katalog = new Map(JSON.parse(readFileSync('public/bilder/manifest.json', 'utf8')).map((s) => [s.id, s]));
const site = 'https://exempel.se';

test('every ready-made strip uses pictures we have, short words and a recorded phrase', () => {
  for (const m of MALLAR) {
    assert.ok(GRUPPER.some(([g]) => g === m.grupp), m.id);
    for (const [id, text] of m.s) { assert.ok(katalog.has(id), `${m.id}: ${id}`); assert.ok(text.length <= 40, text); }
  }
  for (const text of FRASER.values()) assert.ok(existsSync(`public/ljud/fras/${frasNamn(text)}.mp3`), text);
  assert.equal(new Set([...FRASER.values()].map(frasNamn)).size, FRASER.size);
});

test('articles point at strips and pictures that exist', () => {
  for (const a of ARTIKLAR) {
    assert.ok(katalog.has(a.bild), a.bild);
    assert.ok(a.kalla.length && a.svar.length < 420, a.id);
    for (const m of a.mallar) assert.ok(MALLAR.some((x) => x.id === m), m);
  }
  for (const [k] of KATEGORIER) assert.ok(KATEGORI_TEXT[k], k);
});

test('every address reads back to the same page, with a title and description of its own', () => {
  const titlar = new Map(), beskrivningar = new Set();
  for (const v of allaVagar(katalog)) {
    assert.deepEqual(vag('/' + stig(v)), v);
    const i = sidinfo(v, { site, katalog });
    assert.equal(i.status, 200); assert.ok(i.index && i.data.length);
    if (v.view !== 'bild') { assert.ok(i.titel.length <= 72, i.titel); assert.ok(i.beskrivning.length <= 230, i.beskrivning); }
    if (v.view !== 'bild') { assert.ok(!titlar.has(i.titel), i.titel); assert.ok(!beskrivningar.has(i.beskrivning)); }
    titlar.set(i.titel, v); beskrivningar.add(i.beskrivning);
  }
});

test('addresses we do not have are 404 and not indexed', () => {
  for (const p of ['/finns-inte', '/bild/finns_inte', '/bildschema/x', '/guide/x', '/bibliotek/x', '/a/b/c', '/constructor', '/bild/']) {
    const i = sidinfo(vag(p), { site, katalog });
    assert.equal(i.status, 404, p); assert.equal(i.index, false);
  }
  assert.equal(sidinfo(vag('/visa'), { site, katalog }).index, false);
});

test('a shared strip comes back as it was, and a link made by somebody else cannot do harm', () => {
  const s = { titel: 'Till åttan “é”', karta: false, dagar: [{ dag: 'Måndag', poster: [{ id: 'buss', text: 'Åka buss' }, { id: null, text: 'Hemligt' }] }] };
  const ut = packaUpp(packa(s), (id) => katalog.has(id));
  assert.equal(ut.titel, s.titel); assert.equal(ut.dagar[0].dag, 'Måndag');
  assert.deepEqual(ut.dagar[0].poster.map((p) => [p.id, p.text]), [['buss', 'Åka buss'], [null, 'Hemligt']]);
  assert.equal(packaUpp('trams', () => true), null);
  assert.equal(packaUpp('', () => true), null);
  const ond = packaUpp(packa({ titel: '<b>x</b>', dagar: [{ dag: '', poster: [{ id: '../../x', text: 'y'.repeat(500) }] }] }), (id) => katalog.has(id));
  assert.equal(ond.dagar[0].poster[0].id, null); assert.equal(ond.dagar[0].poster[0].text.length, 40); assert.ok(!ond.titel.includes('<'));
});

test('the page the server writes has its own head and its content', () => {
  const shell = '<html><head><title>x</title><link rel="canonical" href="y"><script type="application/ld+json">{}</script></head><body><div id="root"></div></body></html>';
  const html = skrivSida(shell, sidinfo(vag('/bildschema/morgonrutin'), { site, katalog, png: true }), '<h1>Kostar $& $1</h1>');
  assert.match(html, /<link rel="canonical" href="https:\/\/exempel.se\/bildschema\/morgonrutin" \/>/);
  assert.match(html, /"@type":"HowTo"/); assert.match(html, /Kostar \$& \$1/); assert.match(html, /og\/morgonrutin\.png/);
  assert.ok(!skrivSida(shell, sidinfo(vag('/nej'), { site, katalog }), '').includes('canonical'));
});

test('sitemap and llms.txt', () => {
  const xml = sitemap(site, katalog, true);
  assert.equal(xml.match(/<url>/g).length, allaVagar(katalog).length);
  assert.ok(xml.includes('/bildschema/tandlakaren') && !xml.includes('/visa<') && !xml.includes('undefined'));
  assert.ok(!llmsTxt(site, katalog).includes('undefined'));
});
