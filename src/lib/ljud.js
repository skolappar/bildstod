// Talking pictures: say(id) plays /ljud/<id>.mp3. One voice at a time – a new word stops the one
// before, so the app never talks over itself. Sound can be turned off; the choice is remembered.
import { useSyncExternalStore } from 'react';
import { bildMed } from './katalog.js';
import { frasNamn, harFras } from './fraser.js';
import { symbolUrl } from './api.js';
import { inspelad as pratFil } from './prat.js';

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
function spela(src, force, klar) {
  tur += 1;
  if ((!on && !force) || typeof Audio === 'undefined') return;
  try {
    if (!audio) audio = new Audio();
    audio.pause();
    audio.onended = audio.onerror = klar || null;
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
// Pratkartan: one word, or the whole sentence. A sentence that is not recorded is read by Shipholm's
// voice; without a network, or when the voice has been used enough for a day, the words are said one
// after the other instead – the board is never silent.
export const ordLjud = (w) => (samma(bildMed.get(w.b)?.namn, w.t) ? ljudUrl(w.b) : !w.eget && pratFil(w.t) ? import.meta.env.BASE_URL + 'ljud/prat/' + pratFil(w.t) + '.mp3' : null);
export const meningLjud = (text) => (pratFil(text) ? import.meta.env.BASE_URL + 'ljud/prat/' + pratFil(text) + '.mp3' : null);
export async function sayOrd(w) {
  const fil = ordLjud(w);
  if (fil) spela(fil, true); else await sayRad([w], w.t);
}
export async function sayRad(rad, text) {
  if (!rad.length) return;
  const fil = rad.length === 1 ? ordLjud(rad[0]) : meningLjud(text);
  if (fil) { spela(fil, true); return; }
  spela('', true); audio?.pause(); // the press belongs to this sentence: what was playing stops
  const min = tur;
  if (!lokalt() && navigator.onLine) {
    try { const src = await upplast(text); if (min === tur) spela(src, true); return; } catch { if (min !== tur) return; }
  }
  const filer = rad.map((w) => ordLjud(w) || ljudUrl(w.b));
  const nasta = () => { const f = filer.shift(); if (f) spela(f, true, nasta); };
  nasta();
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
