import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { barntest, enkel, lagst, lasBedomare, niva, PER_TEST } from '../barntest.js';
import { BASBILDER, UPPVARMNING } from '../src/lib/basbilder.js';

const manifest = JSON.parse(readFileSync('public/bilder/manifest.json', 'utf8'));
const katalog = new Map(manifest.map((s) => [s.id, s]));
const svgFil = (id) => readFileSync(`public/bilder/${id}.svg`, 'utf8');
const bedomare = lasBedomare('anna:hemlig-nyckel-1, bo:hemlig-nyckel-2,cia:hemlig-nyckel-3,kort:abc');
const nytt = (svg = svgFil, db = new DatabaseSync(':memory:')) => ({ db, t: barntest({ db, katalog, svg, bedomare }) });
const om = { alder: 5, bildstod: false, sprak: false, kod: 'Blåsippan 2', samtycke: true };
// One child who sees `id` and four other pictures.
const barn = (t, id, svar, extra = {}) => t.spara({ ...om, ...extra, svar: [[id, svar], ...BASBILDER.filter((x) => x !== id).slice(0, 4).map((x) => [x, ''])].map(([i, s]) => ({ id: i, v: t.version.get(i), svar: s })) });
const en = (t, id) => t.resultat().bilder.find((b) => b.id === id);

test('the base pictures exist, and learned words are not among them', () => {
  for (const id of [...BASBILDER, ...UPPVARMNING]) assert.ok(katalog.has(id), id);
  assert.equal(BASBILDER.length, 300);
  for (const id of ['nej', 'kanske', 'inte', 'vad', 'hur', 'mandag']) assert.ok(!BASBILDER.includes(id), id);
});

test('a test has two easy pictures first and then the ones fewest have seen', () => {
  const { t } = nytt();
  const { bilder } = t.nytt();
  assert.equal(bilder.length, PER_TEST);
  assert.deepEqual(bilder.map((b) => b.ovning), [true, true, ...Array(PER_TEST - 2).fill(false)]);
  assert.equal(new Set(bilder.map((b) => b.id)).size, PER_TEST);
  // After as many children as it takes, every base picture has been seen by somebody.
  for (let i = 0; i < 30; i++) t.spara({ ...om, svar: t.nytt().bilder.map((b) => ({ ...b, svar: 'x' })) });
  assert.ok(t.resultat().bilder.length >= 299, String(t.resultat().bilder.length));
});

test('the same answer said in different ways is one answer', () => {
  assert.equal(enkel('En hund!'), 'hund'); assert.equal(enkel(' Han  borstar tänderna. '), 'borstar tänderna');
  assert.equal(enkel('Det är en katt'), 'katt'); assert.equal(enkel('en'), 'en'); assert.equal(enkel(null), '');
});

test('nothing is kept without a yes, and practice answers are never kept', () => {
  const { t, db } = nytt();
  const svar = t.nytt().bilder.map((b) => ({ ...b, svar: 'x' }));
  assert.throws(() => t.spara({ ...om, samtycke: false, svar }), /Vårdnadshavaren/);
  assert.throws(() => t.spara({ ...om, alder: 40, svar }), /ålder/);
  assert.throws(() => t.spara({ ...om, svar: svar.slice(0, 3) }), /få svar/);
  assert.equal(t.spara({ ...om, svar }).antal, PER_TEST - 2);
  assert.equal(db.prepare('select kod from test_pass').get().kod, 'blåsippan2');
  // Somebody else's words cannot come in: unknown pictures, doubles and long texts.
  assert.equal(t.spara({ ...om, svar: [...svar, ...svar, { id: '../x', v: '1', svar: 'y' }] }).antal, PER_TEST - 2);
  barn(t, 'hund', 'y'.repeat(500));
  assert.equal(Math.max(...db.prepare('select length(svar) as l from test_svar').all().map((r) => r.l)), 80);
});

