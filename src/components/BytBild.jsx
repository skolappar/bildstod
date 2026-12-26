import { useMemo, useState } from 'react';
import katalog from '../../public/bilder/manifest.json';
import { symbolUrl } from '../lib/api.js';
import { sokBilder } from '../lib/sok.js';

const namn = new Map(katalog.map((s) => [s.id, s.namn]));

// Swap one picture: the suggestions first, one press each, and a search over the whole library.
export default function BytBild({ post, onPick, onClose, children }) {
  const [q, setQ] = useState('');
  const forslag = useMemo(() => {
    const egna = post.alternativ || [];
    if (egna.length) return egna;
    return sokBilder(katalog, post.text, 7).map((s) => s.id).filter((id) => id !== post.id).slice(0, 6);
  }, [post]);
  const visa = q.trim() ? sokBilder(katalog, q, 12).map((s) => s.id) : forslag;

  return (
    <section className="byt no-print" aria-label={'Byt bild för ' + (post.text || 'steget')}>
      <div className="byt-head">
        <h3>{post.id ? 'Byt bild' : 'Välj bild'}: {post.text || 'nytt steg'}</h3>
        <button type="button" className="byt-close" onClick={onClose} aria-label="Stäng">×</button>
      </div>
      <div className="byt-grid">
        {visa.map((id) => (
          <button type="button" key={id} className="byt-val" onClick={() => onPick(id)}>
            <img src={symbolUrl(id)} alt="" />
            <span>{namn.get(id) || id}</span>
          </button>
        ))}
        {!visa.length && <p className="muted small">{q.trim() ? 'Ingen bild hittades. Prova ett enklare ord.' : 'Sök efter en bild som passar.'}</p>}
      </div>
      <input className="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Sök bland alla bilder" aria-label="Sök bland alla bilder" />
      {children}
    </section>
  );
}
