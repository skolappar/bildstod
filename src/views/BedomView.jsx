import { useState } from 'react';
import { json, skicka, symbolUrl } from '../lib/api.js';

const VAL = [['ratt', 'Rätt', 'Samma sak, även med andra ord'], ['nara', 'Nära', 'Hör ihop, men är något annat'], ['fel', 'Fel', 'Något annat'], ['motsats', 'Motsatsen', 'Tvärtemot. Då stoppas bilden']];
const MINNE = 'bildstod:bedomare';
const las = () => { try { return sessionStorage.getItem(MINNE) || ''; } catch { return ''; } };

// For the people who judge the answers. Each judges alone: nobody sees what the other one chose.
export default function BedomView() {
  const [nyckel, setNyckel] = useState(las);
  const [lista, setLista] = useState(null);
  const [fel, setFel] = useState('');
  const [upptagen, setUpptagen] = useState(false);
  const huvud = { 'X-Bedomare': nyckel.trim() };

  async function hamta(e) {
    e?.preventDefault();
    setFel('');
    try { setLista(await json('test/bedom', { headers: huvud })); try { sessionStorage.setItem(MINNE, nyckel.trim()); } catch { /* private mode */ } }
    catch (err) { setLista(null); setFel(err.svar || 'Det gick inte att hämta svaren.'); }
  }
  async function dom(r, val) {
    setUpptagen(true); setFel('');
    try {
      await skicka('test/bedom', { id: r.id, v: r.v, enkelt: r.enkelt, dom: val }, huvud);
      const rader = lista.rader.slice(1);
      if (rader.length) setLista({ ...lista, kvar: lista.kvar - 1, rader }); else await hamta();
    } catch (err) { setFel(err.svar || 'Bedömningen sparades inte. Försök igen.'); }
    setUpptagen(false);
  }

  const r = lista?.rader[0];
  return (
    <div className="view bedom">
      <h1>Bedöm svaren</h1>
      {!lista && (
        <form className="testa-form" onSubmit={hamta}>
          <label>Din nyckel<input type="password" value={nyckel} onChange={(e) => setNyckel(e.target.value)} autoComplete="off" required /></label>
          <button type="submit" className="btn primary">Öppna</button>
        </form>
      )}
      {r && (
        <>
          <p className="muted">{lista.bedomare}, {lista.kvar} svar kvar</p>
          <div className="bedom-kort">
            <img src={symbolUrl(r.id) + '?v=' + r.v} alt="" width="220" height="220" />
            <div><p>Bilden ska betyda<br /><strong>{r.namn}</strong></p><p>Barnet sa<br /><strong>”{r.svar}”</strong></p></div>
          </div>
          <div className="bedom-val">{VAL.map(([id, namn, hjalp]) => <button key={id} type="button" className="btn" disabled={upptagen} onClick={() => dom(r, id)}><strong>{namn}</strong><span>{hjalp}</span></button>)}</div>
        </>
      )}
      {lista && !r && <p className="lead">Inget kvar att bedöma just nu. <button type="button" className="btn small" onClick={hamta}>Titta igen</button></p>}
      {fel && <p role="alert">{fel}</p>}
    </div>
  );
}
