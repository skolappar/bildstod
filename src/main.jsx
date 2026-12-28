import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { figurKod, lana } from './lib/figur.js';
import './index.css';

lana(figurKod(window.location.hash)); // a shared strip can carry the child's figure
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// A real app: on the home screen and without a network (public/sw.js). Not in the dev preview.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // What the first visit loaded before the worker was in charge: let it keep those too.
    const tell = (worker) => worker?.postMessage({ type: 'cache', urls: performance.getEntriesByType('resource').map((e) => e.name) });
    navigator.serviceWorker.addEventListener('controllerchange', () => tell(navigator.serviceWorker.controller));
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => tell(reg.active))
      .catch(() => { /* the app works without it */ });
  });
}
