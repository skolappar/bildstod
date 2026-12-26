// Local, offline schedule parser: turns Swedish spoken/written instructions into a picture schema.
// Works without AI. The server also uses it as a fallback when the AI model is unavailable.
// parseSchema(text, catalog) -> { titel, dagar: [{ dag, poster: [{ id, text }] }], reply }

const DAYS = ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag', 'söndag'];
const DAY_ALIASES = {
  mån: 'måndag', tis: 'tisdag', ons: 'onsdag', tors: 'torsdag', fre: 'fredag',
  lör: 'lördag', sön: 'söndag',
};
const SEQ = /\b(först|sedan|sen|därefter|efter det|efteråt|till slut|sist|och sen|och sedan|nyss|starta med|börja med)\b/gi;

// Words that hold a sentence together. Alone they are never what happens, and some of them are also
// the name of a picture ("får" is a sheep).
const SMAORD = new Set(('och att det den de som en ett är var vara blir bli har hade ha får få fick ska skall skulle kan kunde vill vi du jag ni han hon '
  + 'hen man min din sin sitt mitt ditt oss er dem honom henne på i till från för med av om så då när där här dit hit inte ej ingen inget också bara '
  + 'mycket lite mer in ut upp ner år gammal gammalt barn barnet elev dag dagen sen sedan först efter efteråt senare innan varför hur vad vem eller men').split(' '));

function norm(s) {
  return s.toLowerCase().replace(/[.,;:!?]/g, ' ').replace(/\s+/g, ' ').trim();
}

// Find catalog symbols in a fragment: greedy longest-phrase match, one card per activity.
// "långrast" matches långrast (not rast); "lunch" matches lunch (not äta). Order is preserved.
function matchFragment(fragment, catalog) {
  const words = norm(fragment).split(' ').filter(Boolean);
  // phrase -> best symbol (prefer the symbol whose own name is the phrase)
  const map = new Map();
  for (const s of catalog) {
    const terms = new Map([[norm(s.namn), true]]);
    for (const w of s.sokord || []) { const n = norm(w); if (n && !terms.has(n)) terms.set(n, false); }
    for (const [t, isName] of terms) {
      if (t.length < 2) continue;
      const cur = map.get(t);
      if (!cur || (isName && !cur.isName)) map.set(t, { id: s.id, namn: s.namn, isName });
    }
  }
  const poster = [];
  const seen = new Set();
  let a = 0;
  while (a < words.length) {
    let hit = null, len = 0;
    for (let l = Math.min(4, words.length - a); l >= 1; l--) {
      const found = map.get(words.slice(a, a + l).join(' '));
      if (found) { hit = found; len = l; break; }
    }
    if (hit && len === 1 && words.length > 1 && SMAORD.has(words[a])) { hit = null; }
    if (hit) {
      if (!seen.has(hit.id)) { seen.add(hit.id); poster.push({ id: hit.id, text: hit.namn }); }
      a += len;
    } else a += 1;
  }
  return poster;
}

export function parseSchema(raw, catalog) {
  const text = norm(raw || '');
  if (!text) return { titel: 'Schema', dagar: [], reply: 'Skriv eller säg vad som ska hända, så gör jag ett schema.' };

  // Split by weekday if present.
  const dayRegex = new RegExp('\\b(' + DAYS.join('|') + '|' + Object.keys(DAY_ALIASES).join('|') + ')\\b', 'gi');
  const marks = [];
  let m;
  while ((m = dayRegex.exec(text)) !== null) {
    let day = m[1].toLowerCase();
    day = DAY_ALIASES[day] || day;
    marks.push({ day, index: m.index });
  }

  const dagar = [];
  if (marks.length) {
    for (let i = 0; i < marks.length; i++) {
      const start = marks[i].index;
      const end = i + 1 < marks.length ? marks[i + 1].index : text.length;
      const frag = text.slice(start, end);
      const poster = matchFragment(frag, catalog);
      if (poster.length) dagar.push({ dag: marks[i].day[0].toUpperCase() + marks[i].day.slice(1), poster });
    }
  }

  if (!dagar.length) {
    // One day: split on sequence words / commas / newlines into activities.
    const parts = raw.split(/[,;\n]|\bförst\b|\bsedan\b|\bsen\b|\bdärefter\b|\befter det\b|\btill slut\b/gi);
    let poster = [];
    for (const p of parts) {
      const found = matchFragment(p, catalog);
      for (const f of found) if (!poster.some((x) => x.id === f.id)) poster.push(f);
    }
    if (!poster.length) poster = matchFragment(text, catalog);
    if (poster.length) dagar.push({ dag: 'Dagen', poster });
  }

  const total = dagar.reduce((n, d) => n + d.poster.length, 0);
  const reply = total
    ? `Jag gjorde ett schema med ${total} bilder${dagar.length > 1 ? ' fördelat på ' + dagar.length + ' dagar' : ''}. Dra om korten eller lägg till fler.`
    : 'Jag hittade inga bilder som matchade. Prova ord som musik, lunch, rast, vänta eller tyst – eller sök i kortleken.';
  return { titel: dagar.length > 1 ? 'Veckoschema' : 'Dagsschema', dagar, reply };
}