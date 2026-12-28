// What each address is called and says about itself: title, description, share image, structured
// data, and whether search engines should list it. The server writes it into the page; the app
// uses the same titles when a person moves around.
import { MALLAR, mall, mallarMed } from './mallar.js';
import { ARTIKLAR, artikel } from './artiklar.js';
import { FRAGOR } from './fragor.js';
import { KATEGORIER, KATEGORI_TEXT, kategoriNamn } from './kategorier.js';
import { LICENS, SITE_NAMN } from './licens.js';

const FASTA = {
  hem: ['Bildstöd gratis: skriv, få ett bildschema, skriv ut', 'Skriv på vanlig svenska vad som ska hända och få en remsa med bilder som barnet förstår. Gratis bildstöd för hem, förskola och skola, utan konto.'],
  remsa: ['Gör ett bildschema genom att skriva', 'Skriv vad som ska hända, så får du ett bildschema med en bild per steg. Byt bilder, skriv ut, visa på skärmen eller dela en länk. Gratis och utan konto.'],
  kotten: ['Prata med Kotten: bildschema genom att prata', 'Berätta högt för Kotten vad som ska hända. Kotten frågar, och en bild dyker upp för varje steg. Gratis bildstöd på svenska för barn som inte skriver än, utan konto.'],
  prata: ['Pratkarta: barnet trycker på bilder, Kotten läser meningen', 'Gratis samtalskarta på svenska för barn som har svårt att prata. Tryck på jag, vill och juice, så hörs ”Jag vill ha juice”. Fungerar i mobil och surfplatta, utan konto.'],
  figur: ['Gör barnets egen figur till bildstödet', 'Välj hud, hår, tröja, glasögon, hörapparat och rullstol. Sedan är barnet självt med på bilderna i bildschemat och på pratkartan. Gratis, och figuren stannar i din webbläsare.'],
  mallar: ['Färdiga bildscheman att skriva ut gratis', `${MALLAR.length} färdiga bildscheman och pektavlor: morgonrutin, kvällsrutin, toalett, handtvätt, skoldag, tandläkare, känslor. Skriv ut, ändra eller visa på skärmen.`],
  bibliotek: ['Bildbibliotek: fria bilder till bildstöd', 'Över tusen ritade bilder till bildstöd, alla med ordet uppläst på svenska. Sök, ladda ner och använd fritt i skola, hem och eget material (CC0).'],
  guide: ['Guide till bildstöd för lärare och föräldrar', 'Korta svar på vanliga frågor om bildstöd: hur många bilder ett schema ska ha, hur en först–sedan-tavla används och hur övergångar blir lättare.'],
  spel: ['Spel med bilder: memory och Säg ordet', 'Memory och Säg ordet med samma bilder som i bildstödet. Barnet lär känna bilderna och tränar ord och läsning. Gratis.'],
  agenter: ['Bildstöd för appar och AI-agenter', 'Öppet API och MCP-server för svenskt bildstöd: sök bilder, hämta SVG och ljud, och gör en remsa av en text. Ingen nyckel behövs.'],
  om: ['Om Kottens bildstöd: fria bilder, CC0', 'Varför bilderna är fria, hur de är ritade och testade, vem som står bakom och hur du kan bidra.'],
  testa: ['Testa bilderna med ett barn', 'Hjälp oss se om bilderna går att förstå. Barnet ser 15 bilder och säger vad det är. Det tar ungefär fem minuter, utan namn och utan konto.'],
  bedom: ['Bedöm svaren', 'För den som bedömer barnens svar.'],
  ark: ['Bygg ett A4-ark med bilder', 'Dra bilder till ett A4-ark och skriv ut.'],
  visa: ['Bildremsa', 'En bildremsa att visa på skärmen.'],
  saknas: ['Sidan finns inte', 'Den här sidan finns inte.'],
};
export const STIGAR = { remsa: 'remsa', kotten: 'kotten', mallar: 'bildschema', bibliotek: 'bibliotek', guide: 'guide', spel: 'spel', agenter: 'agenter', om: 'om', ark: 'ark', visa: 'visa', prata: 'prata', figur: 'figur', testa: 'testa', bedom: 'bedom' };

