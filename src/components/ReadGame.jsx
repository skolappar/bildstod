import { useEffect, useState } from 'react';
import '../lib/listen.js';
import { getSymbols, KATEGORIER, symbolUrl } from '../lib/api.js';
import { say } from '../lib/ljud.js';

// Reading practice: the child says the word under the picture; Shipholm checks it (nothing is kept).
export default function ReadGame() {
  const [all, setAll] = useState([]);
  const [kat, setKat] = useState('foremal');
  const [sym, setSym] = useState(null);
  const [state, setState] = useState('idle'); // idle | listening | checking | done | error
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => { getSymbols().then(setAll); }, []);
  function next() {
    const pool = all.filter((s) => s.kategori === kat);
    setSym(pool[Math.floor(Math.random() * pool.length)] || null);
    setState('idle'); setResult(null); setErr('');
  }
  useEffect(() => { if (all.length) next(); }, [all, kat]);

  async function say() {
    if (!sym || !window.ShipholmListen) return;
    setErr(''); setState('listening');
    try {
      const rec = await window.ShipholmListen.start({ maxSeconds: 10 });
      setState('checking');
      const r = await rec.check(sym.namn);
      setResult(r); setState('done');
    } catch (e) {
      setErr(e?.reason === 'silent' ? 'Jag hörde inget – försök igen.' : 'Det gick inte att lyssna just nu. Kontrollera mikrofonen och försök igen.');
      setState('error');
    }
  }

  return (
    <div className="game read-game">
      <div className="game-controls">
        <select value={kat} onChange={(e) => setKat(e.target.value)} aria-label="Kategori">
          {KATEGORIER.map(([id, namn]) => <option key={id} value={id}>{namn}</option>)}
        </select>
        <button className="btn ghost" onClick={next}>Nytt ord</button>
      </div>
      {sym && (
        <div className="read-card">
          <button type="button" className="read-picture" onClick={() => say(sym.id)} aria-label="Tryck på bilden för att höra ordet">
            <img src={symbolUrl(sym.id)} alt="" />
          </button>
          <p className="small muted read-hint">Tryck på bilden om du vill höra ordet.</p>
          <p className="read-word">{sym.namn}</p>
          <button className="btn big" onClick={say} disabled={state === 'listening' || state === 'checking'}>
            {state === 'listening' ? '🎤 Lyssnar… säg ordet' : state === 'checking' ? 'Kollar…' : '🎤 Säg ordet'}
          </button>
          {state === 'done' && result && (
            <p className={'read-feedback' + (result.all ? ' good' : '')}>
              {result.all ? '🌟 Rätt! Bra läst!' : `Nästan! Du fick ${Math.round((result.score || 0) * 100)} % rätt.`}
            </p>
          )}
          {state === 'error' && <p className="read-feedback">{err}</p>}
          <p className="notice small">{window.ShipholmListen?.notice}</p>
        </div>
      )}
    </div>
  );
}