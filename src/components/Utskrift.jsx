import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { symbolUrl } from '../lib/api.js';

const FORMAT = [
  ['ark', 'Allt på ett ark', 'Bilderna i ett rutnät, lagom stora för sidan.'],
  ['lodrat', 'Lodrät remsa', 'En rad per steg med en ruta att kryssa i.'],
  ['kort', 'Kort att klippa ut', 'Lika stora kort, 6 cm. Bra med magnet eller kardborre.'],
  ['stora', 'Stora bilder', 'Två på varje sida. Bra till först och sedan.'],
];

// Choose how it comes out on paper. The sheet itself is drawn outside the app and only shown in print.
export default function Utskrift({ schema, onClose }) {
  const [format, setFormat] = useState(null);
  const ark = useRef(null);

  useEffect(() => {
    if (!format) return undefined;
    let kvar = true;
    const klart = () => setFormat(null);
    window.addEventListener('afterprint', klart);
    Promise.all([...ark.current.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))).then(() => { if (kvar) window.print(); });
    return () => { kvar = false; window.removeEventListener('afterprint', klart); };
  }, [format]);

  return (
    <section className="byt" aria-label="Skriv ut">
      <div className="byt-head"><h3>Hur ska den skrivas ut?</h3><button type="button" className="byt-close" onClick={onClose} aria-label="Stäng">×</button></div>
      <div className="format-val">
        {FORMAT.map(([id, namn, text]) => (
          <button key={id} type="button" onClick={() => setFormat(id)}>
            <span className={'format-ikon ' + id} aria-hidden="true">{Array.from({ length: { ark: 6, lodrat: 4, kort: 4, stora: 2 }[id] }, (_, i) => <i key={i} />)}</span>
            <strong>{namn}</strong><span className="small muted">{text}</span>
          </button>
        ))}
      </div>
      {format && createPortal(
        <div className={'utskrift ' + format} ref={ark}>
          {schema.dagar.filter((d) => d.poster.length).map((d, i) => {
            const n = d.poster.length;
            const kol = n <= 2 ? n : n <= 4 ? 2 : n <= 12 ? 3 : 4;
            return (
              <section key={i} style={{ '--kol': kol, '--rad': Math.max(Math.ceil(n / kol), 1), '--n': Math.max(n, 4) }}>
                <h1>{schema.titel}{d.dag !== 'Dagen' && `: ${d.dag}`}</h1>
                <ol>{d.poster.map((p, j) => <li key={j}><b className="ruta" />{p.id ? <img src={symbolUrl(p.id)} alt="" /> : <span className="utan" />}<span>{p.text}</span></li>)}</ol>
              </section>
            );
          })}
        </div>, document.body)}
    </section>
  );
}
