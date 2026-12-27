import { symbolUrl } from '../lib/api.js';
import { sayPost } from '../lib/ljud.js';

// A strip to look at and listen to: press a picture and it says its words.
export default function Rad({ poster, karta = false, numrerad = !karta }) {
  return (
    <ol className={'remsa-rad' + (karta ? ' karta' : '')}>
      {poster.map((p, i) => (
        <li key={i} className="remsa-kort">
          <button type="button" className="remsa-bild" onClick={() => sayPost(p, { force: true })} aria-label={`Lyssna: ${p.text}`}>
            <img src={symbolUrl(p.id)} alt={p.text} width="300" height="300" />
          </button>
          <span className="remsa-ord">{numrerad && <span className="remsa-nr">{i + 1}</span>}{p.text}</span>
        </li>
      ))}
    </ol>
  );
}
