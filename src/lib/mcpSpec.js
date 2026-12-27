// The /mcp surface: tools, resources, prompts and the handbook that both
// the website and the JSON-RPC endpoint serve. Pure data + builders, no React.
import { DESIGN, STYLE_PROMPT, KATALOGFORMAT } from './design.js';
import { ATTRIBUTION, LICENS, SITE_URL } from './licens.js';

export const DEVIS = 'Öppet bildstöd – fritt att använda och kul att bidra!';

export const BESKRIVNING =
  'Bildstöd för alla är ett öppet bibliotek med talande bilder för svenska skolan och hemmet. ' +
  'Varje bild har en fast adress (SVG) och ett uppläst ord (MP3) som vilken app som helst får använda. ' +
  'Här kan en förälders eller pedagogens egen AI-agent också bidra med bilder som saknas, ' +
  'granska att de följer designsystemet och skapa färdigt material utifrån katalogen.';

export const SKILL_MD = `# Skill: bidra med bildstödssymboler

Du hjälper en familj eller skola att bidra till det öppna bildstödet. Målet är att varje
ny bild ska gå att blanda med de befintliga utan att det syns att de kommer från olika håll.

## Arbetsgång
1. Läs designsystemet (\`bildstod://designsystem\`) och katalogen (\`bildstod://katalog\`).
2. Kontrollera med \`list_symbols\` om ordet redan finns. Återanvänd i första hand.
3. Saknas bilden: beskriv motivet på engelska och lägg det efter stilmallen ordagrant.
4. Rita en SVG på 300×300 med tjocka konturer (3–4 px, #2C3E50), högst fyra platta färger
   ur paletten, vit eller transparent bakgrund, ett enda centrerat motiv och luft runt om.
5. Kör \`submit_symbol_svg\`. Rätta allt som rapporten kallar error och överväg varje warning.
6. Föreslå nya ord med \`propose_symbol\` om katalogen saknar en term helt.

## Stilmall (lägg motivet efter denna text)
${STYLE_PROMPT}<motiv>

## Palett
${DESIGN.färger.palett.map((p) => `- ${p.namn} \`${p.hex}\` – ${p.roll}`).join('\n')}

## Absolut inte
${DESIGN.forbjudet.map((f) => `- ${f}`).join('\n')}

## Bra bilder
${DESIGN.bra.map((b) => `- ${b}`).join('\n')}

## Byggstenar (samma som Widgit, Boardmaker och ARASAAC)
${DESIGN.schema.map((s) => `- ${s}`).join('\n')}
`;

const TRAFF = 'id, namn, kategori, sokord, svg_url (bilden, SVG 300×300), mp3_url (ordet uppläst på svenska, eller null), page_url (bildens sida), plus licens och attribution';

export const TOOLS = [
  {
    name: 'find_symbol',
    description:
      'Find a ready-made picture (and the word read aloud) for a Swedish word – for any app, free to use. ' +
      'Need a picture of a toothbrush? find_symbol("tandborste"). Returns the best matches, best first: ' + TRAFF + '. ' +
      'Use svg_url in <img src>, play mp3_url with new Audio(mp3_url) – both may be linked straight from your app (CORS is open) or downloaded into it. ' +
      'Pictures are CC0; the sound is CC BY-NC (non-commercial, credit the voice). Search in Swedish, basic form ("hund", "äta", "glad").',
    inputSchema: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Ett svenskt ord eller uttryck, t.ex. "tandborste", "tvätta händer", "glad".' },
        limit: { type: 'integer', minimum: 1, maximum: 20, default: 5 },
      },
      required: ['q'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_symbol',
    description:
      'One picture by its id (from find_symbol or list_symbols), e.g. get_symbol("tandborste"): the same fields as find_symbol plus svg – the SVG text itself, ' +
      'to inline it or save it in your app as public/bilder/<id>.svg. Includes the licence and the attribution line to show.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string', description: 'Bildens id, t.ex. "tandborste" eller "borsta_tander".' } },
      required: ['id'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_design_system',
    description: 'Hela designsystemet: palett, konturer, regler, katalogformat och den exakta stilmallen för motiv.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'list_symbols',
    description: 'Lista eller sök i det befintliga bildbiblioteket så att agenten återanvänder bilder i stället för att rita dubbletter.',
    inputSchema: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Fritext, t.ex. "skor" eller "vänta".' },
        kategori: { type: 'string', description: 'Begränsa till en kategori.' },
        limit: { type: 'integer', minimum: 1, maximum: 500, default: 60 },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'library_stats',
    description: 'Antal bilder totalt och per kategori – bra för att se var biblioteket har luckor.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'propose_symbol',
    description: 'Föreslå ett nytt ord/symbol till katalogen (hamnar som förslag för granskning).',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Unikt slug, t.ex. ta_pa_skor.' },
        namn: { type: 'string' },
        kategori: { type: 'string' },
        sokord: { type: 'array', items: { type: 'string' } },
        subject: { type: 'string', description: 'Engelsk motivbeskrivning (utan stilmallen).' },
        motivering: { type: 'string', description: 'Varför behövs bilden?' },
      },
      required: ['id', 'namn', 'kategori', 'subject'],
      additionalProperties: false,
    },
  },
  {
    name: 'submit_symbol_svg',
    description: 'Lämna in en färdig SVG. Servern kontrollerar stil, säkerhet och palett och sparar den som bidrag för granskning.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Symbolens id, t.ex. ta_pa_skor.' },
        svg: { type: 'string', description: 'Hela SVG-koden.' },
        namn: { type: 'string' },
        kategori: { type: 'string' },
        sokord: { type: 'array', items: { type: 'string' } },
      },
      required: ['id', 'svg'],
      additionalProperties: false,
    },
  },
  {
    name: 'list_schedules',
    description: 'The ready-made Swedish picture schedules and boards (morning routine, toilet, dentist, feelings …): title, the steps with picture id and words, and the page where a person can print it, change it or show it to a child. Look here before you build one.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'build_schedule',
    description: 'Gör en bildremsa av vanlig svenska, t.ex. "Vi åker buss till tandläkaren och sen köper vi en glass". Svarar med ett steg per sak som händer: text, bildens id och andra bilder att byta till (alternativ). id är null när ingen bild passar. visa_url är en länk som visar remsan för barnet i helskärm; remsan ligger i själva länken. Skriv inga personnamn.',
    inputSchema: {
      type: 'object',
      properties: { text: { type: 'string', description: 'Beskrivning av dagen eller veckan.' } },
      required: ['text'],
      additionalProperties: false,
    },
  },
];

export const RESOURCES = [
  { uri: 'bildstod://designsystem', name: 'Designsystemet', description: 'Palett, konturer, regler och stilmall.', mimeType: 'application/json' },
  { uri: 'bildstod://katalog', name: 'Katalogen', description: 'Alla befintliga symboler med id, namn, kategori och sökord.', mimeType: 'application/json' },
  { uri: 'bildstod://skill', name: 'Skill: bidra med symboler', description: 'Steg-för-steg för en agent som ska rita och lämna in bilder.', mimeType: 'text/markdown' },
  { uri: 'bildstod://licens', name: 'Licens', description: 'Villkoren för att använda och bidra.', mimeType: 'text/markdown' },
];

export const PROMPTS = [
  {
    name: 'skapa-symbol',
    description: 'Ber agenten rita en ny symbol enligt designsystemet och lämna in den.',
    arguments: [
      { name: 'ord', description: 'Ordet eller handlingen, t.ex. "vänta 10 minuter".', required: true },
      { name: 'kategori', description: 'Kategori, om du vet den.', required: false },
    ],
  },
  {
    name: 'granska-bild',
    description: 'Ber agenten granska en bild mot designsystemets checklista.',
    arguments: [{ name: 'id', description: 'Symbolens id.', required: true }],
  },
];

export const LICENS_MD = `# Licens och delning

