// Ready-made strips and boards. One source for the app, the server's pages and /mcp.
// s: a strip, [picture, words] in the order it happens. k: a board to point at (karta).
// Only pictures that people guessed right in the blind test, or that were redrawn after it.
export const GRUPPER = [
  ['hemma', 'Hemma'],
  ['skola', 'Förskola och skola'],
  ['ivag', 'Åka iväg'],
  ['ma', 'Känna och må bra'],
  ['tavlor', 'Tavlor att peka på'],
];

export const MALLAR = [
  {
    id: 'morgonrutin', grupp: 'hemma', titel: 'Morgonrutin',
    ingress: 'Åtta bilder från att barnet vaknar till att ni går. Barnet ser vad som är kvar, så att du slipper påminna om varje sak.',
    s: [['vakna', 'Vakna'], ['toalett', 'Gå på toaletten'], ['kla_pa', 'Klä på mig'], ['frukost', 'Äta frukost'], ['borsta_tander', 'Borsta tänderna'], ['borsta_haret', 'Borsta håret'], ['ryggsack', 'Ta ryggsäcken'], ['ga_till_skolan', 'Gå till skolan']],
    tips: ['Gå igenom bilderna kvällen innan, när det inte är bråttom.', 'Ta bort det som redan fungerar. Fyra bilder kan räcka.', 'Ha samma ordning varje dag, även på helgen om det går.'],
  },
  {
    id: 'kvallsrutin', grupp: 'hemma', titel: 'Kvällsrutin och läggning',
    ingress: 'Kvällen i åtta lugna steg, från kvällsmat till sömn. Det sista steget är alltid detsamma, så att barnet vet när dagen är slut.',
    s: [['smorgas', 'Äta kvällsmat'], ['dusch', 'Duscha'], ['ta_pa_pyjamas', 'Ta på pyjamas'], ['borsta_tander', 'Borsta tänderna'], ['toalett', 'Gå på toaletten'], ['godnattsaga', 'Läsa en saga'], ['slacka_lampan', 'Släcka lampan'], ['sova', 'Sova']],
    tips: ['Skriv ut hur många böcker ni läser: en bild per bok.', 'Lägg till det barnet brukar be om, till exempel vatten eller en kram, som ett eget steg.', 'Låt barnet bocka av själv.'],
  },
  {
    id: 'ga-pa-toaletten', grupp: 'hemma', titel: 'Gå på toaletten',
    ingress: 'Toalettbesöket steg för steg, i den ordning det händer. Sätt remsan i barnets ögonhöjd bredvid toaletten.',
    s: [['byxor', 'Dra ner byxorna'], ['toalett', 'Sitta på toaletten'], ['toalettpapper', 'Torka mig'], ['byxor', 'Dra upp byxorna'], ['spola_toaletten', 'Spola'], ['tvatta_hander', 'Tvätta händerna'], ['torka_hand', 'Torka händerna']],
    tips: ['Plasta in remsan, den hamnar i ett badrum.', 'Använd samma remsa hemma och på förskolan.', 'Börja med de steg som barnet brukar glömma.'],
  },
  {
    id: 'tvatta-handerna', grupp: 'hemma', titel: 'Tvätta händerna',
    ingress: 'Handtvätt i fem bilder att sätta vid handfatet, hemma eller på förskolan.',
    s: [['kran', 'Sätta på vattnet'], ['tval', 'Ta tvål'], ['tvatta_hander_tval', 'Gnugga händerna'], ['tvatta_hander', 'Skölja av tvålen'], ['torka_hand', 'Torka händerna']],
    tips: ['Sjung en kort sång medan ni gnuggar, så blir det lagom länge.', 'Sätt bilderna från vänster till höger ovanför kranen.'],
  },
  {
    id: 'borsta-tanderna', grupp: 'hemma', titel: 'Borsta tänderna',
    ingress: 'Tandborstningen i fem steg, med en tydlig slutbild så att barnet ser när det är färdigt.',
    s: [['tandborste', 'Ta tandborsten'], ['tandkram', 'Ta tandkräm'], ['borsta_tander', 'Borsta tänderna'], ['glas', 'Skölja borsten'], ['klar', 'Klart']],
    tips: ['Sätt timern på två minuter när ni visar remsan på skärmen.', 'Hjälp barnet att borsta. Bilderna visar ordningen, inte hur väl det blir gjort.'],
  },
  {
    id: 'duscha', grupp: 'hemma', titel: 'Duscha',
    ingress: 'Duschen från att klä av sig till att vara torr igen. Bra när vattnet eller slutet är det svåra.',
    s: [['kla_av', 'Klä av mig'], ['dusch', 'Duscha'], ['schampo', 'Tvätta håret'], ['tval', 'Tvätta kroppen'], ['handduk', 'Torka mig'], ['kla_pa', 'Klä på mig']],
    tips: ['Ta bort ”Tvätta håret” de dagar ni hoppar över det, så stämmer remsan.', 'Häng den utanför duschen så att den håller sig torr.'],
  },
  {
    id: 'kla-pa-sig-ute-vinter', grupp: 'hemma', titel: 'Klä på sig ute på vintern',
    ingress: 'Vinterkläderna i rätt ordning, från strumpor till vantar. Passar i hallen och i förskolans kapprum.',
    s: [['strumpor', 'Strumpor'], ['byxor', 'Täckbyxor'], ['stovlar', 'Vinterskor'], ['jacka', 'Jacka'], ['halsduk', 'Halsduk'], ['mossa', 'Mössa'], ['vantar', 'Vantar'], ['ga_ut', 'Gå ut']],
    tips: ['Lägg kläderna på golvet i samma ordning som bilderna.', 'Byt bilderna efter årstid: samma remsa, andra kläder.'],
  },
  {
    id: 'stada-rummet', grupp: 'hemma', titel: 'Städa rummet',
    ingress: '”Städa ditt rum” är många saker på en gång. Här är de en i taget.',
    s: [['samla_ihop', 'Samla leksakerna'], ['sortera_lador', 'Lägga i rätt låda'], ['slanga_skrap', 'Slänga skräp'], ['tvattkorg', 'Smutsiga kläder i korgen'], ['dammsuga', 'Dammsuga'], ['klar', 'Klart']],
    tips: ['Börja med två bilder om det känns stort.', 'Säg vad som händer efteråt: lägg till en bild på något roligt sist.'],
  },
  {
    id: 'packa-ryggsacken', grupp: 'hemma', titel: 'Packa ryggsäcken',
    ingress: 'En packlista i bilder. Barnet jämför bilden med det som ligger i väskan.',
    s: [['ryggsack', 'Öppna ryggsäcken'], ['matsack', 'Matsäck'], ['vattenflaska', 'Vattenflaska'], ['bok', 'Bok'], ['troja', 'Extra tröja'], ['dra_blixtlas', 'Stänga väskan']],
    tips: ['Gör en egen lista för idrottsdagen: byt bilderna och spara.', 'Häng listan vid ytterdörren.'],
  },
  {
    id: 'forst-sedan', grupp: 'skola', titel: 'Först och sedan',
    ingress: 'Två bilder: först det som ska göras, sedan det som väntar. Den minsta remsan, och ofta den bästa att börja med.',
    s: [['stada', 'Städa'], ['surfplatta', 'Spela']],
    tips: ['Byt bilderna till det som gäller just nu.', 'Håll det du lovar: det som står efter ”sedan” ska hända.', 'Använd vyn ”Nu och sedan” på skärmen, med timer om det behövs.'],
  },
  {
    id: 'skoldag', grupp: 'skola', titel: 'En dag i skolan',
    ingress: 'Ett dagsschema att ändra efter er egen dag. Bilderna står i den ordning dagen går.',
    s: [['samling', 'Samling'], ['lasa', 'Läsa'], ['langrast', 'Rast'], ['matematik', 'Matte'], ['lunch', 'Lunch'], ['musik', 'Musik'], ['hoglasning', 'Högläsning'], ['skolslut', 'Gå hem']],
    tips: ['Gå igenom dagen tillsammans på morgonen.', 'Ändra bilden direkt när planen ändras, så att schemat alltid stämmer.', 'Säg vad ämnet innehåller till den som behöver mer: gör en egen remsa för lektionen.'],
  },
  {
    id: 'samling', grupp: 'skola', titel: 'Samling',
    ingress: 'Vad som händer på samlingen och hur man gör, för barn som undrar när den är slut.',
    s: [['sitta_golv', 'Sitta i ringen'], ['saga_hej', 'Säga hej'], ['sjunga', 'Sjunga'], ['kalender', 'Vilken dag är det?'], ['vanta_pa_sin_tur', 'Vänta på min tur'], ['lyssna', 'Lyssna'], ['klar', 'Klart']],
    tips: ['Låt ett barn flytta markeringen till nästa bild.', 'Ha samma första och sista bild varje dag.'],
  },
  {
    id: 'fran-rast-till-lektion', grupp: 'skola', titel: 'Från rast till lektion',
    ingress: 'Bytet mellan ute och inne i sex steg. Övergångar är ofta svårare än själva aktiviteten.',
    s: [['sta_i_led', 'Ställa oss i led'], ['kom_in', 'Gå in'], ['hanga_upp_jackan', 'Hänga upp jackan'], ['tvatta_hander', 'Tvätta händerna'], ['sitt_ner', 'Sitta på min plats'], ['lyssna', 'Lyssna']],
    tips: ['Säg till några minuter innan och visa bilden samtidigt.', 'Sätt en remsa vid dörren och en vid platsen.'],
  },
  {
    id: 'ata-i-matsalen', grupp: 'skola', titel: 'Äta i matsalen',
    ingress: 'Lunchen från handtvätt till att gå ut. Matsalen är hög och full av folk, så ordningen hjälper.',
    s: [['tvatta_hander', 'Tvätta händerna'], ['koa', 'Stå i kö'], ['tallrik', 'Ta en tallrik'], ['ata', 'Äta'], ['duka_av', 'Ställa bort tallriken'], ['ga_ut', 'Gå ut']],
    tips: ['Lägg till en bild på maten när ni vet vad det blir.', 'Lägg till hörselkåpor eller en lugn plats om ljudet är svårt.'],
  },
  {
    id: 'inskolning', grupp: 'skola', titel: 'Första dagarna på förskolan',
    ingress: 'Inskolningen med det viktigaste sagt rakt ut: någon hämtar dig efteråt.',
    s: [['ga_till_skolan', 'Gå till förskolan'], ['saga_hejda', 'Säga hej då'], ['leka_tillsammans', 'Leka'], ['lunch', 'Äta lunch'], ['vila', 'Vila'], ['kram', 'Jag blir hämtad'], ['hem', 'Gå hem']],
    tips: ['Läs remsan som en berättelse hemma före första dagen.', 'Låt barnet ha en egen kopia i fickan.'],
  },
  {
    id: 'utflykt', grupp: 'skola', titel: 'Utflykt',
    ingress: 'En dag som inte är som vanligt blir tryggare när barnet ser hela dagen, också hemvägen.',
    s: [['ryggsack', 'Ta ryggsäcken'], ['sta_i_led', 'Gå på led'], ['buss', 'Åka buss'], ['skog', 'Vara i skogen'], ['matsack', 'Äta matsäck'], ['leka_tillsammans', 'Leka'], ['buss', 'Åka buss tillbaka'], ['skolhus', 'Tillbaka i skolan']],
    tips: ['Visa remsan dagen innan.', 'Dela länken med hemmet, så kan barnet titta där också.'],
  },
  {
    id: 'tandlakaren', grupp: 'ivag', titel: 'Till tandläkaren',
    ingress: 'Vad som händer hos tandläkaren, i ordning. Förbered besöket hemma och ta med remsan dit.',
    s: [['bil', 'Åka till tandläkaren'], ['vanta', 'Vänta'], ['tandlakare', 'Träffa tandläkaren'], ['mun', 'Gapa stort'], ['tand', 'Räkna tänderna'], ['klar', 'Klart'], ['hem', 'Åka hem']],
    tips: ['Fråga kliniken vad de ska göra, så att remsan stämmer.', 'Visa remsan för tandläkaren också. Då följer ni samma ordning.'],
  },
  {
    id: 'lakare-och-spruta', grupp: 'ivag', titel: 'Läkarbesök och spruta',
    ingress: 'Ett lugnt och sant sätt att visa en vaccination. Sprutan finns med, och det som kommer efter.',
    s: [['vardcentral', 'Gå till vårdcentralen'], ['vanta', 'Vänta'], ['sjukskoterska', 'Träffa sjuksköterskan'], ['spruta', 'Få en spruta'], ['satta_plaster', 'Få ett plåster'], ['klar', 'Klart'], ['hem', 'Åka hem']],
    tips: ['Säg som det är om det gör ont en kort stund.', 'Lägg till något ni gör efteråt, till exempel en glass.'],
  },
  {
    id: 'frisoren', grupp: 'ivag', titel: 'Till frisören',
    ingress: 'Klippningen steg för steg, för den som tycker att saxen eller kappan är obehaglig.',
    s: [['frisor', 'Gå till frisören'], ['sitt_ner', 'Sitta i stolen'], ['schampo', 'Tvätta håret'], ['sax', 'Klippa håret'], ['torka_haret', 'Torka håret'], ['klar', 'Klart']],
    tips: ['Ta bort hårtvätten om ni hoppar över den.', 'Sätt timern i Visa för barnet, så syns det hur länge det är kvar.'],
  },
  {
    id: 'simhallen', grupp: 'ivag', titel: 'Bada i simhallen',
    ingress: 'Dusch, bad och dusch igen. Remsan visar att duschen efteråt hör till.',
    s: [['simhall', 'Gå till simhallen'], ['byta_om', 'Byta om'], ['dusch', 'Duscha'], ['simning', 'Bada'], ['dusch', 'Duscha igen'], ['handduk', 'Torka mig'], ['kla_pa', 'Klä på mig'], ['mellanmal', 'Äta mellanmål']],
    tips: ['Säg till tio minuter innan badet är slut.', 'Plasta in remsan om den ska med in.'],
  },
  {
    id: 'handla-mat', grupp: 'ivag', titel: 'Handla mat',
    ingress: 'Affären från lista till kassa. Ge barnet en egen uppgift, så blir det mindre att vänta på.',
    s: [['skriva_lista', 'Skriva en lista'], ['affar', 'Gå till affären'], ['handla_mat', 'Plocka varor'], ['koa', 'Stå i kö'], ['betala', 'Betala'], ['bara_vaska', 'Bära hem']],
    tips: ['Gör en egen lista i bilder: mjölk, bröd, äpplen.', 'Gå när det är lugnt i affären, den första gången.'],
  },
  {
    id: 'aka-buss', grupp: 'ivag', titel: 'Åka buss',
    ingress: 'Bussresan från hållplats till att gå av. Bra att öva in före den första resan.',
    s: [['ga', 'Gå till hållplatsen'], ['vanta', 'Vänta på bussen'], ['buss', 'Gå på bussen'], ['sitt_ner', 'Sitta ner'], ['trycka_knapp', 'Trycka på stopp'], ['ga_ut', 'Gå av']],
    tips: ['Lägg till vart ni ska, sist på remsan.', 'Räkna hållplatserna tillsammans.'],
  },
  {
    id: 'kalas', grupp: 'ivag', titel: 'Gå på kalas',
    ingress: 'Ett kalas i sju bilder, med hej i början och hej då i slutet.',
    s: [['sla_in_present', 'Slå in presenten'], ['saga_hej', 'Säga hej'], ['ge_present', 'Ge presenten'], ['leka_tillsammans', 'Leka'], ['tarta', 'Äta tårta'], ['saga_tack', 'Säga tack'], ['hem', 'Åka hem']],
    tips: ['Fråga vilka lekar det blir och lägg till dem.', 'Kom överens om ett sätt att säga ”jag vill ta en paus”.'],
  },
  {
    id: 'nar-jag-blir-arg', grupp: 'ma', titel: 'När jag blir arg',
    ingress: 'En plan för starka känslor. Gör den tillsammans när barnet är lugnt, så att den är bekant när den behövs.',
    s: [['arg', 'Jag är arg'], ['saga_stopp', 'Jag säger stopp'], ['andas', 'Jag andas djupt'], ['jag_behover_paus', 'Jag tar en paus'], ['vatten', 'Jag dricker vatten'], ['beratta', 'Jag berättar'], ['lugn', 'Jag är lugn']],
    tips: ['Byt till det som lugnar just det här barnet.', 'Peka på bilden i stället för att prata när det är som värst.'],
  },
  {
    id: 'be-om-hjalp', grupp: 'ma', titel: 'Be om hjälp',
    ingress: 'Vad man kan göra när något är svårt, i stället för att ge upp eller vänta tyst.',
    s: [['kan_inte', 'Jag kan inte'], ['racka_upp', 'Jag räcker upp handen'], ['vanta', 'Jag väntar'], ['be_om_hjalp', 'Jag ber om hjälp'], ['saga_tack', 'Jag säger tack']],
    tips: ['Sätt remsan på bänken.', 'Lägg till vad barnet kan göra medan det väntar.'],
  },
  {
    id: 'hur-kanner-du-dig', grupp: 'tavlor', titel: 'Hur känner du dig?', karta: true,
    ingress: 'En känslotavla med tolv känslor. Barnet pekar, och på skärmen säger bilden sitt ord.',
    s: [['glad', 'Glad'], ['ledsen', 'Ledsen'], ['arg', 'Arg'], ['radd', 'Rädd'], ['orolig', 'Orolig'], ['lugn', 'Lugn'], ['trott', 'Trött'], ['hungrig', 'Hungrig'], ['sjuk', 'Sjuk'], ['besviken', 'Besviken'], ['ensam', 'Ensam'], ['trygg', 'Trygg']],
    tips: ['Börja med fyra känslor och ta bort resten.', 'Peka själv också: ”jag är trött i dag”.', 'Fråga flera gånger om dagen, inte bara när något är fel.'],
  },
  {
    id: 'jag-behover', grupp: 'tavlor', titel: 'Jag behöver', karta: true,
    ingress: 'En tavla för att säga vad man behöver utan att prata: hjälp, paus, toalett, vatten.',
    s: [['hjalp_mig', 'Hjälp'], ['jag_behover_paus', 'Paus'], ['toalett', 'Toaletten'], ['vatten', 'Vatten'], ['ata', 'Mat'], ['kram', 'Kram'], ['tyst', 'Tystare'], ['varm_om', 'Jag är varm'], ['kall_om', 'Jag är kall'], ['ont', 'Jag har ont'], ['mer', 'Mer'], ['slut', 'Slut']],
    tips: ['Svara direkt när barnet pekar, så lär det sig att tavlan fungerar.', 'Ha tavlan framme jämt, inte bara vid vissa tillfällen.'],
  },
  {
    id: 'ja-nej-vet-inte', grupp: 'tavlor', titel: 'Ja, nej och vet inte', karta: true,
    ingress: 'De sex viktigaste svaren. Låt ”vet inte” och ”stopp” vara lika självklara som ja och nej.',
    s: [['ja', 'Ja'], ['nej', 'Nej'], ['kanske', 'Kanske'], ['jag_vet_inte', 'Jag vet inte'], ['sag_igen', 'Säg igen'], ['saga_stopp', 'Stopp']],
    tips: ['Ställ frågan, vänta och räkna tyst till tio.', 'Skriv ut kortet litet och häng det i nyckelbandet.'],
  },
  {
    id: 'var-gor-det-ont', grupp: 'tavlor', titel: 'Var gör det ont?', karta: true,
    ingress: 'Nio bilder för att visa var det gör ont. Hemma, hos skolsköterskan och på vårdcentralen.',
    s: [['ont_i_huvudet', 'Huvudet'], ['ont_i_orat', 'Örat'], ['ont_i_halsen', 'Halsen'], ['ont_i_tanden', 'Tanden'], ['ont_i_magen', 'Magen'], ['ont_i_ryggen', 'Ryggen'], ['kliar', 'Det kliar'], ['illamaende', 'Jag mår illa'], ['yr', 'Jag är yr']],
    tips: ['Öva när barnet mår bra.', 'Tavlan hjälper barnet att berätta. Den ersätter inte vården: ring 1177 när du är osäker.'],
  },
  {
    id: 'vad-vill-du-ata', grupp: 'tavlor', titel: 'Vad vill du äta?', karta: true,
    ingress: 'En mattavla där barnet väljer själv. Ta bort det som inte finns hemma, så blir alla val möjliga.',
    s: [['smorgas', 'Smörgås'], ['grot', 'Gröt'], ['flingor', 'Flingor'], ['yoghurt', 'Yoghurt'], ['banan', 'Banan'], ['apple', 'Äpple'], ['pasta', 'Pasta'], ['ris', 'Ris'], ['pannkakor', 'Pannkakor'], ['kottbullar', 'Köttbullar'], ['mjolk', 'Mjölk'], ['vatten', 'Vatten']],
    tips: ['Två val räcker för den som är ovan.', 'Ge det barnet pekade på, även om det blev fel. Så lär det sig vad bilden betyder.'],
  },
  {
    id: 'vad-vill-du-gora', grupp: 'tavlor', titel: 'Vad vill du göra?', karta: true,
    ingress: 'Tolv saker att välja mellan när leken har stannat av.',
    s: [['lego', 'Lego'], ['pussel', 'Pussel'], ['mala', 'Måla'], ['bok', 'Läsa'], ['baka', 'Baka'], ['dansa', 'Dansa'], ['fotboll', 'Fotboll'], ['cykel', 'Cykla'], ['gunga', 'Gunga'], ['tv_spel', 'Tv-spel'], ['kortspel', 'Spela kort'], ['vila', 'Vila']],
    tips: ['Visa bara det som går att göra just nu.', 'Låt barnet välja två saker: först och sedan.'],
  },
];

const byId = new Map(MALLAR.map((m) => [m.id, m]));
export const mall = (id) => byId.get(id) || null;
export const mallTillSchema = (m) => ({ titel: m.titel, karta: Boolean(m.karta), dagar: [{ dag: 'Dagen', poster: m.s.map(([id, text]) => ({ id, text })) }] });
export const mallarMed = (bild) => MALLAR.filter((m) => m.s.some(([id]) => id === bild));
