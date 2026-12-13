import { useEffect, useState } from 'react';
import { getSymbols, KATEGORIER, symbolUrl } from '../lib/api.js';
import { say } from '../lib/ljud.js';

function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export default function MemoryGame() {
  const [all, setAll] = useState([]);
  const [kat, setKat] = useState('skola');
  const [pairs, setPairs] = useState(6);
  const [deck, setDeck] = useState([]);
  const [open, setOpen] = useState([]);
  const [moves, setMoves] = useState(0);
  const [lock, setLock] = useState(false);

  useEffect(() => { getSymbols().then(setAll); }, []);

  function start() {
    const pool = shuffle(all.filter((s) => s.kategori === kat)).slice(0, pairs);
    const cards = shuffle(pool.flatMap((s) => [{ ...s, key: s.id + 'a' }, { ...s, key: s.id + 'b' }])).map((c) => ({ ...c, matched: false }));
    setDeck(cards); setOpen([]); setMoves(0); setLock(false);
  }
  useEffect(() => { if (all.length) start(); }, [all, kat, pairs]);

  function flip(i) {
    if (lock || deck[i].matched || open.includes(i)) return;
    const next = [...open, i];
    setOpen(next);
    say(deck[i].id);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (deck[a].id === deck[b].id) {
        setDeck((d) => d.map((c, j) => (j === a || j === b ? { ...c, matched: true } : c)));
        setOpen([]);
      } else {
        setLock(true);
        setTimeout(() => { setOpen([]); setLock(false); }, 800);
      }
    }
  }

  const won = deck.length > 0 && deck.every((c) => c.matched);
  return (
    <div className="game">
      <div className="game-controls">
        <select value={kat} onChange={(e) => setKat(e.target.value)} aria-label="Kategori">
          {KATEGORIER.map(([id, namn]) => <option key={id} value={id}>{namn}</option>)}
        </select>
        <select value={pairs} onChange={(e) => setPairs(Number(e.target.value))} aria-label="Antal par">
          {[4, 6, 8].map((n) => <option key={n} value={n}>{n} par</option>)}
        </select>
        <button className="btn ghost" onClick={start}>Blanda om</button>
        <span className="count">{moves} drag</span>
      </div>
      {won && <p className="win">🎉 Alla par hittade på {moves} drag!</p>}
      <div className="memory-grid" style={{ gridTemplateColumns: `repeat(${pairs >= 8 ? 4 : 4}, 1fr)` }}>
        {deck.map((c, i) => {
          const face = c.matched || open.includes(i);
          return (
            <button key={c.key} className={'mem-card' + (face ? ' face' : '') + (c.matched ? ' matched' : '')} onClick={() => flip(i)} aria-label={face ? c.namn : 'Dolt kort'}>
              {face ? <img src={symbolUrl(c.id)} alt={c.namn} /> : <span className="mem-back">?</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}