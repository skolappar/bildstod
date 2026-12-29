# Kottens form – reglerna för varje bild

Bilden ska förklara ett ord för ett barn på fem år som inte ser ordet. Tydlighet vinner alltid över charm.

1. **Använd ritlådan** (`kit.mjs`): `figur`, `nara`, `huvud`, möbler och saker. Rita aldrig en egen människa, säng, stol,
   skål, bok, klocka eller ett eget träd om det redan finns. Saknas något ritar du det av `sh`, `el`, `rr`, `ror`, `st`.
2. **Linjen** är `INK`, 8 bred, runda hörn. Minst 5 bred för detaljer. Skala inte utanför 0,7–1,4.
3. **Färgerna** är `F`. Inga andra färger på saker, inga toningar, inga skuggor. Vanliga färger på kända saker: äpplet är rött.
4. **Formerna är mjuka och runda, lite knubbiga.** Få delar. Hellre en stor tydlig sak än tre små.
5. **Fyll ytan:** motivet når ungefär från 20 till 280 på längden eller höjden, mitt i bilden. Allt ligger inom 6–294.
6. **En sak per bild.** Högst en hjälpsak. Ingen text, inga siffror, inga märken. Klockor utan siffror.
7. **En handling är en hel person som gör den,** med saken i handen, i ögonblicket som syns bäst. Närbild (`nara`) när det
   händer i ansiktet. Handen ska röra vid saken, foten ska stå på golvet, och en arm får inte skymma munnen.
8. **Pilar, kryss och frågetecken bär aldrig betydelsen.** Högst tre korta rörelsestreck. Undantag är de få ord som inte har något att visa utan ett tecken: förbuden (*inte springa*), det som inte känns (*jag är inte rädd*, *det gör inte ont*), *rätt* och *fel*, räkneorden (*allt* och *några* har en ring, *en till* och *bonusmamma* ett plus) och riktningen i *lämna tillbaka*, *titta på mig*, *tillbaka*, *gå baklänges*, *dra ur sladden*, *bak och fram* och *rycka på axlarna*.
9. **Ansikten bara på människor och djur.** Djuren har samma ögon som barnen: mörk oval 8–10 bred med vit glimt uppe till
   vänster. Djur ritas så att arten syns: sidan för fyrbenta med fyra ben, framifrån när ansiktet är djuret (lejon).
10. **Lika ord ska se olika ut** redan i formen: öppna/stänga, varm/kall, jacka/tröja, fågel/anka/tupp.
11. **Barnet kan bytas.** En bild med ett barn skrivs som `(p) => …` och tar allt om barnet från `p`. Vuxna bara när ordet
    kräver det (läkare, mormor, trösta). Variera inte barnet själv; det görs av `ark.mjs`. Behövs ett visst barn (långt hår för
    *kamma*): skriv en konstant funktion `const f = (p) => …; f.p = BARN.sara`.
12. **Titta på arket** efter varje omgång: i stort och i 32 pixlar. Lösa delar, en hand i luften, något som skymmer ansiktet eller
    en form som kan vara något annat: rita om. Fråga dig: vad säger en femåring?
13. **Prova med Sara.** Tofsarna når 110 åt sidan (de andra 75). Pröva alltid ett barn som står nära kanten med `BARN.sara`.
14. **Samma sak ser likadan ut i alla filer.** Sök i de andra filerna innan du ritar: toalett, kran, handduk, skola, sax, mössa,
    pekande hand (`pek`), nacke, tvättlinne och glas finns redan ritade. Kopiera formen därifrån.
