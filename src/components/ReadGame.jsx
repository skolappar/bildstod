import { useEffect, useRef, useState } from 'react';
import { getSymbols, KATEGORIER, symbolUrl } from '../lib/api.js';
import { say, stop } from '../lib/ljud.js';

// Reading practice: the child says the word under the picture; Shipholm checks it (nothing is kept).
export default function ReadGame() {
  const [all, setAll] = useState([]);
  const [kat, setKat] = useState('foremal');
  const [sym, setSym] = useState(null);
  const [state, setState] = useState('idle'); // idle | listening | checking | done | error
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');
  const [notice, setNotice] = useState('');
  const rec = useRef(null);
  const klocka = useRef(0);

  useEffect(() => {
    getSymbols().then(setAll);
    import('../lib/listen.js').then(() => setNotice(window.ShipholmListen.notice)); // needs a browser
    return () => { clearTimeout(klocka.current); rec.current?.cancel(); };
  }, []);
  function next() {
    const pool = all.filter((s) => s.kategori === kat);
    setSym(pool[Math.floor(Math.random() * pool.length)] || null);
    setState('idle'); setResult(null); setErr('');
  }
  useEffect(() => { if (all.length) next(); }, [all, kat]);

  // One press starts, the next one (or five seconds) ends and checks the word.
  async function lyssna() {
    if (!sym || !window.ShipholmListen) return;
    stop(); setErr(''); setResult(null); setState('listening');
    try {
      rec.current = await window.ShipholmListen.start({ maxSeconds: 10 });
      klocka.current = setTimeout(kolla, 5000);
    } catch (e) { fel(e); }
  }
  async function kolla() {
    clearTimeout(klocka.current);
    const r = rec.current;
    if (!r) return;
    rec.current = null;
    setState('checking');
    try { setResult(await r.check(sym.namn)); setState('done'); } catch (e) { fel(e); }
  }
  function fel(e) {
    setErr(e?.reason === 'silent' ? 'Jag hörde inget. Försök igen.' : 'Det gick inte att lyssna just nu. Kontrollera mikrofonen och försök igen.');
    setState('error');
  }

  return (
    <div className="game read-game">
      <div className="game-controls">
        <select value={kat} onChange={(e) => setKat(e.target.value)} aria-label="Kategori">
          {KATEGORIER.map(([id, namn]) => <option key={id} value={id}>{namn}</option>)}
        </select>
        <button className="btn ghost" onClick={next} disabled={state === 'listening' || state === 'checking'}>Nytt ord</button>
      </div>
      {sym && (
        <div className="read-card">
          <button type="button" className="read-picture" onClick={() => say(sym.id)} aria-label="Tryck på bilden för att höra ordet">
            <img src={symbolUrl(sym.id)} alt="" />
          </button>
          <p className="small muted read-hint">Tryck på bilden om du vill höra ordet.</p>
          <p className="read-word">{sym.namn}</p>
          <button className={'btn big' + (state === 'listening' ? ' primary' : '')} onClick={state === 'listening' ? kolla : lyssna} disabled={state === 'checking'}>
            {state === 'listening' ? 'Lyssnar. Tryck när du är klar' : state === 'checking' ? 'Kollar …' : 'Säg ordet'}
          </button>
          {state === 'done' && result && (
            <p className={'read-feedback' + (result.all ? ' good' : '')}>
              {result.all ? 'Rätt!' : `Nästan! Du fick ${Math.round((result.score || 0) * 100)} % rätt.`}
            </p>
          )}
          {state === 'error' && <p className="read-feedback">{err}</p>}
          <p className="notice small">{notice}</p>
        </div>
      )}
    </div>
  );
}