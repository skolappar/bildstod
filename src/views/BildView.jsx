import { useEffect, useState } from 'react';
import { getSymbol, kategoriNamn, symbolUrl } from '../lib/api.js';
import { ljudUrl, say } from '../lib/ljud.js';
import { ATTRIBUTION, LICENS, SITE_NAMN } from '../lib/licens.js';
import SymbolCard from '../components/SymbolCard.jsx';

// A PNG made in the browser from the SVG: white background, 1024 px square.
async function downloadPng(id, namn) {
  const img = new Image();
  img.src = symbolUrl(id);
  await img.decode();
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, 0, 0, size, size);
  const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${id}.png`;
  a.title = namn;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export default function BildView({ id, onOpen, onNavigate }) {
  const [s, setS] = useState(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    getSymbol(id).then((d) => { if (alive) setS(d); });
    return () => { alive = false; };
  }, [id]);
  useEffect(() => {
    if (s) document.title = `${s.namn} – bildstöd med bild och ljud | ${SITE_NAMN}`;
  }, [s]);

  if (s === undefined) return <div className="view bild-view"><p className="muted">Hämtar bilden…</p></div>;
  if (s === null) {
    return (
      <div className="view bild-view">
        <h1>Bilden finns inte</h1>
        <p>Det finns ingen bild med id ”{id}”.</p>
        <button className="btn" onClick={() => onNavigate('bibliotek')}>Till bildbiblioteket</button>
      </div>
    );
  }

  const kat = s.kategori_namn || kategoriNamn(s.kategori);
  const rel = s.relaterade || [];
  return (
    <article className="view bild-view">
      <nav className="crumbs" aria-label="Var du är">
        <button className="link" onClick={() => onNavigate('bibliotek')}>Bildbiblioteket</button>
        <span aria-hidden="true"> › </span>
        <a className="link" href={import.meta.env.BASE_URL + '?kategori=' + s.kategori}>{kat}</a>
      </nav>

      <div className="bild-main">
        <button className="bild-picture" onClick={() => say(s.id, { force: true })} aria-label={`${s.namn} – tryck för att höra ordet`}>
          <img src={symbolUrl(s.id)} alt={s.namn} width="300" height="300" />
        </button>
        <div className="bild-info">
          <h1>{s.namn}</h1>
          <button className="btn primary big" onClick={() => say(s.id, { force: true })}>🔊 Lyssna</button>
          <dl className="bild-facts">
            <dt>Kategori</dt><dd>{kat}</dd>
            {s.sokord?.length > 0 && <><dt>Sökord</dt><dd>{s.sokord.join(', ')}</dd></>}
          </dl>
          <div className="bild-downloads">
            <a className="btn" href={symbolUrl(s.id)} download={`${s.id}.svg`}>Ladda ner SVG</a>
            <button className="btn" onClick={() => downloadPng(s.id, s.namn).catch(() => {})}>Ladda ner PNG</button>
            <a className="btn ghost" href={ljudUrl(s.id)} download={`${s.id}.mp3`}>Ladda ner ljudet (MP3)</a>
          </div>
        </div>
      </div>

      <section className="bild-licens">
        <h2>Fri att använda</h2>
        <p><strong>Bilden:</strong> <a href={LICENS.bild.url} rel="license">{LICENS.bild.licens}</a> – {LICENS.bild.villkor}</p>
        <p><strong>Ljudet:</strong> <a href={LICENS.ljud.url} rel="license">{LICENS.ljud.licens}</a> – {LICENS.ljud.villkor}</p>
        <div className="attribution">
          <span>{ATTRIBUTION}</span>
          <button className="btn ghost small" onClick={async () => { try { await navigator.clipboard.writeText(ATTRIBUTION); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* blocked */ } }}>
            {copied ? 'Kopierat ✓' : 'Kopiera'}
          </button>
        </div>
        <p className="small muted">Bygger du en app? Bilden finns på <code>/bilder/{s.id}.svg</code> och ljudet på <code>/ljud/{s.id}.mp3</code>, fritt att länka. Sök med <code>/api/sok?q=…</code> eller verktyget <code>find_symbol</code> i <code>/mcp</code>.</p>
        <p className="small muted">{LICENS.ljud.rost}</p>
      </section>

      {rel.length > 0 && (
        <section className="section">
          <h2>Fler bilder</h2>
          <div className="bib-grid">
            {rel.map((r) => (
              <SymbolCard key={r.id} symbol={r} onClick={(x) => { say(x.id); onOpen(x.id); }} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
