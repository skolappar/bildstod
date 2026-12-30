# Bildguiden – så ritar vi 10 000 bilder

Version 3, 2026-12-27. Den gäller när andra texter säger något annat (`recipes/draw.md`).
Nytt i version 3: **Kottens form**, vårt signum (avsnitt 3 och 5).

## Principen

> **En bild ska förklara för ett barn, på ett intuitivt sätt.**

Ett barn på fem år ska kunna säga vad bilden betyder utan att se ordet. Kan det inte det är bilden
inte klar, hur fin den än är. När två regler krockar vinner den som gör bilden lättare att förstå.

## 1. Två sorters bilder

| Sort | Vad det är | Krav |
|---|---|---|
| **Självklar** | Saker, djur, mat, handlingar, platser, de flesta känslor | Gissas rätt utan ordet |
| **Inlärd** | Småord och abstrakta ord: inte, kanske, samma, vem, ska | Väljs rätt bland fyra bilder när ordet sägs. Visas alltid med ord och ljud |

Varje ord i katalogen märks med sin sort. En inlärd bild får aldrig säljas in som självklar.

## 2. Tio regler

1. **Rita betydelsen, inte ordet.** Ett ord med två betydelser får två bilder: *får* (djuret) och *får* (får lov).
2. **En handling är en hel person som gör den, med saken i handen**, i det ögonblick som syns bäst.
   Aldrig bara en lös hand, om inte handen är hela saken (*peka*, *high five*).
3. **Pilar, streck och frågetecken får hjälpa, aldrig bära betydelsen ensamma.** Små barn läser dem inte.
4. **Ett svårt ord blir en liten vardagsscen.** *Vill ha*: ett barn sträcker sig mot en leksak som någon håller.
5. **Bara det som betyder något.** En bild av *sommarstuga* ska passa alla sommarstugor. Högst en hjälpsak bredvid.
6. **Vanligaste varianten, från den sida som visar mest.** Fisken från sidan, koppen med örat synligt.
7. **Lika ord skiljer sig i form, inte bara i färg.** Lägg dem bredvid varandra: *trött, ledsen, uttråkad*.
8. **Samma sak ser likadan ut överallt.** Huset, stolen och personen är desamma i alla bilder.
9. **Ansikten bara på människor och djur.** Aldrig på mat, saker eller väder.
10. **Ingen text, inga varumärken, inget skrämmande.** Siffror bara när siffran är ordet.

## 3. Kottens form

En bild ska gå att känna igen som vår utan logotyp, även när det bara är ett äpple. Signumet är formen, inte att Kotten
är med:

- **mjuk barkbrun kontur**, aldrig svart,
- **breda huvuden med en liten topp**, som på en kotte,
- **stora blanka ögon**, samma på barn, vuxna och djur,
- **knubbiga former med få delar** och en fast färgskala: tall, sol, sjö, räv, bark.

**Barnet är med som standard, inte Kotten.** "Borsta tänderna" ska betyda att *jag* borstar tänderna. Kotten är guiden
i verktyget.

Personer ritas aldrig för hand. De byggs av ritlådan `scripts/form/kit.mjs`: den som ritar väljer pose, blick, min och sak.

- Hel figur. Närbild när det händer i ansiktet (*nysa, känslor*).
- Fem barn med olika hudton och hår turas om, så att fler känner igen sig. Kläderna säger inte vilket kön barnet har.
- Barnet kan vara med självt: på sidan *Din figur* väljer man hud, hår, sjal, tröja, glasögon, hörapparat och rullstol, och
  alla bilder med ett barn ritas om i webbläsaren (`src/lib/figur.js`, `src/lib/ritning.js`). Valet skickas aldrig till servern.
- Hjälpmedel som rullstol och hörapparat ska synas även i de vanliga bilderna, inte bara i ordet för dem. (Inte gjort än.)
- Vuxen och barn skiljs genom längd.
- En känsla är ett helt ansikte med axlar och hand när de hjälper.

Alla regler för den som ritar: `scripts/form/BILDFORM.md`. `node scripts/form/ark.mjs FIL` visar en fil på ett ark,
`kanter.mjs` hittar det som går utanför, `blind.mjs` gör numrerade ark att gissa på och `satt-in.mjs` lägger bilderna i banken.

