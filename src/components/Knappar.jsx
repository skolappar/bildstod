import { useState } from 'react';
import Utskrift from './Utskrift.jsx';
import { packa } from '../lib/dela.js';
import { till } from '../lib/api.js';
import { kodIBruk } from '../lib/figur.js';

// What to do with a strip, the same everywhere: show it, print it, share it.
export default function Knappar({ schema, onVisa, children }) {
  const [skriver, setSkriver] = useState(false);
  const [svar, setSvar] = useState('');

  async function dela() {
    const url = window.location.origin + till('visa') + '#r=' + packa(schema) + (kodIBruk() ? '&f=' + kodIBruk() : '');
    // A phone has its own way to share; on a computer the link is copied.
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: schema.titel, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); setSvar(`Länken är kopierad. Den som öppnar den ser remsan${kodIBruk() ? ' med er figur' : ''}.`); }
    catch { window.prompt('Kopiera länken:', url); }
  }

  return (
    <div className="knappar no-print">
      <div className="remsa-knappar">
        <button type="button" className="btn primary" onClick={() => onVisa(schema)}>Visa för barnet</button>
        <button type="button" className="btn" aria-expanded={skriver} onClick={() => setSkriver(!skriver)}>Skriv ut</button>
        <button type="button" className="btn" onClick={dela}>Dela länk</button>
        {children}
      </div>
      {svar && <p className="flash" role="status">{svar}</p>}
      {skriver && <Utskrift schema={schema} onClose={() => setSkriver(false)} />}
    </div>
  );
}
