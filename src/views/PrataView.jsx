import { useEffect, useMemo, useState } from 'react';
import BytBild from '../components/BytBild.jsx';
import { bankUrl, symbolUrl, till } from '../lib/api.js';
import { meningLjud, ordLjud, sayOrd, sayRad, stop } from '../lib/ljud.js';
import { lasPrat, sparaPrat } from '../lib/minne.js';
import { egetOrd, KLASSER, LITEN, mening, SIDOR, VANLIGA } from '../lib/prat.js';
import { sparaFiler, useVaken } from '../lib/vaken.js';

const MAX = 12; // words in one sentence
const START = { liten: false, egna: [] };
const EXEMPEL = [['jag', 'vill', 'juice', 'Jag vill ha juice.'], ['jag', 'ont', 'mage', 'Jag har ont i magen.'], ['var_ar', 'mamma', null, 'Var är mamma?']];

const Ruta = ({ w, onTryck }) => (
  <button type="button" className={'prat-ruta ' + (w.eget ? 'folk' : KLASSER[w.k])} onClick={() => onTryck(w)}>
    <img src={symbolUrl(w.b)} alt="" draggable="false" /><span>{w.t}</span>
  </button>
);

function Karta({ val, stor, onStor }) {
  const [sida, setSida] = useState('start');
  const [rad, setRad] = useState([]);
  const [last, setLast] = useState(false); // read aloud: the next word begins a new sentence
  const text = mening(rad);
  const sidor = val.egna.length ? [...SIDOR, { id: 'mina', namn: 'Mina', b: val.egna[0].b, ord: val.egna.map(egetOrd) }] : SIDOR;
  const nu = sidor.find((s) => s.id === sida) || sidor[0];
  const ord = val.liten ? nu.ord.slice(0, LITEN) : nu.ord;
  const halvor = [ord.slice(0, LITEN), ord.slice(LITEN)].filter((h) => h.length);

  const tryck = (w) => {
    sayOrd(w);
    setRad(last ? [w] : rad.length < MAX ? [...rad, w] : rad);
    setLast(false);
  };
  const las = () => { if (!rad.length) return; sayRad(rad, text); setLast(true); setSida('start'); };
  const sudda = () => { stop(); setRad(rad.slice(0, -1)); setLast(false); };
  const rensa = () => { stop(); setRad([]); setLast(false); setSida('start'); };

  return (
    <section className={'prat' + (stor ? ' stor' : '') + (val.liten ? ' liten' : '')} aria-label="Kottens pratkarta">
      <div className="prat-topp">
        <button type="button" className="prat-rad" onClick={las} aria-label={text ? 'Läs: ' + text : 'Meningen är tom'}>
          <span className="prat-bilder">{rad.map((w, i) => <img key={i} src={symbolUrl(w.b)} alt="" />)}</span>
          <span className={'prat-text' + (text ? '' : ' tom')}>{text || 'Tryck på bilderna'}</span>
        </button>
        <button type="button" className="prat-knapp las" onClick={las} disabled={!rad.length}><img src={till('favicon.svg')} alt="" /><span>Säg</span></button>
        <button type="button" className="prat-knapp" onClick={sudda} disabled={!rad.length} aria-label="Ta bort sista bilden">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h12v14H9l-7-7ZM12 9l6 6M18 9l-6 6" /></svg><span>Sudda</span>
        </button>
        <button type="button" className="prat-knapp" onClick={rensa} disabled={!rad.length} aria-label="Börja om med en ny mening">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 4h4M7 7l1 13h8l1-13" /></svg><span>Ny</span>
        </button>
      </div>
      <div className="prat-halvor" key={nu.id}>
        {halvor.map((h, i) => <div key={i} className="prat-rutor">{h.map((w, j) => <Ruta key={w.b + j} w={w} onTryck={tryck} />)}</div>)}
      </div>
      <nav className="prat-sidor" style={{ '--flikar': Math.ceil((sidor.length + 1) / 2) }} aria-label="Sidor med ord">
        {sidor.map((s) => (
          <button key={s.id} type="button" className={'prat-sida' + (s.id === nu.id ? ' on' : '')} aria-pressed={s.id === nu.id} onClick={() => setSida(s.id)}>
            <img src={symbolUrl(s.b)} alt="" /><span>{s.namn}</span>
          </button>
        ))}
        <button type="button" className="prat-sida no-print" onClick={onStor}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={stor ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'} /></svg><span>{stor ? 'Stäng' : 'Stor'}</span>
        </button>
      </nav>
    </section>
  );
}

// The grown-up's part: how many pictures, and words of the child's own.
function Egna({ val, onVal }) {
  const [post, setPost] = useState(null);
  const [namn, setNamn] = useState('');
  const ny = (e) => { e.preventDefault(); const t = namn.trim(); if (t) setPost({ id: null, text: t }); };
  return (
    <>
      <form className="prat-nytt" onSubmit={ny}>
        <label htmlFor="eget-ord">Eget ord, till exempel ett namn eller en favoritsak</label>
        <div><input id="eget-ord" className="search" value={namn} maxLength={24} onChange={(e) => setNamn(e.target.value)} placeholder="Nalle" /><button type="submit" className="btn" disabled={!namn.trim() || val.egna.length >= 24}>Välj bild</button></div>
      </form>
      {post && <BytBild post={post} onPick={(b) => { onVal({ ...val, egna: [...val.egna, { b, t: post.text }] }); setPost(null); setNamn(''); }} onClose={() => setPost(null)} />}
      {val.egna.length > 0 && (
        <ul className="prat-egna">{val.egna.map((e, i) => (
          <li key={i}><img src={symbolUrl(e.b)} alt="" /><span>{e.t}</span><button type="button" className="link danger" onClick={() => onVal({ ...val, egna: val.egna.filter((_, j) => j !== i) })}>Ta bort</button></li>
        ))}</ul>
      )}
    </>
  );
}

export default function PrataView() {
  const [val, setVal] = useState(START);
  const [stor, setStor] = useState(false);
  useEffect(() => { setVal(lasPrat()); if (window.location.hash === '#stor') setStor(true); return stop; }, []);
  useVaken(stor);
  const byt = (v) => { setVal(v); sparaPrat(v); };
  const filer = useMemo(() => [...new Set([...SIDOR.flatMap((s) => [bankUrl(s.b), ...s.ord.flatMap((w) => [bankUrl(w.b), ordLjud(w)])]), ...VANLIGA.map(meningLjud)])].filter(Boolean), []);
  useEffect(() => { if (stor) sparaFiler(filer); }, [stor, filer]);
  useEffect(() => {
    if (!stor) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setStor(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [stor]);

  return (
    <div className="view prata">
      <div className="page-head no-print">
        <h1>Kottens pratkarta</h1>
        <p className="lead">Tryck på bilderna. Kotten läser meningen.</p>
        <p><button type="button" className="btn primary" onClick={() => setStor(true)}>Visa stort för barnet</button></p>
      </div>
      <Karta val={val} stor={stor} onStor={() => setStor(!stor)} />

      <section className="section no-print">
        <h2>Anpassa för barnet</h2>
        <div className="chips" role="group" aria-label="Antal bilder på varje sida">
          {[[true, '12 bilder'], [false, '24 bilder']].map(([l, t]) => <button key={t} type="button" className={'chip' + (val.liten === l ? ' on' : '')} aria-pressed={val.liten === l} onClick={() => byt({ ...val, liten: l })}>{t}</button>)}
        </div>
        <p>Börja gärna med 12. När du byter till 24 ligger de första kvar på samma plats.</p>
        <Egna val={val} onVal={byt} />
        <p><a href={till('figur')}>Gör barnets egen figur</a>, så är det barnet som är med på bilderna.</p>
        <p className="muted small">Dina val sparas bara i den här webbläsaren. En ovanlig mening skickas som text till vår röst för att läsas upp. Den sparas inte.</p>
        <p><button type="button" className="btn" onClick={() => window.print()}>Skriv ut sidan som karta</button></p>
      </section>

      <section className="section no-print">
        <h2>Så blir bilderna en mening</h2>
        <ul className="prat-ex">{EXEMPEL.map(([a, b, c, t]) => (
          <li key={t}><span aria-hidden="true">{[a, b, c].filter(Boolean).map((id) => <img key={id} src={symbolUrl(id)} alt="" width="64" height="64" loading="lazy" />)}</span><strong>{t}</strong></li>
        ))}</ul>
        <h2>Så kommer ni i gång</h2>
        <ol>
          <li><strong>Visa själv först.</strong> Peka på kartan när du pratar: ”Vill <em>du</em> ha <em>juice</em>?” Kräv inget svar.</li>
          <li><strong>Ha den framme jämt,</strong> inte bara när ni övar.</li>
          <li><strong>Vänta.</strong> Räkna tyst till tio. Det tar tid att hitta orden.</li>
          <li><strong>Svara på det barnet säger,</strong> även när svaret är nej. Då märker barnet att kartan fungerar.</li>
        </ol>
        <p>Pratkartan är ett bildstöd, inte en behandling. En logoped kan hjälpa er att välja rätt sätt att kommunicera.</p>
        <p>Pratkartan fungerar utan nät när du har öppnat den stor en gång. Lägg gärna till sidan på hemskärmen.</p>
      </section>
    </div>
  );
}
