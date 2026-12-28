import { useCallback, useEffect, useState } from 'react';
import HomeView from './views/HomeView.jsx';
import RemsaView from './views/RemsaView.jsx';
import MallarView from './views/MallarView.jsx';
import MallView from './views/MallView.jsx';
import VisaView from './views/VisaView.jsx';
import PrataView from './views/PrataView.jsx';
import KottenView from './views/KottenView.jsx';
import FigurView from './views/FigurView.jsx';
import SchemaView from './views/SchemaView.jsx';
import BibliotekView from './views/BibliotekView.jsx';
import SpelView from './views/SpelView.jsx';
import GuideView, { ArtikelView } from './views/GuideView.jsx';
import TestaView from './views/TestaView.jsx';
import BedomView from './views/BedomView.jsx';
import OmView from './views/OmView.jsx';
import AgentView from './views/AgentView.jsx';
import BildView from './views/BildView.jsx';
import { till } from './lib/api.js';
import { koden, packa, packaUpp } from './lib/dela.js';
import { figurKod, lana, useFigur } from './lib/figur.js';
import { bildMed, finns } from './lib/katalog.js';
import { setLjud, useLjud } from './lib/ljud.js';
import { SITE_URL } from './lib/licens.js';
import { sidinfo, stig } from './lib/sidor.js';
import { vag } from './lib/vagar.js';

