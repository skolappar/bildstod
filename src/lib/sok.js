// Finding the right picture for a Swedish word: exact name first, then a search word (sokord),
// then the start of a word, then anywhere. "tvatta" finds "tvätta", "tandborstar" finds
// "tandborste". Pure – used by the server (/api/sok, find_symbol).
const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/æ/g, 'ä').replace(/ø/g, 'ö');
const norm = (s) => String(s || '').toLowerCase().replace(/[_\-–—/,.!?()"]+/g, ' ').replace(/\s+/g, ' ').trim();

// Swedish endings to try when a word is not found as written (plural, definite form, verbs).
const ENDINGS = ['arna', 'erna', 'orna', 'ande', 'ende', 'ar', 'er', 'or', 'na', 'en', 'et', 'an', 'n', 't', 'a', 'e', 'r', 's'];
function stems(word) {
  const out = [];
  // The last s of "buss" and "glass" is no ending.
  for (const e of ENDINGS) if (!(e === 's' && word.endsWith('ss')) && word.length - e.length >= 3 && word.endsWith(e)) out.push(word.slice(0, -e.length));
  return out;
}

function prepare(s) {
  const namn = norm(s.namn);
  const words = [...new Set([namn, ...namn.split(' '), ...(s.sokord || []).map(norm), norm(s.id)])].filter(Boolean);
  return { namn, words, fnamn: fold(namn), fwords: words.map(fold) };
}

// How well one query term fits one picture (0 = not at all).
function termScore(t, p) {
  const ft = fold(t);
  if (p.namn === t) return 100;
  if (p.fnamn === ft) return 95;
  if (p.words.includes(t)) return 80;
  if (p.fwords.includes(ft)) return 75;
  if (p.namn.startsWith(t)) return 60;
  if (p.fwords.some((w) => w.startsWith(ft))) return 50;
  for (const st of stems(ft)) if (p.fwords.some((w) => w === st || (w.startsWith(st) && w.length - st.length <= 3))) return 40;
  if (ft.length >= 3 && p.fwords.some((w) => w.includes(ft))) return 25;
  return 0;
}

const cache = new WeakMap();
export function sokMedPoang(catalog, q, limit = 20) {
  const query = norm(q);
  if (!query) return [];
  let prepared = cache.get(catalog);
  if (!prepared) { prepared = catalog.map((s) => [s, prepare(s)]); cache.set(catalog, prepared); }
  const terms = query.split(' ');
  const hits = [];
  for (const [s, p] of prepared) {
    // The whole query as one name ("borsta tänder") counts most.
    let score = terms.length > 1 ? termScore(query, p) : 0;
    if (!score) {
      const each = terms.map((t) => termScore(t, p));
      if (each.some((x) => x === 0)) continue;
      score = each.reduce((a, b) => a + b, 0) / each.length - 5;
    }
    // Shorter names win a tie: "tand" before "tandläkare" for "tand".
    hits.push({ s, score: score - p.namn.length / 100 });
  }
  hits.sort((a, b) => b.score - a.score || a.s.namn.localeCompare(b.s.namn, 'sv'));
  return hits.slice(0, limit);
}
export const sokBilder = (catalog, q, limit = 20) => sokMedPoang(catalog, q, limit).map((h) => h.s);
