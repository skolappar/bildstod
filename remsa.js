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

`;
const STEG_REGLER = `Så gör du stegen:
- Ett steg är EN sak som händer eller ska göras, i rätt ordning. Inte en bild per ord.
- En resa blir TVÅ steg, först hur man tar sig dit och sedan platsen: "åka buss till simhallen" blir "Åka buss" och "Simhallen",
  "vi cyklar till mormor" blir "Cykla" och "Hos mormor". Platsen är det barnet undrar över: tappa aldrig bort den.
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
- Läs hela remsan. Är barnet i en simhall betyder "Bada" en bassäng och inte ett badkar.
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

const harSteg = (nu) => Boolean(nu?.dagar?.some((d) => d.poster?.length));
const kortRemsa = (nu) => JSON.stringify({ titel: clean(nu.titel, 60), dagar: nu.dagar.slice(0, 7).map((d) => ({ dag: clean(d.dag, 20), steg: (d.poster || []).slice(0, 12).map((p) => ({ text: clean(p.text, 40) })) })) });
// An answer we could not read is asked for once more.
async function fraga(ask, messages, las) {
  try { return las(readJson(await ask(messages))); }
  catch (e) {
    if (e.status || e.name === 'TimeoutError') throw e;
    return las(readJson(await ask(messages)));
  }
}

// ask(messages) -> text. nu: the strip on the screen ({ titel, dagar: [{ dag, poster }] }), when it is to be changed.
export async function gorRemsa({ text, nu, manifest, ask }) {
  const plan = await fraga(ask, [
    { role: 'system', content: STEG_PROMPT + STEG_REGLER + (harSteg(nu) ? ANDRA_PROMPT + kortRemsa(nu) : '') },
    { role: 'user', content: text },
  ], readSteg);
  return medBilder({ plan, nu, manifest, ask });
}

// The steps get their pictures.
async function medBilder({ plan, nu, manifest, ask }) {
  // A step that is already on the screen keeps the picture the person has (perhaps chosen by hand).
  const innan = new Map();
  if (harSteg(nu)) for (const d of nu.dagar) for (const p of d.poster || []) innan.set(key(p.text), p);
  const steg = plan.dagar.flatMap((d) => d.steg);
  const nya = steg.filter((s) => !innan.get(key(s.text))?.id);
  nya.forEach((s, i) => { s.nr = i + 1; s.kand = kandidater(manifest, s); });

  const attValja = nya.filter((s) => s.kand.length);
  let val = null;
  if (attValja.length) {
    try {
      const lista = attValja.map((s) => `${s.nr}. ${s.text}\n${s.kand.map(({ s: b }) => `   ${b.id} = ${b.namn}${b.sokord?.length ? ' (' + b.sokord.slice(0, 4).join(', ') + ')' : ''}`).join('\n')}`).join('\n');
      val = readJson(await ask([{ role: 'system', content: VALJ_PROMPT }, { role: 'user', content: `Hela remsan: ${plan.titel}: ${steg.map((s) => s.text).join(', ')}\n\n${lista}` }])).val || {};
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

// ---- Talking with Kotten: the same strip, made a little at a time while Kotten and the child talk.
const KOTTEN_PROMPT = `Du är Kotten, en snäll och lugn liten kotte som hjälper ett barn att göra en remsa med bilder över vad som ska hända.
Barnet är 3 till 9 år och pratar högt med dig. Ibland pratar en vuxen i stället. Texten du får kommer från taligenkänning och kan ha fel
ord: gissa vad som menas ("sim hallen" är simhallen, "glas" när man äter är nog glass).
Svara ENDAST med JSON:
{"svar":"Vad mysigt, till farmor! Vad gör ni hos farmor?","remsa":{"titel":"Till farmor","dagar":[{"dag":"","steg":[{"text":"Åka tåg","sok":["åka tåg","tåg"]},{"text":"Hos farmor","sok":["farmor","besöka"]}]}]},"oro":false}

"svar" är det du säger högt:
- En eller två korta meningar, högst 20 ord. Enkla ord, inga emojier, inga listor, inga citattecken.
- Bekräfta kort det barnet sa, och bara det: säg inget om sådant som barnet inte har nämnt. Ställ sedan högst EN fråga som för remsan vidare: vad som händer först, sedan eller sist.
- Fråga bara om sådant som hör till remsan. Fråga ALDRIG efter namn, ålder, adress, skola eller andra personuppgifter.
- Har remsan tre steg eller fler, eller säger barnet att det är klart, frågar du inte mer: säg att remsan är klar och att ni kan titta på den.
- Lova inget och säg inget om remsan som inte stämmer. Du är en hjälpare i en app, inte en människa.
- Pratar barnet om något annat svarar du vänligt med en mening och frågar vad som ska hända.

"remsa" är HELA remsan som den ska se ut nu:
- Steg som inte ska ändras skriver du med exakt samma "text" som i remsan nu. Lägg till nytt där det hör hemma i ordningen.
- Säger barnet "nej", "ta bort" eller "i stället" ändrar du bara det.
- Vill barnet göra en helt ny remsa börjar du om.
- Sa barnet inget som ändrar remsan är "remsa" null. Lägg aldrig till steg som barnet inte har sagt.

"oro" är true bara om det låter som att någon gör barnet illa, att barnet är i fara eller vill skada sig. Då är "remsa" null.
En spruta, ett läkarbesök, att vara ledsen eller rädd för mörkret är inte "oro": prata lugnt om det och gör remsan.

`;
// The model decides, but these words are never left to it alone.
const ORO = /(^|[^a-zåäö])((slå|slår|slog|slagit|sparkar|sparkade) (på )?mig|(gör|gjorde|göra) mig illa|vill (inte leva|dö)|skada mig själv|ta livet av|(rör|tar på) (min|mig på) (snopp|snippa)n?)(?![a-zåäö])/i;

// historik: what was said before, [{ jag, kotten }], oldest first. The answer: { svar, oro, schema (null: as it was), saknas }.
export async function prataMedKotten({ text, nu, historik = [], manifest, ask }) {
  if (ORO.test(text)) return { svar: '', oro: true, schema: null, saknas: [] };
  const sagt = historik.slice(-6).map((h) => `Barnet: ${clean(h?.jag, 300)}\nKotten: ${clean(h?.kotten, 220)}`).join('\n');
  const ut = await fraga(ask, [
    { role: 'system', content: KOTTEN_PROMPT + STEG_REGLER + `\n\nRemsan nu: ${harSteg(nu) ? kortRemsa(nu) : 'tom'}${sagt ? `\n\nSamtalet hittills:\n${sagt}` : ''}` },
    { role: 'user', content: text },
  ], (raw) => {
    const svar = clean(raw.svar, 220);
    if (raw.oro !== true && !svar) throw new Error('Kotten said nothing');
    return { svar, oro: raw.oro === true, plan: raw.oro === true || !(raw.remsa?.dagar?.some?.((d) => d?.steg?.length) || raw.remsa?.steg?.length) ? null : readSteg(raw.remsa) };
  });
  if (!ut.plan) return { svar: ut.svar, oro: ut.oro, schema: null, saknas: [] };
  const { saknas, ...schema } = await medBilder({ plan: ut.plan, nu, manifest, ask });
  return { svar: ut.svar, oro: false, schema, saknas };
}