export function sidansNamn(v, katalog) {
  if (v.view === 'mall') { const m = mall(v.id); return [m.karta ? `${m.titel} Tavla med bilder att skriva ut` : `${m.titel} med bilder: gratis bildschema`, m.ingress]; }
  if (v.view === 'artikel') { const a = artikel(v.id); return [a.titel, a.beskrivning]; }
  if (v.view === 'bibliotek' && v.kategori) return [`${kategoriNamn(v.kategori)}: bilder till bildstöd`, `${KATEGORI_TEXT[v.kategori]} Fria att skriva ut och använda.`];
  if (v.view === 'bild') {
    const s = katalog.get(v.id);
    if (!s) return ['Bilden finns inte', 'Det finns ingen bild på den här adressen.'];
    return [`${s.namn}: bildstöd med bild och ljud`, `Bild av ”${s.namn}” till bildstöd, med ordet uppläst på svenska. Skriv ut, ladda ner eller lägg i ett bildschema. Fri att använda i skola och hem (CC0).`];
  }
  return FASTA[v.view];
}
export const stig = (v) => (v.view === 'hem' ? '' : v.view === 'mall' ? 'bildschema/' + v.id : v.view === 'artikel' ? 'guide/' + v.id : v.view === 'bild' ? 'bild/' + v.id : v.kategori ? 'bibliotek/' + v.kategori : STIGAR[v.view] || '');

const smulor = (site, delar) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Start', ''], ...delar].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site}/${p}` })),
});
const lista = (site, poster) => ({ '@type': 'ItemList', numberOfItems: poster.length, itemListElement: poster.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, url: `${site}/${p}` })) });

