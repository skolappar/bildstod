import { till } from '../lib/api.js';
import { GRUPPER, MALLAR } from '../lib/mallar.js';
import MallKort from '../components/MallKort.jsx';

export default function MallarView() {
  return (
    <div className="view">
      <div className="page-head">
        <h1>Färdiga bildscheman</h1>
        <p className="lead">{MALLAR.length} bildscheman och tavlor att skriva ut eller visa på skärmen, gratis. Byt bilder och ord om något inte stämmer hos er.</p>
        <p>Hittar du inte rätt? <a href={till('remsa')}>Skriv vad som ska hända</a>, så får du en egen.</p>
      </div>
      {GRUPPER.map(([id, namn]) => (
        <section className="section" key={id} id={id}>
          <h2>{namn}</h2>
          <div className="mall-grid">{MALLAR.filter((m) => m.grupp === id).map((m) => <MallKort key={m.id} m={m} />)}</div>
        </section>
      ))}
    </div>
  );
}
