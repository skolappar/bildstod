// What a person says becomes text: recorded here, turned into text by Shipholm's speech recognition
// in Sweden (nothing is kept) and given back. It stops by itself when the person has finished talking.
import { useCallback, useEffect, useRef, useState } from 'react';

const URL_TAL = 'https://api.shipholm.com/transcribe';
const MAX_S = 30, TYST_S = 1.8, INGET_S = 8; // longest recording; quiet after talking; nothing said at all
export const kanSpela = () => typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== 'undefined';
const typ = () => ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find((t) => MediaRecorder.isTypeSupported?.(t));
const fel = (skal) => Object.assign(new Error(skal), { skal });

// When has somebody talked, and stopped? Fed with the loudness (0–1) and the time in ms; the room's own noise is learnt.
export function tystnad({ tyst = TYST_S, inget = INGET_S, max = MAX_S } = {}) {
  let golv = null, talat = 0, senast = 0, start = null, forra = 0;
  return (niva, nu) => {
    if (start === null) { start = nu; forra = nu; golv = niva; }
    golv = niva < golv ? niva : golv + (niva - golv) * 0.002;
    const hors = niva > Math.max(0.015, golv * 3);
    if (hors) { talat += nu - forra; senast = nu; }
    forra = nu;
    if (nu - start > max * 1000) return 'slut';
    if (talat > 200) return nu - senast > tyst * 1000 ? 'klar' : null;
    return nu - start > inget * 1000 ? 'inget' : null;
  };
}

// Begin to record, after a press. slut(why) is called once: 'klar', 'inget' or 'slut'.
export async function spelaIn({ slut, niva }) {
  let strom;
  try { strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch (e) { throw fel(e?.name === 'NotAllowedError' ? 'nekad' : 'mik'); }
  const rec = new MediaRecorder(strom, typ() ? { mimeType: typ() } : undefined), bitar = [];
  rec.ondataavailable = (e) => { if (e.data.size) bitar.push(e.data); };
  let ctx = null, klocka = 0, borta = false;
  const stada = () => { clearInterval(klocka); ctx?.close().catch(() => {}); ctx = null; strom.getTracks().forEach((t) => t.stop()); };
  rec.start(250);
  const vakt = tystnad();
  try {
    ctx = new AudioContext();
    const a = ctx.createAnalyser(), buf = new Float32Array((a.fftSize = 1024));
    ctx.createMediaStreamSource(strom).connect(a);
    klocka = setInterval(() => {
      a.getFloatTimeDomainData(buf);
      const n = Math.sqrt(buf.reduce((s, v) => s + v * v, 0) / buf.length);
      niva?.(Math.min(1, n * 8));
      const varfor = vakt(n, performance.now());
      if (varfor && !borta) { borta = true; clearInterval(klocka); slut(varfor); }
    }, 80);
  } catch { klocka = setTimeout(() => slut('slut'), MAX_S * 1000); }
  return {
    stopp: () => new Promise((klar) => { rec.onstop = () => { stada(); klar(new Blob(bitar, { type: rec.mimeType || 'audio/webm' })); }; if (rec.state === 'inactive') rec.onstop(); else rec.stop(); }),
    avbryt: () => { borta = true; rec.onstop = null; if (rec.state !== 'inactive') rec.stop(); stada(); },
  };
}

export async function tillText(ljud, signal) {
  for (let forsok = 0; ; forsok += 1) {
    const form = new FormData();
    form.append('audio', ljud, 'tal');
    let r;
    try { r = await fetch(URL_TAL, { method: 'POST', body: form, credentials: 'omit', signal }); }
    catch (e) { throw e.name === 'AbortError' ? e : fel('nat'); }
    const d = await r.json().catch(() => ({}));
    if (r.ok) return String(d.text || '').trim().slice(0, 1000);
    if (r.status === 503 && d.reason === 'busy' && forsok < 2) { await new Promise((v) => setTimeout(v, 2000)); continue; }
    if (r.status === 422) return '';
    throw fel(r.status === 429 ? 'trott' : 'tjanst');
  }
}

export const FELTEXT = {
  nekad: 'Mikrofonen är avstängd för sidan. Slå på den i webbläsaren, eller skriv i stället.',
  mik: 'Jag hittar ingen mikrofon. Skriv i stället.',
  nat: 'Nätet svarar inte. Prova igen om en stund.',
  trott: 'Du har pratat så mycket som går för i dag. Skriv i stället.',
  tjanst: 'Det gick inte att höra vad du sa just nu. Skriv i stället, eller prova igen.',
};

// lage: 'vila' | 'lyssnar' | 'hor' (making text of it). onText('') = nothing was said.
export function useMikrofon({ onText, onFel }) {
  const [lage, setLage] = useState('vila');
  const [niva, setNiva] = useState(0);
  const [finns, setFinns] = useState(false); // after the first drawing: the server does not know the browser
  const nu = useRef({ rec: null, av: null, tur: 0 }), svar = useRef({});
  svar.current = { onText, onFel };
  const avbryt = useCallback(() => {
    nu.current.tur += 1; nu.current.rec?.avbryt(); nu.current.av?.abort(); nu.current.rec = null;
    setLage('vila'); setNiva(0);
  }, []);
  useEffect(() => { setFinns(kanSpela()); return avbryt; }, [avbryt]);

  const klar = useCallback(async (varfor) => {
    const { rec, tur } = nu.current;
    if (!rec) return;
    nu.current.rec = null; setNiva(0);
    if (varfor === 'inget') { rec.avbryt(); setLage('vila'); svar.current.onText(''); return; }
    setLage('hor');
    try {
      const ljud = await rec.stopp();
      nu.current.av = new AbortController();
      const text = await tillText(ljud, nu.current.av.signal);
      if (tur !== nu.current.tur) return;
      setLage('vila'); svar.current.onText(text);
    } catch (e) { if (tur === nu.current.tur) { setLage('vila'); svar.current.onFel(e.skal || 'tjanst'); } }
  }, []);
  const lyssna = useCallback(async () => {
    if (nu.current.rec) return;
    const tur = (nu.current.tur += 1);
    setLage('lyssnar');
    try {
      const rec = await spelaIn({ slut: klar, niva: setNiva });
      if (tur !== nu.current.tur) { rec.avbryt(); return; }
      nu.current.rec = rec;
    } catch (e) { if (tur === nu.current.tur) { setLage('vila'); svar.current.onFel(e.skal || 'mik'); } }
  }, [klar]);
  return { finns, lage, niva, lyssna, klar, avbryt };
}