Bilderna och koden är öppna och fria att använda, ändra och dela – i skolan, hemmet och i egna appar.
Ingen licenskostnad, ingen inlåsning. Bidrag granskas för att hålla designsystemet enhetligt och
publiceras sedan under samma öppna villkor. Ange gärna "Bildstöd för alla" som källa.

- Bilderna: ${LICENS.bild.licens} (${LICENS.bild.url}). ${LICENS.bild.villkor}
- Ljudet (orden upplästa): ${LICENS.ljud.licens} (${LICENS.ljud.url}). ${LICENS.ljud.villkor}
- Koden: ${LICENS.kod.licens}.

Rad att visa där bilderna och ljudet används: "${ATTRIBUTION}"

Rösten: ${LICENS.ljud.rost}
`;

export function buildHandbook({ antal = 0, kategorier = [], site = SITE_URL } = {}) {
  return {
    namn: 'Bildstöd för alla',
    version: '1.1',
    devis: DEVIS,
    beskrivning: BESKRIVNING,
    endpoint: { handbok: '/mcp', rpc: 'POST /mcp (JSON-RPC 2.0)', api: '/api' },
    oppet_api: {
      sok: `${site}/api/sok?q=tandborste`,
      bild: `${site}/api/bild/<id>`,
      svg: `${site}/bilder/<id>.svg`,
      mp3: `${site}/ljud/<id>.mp3`,
      sida: `${site}/bild/<id>`,
      cors: 'Access-Control-Allow-Origin: *',
    },
    attribution: ATTRIBUTION,
    antal_bilder: antal,
    kategorier,
    designsystem: DESIGN,
    stilmall: STYLE_PROMPT,
    katalogformat: KATALOGFORMAT,
    bidragsflode: [
      'Läs designsystemet och katalogen.',
      'Sök med list_symbols – återanvänd hellre än att rita en dubblett.',
      'Rita en SVG på 300×300 enligt stilmallen.',
      'Lämna in med submit_symbol_svg och rätta rapportens fel.',
      'Föreslå nya ord med propose_symbol när katalogen saknar en term.',
    ],
    verktyg: TOOLS,
    resurser: RESOURCES,
    promptar: PROMPTS,
    licens: LICENS_MD,
    exempel: [
      'Bygger du en skolapp? find_symbol("tandborste") ger bild och uppläst ord, klara att använda.',
      'Sätt din agent mot /mcp och be den fylla luckorna i katalogen.',
      'Låt agenten skapa ett färdigt schema för veckan utifrån katalogen.',
      'Be agenten granska en bild och rätta den tills den matchar designsystemet.',
    ],
  };
}
