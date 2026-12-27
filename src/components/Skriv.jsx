import { useEffect, useRef, useState } from 'react';

const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

// The box where a person writes (or says) what will happen. The same one on the start page and by the strip.
export default function Skriv({ onSend, busy = false, andrar = false, rensa = 0 }) {
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [mic, setMic] = useState(false); // after the first drawing: the server does not know the browser
  const recRef = useRef(null);
  useEffect(() => { setMic(Boolean(SR)); return () => recRef.current?.stop(); }, []);
  useEffect(() => { if (rensa) setInput(''); }, [rensa]);

  function toggleMic() {
    if (listening) { recRef.current?.stop(); setListening(false); return; }
    const r = new SR();
    r.lang = 'sv-SE'; r.interimResults = true; r.continuous = false;
    r.onresult = (e) => { let t = ''; for (const res of e.results) t += res[0].transcript; setInput(t); };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    recRef.current = r; r.start(); setListening(true);
  }
  const send = () => { if (input.trim() && !busy) { recRef.current?.stop(); onSend(input.trim()); } };

  return (
    <form className="skriv no-print" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <textarea
        rows={andrar ? 2 : 3}
        maxLength={2000}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
        placeholder={listening ? 'Lyssnar, prata nu' : andrar ? 'Ändra: ”byt glass mot bulle”' : 'Vad ska hända? ”Vi åker buss till simhallen, badar och äter glass.”'}
        aria-label={andrar ? 'Skriv vad som ska ändras' : 'Skriv vad som ska hända'}
      />
      <div className="skriv-knappar">
        {mic && (
          <button type="button" className={'mic' + (listening ? ' on' : '')} onClick={toggleMic} aria-label={listening ? 'Sluta lyssna' : 'Prata in texten'}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">{listening ? <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" /> : <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></g>}</svg>
          </button>
        )}
        <button className="btn primary" type="submit" disabled={busy || !input.trim()}>{busy ? 'Väljer bilder …' : andrar ? 'Ändra' : 'Gör remsa'}</button>
      </div>
    </form>
  );
}
