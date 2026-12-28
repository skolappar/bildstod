import { useEffect, useState } from 'react';
import { bankUrl, till } from '../lib/api.js';
import { arLanad, franKod, HJALP, huvudet, kodIBruk, laddaRitning, lasEgen, ritad, slumpad, sparaEgen, START, tillKod, VAL } from '../lib/figur.js';

const PROV = [['ga_till_skolan', 'Gå till skolan'], ['borsta_tander', 'Borsta tänderna'], ['ledsen', 'Ledsen'], ['lasa', 'Läsa'], ['kompis', 'Kompis'], ['gunga', 'Gunga']];

// One choice: a row of buttons where one is pressed.
const Rad = ({ namn, children }) => <div className="figur-rad"><h2 id={'figur-' + namn}>{namn}</h2><div role="group" aria-labelledby={'figur-' + namn}>{children}</div></div>;
const Farger = ({ namn, lista, vald, onVal }) => (
  <Rad namn={namn}>{lista.map(([c, n], i) => <button key={c} type="button" className="figur-farg" style={{ '--f': c }} aria-label={n} title={n} aria-pressed={vald === i} onClick={() => onVal(i)} />)}</Rad>
);

// The child makes a figure of itself, and is in the pictures from then on. A press is a choice; there is nothing to save.
export default function FigurView() {
  const egen = lasEgen();
  const [val, setVal] = useState(() => franKod(kodIBruk() || START));
  const [klar, setKlar] = useState(false);
  const [fel, setFel] = useState(false);
  const ladda = () => { setFel(false); laddaRitning().then(() => setKlar(true), () => setFel(true)); };
  useEffect(ladda, []);

  const byt = (ny) => { const v = { ...val, ...ny }; setVal(v); sparaEgen(tillKod(v)); };
  const sjal = VAL.har[val.har][0] === 'sjal', kal = VAL.har[val.har][0] === 'inget';
  const bild = (id) => (klar && ritad(id, val)) || bankUrl(id);

  if (fel) return <div className="view page-head"><h1>Gör din egen figur</h1><p>Figuren gick inte att hämta. Kolla nätet och prova igen.</p><p><button type="button" className="btn primary" onClick={ladda}>Prova igen</button></p></div>;
  return (
    <div className="view figur">
      <div className="page-head">
        <h1>Gör din egen figur</h1>
        <p className="lead">Då är det du som är med på bilderna.</p>
      </div>
      <div className="figur-yta" aria-busy={!klar}>
        <div className="figur-se">
          {klar ? <img src={bild('vinka')} alt="Din figur vinkar" width="300" height="300" /> : <p role="status">Hämtar figuren …</p>}
          <button type="button" className="btn" disabled={!klar} onClick={() => byt(slumpad(val))}>Slumpa en figur</button>
        </div>
        {klar && (
          <div className="figur-val">
            <Farger namn="Hud" lista={VAL.hud} vald={val.hud} onVal={(hud) => byt({ hud })} />
            <Rad namn="Hår">{VAL.har.map(([h, n], i) => (
              <button key={h} type="button" className="figur-har" aria-label={n} title={n} aria-pressed={val.har === i} onClick={() => byt({ har: i })}>
                <img src={huvudet({ ...val, har: i, glasogon: false, horapparat: false })} alt="" width="64" height="64" />
              </button>
            ))}</Rad>
            {!kal && <Farger namn={sjal ? 'Sjalens färg' : 'Hårfärg'} lista={sjal ? VAL.sjal : VAL.farg} vald={val.farg} onVal={(farg) => byt({ farg })} />}
            <Farger namn="Tröja" lista={VAL.troja} vald={val.troja} onVal={(troja) => byt({ troja })} />
            <Rad namn="Hjälpmedel">{HJALP.map(([h, n]) => <button key={h} type="button" className={'chip' + (val[h] ? ' on' : '')} aria-pressed={val[h]} onClick={() => byt({ [h]: !val[h] })}>{n}</button>)}</Rad>
          </div>
        )}
      </div>

      <p className="figur-lage" role="status">{arLanad() ? 'Figuren kom med remsan du öppnade. Ändrar du något blir den din.' : egen ? 'Klart! Figuren är med i alla bilder på den här enheten.' : 'Tryck på något för att börja använda figuren.'}</p>
      <div className="remsa-knappar">
        {egen
          ? <><a className="btn primary" href={till('remsa')}>Gör en remsa</a><button type="button" className="btn ghost" onClick={() => { sparaEgen(null); setVal(franKod(START)); }}>Ta bort figuren</button></>
          : <button type="button" className="btn primary" disabled={!klar} onClick={() => byt({})}>Använd figuren</button>}
      </div>

      <section className="section">
        <h2>Så blir bilderna</h2>
        <ul className="figur-prov">{PROV.map(([id, t]) => <li key={id}><img src={bild(id)} alt="" width="150" height="150" /><span>{t}</span></li>)}</ul>
      </section>
      <section className="section">
        <h2>Bra att veta</h2>
        <ul>
          <li><strong>Figuren stannar hos er.</strong> Den ritas och sparas i den här webbläsaren. Vi får aldrig veta hur den ser ut.</li>
          <li><strong>När du delar en remsa följer figuren med i länken.</strong> Den som får länken ser samma figur.</li>
          <li><strong>Rullstolen är med på de flesta bilder där figuren annars står.</strong> Den är inte med i sängen, badet, fåtöljen och gungan, och inte än när figuren springer eller sparkar. Glasögon och hörapparat tas av i vatten och när figuren sover.</li>
          <li>Några bilder, till exempel de på hår, visar ibland ett annat barn.</li>
        </ul>
      </section>
    </div>
  );
}
