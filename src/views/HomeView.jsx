import { useState, useEffect } from 'react';

const STEPS = [
  { n: 1, title: 'Berätta', text: 'Säg eller skriv vad som ska hända: ”På måndag: musik, bild, svenska, lunch, matte, långrast, träslöjd.”' },
  { n: 2, title: 'Bilder hittas', text: 'Appen kopplar varje ord till en tydlig bild ur det öppna biblioteket – saknas en bild kan den skapas.' },
  { n: 3, title: 'Skriv ut', text: 'Dra, släpp och justera på ett A4-ark. Skriv ut schemat och sätt upp det där barnet behöver det.' },
];

const EXAMPLE_DAY = ['Musik', 'Bild', 'Svenska', 'Lunch', 'Matte', 'Långrast', 'Träslöjd'];

const FAQ = [
  {
    q: 'Vad är bildstöd?',
    a: 'Bilder som gör språk, rutiner och instruktioner tydliga. Det hjälper barn som har svårt att lyssna, komma ihåg eller förstå vad som ska hända – och alla i klassen kan använda samma bilder.',
  },
  {
    q: 'Kostar det något?',
    a: 'Nej. Tjänsten är gratis och open source, utan inloggning och utan licenskostnad. Bilderna är CC0 och får användas fritt, även i tryck och kommersiellt.',
  },
  {
    q: 'Hur gör jag ett bildschema?',
    a: 'Berätta med röst eller skriv i chatten vad som ska hända, till exempel "en skoldag med matte, lunch och rast". Tjänsten väljer bilder och lägger dem i ordning på ett A4-ark som du skriver ut.',
  },
  {
    q: 'Får jag använda bilderna i skolan och hemma?',
    a: 'Ja. Alla bilder är ritade för tjänsten och fria att använda (CC0) – i klassrummet, hemma, i tryck och i andra appar. Ljudet, orden upplästa, är fritt för icke-kommersiellt bruk (CC BY-NC). Koden är MIT-licensierad.',
  },
];

export default function HomeView({ onNavigate }) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'api/bilder/antal')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setCount(d.antal))
      .catch(() => {});
  }, []);

  return (
    <div className="view home">
      <section className="hero">
        <h1>Bilder som förklarar.<br />För alla barn.</h1>
        <p className="lead">
          Bildstöd hjälper barn som tycker det är svårt att lyssna, komma ihåg eller förstå
          instruktioner. Här bygger du scheman och bildkort med <strong>röst eller chatt</strong> –
          på sekunder. Allt är öppet och gratis, för alltid.
        </p>
        <div className="cta-row">
          <button className="btn primary big" onClick={() => onNavigate('chatt')}>
            💬 Skapa schema med chatten
          </button>
          <button className="btn big" onClick={() => onNavigate('bibliotek')}>
            🖼 Bläddra i biblioteket{count ? ` (${count} bilder)` : ''}
          </button>
          <button className="btn big" onClick={() => onNavigate('spel')}>
            🎲 Spela &amp; lär
          </button>
        </div>
        <p className="hero-note">
          Ingen inloggning, ingen licens, inga kostnader. Till skillnad från kommersiella
          symbolsystem är våra bilder fria att använda – även kommersiellt.
        </p>
      </section>

      <section className="section">
        <h2>Så funkar det</h2>
        <div className="steps">
          {STEPS.map((s) => (
            <article className="step-card" key={s.n}>
              <span className="step-n" aria-hidden="true">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Exempel: en måndag i skolan</h2>
        <p className="muted">Exempeldata – bilderna fylls på medan biblioteket växer.</p>
        <div className="example-strip" aria-label="Exempelschema för måndag">
          {EXAMPLE_DAY.map((word, i) => (
            <div className="example-card" key={word}>
              <span className="example-n">{i + 1}</span>
              <span className="example-word">{word}</span>
            </div>
          ))}
        </div>
        <button className="btn" onClick={() => onNavigate('schema')}>
          Gör ett eget schema →
        </button>
      </section>

      <section className="section split">
        <article className="info-card">
          <h3>För lärare &amp; pedagoger</h3>
          <p>
            Tydliggörande pedagogik: dagsscheman, först–sedan-tavlor, instruktioner och
            kommunikationskort. Läs artiklarna om hur man arbetar med bildspråk i klassrummet.
          </p>
          <button className="btn small" onClick={() => onNavigate('artiklar')}>Läs artiklarna</button>
        </article>
        <article className="info-card">
          <h3>För föräldrar</h3>
          <p>
            Morgonrutiner utan bråk, kvällar som landar mjukt. Använd samma bilder hemma som i
            skolan – barnet känner igen sig och blir tryggare.
          </p>
          <button className="btn small" onClick={() => onNavigate('artiklar')}>Tips för hemmet</button>
        </article>
        <article className="info-card">
          <h3>Öppet &amp; fritt</h3>
          <p>
            Alla bilder är egna, ritade i en gemensam stil, och släppta fria (CC0). Koden är MIT.
            Bidra gärna – biblioteket ska växa till 10 000 bilder.
          </p>
          <button className="btn small" onClick={() => onNavigate('om')}>Så bidrar du</button>
        </article>
        <article className="info-card">
          <h3>För din AI-agent</h3>
          <p>
            Koppla din egen agent till <code>/mcp</code>. Den får designsystemet som skill, kan
            skapa de bilder ni saknar och lämna in dem till biblioteket – enhetligt, och fritt för alla.
          </p>
          <button className="btn small" onClick={() => onNavigate('agenter')}>Öppet bildstöd för agenter</button>
        </article>
      </section>

      <section className="section" id="fragor">
        <h2>Vanliga frågor om bildstöd</h2>
        <div className="split">
          {FAQ.map((f) => (
            <article className="info-card" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}