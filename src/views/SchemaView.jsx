import { useEffect, useState } from 'react';
import LibraryPanel from '../components/LibraryPanel.jsx';
import SchemaCanvas from '../components/SchemaCanvas.jsx';
import { bytBild, deleteSaved, getSaved, minnsVal, saveSchema } from '../lib/minne.js';
import BytBild from '../components/BytBild.jsx';

const LAYOUTS = [
  { name: '3 × 3 (9 bilder)', cols: 3, cap: 9 },
  { name: '2 × 3 (6 bilder)', cols: 2, cap: 6 },
  { name: '2 × 4 (8 bilder)', cols: 2, cap: 8 },
  { name: 'Rad (dagsschema)', cols: 1, cap: 12 },
];
const WEEK = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag'];
const empty = () => ({ titel: 'Dagsschema', dagar: [{ dag: 'Dagen', poster: [] }] });

export default function SchemaView({ incoming, onConsumed }) {
  const [schema, setSchema] = useState(empty);
  const [day, setDay] = useState(0);
  const [layout, setLayout] = useState(0);
  const [saved, setSaved] = useState(getSaved);
  const [byter, setByter] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (incoming?.dagar?.length) {
      setSchema({ titel: incoming.titel || 'Schema', dagar: incoming.dagar.map((d) => ({ dag: d.dag, poster: d.poster || [] })) });
      setDay(0);
      onConsumed?.();
    }
  }, [incoming]);

  const active = schema.dagar[day] || schema.dagar[0];
  const post = byter !== null && active.poster[byter];
  const setPoster = (poster) => setSchema((s) => ({ ...s, dagar: s.dagar.map((d, i) => (i === day ? { ...d, poster } : d)) }));
  const pick = (sym) => {
    if (active.poster.some((p) => p.id === sym.id)) return;
    if (active.poster.length >= LAYOUTS[layout].cap) { setMsg('Arket är fullt – välj en större layout eller ta bort en bild.'); return; }
    setPoster([...active.poster, { id: sym.id, text: sym.namn }]);
  };
  const addDay = (dag) => setSchema((s) => ({ ...s, dagar: [...s.dagar, { dag, poster: [] }] }));

  function doSave() {
    try { saveSchema(schema.titel, schema); setSaved(getSaved()); setMsg('Sparat på den här enheten.'); }
    catch { setMsg('Kunde inte spara just nu.'); }
  }

  return (
    <div className="schema-view">
      <div className="schema-main">
        <h1 className="ark-rubrik no-print">Bygg ett A4-ark</h1>
        <div className="toolbar no-print">
          <input className="title-input" value={schema.titel} onChange={(e) => setSchema((s) => ({ ...s, titel: e.target.value }))} aria-label="Schemats namn" />
          <select value={layout} onChange={(e) => setLayout(Number(e.target.value))} aria-label="Layout">
            {LAYOUTS.map((l, i) => <option key={i} value={i}>{l.name}</option>)}
          </select>
          <button className="btn" onClick={() => window.print()}>Skriv ut</button>
          <button className="btn ghost" onClick={doSave}>Spara</button>
          <button className="btn ghost" onClick={() => { setSchema(empty()); setDay(0); }}>Rensa</button>
        </div>

        <div className="day-tabs no-print">
          {schema.dagar.map((d, i) => (
            <button key={i} className={'day-tab' + (i === day ? ' on' : '')} onClick={() => { setDay(i); setByter(null); }}>{d.dag}</button>
          ))}
          <select className="add-day" value="" onChange={(e) => { if (e.target.value) addDay(e.target.value); }} aria-label="Lägg till dag">
            <option value="">+ dag</option>
            {WEEK.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        {msg && <p className="flash no-print">{msg}</p>}

        <SchemaCanvas poster={active.poster} cols={LAYOUTS[layout].cols} cap={Math.max(LAYOUTS[layout].cap, active.poster.length)} onChange={(p) => { setPoster(p); setByter(null); }} onByt={setByter} titel={schema.titel} dag={active.dag} />
        {post && (
          <BytBild
            key={day + '-' + byter}
            post={post}
            onClose={() => setByter(null)}
            onPick={(id) => { setPoster(active.poster.map((p, i) => (i === byter ? bytBild(p, id) : p))); minnsVal(post.text, id); setByter(null); }}
          />
        )}

        {saved.length > 0 && (
          <div className="saved no-print">
            <h3>Sparade scheman</h3>
            <ul>
              {saved.map((s) => (
                <li key={s.id}>
                  <button className="link" onClick={() => { setSchema(s.data); setDay(0); }}>{s.titel}</button>
                  <button className="link danger" onClick={() => { deleteSaved(s.id); setSaved(getSaved()); }}>ta bort</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <LibraryPanel onPick={pick} />
    </div>
  );
}