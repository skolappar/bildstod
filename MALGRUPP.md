# Vem bilderna är till för – och om en bild räcker för alla

Kort research, 2026-12-27. Varje påstående har sin källa. Det som är vårt eget förslag står under "Vad vi gör".

## Barnen

**Svårt att lyssna och minnas är inte samma sak som lägre intelligens.** Målgruppen är blandad:

| Grupp | Vad vi vet |
|---|---|
| Språkstörning (DLD) | Barnet kan ha normal eller något låg icke-språklig förmåga. Diagnosen kräver [ingen skillnad mellan de två](https://www.rcslt.org/-/media/Project/RCSLT/revised-catalise-2017.pdf) |
| Autism | I USA hade [39,6 % av de åttaåringar vars förmåga var testad](https://www.cdc.gov/mmwr/volumes/74/ss/ss7402a1.htm) också intellektuell funktionsnedsättning. De flesta hade det alltså inte |
| Alla små barn | Synminnet [fördubblas ungefär mellan 5 och 10 år](https://repository.essex.ac.uk/13192/). En femåring håller ett par saker i huvudet åt gången |

Vi har inte kontrollerat siffror för adhd, för intellektuell funktionsnedsättning i sig eller för svenska barn.

**Barn läser inte bilder som vuxna.** I [en studie med 50 barn, 3–6 år](https://rerc-aac.psu.edu/files/2016/08/ISAAC-2016-Designing-AAC-systems-HO-B_W1.pdf)
kände 10 % igen den vanliga symbolen för "kom", 4 % "vill ha" och ingen "vem". Barnen såg "ett plåster", "händer och
tvål" och "någon som klipper sig". Samma forskare avråder från pilar, rörelsestreck och skiljetecken för barn som är
nya med bilder. När symboler i stället [ritades efter hur barn tänker](https://pure.psu.edu/en/publications/a-comparison-of-two-approaches-for-representing-aac-vocabulary-fo/)
lärde sig 2,5–3,5-åringar fler av dem.

## Har andra nivåer?

Delvis, men ingen vi har hittat anpassar bilden efter hur mycket barnet förstår.

| Bank | Varianter |
|---|---|
| [PCS](https://us.tobiidynavox.com/products/picture-communication-symbols-pcs) | Tre stilar, svartvitt, en serie med stark kontrast och en med sammanhang. Stil och syn, inte förståelse |
| [Widgit](https://www.widgit.com/about-symbols/good-symbol-content/widgit_structure.htm) | Delar in *orden* i tre nivåer: genomskinliga, inlärda och abstrakta. Ordet har en nivå, barnet får inte välja |
| [SymbolStix](https://www.everway.com/products/symbolstix-prime/features/) | Hudton går att byta, och det finns en serie för vuxna |
| ARASAAC (räknat i deras öppna API i dag) | 13 947 bilder. 4 086 av 12 044 svenska ord har flera bilder. 3 769 bilder är märkta som schematiska, och 1 970 ord har både en schematisk och en vanlig. Inget säger vilken som passar vem |

Valet av nivå ligger i dag hos pedagogen: föremål, foto, tecknad bild eller symbol. Att alla barn går den trappan i
samma ordning är inte visat i det vi har läst.

## Kan en AI spela barn?

Till en del. Det som gör ett barn till ett barn i ett bildtest är:

1. **få ord** – svarar "tåget", inte "spårbunden trafik";
2. **få erfarenheter** – har sett en dusch, aldrig en betalterminal i närbild;
3. **litet arbetsminne** – ser en eller två saker i bilden, inte fem;
4. **bokstavlig tolkning** – ett kryss är ett kryss, inte "nej";
5. **ovana vid tecken** – pilar, utropstecken och tankebubblor betyder ingenting ännu;
6. **fastnar i en detalj** – säger "boll" om bilden av att leka;
7. **svarar olika** – tio barn ger tio svar, en AI ger ofta samma.

Forskningen är försiktig. Språkmodeller kan [spela yngre än de är](https://pmc.ncbi.nlm.nih.gov/articles/PMC10936766/),
men [en ny jämförelse](https://neurips.cc/virtual/2026/164521) visar att de missar hur barn litar på och härmar andra.
Vi har inte hittat någon som jämfört AI:ns bildgissningar med barns. Det kan vårt test i omgång A göra.

## Vad vi gör

1. **Tre former av samma ord**, som den vuxna väljer per barn:
   - **Enkel** – en sak eller en person, inga pilar, tecken eller bubblor;
   - **Vanlig** – dagens bild;
   - **Stark kontrast** – den enkla bilden, ljus på svart.

   Valet heter efter bilden, aldrig efter barnets förmåga. Det sparas i remsan, så barnet möter samma bild varje gång.
2. **Vi börjar med de 300 basbilderna**, inte med alla. Många är redan enkla och behöver ingen egen form.
3. **Guiden skärps:** pil, utropstecken och bubbla bara i den vanliga formen, och bara när bilden inte går att förstå utan.
4. **AI-barnet blir ett filter:** flera gissare med reglerna ovan, som sållar innan riktiga barn ser bilden. Det får
   ersätta barntest först när det har förutsagt barnens resultat på de 300 bilderna.
5. **Resultaten visas för sig** för barn som använder bildstöd. Ett snitt för alla femåringar kan dölja att bilden
   inte fungerar för dem den är till för.
