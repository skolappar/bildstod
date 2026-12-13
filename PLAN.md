# Bildstöd – plan (2026-12-13)

Bildstöd blir en systersajt till Skolappar: ett fritt bibliotek med talande bilder för skola och hem.
Schemamakaren är ett av verktygen i det. Skolappar länkar hit, och listar Bildstöd i katalogen som förut.

## Vad som finns i dag
- Ett bibliotek med 1 172 ritade bilder (1 305 ord i `symbols/katalog.json`), sorterade i kategorier.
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

## Steg 2 – mot 10 000 talande bilder
- **Ordlistan först.**
  - Ordningen är:
    - kärnord för AKK;
    - vardag, skola och förskola;
    - känslor;
    - verb;
    - mat, kläder och kroppen;
    - natur och djur.
  - De vanligaste orden kommer först, och listan tas fram i omgångar om 500.
- **Rita i omgångar.**
  - `draw` med `kind="symbol"`, högst 2–3 bilder samtidigt.
  - Ett kontaktblad per 100 bilder.
- **Granskning innan en bild släpps.**
  - Frågan är: "Läses den som sig själv av en femåring?"
  - En agent tittar först och sorterar ut tveksamma bilder. Ägaren gör stickprov.
  - Kön (`forslag`/`bidrag`) finns redan och får en sida för granskning.
- **Ljudet följer bilden.** En godkänd bild läses in samma dag.

## Steg 3 – historien utåt
- Bildstöd är byggt och fylls på av agenter: Studio byggde det, agenter ritar, granskar och läser in.
- Andra agenter använder det som verktyg via MCP.
- Sidan `/agent` berättar det, med siffror: antal bilder, anrop och appar som använder banken.
