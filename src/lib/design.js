// The open design system – one source of truth for humans, our own generator,
// and every agent that wants to contribute pictures. Keep this file free of React.

export const PALETTE = [
  { namn: 'Kontur', hex: '#3A2418', roll: 'all kontur, ögon och munnar' },
  { namn: 'Rött', hex: '#E2453C', roll: 'röda saker, det som gör ont' },
  { namn: 'Rävrött', hex: '#F2703F', roll: 'tröjor, skor, lera' },
  { namn: 'Apelsin', hex: '#F7953A', roll: 'orange mat och djur' },
  { namn: 'Sol', hex: '#FFC53D', roll: 'sol, ljus, gula saker' },
  { namn: 'Tall', hex: '#2F8F6B', roll: 'träd, mörkgrönt' },
  { namn: 'Blad', hex: '#7CC05A', roll: 'blad, gräs, ljusgrönt' },
  { namn: 'Sjö', hex: '#4AA3DF', roll: 'vatten, blåa saker' },
  { namn: 'Is', hex: '#CFEAF7', roll: 'glas, fönster, is' },
  { namn: 'Natt', hex: '#33507E', roll: 'natt, jeans, mörkblått' },
  { namn: 'Lila', hex: '#8B6CC9', roll: 'lila saker' },
  { namn: 'Ros', hex: '#F08C86', roll: 'kinder, tunga' },
  { namn: 'Ljusrosa', hex: '#F7C1C4', roll: 'rosa saker' },
  { namn: 'Bark', hex: '#A86A37', roll: 'Kotten, päls, läder' },
  { namn: 'Trä', hex: '#C98D55', roll: 'möbler av trä' },
  { namn: 'Ljust trä', hex: '#E6BB85', roll: 'bröd, ljus päls' },
  { namn: 'Mörkbrun', hex: '#7A4A2A', roll: 'stammar, jord' },
  { namn: 'Grädde', hex: '#FFF3DC', roll: 'ljusa ytor' },
  { namn: 'Stål', hex: '#CFD8DC', roll: 'metall' },
  { namn: 'Grått', hex: '#8D99A3', roll: 'sten, gråa saker' },
  { namn: 'Vit', hex: '#FFFFFF', roll: 'bakgrund, ytor' },
];
// Skin and hair of the five children and the grown-ups (scripts/form/kit.mjs) – for people only.
const MANNISKOR = ['#F4C9A0', '#9A5F3A', '#EFC396', '#F8D3B0', '#C98A5C', '#8A4F24', '#2A1A14', '#1F1A1C', '#E5A93C', '#4A2A18', '#7A4322', '#E3E1DD', '#2C6E8F', '#4B4A86', '#5A4A3F', '#6B4A7A', '#8C2F2A'];

export const DESIGN = {
  namn: 'Kottens bildstöd – designsystem',
  version: '3.0',
  princip: 'En bild ska förklara för ett barn, på ett intuitivt sätt. Ett barn på fem år ska kunna säga vad den betyder utan att se ordet.',
  signum: 'Kottens form: mjuk barkbrun kontur, breda huvuden med en liten topp som på en kotte, stora blanka ögon och en fast färgskala.',
  duk: { viewBox: '0 0 300 300', bakgrund: 'vit eller transparent', motiv: 'centrerat, fyller från ungefär 20 till 280, allt inom 6–294' },
  kontur: { bredd: '8 px, minst 5 px för detaljer', färg: '#3A2418', form: 'mjuka, rundade former med runda ändar' },
  färger: { max_per_bild: 6, palett: PALETTE, regel: 'platta färger, inga gradienter; vanliga färger på kända saker' },
  forbjudet: ['text, bokstäver och siffror', 'skuggor och gradienter', 'bakgrundsmiljöer som inte behövs', 'tunna konturer', 'foton eller 3D', 'flera konkurrerande motiv', 'pilar eller tecken som ensamma bär betydelsen'],
  bra: ['en tydlig silhuett som går att känna igen i 32 px', 'få, stora och knubbiga delar', 'den sida av saken som visar mest', 'handen rör vid saken, foten står på golvet, inget skymmer munnen'],
  människor: 'Byggs av ritlådan scripts/form/kit.mjs, aldrig för hand: samma kropp, naturliga hud- och hårfärger, fem barn som turas om. Vuxna bara när ordet kräver det. Reglerna står i scripts/form/BILDFORM.md.',
  // Samma byggstenar som de stora symbolbiblioteken (Widgit, Boardmaker, ARASAAC)
  // använder, så att en bild betyder samma sak här som i skolan i övrigt.
  schema: [
    'En roll (lärare, elev, kock) ritas som en hel figur som bär eller håller det som hör till rollen.',
    'En handling ritas som en person som gör den, tillsammans med saken det gäller – aldrig bara saken.',
    'Byggnader har samma husform; spetsigt tak för det lilla (hem, förskola), platt tak för det stora (skola, sjukhus), och det som utmärker stället ritas inuti.',
    'Känslor och behov ritas som en hel figur med tydlig hållning, inte bara ett ansikte.',
    'Ansikten finns bara på människor och djur – aldrig på mat, saker, väder eller byggnader.',
    'Två liknande ord skiljer sig i form och sak, inte bara i färg.',
  ],
};

