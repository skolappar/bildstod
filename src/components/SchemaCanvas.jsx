import { useState } from 'react';
import { symbolUrl } from '../lib/api.js';
import { say } from '../lib/ljud.js';

// The A4 sheet: a grid of picture cells you can fill, reorder and edit.
export default function SchemaCanvas({ poster, cols, cap, onChange, onByt, titel, dag }) {
  const [over, setOver] = useState(-1);

  function dropAt(e, i) {
    e.preventDefault();
    setOver(-1);
    const fromCell = e.dataTransfer.getData('text/cell');
    const symId = e.dataTransfer.getData('text/symbol');
    let next = [...poster];
    if (fromCell !== '') {
      const from = Number(fromCell);
      const [moved] = next.splice(from, 1);
      const target = from < i ? i - 1 : i;
      next.splice(target, 0, moved);
    } else if (symId) {
      const existing = next.findIndex((p) => p.id === symId);
      if (existing !== -1) next.splice(existing, 1);
      next.splice(Math.min(i, next.length), 0, { id: symId, text: '' });
    }
    onChange(next.slice(0, cap));
  }

  const slots = Array.from({ length: cap });
  return (
    <div className="a4-sheet" id="sheet">
      <div className="sheet-head">
        <span className="sheet-title">{titel || 'Schema'}</span>
        {dag && dag !== 'Dagen' && <span className="sheet-day">{dag}</span>}
      </div>
      <div className="sheet-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {slots.map((_, i) => {
          const p = poster[i];
          if (p) {
            return (
              <div
                key={i}
                className={'cell filled' + (over === i ? ' over' : '')}
                draggable
                onDragStart={(e) => { e.dataTransfer.setData('text/cell', String(i)); e.dataTransfer.effectAllowed = 'move'; }}
                onDragOver={(e) => { e.preventDefault(); setOver(i); }}
                onDragLeave={() => setOver(-1)}
                onDrop={(e) => dropAt(e, i)}
              >
                <button className="cell-x no-print" onClick={() => onChange(poster.filter((_, j) => j !== i))} aria-label="Ta bort">×</button>
                {onByt && <button className="cell-byt no-print" onClick={() => onByt(i)}>Byt</button>}
                <span
                  className="cell-img"
                  role="button"
                  tabIndex={0}
                  onClick={() => (p.id ? say(p.id) : onByt?.(i))}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (p.id) say(p.id); else onByt?.(i); } }}
                  aria-label={p.id ? `${p.text || p.id} – tryck för att höra ordet` : `${p.text}: bild saknas, tryck för att välja`}
                >
                  {p.id ? <img src={symbolUrl(p.id)} alt="" draggable={false} /> : <span className="cell-saknas no-print">Välj bild</span>}
                </span>
                <input
                  className="cell-text"
                  value={p.text}
                  placeholder={p.id || ''}
                  onChange={(e) => onChange(poster.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))}
                  aria-label="Text under bilden"
                />
              </div>
            );
          }
          return (
            <div
              key={i}
              className={'cell empty' + (over === i ? ' over' : '')}
              onDragOver={(e) => { e.preventDefault(); setOver(i); }}
              onDragLeave={() => setOver(-1)}
              onDrop={(e) => dropAt(e, i)}
            >
              <span className="plus" aria-hidden="true">+</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}