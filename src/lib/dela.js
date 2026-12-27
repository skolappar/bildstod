// A strip as an address: everything is in the part after #, which a browser never sends to a
// server. Nobody but those who have the link can see the strip, and nothing is stored.
const MAX_DAGAR = 7, MAX_STEG = 24;
const text = (s, n) => String(s ?? '').replace(/[<>\u0000-\u001f]/g, '').slice(0, n);

export function packa(schema) {
  const data = [1, text(schema.titel, 60), schema.karta ? 1 : 0, (schema.dagar || []).slice(0, MAX_DAGAR).map((d) => [d.dag === 'Dagen' ? '' : text(d.dag, 20), (d.poster || []).slice(0, MAX_STEG).map((p) => [p.id || '', text(p.text, 40)])])];
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// finns(id): is it one of our pictures? A link is written by anybody, so nothing in it is trusted.
export function packaUpp(kod, finns) {
  try {
    const bin = atob(String(kod).slice(0, 20000).replace(/-/g, '+').replace(/_/g, '/'));
    const [version, titel, karta, dagar] = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    if (version !== 1 || !Array.isArray(dagar)) return null;
    const ut = dagar.slice(0, MAX_DAGAR).map(([dag, poster]) => ({
      dag: text(dag, 20) || 'Dagen',
      poster: poster.slice(0, MAX_STEG).map(([id, t]) => ({ id: finns(id) ? id : null, text: text(t, 40), alternativ: [] })),
    })).filter((d) => d.poster.length);
    return ut.length ? { titel: text(titel, 60) || 'Bildremsa', karta: Boolean(karta), dagar: ut } : null;
  } catch { return null; }
}
export const koden = (hash) => /(?:^#|&)r=([A-Za-z0-9_-]+)/.exec(hash || '')?.[1] || null;