test('the receipt takes the answers away', () => {
  const { t, db } = nytt();
  const { kvitto } = barn(t, 'hund', 'hund');
  assert.throws(() => t.taBort('fel'), /finns inte/);
  t.taBort(kvitto);
  assert.equal(db.prepare('select count(*) as n from test_svar').get().n, 0); assert.equal(t.resultat().barn, 0);
});

test('two judges who agree decide; two who differ wait for a third', () => {
  const { t } = nytt();
  barn(t, 'dusch', 'han badar');
  assert.equal(t.vem('hemlig-nyckel-1'), 'anna'); assert.equal(t.vem('abc'), undefined); assert.equal(t.vem(undefined), undefined);
  const rad = t.attBedoma('anna').rader.find((r) => r.id === 'dusch');
  assert.equal(rad.enkelt, 'badar');
  t.satt('anna', { ...rad, dom: 'nara' });
  assert.ok(!t.attBedoma('anna').rader.some((r) => r.id === 'dusch'));
  assert.equal(en(t, 'dusch').vantar, 1);
  t.satt('bo', { ...rad, dom: 'fel' });
  assert.equal(en(t, 'dusch').n, 0);
  t.satt('cia', { ...rad, dom: 'nara' });
  assert.deepEqual([en(t, 'dusch').n, en(t, 'dusch').nara, en(t, 'dusch').ratt], [1, 1, 0]);
  assert.throws(() => t.satt('anna', { ...rad, dom: 'kanske' })); assert.throws(() => t.satt('anna', { id: 'hund', v: 'x', enkelt: 'x', dom: 'fel' }));
});

test('right answers that judge themselves do not run ahead of those that wait', () => {
  const { t } = nytt();
  barn(t, 'hund', 'en varg');
  for (let i = 0; i < 20; i++) barn(t, 'hund', 'hund');
  assert.equal(en(t, 'hund').n, 0); assert.equal(t.forBild('hund').niva, null);
  const rad = t.attBedoma('anna').rader.find((r) => r.id === 'hund');
  t.satt('anna', { ...rad, dom: 'nara' }); t.satt('bo', { ...rad, dom: 'nara' });
  assert.deepEqual([en(t, 'hund').n, en(t, 'hund').ratt, en(t, 'hund').niva], [21, 20, 'barntestad']);
});

test('a redrawn picture starts again', () => {
  const { t, db } = nytt();
  for (let i = 0; i < 15; i++) barn(t, 'hund', 'hund');
  assert.equal(t.forBild('hund').niva, 'barntestad');
  const { t: t2 } = nytt((id) => svgFil(id) + (id === 'hund' ? ' ' : ''), db);
  assert.equal(t2.forBild('hund').n, 0);
});

test('levels: fifteen children is tested, validated needs the lower edge above the line', () => {
  assert.equal(niva({ n: 14, ratt: 14, motsats: 0 }), null);
  assert.equal(niva({ n: 15, ratt: 10, motsats: 0 }), null); // 66.7 %
  assert.equal(niva({ n: 15, ratt: 11, motsats: 0 }), 'barntestad');
  assert.equal(niva({ n: 15, ratt: 14, motsats: 1 }), null);
  assert.equal(niva({ n: 50, ratt: 39, motsats: 0 }), 'barntestad');
  assert.equal(niva({ n: 50, ratt: 41, motsats: 0 }), 'validerad');
  assert.ok(Math.abs(lagst(10, 15) - 0.417) < 0.01);
});

test('what everybody can read says nothing about single children', () => {
  const { t } = nytt();
  for (let i = 0; i < 4; i++) barn(t, 'hund', 'hund', { bildstod: true });
  assert.equal(t.oppet().bilder.length, 0);
  barn(t, 'hund', 'hund');
  const b = t.oppet().bilder.find((x) => x.id === 'hund');
  assert.equal(b.n, 5); assert.equal(b.med_bildstod, null);
  assert.ok(!JSON.stringify(t.oppet()).includes('blåsippan'));
});
