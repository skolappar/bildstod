// What players of the guessing game Bildstrike chose, counted per picture. Three words to choose from give one right
// in three by chance, so this shows which pictures are mistaken for which – it never counts as a child test.
// Kept: only sums. No player, no round, no time, so an answer cannot be tied to anyone or to another answer.
import { createHash } from 'node:crypto';

export const MINST_VISAD = 5;
const fail = (status, message) => Object.assign(new Error(message), { status });

export function gissningar({ db, katalog, svg }) {
  db.exec(`create table if not exists gissningar (bild text not null, version text not null, niva integer not null, val text not null, visad integer not null default 0, vald integer not null default 0, primary key (bild, version, niva, val));`);
  const versioner = new Map();
  const version = (id) => { if (!versioner.has(id)) { const t = katalog.has(id) && svg(id); versioner.set(id, t ? createHash('sha256').update(t).digest('hex').slice(0, 10) : null); } return versioner.get(id); };

  function spara({ svar } = {}) {
    if (!Array.isArray(svar)) throw fail(400, 'Svaren saknas.');
    const sett = new Set();
    // An answer about a picture that has been redrawn since the game was made says nothing about the new one.
    const bra = svar.slice(0, 60).filter((s) => s && typeof s.id === 'string' && katalog.has(s.id) && s.v === version(s.id) && [1, 2, 3].includes(s.niva)
      && Array.isArray(s.val) && s.val.length === 3 && new Set(s.val).size === 3 && s.val.every((x) => typeof x === 'string' && katalog.has(x)) && s.val.includes(s.id) && s.val.includes(s.valt)
      && !sett.has(s.id) && sett.add(s.id));
    const in_ = db.prepare('insert into gissningar (bild, version, niva, val, visad, vald) values (?, ?, ?, ?, 1, ?) on conflict (bild, version, niva, val) do update set visad = visad + 1, vald = vald + excluded.vald');
    db.exec('begin');
    try { for (const s of bra) for (const v of s.val) in_.run(s.id, s.v, s.niva, v, v === s.valt ? 1 : 0); db.exec('commit'); } catch (e) { db.exec('rollback'); throw e; }
    return { ok: true, antal: bra.length };
  }

  // Per picture: how often it was right, and what it was taken for. The hardest first.
  function resultat() {
    const per = new Map();
    for (const r of db.prepare('select bild, version, val, sum(visad) as visad, sum(vald) as vald from gissningar group by bild, version, val').all()) {
      if (!katalog.has(r.bild) || version(r.bild) !== r.version) continue;
      const p = per.get(r.bild) || { id: r.bild, namn: katalog.get(r.bild).namn, visad: 0, ratt: 0, forvaxlas: [] };
      if (r.val === r.bild) { p.visad = r.visad; p.ratt = r.vald; } else if (r.vald) p.forvaxlas.push({ id: r.val, namn: katalog.get(r.val)?.namn || r.val, valdes: r.vald, visades: r.visad });
      per.set(r.bild, p);
    }
    const alla = [...per.values()];
    const bilder = alla.filter((p) => p.visad >= MINST_VISAD).map((p) => ({ ...p, andel: Math.round((100 * p.ratt) / p.visad) / 100, forvaxlas: p.forvaxlas.sort((a, b) => b.valdes - a.valdes) })).sort((a, b) => a.andel - b.andel || b.visad - a.visad);
    return { om: `Gissningar i spelet Bildstrike med tre val, där slumpen ger en rätt av tre. Räknas aldrig som barntest. Bilder som visats minst ${MINST_VISAD} gånger.`, svar: alla.reduce((n, p) => n + p.visad, 0), bilder };
  }
  return { spara, resultat };
}