## 4. Fasta svar på svåra ord

Följ det som elever redan möter i svenska skolor. Rita egna bilder; kopiera aldrig ett annat bibliotek.

| Ord | Bild |
|---|---|
| ja / nej | Ansikte som nickar / skakar, med dubbelpil upp–ner / åt sidorna |
| inte, sluta, får inte | Samma bild som utan *inte*, plus **ett rött snedstreck**. Alltid likadant |
| klar | Grön bock bredvid ett barn som är färdigt med något |
| slut (inget kvar) | Tom tallrik med smulor |
| vänta | Barn sitter på en bänk, klocka bredvid |
| mer | Liten hög bredvid en större |
| samma / olika | Två lika saker / två olika saker |
| fråga | Person med frågetecken i pratbubbla |
| vem, var, när, vad | Person, plats, klocka eller ask, med frågetecken |
| igår, idag, imorgon | Tre lika dagblad i rad; rätt dag är markerad |
| morgon, dag, kväll, natt | Samma landskap, sol eller måne på fyra höjder |
| på, i, under, bredvid | Samma låda och boll; bollen flyttas |
| först – sedan | Två rutor från vänster till höger |
| rum | Fyrkantig ram med rummets viktigaste sak |
| byggnad | Husets kontur med byggnadens viktigaste sak inuti |
| yrke | Hel person med en tydlig sak och platsen antydd |
| veckodag | De färger svenska skolor brukar använda, med dagens namn under |

Tempus och plural ritas inte. De hör hemma i texten under bilden.

## 5. Utseende

- Yta 300 × 300. Motivet fyller ungefär från 20 till 280, centrerat. Vit eller genomskinlig bakgrund.
- Kontur `#3a2418`, 8 bred, runda ändar, lika tjock i hela bilden. Detaljer minst 5.
- Platta färger ur skalan i `kit.mjs`. Inga skuggor eller toningar. Kända saker har sin vanliga färg.
- Går att läsa i 32 pixlar och i svartvitt.
- Ordklassens färg ritas aldrig in i bilden. Den som vill ha den lägger en ram i verktyget.
- En rörelse får två eller tre korta streck, inte fler.

## 6. Från ord till färdig bild

1. **Betydelsen.** Skriv ordet, vilken betydelse som menas och sorten (självklar eller inlärd).
2. **Meningen.** Beskriv bilden i en mening: *vem gör vad med vad, var*. Går det inte att skriva så går det inte att rita.
3. **Förväxling.** Skriv de två ord bilden lättast blandas ihop med, och vad som skiljer.
4. **Rita.** Person: figuren. Sak: fri teckning efter reglerna.
5. **Titta i 300 och 32 pixlar.** Hänger allt ihop? Finns det lösa delar?
6. **Blindtest.** Tre oberoende gissningar utan ordet. Minst två ska vara rätt, annars ny mening (steg 2). Gissarna svarar två gånger: som ett barn på 4–6 år (få ord,
   bokstavligt, känner inte till pilar och tecken) och som en vuxen. Barnsvaret visar vad som ska göras enklare.
   För basbilderna gäller sedan testet med riktiga barn på `/testa`.
7. **Bredvid grannarna.** Lägg bilden bland de andra i kategorin och bland sina förväxlingsord.
8. **Läs in ordet** och släpp bilden.

En agent kan göra allt detta, men agenten som ritade får inte själv gissa.

**Lärt av barnreglerna.** En helt grå person blir "en robot", så visa kroppsdelar i vanliga färger. En pil säger
ingenting till den som inte kan pilar, så handlingen måste synas utan den. Blundande ögon läses som att sova.

### Barnen avgör

Agenternas gissning är ett filter, inget bevis. Per omgång testas ett urval med minst 15 barn, 4–6 år, som
får frågan "Vad är det här?". Vi sparar bara bild, svar och ålder, aldrig namn.

- **67 % rätt eller mer:** självklar. (Samma nivå som brukar anges för ISO:s test av symboler.)
- **Under 67 %:** ritas om, eller märks inlärd.

Resultatet visas öppet på bildens sida.

