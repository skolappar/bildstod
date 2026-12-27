// Talking pictures: say(id) plays /ljud/<id>.mp3. One voice at a time – a new word stops the one
// before, so the app never talks over itself. Sound can be turned off; the choice is remembered.
import { useSyncExternalStore } from 'react';
import { bildMed } from './katalog.js';
import { frasNamn, harFras } from './fraser.js';
import { symbolUrl } from './api.js';

export const ljudUrl = (id) => import.meta.env.BASE_URL + 'ljud/' + id + '.mp3';

const KEY = 'bildstod:ljud';
let on = true;
try { on = localStorage.getItem(KEY) !== 'av'; } catch { /* private mode */ }
const listeners = new Set();
let audio = null;

// force: a button that only plays the word (Lyssna) plays it even when sound is off.
export function say(id, { force = false } = {}) {
  if (id) spela(ljudUrl(id), force);
}
let tur = 0; // which press the sound belongs to: an answer that comes late is not played
function spela(src, force) {
  tur += 1;
  if ((!on && !force) || typeof Audio === 'undefined') return;
  try {
    if (!audio) audio = new Audio();
    audio.pause();
    audio.src = src;
    audio.currentTime = 0;
    const p = audio.play();
    if (p && p.catch) p.catch(() => { /* no sound for this word, or the browser said no */ });
  } catch { /* never let sound break a tap */ }
}

// A step of a strip, read as it is written: the recorded phrase or word when we have it, else the
// sentence read by Shipholm's voice (kept in this page only), else the picture's own word.
const samma = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
const inspelad = (p) => (harFras(p.text) ? import.meta.env.BASE_URL + 'ljud/fras/' + frasNamn(p.text) + '.mp3' : p.id && (!p.text?.trim() || samma(bildMed.get(p.id)?.namn, p.text)) ? ljudUrl(p.id) : null);
const lasta = new Map();
async function upplast(text) {
  const t = text.trim();
  if (!lasta.has(t)) {
    const r = await fetch('https://api.shipholm.com/speak', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: /[.?!]$/.test(t) ? t : t + '.', voice: 'omni', speed: 0.9 }), signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) throw new Error('speak ' + r.status);
    lasta.set(t, URL.createObjectURL(await r.blob()));
  }
  return lasta.get(t);
}
const lokalt = () => /^(localhost|127\.)/.test(window.location.hostname);
export async function sayPost(p, { force = false } = {}) {
  if (!p || (!on && !force)) return;
  const fil = inspelad(p);
  if (fil) { spela(fil, force); return; }
  if (!p.text?.trim() || lokalt() || !navigator.onLine) { say(p.id, { force }); return; }
  const min = (tur += 1);
  try { const src = await upplast(p.text); if (min === tur) spela(src, force); }
  catch { if (min === tur) say(p.id, { force }); }
}
// The files a strip needs, so it can be shown without a network later.
export const filerFor = (poster) => poster.flatMap((p) => [p.id && symbolUrl(p.id), inspelad(p) || (p.id && ljudUrl(p.id))]).filter(Boolean);

// Two soft notes when the time is up.
export function pling() {
  if (!on || typeof AudioContext === 'undefined') return;
  try {
    const c = new AudioContext();
    [[523, 0], [392, 0.45]].forEach(([hz, t]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = hz; o.connect(g).connect(c.destination);
      g.gain.setValueAtTime(0, c.currentTime + t); g.gain.linearRampToValueAtTime(0.2, c.currentTime + t + 0.03); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 1.2);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 1.3);
    });
    setTimeout(() => c.close(), 2500);
  } catch { /* no sound */ }
}

export function stop() {
  tur += 1;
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
