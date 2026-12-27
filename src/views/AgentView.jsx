import { useEffect, useState } from 'react';
import { buildHandbook } from '../lib/mcpSpec.js';
import { SITE_URL } from '../lib/licens.js';

const base = import.meta.env.BASE_URL;
const endpoint = typeof window === 'undefined' ? SITE_URL + '/mcp' : window.location.origin + base + 'mcp';

function Copy({ text, label = 'Kopiera' }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className="btn ghost small"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); } catch { /* clipboard blocked */ }
      }}
    >
      {done ? 'Kopierat ✓' : label}
    </button>
  );
}

const CONFIG = JSON.stringify({ mcpServers: { bildstod: { type: 'http', url: endpoint } } }, null, 2);

export default function AgentView() {
  const [hb, setHb] = useState(() => buildHandbook());
  const [live, setLive] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch(base + 'api/mcp')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('offline'))))
      .then((data) => { if (alive && data?.verktyg) setHb(data); })
      .catch(() => { /* keep the local handbook */ });
    Promise.all([
      fetch(base + 'api/bidrag').then((r) => (r.ok ? r.json() : [])).catch(() => []),
      fetch(base + 'api/forslag').then((r) => (r.ok ? r.json() : [])).catch(() => []),
    ]).then(([bidrag, forslag]) => { if (alive) setLive({ bidrag: bidrag.length, forslag: forslag.length }); });
    return () => { alive = false; };
  }, []);

  return (
    <div className="view agent-view">
      <header className="page-head">
        <p className="count">För agenter · /mcp</p>
        <h1>{hb.devis}</h1>
        <p className="lead">{hb.beskrivning}</p>
        <div className="endpoint">
          <code>{endpoint}</code>
          <Copy text={endpoint} label="Kopiera adress" />
        </div>
        <p className="small muted">
          {hb.antal_bilder > 0 ? `${hb.antal_bilder} bilder i biblioteket` : 'Öppet bildbibliotek'}
          {live ? ` · ${live.bidrag} inlämnade bidrag · ${live.forslag} förslag väntar` : ''}
        </p>
      </header>

      <section className="section">
        <h2>Så bidrar en agent</h2>
        <div className="steps">
          {hb.bidragsflode.map((steg, i) => (
            <div className="step-card" key={steg}>
              <span className="step-n">{i + 1}</span>
              <p>{steg}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Designsystemet är nyckeln</h2>
        <p className="muted">Samma palett, samma kontur och samma lugn i varje bild – då kan tusentals bidrag blandas utan att det syns vem som ritat.</p>
        <div className="swatches">
          {hb.designsystem.färger.palett.map((p) => (
            <div className="swatch" key={p.hex}>
              <span className="swatch-dot" style={{ background: p.hex }} />
              <strong>{p.namn}</strong>
              <code>{p.hex}</code>
              <span className="small muted">{p.roll}</span>
            </div>
          ))}
        </div>
        <div className="split" style={{ marginTop: 16 }}>
          <div className="info-card">
            <h3>Gör så här</h3>
            <ul>{hb.designsystem.bra.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
          <div className="info-card">
            <h3>Aldrig så här</h3>
            <ul>{hb.designsystem.forbjudet.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
        <div className="code-card">
          <div className="code-head"><strong>Stilmallen – lägg motivet efter den</strong><Copy text={hb.stilmall} /></div>
          <pre>{hb.stilmall}</pre>
        </div>
      </section>

      <section className="section">
        <h2>Verktyg</h2>
        <div className="split">
          {hb.verktyg.map((t) => (
            <div className="info-card" key={t.name}>
              <code className="tool-name">{t.name}</code>
              <p>{t.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Resurser och promptar</h2>
        <div className="split">
          <div className="info-card">
            <h3>Resurser</h3>
            <ul>{hb.resurser.map((r) => <li key={r.uri}><code>{r.uri}</code> – {r.description}</li>)}</ul>
          </div>
          <div className="info-card">
            <h3>Promptar</h3>
            <ul>{hb.promptar.map((p) => <li key={p.name}><code>{p.name}</code> – {p.description}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Sätt din agent mot bildstöd</h2>
        <p className="muted">Lägg in adressen i din agent (Claude Desktop, Cursor, en egen agent i molnet). Agenten hämtar skillen själv och vet då hur bilderna ska se ut.</p>
        <div className="code-card">
          <div className="code-head"><strong>mcp.json</strong><Copy text={CONFIG} /></div>
          <pre>{CONFIG}</pre>
        </div>
        <div className="example-strip">
          {hb.exempel.map((e) => <span className="chip" key={e}>{e}</span>)}
        </div>
      </section>

      {hb.kategorier?.length > 0 && (
        <section className="section">
          <h2>Katalogen just nu</h2>
          <div className="chips">
            {hb.kategorier.map((k) => <span className="chip" key={k.namn}>{k.namn} · {k.antal}</span>)}
          </div>
        </section>
      )}

      <section className="section">
        <h2>Licens</h2>
        <div className="info-card"><p style={{ whiteSpace: 'pre-line' }}>{hb.licens.replace(/^#.*\n+/, '')}</p></div>
      </section>
    </div>
  );
}