## 7. Vägen till 10 000

| Omgång | Antal | Vad |
|---|---|---|
| 0 | 1 170 | Blindtesta allt vi har. Rita om det som faller. Börja med abstrakta ord, platser, yrken och känslor |
| 1 | till 2 000 | Basord och hela fraser: *jag vill, hjälp mig, en gång till, det gör ont* |
| 2 | till 4 000 | Vardagen i remsor: hemma, förskola, skola, vård, resor, fritids |
| 3 | till 7 000 | Skolans ämnen, fler verb och egenskaper |
| 4 | till 10 000 | Det folk har sökt men inte hittat, och specialområden |

**Läget efter det första blindtestet (december 2026).** Alla 1 170 bilder gissades en gång, och missarna en gång till av någon annan: 771 rätt, 207 nära, 192 missar. 255 såg trasiga ut. Gissarna var AI-modeller, inte barn, så siffrorna säger vad som måste ritas om – inte att resten är bra. Varje bilds resultat finns i `scripts/figur/blindtest.json`. Tre omgångar är omritade: vardagsorden (`scripts/figur/omgang1.mjs`), känslor, samspel och ordningsord (`omgang2.mjs`) och skola, hem och mat (`omgang3.mjs`). Tre omgångar till kom sedan: bilderna i de färdiga remsorna (`omgang4.mjs`), missar som går att rita (`omgang5.mjs`) och svaga basbilder (`omgang6.mjs`).

