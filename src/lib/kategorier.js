// The library's categories and the names people see. Shared by the app, the server and /mcp.
export const KATEGORIER = [
  ['skola', 'Skola & ämnen'], ['vardag', 'Vardag & rutiner'], ['instruktioner', 'Instruktioner'],
  ['kommunikation', 'Kommunikation'], ['behov', 'Behov'], ['kanslor', 'Känslor'], ['socialt', 'Socialt'],
  ['manniskor', 'Människor'], ['kroppen', 'Kroppen'], ['platser', 'Platser'], ['trafik', 'Trafik & resor'],
  ['mat', 'Mat & dryck'], ['foremal', 'Föremål'], ['teknik', 'Teknik'], ['fritid', 'Fritid & lek'],
  ['djur', 'Djur'], ['natur', 'Natur'], ['vader', 'Väder'], ['tid', 'Tid'], ['hogtider', 'Högtider'],
  ['begrepp', 'Motsatser, lägen & antal'], ['farg', 'Färger'], ['former', 'Former'],
];
export const kategoriNamn = (id) => KATEGORIER.find(([k]) => k === id)?.[1] || id;

// One sentence of what is in each category, for its own page.
export const KATEGORI_TEXT = {
  skola: 'Bilder för skoldagens ämnen, raster och platser: matte, samling, rast, läxa och skolhus. Använd dem till dagsschemat på tavlan eller på bänken.',
  vardag: 'Bilder för det som händer varje dag hemma: vakna, klä på sig, borsta tänderna, duscha och sova. Grunden i en morgonrutin eller kvällsrutin.',
  instruktioner: 'Bilder som visar vad man ska göra: vänta, lyssna, räcka upp handen, öppna, hämta och klippa. En bild per instruktion.',
  kommunikation: 'Bilder för att svara, fråga och bestämma: ja, nej, mer, slut, jag vet inte och säg igen. Bra på en tavla att peka på.',
  behov: 'Bilder för att säga vad kroppen behöver: kissnödig, trött, varm, kall, ont i magen eller en paus.',
  kanslor: 'Bilder av känslor, från glad och arg till orolig, besviken och trygg. Använd dem i en känslotavla eller i samtal om hur dagen har varit.',
  socialt: 'Bilder för samspel: säga hej, turas om, trösta, dela med sig och vänta på sin tur.',
  manniskor: 'Bilder av människor i barnets liv: familjen, läraren, läkaren, bagaren och busschauffören.',
  kroppen: 'Bilder av kroppens delar och av vård: hand, öra, mage, plåster och spruta.',
  platser: 'Bilder av platser: hemma, klassrummet, affären, simhallen, vårdcentralen och lekplatsen.',
  trafik: 'Bilder för resor och trafik: buss, tåg, övergångsställe, cykelhjälm och trafikljus.',
  mat: 'Bilder av mat och dryck: frukost, frukt, grönsaker, matsalens rätter och det som står på bordet. Gör en matsedel eller en tavla där barnet väljer.',
  foremal: 'Bilder av saker: penna, sax, telefon, boll, klocka och verktyg.',
  teknik: 'Bilder av teknik och skärmar i vardagen och i skolan.',
  fritid: 'Bilder av lek, idrott och hobbyer: simning, fotboll, dans, schack, pussel och tv-spel.',
  djur: 'Bilder av djur: husdjur, bondgårdens djur, skogens djur och djur från hela världen.',
  natur: 'Bilder av naturen: träd, blommor, berg, sjö och eld.',
  vader: 'Bilder av väder och det man har på sig: sol, regn, snö, paraply och solglasögon.',
  tid: 'Bilder för tid: först och sedan, i dag, i morgon, morgon, natt, årstider och månader.',
  hogtider: 'Bilder av högtider och fest: födelsedag, jul, påsk, midsommar och lucia.',
  begrepp: 'Bilder för hur något är, var det är och hur många: stor och liten, tung och lätt, på och under, ett till tio. Motsatserna visas bredvid varandra.',
  farg: 'Bilder av färgerna, en färg per bild.',
  former: 'Bilder av former: cirkel, kvadrat, triangel och andra.',
};
