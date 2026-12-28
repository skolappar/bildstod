import { useEffect, useRef, useState } from 'react';
import Knappar from '../components/Knappar.jsx';
import Rad from '../components/Rad.jsx';
import { skicka, till } from '../lib/api.js';
import { antalSteg, arFraga, REPLIKER } from '../lib/kotten.js';
import { forbered, lasRemsan, sagFil, sagRad, stop, useLjud } from '../lib/ljud.js';
import { FELTEXT, useMikrofon } from '../lib/mikrofon.js';
import { medEgnaVal } from '../lib/minne.js';

const POSE = { vila: 'hej', lyssnar: 'lyssnar', hor: 'tanker', tanker: 'tanker', pratar: 'pratar' };
const KNAPP = { vila: 'Tryck och prata', lyssnar: 'Jag lyssnar. Tryck när du är klar.', hor: 'Jag tänker …', tanker: 'Jag tänker …', pratar: 'Tryck om du vill svara nu' };

// Kotten and the child make the strip by talking. Kotten asks one thing at a time; a picture comes for each thing that will happen.
export default function KottenView({ remsa, andra, angra, kanAngra, onVisa }) {
  const steg = antalSteg(remsa);
  const ljud = useLjud();
  const [rad, setRad] = useState(() => (steg ? 'andra' : 'hej')); // the recorded line shown, or null when Kotten says something of its own
  const [svar, setSvar] = useState('');
  const [sagt, setSagt] = useState('');       // what we heard, so that a grown-up sees when it was wrong
  const [lage, setLage] = useState('vila');   // vila | tanker | pratar
  const [fel, setFel] = useState('');
  const [skriver, setSkriver] = useState(false);
  const [text, setText] = useState('');
  const [laser, setLaser] = useState(-1);
  const borjat = useRef(false), historik = useRef([]), tur = useRef(0), nu = useRef(remsa), sjalv = useRef(false);
  nu.current = remsa;
  const mik = useMikrofon({
    onText: (t) => { if (t) prata(t); else if (!sjalv.current) sag('hordeinte'); },
    onFel: (skal) => { setFel(FELTEXT[skal]); setSkriver(true); },
  });
  useEffect(() => () => { tur.current += 1; stop(); }, []);

  // Kotten says a line. A question is followed by listening: that is how people talk.
  async function sag(id, eget) {
    const min = (tur.current += 1);
    setRad(eget ? null : id); setSvar(eget || ''); setLage('pratar'); // to read at once: the voice takes a second or three
    const src = eget ? await forbered(eget) : null;
    if (min !== tur.current) return;
    const hordes = await (eget ? sagFil(src) : sagRad(id));
    if (min !== tur.current) return;
    setLage('vila');
    if (hordes && mik.finns && arFraga(eget || REPLIKER[id])) { sjalv.current = true; mik.lyssna(); }
  }

  async function prata(t) {
    stop(); mik.avbryt();
    const min = (tur.current += 1);
    borjat.current = true;
    setSagt(t); setText(''); setFel(''); setLaser(-1); setLage('tanker');
    const letar = sagRad('letar');
    let ut;
    try { ut = await skicka('kotten', { text: t, nu: nu.current, historik: historik.current }); }
    catch { ut = { rad: 'fel' }; }
    if (min !== tur.current) return;
    if (ut.schema && antalSteg(ut.schema)) andra({ ...medEgnaVal(ut.schema), karta: Boolean(nu.current?.karta) });
    historik.current = [...historik.current, { jag: t, kotten: ut.svar || REPLIKER[ut.rad] || '' }].slice(-6);
    await letar;
    if (min === tur.current) sag(ut.rad, ut.rad ? null : ut.svar);
  }

  function tryck() {
    setFel(''); setLaser(-1);
    if (mik.lage === 'lyssnar') { mik.klar('klar'); return; }
    if (mik.lage === 'hor' || lage === 'tanker') return;
    if (!borjat.current && ljud) { borjat.current = true; sag(steg ? 'andra' : 'hej'); return; } // the first press: Kotten says hello, then listens
    borjat.current = true;
    tur.current += 1; stop(); setLage('vila');
    sjalv.current = false; mik.lyssna();
  }
  const paus = () => { tur.current += 1; stop(); mik.avbryt(); setLage('vila'); };
  const lasUpp = () => { paus(); if (laser >= 0) setLaser(-1); else lasRemsan(remsa.dagar.flatMap((d) => d.poster), setLaser); };
  const nyRemsa = () => { paus(); setLaser(-1); andra(null); historik.current = []; setSagt(''); setFel(''); sag('hej'); };

  const visas = mik.lage !== 'vila' ? mik.lage : lage;
  const upptagen = visas === 'tanker' || visas === 'hor';
  let nr = 0; // the pictures are counted over all days when the strip is read
  return (
    <div className="view kotten">
      <h1>Prata med Kotten</h1>
      <div className="kotten-scen">
        <img src={till(`kotten/${rad === 'oro' && (visas === 'vila' || visas === 'pratar') ? 'lugn' : visas === 'vila' && steg > 0 && !arFraga(rad ? REPLIKER[rad] : svar) ? 'klar' : POSE[visas]}.svg`)} alt="" width="170" height="170" />
        <div>
          <p className="kotten-bubbla" role="status">{rad ? REPLIKER[rad] : svar}</p>
          {rad === 'oro' && <p><a className="btn primary" href="tel:116111">Ring Bris 116 111</a> Är det bråttom, ring <a href="tel:112">112</a>.</p>}
          {sagt && <p className="kotten-sagt small muted">Jag hörde: ”{sagt}”</p>}
        </div>
      </div>

      {steg > 0 && remsa.dagar.map((d, i) => {
        const fran = nr; nr += d.poster.length;
        return <section key={i} className="kotten-remsa">{d.dag !== 'Dagen' && <h2>{d.dag}</h2>}<Rad poster={d.poster} nu={laser - fran} /></section>;
      })}

      <div className="kotten-fot">
        {mik.finns && (
          <button type="button" className={'kotten-mik ' + visas} onClick={tryck} disabled={upptagen} style={{ '--n': mik.niva }}>
            <span aria-hidden="true"><svg viewBox="0 0 24 24" width="40" height="40">{visas === 'lyssnar' ? <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" /> : <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></g>}</svg></span>
            {KNAPP[visas]}
          </button>
        )}
      </div>
      {fel && <p className="flash" role="alert">{fel}</p>}

      {(skriver || !mik.finns) ? (
        <form className="kotten-skriv" onSubmit={(e) => { e.preventDefault(); if (text.trim() && !upptagen) prata(text.trim()); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={400} placeholder="Skriv till Kotten" aria-label="Skriv till Kotten" />
          <button type="submit" className="btn primary" disabled={!text.trim() || upptagen}>Skicka</button>
        </form>
      ) : <p className="kotten-byt"><button type="button" className="link" onClick={() => { paus(); setSkriver(true); }}>Skriv i stället</button></p>}

      {steg > 0 && (
        <Knappar schema={remsa} onVisa={(s) => { paus(); onVisa(s); }}>
          <button type="button" className="btn" onClick={lasUpp}>{laser >= 0 ? 'Sluta läsa' : 'Läs upp remsan'}</button>
          <a className="btn" href={till('remsa')}>Byt bilder och ord</a>
          <button type="button" className="btn ghost" onClick={() => { paus(); angra(); }} disabled={!kanAngra || upptagen}>Ångra</button>
          <button type="button" className="btn ghost" onClick={nyRemsa}>Ny remsa</button>
        </Knappar>
      )}
      <p className="muted small">Kotten lyssnar bara när knappen är röd. Ljudet blir till text hos Shipholm i Sverige, en AI läser texten och en datorröst svarar. Vi sparar det inte. Säg inte namn eller var ni bor.</p>
    </div>
  );
}
