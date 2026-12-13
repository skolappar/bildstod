// Talking pictures: say(id) plays /ljud/<id>.mp3. One voice at a time – a new word stops the one
// before, so the app never talks over itself. Sound can be turned off; the choice is remembered.
import { useSyncExternalStore } from 'react';

export const ljudUrl = (id) => import.meta.env.BASE_URL + 'ljud/' + id + '.mp3';

const KEY = 'bildstod:ljud';
let on = true;
try { on = localStorage.getItem(KEY) !== 'av'; } catch { /* private mode */ }
const listeners = new Set();
let audio = null;

// force: a button that only plays the word (Lyssna) plays it even when sound is off.
export function say(id, { force = false } = {}) {
  if ((!on && !force) || !id || typeof Audio === 'undefined') return;
  try {
    if (!audio) audio = new Audio();
    audio.pause();
    audio.src = ljudUrl(id);
    audio.currentTime = 0;
    const p = audio.play();
    if (p && p.catch) p.catch(() => { /* no sound for this word, or the browser said no */ });
  } catch { /* never let sound break a tap */ }
}

export function stop() {
  try { audio?.pause(); } catch { /* ignore */ }
}

export function setLjud(value) {
  on = Boolean(value);
  if (!on) stop();
  try { localStorage.setItem(KEY, on ? 'pa' : 'av'); } catch { /* private mode */ }
  listeners.forEach((l) => l());
}

export function useLjud() {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => on, () => true);
}