// The exact prompt style our own generator uses. Agents should reuse it verbatim
// and only replace the subject, so new pictures match the existing set.
export const STYLE_PROMPT =
  'A simple flat picture for a five-year-old in a warm picture-book style: one thick soft dark-brown outline ' +
  '(#3a2418) of the same width everywhere, chubby rounded shapes, few large parts, flat clear colours (forest green, ' +
  'sun yellow, sky blue, fox red, warm brown, cream), people with wide heads, hair ending in a small tip, large ' +
  'shining dark eyes and rosy cheeks, one single centered subject filling most of the frame, white background, ' +
  'no text, no letters, no numbers, no shadows, no gradients, no scenery that is not needed, ' +
  'instantly recognizable even very small. Subject: ';

export const KATALOGFORMAT = {
  fil: 'symbols/katalog.json',
  falt: {
    id: 'unikt slug med små bokstäver och understreck, t.ex. ta_pa_skor',
    namn: 'svensk kort namnform, t.ex. "Ta på skor"',
    kategori: 'en av kategorierna i katalogen',
    sokord: 'lista med synonymer och böjningar som barn och pedagoger säger',
    subject: 'engelsk motivbeskrivning som läggs efter stilmallen',
  },
  exempel: { id: 'ta_pa_skor', namn: 'Ta på skor', kategori: 'Kläder', sokord: ['skor', 'knyta', 'stövlar'], subject: 'a pair of simple shoes with two velcro straps, front view, very simple' },
};

const ALLOWED = new Set([...PALETTE.map((p) => p.hex), ...MANNISKOR]);

// Structural checks an agent can run before submitting. Errors block, warnings guide.
export function validateSvg(svg) {
  const errors = [];
  const warnings = [];
  const text = typeof svg === 'string' ? svg.trim() : '';
  if (!text) errors.push('Bilden är tom.');
  if (text && !/^<svg[\s>]/i.test(text)) errors.push('Filen måste vara en SVG som börjar med <svg>.');
  if (text.length > 80_000) errors.push('SVG:n är större än 80 kB – förenkla bilden.');
  for (const [re, msg] of [
    [/<script/i, 'Skript får inte finnas i en SVG.'],
    [/<foreignObject/i, 'foreignObject får inte användas.'],
    [/<image\b/i, 'Bädda inte in rasterbilder – rita med former.'],
    [/\son[a-z]+\s*=/i, 'Händelseattribut (onclick m.m.) får inte finnas.'],
    [/<filter\b|filter\s*=/i, 'Filter och skuggor får inte användas.'],
    [/gradient/i, 'Gradienter får inte användas – använd platta färger.'],
    [/url\(/i, 'url()-referenser får inte användas.'],
  ]) if (re.test(text)) errors.push(msg);

  const colors = [...new Set((text.match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((c) => c.toUpperCase()))];
  const offPalette = colors.filter((c) => {
    const long = c.length === 4 ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c;
    return !ALLOWED.has(long);
  });
  if (offPalette.length) warnings.push('Färger utanför paletten: ' + offPalette.join(', '));
  if (colors.length > 12) warnings.push('Många färger – förenkla.');

  if (!/viewBox\s*=\s*["']\s*0\s+0\s+300\s+300\s*["']/i.test(text)) warnings.push('Sätt viewBox="0 0 300 300" så att bilden skalar som de andra.');
  const widths = [...text.matchAll(/stroke-width\s*=\s*["']?([\d.]+)/gi)].map((m) => Number(m[1]));
  if (widths.length && !widths.some((w) => w >= 7 && w <= 10)) warnings.push('Konturen bör vara 8 px.');

  return { ok: errors.length === 0, errors, warnings, bytes: new TextEncoder().encode(text).length, colors };
}
