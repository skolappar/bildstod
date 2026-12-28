import { symbolUrl } from '../lib/api.js';
import { sayPost } from '../lib/ljud.js';

// A strip to look at and listen to: press a picture and it says its words.
// nu: the one being read aloud.
export default function Rad({ poster, karta = false, numrerad = !karta, nu = -1 }) {
  return (
    <ol className={'remsa-rad' + (karta ? ' karta' : '')}>
      {poster.map((p, i) => (
        <li key={i} className={'remsa-kort' + (i === nu ? ' lases' : '') + (p.id ? '' : ' tom')}>
          <button type="button" className="remsa-bild" onClick={() => sayPost(p, { force: true })} aria-label={`Lyssna: ${p.text}`}>
            {p.id && <img src={symbolUrl(p.id)} alt={p.text} width="300" height="300" />}
          </button>
          <span className="remsa-ord">{numrerad && <span className="remsa-nr">{i + 1}</span>}{p.text}</span>
        </li>
      ))}
    </ol>
  );
}
