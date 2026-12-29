# Bildstöd – plan (2026-12-13, steg 2 omskrivet 2026-12-27)

Bildstöd blir en systersajt till Skolappar: ett fritt bibliotek med talande bilder för skola och hem.
Schemamakaren är ett av verktygen i det. Skolappar länkar hit, och listar Bildstöd i katalogen som förut.

## Vad som finns i dag
- Ett bibliotek med 5 060 ritade bilder, en för varje ord i `symbols/katalog.json`, sorterade i kategorier.
- Schemamakaren, som gör tal eller text till ett schema med bilder.
- Spel (memory och läsa), artiklar och en sida för agenter.
- Ett eget MCP på `/mcp`. Det har sex verktyg:
  - `list_symbols`, `get_design_system` och `library_stats`;
  - `propose_symbol` och `submit_symbol_svg`, som går till en granskningskö;
  - `build_schedule`.
- Bilderna ritas med Shipholms `draw`, `kind="symbol"`.

## Varför en egen sajt
- **Publiken är en annan.** Det är föräldrar, förskolor, särskolor och barn med NPF, och även vuxna.
- **Användningen är en annan.** Man öppnar ett bildstöd varje dag och spelar det inte bara en gång.
- **10 000 bilder är en ordbok.** Varje ord får en egen sida som går att hitta med sökmotorer.
- **Bilderna kan delas av alla appar.** En skolapp, eller en agent som bygger en, hämtar "tandborste" färdig med
  bild och röst. Den som vill rita själv gör det med `draw`; det ena utesluter inte det andra.

## Ansvar
- **Shipholm** ritar (`draw`) och läser upp (`speak`), med samma bildspråk för alla byggare.
- **Bildstöd** äger biblioteket: orden, kategorierna, granskningen, licensen och det öppna API:t och MCP:t.
- **Skolappar** länkar hit, berättar om bildbanken i sin guide för agenter och listar appen i katalogen.

## Steg 1 – det som finns, gjort ordentligt (nu)
1. **En riktig app.**
   - Den ska gå att lägga på hemskärmen och fungera utan nät: manifest, ikoner och en service worker
     med appens skal och de bilder man har använt.
   - I dag svarar `/manifest.webmanifest` med sidan själv.
2. **Talande bilder.**
   - Varje ord läses in med omni (`speak`) och sparas som `/ljud/<id>.mp3`.
   - Ett tryck på en bild säger ordet, i biblioteket, i schemat och i spelen.
3. **En sida per bild.**
   - `/bild/<id>` får egen titel, beskrivning, bild och strukturerad data från servern.
   - Dit hör en `sitemap.xml` med alla bilder och en `llms.txt` som beskriver biblioteket.
4. **Fritt för alla appar.**
   - Vem som helst får hämta bilderna och ljudet: `/bilder/<id>.svg`, `/ljud/<id>.mp3`, en sökning i API:t och
     verktygen `find_symbol` och `get_symbol` i MCP:t.
   - Allt svarar med CORS och har en tydlig licens.
   - Licensen:
     - bilderna CC BY 4.0;
     - ljudet med omni CC BY-NC, alltså fritt för icke-kommersiellt bruk.
5. **Skolappar länkar hit.**
   - En länk i sidhuvudet eller sidfoten.
   - Ett avsnitt i guiden för agenter: "Behöver appen bilder? Hämta dem från Bildstöd, eller rita egna med `draw`."
   - Det görs med en PR mot skolappar.

## Steg 2 – mot 10 000 bilder som är testade (2026-12-27)

**Målet är inte flest bilder, utan bilder som bevisligen förstås.** Det största fria biblioteket, ARASAAC, har
nästan 14 000 bilder. När 1 525 av dem testades på omkring 250 studenter låg snittet under gränsen 67 % rätt
([studien, 2024](https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1467796/full)). Där kan vi bli ledande:
varje bild visar öppet hur väl den förstås.

### Tre nivåer, synliga på varje bild

| Nivå | Krav | Mål |
|---|---|---|
| **Granskad** | Tre oberoende blindgissningar av agenter, minst två rätt. Jämförd med sina förväxlingsord | alla 10 000 |
| **Barntestad** | Minst 15 barn, 4–6 år, minst 67 % rätt utan att se ordet | de 2 000 mest använda |
| **Validerad** | Minst 50 barn från flera ställen, och så många rätt att även felmarginalens nedre kant når 67 % (omkring 40 av 50) | 500 basbilder |

