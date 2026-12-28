# Kottens bildstöd

Kottens bildstöd is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://bildstod.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/bildstod

> Skriv vad som ska hända och få ett bildschema: visa det för barnet, skriv ut det eller dela en länk.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Berätta med röst eller text vad som ska hända och få ett färdigt schema med bilder – ett bildstöd för skola och hem.

![Kottens bildstöd](https://www.skolappar.org/images/e37e860fcad54d49c420dd6ecf693d8e.png)

**Spela:** https://bildstod.skolappar.org · **På Skolappar:** [skolappar.org/app/bildstod](https://www.skolappar.org/app/bildstod) · öppen källkod (MIT)

## Om appen

Kottens bildstöd gör om det du säger eller skriver till en remsa med en bild per steg. Barnet ser vad som ska hända, i vilken ordning, och trycker på Klart allt eftersom.

- **Gör en remsa** av vanlig svenska, byt bilder och ord, spara i webbläsaren.
- **Färdiga bildscheman och tavlor** (`src/lib/mallar.js`), med egna sidor under `/bildschema/`.
- **Prata med Kotten** (`/kotten`): barnet berättar högt, Kotten ställer en fråga i taget och en bild dyker upp för varje steg. Talet blir text hos Shipholm i Sverige och sparas inte. Berättar barnet att någon gör det illa svarar Kotten med fasta ord och Bris nummer.
- **Barnets egen figur** (`/figur`): hud, hår, sjal, tröja, glasögon, hörapparat och rullstol, så att barnet självt är med på bilderna. Ritas och sparas i webbläsaren, skickas aldrig till servern.
- **Visa för barnet** i helskärm: alla steg, nu och sedan, eller ett i taget, med timer och upplästa ord. Fungerar utan nät när sidan har öppnats en gång.
- **Skriv ut** som ark, lodrät remsa, kort att klippa ut eller stora bilder.
- **Dela en länk.** Remsan ligger i länken efter `#` och når aldrig servern.
- **Bildbibliotek**, spel och en guide om bildstöd.

Appen tränar att ge och ta emot muntliga instruktioner och att berätta om vardagliga händelser i en strukturerad ordning (Lgr22 SV.1-3.2.1 och SV.1-3.2.3), och ger ord och begrepp för känslor, handlingar och föremål (SV.1-3.4.2).

Allt är gratis, open source och utan konton, reklam eller länkar ut. Bilderna är egna SVG-filer och appen fungerar utan ljud.

## Läroplanen

Kottens bildstöd följer Lgr22 och tränar det här centrala innehållet:

- **Svenska, åk 1–3 – Tala, lyssna och samtala:** Strukturerade samtal. Att berätta om vardagliga händelser samt att uttrycka känslor, kunskaper och åsikter. Att lyssna, ställa frågor och ge kommentarer. (SV.1-3.2.1)
- **Svenska, åk 1–3 – Tala, lyssna och samtala:** Att ge och ta emot muntliga instruktioner. (SV.1-3.2.3)

## Om Skolappar

Kottens bildstöd är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod.

## Kör lokalt

```bash
npm install
npm run dev
npm run build
npm run preview
```

Sidorna ritas av samma React-kod på servern (`src/entry-server.jsx`) och i webbläsaren. Titlar, beskrivningar och
strukturerad data finns i `src/lib/sidor.js`, sitemap och `llms.txt` i `pages.js`. `npm test` kontrollerar att alla
adresser, mallar och ljudfiler hänger ihop. `node scripts/og.mjs` ritar om delningsbilden.

## Testa bilderna med barn

På `/testa` visar en vuxen 15 bilder för ett barn och skriver vad barnet säger. Svaren hamnar i databasen (`barntest.js`,
tabellerna `test_pass`, `test_svar` och `test_dom`), utan namn. Basbilderna står i `src/lib/basbilder.js`.

Två personer bedömer svaren på `/bedom`. Sidan är stängd tills miljövariabeln `BEDOMARE` finns, som en hemlighet:
`anna:<nyckel>,bo:<nyckel>`, med minst 12 tecken i varje nyckel. Resultatet: `/api/test/resultat`. Ritas en bild om börjar
den om från noll.

Spelet [Bildstrike](https://bildstrike.skolappar.org/) kan skicka vilka tre val som visades och vilket som valdes
(`gissningar.js`, `POST /api/gissa`), om en vuxen slagit på det. Bara summor sparas. `/api/gissa/resultat` visar vilka
bilder som förväxlas. Med tre val ger slumpen en rätt av tre, så det räknas aldrig som barntest.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