**Läget nu (30 december 2026, Kottens form).** Alla 9 060 bilder har den nya formen (`scripts/form/`): de 300 basbilderna, de 58 i de färdiga remsorna, 135 med småord, vardagsrutiner, saker hemma och saker man gör tillsammans, 128 med känslor, saker händerna gör, kroppen och familjen, 108 med tid, väder, natur, högtider, färger och former, 173 med skolans ämnen, skoldagen, skolsaker, verktyg och teknik, 121 till med mat, köket och djur, 147 med yrken, platser, trafik, idrott och fritid, 60 som saknades helt (vården, hemma, två hem, samspel, ändrad plan, cykla), och 528 vardagsord som skavde mest: motsatser, lägen, antal, vanliga verb, möbler, kläder, baby, sjuk och kropp, lugn och känslor, skola, mat, djur, natur, lek, sagor och högtider, resa och säkerhet, folk och tid. Omgång nio lade till 548: korta fraser (*min tur*, *kan själv*), stöd och hjälpmedel, hygien, skador, fler verb, skolan, former och matte, köksredskap, mat, djur, natur, platser, trafik, familj, känslor, idrott, lek, kläder, hemmet, vuxenlivet och klockan hel och halv, och 155 med kryddor, bär, havets djur, dinosaurier, fordon, yrken, instrument, teknik och verktyg. Omgång elva lade till 549: rutiner steg för steg, kärnord och frågor, skyltar och förbud, köksverb, rörelse, idrott, vård och hjälpmedel, samspel, sagor, leksaker, skola, platser, djur, natur, rätter, fordon, hem, kläder, kropp, högtider och klockans kvartar. Omgång tolv lade till 550: siffror och matte, vardag och hygien, lugn, ont och känslor, korta fraser och småord, egenskaper, svenska, förskolan och lekar, samspel och trygghet, besök, vård, yrken, teknik, mat, djur och uteliv. Omgång tretton lade till 500: verktyg och slöjd, hemmet, växter, djur, mat, kläder från flera länder, sagor, instrument, resor, samhället, idrott, tid, vuxenlivet, verb, korta fraser, skolans ämnen, högtider från flera traditioner, familj och bebis, leksaker och lekplatsen. Alla ord i katalogen har nu en bild. Omgång fjorton lade till 500: verb, motsatser, hygien, vården och hjälpmedel, kök, mat och bak, fåglar och småkryp, djurens kropp och läten, natur, väder, känslor, hela fraser (*vänta på mig*, *kan du öppna*), yrken, platser, huset, bilen och cykeln. Omgång femton lade till 500: skola, teknik, friluftsliv, pyssel, lekar, frisyrer, rymden, flaggor, idrott, verb, hela fraser (*vem hämtar mig*, *jag blev rädd*), vård, yrken, fordon, samspel och vardagens sysslor. Omgång sexton lade till 500: korta uppmaningar (*ta fram boken*, *använd innerösten*), hela fraser om kroppen, önskemål, frågor och att hitta rätt, djur, fåglar och vad djur gör, mat, sagor, kläder, hemma, växter, natur, musik, trafik och starka känslor. Omgång sjutton lade till 500: vardagens steg ett och ett (*blöta händerna*, *gnugga händerna*, *dra åt kardborren*), i köket, städningen, skolan, vården, leken, badhuset, resan, vintern och högtiderna, hela meningar om vad någon gör (*läkaren lyssnar på hjärtat*, *kaninen gräver en håla*) och fraser som *jag har spillt* och *var är nyckeln?*. Omgång arton lade till 500: var saker är (samma katt och låda: i, på, bakom, bredvid), ordpar (tjock bok, trasig stol, två äpplen), bitar av mat, hela meningar om barnet, familjen, djuren, fordonen och sagofigurerna, känslor med sin orsak (rädd för spindlar, sakna mormor), vad vädret gör och fler fraser (jag behöver …, kan du …?, var är …?). Omgång nitton lade till 500: fler meningar om familjen, fler ordpar (öppet och stängt fönster, stort och litet hus), var saker är, vad man gör i naturen, hemma, med musik, idrott och pyssel, låtsaslekar (leka kock, leka raket), skoldagen och arbetsdagen, vad djuren och sagofigurerna gör, vården steg för steg och fler frågor (vad letar du efter?, vill du vara min kompis?). Barn med sjal och barn utan hår ritas nu också från sidan. Omgång tjugo lade till 500: önskningar med saken de gäller (jag vill ha ost, jag vill åka tunnelbana), frågor (kan du gunga mig?, får jag ta med nallen?), vad man tycker om och kan, egenskaper (tomt och fullt glas), lägen, köket steg för steg, morgon och kväll, sinnen (lappen i tröjan kliar, vila under tyngdtäcket), känslor med sin orsak, skolan, pyssel, idrott, djur, fordon och sagofigurer. Omgång tjugoett lade till 500: räkna sakerna (två skedar, tre bilar), motsatser i samma bild (tom och full tallrik, öppen och stängd låda), badhuset, läkaren och skoldagen steg för steg, kompisar, jobb hemma, husdjur och vilda djur, mat, musik, årstider och fler fraser (jag har glömt …, kan du …?, var är …?). Omgång tjugotvå lade till 500: vad barnet, familjen och folk på jobbet gör, var saker är, kläder på och av, laga mat och äta, sova, leka och röra sig ute, småkryp, savannens och bondgårdens djur, fordonen och vädret, känslor med sin orsak och korta uppmaningar (titta hit, ställ den på bordet, kittla mig inte). Omgång tjugotre lade till 500: forntid och historia, stall och bondgård, husdjurens saker, fler vilda djur och naturen under mikroskop, frukt, grönt och bakverk, verktyg och teknik, idrottens saker, fordonens delar, färg och form, fler yrken, kroppen och vården, platser, hur man är mot varandra och äldre leksaker. AI-gissare utan facit läste 7 386 rätt, 1 671 nära och tre fel: *gå baklänges* läses som *gå*, *vrida sig* som *vända sig om* och *biter ihop* som *rädd för sprutan*, alla också efter två omritningar. *Studiedag*, som länge lästes fel, är två bilder: lärarna i skolbänkarna och barnet hemma. *Läxförhör* ritades om. Halvtimmarna är *nära*: ett barn läser *halv ett* som *klockan är tolv*, och en kvart säger det bara *en klocka* om. *Ursäkta* delar bild med *förlåt*, *klia sig* med *kliar* och *gipsad arm* med *gips*. Motsatser (*stor*, *liten*) visar båda i samma bild: den ordet gäller i färg, den andra blek. *Klä av sig*, *klä på sig* och *bli sams* är två bilder i rad, uppifrån och ner: riktningen syns inte i en enda bild. *Ta på* och *ta av* skor, strumpor, jacka och mössa är också två bilder i rad: plagget är på kroppen eller på sin plats. Sockorna är randiga, för enfärgade lästes de som stövlar. De bilder som gissades fel först ritades om och gissades på nytt av någon som inte sett dem, och bara den sista gissningen räknas. Från de 135 och framåt räknas en bild som rätt när den som svarar som ett barn säger ordet, och som nära när bara den vuxna gör det. Därför är många känslor *nära*: ett barn säger *ledsen* där den vuxna säger *generad*. Månaderna är också *nära*: ett barn säger *semla*, inte *februari*. De orden lärs in med bilden. *Jag*, *rastlös*, *tacksam*, *kratta löv*, *varmt*, *pöl*, *grus*, *nationaldag*, *fars dag*, *eftermiddag*, *trafikvakt*, *saft*, *bi* och *fruktkräm* fick en liten rättning efter sin sista gissning. Inga barn har gissat än.
När en bild har flera personer är den ordet gäller i färg och de andra bleka (`blek` i `delar.mjs`).
Veckodagarna har de färger som är vanliga i svenska skolor: måndag grön, tisdag blå, onsdag vit, torsdag brun, fredag gul, lördag rosa, söndag röd. *Vecka*, *månad* och *helg* använder samma färger.
*Stänga dörren* lästes länge som *öppna*. Med handen på handtaget och bara en smal springa kvar sa båda gissarna *stänger*, men *öppnar* var deras andra gissning. Den står utanför basbilderna.

