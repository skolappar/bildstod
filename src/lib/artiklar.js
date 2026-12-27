// The guide: short answers to what teachers and parents ask. Each article starts with the answer
// itself (svar), then the reasons and how to do it. Facts come from the sources listed – public
// Swedish ones – and what is our own advice is written as advice.
const SPSM = { namn: 'Tydliggörande pedagogik i förskolan (Specialpedagogiska skolmyndigheten)', url: 'https://www.spsm.se/globalassets/studiepaket-npf/forskola/nya-referensdokument/tydliggorande-pedagogik-i-forskolan---referensdokument.pdf' };
const LARPORTALEN = { namn: 'Visuellt stöd i skolan, Leifler och Norling (Skolverkets lärportal, 2024)', url: 'https://larportalen.skolverket.se/api/resource/P05142839' };
const V1177 = { namn: 'När barn har svårigheter med tal och språk (1177)', url: 'https://www.1177.se/sjukdomar--besvar/hjarna-och-nerver/larande-forstaelse-och-minne/nar-barn-har-svarigheter-med-tal-och-sprak/' };
const VASTMANLAND = { namn: 'Tillverkning av bildstöd för kommunikation och kognition (Region Västmanland)', url: 'https://regionvastmanland.se/globalassets/vardgivare-och-samarbetspartners/behandlingsstod/hjalpmedel/forskrivarutbildningar/tillverkning-av-bildstod-for-kommunikation-och-kognition.pdf' };
const ARASAAC = { namn: 'Terms of use (ARASAAC)', url: 'https://aulaabierta.arasaac.org/en/terms-of-use' };

