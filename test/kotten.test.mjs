import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { gorRemsa, prataMedKotten } from '../remsa.js';
import { arFraga, REPLIKER } from '../src/lib/kotten.js';
import { tystnad } from '../src/lib/mikrofon.js';

const manifest = JSON.parse(readFileSync('public/bilder/manifest.json', 'utf8'));
// A model that says what it is told to: the first answer is Kotten's, the second chooses pictures.
const modell = (...svar) => { const fragor = []; const ask = async (m) => { fragor.push(m); const s = svar.shift(); if (s instanceof Error) throw s; return typeof s === 'string' ? s : JSON.stringify(s); }; return { ask, fragor }; };
const nu = { titel: 'Simhallen', dagar: [{ dag: 'Dagen', poster: [{ id: 'taxi', text: 'Åka buss', alternativ: ['buss'] }] }] };
const remsa = (...steg) => ({ titel: 'Simhallen', dagar: [{ dag: '', steg: steg.map(([text, ...sok]) => ({ text, sok })) }] });

test('Kotten answers, the strip grows and a picture chosen by hand stays', async () => {
  const m = modell({ svar: 'Vad kul! Vad gör ni sedan?', remsa: remsa(['Åka buss', 'buss'], ['Äta glass', 'glass']) }, { val: { 1: ['glass'] } });
  const ut = await prataMedKotten({ text: 'sen äter vi glass', nu, historik: [{ jag: 'vi åker buss', kotten: 'Vart åker ni?' }], manifest, ask: m.ask });
  assert.equal(ut.svar, 'Vad kul! Vad gör ni sedan?'); assert.equal(ut.oro, false);
  assert.deepEqual(ut.schema.dagar[0].poster.map((p) => [p.id, p.text]), [['taxi', 'Åka buss'], ['glass', 'Äta glass']]);
  assert.match(m.fragor[0][0].content, /Barnet: vi åker buss\nKotten: Vart åker ni\?/);
  assert.match(m.fragor[1][1].content, /Hela remsan: Simhallen: Åka buss, Äta glass/);
});

test('only talk leaves the strip alone', async () => {
  for (const r of [null, undefined, {}, { titel: 'x', dagar: [] }, { dagar: [{ steg: [] }] }]) {
    const ut = await prataMedKotten({ text: 'dinosaurier är bäst', nu, manifest, ask: modell({ svar: 'Dinosaurier är häftiga! Vad ska hända i dag?', remsa: r }).ask });
    assert.equal(ut.schema, null); assert.ok(ut.svar);
  }
});

test('a child who tells about being hurt is met with the fixed words, never with the model’s', async () => {
  for (const t of ['pappa brukar slå mig', 'han slog mig igår', 'Han slår mig.', 'jag vill dö', 'någon gör mig illa']) {
    const m = modell();
    assert.equal((await prataMedKotten({ text: t, nu, manifest, ask: m.ask })).oro, true, t); assert.equal(m.fragor.length, 0);
  }
  const ut = await prataMedKotten({ text: 'han är elak mot mig på natten', nu, manifest, ask: modell({ svar: 'Oj', oro: true, remsa: remsa(['Sova', 'sova']) }).ask });
  assert.equal(ut.oro, true); assert.equal(ut.schema, null);
  for (const t of ['jag ska ta en spruta', 'klockan slår tolv', 'vi sparkar boll', 'jag vill döpa kaninen']) assert.equal((await prataMedKotten({ text: t, manifest, ask: modell({ svar: 'Okej. Vad händer sen?', remsa: null }).ask })).oro, false, t);
});

test('an unreadable answer is asked for once more, and an error from the service is passed on', async () => {
  const m = modell('hoppsan', { svar: 'Hej! Vad ska hända?', remsa: null });
  assert.equal((await prataMedKotten({ text: 'hej', manifest, ask: m.ask })).svar, 'Hej! Vad ska hända?'); assert.equal(m.fragor.length, 2);
  await assert.rejects(prataMedKotten({ text: 'hej', manifest, ask: modell(Object.assign(new Error('slut'), { status: 402 })).ask }), /slut/);
  await assert.rejects(prataMedKotten({ text: 'hej', manifest, ask: modell('a', 'b').ask }));
});

test('the written way works as before', async () => {
  const ut = await gorRemsa({ text: 'åka buss', manifest, ask: modell(remsa(['Åka buss', 'buss']), { val: { 1: ['buss'] } }).ask });
  assert.deepEqual(ut.dagar[0].poster.map((p) => p.id), ['buss']);
});

test('every fixed line is recorded, and Kotten’s pictures are there', () => {
  for (const id of Object.keys(REPLIKER)) assert.ok(existsSync(`public/ljud/kotten/${id}.mp3`), id);
  for (const p of ['hej', 'lyssnar', 'tanker', 'pratar', 'klar', 'lugn']) assert.ok(existsSync(`public/kotten/${p}.svg`), p);
  assert.ok(arFraga(REPLIKER.hej)); assert.ok(!arFraga(REPLIKER.oro)); assert.ok(!arFraga(REPLIKER.trott));
});

test('the recording ends when the person has finished, also in a noisy room, and waits for a child who thinks', () => {
  const kor = (ljud) => { const v = tystnad(); for (let t = 0; t < 40000; t += 80) { const s = v(ljud(t / 1000), t); if (s) return [s, t / 1000]; } return null; };
  const tal = (t) => (t % 0.5 < 0.35 ? 0.12 : 0.03);
  let r = kor((t) => (t > 1 && t < 3 ? tal(t) : 0.002)); assert.equal(r[0], 'klar'); assert.ok(r[1] > 4.5 && r[1] < 5.5, String(r[1]));
  r = kor((t) => (t > 1 && t < 3 ? 0.03 + tal(t) : 0.02 + (Math.sin(t * 9) + 1) * 0.004)); assert.equal(r[0], 'klar');
  r = kor((t) => ((t > 1 && t < 2) || (t > 3.4 && t < 4.5) ? tal(t) : 0.002)); assert.ok(r[1] > 6, 'a pause of 1.4 s is not the end');
  assert.deepEqual(kor(() => 0.002)[0], 'inget');
  assert.deepEqual(kor(tal)[0], 'slut');
});
