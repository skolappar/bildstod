import { useCallback, useEffect, useState } from 'react';
import Timer from '../components/Timer.jsx';
import { symbolUrl } from '../lib/api.js';
import { filerFor, sayPost, stop } from '../lib/ljud.js';

const LAGEN = [['alla', 'Alla'], ['nu', 'Nu och sedan'], ['en', 'En i taget']];
const Bild = ({ p }) => (p.id ? <img src={symbolUrl(p.id)} alt="" /> : <span className="visa-utan" />);

// The strip as the child sees it: big pictures, nothing else to read, one thing to press.
export default function VisaView({ schema, onStang }) {
  const [dag, setDag] = useState(0);
  const poster = schema.dagar[dag].poster;
  const [lage, setLage] = useState(schema.karta || poster.length > 2 ? 'alla' : 'nu');
  const [nr, setNr] = useState(0); // the step we are at; poster.length = all done
  const [pekad, setPekad] = useState(null); // on a board: the picture pressed last
  const klar = nr >= poster.length;

  const ga = useCallback((n) => {
    const till = Math.max(0, Math.min(poster.length, n));
    setNr(till);
    if (poster[till]) sayPost(poster[till]); else sayPost({ id: 'klar', text: 'Klart' });
  }, [poster]);

  useEffect(() => {
    if (schema.karta) return undefined;
    const tangent = (e) => {
      if (e.target.closest?.('button') && (e.key === ' ' || e.key === 'Enter')) return;
      if (['ArrowRight', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); ga(nr + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); ga(nr - 1); }
    };
    window.addEventListener('keydown', tangent);
    return () => window.removeEventListener('keydown', tangent);
  }, [ga, nr, schema.karta]);
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onStang(); };
    window.addEventListener('keydown', esc);
    document.documentElement.classList.add('visar');
    return () => { window.removeEventListener('keydown', esc); document.documentElement.classList.remove('visar'); stop(); };
  }, [onStang]);

  // The screen stays on while the strip is shown, and the files are kept for when there is no network.
  useEffect(() => {
    let las = null, slut = false;
    const be = async () => { try { if (document.visibilityState === 'visible') { las = await navigator.wakeLock?.request('screen'); if (slut) las?.release(); } } catch { /* not offered */ } };
    be();
    document.addEventListener('visibilitychange', be);
    navigator.serviceWorker?.controller?.postMessage({ type: 'cache', urls: filerFor([...schema.dagar.flatMap((d) => d.poster), { id: 'klar', text: 'Klart' }]) });
    return () => { slut = true; document.removeEventListener('visibilitychange', be); las?.release?.().catch(() => {}); };
  }, [schema]);

  const helskarm = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())?.catch?.(() => {});

  return (
    <div className={'visa ' + (schema.karta ? 'karta' : lage)} role="dialog" aria-modal="true" aria-label={schema.titel}>
      <header className="visa-topp">
        <button type="button" className="btn small" onClick={onStang}>Stäng</button>
        <h1>{schema.titel}</h1>
        {!schema.karta && poster.length > 1 && (
          <div className="visa-lagen" role="group" aria-label="Hur mycket ska visas">
            {LAGEN.map(([id, namn]) => <button key={id} type="button" className={'chip' + (lage === id ? ' on' : '')} aria-pressed={lage === id} onClick={() => setLage(id)}>{namn}</button>)}
          </div>
        )}
        <Timer />
        <button type="button" className="btn small ghost visa-hel" onClick={helskarm}>Helskärm</button>
      </header>
      {schema.dagar.length > 1 && (
        <div className="visa-dagar">{schema.dagar.map((d, i) => <button key={i} type="button" className={'chip' + (i === dag ? ' on' : '')} onClick={() => { setDag(i); setNr(0); }}>{d.dag}</button>)}</div>
      )}

      {schema.karta ? (
        <ul className="visa-alla" style={{ '--antal': poster.length }}>
          {poster.map((p, i) => (
            <li key={i}><button type="button" className={'visa-kort' + (pekad === i ? ' nu' : '')} aria-pressed={pekad === i} onClick={() => { setPekad(i); sayPost(p); }}><Bild p={p} /><span>{p.text}</span></button></li>
          ))}
        </ul>
      ) : klar ? (
        <div className="visa-klar" role="status">
          <button type="button" className="visa-kort" onClick={() => sayPost({ id: 'klar', text: 'Klart' })}><Bild p={{ id: 'klar' }} /><span>Klart!</span></button>
          <button type="button" className="btn big" onClick={() => ga(0)}>Börja om</button>
        </div>
      ) : lage === 'alla' ? (
        <ol className="visa-alla" style={{ '--antal': poster.length }}>
          {poster.map((p, i) => (
            <li key={i}><button type="button" className={'visa-kort' + (i < nr ? ' gjord' : i === nr ? ' nu' : '')} aria-current={i === nr ? 'step' : undefined} aria-label={p.text + (i < nr ? ', klart' : '')} onClick={() => ga(i)}><Bild p={p} /><span>{p.text}</span></button></li>
          ))}
        </ol>
      ) : (
        <div className="visa-stor">
          <figure><figcaption>{lage === 'nu' ? 'Nu' : `${nr + 1} av ${poster.length}`}</figcaption><button type="button" className="visa-kort nu" onClick={() => sayPost(poster[nr])}><Bild p={poster[nr]} /><span>{poster[nr].text}</span></button></figure>
          {lage === 'nu' && (
            <figure className="sedan"><figcaption>Sedan</figcaption><button type="button" className="visa-kort" onClick={() => sayPost(poster[nr + 1] || { id: 'klar', text: 'Klart' })}><Bild p={poster[nr + 1] || { id: 'klar' }} /><span>{poster[nr + 1]?.text || 'Klart'}</span></button></figure>
          )}
        </div>
      )}

      {!schema.karta && !klar && (
        <footer className="visa-fot">
          <button type="button" className="btn big" disabled={nr === 0} onClick={() => ga(nr - 1)} aria-label="Ett steg tillbaka">←</button>
          <button type="button" className="btn big klar-knapp" onClick={() => ga(nr + 1)}>
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg> Klart
          </button>
        </footer>
      )}
    </div>
  );
}