export const ARTIKLAR = [
  {
    id: 'vad-ar-bildstod', bild: 'titta', publicerad: '2026-12-27',
    titel: 'Vad är bildstöd?',
    beskrivning: 'Bildstöd är bilder som gör det tydligt vad som ska hända eller vad någon vill säga. Här står vad det är, varför det hjälper och hur du börjar.',
    svar: 'Bildstöd är bilder som används för att göra något tydligt: vad som ska hända, i vilken ordning, eller vad någon vill säga. En bild finns kvar när orden är borta. Därför hjälper bildstöd den som har svårt att uppfatta, komma ihåg eller uttrycka sig med tal.',
    avsnitt: [
      { h: 'Varför hjälper bilder?', p: ['Det du säger försvinner så fort du har sagt det. Bilden sitter kvar, och barnet kan titta igen i sin egen takt.', 'Specialpedagogiska skolmyndigheten räknar upp flera skäl. Visuellt stöd kan'], lista: ['avlasta arbetsminnet', 'visa vilken information som är viktigast', 'ge barnet mer tid att ta emot den', 'minska stress och oro', 'göra barnet mer självständigt', 'förbereda inför en förändring'] },
      { h: 'Vad kan bildstöd vara?', p: ['Ett bildschema över dagen, en remsa som visar hur man tvättar händerna, en tavla med känslor att peka på eller ett enda kort som betyder paus. Det kan också vara foton eller riktiga föremål.', 'För små barn är ett föremål eller ett foto ofta lättare att förstå än en ritad bild. Börja konkret och gå vidare till ritade bilder när det fungerar.'] },
      { h: 'Hur börjar jag?', p: ['Börja med en stund som ofta blir svår, och med få bilder. Ibland räcker en enda. Peka på bilden samtidigt som du säger ordet, och använd samma bild för samma sak varje gång.'] },
    ],
    mallar: ['forst-sedan', 'morgonrutin', 'jag-behover'],
    kalla: [SPSM, V1177],
  },
  {
    id: 'bildschema', bild: 'schema', publicerad: '2026-12-27',
    titel: 'Så gör du ett bildschema som fungerar',
    beskrivning: 'Ett bildschema visar dagen eller en uppgift steg för steg med bilder. Så många bilder behövs, så sätter du upp det och så använder du det.',
    svar: 'Ett bildschema visar vad som ska hända, i rätt ordning, med en bild per steg. Börja med få bilder, sätt schemat där barnet ser det, gå igenom det tillsammans och markera det som är klart. Bygg på med fler bilder när barnet förstår dem.',
    avsnitt: [
      { h: 'Hur många bilder ska schemat ha?', p: ['Så få som möjligt. Specialpedagogiska skolmyndigheten råder att inte ha för långa sekvenser, och att börja med en enda bild när schemat är nytt. Då hinner barnet förstå vad bilden betyder. Sedan bygger du på i barnets takt.'] },
      { h: 'Hela dagen eller en uppgift?', p: ['Ett dagsschema visar dagens aktiviteter i ordning. Ett momentschema visar stegen i en enda sak, till exempel att klä på sig. Gör två olika hellre än ett långt.'] },
      { h: 'Så gör du, steg för steg', numrerad: true, lista: ['Skriv vad som ska hända, som du skulle säga det till barnet.', 'Titta igenom bilderna och byt dem barnet inte skulle förstå.', 'Ta bort steg som redan fungerar.', 'Skriv ut och sätt schemat i barnets ögonhöjd, eller visa det på skärmen.', 'Gå igenom det tillsammans innan det börjar.', 'Bocka av, vänd eller flytta det som är klart.'] },
      { h: 'När planen ändras', p: ['Ändra bilden direkt, och visa ändringen. Ett schema som inte stämmer lär barnet att det inte går att lita på.'] },
      { h: 'Om barnet inte bryr sig om schemat', p: ['Då är det schemat som ska ändras. Prova färre bilder, tydligare bilder eller foton från er egen vardag.'] },
    ],
    mallar: ['skoldag', 'morgonrutin', 'kla-pa-sig-ute-vinter'],
    kalla: [SPSM, LARPORTALEN],
  },
  {
    id: 'forst-sedan-tavla', bild: 'forst_sedan', publicerad: '2026-12-27',
    titel: 'Först–sedan-tavla: så använder du den',
    beskrivning: 'En först–sedan-tavla är två bilder: det som ska göras nu och det som kommer efter. Så gör du en, och när den passar bättre än ett schema.',
    svar: 'En först–sedan-tavla har två bilder: först det som ska göras, sedan det som kommer efter. Säg till exempel ”först skor, sedan gå ut” och peka på bilderna. Den passar när ett helt schema är för mycket.',
    avsnitt: [
      { h: 'När passar den?', p: ['När barnet är nytt med bildstöd, är litet, eller när det är bråttom eller oroligt. Den passar också inför något som är tråkigt eller svårt men måste göras.'] },
      { h: 'Vad ska stå efter ”sedan”?', p: ['Något som verkligen händer direkt efteråt. Det behöver inte vara en belöning. ”Först städa, sedan rast” räcker, om det blir rast.', 'Håll det du har visat. Annars slutar tavlan att betyda något.'] },
      { h: 'Så gör du en på en minut', numrerad: true, lista: ['Öppna mallen Först och sedan.', 'Tryck på varje bild och byt till det som gäller nu.', 'Tryck på Visa för barnet och välj Nu och sedan, eller skriv ut som stora bilder.'] },
      { h: 'Nästa steg', p: ['När två bilder fungerar lägger du till en tredje. Så växer tavlan till ett schema utan att barnet behöver lära om.'] },
    ],
    mallar: ['forst-sedan', 'stada-rummet', 'fran-rast-till-lektion'],
    kalla: [SPSM],
  },
  {
    id: 'overgangar', bild: 'timer', publicerad: '2026-12-27',
    titel: 'Lättare övergångar med bilder och timer',
    beskrivning: 'Att byta från lek till mat eller från rast till lektion är ofta svårast på dagen. Så förbereder du bytet med bildstöd och synlig tid.',
    svar: 'Visa vad som kommer härnäst och hur lång tid som är kvar. Säg till i god tid, peka på bilden av nästa sak och låt en timer visa tiden som krymper. Då ser barnet bytet komma i stället för att bli avbrutet.',
    avsnitt: [
      { h: 'Varför är bytet svårt?', p: ['Barnet ska sluta med något, förstå vad som väntar och ofta byta plats samtidigt. Enligt Specialpedagogiska skolmyndigheten kan visuella scheman som visar övergångar minska oro och svåra situationer.'] },
      { h: 'Gör tiden synlig', p: ['Förskolebarn har inte färdigutvecklad tidsuppfattning, och tid är abstrakt för många barn. ”Fem minuter” säger inte så mycket. En färgad skiva som krymper, eller ett timglas, går att se.', 'I vyn Visa för barnet finns en sådan timer.'] },
      { h: 'Så gör du', numrerad: true, lista: ['Säg till några minuter innan, och visa bilden av nästa sak.', 'Starta timern så att barnet ser den.', 'När tiden är slut: peka på nästa bild och säg samma korta mening som förra gången.', 'Låt barnet bocka av det som var.'] },
    ],
    mallar: ['fran-rast-till-lektion', 'forst-sedan', 'kvallsrutin'],
    kalla: [SPSM, LARPORTALEN],
  },
  {
    id: 'bildstod-hemma', bild: 'hem', publicerad: '2026-12-27',
    titel: 'Bildstöd hemma: morgon, kväll och allt däremellan',
    beskrivning: 'Så använder du bildstöd hemma för morgonrutin, läggning och utflykter. Konkreta tips och färdiga remsor att skriva ut.',
    svar: 'Välj den stund som oftast skaver, till exempel morgonen. Gör en remsa med fyra till åtta bilder, sätt den där det händer och gå igenom den när det är lugnt. Låt barnet bocka av. Då är det remsan som säger vad som är kvar, och du slipper tjata.',
    avsnitt: [
      { h: 'Gör den tillsammans', p: ['Fråga barnet vad som kommer först. Låt barnet byta bilder. Då känner det igen remsan när det blir bråttom.'] },
      { h: 'Sätt den där det händer', p: ['Handtvätten vid handfatet, kläderna i hallen, kvällen vid sängen. En remsa på rätt plats är bättre än ett helt schema på kylskåpet.'] },
      { h: 'Samma bilder som i skolan', p: ['Be förskolan eller skolan om en länk till deras remsor, eller skicka dina. Med samma bilder på båda ställena behöver barnet bara lära sig dem en gång.'] },
      { h: 'När det fungerar', p: ['Ta bort steg som går av sig själva. Spara remsan, så finns den kvar om det blir svårt igen, till exempel efter ett lov.'] },
    ],
    mallar: ['morgonrutin', 'kvallsrutin', 'borsta-tanderna', 'ga-pa-toaletten'],
    kalla: [SPSM, V1177],
  },
  {
    id: 'akk-takk-bildstod', bild: 'teckensprak', publicerad: '2026-12-27',
    titel: 'AKK, TAKK och bildstöd: vad är skillnaden?',
    beskrivning: 'AKK är alla sätt att stödja eller ersätta tal. Bildstöd och TAKK är två av dem. Här är skillnaden, kort förklarad.',
    svar: 'AKK betyder alternativ och kompletterande kommunikation och är samlingsnamnet för sätt att stödja eller ersätta tal. Bildstöd är AKK med bilder. TAKK är AKK med tecken, som används tillsammans med talet. Det går bra att använda flera samtidigt.',
    avsnitt: [
      { h: 'Bildstöd', p: ['Bilder, foton och symboler som barnet tittar på eller pekar på. Bilden finns kvar, och den som inte kan tecken förstår den ändå.'] },
      { h: 'TAKK', p: ['Tecken som alternativ och kompletterande kommunikation. Tecknen är lånade från det svenska teckenspråket, men du talar samtidigt och tecknar bara de viktigaste orden. TAKK är alltså inte detsamma som teckenspråk.'] },
      { h: 'Vem hjälper till?', p: ['En logoped utreder och behandlar tal- och språksvårigheter. Fråga på BVC, i skolan eller på vårdcentralen. På flera håll finns kurser i AKK och TAKK för föräldrar.', 'Du behöver ingen utredning för att börja med bilder hemma eller i gruppen.'] },
    ],
    mallar: ['ja-nej-vet-inte', 'jag-behover', 'hur-kanner-du-dig'],
    kalla: [V1177, SPSM],
  },
  {
    id: 'gratis-bildstod', bild: 'skicka', publicerad: '2026-12-27',
    titel: 'Gratis bildstöd: vad finns, och vad får du göra med bilderna?',
    beskrivning: 'Tre gratis sätt att göra bildstöd på svenska eller med fria bilder, och vad licenserna betyder när du trycker, delar och säljer.',
    svar: 'Det finns flera gratis alternativ. Här på Bildstöd för alla skriver du vad som ska hända och får en remsa utan konto; bilderna är CC0 och helt fria. Bildstod.se från Västra Götalandsregionen har många mallar och kräver ett konto. ARASAAC har ett stort bibliotek för icke-kommersiellt bruk.',
    avsnitt: [
      { h: 'Bildstöd för alla (den här sajten)', p: ['Du skriver på vanlig svenska och får en remsa. Bilderna är ritade i en och samma stil, varje ord är uppläst, och du får använda bilderna till vad du vill (CC0). Biblioteket är mindre än de andras: drygt tusen bilder, och det växer.'] },
      { h: 'Bildstod.se', p: ['Görs av Dart i Västra Götalandsregionen. Där finns mallar för kartor, knippor och scheman, och mycket färdigt material, inte minst för vården. Tjänsten är gratis och kräver ett konto.'] },
      { h: 'ARASAAC', p: ['Ett stort spanskt bibliotek som ägs av regionen Aragonien. Licensen är CC BY-NC-SA: du ska ange källan, får inte använda bilderna kommersiellt, och det du gör av dem ska delas på samma villkor.'] },
      { h: 'Vilket ska jag välja?', p: ['Välj efter barnet. Känner barnet redan igen en symbolstil ska du hålla fast vid den. Börjar ni från noll, ta det som du faktiskt hinner använda.'] },
    ],
    mallar: ['morgonrutin', 'skoldag', 'tandlakaren'],
    kalla: [VASTMANLAND, ARASAAC],
  },
];
export const artikel = (id) => ARTIKLAR.find((a) => a.id === id) || null;
