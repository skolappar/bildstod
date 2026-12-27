// Pictures that belong with this one: shared search words first, then the same category.
export function relaterade(katalog, s, n = 8) {
  const words = new Set([...(s.sokord || []), s.namn.toLowerCase()]);
  return katalog
    .filter((o) => o.id !== s.id)
    .map((o) => ({ o, score: (o.sokord || []).filter((w) => words.has(w)).length * 2 + (o.kategori === s.kategori ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.o.namn.localeCompare(b.o.namn, 'sv'))
    .slice(0, n)
    .map((x) => x.o);
}
