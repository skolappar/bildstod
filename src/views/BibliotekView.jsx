import { useEffect, useMemo, useState } from 'react';
import { getSymbols, KATEGORIER, symbolUrl } from '../lib/api.js';
import SymbolCard from '../components/SymbolCard.jsx';
import { say } from '../lib/ljud.js';
import { sokBilder } from '../lib/sok.js';

export default function BibliotekView({ kategori = '', onOpen }) {
  const [all, setAll] = useState([]);
  const [q, setQ] = useState('');
  const [kat, setKat] = useState(kategori);
  const [sel, setSel] = useState(null);

  useEffect(() => { getSymbols().then(setAll); }, []);
  const shown = useMemo(() => {
    const list = q.trim() ? sokBilder(all, q, all.length) : all;
    return kat ? list.filter((s) => s.kategori === kat) : list;
  }, [all, q, kat]);

  return (
    <div className="bibliotek">
      <div className="page-head">
        <h1>Bildbiblioteket</h1>
        <p className="lead">Alla bilder är fria att använda, skriva ut och dela. En bild = en handling eller ett ting. Tryck på en bild så säger den sitt ord.</p>
      </div>
      <input className="search wide" type="search" placeholder="Sök i hela biblioteket…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Sök" />
      <div className="chips kat-chips">
        <button className={'chip' + (!kat ? ' on' : '')} onClick={() => setKat('')}>Alla ({all.length})</button>
        {KATEGORIER.map(([id, namn]) => <button key={id} className={'chip' + (kat === id ? ' on' : '')} onClick={() => setKat(id)}>{namn}</button>)}
      </div>
      <div className="bib-grid">
        {shown.map((s) => <SymbolCard key={s.id} symbol={s} onClick={(x) => { say(x.id); setSel(x); }} />)}
        {!shown.length && <p className="muted">Inga träffar.</p>}
      </div>

      {sel && (
        <div className="detail-backdrop" onClick={() => setSel(null)}>
          <div className="detail" onClick={(e) => e.stopPropagation()}>
            <button className="cell-x" onClick={() => setSel(null)} aria-label="Stäng">×</button>
            <button className="detail-picture" onClick={() => say(sel.id, { force: true })} aria-label={`${sel.namn} – tryck för att höra ordet`}>
              <img className="detail-img" src={symbolUrl(sel.id)} alt={sel.namn} />
            </button>
            <h2>{sel.namn}</h2>
            <p className="muted">{KATEGORIER.find(([id]) => id === sel.kategori)?.[1] || sel.kategori}</p>
            <p className="small">Sökord: {(sel.sokord || []).join(', ')}</p>
            <div className="detail-actions">
              <button className="btn" onClick={() => say(sel.id, { force: true })}>🔊 Lyssna</button>
              <a className="btn primary" href={import.meta.env.BASE_URL + 'bild/' + sel.id} onClick={(e) => { if (onOpen) { e.preventDefault(); onOpen(sel.id); } }}>Bildens sida</a>
              <a className="btn ghost" href={symbolUrl(sel.id)} download={sel.id + '.svg'}>Ladda ner SVG</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}