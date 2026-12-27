import { katalog } from '../lib/katalog.js';
import { symbolUrl, till } from '../lib/api.js';
import { ATTRIBUTION, LICENS } from '../lib/licens.js';

export default function OmView() {
  return (
    <div className="om">
      <div className="page-head">
        <h1>Om Kottens bildstöd</h1>
        <p className="lead">Ett fritt bibliotek med bilder som förklarar, och ett sätt att göra bildscheman genom att skriva. För hem, förskola och skola.</p>
      </div>

      <section className="om-block">
        <h2>Varför fritt?</h2>
        <p>Många symbolbibliotek kräver licens eller får bara användas på vissa villkor. Vi tycker att bilder som hjälper barn att förstå ska få användas av alla, till vad som helst. Därför är bilderna, koden och reglerna för hur vi ritar öppna.</p>
        <p className="license">Licens: <strong>CC0 / MIT</strong> – använd, ändra, dela, utan krav på motprestation.</p>
        <p className="license">Ljudet – orden upplästa – är <strong>{LICENS.ljud.licens}</strong>: {LICENS.ljud.villkor}</p>
        <p className="small muted">Rad att visa där bilderna och ljudet används: ”{ATTRIBUTION}” {LICENS.ljud.rost}</p>
      </section>

      <section className="om-block">
        <h2>Så ritar vi</h2>
        <p>En bild ska förklara för ett barn, utan att någon läser upp ordet. De nya bilderna ritas i Kottens form: brun mjuk kontur, stora blanka ögon och hår med en liten topp, som på en kotte.</p>
        <ul className="principles">
          <li><strong>En bild, en sak.</strong> En handling visas som någon som gör den.</li>
          <li><strong>Bara det som behövs.</strong> Inget i bakgrunden som drar blicken åt fel håll.</li>
          <li><strong>Tydliga konturer och få färger</strong>, så att bilden syns även liten och i svartvitt.</li>
          <li><strong>Olika människor</strong>, så att fler barn känner igen sig.</li>
        </ul>
        <div className="style-sample">
          {['vanta_pa_sin_tur', 'slacka_lampan', 'trosta', 'hund'].map((id) => <img key={id} src={symbolUrl(id)} alt={katalog.find((s) => s.id === id)?.namn} width="90" height="90" />)}
        </div>
      </section>

      <section className="om-block">
        <h2>Så testar vi</h2>
        <p>Varje bild har visats utan ord för någon som fått gissa vad den betyder. De som gissades fel ritas om, i omgångar. De testerna är gjorda med AI, som sållar bort dåliga bilder men inte kan svara för ett barn. Därför frågar vi också barn: de vanligaste bilderna blir ”barntestade” först när minst 15 barn har sett dem och minst två av tre har sagt rätt.</p>
        <p><a className="btn" href={till('testa')}>Testa bilderna med ett barn</a></p>
        <p>I dag finns {katalog.length} bilder. Målet är 10 000.</p>
      </section>

      <section className="om-block">
        <h2>Vem gör det här?</h2>
        <p>Kottens bildstöd är en systersajt till <a href="https://www.skolappar.org/">Skolappar</a>. Koden och bilderna finns öppet på <a href="https://github.com/skolappar/bildstod">GitHub</a>. Där kan du också föreslå en bild som saknas.</p>
      </section>
    </div>
  );
}
