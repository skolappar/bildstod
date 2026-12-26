// From everyday Swedish to a picture strip, in two questions to the model:
//   1. What happens, step by step? (one step = one thing that happens, never one per word)
//   2. Which of the pictures we found for each step says it best?
// The library is searched between the two, so the model never sees the whole catalogue – this
// works as well with 10 000 pictures as with 1 000. Each step keeps other pictures to swap to,
// and a step without a fitting picture says so (id: null) instead of showing something else.
import { parseSchema } from './src/lib/parser.js';
import { sokMedPoang } from './src/lib/sok.js';

const MAX_STEG = 10; // per day
const ALTERNATIV = 6;

const STEG_PROMPT = `Du hjälper lärare och föräldrar att göra bildstöd: en rad med bilder som visar ett barn vad som ska hända.
Du får en text på vanlig svenska. Svara ENDAST med JSON:
{"titel":"Till tandläkaren","dagar":[{"dag":"","steg":[{"text":"Åka buss","sok":["åka buss","buss"]}]}]}

Så gör du stegen:
- Ett steg är EN sak som händer eller ska göras, i rätt ordning. Inte en bild per ord.
- Oftast 3 till 8 steg. En kort text får få steg.
- En uppräkning (musik, engelska, lunch) blir ett steg per sak, med orden precis som de står: "Musik", "Engelska", "Lunch".
- "text" är 1–4 ord som ett barn förstår: "Åka buss", "Räkna tänder", "Äta glass".
- Säg vad barnet SKA göra. "Inte springa" blir "Gå lugnt".
- Ta med det som gör barnet tryggt om texten säger det, men hitta inte på händelser som inte följer av texten.
- Ber texten om en rutin utan att räkna upp stegen (till exempel "morgonrutin för en fyraåring") gör du ett vanligt förslag.
- "sok" är 3 till 5 sökord i en bildordbok, bäst först: först hela handlingen ("borsta tänder"), sedan saken eller platsen
  ("tandborste"), sist något enklare som betyder samma sak för barnet. Grundform, svenska. Varje sökord måste passa steget ensamt.
- Skriv aldrig personers namn, varken i text eller sok. Skriv "barn", "mamma", "läraren".
- "dag" är tom, utom när texten nämner flera veckodagar: då blir varje dag en egen post ("Måndag").
- Är något svårt eller sorgligt säger du det enkelt, lugnt och sant.`;

const ANDRA_PROMPT = `

Det finns redan en remsa, och texten säger hur den ska ändras. Svara med HELA remsan efter ändringen, i samma JSON.
Steg som inte ska ändras skriver du med exakt samma "text" som nu. Ändra bara det som texten ber om.
Beskriver texten i stället något helt nytt gör du en ny remsa.
Remsan nu: `;

const VALJ_PROMPT = `Du väljer bilder till bildstöd för små barn. För varje steg får du en lista med bilder som finns.
Svara ENDAST med JSON: {"val":{"1":["id","id"],"2":[]}}
- Skriv upp till 3 bild-id per steg, bäst först. Använd bara id ur stegets egen lista.
- Första bilden ska visa det steget betyder, så att barnet förstår utan att läsa.
- Passar ingen bild är listan tom. En bild som betyder något annat är sämre än ingen bild.`;

