import { useMemo, useState } from 'react';
import { KATEGORIER, symbolUrl, till } from '../lib/api.js';
import { KATEGORI_TEXT, kategoriNamn } from '../lib/kategorier.js';
import { katalog } from '../lib/katalog.js';
import { say } from '../lib/ljud.js';
import { sokBilder } from '../lib/sok.js';

const forsta = (k) => katalog.filter((s) => s.kategori === k);

// The library: search everything, or one category at a time – each with an address of its own.
export default function BibliotekView({ kategori = '', onLaggTill }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);
  const [lagd, setLagd] = useState(false);
  const soker = q.trim().length > 0;
  const shown = useMemo(() => (soker ? sokBilder(katalog, q, 120) : kategori ? forsta(kategori) : []), [q, kategori]);
  const valj = (e, s) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); say(s.id); setSel(s); setLagd(false); };

  return (
    <div className="view bibliotek">
      <div className="page-head">
        {kategori && <nav className="crumbs" aria-label="Var du är"><a href={till('bibliotek')}>Bildbibliotek</a> › {kategoriNamn(kategori)}</nav>}
        <h1>{kategori ? `${kategoriNamn(kategori)}: bilder till bildstöd` : 'Bildbibliotek'}</h1>
        <p className="lead">{kategori ? KATEGORI_TEXT[kategori] : `${katalog.length} bilder, fria att skriva ut, dela och använda i eget material. Tryck på en bild så säger den sitt ord.`}</p>
      </div>
      <input className="search wide" type="search" placeholder="Sök bland alla bilder" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Sök bland alla bilder" />

      {(soker || kategori) && (
        <>
          {soker && <p className="muted small" role="status">{shown.length} träffar</p>}
          <div className="bib-grid">
            {shown.map((s) => (
              <a key={s.id} className="symbol-card" href={till('bild/' + s.id)} onClick={(e) => valj(e, s)}>
                <span className="symbol-img"><img src={symbolUrl(s.id)} alt="" loading="lazy" width="150" height="150" /></span>
                <span className="symbol-word">{s.namn}</span>
              </a>
            ))}
          </div>
          {soker && !shown.length && <p>Ingen bild hittades. Prova ett enklare ord, till exempel ”äta” i stället för ”middagsbord”.</p>}
        </>
      )}
      {!soker && (
        <section className="section">
          {kategori && <h2>Andra kategorier</h2>}
          <div className="kat-grid">
            {KATEGORIER.filter(([k]) => k !== kategori).map(([k, namn]) => {
              const s = forsta(k);
              return <a key={k} className="kat-kort" href={till('bibliotek/' + k)}><img src={symbolUrl(KATEGORIBILD[k] || s[0].id)} alt="" width="90" height="90" loading="lazy" /><span>{namn}</span><span className="muted small">{s.length} bilder</span></a>;
            })}
          </div>
        </section>
      )}

      {sel && (
        <div className="detail-backdrop" onClick={() => setSel(null)}>
          <div className="detail" role="dialog" aria-modal="true" aria-label={sel.namn} onClick={(e) => e.stopPropagation()} onKeyDown={(e) => { if (e.key === 'Escape') setSel(null); }}>
            <button type="button" className="byt-close detail-x" onClick={() => setSel(null)} aria-label="Stäng" autoFocus>×</button>
            <button type="button" className="detail-picture" onClick={() => say(sel.id, { force: true })} aria-label={`Lyssna: ${sel.namn}`}><img className="detail-img" src={symbolUrl(sel.id)} alt={sel.namn} /></button>
            <h2>{sel.namn}</h2>
            <div className="detail-actions">
              <button type="button" className="btn primary" onClick={() => { onLaggTill(sel); setLagd(true); }}>{lagd ? 'Tillagd' : 'Lägg i min remsa'}</button>
              <a className="btn" href={till('bild/' + sel.id)}>Ladda ner och mer</a>
            </div>
            {lagd && <p className="small"><a href={till('remsa')}>Öppna remsan</a></p>}
          </div>
        </div>
      )}
    </div>
  );
}
const KATEGORIBILD = { skola: 'skolhus', vardag: 'borsta_tander', instruktioner: 'lyssna', kommunikation: 'jag_vet_inte', behov: 'jag_behover_paus', kanslor: 'glad', socialt: 'high_five', manniskor: 'larare', kroppen: 'hand', platser: 'affar', trafik: 'buss', mat: 'apple', foremal: 'penna', fritid: 'simning', vader: 'solglasogon', tid: 'forst', hogtider: 'tarta' };
