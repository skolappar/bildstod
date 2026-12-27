import { symbolUrl, till } from '../lib/api.js';

// A ready-made strip as a card: its first pictures and its name.
export default function MallKort({ m, h: H = 'h3' }) {
  return (
    <a className="mall-kort" href={till('bildschema/' + m.id)}>
      <span className="mall-bilder">{m.s.slice(0, 4).map(([id], i) => <img key={i} src={symbolUrl(id)} alt="" width="90" height="90" loading="lazy" />)}</span>
      <H>{m.titel}</H>
      <span className="muted small">{m.s.length} bilder</span>
    </a>
  );
}
