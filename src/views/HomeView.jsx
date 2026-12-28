import { symbolUrl, till } from '../lib/api.js';
import { MALLAR, mall } from '../lib/mallar.js';
import { ARTIKLAR } from '../lib/artiklar.js';
import { FRAGOR } from '../lib/fragor.js';
import { KATEGORIER } from '../lib/kategorier.js';
import { katalog } from '../lib/katalog.js';
import Skriv from '../components/Skriv.jsx';
import Rad from '../components/Rad.jsx';
import MallKort from '../components/MallKort.jsx';
import { Sparade } from './RemsaView.jsx';

const PROV = [['bil', 'Åka till tandläkaren'], ['tandlakare', 'Träffa tandläkaren'], ['tand', 'Räkna tänderna'], ['glass', 'Äta glass']].map(([id, text]) => ({ id, text }));
const VISAS = ['morgonrutin', 'kvallsrutin', 'ga-pa-toaletten', 'forst-sedan', 'skoldag', 'tandlakaren', 'hur-kanner-du-dig', 'jag-behover'];
const KATEGORIBILD = { skola: 'skolhus', vardag: 'borsta_tander', kanslor: 'glad', mat: 'apple', platser: 'affar', kommunikation: 'jag_vet_inte' };

export default function HomeView({ onSkriv, onOppna }) {
  return (
    <div className="view home">
      <section className="hero">
        <h1>Skriv vad som ska hända. Få bildstöd som barnet förstår.</h1>
        <p className="lead">Gratis bildscheman för hem, förskola och skola. Inget konto.</p>
        <Skriv onSend={onSkriv} />
        <a className="kotten-ing" href={till('kotten')}><img src={till('kotten/hej.svg')} alt="" width="72" height="72" /><span><strong>Prata med Kotten</strong>Barnet berättar, Kotten frågar och bilderna dyker upp.</span></a>
        <div className="hero-prov">
          <p className="hero-text">”Vi åker till tandläkaren. Tandläkaren räknar dina tänder och sen äter vi glass.” blir:</p>
          <Rad poster={PROV} />
        </div>
      </section>

      <Sparade onOppna={onOppna} />

      <section className="section">
        <h2>Färdiga bildscheman att skriva ut</h2>
        <p>Använd dem som de är, eller byt bilder och ord först.</p>
        <div className="mall-grid">{VISAS.map((id) => <MallKort key={id} m={mall(id)} />)}</div>
        <p><a className="btn" href={till('bildschema')}>Visa alla {MALLAR.length}</a></p>
      </section>

      <section className="section visa-prov">
        <div>
          <h2>Visa det på skärmen</h2>
          <p>Barnet ser vad som händer nu och vad som kommer sedan, hör orden och trycker på Klart. En röd skiva som krymper visar hur lång tid det är kvar.</p>
          <p><a className="btn" href={till('bildschema/forst-sedan')}>Prova först och sedan</a></p>
        </div>
        <div className="nu-sedan" aria-hidden="true">
          <span>Nu<img src={symbolUrl('borsta_tander')} alt="" width="160" height="160" /></span>
          <span>Sedan<img src={symbolUrl('godnattsaga')} alt="" width="110" height="110" /></span>
        </div>
      </section>

      <section className="section visa-prov">
        <div>
          <h2>Kottens pratkarta</h2>
          <p>För barnet som har svårt att säga vad det vill. Barnet trycker på bilderna och Kotten läser hela meningen: ”Jag vill ha juice.”</p>
          <p><a className="btn primary" href={till('prata')}>Öppna pratkartan</a></p>
        </div>
        <div className="nu-sedan" aria-hidden="true">
          {[['jag', 'jag'], ['vill', 'vill'], ['juice', 'juice']].map(([id, t]) => <span key={id}>{t}<img src={symbolUrl(id)} alt="" width="104" height="104" loading="lazy" /></span>)}
        </div>
      </section>

      <section className="section visa-prov">
        <div>
          <h2>Barnet självt på bilderna</h2>
          <p>Välj hud, hår och tröja, och glasögon, hörapparat eller rullstol om barnet har det. Sedan är det barnet som borstar tänderna och går till skolan. Figuren stannar i din webbläsare.</p>
          <p><a className="btn primary" href={till('figur')}>Gör barnets figur</a></p>
        </div>
        <div className="nu-sedan" aria-hidden="true">
          {['vinka', 'ga_till_skolan'].map((id) => <span key={id}><img src={symbolUrl(id)} alt="" width="130" height="130" loading="lazy" /></span>)}
        </div>
      </section>

      <section className="section">
        <h2>{katalog.length} fria bilder med uppläst ord</h2>
        <p>Alla är ritade i samma stil och fria att använda till vad du vill.</p>
        <div className="kat-grid">
          {Object.entries(KATEGORIBILD).map(([k, id]) => (
            <a key={k} className="kat-kort" href={till('bibliotek/' + k)}><img src={symbolUrl(id)} alt="" width="90" height="90" loading="lazy" /><span>{KATEGORIER.find(([x]) => x === k)[1]}</span></a>
          ))}
        </div>
        <p><a className="btn" href={till('bibliotek')}>Sök i bildbiblioteket</a></p>
      </section>

      <section className="section" id="fragor">
        <h2>Vanliga frågor om bildstöd</h2>
        <div className="fragor">
          {FRAGOR.map((f) => <article key={f.q}><h3>{f.q}</h3><p>{f.a}</p></article>)}
        </div>
      </section>

      <section className="section">
        <h2>Läs mer i guiden</h2>
        <ul className="lanklista">{ARTIKLAR.map((a) => <li key={a.id}><a href={till('guide/' + a.id)}>{a.titel}</a></li>)}</ul>
      </section>
    </div>
  );
}
