import { useEffect, useState } from 'react';
import { symbolUrl } from '../lib/api.js';
import { ATTRIBUTION, LICENS } from '../lib/licens.js';

const ROADMAP = [
  ['Fas 1 – kärnan', '≈ 1 300 bilder', 'Skoldagens ämnen, vardagsrutiner, instruktioner, känslor, människor, platser, mat, föremål, djur och tid. Täcker en hel dag för ett barn.'],
  ['Fas 2 – bredd', '≈ 1 500 bilder', 'Fler nyanser: kläder i detalj, alla måltider, lekar, platser i samhället, årstider och högtider, kropp och hälsa.'],
  ['Fas 3 – djup', '≈ 10 000 bilder', 'Kombinatorik: sammansatta handlingar (”ta på dig jackan”), sekvenser, sociala situationer, skolans alla ämnen och moment, yrken och vardagsliv i detalj.'],
];

export default function OmView() {
  const [antal, setAntal] = useState(null);
  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'api/bilder/antal').then((r) => r.json()).then((d) => setAntal(d.antal)).catch(() => {});
  }, []);

  return (
    <div className="om">
      <div className="page-head">
        <h1>Öppet & fritt</h1>
        <p className="lead">Bildspråk är ett öppet alternativ till licensierade bildstöd. Alla bilder är fria att använda, ändra och dela – i skolan och hemma, utan kostnad.</p>
      </div>

      <section className="om-block">
        <h2>Varför öppet?</h2>
        <p>Svensk skola betalar idag för licensierade symboler från utlandet. Det gör bildstöd till en kostnadsfråga och låser in bilder som borde vara allas. Vi tror att stöd för barns förståelse ska vara fritt tillgängligt. Därför open sourcar vi hela bildbiblioteket, koden och designen.</p>
        <p className="license">Licens: <strong>CC0 / MIT</strong> – använd, ändra, dela, utan krav på motprestation.</p>
        <p className="license">Ljudet – orden upplästa – är <strong>{LICENS.ljud.licens}</strong>: {LICENS.ljud.villkor}</p>
        <p className="small muted">Rad att visa där bilderna och ljudet används: ”{ATTRIBUTION}” {LICENS.ljud.rost}</p>
      </section>

      <section className="om-block">
        <h2>Designkartan – less is more</h2>
        <p>Innan en enda bild genererades skrevs en tydlig designkarta. Den styr allt:</p>
        <ul className="principles">
          <li><strong>En bild = en handling eller ett ting.</strong> Ibland kan en bild betyda flera ord (sökord), men motivet är alltid ett.</li>
          <li><strong>Tjocka konturer</strong> (3–4 px), rundade former, inga skuggor eller gradienter.</li>
          <li><strong>Få färger:</strong> max 3–4 per symbol. Rött, blått, grönt, gult plus neutralt.</li>
          <li><strong>Vit/transparent bakgrund</strong>, centrerat motiv, gott om luft.</li>
          <li><strong>Konsekvens:</strong> samma bild för samma sak, alltid.</li>
        </ul>
        <div className="style-sample">
          {['musik', 'lunch', 'vanta', 'glad'].map((id) => <img key={id} src={symbolUrl(id)} alt={id} />)}
        </div>
        <p className="small">Hela designkartan finns i repot som <code>DESIGNKARTA.md</code>.</p>
      </section>

      <section className="om-block">
        <h2>Planen mot 10 000 bilder</h2>
        <p>Målet är att kunna beskriva vad som händer under en heldag för ett barn – i detalj. Vi bygger i faser och genererar bilder med samma stilpipeline så att hela biblioteket håller ihop.</p>
        <div className="roadmap">
          {ROADMAP.map(([fas, mal, text]) => (
            <div key={fas} className="roadmap-step">
              <span className="roadmap-mal">{mal}</span>
              <h3>{fas}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="small">Just nu finns <strong>{antal ?? '…'}</strong> bilder i biblioteket. Pipelinen (<code>scripts/generate-symbols.mjs</code>) och katalogen (<code>symbols/katalog.json</code>) är öppna så att fler kan bidra.</p>
      </section>

      <section className="om-block">
        <h2>Bidra</h2>
        <p>Lägg till ett ord i katalogen med namn, kategori, sökord och en kort motivbeskrivning, kör pipelinen – så föds en ny symbol i samma stil. Allt granskas mot designkartan innan det tas in. Välkommen att hjälpa till att göra bildstöd fritt för alla barn.</p>
      </section>
    </div>
  );
}