// The child test: children say what a picture is without seeing the word, and people judge the answers.
// Built on the method of ISO 9186-1 (open question, answers judged by more than one person), for small
// children. Kept: the picture, the child's words, age in years, two yes/no questions, the day and
// a code the adult chose. Never a name, an address on the network or a recording.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { BASBILDER, UPPVARMNING } from './src/lib/basbilder.js';

export const PER_TEST = 15, OVNING = 2, MINST = 15, GRANS = 0.67, VALIDERAD = 50;
export const DOMAR = ['ratt', 'nara', 'fel', 'motsats'];
const fail = (status, message) => Object.assign(new Error(message), { status });

// "En hund!" and "hund" are the same answer.
export const enkel = (t) => String(t || '').toLowerCase().normalize('NFC').replace(/[^a-zåäöéü0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()
  .replace(/^(det är|det var|där är|jag tror|en som|ett som|han|hon|hen|de|dom|man|någon|pojken|flickan|killen|tjejen|barnet|barnen|gubben)\s+(?=\S)/, '')
  .replace(/^(en|ett|den|det)\s+(?=\S)/, '');
const VET_INTE = new Set(['', 'vet inte', 'vet ej', 'jag vet inte', 'inget', 'ingen aning']);

// The lowest share that is still likely, given how few were asked (Wilson, 95 %).
export function lagst(ratt, n) {
  if (!n) return 0;
  const z = 1.96, p = ratt / n;
  return (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / (1 + (z * z) / n);
}
export function niva({ n, ratt, motsats }) {
  if (n < MINST || ratt / n < GRANS || motsats / n >= 0.05) return null;
  return n >= VALIDERAD && lagst(ratt, n) >= GRANS ? 'validerad' : 'barntestad';
}
// "anna:hemlig,bo:hemligare" -> who may judge. Without it the page for judging is closed.
export const lasBedomare = (text) => String(text || '').split(',').map((r) => r.trim().split(':')).filter(([namn, nyckel]) => namn && nyckel?.length >= 12).map(([namn, nyckel]) => ({ namn, nyckel }));

export function barntest({ db, katalog, svg, bedomare = [], slump = Math.random }) {
  db.exec(`
    create table if not exists test_pass (id integer primary key, kvitto text unique not null, dag text not null, alder integer not null, bildstod integer not null, sprak integer not null, kod text not null default '');
    create table if not exists test_svar (id integer primary key, pass integer not null references test_pass(id), bild text not null, version text not null, svar text not null, enkelt text not null);
    create index if not exists test_svar_bild on test_svar (bild, version);
    create table if not exists test_dom (bild text not null, version text not null, enkelt text not null, bedomare text not null, dom text not null, primary key (bild, version, enkelt, bedomare));
  `);
  // A redrawn picture is a new picture: what children said about the old one does not count.
  const version = new Map();
  for (const id of new Set([...BASBILDER, ...UPPVARMNING])) { const t = katalog.has(id) && svg(id); if (t) version.set(id, createHash('sha256').update(t).digest('hex').slice(0, 10)); }
  const bas = BASBILDER.filter((id) => version.has(id));
  const blanda = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(slump() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const post = (id, ovning) => ({ id, v: version.get(id), ovning });

  // The pictures fewest children have seen, in random order, after two easy ones.
  function nytt() {
    const antal = new Map(db.prepare('select bild, version, count(*) as n from test_svar group by bild, version').all().map((r) => [r.bild + r.version, r.n]));
    const ovning = blanda(UPPVARMNING.filter((id) => version.has(id))).slice(0, OVNING);
    const resten = blanda(bas.filter((id) => !ovning.includes(id))).map((id) => [id, antal.get(id + version.get(id)) || 0]).sort((a, b) => a[1] - b[1]);
    return { bilder: [...ovning.map((id) => post(id, true)), ...blanda(resten.slice(0, PER_TEST - OVNING)).map(([id]) => post(id, false))] };
  }

  function spara(b) {
    const alder = Number(b.alder);
    if (b.samtycke !== true) throw fail(400, 'Vårdnadshavaren behöver ha sagt ja.');
    if (!Number.isInteger(alder) || alder < 2 || alder > 12) throw fail(400, 'Ange barnets ålder, 2–12 år.');
    if (!Array.isArray(b.svar)) throw fail(400, 'Svaren saknas.');
    const sett = new Set();
    // An answer about a picture that was redrawn while the child was looking is left out.
    const svar = b.svar.slice(0, PER_TEST).filter((s) => s && !s.ovning && bas.includes(s.id) && s.v === version.get(s.id) && !sett.has(s.id) && sett.add(s.id))
      .map((s) => ({ id: s.id, v: s.v, svar: String(s.svar || '').replace(/\s+/g, ' ').trim().slice(0, 80) }));
    if (svar.length < 5) throw fail(400, 'För få svar för att räknas.');
    const kod = String(b.kod || '').toLowerCase().replace(/[^a-zåäö0-9-]/g, '').slice(0, 20);
    const kvitto = randomBytes(9).toString('base64url');
    db.exec('begin');
    try {
      const { lastInsertRowid: pass } = db.prepare('insert into test_pass (kvitto, dag, alder, bildstod, sprak, kod) values (?, ?, ?, ?, ?, ?)').run(kvitto, new Date().toISOString().slice(0, 10), alder, b.bildstod ? 1 : 0, b.sprak ? 1 : 0, kod);
      const in_ = db.prepare('insert into test_svar (pass, bild, version, svar, enkelt) values (?, ?, ?, ?, ?)');
      for (const s of svar) in_.run(pass, s.id, s.v, s.svar, enkel(s.svar));
      db.exec('commit');
    } catch (e) { db.exec('rollback'); throw e; }
    return { ok: true, kvitto, antal: svar.length };
  }
  function taBort(kvitto) {
    const p = db.prepare('select id from test_pass where kvitto = ?').get(String(kvitto || ''));
    if (!p) throw fail(404, 'Testet finns inte.');
    db.prepare('delete from test_svar where pass = ?').run(p.id);
    db.prepare('delete from test_pass where id = ?').run(p.id);
    return { ok: true };
  }

  const vem = (nyckel) => bedomare.find((b) => { const a = Buffer.from(b.nyckel), c = Buffer.from(String(nyckel || '')); return a.length === c.length && timingSafeEqual(a, c); })?.namn;
  // What an answer counts as: by itself when it is the picture's own word or no answer at all, otherwise when
  // two judges say the same. Two who differ wait for a third.
  function alltDomt() {
    const domar = new Map();
    for (const d of db.prepare('select bild, version, enkelt, dom from test_dom').all()) { const k = `${d.bild}|${d.version}|${d.enkelt}`; if (!domar.has(k)) domar.set(k, []); domar.get(k).push(d.dom); }
    return (id, v, svar) => {
      if (VET_INTE.has(svar)) return 'fel';
      if (svar === enkel(katalog.get(id).namn)) return 'ratt';
      const d = domar.get(`${id}|${v}|${svar}`) || [];
      return DOMAR.find((x) => d.filter((y) => y === x).length >= 2) || null;
    };
  }
  function attBedoma(namn) {
    const dom = alltDomt();
    const gjort = new Set(db.prepare('select bild, version, enkelt from test_dom where bedomare = ?').all(namn).map((r) => `${r.bild}|${r.version}|${r.enkelt}`));
    const rader = db.prepare('select bild, version, enkelt, min(svar) as svar, count(*) as n from test_svar group by bild, version, enkelt order by bild').all()
      .filter((r) => version.get(r.bild) === r.version && !dom(r.bild, r.version, r.enkelt) && !gjort.has(`${r.bild}|${r.version}|${r.enkelt}`));
    return { bedomare: namn, kvar: rader.length, rader: rader.slice(0, 40).map((r) => ({ id: r.bild, v: r.version, namn: katalog.get(r.bild).namn, enkelt: r.enkelt, svar: r.svar })) };
  }
  function satt(namn, { id, v, enkelt, dom }) {
    if (!DOMAR.includes(dom)) throw fail(400, 'okänd bedömning');
    if (!db.prepare('select 1 from test_svar where bild = ? and version = ? and enkelt = ?').get(String(id), String(v), String(enkelt))) throw fail(404, 'Svaret finns inte.');
    db.prepare('insert or replace into test_dom (bild, version, enkelt, bedomare, dom) values (?, ?, ?, ?, ?)').run(String(id), String(v), String(enkelt), namn, dom);
    return { ok: true };
  }

  const summa = (l) => ({ n: l.length, ratt: l.filter((x) => x.dom === 'ratt').length, nara: l.filter((x) => x.dom === 'nara').length, motsats: l.filter((x) => x.dom === 'motsats').length });
  function resultat() {
    const dom = alltDomt(), per = new Map();
    for (const r of db.prepare('select s.bild, s.version, s.enkelt, p.bildstod from test_svar s join test_pass p on p.id = s.pass order by s.id').all()) {
      if (version.get(r.bild) !== r.version) continue;
      if (!per.has(r.bild)) per.set(r.bild, { svar: [], vantar: 0 });
      const b = per.get(r.bild), d = dom(r.bild, r.version, r.enkelt);
      // Right answers often judge themselves. Counting past the first unjudged one would flatter the picture.
      if (!d || b.vantar) b.vantar += 1; else b.svar.push({ dom: d, bildstod: r.bildstod });
    }
    const bilder = [...per].map(([id, b]) => { const s = summa(b.svar); return { id, namn: katalog.get(id).namn, ...s, vantar: b.vantar, niva: niva(s), med_bildstod: summa(b.svar.filter((x) => x.bildstod)) }; });
    const { barn } = db.prepare('select count(*) as barn from test_pass').get();
    return { barn, basbilder: bas.length, barntestade: bilder.filter((b) => b.niva).length, validerade: bilder.filter((b) => b.niva === 'validerad').length, bilder };
  }
  // A few children say little about a picture, and could be recognised: nothing is shown before five.
  function oppet() {
    const { bilder, ...r } = resultat();
    return { ...r, metod: 'Barn, 2–12 år, säger vad bilden är utan att se ordet. Två personer bedömer svaren var för sig. Bara rätt räknas, inte nära.', bilder: bilder.filter((b) => b.n >= 5).map(({ med_bildstod: m, vantar, ...b }) => ({ ...b, med_bildstod: m.n >= 5 ? m : null })) };
  }
  const forBild = (id) => { const b = oppet().bilder.find((x) => x.id === id); return b || { id, n: 0, niva: null }; };
  return { nytt, spara, taBort, vem, attBedoma, satt, resultat, oppet, forBild, oppen: bedomare.length > 0, version, antal: bas.length };
}
