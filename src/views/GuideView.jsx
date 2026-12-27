import { symbolUrl, till } from '../lib/api.js';
import { ARTIKLAR, artikel } from '../lib/artiklar.js';
import { mall } from '../lib/mallar.js';
import MallKort from '../components/MallKort.jsx';

const datum = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function ArtikelView({ id }) {
  const a = artikel(id);
  return (
    <article className="artikel">
      <nav className="crumbs" aria-label="Var du är"><a href={till('guide')}>Guide</a> › {a.titel}</nav>
      <h1>{a.titel}</h1>
      <div className="svar"><img src={symbolUrl(a.bild)} alt="" width="110" height="110" /><p>{a.svar}</p></div>
      {a.avsnitt.map((s) => {
        const L = s.numrerad ? 'ol' : 'ul';
        return (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((p, i) => <p key={i}>{p}{s.lista && !s.numrerad && i === s.p.length - 1 ? ':' : ''}</p>)}
            {s.lista && <L>{s.lista.map((x) => <li key={x}>{x}</li>)}</L>}
          </section>
        );
      })}
      <section>
        <h2>Färdigt att använda</h2>
        <div className="mall-grid">{a.mallar.map((m) => <MallKort key={m} m={mall(m)} />)}</div>
      </section>
      <section className="kallor">
        <h2>Källor</h2>
        <ul>{a.kalla.map((k) => <li key={k.url}><a href={k.url} rel="noreferrer">{k.namn}</a></li>)}</ul>
        <p className="small muted">Uppdaterad {datum(a.andrad || a.publicerad)}. Råden är allmänna och ersätter inte logoped, specialpedagog eller vård.</p>
      </section>
      <section>
        <h2>Fler svar</h2>
        <ul className="lanklista">{ARTIKLAR.filter((x) => x.id !== id).map((x) => <li key={x.id}><a href={till('guide/' + x.id)}>{x.titel}</a></li>)}</ul>
      </section>
    </article>
  );
}

export default function GuideView() {
  return (
    <div className="view">
      <div className="page-head">
        <h1>Guide till bildstöd</h1>
        <p className="lead">Korta svar för dig som är förälder eller jobbar i förskola och skola. Källorna står under varje text.</p>
      </div>
      <div className="artikel-grid">
        {ARTIKLAR.map((a) => (
          <a key={a.id} className="artikel-card" href={till('guide/' + a.id)}>
            <img src={symbolUrl(a.bild)} alt="" width="72" height="72" />
            <h2>{a.titel}</h2>
            <p>{a.beskrivning}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
