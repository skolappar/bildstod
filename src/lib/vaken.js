// The screen stays on while the child uses it, and the page behind does not scroll.
import { useEffect } from 'react';

export function useVaken(pa) {
  useEffect(() => {
    if (!pa) return undefined;
    let las = null, slut = false;
    const be = async () => { try { if (document.visibilityState === 'visible') { las = await navigator.wakeLock?.request('screen'); if (slut) las?.release(); } } catch { /* not offered */ } };
    be();
    document.addEventListener('visibilitychange', be);
    document.documentElement.classList.add('visar');
    return () => { slut = true; document.removeEventListener('visibilitychange', be); document.documentElement.classList.remove('visar'); las?.release?.().catch(() => {}); };
  }, [pa]);
}
export function sparaFiler(urls) {
  const c = typeof navigator === 'undefined' ? null : navigator.serviceWorker?.controller;
  for (let i = 0; c && i < urls.length; i += 400) c.postMessage({ type: 'cache', urls: urls.slice(i, i + 400) });
}
