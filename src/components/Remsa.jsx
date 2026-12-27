import { useState } from 'react';
import { symbolUrl } from '../lib/api.js';
import { bytBild, minnsVal } from '../lib/minne.js';
import { say, sayPost } from '../lib/ljud.js';
import BytBild from './BytBild.jsx';

// The strip: every step a picture and its words. Press a picture to swap, move or remove it.
export default function Remsa({ schema, onChange }) {
  const [vald, setVald] = useState(null); // [day, step]
  const post = vald && schema.dagar[vald[0]]?.poster[vald[1]];

  const setPoster = (di, poster, skriver) => onChange({ ...schema, dagar: schema.dagar.map((d, i) => (i === di ? { ...d, poster } : d)) }, skriver);
  const andra = (di, pi, ny, skriver) => setPoster(di, schema.dagar[di].poster.map((p, i) => (i === pi ? ny : p)), skriver);

  function flytta(steg) {
    const [di, pi] = vald, till = pi + steg;
    const poster = [...schema.dagar[di].poster];
    if (till < 0 || till >= poster.length) return;
    [poster[pi], poster[till]] = [poster[till], poster[pi]];
    setPoster(di, poster);
    setVald([di, till]);
  }
  function laggTill(di) {
    const poster = [...schema.dagar[di].poster, { id: null, text: '', alternativ: [] }];
    setPoster(di, poster);
    setVald([di, poster.length - 1]);
  }

  return (
    <div className="remsa">
      <input className="remsa-titel" value={schema.titel} onChange={(e) => onChange({ ...schema, titel: e.target.value }, true)} maxLength={60} aria-label="Remsans namn" />
      {schema.dagar.map((d, di) => (
        <div key={di} className="remsa-dag">
          {(schema.dagar.length > 1 || d.dag !== 'Dagen') && <h3>{d.dag}</h3>}
          <ol className="remsa-rad">
            {d.poster.map((p, pi) => (
              <li key={pi} className={'remsa-kort' + (vald && vald[0] === di && vald[1] === pi ? ' vald' : '') + (p.id ? '' : ' tom')}>
                <button
                  type="button"
                  className="remsa-bild"
                  onClick={() => { sayPost(p); setVald(vald && vald[0] === di && vald[1] === pi ? null : [di, pi]); }}
                  aria-label={p.id ? `${p.text}: tryck för att byta bild` : `${p.text || 'Nytt steg'}: bild saknas, tryck för att välja`}
                >
                  {p.id ? <img src={symbolUrl(p.id)} alt="" /> : <span className="no-print">Välj bild</span>}
                </button>
                <textarea rows={p.text.length > 13 ? 2 : 1} value={p.text} onChange={(e) => andra(di, pi, { ...p, text: e.target.value.replace(/\n/g, ' ') }, true)} placeholder="Skriv här" aria-label="Text under bilden" maxLength={40} />
              </li>
            ))}
            <li className="remsa-ny no-print"><button type="button" onClick={() => laggTill(di)} aria-label="Lägg till ett steg">+</button></li>
          </ol>
          {post && vald[0] === di && (
            <BytBild
              key={vald.join('-')}
              post={post}
              onClose={() => setVald(null)}
              onPick={(id) => { andra(di, vald[1], bytBild(post, id)); minnsVal(post.text, id); say(id); setVald(null); }}
            >
              <div className="byt-knappar">
                <button type="button" className="btn small" disabled={vald[1] === 0} onClick={() => flytta(-1)}>← Flytta</button>
                <button type="button" className="btn small" disabled={vald[1] === d.poster.length - 1} onClick={() => flytta(1)}>Flytta →</button>
                <button type="button" className="btn small" onClick={() => { setPoster(di, d.poster.filter((_, i) => i !== vald[1])); setVald(null); }}>Ta bort</button>
              </div>
            </BytBild>
          )}
        </div>
      ))}
    </div>
  );
}