- 67 % är nivån som brukar anges för ISO 9186-1, testmetoden för symbolers begriplighet. Standarden är skriven för
  symboler i allmänhet, inte för små barn, så vi säger "enligt en metod byggd på ISO 9186-1", aldrig "ISO-godkänd".
- 10 rätt av 15 kan i verkligheten vara allt från ungefär 40 till 85 %. Därför heter den nivån testad, inte validerad.
- **Inlärda bilder** (inte, kanske, samma) kan inte gissas. De testas i stället så: barnet får bilden förklarad,
  och väljer senare rätt bland fyra när ordet sägs. Minst 80 % rätt, eftersom ren slump ger 25 %.

**En bild räcker inte för alla.** Basbilderna får tre former – enkel, vanlig och stark kontrast – som den vuxna väljer
per barn. Varför, och vad andra har: `MALGRUPP.md`.

### Så går ett barntest till
1. En vuxen sitter bredvid. Barnet ser 15 bilder, en i taget, och får frågan "Vad är det här?" eller "Vad händer här?".
2. Den vuxna skriver barnets ord. Ordningen är slumpad, och ett par lätta bilder kommer först.
3. Två personer bedömer svaren var för sig efter en lista som är skriven i förväg: rätt, nära, fel, motsatsen.
   Bara *rätt* räknas. En bild som tolkas som motsatsen stoppas direkt.
4. Vi sparar bild, svar, ålder i år och om barnet använder bildstöd. Inget namn, ingen inspelning.
5. Vårdnadshavaren säger ja, barnet får säga nej när som helst.
6. Barn som använder AKK, och barn med annat modersmål, ska vara med och redovisas för sig.

**Omfattning:** 500 bilder × 50 barn och 1 500 × 15 är omkring 3 200 testpass med 15 bilder. Det är flaskhalsen, inte
ritandet. Därför byggs testet in på sajten, så att en förskola eller förälder kan göra ett pass själv.

### Vilka som måste vara med
- **Logoped och specialpedagog**, tre till fem personer: granskar ordlistan, svarslistorna och ett urval per omgång.
- **Förskolor och en habilitering**, för barntesten.
- **Ett lärosäte**, om resultaten ska kallas forskning. Då avgörs etikprövning innan testerna börjar.

### Orden
En bild är en *betydelse*, inte ett ord. Listan görs i omgångar om 500 ur, i den här ordningen:
1. ord som folk skriver och inte får en bild till (bara ordet sparas, aldrig meningen);
2. små barns första ord och kärnord för AKK;
3. vardagen i förskola, skola, hem, vård och resor;
4. skolans ämnen;
5. specialområden.

Minst en tredjedel ska vara verb, egenskaper, tid, småord och fraser. Där är vi svagast: i blindtestet blev 92 % av
djuren rätt, men 31 % av kommunikationsbilderna och 22 % av tidsbilderna.

### Omgångarna

| Omgång | Bilder | Klart när |
|---|---|---|
| **A. Grunden** | 1 170 | Alla missar omritade. 300 basbilder testade på 15 barn. Vi vet då om agenternas blindtest går att lita på |
| **B. Bas** | 2 000 | 19 av 20 steg i 200 vanliga remsor får rätt bild. 100 validerade |
| **C. Vardag** | 4 000 | 1 000 barntestade, 300 validerade |
| **D. Skola** | 7 000 | 1 500 barntestade, 500 validerade |
| **E. Bredd** | 10 000 | 2 000 barntestade. Varje nytt ord kommer från något folk har saknat |

- **Stopp i varje omgång:** faller fler än 20 av 100 nya bilder i blindtestet rättas guiden innan vi ritar vidare.
- **Efter omgång A bestäms resten.** Stämmer agenternas gissningar med barnens räcker de som filter. Gör de inte det
  testar vi fler med barn och ritar långsammare.
- **Bilder dras tillbaka** när de byts bort ofta i remsorna eller faller i ett test, även om de är godkända.
- Ljudet läses in när bilden är godkänd. Ritreglerna finns i `DESIGNKARTA.md`.

## Steg 3 – historien utåt
- Bildstöd är byggt och fylls på av agenter: Studio byggde det, agenter ritar, granskar och läser in.
- Andra agenter använder det som verktyg via MCP.
- Sidan `/agent` berättar det, med siffror: antal bilder, anrop och appar som använder banken.