- **Vad som ritas först avgör användarna.** När någon skriver ett ord som saknar bild sparas ordet, aldrig meningen.
- **Balans.** Minst en tredjedel ska vara verb, egenskaper, tid, småord och fraser. Saker är lättast att rita och tar annars över.
- **Omgångar om 100**, med ett kontaktblad per omgång. Faller fler än 20 av 100 stannar vi och rättar guiden först.
- Ordlistor används för ordningen. Kontrollera licensen före användning: källorna får inte hindra CC0.

## 8. Remsan

- **En bild per steg i det som ska hända**, inte en per ord. "Tandläkaren räknar dina tänder" är en bild.
- Tre till åtta bilder. Fler delas upp.
- Varje bild har tre alternativ till hands; ett tryck byter.
- Saknas bilden visas en tom ruta med ordet, aldrig en bild som betyder något annat.
- Samma ord ger samma bild nästa gång, och den bild man bytte till blir kvar för den personen.

## Vad guiden bygger på

- **Vårt eget blindtest, 2026-12-26.** 150 av 1 170 bilder gissades av en agent, 78 rätt: saker 23 av 30, handlingar 20,
  känslor 14, platser och yrken 13, abstrakta ord 8. Rättningen är gjord för hand och räknar nära synonymer som rätt.
- **Tio svaga ord omritade med figuren:** 10 av 10 inom två gissningar, mot 5 av 10 före. Orden var valda för att
  de var svaga. Provbilderna görs med `node scripts/figur/prov.mjs`. *Tugga* är fortfarande för otydlig.
- **Barn och symboler:** av 50 barn, 3–6 år, kände 10 % igen *kom* och 4 % *vill* i ett stort amerikanskt bibliotek. När barnen
  själva ritade blev det hela scener med personer, aldrig pilar (Light m.fl. 2012, rerc-aac.psu.edu).
- **ARASAAC:** 1 525 bilder gissades exakt rätt i 39 % av fallen; substantiv 44 %, verb 22 %. Personerna var i snitt 19 år
  (Díez m.fl. 2024, doi 10.3389/fpsyg.2024.1467796).
- **DART, Västra Götalandsregionen:** blanda basord och specifika ord; bakgrundsfärg distraherar små barn
  (vgregion.se/ov/dart, "Vilka ord och bilder behövs?").
- **SPSM om Pictogram:** bara det som bär betydelsen. **Widgit:** nekande som ett rött streck; abstrakta symboler måste läras in.
- Regel 2, 4 och figuren är vår tillämpning av detta, inte något som är bevisat i sig.
- **Ännu inte läst:** ISO/IEC TS 20071-41 (2026), en standard för just sådana här bilder. Bör läsas innan guiden låses.