function readJson(text) {
  const t = String(text || '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b < a) throw new Error('no JSON in the answer');
  return JSON.parse(t.slice(a, b + 1));
}
const clean = (s, n) => String(s ?? '').replace(/[<>{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const key = (s) => clean(s, 60).toLowerCase();

// The pictures worth looking at for one step: the best hits of every search word, first words first.
export function kandidater(manifest, steg, limit = 12) {
  const best = new Map();
  [steg.text, ...steg.sok].forEach((ord, i) => {
    for (const { s, score } of sokMedPoang(manifest, ord, 5)) {
      const v = score - i * 3;
      if (!best.has(s.id) || best.get(s.id).v < v) best.set(s.id, { s, v, score });
    }
  });
  // A word found only inside another word ("tand" in "elefanttand") counts when there is nothing better.
  const alla = [...best.values()].sort((a, b) => b.v - a.v);
  const bra = alla.filter((k) => k.score >= 34);
  return (bra.length ? bra : alla).slice(0, limit);
}

function readSteg(raw) {
  // Some models leave out the day when there is only one.
  const lista = Array.isArray(raw.dagar) ? raw.dagar : Array.isArray(raw.steg) ? [{ steg: raw.steg }] : [];
  const dagar = lista.slice(0, 7).map((d) => ({
    dag: clean(d?.dag, 20) || 'Dagen',
    steg: (Array.isArray(d?.steg) ? d.steg : []).slice(0, MAX_STEG)
      .map((s) => (typeof s === 'string' ? { text: s } : s))
      .map((s) => ({ text: clean(s?.text, 40), sok: (Array.isArray(s?.sok) ? s.sok : []).map((w) => clean(w, 40)).filter(Boolean).slice(0, 6) }))
      .filter((s) => s.text),
  })).filter((d) => d.steg.length);
  if (!dagar.length) throw new Error('no steps in the answer');
  return { titel: clean(raw.titel, 60) || 'Bildremsa', dagar };
}

// ask(messages) -> text. nu: the strip on the screen ({ titel, dagar: [{ dag, poster }] }), when it is to be changed.
export async function gorRemsa({ text, nu, manifest, ask }) {
  const finns = nu?.dagar?.some((d) => d.poster?.length);
  const nuKort = finns ? JSON.stringify({ titel: clean(nu.titel, 60), dagar: nu.dagar.slice(0, 7).map((d) => ({ dag: clean(d.dag, 20), steg: (d.poster || []).slice(0, 12).map((p) => ({ text: clean(p.text, 40) })) })) }) : '';
  const fraga = [
    { role: 'system', content: STEG_PROMPT + (finns ? ANDRA_PROMPT + nuKort : '') },
    { role: 'user', content: text },
  ];
  let plan;
  try { plan = readSteg(readJson(await ask(fraga))); }
  catch (e) {
    if (e.status || e.name === 'TimeoutError') throw e;
    plan = readSteg(readJson(await ask(fraga))); // an answer we could not read: ask once more
  }

  // A step that is already on the screen keeps the picture the person has (perhaps chosen by hand).
  const innan = new Map();
  if (finns) for (const d of nu.dagar) for (const p of d.poster || []) innan.set(key(p.text), p);
  const steg = plan.dagar.flatMap((d) => d.steg);
  const nya = steg.filter((s) => !innan.get(key(s.text))?.id);
  nya.forEach((s, i) => { s.nr = i + 1; s.kand = kandidater(manifest, s); });

  const attValja = nya.filter((s) => s.kand.length);
  let val = null;
  if (attValja.length) {
    try {
      const lista = attValja.map((s) => `${s.nr}. ${s.text}\n${s.kand.map(({ s: b }) => `   ${b.id} = ${b.namn}${b.sokord?.length ? ' (' + b.sokord.slice(0, 4).join(', ') + ')' : ''}`).join('\n')}`).join('\n');
      val = readJson(await ask([{ role: 'system', content: VALJ_PROMPT }, { role: 'user', content: lista }])).val || {};
    } catch (e) {
      if (e.status === 402) throw e;
      console.error('Picture choice without AI:', e.message);
    }
  }
  for (const s of nya) {
    const ids = s.kand.map((k) => k.s.id);
    // Without an answer only a picture whose name or search word is the step itself is good enough.
    const valda = val ? (Array.isArray(val[s.nr]) ? val[s.nr] : []).filter((id) => ids.includes(id)) : s.kand.filter((k) => k.score >= 70).map((k) => k.s.id).slice(0, 1);
    s.id = valda[0] || null;
    s.alternativ = [...new Set([...valda, ...ids])].filter((id) => id !== s.id).slice(0, ALTERNATIV);
  }
  return {
    titel: plan.titel,
    dagar: plan.dagar.map((d) => ({
      dag: d.dag,
      poster: d.steg.map((s) => {
        const p = innan.get(key(s.text));
        return p?.id ? { id: p.id, text: p.text, alternativ: p.alternativ || [] } : { id: s.id, text: s.text, alternativ: s.alternativ };
      }),
    })),
    // What we had no picture for: the search word only, never the text somebody wrote.
    saknas: nya.filter((s) => !s.id).map((s) => (s.sok[0] || s.text).toLowerCase()),
  };
}

// Without AI: match words, and say so.
export function ordmatchning(text, manifest) {
  const { titel, dagar, reply } = parseSchema(text, manifest);
  return {
    titel, reply, saknas: [],
    dagar: dagar.map((d) => ({
      dag: d.dag,
      poster: d.poster.map((p) => ({ ...p, alternativ: kandidater(manifest, { text: p.text, sok: [] }).map((k) => k.s.id).filter((id) => id !== p.id).slice(0, ALTERNATIV) })),
    })),
  };
}