const I = ({ d }) => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const MENY = [
  ['remsa', 'Gör remsa', 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z', ['remsa', 'ark', 'kotten']],
  ['prata', 'Prata', 'M4 5h16v11H11l-5 4v-4H4ZM8 9h8M8 12h5', ['prata']],
  ['bildschema', 'Färdiga', 'M4 5h4v5H4zM4 14h4v5H4zM12 7h8M12 16h8', ['mallar', 'mall']],
  ['bibliotek', 'Bilder', 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15 9h.01', ['bibliotek', 'bild']],
  ['spel', 'Spel', 'M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7zM4 13h7v7H4z', ['spel']],
  ['guide', 'Guide', 'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2ZM12 6v14', ['guide', 'artikel']],
];
const BASE = import.meta.env.BASE_URL;
const UTKAST = 'bildstod:utkast';
const lasUtkast = () => { try { const s = JSON.parse(localStorage.getItem(UTKAST)); return s?.dagar?.length ? s : null; } catch { return null; } };

const har = () => ({ ...vag(window.location.pathname.slice(BASE.length - 1)), kod: koden(window.location.hash) });

// path: the address when the server draws the page; in the browser the address bar decides.
export default function App({ path }) {
  const [route, setRoute] = useState(() => (path === undefined ? har() : vag(path)));
  const [remsa, setRemsa] = useState(() => (path === undefined ? lasUtkast() : null)); // the strip being made
  const [innan, setInnan] = useState([]);
  const [start, setStart] = useState(null); // written on the start page, to be made on /remsa
  const [ark, setArk] = useState(null);
  const ljud = useLjud();
  useFigur(); // the pictures are drawn anew when the figure changes
  const view = route.view;

  // Typing in a card is not a step of its own to undo.
  const andra = useCallback((ny, skriver) => {
    setRemsa((nu) => { if (!skriver && nu) setInnan((l) => [...l.slice(-19), nu]); return ny; });
  }, []);
  const angra = () => { setRemsa(innan[innan.length - 1]); setInnan((l) => l.slice(0, -1)); };
  useEffect(() => { try { if (remsa) localStorage.setItem(UTKAST, JSON.stringify(remsa)); else localStorage.removeItem(UTKAST); } catch { /* private mode */ } }, [remsa]);

  useEffect(() => {
    const back = () => setRoute(har());
    window.addEventListener('popstate', back);
    window.addEventListener('hashchange', back);
    return () => { window.removeEventListener('popstate', back); window.removeEventListener('hashchange', back); };
  }, []);
  // A shared strip shows the child it was made for.
  useEffect(() => { if (route.view === 'visa' && route.kod && !window.history.state?.inne) lana(figurKod(window.location.hash)); }, [route]);
  useEffect(() => { document.title = sidinfo(route, { site: SITE_URL, katalog: bildMed }).titel; }, [route.view, route.id, route.kategori]);

  const ga = useCallback((mal) => {
    window.history.pushState({ inne: true }, '', BASE + mal);
    setRoute(har());
    if (!mal.startsWith('visa')) window.scrollTo(0, 0);
  }, []);
  // Every link in the app is an ordinary link; a press on one changes the screen without loading a page.
  function lank(e) {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    const u = new URL(a.href);
    if (u.origin !== window.location.origin || !u.pathname.startsWith(BASE) || u.hash) return;
    const mal = u.pathname.slice(BASE.length);
    if (u.search || vag('/' + mal).view === 'saknas') return;
    e.preventDefault();
    ga(mal);
  }
  const visa = (schema) => ga('visa#r=' + packa(schema));
  const oppna = (schema) => { andra(schema); ga('remsa'); };
  const laggTill = (s) => {
    const nu = remsa || { titel: 'Min remsa', dagar: [{ dag: 'Dagen', poster: [] }] };
    const sista = nu.dagar.length - 1;
    andra({ ...nu, dagar: nu.dagar.map((d, i) => (i === sista ? { ...d, poster: [...d.poster, { id: s.id, text: s.namn, alternativ: [] }] } : d)) });
  };

  if (view === 'visa' && path === undefined) {
    const schema = route.kod ? packaUpp(route.kod, finns) : remsa;
    if (schema) {
      return <VisaView key={route.kod || 'utkast'} schema={schema} onStang={() => { if (window.history.state?.inne) window.history.back(); else oppna(schema); }} />;
    }
  }

  return (
    <div className="app" onClick={lank}>
      <header className="topbar no-print">
        <a className="brand" href={till()}><img src={till('favicon.svg')} alt="" width="34" height="34" /><span>Kottens bildstöd</span></a>
        <nav className="tabs" aria-label="Huvudmeny">
          {MENY.map(([mal, namn, d, vyer]) => (
            <a key={mal} href={till(mal)} className={'tab' + (vyer.includes(view) ? ' active' : '')} aria-current={vyer.includes(view) ? 'page' : undefined}><I d={d} /><span>{namn}</span></a>
          ))}
        </nav>
        <button type="button" className={'sound-toggle' + (ljud ? ' on' : '')} onClick={() => setLjud(!ljud)} aria-pressed={ljud} aria-label={ljud ? 'Ljudet är på' : 'Ljudet är av'}>
          <I d={ljud ? 'M4 9v6h4l5 4V5L8 9ZM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11' : 'M4 9v6h4l5 4V5L8 9ZM17 9l5 6M22 9l-5 6'} />
        </button>
      </header>

      <main>
        {view === 'hem' && <HomeView onSkriv={(t) => { setStart(t); andra(null); ga('remsa'); }} onOppna={oppna} />}
        {view === 'remsa' && <RemsaView remsa={remsa} andra={andra} angra={angra} kanAngra={innan.length > 0} start={start} onStartad={() => setStart(null)} onVisa={visa} onArk={(s) => { setArk(s); ga('ark'); }} />}
        {view === 'kotten' && <KottenView remsa={remsa} andra={andra} angra={angra} kanAngra={innan.length > 0} onVisa={visa} />}
        {view === 'prata' && <PrataView />}
        {view === 'figur' && <FigurView />}
        {view === 'mallar' && <MallarView />}
        {view === 'mall' && <MallView key={route.id} id={route.id} onVisa={visa} onAndra={oppna} />}
        {view === 'ark' && <SchemaView incoming={ark} onConsumed={() => setArk(null)} />}
        {view === 'bibliotek' && <BibliotekView key={route.kategori} kategori={route.kategori} onLaggTill={laggTill} />}
        {view === 'bild' && <BildView key={route.id} id={route.id} onLaggTill={laggTill} />}
        {view === 'spel' && <SpelView />}
        {view === 'guide' && <GuideView />}
        {view === 'artikel' && <ArtikelView key={route.id} id={route.id} />}
        {view === 'agenter' && <AgentView />}
        {view === 'testa' && <TestaView />}
        {view === 'bedom' && <BedomView />}
        {view === 'om' && <OmView />}
        {(view === 'saknas' || view === 'visa') && (
          <div className="view page-head">
            <h1>{view === 'visa' ? 'Ingen remsa att visa' : 'Sidan finns inte'}</h1>
            <p>{view === 'visa' ? 'Länken är tom eller trasig. Be om en ny, eller välj en färdig remsa.' : 'Adressen stämmer inte, eller så har sidan flyttat.'}</p>
            <p><a className="btn" href={till('bildschema')}>Färdiga bildscheman</a> <a className="btn" href={till('bibliotek')}>Bildbibliotek</a></p>
          </div>
        )}
      </main>

      <footer className="sitefoot no-print">
        <nav aria-label="Fler sidor">
          <a href={till('remsa')}>Gör en remsa</a><a href={till('kotten')}>Prata med Kotten</a><a href={till('prata')}>Pratkarta</a><a href={till('figur')}>Din figur</a><a href={till('bildschema')}>Färdiga bildscheman</a><a href={till('bibliotek')}>Bildbibliotek</a><a href={till('guide')}>Guide</a><a href={till('ark')}>A4-ark</a><a href={till('testa')}>Testa bilderna med ett barn</a><a href={till('agenter')}>För appar och agenter</a><a href={till('om')}>Om sajten</a>
        </nav>
        <p>Bilder: CC0, fria för allt. Ljud: fritt för icke-kommersiellt bruk (röst: OmniVoice, CC BY-NC).</p>
        <p>En systersajt till <a href="https://www.skolappar.org/">Skolappar</a>, gratis appar för skola och hem.</p>
      </footer>
    </div>
  );
}
