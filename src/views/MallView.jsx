import { till } from '../lib/api.js';
import { GRUPPER, MALLAR, mall, mallTillSchema } from '../lib/mallar.js';
import { bildMed } from '../lib/katalog.js';
import Rad from '../components/Rad.jsx';
import Knappar from '../components/Knappar.jsx';
import MallKort from '../components/MallKort.jsx';

export default function MallView({ id, onVisa, onAndra }) {
  const m = mall(id), schema = mallTillSchema(m);
  const lika = MALLAR.filter((x) => x.grupp === m.grupp && x.id !== m.id).slice(0, 4);
  const bilder = [...new Set(m.s.map(([b]) => b))];
  return (
    <article className="view mall-view">
      <nav className="crumbs" aria-label="Var du är"><a href={till('bildschema')}>Färdiga bildscheman</a> › {GRUPPER.find(([g]) => g === m.grupp)[1]}</nav>
      <h1>{m.titel}{!m.karta && ' med bilder'}</h1>
      <p className="lead">{m.ingress}</p>
      <Knappar schema={schema} onVisa={onVisa}>
        <button type="button" className="btn" onClick={() => onAndra(schema)}>Ändra bilder och ord</button>
      </Knappar>
      <Rad poster={schema.dagar[0].poster} karta={m.karta} />
      <section className="section smal">
        <h2>Så använder du den</h2>
        <ul>{m.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="small muted">Gratis att skriva ut, kopiera och dela. Bilderna är CC0. Tryck på en bild för att höra orden.</p>
      </section>
      <section className="section">
        <h2>Fler i samma grupp</h2>
        <div className="mall-grid">{lika.map((x) => <MallKort key={x.id} m={x} />)}</div>
      </section>
      <section className="section smal">
        <h2>Bilderna var för sig</h2>
        <ul className="lankrad">{bilder.map((b) => <li key={b}><a href={till('bild/' + b)}>{bildMed.get(b).namn}</a></li>)}</ul>
      </section>
    </article>
  );
}
