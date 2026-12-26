import { useEffect, useRef, useState } from 'react';
import { chat } from '../lib/api.js';
import { medEgnaVal, minnsVal, saveSchema } from '../lib/minne.js';
import Remsa from '../components/Remsa.jsx';

const EXAMPLES = [
  'Imorgon ska vi till tandläkaren. Vi åker buss dit, tandläkaren räknar dina tänder och sen köper vi en glass.',
  'Rasten är slut om fem minuter. Då går vi in, hänger av oss jackan och sätter oss på vår plats.',
  'Morgonrutin för ett barn på fyra år',
];
const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
const antal = (s) => (s ? s.dagar.reduce((n, d) => n + d.poster.length, 0) : 0);

// Say what will happen in ordinary Swedish -> a strip. Then change it the same way, or press a picture.
export default function ChatView({ remsa, setRemsa, onSchema }) {
  const [input, setInput] = useState('');
  const [svar, setSvar] = useState('');
  const [busy, setBusy] = useState(false);
  const [lang, setLang] = useState(false);
  const [listening, setListening] = useState(false);
  const [innan, setInnan] = useState([]);
  const recRef = useRef(null);
  const klar = antal(remsa) > 0;

  useEffect(() => {
    if (!busy) { setLang(false); return undefined; }
    const t = setTimeout(() => setLang(true), 8000);
    return () => clearTimeout(t);
  }, [busy]);
  useEffect(() => () => recRef.current?.stop(), []);

  // Typing in a card is not a step of its own to undo.
  function andra(ny, skriver) { if (!skriver) setInnan((l) => [...l.slice(-19), remsa]); setRemsa(ny); }
  function angra() {
    const forra = innan[innan.length - 1];
    // A swap taken back is not what the person wants next time either.
    const nu = new Map((remsa?.dagar || []).flatMap((d) => d.poster).map((p) => [p.text, p.id]));
    for (const p of (forra?.dagar || []).flatMap((d) => d.poster)) if (p.id && nu.has(p.text) && nu.get(p.text) !== p.id) minnsVal(p.text, p.id);
    setRemsa(forra); setInnan((l) => l.slice(0, -1)); setSvar('');
  }

  function toggleMic() {
    if (listening) { recRef.current?.stop(); setListening(false); return; }
    const r = new SR();
    r.lang = 'sv-SE'; r.interimResults = true; r.continuous = false;
    r.onresult = (e) => { let t = ''; for (const res of e.results) t += res[0].transcript; setInput(t); };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    recRef.current = r; r.start(); setListening(true);
  }

  async function send(text) {
    const meddelande = (text ?? input).trim();
    if (!meddelande || busy) return;
    setBusy(true); setSvar('');
    try {
      const out = await chat(meddelande, klar ? remsa : null);
      if (antal(out.schema)) { andra(medEgnaVal(out.schema)); setInput(''); }
      setSvar(out.reply);
    } catch {
      setSvar('Det gick inte att nå servern just nu. Prova igen om en stund, eller bygg själv under Schema.');
    }
    setBusy(false);
  }

  function spara() {
    try { saveSchema(remsa.titel, remsa); setSvar('Sparad på den här enheten. Du hittar den under Schema.'); }
    catch { setSvar('Det gick inte att spara i den här webbläsaren.'); }
  }

  return (
    <div className={'chat-view' + (klar ? ' har-remsa' : '')}>
      {!klar && (
        <div className="chat-intro no-print">
          <h1>Berätta vad som ska hända</h1>
          <p className="lead">Skriv som du brukar, så blir det en bildremsa. Sedan kan du byta varje bild.</p>
        </div>
      )}

      {klar && <Remsa schema={remsa} onChange={andra} />}

      <p className="chat-svar no-print" role="status">
        {busy ? (lang ? 'Väljer bilder … det kan ta upp till en minut.' : 'Läser och väljer bilder …') : svar}
      </p>

      {klar && (
        <div className="remsa-knappar no-print">
          <button className="btn primary" onClick={() => window.print()}>Skriv ut</button>
          <button className="btn" onClick={spara}>Spara</button>
          <button className="btn" onClick={() => onSchema(remsa)}>Lägg på A4-ark</button>
          <button className="btn ghost" onClick={angra} disabled={!innan.length || busy}>Ångra</button>
          <button className="btn ghost" onClick={() => { andra(null); setSvar(''); setInput(''); }} disabled={busy}>Ny remsa</button>
        </div>
      )}

      <form className="chat-input no-print" onSubmit={(e) => { e.preventDefault(); send(); }}>
        {SR && (
          <button type="button" className={'mic' + (listening ? ' on' : '')} onClick={toggleMic} aria-label={listening ? 'Sluta lyssna' : 'Prata in texten'}>
            {listening ? '⏹' : '🎤'}
          </button>
        )}
        <textarea
          rows={klar ? 2 : 3}
          maxLength={2000}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder={listening ? 'Lyssnar, prata nu' : klar ? 'Ändra: ”byt glass mot bulle”' : 'Vad ska hända?'}
          aria-label={klar ? 'Skriv vad som ska ändras' : 'Skriv vad som ska hända'}
        />
        <button className="btn primary" type="submit" disabled={busy || !input.trim()}>{klar ? 'Ändra' : 'Gör remsa'}</button>
      </form>
      <p className="muted small no-print">Texten läses av en AI. Skriv ”barnet” i stället för namn.</p>

      {!klar && (
        <div className="chat-examples no-print">
          <p className="muted">Prova till exempel:</p>
          {EXAMPLES.map((ex) => <button key={ex} className="example" disabled={busy} onClick={() => { setInput(ex); send(ex); }}>{ex}</button>)}
        </div>
      )}
    </div>
  );
}
