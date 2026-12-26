import { useEffect, useState } from 'react';
import HomeView from './views/HomeView.jsx';
import ChatView from './views/ChatView.jsx';
import SchemaView from './views/SchemaView.jsx';
import BibliotekView from './views/BibliotekView.jsx';
import SpelView from './views/SpelView.jsx';
import ArtiklarView from './views/ArtiklarView.jsx';
import OmView from './views/OmView.jsx';
import AgentView from './views/AgentView.jsx';
import BildView from './views/BildView.jsx';
import { setLjud, useLjud } from './lib/ljud.js';

const TABS = [
  { id: 'hem', label: 'Hem', icon: '⌂' },
  { id: 'chatt', label: 'Gör en remsa', icon: '💬' },
  { id: 'schema', label: 'Schema', icon: '▦' },
  { id: 'bibliotek', label: 'Bildbibliotek', icon: '🖼' },
  { id: 'spel', label: 'Spel', icon: '🎲' },
  { id: 'artiklar', label: 'Pedagogik', icon: '📖' },
  { id: 'agenter', label: 'För agenter', icon: '🤖' },
  { id: 'om', label: 'Öppet & fritt', icon: '♥' },
];

const BASE = import.meta.env.BASE_URL;
const TITLE = typeof document !== 'undefined' ? document.title : 'Bildstöd för alla';

// The address decides the screen: /bild/<id> is a picture's own page, ?kategori=… opens the library.
function fromLocation() {
  const path = window.location.pathname.slice(BASE.length - 1);
  const bild = /^\/bild\/([a-z0-9_]+)\/?$/.exec(path);
  if (bild) return { view: 'bild', id: bild[1] };
  const kategori = new URLSearchParams(window.location.search).get('kategori');
  if (kategori) return { view: 'bibliotek', kategori };
  return { view: 'hem' };
}

export default function App() {
  const [route, setRoute] = useState(fromLocation);
  const [pending, setPending] = useState(null);
  const [remsa, setRemsa] = useState(null);
  const ljud = useLjud();
  const view = route.view;

  useEffect(() => {
    const back = () => setRoute(fromLocation());
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  function setView(next) {
    if (window.location.pathname !== BASE || window.location.search) window.history.pushState(null, '', BASE);
    document.title = TITLE;
    setRoute({ view: next });
    window.scrollTo(0, 0);
  }
  function openBild(id) {
    window.history.pushState(null, '', BASE + 'bild/' + id);
    setRoute({ view: 'bild', id });
    window.scrollTo(0, 0);
  }
  function openSchema(schema) { setPending(schema); setView('schema'); }

  return (
    <div className="app">
      <header className="topbar no-print">
        <button className="brand" onClick={() => setView('hem')} aria-label="Till startsidan">
          <img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width="34" height="34" />
          <span>Bildstöd för alla</span>
        </button>
        <button
          className={'sound-toggle' + (ljud ? ' on' : '')}
          onClick={() => setLjud(!ljud)}
          aria-pressed={ljud}
          title={ljud ? 'Ljudet är på – tryck för att stänga av' : 'Ljudet är av – tryck för att sätta på'}
        >
          <span aria-hidden="true">{ljud ? '🔊' : '🔇'}</span> Ljud {ljud ? 'på' : 'av'}
        </button>
        <nav className="tabs" aria-label="Huvudmeny">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={'tab' + (view === t.id || (view === 'bild' && t.id === 'bibliotek') ? ' active' : '')}
              onClick={() => setView(t.id)}
              aria-current={view === t.id ? 'page' : undefined}
            >
              <span aria-hidden="true">{t.icon}</span> {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {view === 'hem' && <HomeView onNavigate={setView} />}
        {view === 'chatt' && <ChatView remsa={remsa} setRemsa={setRemsa} onSchema={openSchema} />}
        {view === 'schema' && <SchemaView incoming={pending} onConsumed={() => setPending(null)} />}
        {view === 'bibliotek' && <BibliotekView kategori={route.kategori} onOpen={openBild} />}
        {view === 'bild' && <BildView key={route.id} id={route.id} onOpen={openBild} onNavigate={setView} />}
        {view === 'spel' && <SpelView />}
        {view === 'artiklar' && <ArtiklarView />}
        {view === 'agenter' && <AgentView />}
        {view === 'om' && <OmView />}
      </main>

      <footer className="sitefoot no-print">
        <p>
          <strong>Bildstöd för alla</strong> – öppet bildstöd utan licenskostnader. Bilder och kod är
          fria att använda, ändra och dela; ljudet fritt för icke-kommersiellt bruk (röst: OmniVoice, CC BY-NC).
        </p>
      </footer>
    </div>
  );
}