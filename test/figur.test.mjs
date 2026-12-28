import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { barnet, figurKod, franKod, HJALP, slumpad, START, tillKod, VAL } from '../src/lib/figur.js';
import { rita } from '../src/lib/ritning.js';
import { koden } from '../src/lib/dela.js';
import { alla } from '../scripts/form/satt-in.mjs';

const v = (o) => ({ ...franKod(START), ...o });
const har = (namn) => VAL.har.findIndex(([h]) => h === namn);

test('a figure is five digits, there and back, and anything else is refused', () => {
  for (let i = 0; i < 200; i += 1) {
    const f = { ...slumpad(franKod(START)), glasogon: i % 2 === 0, horapparat: i % 3 === 0, rullstol: i % 5 === 0 };
    assert.deepEqual(franKod(tillKod(f)), f);
  }
  for (const fel of ['', null, '1234', '123456', '90000', '08000', '00500', '00050', '00008', '<svg>', '1020a']) assert.equal(franKod(fel), null, String(fel));
  assert.equal(figurKod('#r=abc&f=' + START), START);
  assert.equal(koden('#r=abc&f=' + START), 'abc');
  assert.equal(figurKod('#r=abc'), null); assert.equal(figurKod('#r=abc&f=99999'), null); assert.equal(figurKod('#r=abc&f=102011'), null);
});

test('every hair style and aid can be drawn in every picture', async () => {
  const bank = await alla(), alltid = { glasogon: true, horapparat: true, rullstol: true };
  let ritade = 0;
  for (let h = 0; h < VAL.har.length; h += 1) {
    const p = barnet(v({ har: h, ...alltid }));
    for (const id of Object.keys(bank)) {
      const s = rita(id, p);
      if (s === null) continue;
      ritade += 1;
      assert.ok(s.startsWith('<svg') && !/NaN|undefined|null|Infinity/.test(s), `${id} ${VAL.har[h][0]}`);
    }
  }
  assert.ok(ritade > 550 * VAL.har.length, String(ritade));
});

test('the child is in the pictures of a child, and a picture without one is the bank’s own', () => {
  const p = barnet(v({ hud: 4, troja: 4 }));
  for (const id of ['borsta_tander', 'ga', 'ledsen', 'ga_till_skolan', 'hej']) { const s = rita(id, p); assert.ok(s.includes(p.skin) && s.includes(p.shirt), id); }
  for (const id of ['apple', 'buss', 'hund', 'finns_inte', 'constructor']) assert.equal(rita(id, p), null, id);
});

test('aids are where they belong', () => {
  const utan = barnet(v({})), stol = barnet(v({ rullstol: true })), glas = barnet(v({ glasogon: true, horapparat: true }));
  for (const id of ['ga', 'vinka', 'ga_till_skolan', 'tennis', 'flojt']) assert.notEqual(rita(id, stol), rita(id, utan), id);
  for (const id of ['gunga', 'sova', 'bada', 'hoppa_rep', 'sta_upp', 'lasa', 'paus']) assert.equal(rita(id, stol), rita(id, utan), id);
  for (const id of ['glad', 'lasa', 'syskon']) assert.notEqual(rita(id, glas), rita(id, utan), id);
  for (const id of ['dusch', 'sova', 'simning', 'bebis']) assert.equal(rita(id, glas), rita(id, utan), id);
  assert.equal(HJALP.length, 3);
});

test('a headscarf is never shown as hair', () => {
  const p = barnet(v({ har: har('sjal') }));
  for (const id of ['kamma_har', 'har', 'svalja', 'dusch', 'kla_av']) assert.equal(rita(id, p), null, id);
  assert.ok(!rita('bebis', p).includes(p.hair)); assert.ok(rita('titta_pa_tv', p).includes(p.hair));
});

test('the figure never goes to the server', () => {
  for (const f of ['figur.js', 'ritning.js']) assert.doesNotMatch(readFileSync(new URL('../src/lib/' + f, import.meta.url), 'utf8'), /fetch\(|sendBeacon|XMLHttpRequest/);
});
