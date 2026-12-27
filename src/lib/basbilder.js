// The base pictures: what a child meets first and can say in their own words. These are shown to
// children in the test on /testa. Words nobody can guess from a picture (not, maybe, when) are not here;
// they are tested another way. Some that AI guessers found hard are kept on purpose: the test should
// tell whether the guessers are right about children.
const ORD = `
vakna frukost ata dricka borsta_tander tvatta_hander dusch bada toalett jacka skor ryggsack sova vila laga_mat baka diska stada
plocka_undan knyta_skor knappa_jackan torka_haret ta_pa_pyjamas slacka_lampan godnattsaga dammsuga hanga_tvatt slanga_skrap vattna_blommor
mata_katten duka_bordet torka_av_bordet troja byxor mossa vantar halsduk stovlar strumpor tandborste tandkram tval handduk potta bloja
plaster klippa_naglarna snyta_sig oppna_fonstret titta_pa_tv dansa hanga_upp_jackan ta_av_skorna nyckel dorr fonster lampa badkar toalettpapper brevlada hiss
vanta tyst lyssna racka_upp klappa_hander sitt_ner sta_upp koa oppna ga spring stanna vinka kram hoppa_upp ligga_ner krypa_golv klattra_stege
kasta_boll fanga_boll sparka_boll dra_vagn trycka_knapp torka_hand kamma_har dra_blixtlas blasa viska ropa bygga_klossar
gomma_sig ringa grava spika klippa_ut snurra hoppa_rep nysa sla_in_present satta_plaster spola_toaletten
glad ledsen arg radd trott hungrig torstig sjuk ont kissnodig illamaende ont_i_magen ont_i_huvudet ont_i_halsen ont_i_orat ont_i_tanden
varm_om kall_om kliar
bebis mormor larare kompis familj tandlakare lakare busschafor kock brandman polis bonde
sjukhus affar lekplats skog simhall buss bil tag frisor strand kyrka zoo bibliotek skolgard tivoli
smorgas mjolk vatten apple banan apelsin morot gurka tomat potatis pasta pannkakor soppa fisk agg korv pizza glass kaka bulle ost jordgubbar
vindruvor melon tallrik glas gaffel kniv sked popcorn godis
bok penna sax lim pensel telefon klocka vattenflaska fotboll gunga rutschkana cykel hjalm gitarr piano trummor hammare pussel klossar boll present ballong
hund katt hast kanin fagel ko gris fjaril spindel groda trad blomma sol regn sno moln regnbage mane stjarna snigel myra orm elefant lejon tiger apa bjorn pingvin giraff krokodil skoldpadda tupp anka nyckelpiga
oga ora nasa mun tand hand fot mage arm kna rygg har
saga_hej ge_present leka_tillsammans trosta halla_hand vanta_pa_sin_tur be_om_hjalp hjalp_mig kom_in
traktor flygplan helikopter bat lastbil ambulans polisbil brandbil sparkcykel motorcykel trafikljus pulka
simning skidor skridskor rida fiska teater mala lasa rita sjunga klippa samling rast matsack dator hoglasning sta_i_led ga_ut byta_om
fodelsedag tarta julgran tomte pumpa midsommarstang snoflinga paraply solglasogon kotte ga_till_skolan duka_av busshallplats
`;
export const BASBILDER = [...new Set(ORD.trim().split(/\s+/))];

// Easy ones that begin every test, so the child knows what to do. Their answers are not counted.
export const UPPVARMNING = ['hund', 'boll', 'banan', 'katt', 'bil', 'sol'];
