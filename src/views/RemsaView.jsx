import { useEffect, useRef, useState } from 'react';
import { chat, symbolUrl, till } from '../lib/api.js';
import { kodIBruk } from '../lib/figur.js';
import { deleteSaved, getSaved, medEgnaVal, saveSchema } from '../lib/minne.js';
import { MALLAR } from '../lib/mallar.js';
import Remsa from '../components/Remsa.jsx';
import Skriv from '../components/Skriv.jsx';
import Knappar from '../components/Knappar.jsx';
import MallKort from '../components/MallKort.jsx';

export const EXEMPEL = [
  'I morgon åker vi buss till tandläkaren. Tandläkaren räknar dina tänder och sen köper vi en glass.',
  'Rasten är slut om fem minuter. Då går vi in, hänger upp jackan och sätter oss på vår plats.',
  'Morgonrutin för ett barn på fyra år',
];
const antal = (s) => (s ? s.dagar.reduce((n, d) => n + d.poster.length, 0) : 0);

export function Sparade({ onOppna }) {
  const [lista, setLista] = useState([]);
  useEffect(() => setLista(getSaved()), []);
  if (!lista.length) return null;
  return (
    <section className="section no-print">
      <h2>Mina sparade remsor</h2>
      <ul className="sparade">
        {lista.map((s) => (
          <li key={s.id}>
            <button type="button" className="link" onClick={() => onOppna(s.data)}>{s.titel}</button>
            <button type="button" className="link danger small" onClick={() => { if (window.confirm(`Ta bort ”${s.titel}”?`)) { deleteSaved(s.id); setLista(getSaved()); } }}>Ta bort</button>
          </li>
        ))}
      </ul>
      <p className="small muted">De finns bara i den här webbläsaren.</p>
    </section>
  );
}

// Say what will happen in ordinary Swedish -> a strip. Then change it the same way, or press a picture.
export default function RemsaView({ remsa, andra, angra, kanAngra, start, onStartad, onVisa, onArk }) {
  const [svar, setSvar] = useState('');
  const [busy, setBusy] = useState(false);
  const [lang, setLang] = useState(false);
  const [rensa, setRensa] = useState(0);
  const startad = useRef(false);
  const klar = antal(remsa) > 0;

  useEffect(() => {
    if (!busy) { setLang(false); return undefined; }
    const t = setTimeout(() => setLang(true), 8000);
    return () => clearTimeout(t);
  }, [busy]);
  // Written on the start page: begin at once, with a strip of its own.
  useEffect(() => {
    if (!start || startad.current) return;
    startad.current = true;
    onStartad();
    send(start, null);
  }, []);

  async function send(text, nu = klar ? remsa : null) {
    if (busy) return;
    setBusy(true); setSvar('');
    try {
      const out = await chat(text, nu);
      if (antal(out.schema)) { andra({ ...medEgnaVal(out.schema), karta: Boolean(nu?.karta) }); setRensa((n) => n + 1); }
      setSvar(out.reply);
    } catch {
      setSvar('Det gick inte att nå servern just nu. Prova igen om en stund, eller börja från en färdig remsa.');
    }
    setBusy(false);
  }
  function spara() {
    try { saveSchema(remsa.titel, remsa); setSvar('Sparad i den här webbläsaren. Du hittar den på startsidan.'); }
    catch { setSvar('Det gick inte att spara i den här webbläsaren.'); }
  }

  return (
    <div className={'chat-view' + (klar ? ' har-remsa' : '')}>
      {!klar && (
        <div className="chat-intro no-print">
          <h1>Skriv vad som ska hända</h1>
          <p className="lead">Skriv som du skulle säga det. Du får en bild per steg, och kan byta varje bild.</p>
        </div>
      )}
      {klar && <Remsa schema={remsa} onChange={andra} />}

      <p className="chat-svar no-print" role="status">
        {busy ? (lang ? 'Väljer bilder. Det kan ta upp till en minut.' : 'Läser och väljer bilder …') : svar}
      </p>

      {klar && (
        <Knappar schema={remsa} onVisa={onVisa}>
          <button type="button" className="btn" onClick={spara}>Spara</button>
          <button type="button" className="btn ghost" onClick={() => { angra(); setSvar(''); }} disabled={!kanAngra || busy}>Ångra</button>
          <button type="button" className="btn ghost" onClick={() => onArk(remsa)}>Flytta om på ett A4-ark</button>
          <button type="button" className="btn ghost" onClick={() => { andra(null); setSvar(''); }} disabled={busy}>Ny remsa</button>
        </Knappar>
      )}

      {klar && <p className="figur-tips small no-print"><img src={symbolUrl('vinka')} alt="" width="56" height="56" /><a href={till('figur')}>{kodIBruk() ? 'Ändra figuren på bilderna' : 'Gör barnets egen figur, så är barnet med på bilderna'}</a></p>}

      <Skriv onSend={(t) => send(t)} busy={busy} andrar={klar} rensa={rensa} />
      <p className="muted small no-print">En AI läser texten och väljer bilder, och en datorröst kan läsa upp den. Vi sparar den inte. Skriv ”barnet” i stället för namn.</p>

      {!klar && (
        <>
          <div className="chat-examples no-print">
            <p className="muted">Prova till exempel:</p>
            {EXEMPEL.map((ex) => <button key={ex} type="button" className="example" disabled={busy} onClick={() => send(ex, null)}>{ex}</button>)}
          </div>
          <Sparade onOppna={andra} />
          <section className="section no-print">
            <h2>Eller börja från en färdig</h2>
            <div className="mall-grid">{MALLAR.slice(0, 4).map((m) => <MallKort key={m.id} m={m} />)}</div>
            <p><a href={till('bildschema')}>Alla färdiga bildscheman</a></p>
          </section>
        </>
      )}
    </div>
  );
}