// ljud(id): is the word recorded? png: can the server make PNGs?
export function sidinfo(v, { site, katalog, ljud = () => false, png = false }) {
  const saknas = v.view === 'saknas' || (v.view === 'bild' && !katalog.has(v.id));
  const [namn, beskrivning] = sidansNamn(v, katalog);
  const url = `${site}/${saknas ? '' : stig(v)}`;
  const vem = { '@type': 'Organization', '@id': `${site}/#org`, name: SITE_NAMN, url: `${site}/`, logo: `${site}/icons/icon-512.png`, parentOrganization: { '@type': 'Organization', name: 'Skolappar', url: 'https://www.skolappar.org/' } };
  const bildUrl = (id) => (png ? `${site}/bilder/png/${id}.png` : `${site}/bilder/${id}.svg`);
  const ut = {
    status: saknas ? 404 : 200,
    titel: `${namn} | ${SITE_NAMN}`.length <= 65 || v.view === 'bild' ? `${namn} | ${SITE_NAMN}` : namn,
    namn, beskrivning, url,
    index: !saknas && !['visa', 'ark', 'bedom'].includes(v.view),
    typ: v.view === 'artikel' || v.view === 'bild' ? 'article' : 'website',
    bild: `${site}/og.png`, bildText: `${SITE_NAMN}: skriv vad som ska hända och få en remsa med bilder`, bred: true, data: [],
  };
  if (saknas) return ut;

  if (v.view === 'hem') {
    ut.data = [
      { '@type': 'WebSite', '@id': `${site}/#webbplats`, url: `${site}/`, name: SITE_NAMN, alternateName: ['Bildstöd', 'bildstod.skolappar.org'], inLanguage: 'sv-SE', description: beskrivning, publisher: { '@id': `${site}/#org` } },
      vem,
      {
        '@type': 'WebApplication', '@id': `${site}/#app`, name: SITE_NAMN, url: `${site}/`, applicationCategory: 'EducationalApplication', operatingSystem: 'Webbläsare', inLanguage: 'sv-SE', isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'SEK' }, license: LICENS.kod.url, description: beskrivning,
        audience: { '@type': 'EducationalAudience', educationalRole: ['teacher', 'parent', 'student'] },
        featureList: ['Bildschema av en text på vanlig svenska', `${MALLAR.length} färdiga bildscheman och pektavlor`, 'Först–sedan-tavla med timer', `${katalog.size} fria bilder med uppläst ord (CC0)`, 'Utskrift som ark, kort, lodrät remsa eller stora bilder', 'Barnets egen figur i bilderna', 'Dela med en länk, utan konto'],
      },
      { '@type': 'FAQPage', '@id': `${site}/#fragor`, mainEntity: FRAGOR.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ];
  } else if (v.view === 'mall') {
    const m = mall(v.id);
    ut.bild = png ? `${site}/og/${m.id}.png` : ut.bild;
    ut.bildText = `${m.titel}: ${m.s.map(([, t]) => t).join(', ')}`;
    const gemensamt = { name: namn, description: m.ingress, url, image: ut.bild, inLanguage: 'sv-SE', isAccessibleForFree: true, license: LICENS.bild.url };
    ut.data = [
      m.karta
        ? { '@type': 'LearningResource', ...gemensamt, learningResourceType: 'Pektavla', teaches: m.s.map(([, t]) => t), publisher: vem }
        : { '@type': 'HowTo', name: m.titel, description: m.ingress, url, image: ut.bild, inLanguage: 'sv-SE', step: m.s.map(([id, text], i) => ({ '@type': 'HowToStep', position: i + 1, name: text, text, image: bildUrl(id) })) },
      smulor(site, [['Färdiga bildscheman', 'bildschema'], [m.titel, 'bildschema/' + m.id]]),
    ];
  } else if (v.view === 'artikel') {
    const a = artikel(v.id);
    ut.data = [
      {
        '@type': 'Article', headline: a.titel, description: a.beskrivning, abstract: a.svar, url, mainEntityOfPage: url, inLanguage: 'sv-SE', image: bildUrl(a.bild),
        datePublished: a.publicerad, dateModified: a.andrad || a.publicerad, author: vem, publisher: vem, citation: a.kalla.map((k) => k.url), isAccessibleForFree: true,
      },
      smulor(site, [['Guide', 'guide'], [a.titel, 'guide/' + a.id]]),
    ];
  } else if (v.view === 'bild') {
    const s = katalog.get(v.id);
    ut.bild = bildUrl(s.id); ut.bildText = `Bild: ${s.namn}`; ut.bred = false;
    ut.ljud = ljud(s.id) ? `${site}/ljud/${s.id}.mp3` : null;
    ut.data = [
      {
        '@type': 'ImageObject', '@id': `${url}#bild`, name: s.namn, caption: s.namn, description: `Bildstöd för ordet ”${s.namn}” (${kategoriNamn(s.kategori)}).`,
        contentUrl: bildUrl(s.id), url, inLanguage: 'sv-SE', keywords: [s.namn, ...(s.sokord || [])].join(', '),
        license: LICENS.bild.url, acquireLicensePage: url, creditText: SITE_NAMN, creator: { '@type': 'Organization', name: SITE_NAMN, url: `${site}/` }, copyrightNotice: 'CC0 1.0 – fri att använda', isAccessibleForFree: true,
      },
      ...(ut.ljud ? [{ '@type': 'AudioObject', '@id': `${url}#ljud`, name: `${s.namn}, uppläst`, contentUrl: ut.ljud, encodingFormat: 'audio/mpeg', inLanguage: 'sv-SE', license: LICENS.ljud.url, creditText: `${SITE_NAMN}, röst OmniVoice (k2-fsa)` }] : []),
      smulor(site, [['Bildbibliotek', 'bibliotek'], [kategoriNamn(s.kategori), 'bibliotek/' + s.kategori], [s.namn, 'bild/' + s.id]]),
    ];
  } else if (v.view === 'bibliotek') {
    const poster = v.kategori ? [...katalog.values()].filter((s) => s.kategori === v.kategori).map((s) => [s.namn, 'bild/' + s.id]) : KATEGORIER.map(([id, n]) => [n, 'bibliotek/' + id]);
    ut.data = [
      { '@type': 'CollectionPage', name: namn, description: beskrivning, url, inLanguage: 'sv-SE', license: LICENS.bild.url, mainEntity: lista(site, poster) },
      smulor(site, [['Bildbibliotek', 'bibliotek'], ...(v.kategori ? [[kategoriNamn(v.kategori), 'bibliotek/' + v.kategori]] : [])]),
    ];
  } else if (v.view === 'mallar' || v.view === 'guide') {
    const poster = v.view === 'mallar' ? MALLAR.map((m) => [m.titel, 'bildschema/' + m.id]) : ARTIKLAR.map((a) => [a.titel, 'guide/' + a.id]);
    ut.data = [{ '@type': 'CollectionPage', name: namn, description: beskrivning, url, inLanguage: 'sv-SE', mainEntity: lista(site, poster) }, smulor(site, [[v.view === 'mallar' ? 'Färdiga bildscheman' : 'Guide', stig(v)]])];
  } else if (!['visa', 'ark', 'bedom'].includes(v.view)) {
    ut.data = [{ '@type': 'WebPage', name: namn, description: beskrivning, url, inLanguage: 'sv-SE' }, smulor(site, [[namn, stig(v)]])];
  }
  return ut;
}

// Every address worth finding, in the order a person would look.
export const allaVagar = (katalog) => [
  { view: 'hem' }, { view: 'remsa' }, { view: 'kotten' }, { view: 'prata' }, { view: 'figur' }, { view: 'mallar' }, ...MALLAR.map((m) => ({ view: 'mall', id: m.id })),
  { view: 'guide' }, ...ARTIKLAR.map((a) => ({ view: 'artikel', id: a.id })),
  { view: 'bibliotek' }, ...KATEGORIER.map(([kategori]) => ({ view: 'bibliotek', kategori })),
  { view: 'spel' }, { view: 'testa' }, { view: 'om' }, { view: 'agenter' },
  ...[...katalog.keys()].map((id) => ({ view: 'bild', id })),
];
export { mallarMed };
