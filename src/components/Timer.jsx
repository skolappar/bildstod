import { useEffect, useState } from 'react';
import { pling } from '../lib/ljud.js';

const VAL = [1, 2, 5, 10, 15, 20];

// Time a child can see: a red disc that shrinks until it is gone.
export default function Timer() {
  const [oppen, setOppen] = useState(false);
  const [slut, setSlut] = useState(null); // { till, langd } in ms
  const [nu, setNu] = useState(0);

  useEffect(() => {
    if (!slut) return undefined;
    const t = setInterval(() => {
      const n = Date.now();
      setNu(n);
      if (n >= slut.till) { clearInterval(t); pling(); }
    }, 250);
    return () => clearInterval(t);
  }, [slut]);

  if (!slut) {
    return (
      <div className="timer-val">
        {oppen
          ? <>{VAL.map((m) => <button key={m} type="button" className="btn small" onClick={() => { const n = Date.now(); setNu(n); setSlut({ till: n + m * 60000, langd: m * 60000 }); setOppen(false); }}>{m} min</button>)}<button type="button" className="btn small ghost" onClick={() => setOppen(false)}>Avbryt</button></>
          : <button type="button" className="btn small" onClick={() => setOppen(true)}>Timer</button>}
      </div>
    );
  }
  const kvar = Math.max(0, slut.till - nu), del = kvar / slut.langd;
  const v = del * 2 * Math.PI, x = 50 - 42 * Math.sin(v), y = 50 - 42 * Math.cos(v);
  const min = Math.ceil(kvar / 60000);
  return (
    <button type="button" className="timer" onClick={() => setSlut(null)} aria-label={kvar ? `${min} ${min === 1 ? 'minut' : 'minuter'} kvar. Tryck för att stänga av timern` : 'Tiden är slut. Tryck för att stänga'}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#fff" stroke="#1a365d" strokeWidth="4" />
        {del >= 0.999 ? <circle cx="50" cy="50" r="42" fill="#d64545" /> : del > 0 && <path d={`M50 50V8A42 42 0 ${del > 0.5 ? 1 : 0} 0 ${x} ${y}Z`} fill="#d64545" />}
      </svg>
      <span>{kvar ? (kvar < Math.min(60000, slut.langd / 4) ? 'Snart slut' : `${min} min`) : 'Slut'}</span>
    </button>
  );
}
