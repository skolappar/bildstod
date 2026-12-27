import { useEffect, useState } from 'react';
import { json, kategoriNamn, symbolUrl, till } from '../lib/api.js';
import { bildMed, katalog } from '../lib/katalog.js';
import { mallarMed } from '../lib/mallar.js';
import { relaterade } from '../lib/relaterade.js';
import MallKort from '../components/MallKort.jsx';
import { ljudUrl, say } from '../lib/ljud.js';
import { ATTRIBUTION, LICENS } from '../lib/licens.js';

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

export default function BildView({ id, onLaggTill }) {
  const s = bildMed.get(id);
  const [copied, setCopied] = useState(false);
  const [lagd, setLagd] = useState(false);
  const [test, setTest] = useState(null);
  useEffect(() => { json('test/resultat/' + id).then(setTest, () => {}); }, [id]);
  if (!s) {
    return (
      <div className="view bild-view">
        <h1>Bilden finns inte</h1>
        <p>Den kan ha bytt namn. Sök efter ordet i biblioteket.</p>
        <a className="btn" href={till('bibliotek')}>Till bildbiblioteket</a>
      </div>
    );
  }
  const kat = kategoriNamn(s.kategori), rel = relaterade(katalog, s), mallar = mallarMed(s.id).slice(0, 4);
  return (
    <article className="view bild-view">
      <nav className="crumbs" aria-label="Var du är"><a href={till('bibliotek')}>Bildbibliotek</a> › <a href={till('bibliotek/' + s.kategori)}>{kat}</a></nav>

      <div className="bild-main">
        <button className="bild-picture" onClick={() => say(s.id, { force: true })} aria-label={`${s.namn} – tryck för att höra ordet`}>
          <img src={symbolUrl(s.id)} alt={`Bild: ${s.namn}`} width="300" height="300" />
        </button>
        <div className="bild-info">
          <h1>{s.namn}</h1>
          <div className="remsa-knappar">
            <button type="button" className="btn primary" onClick={() => say(s.id, { force: true })}>Lyssna</button>
            <button type="button" className="btn" onClick={() => { onLaggTill(s); setLagd(true); }}>{lagd ? 'Tillagd' : 'Lägg i min remsa'}</button>
          </div>
          {lagd && <p className="small"><a href={till('remsa')}>Öppna remsan</a></p>}
          <dl className="bild-facts">
            <dt>Kategori</dt><dd>{kat}</dd>
            {s.sokord?.length > 0 && <><dt>Sökord</dt><dd>{s.sokord.join(', ')}</dd></>}
            {test?.niva && <><dt>{test.niva === 'validerad' ? 'Validerad med barn' : 'Barntestad'}</dt><dd>{test.ratt} av {test.n} barn sa rätt utan att se ordet</dd></>}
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

      {mallar.length > 0 && (
        <section className="section">
          <h2>Bildscheman med bilden</h2>
          <div className="mall-grid">{mallar.map((m) => <MallKort key={m.id} m={m} />)}</div>
        </section>
      )}
      {rel.length > 0 && (
        <section className="section">
          <h2>Fler bilder</h2>
          <div className="bib-grid">
            {rel.map((r) => (
              <a key={r.id} className="symbol-card" href={till('bild/' + r.id)}><span className="symbol-img"><img src={symbolUrl(r.id)} alt="" width="150" height="150" loading="lazy" /></span><span className="symbol-word">{r.namn}</span></a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
