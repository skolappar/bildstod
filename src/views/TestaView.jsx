import { useEffect, useRef, useState } from 'react';
import { json, skicka, symbolUrl, till } from '../lib/api.js';
import { bildMed } from '../lib/katalog.js';

const ALDRAR = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const bildUrl = (b) => symbolUrl(b.id) + '&v=' + b.v; // the picture that is tested, never an older one kept in the browser

// One child, fifteen pictures. The word is never on the screen, not even in the address of the page.
export default function TestaView() {
  const [om, setOm] = useState({ alder: '', bildstod: false, sprak: false, kod: '', samtycke: false });
  const [bilder, setBilder] = useState(null); // the test under way
  const [nr, setNr] = useState(0);
  const [svar, setSvar] = useState([]);
  const [text, setText] = useState('');
  const [lage, setLage] = useState('start'); // start | test | skickar | fel | klart | borta
  const [fel, setFel] = useState('');
  const [kvitto, setKvitto] = useState(null);
  const falt = useRef(null);
  const pagar = lage === 'test' || lage === 'skickar' || lage === 'fel';

  useEffect(() => {
    if (!pagar) return undefined;
    document.documentElement.classList.add('visar');
    const kvar = (e) => { e.preventDefault(); };
    window.addEventListener('beforeunload', kvar);
    return () => { document.documentElement.classList.remove('visar'); window.removeEventListener('beforeunload', kvar); };
  }, [pagar]);
  useEffect(() => { // the next picture is there when the child is ready
    if (bilder?.[nr + 1]) new Image().src = bildUrl(bilder[nr + 1]);
  }, [bilder, nr]);

  async function borja(e) {
    e.preventDefault();
    setFel('');
    try {
      const { bilder: b } = await json('test/nytt');
      setBilder(b); setNr(0); setSvar([]); setText(''); setKvitto(null); setLage('test');
    } catch { setFel('Testet gick inte att hämta. Kontrollera nätet och försök igen.'); }
  }
  async function sand(allt) {
    setLage('skickar'); setFel('');
    try {
      const r = await skicka('test', { ...om, alder: Number(om.alder), svar: allt });
      setKvitto(r.kvitto); setLage('klart');
    } catch (e) { setFel(e.svar || 'Svaren kom inte fram.'); setLage('fel'); }
  }
  function nasta(vadBarnetSa) {
    const b = bilder[nr], allt = [...svar, { id: b.id, v: b.v, ovning: b.ovning, svar: vadBarnetSa }];
    setSvar(allt); setText('');
    if (nr + 1 < bilder.length) { setNr(nr + 1); falt.current?.blur(); } else sand(allt);
  }
  const bakat = () => { const f = svar[nr - 1]; setSvar(svar.slice(0, -1)); setNr(nr - 1); setText(f.svar); };
  const avbryt = () => { if (!svar.length || window.confirm('Avbryta testet? Inget sparas.')) { setLage('start'); setBilder(null); } };

  if (pagar) {
    const b = bilder[nr];
    return (
      <div className="visa testa" role="dialog" aria-modal="true" aria-label="Testa bilderna">
        <header className="visa-topp">
          <button type="button" className="btn small" onClick={avbryt}>Avbryt</button>
          <progress max={bilder.length} value={lage === 'test' ? nr : bilder.length} aria-label={`Bild ${nr + 1} av ${bilder.length}`} />
          {nr > 0 && lage === 'test' && <button type="button" className="btn small" onClick={bakat}>Tillbaka</button>}
        </header>
        {lage === 'test' && (
          <>
            <div className="testa-bild"><img key={b.id} src={bildUrl(b)} alt="Bild att gissa" /></div>
            <form className="testa-svar" onSubmit={(e) => { e.preventDefault(); if (text.trim()) nasta(text); }}>
              <label htmlFor="testa-ord">Fråga: <strong>Vad är det här?</strong> eller <strong>Vad händer här?</strong></label>
              <div className="testa-rad">
                <input id="testa-ord" ref={falt} value={text} onChange={(e) => setText(e.target.value)} maxLength={80} placeholder="Skriv barnets ord" autoComplete="off" autoCapitalize="off" spellCheck="false" enterKeyHint="next" />
                <button type="submit" className="btn primary" disabled={!text.trim()}>{nr + 1 < bilder.length ? 'Nästa' : 'Klart'}</button>
                <button type="button" className="btn" onClick={() => nasta('')}>Vet inte</button>
              </div>
            </form>
          </>
        )}
        {lage === 'skickar' && <p className="testa-mitt" role="status">Skickar…</p>}
        {lage === 'fel' && <div className="testa-mitt" role="alert"><p>{fel} Svaren finns kvar här.</p><button type="button" className="btn primary big" onClick={() => sand(svar)}>Skicka igen</button></div>}
      </div>
    );
  }

  if (lage === 'klart' || lage === 'borta') {
    return (
      <div className="view page-head testa-klart">
        <h1>{lage === 'klart' ? 'Tack!' : 'Svaren är borttagna'}</h1>
        {lage === 'klart' && <p className="lead">Svaren är sparade. Så här var bilderna tänkta. Det är bilden som testas, inte barnet.</p>}
        {lage === 'klart' && (
          <ul className="testa-facit">
            {bilder.map((b, i) => <li key={b.id}><img src={bildUrl(b)} alt="" width="72" height="72" /><span><strong>{bildMed.get(b.id)?.namn}</strong><br />{svar[i].svar || 'Vet inte'}</span></li>)}
          </ul>
        )}
        <p className="remsa-knappar">
          <button type="button" className="btn primary" onClick={() => { setOm({ ...om, alder: '', bildstod: false, sprak: false, samtycke: false }); setFel(''); setLage('start'); window.scrollTo(0, 0); }}>Testa med ett barn till</button>
          {lage === 'klart' && <button type="button" className="btn" onClick={async () => { try { await skicka('test/ta-bort', { kvitto }); setFel(''); setLage('borta'); } catch { setFel('Det gick inte att ta bort svaren. Försök igen.'); } }}>Ta bort svaren</button>}
        </p>
        {fel && <p role="alert">{fel}</p>}
      </div>
    );
  }

  return (
    <div className="view testa-start">
      <div className="page-head">
        <h1>Testa bilderna med ett barn</h1>
        <p className="lead">Förstår barnet bilden utan att någon läser ordet? Barnet ser 15 bilder och säger vad det är. Det tar ungefär fem minuter.</p>
      </div>
      <ol className="testa-steg">
        <li>Sitt bredvid. Visa en bild i taget och fråga <strong>Vad är det här?</strong> eller <strong>Vad händer här?</strong></li>
        <li>Skriv det barnet säger, med barnets egna ord. Hjälp inte till och säg inte om det är rätt.</li>
        <li>Vill barnet sluta så slutar ni. Då sparas inget.</li>
      </ol>
      <form className="testa-form" onSubmit={borja}>
        <label>Barnets ålder
          <select required value={om.alder} onChange={(e) => setOm({ ...om, alder: e.target.value })}><option value="">Välj</option>{ALDRAR.map((a) => <option key={a} value={a}>{a} år</option>)}</select>
        </label>
        <label className="kryss"><input type="checkbox" checked={om.bildstod} onChange={(e) => setOm({ ...om, bildstod: e.target.checked })} /> Barnet använder bildstöd</label>
        <label className="kryss"><input type="checkbox" checked={om.sprak} onChange={(e) => setOm({ ...om, sprak: e.target.checked })} /> Barnet talar ett annat språk hemma</label>
        <label>Testkod, om ni har fått en
          <input value={om.kod} onChange={(e) => setOm({ ...om, kod: e.target.value })} maxLength={20} autoComplete="off" autoCapitalize="off" />
        </label>
        <label className="kryss"><input type="checkbox" required checked={om.samtycke} onChange={(e) => setOm({ ...om, samtycke: e.target.checked })} /> Vårdnadshavaren har sagt ja, och barnet vill vara med</label>
        <button type="submit" className="btn primary big">Börja</button>
        {fel && <p role="alert">{fel}</p>}
      </form>
      <section className="om-block">
        <h2>Det här sparas</h2>
        <p>Vilka bilder barnet såg och vad det sa, åldern i år, de två kryssen, dagen och testkoden. Inget namn, ingen inspelning och ingen uppgift om vem ni är. Skriv inte barnets namn i svaren. När ni är klara kan ni ta bort allt med ett tryck.</p>
        <p>Två personer bedömer svaren var för sig. En bild blir <strong>barntestad</strong> när minst 15 barn har sett den och minst 67 procent har sagt rätt. Metoden bygger på ISO 9186-1, en standard för att testa symboler. <a href={till('om')}>Mer om hur bilderna görs</a></p>
      </section>
    </div>
  );
}
