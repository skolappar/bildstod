// Pratkartan: a board of pictures to talk with. The child presses the words, the board makes a
// sentence of them and Kotten reads it. Two rules carry it:
//   - a word never moves. The hand learns where "mer" is, so a page is filled in the same order always,
//     and the small board is the first twelve of the same words, not another choice.
//   - the board adds only what grammar needs ("jag" + "glad" -> "Jag är glad."), never a meaning
//     the child did not press. Where no rule fits, the words are read as they stand.
// k (kind): p person · m will · v verb · a describing · b need · o hurt · c body · s thing · g place ·
//           n not · f question · h says something by itself · e the rest
const P = (b, t, x) => ({ b, t, k: 'p', ...x });
const V = (b, t, pres, x) => ({ b, t, pres, k: 'v', ...x });
const A = (b, t) => ({ b, t, k: 'a' });
const S = (b, t, art, d, x) => ({ b, t, art, d, k: 's', ...x });                         // d: "Var är …?", "titta på …"
const G = (b, t, till, i, x) => ({ b, t, till, i, k: 'g', ...x });
const C = (b, t, i) => ({ b, t, i, k: 'c' });
const H = (b, t, x) => ({ b, t, k: 'h', ...x });
const E = (b, t, x) => ({ b, t, k: 'e', ...x });

const jag = P('jag', 'jag', { obj: 'mig', pron: 1 }), du = P('du', 'du', { obj: 'dig', pron: 1 }), vi = P('vi', 'vi', { obj: 'oss', pron: 1 });
const mamma = P('mamma', 'mamma'), pappa = P('pappa', 'pappa');
const ata = V('ata', 'äta', 'äter'), dricka = V('dricka', 'dricka', 'dricker'), titta = V('titta', 'titta', 'tittar', { prep: 'på' });
const leka = V('leka_tillsammans', 'leka', 'leker', { prep: 'med' }), ga = V('ga', 'gå', 'går', { ga: 1 });
const VILL = { b: 'vill', t: 'vill', k: 'm' }, INTE = { b: 'jag_vill_inte', t: 'inte', k: 'n' }, ONT = { b: 'ont', t: 'ont', k: 'o' };
const HJALP = { b: 'be_om_hjalp', t: 'hjälp', k: 'b', ha: 'hjälp' }, PAUS = { b: 'paus', t: 'paus', k: 'b', ha: 'en paus' };
const toalett = G('toalett', 'toalett', 'på toaletten', 'på toaletten', { d: 'toaletten' });
const VAR = { b: 'var_ar', t: 'var', k: 'f', ar: 1 }, VAD = { b: 'vad', t: 'vad', k: 'f' };

export const KLASSER = { p: 'folk', m: 'gora', v: 'gora', a: 'hur', b: 'behov', o: 'behov', c: 'sak', s: 'sak', g: 'plats', n: 'nej', f: 'fraga', h: 'social', e: 'hur' };

// Every page has at most 24 words, in two halves of four by three: the halves stand above each
// other on a tall screen and beside each other on a wide one. The first half is the small board.
export const SIDOR = [
  { id: 'start', namn: 'Start', b: 'vill', ord: [
    jag, VILL, E('mer', 'mer', { mer: 1 }), H('ja', 'ja'),
    du, INTE, HJALP, H('nej', 'nej'),
    ata, dricka, toalett, PAUS,
    mamma, titta, ONT, E('slut', 'slut', { slut: 1 }),
    pappa, leka, A('glad', 'glad'), A('klar', 'klar'),
    VAR, ga, E('igen', 'igen'), H('tack', 'tack')] },
  { id: 'mat', namn: 'Mat', b: 'apple', ord: [
    S('mjolk', 'mjölk', '', 'mjölken'), S('vatten', 'vatten', '', 'vattnet'), S('juice', 'juice', '', 'juicen'), S('smorgas', 'smörgås', 'en', 'smörgåsen'),
    S('apple', 'äpple', 'ett', 'äpplet'), S('banan', 'banan', 'en', 'bananen'), S('yoghurt', 'yoghurt', '', 'yoghurten'), S('kaka', 'kaka', 'en', 'kakan'),
    S('pasta', 'pasta', '', 'pastan'), S('kottbullar', 'köttbullar', '', 'köttbullarna'), S('pannkakor', 'pannkakor', '', 'pannkakorna'), S('glass', 'glass', '', 'glassen'),
    S('grot', 'gröt', '', 'gröten'), S('flingor', 'flingor', '', 'flingorna'), S('agg', 'ägg', 'ett', 'ägget'), S('ost', 'ost', '', 'osten'),
    S('korv', 'korv', '', 'korven'), S('fisk', 'fisk', '', 'fisken'), S('ris', 'ris', '', 'riset'), S('potatis', 'potatis', '', 'potatisen'),
    S('morot', 'morot', 'en', 'moroten'), S('gurka', 'gurka', '', 'gurkan'), S('soppa', 'soppa', '', 'soppan'), S('godis', 'godis', '', 'godiset')] },
  { id: 'gora', namn: 'Göra', b: 'spring', ord: [
    leka, V('lasa', 'läsa', 'läser'), V('rita', 'rita', 'ritar'), V('titta_pa_tv', 'titta på tv', 'tittar på tv'),
    V('bygga_klossar', 'bygga', 'bygger'), V('gunga', 'gunga', 'gungar'), V('kissa', 'kissa', 'kissar'), V('bada', 'bada', 'badar'),
    V('sova', 'sova', 'sover'), V('vila', 'vila', 'vilar'), V('kram', 'krama', 'kramar'), V('hjalpa', 'hjälpa', 'hjälper'),
    V('spring', 'springa', 'springer'), V('hoppa_upp', 'hoppa', 'hoppar'), V('dansa', 'dansa', 'dansar'), V('sjunga', 'sjunga', 'sjunger'),
    V('lyssna', 'lyssna', 'lyssnar', { prep: 'på' }), V('vanta', 'vänta', 'väntar', { prep: 'på' }), V('oppna', 'öppna', 'öppnar', { best: 1 }), V('hamta', 'hämta', 'hämtar', { best: 1 }),
    V('klippa', 'klippa', 'klipper'), V('kla_pa', 'klä på mig', 'klär på mig'), V('ga_ut', 'gå ut', 'går ut'), V('ringa', 'ringa', 'ringer')] },
  { id: 'leka', namn: 'Saker', b: 'boll', ord: [
    S('boll', 'boll', 'en', 'bollen'), S('bok', 'bok', 'en', 'boken'), S('klossar', 'klossar', '', 'klossarna'), S('surfplatta', 'surfplatta', '', 'surfplattan', { ha: 'surfplattan' }),
    S('lego', 'lego', '', 'legot'), S('pussel', 'pussel', 'ett', 'pusslet'), S('bil', 'bil', 'en', 'bilen'), S('musik', 'musik', '', 'musiken'),
    S('tag', 'tåg', 'ett', 'tåget'), S('ballong', 'ballong', 'en', 'ballongen'), S('penna', 'penna', 'en', 'pennan'), S('tv_spel', 'tv-spel', '', 'tv-spelet'),
    S('cykel', 'cykel', 'en', 'cykeln'), S('fotboll', 'fotboll', 'en', 'fotbollen'), S('sax', 'sax', 'en', 'saxen'), S('present', 'present', 'en', 'presenten'),
    S('jacka', 'jacka', 'en', 'jackan', { ha: 'jackan' }), S('skor', 'skor', '', 'skorna', { ha: 'skorna' }), S('mossa', 'mössa', 'en', 'mössan', { ha: 'mössan' }), S('ryggsack', 'ryggsäck', 'en', 'ryggsäcken', { ha: 'ryggsäcken' }),
    S('telefon', 'telefon', '', 'telefonen', { ha: 'telefonen' }), S('horselkapor', 'hörselkåpor', '', 'hörselkåporna'), S('hund', 'hund', 'en', 'hunden'), S('katt', 'katt', 'en', 'katten')] },
  { id: 'platser', namn: 'Platser', b: 'hem', ord: [
    G('hem', 'hem', 'hem', 'hemma', { d: 'hemma' }), G('forskoa', 'förskolan', 'till förskolan', 'på förskolan'), G('skolhus', 'skolan', 'till skolan', 'i skolan'), G('lekplats', 'lekplatsen', 'till lekplatsen', 'på lekplatsen'),
    G('affar', 'affären', 'till affären', 'i affären'), G('park', 'parken', 'till parken', 'i parken'), G('skog', 'skogen', 'till skogen', 'i skogen'), G('simhall', 'simhallen', 'till simhallen', 'i simhallen'),
    G('buss', 'bussen', 'till bussen', 'på bussen'), G('bibliotek', 'biblioteket', 'till biblioteket', 'på biblioteket'), G('strand', 'stranden', 'till stranden', 'på stranden'), toalett,
    G('tandlakare', 'tandläkaren', 'till tandläkaren', 'hos tandläkaren'), G('sjukhus', 'sjukhuset', 'till sjukhuset', 'på sjukhuset'), G('restaurang', 'restaurangen', 'till restaurangen', 'på restaurangen'), G('zoo', 'djurparken', 'till djurparken', 'i djurparken'),
    G('bio', 'bion', 'på bio', 'på bion'), G('frisor', 'frisören', 'till frisören', 'hos frisören'), G('bondgard', 'bondgården', 'till bondgården', 'på bondgården'), G('tivoli', 'tivolit', 'till tivolit', 'på tivolit')] },
  { id: 'kanslor', namn: 'Känna', b: 'glad', ord: [
    A('glad', 'glad'), A('ledsen', 'ledsen'), { ...A('arg', 'arg'), prep: 'på' }, { ...A('radd', 'rädd'), prep: 'för' },
    A('trott', 'trött'), A('sjuk', 'sjuk'), A('hungrig', 'hungrig'), A('torstig', 'törstig'),
    A('varm_om', 'varm'), A('frusen', 'frusen'), A('orolig', 'orolig'), A('lugn', 'lugn'),
    A('stressad', 'stressad'), A('besviken', 'besviken'), A('forvanad', 'förvånad'), A('stolt', 'stolt'),
    A('nyfiken', 'nyfiken'), A('blyg', 'blyg'), A('ensam', 'ensam'), A('uttrakad', 'uttråkad'),
    A('trygg', 'trygg'), E('bra', 'bra'), E('daligt', 'dåligt')] },
  { id: 'kropp', namn: 'Kropp', b: 'ont', ord: [
    ONT, C('mage', 'mage', 'i magen'), C('huvud', 'huvud', 'i huvudet'), C('ora', 'öra', 'i örat'),
    C('hals', 'hals', 'i halsen'), C('tand', 'tand', 'i tanden'), C('ben', 'ben', 'i benet'), C('arm', 'arm', 'i armen'),
    C('hand', 'hand', 'i handen'), C('fot', 'fot', 'i foten'), C('kna', 'knä', 'i knät'), C('rygg', 'rygg', 'i ryggen'),
    C('oga', 'öga', 'i ögat'), C('nasa', 'näsa', 'i näsan'), C('mun', 'mun', 'i munnen'), C('finger', 'finger', 'i fingret'),
    { b: 'plaster', t: 'plåster', k: 'b', ha: 'ett plåster' }, { b: 'medicin', t: 'medicin', k: 'b', ha: 'medicin' }, V('kliar', 'det kliar', 'kliar', { det: 1 }), A('illamaende', 'illamående'),
    V('kissa', 'kissa', 'kissar'), A('bajsnodig', 'bajsnödig')] },
  { id: 'folk', namn: 'Folk', b: 'familj', ord: [
    jag, du, vi, P('kompis', 'min kompis'),
    mamma, pappa, P('mormor', 'mormor'), P('morfar', 'morfar'),
    P('farmor', 'farmor'), P('farfar', 'farfar'), P('syster', 'min syster'), P('bror', 'min bror'),
    P('bebis', 'bebisen'), P('dagisfroken', 'min fröken'), P('larare', 'min lärare'), P('lakare', 'läkaren')] },
  { id: 'prata', namn: 'Prata', b: 'saga_hej', ord: [
    H('hej', 'hej'), H('hejda', 'hej då'), H('tack', 'tack'), H('forlat', 'förlåt'),
    H('stanna', 'stopp'), H('vanta_pa_sin_tur', 'min tur'), H('jag_vet_inte', 'jag vet inte'), H('sag_igen', 'säg igen'),
    VAR, VAD, { b: 'vem', t: 'vem', k: 'f', ar: 1 }, { b: 'varfor', t: 'varför', k: 'f' },
    { b: 'nar', t: 'när', k: 'f' }, { b: 'hur', t: 'hur', k: 'f' }, E('nu', 'nu'), E('sedan', 'sedan'),
    E('mycket', 'mycket'), E('lite', 'lite'), H('jag_forstar_inte', 'jag förstår inte'), H('kanske', 'kanske')] },
];
export const LITEN = 12;

const stor = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// What the pressed words say together, as a Swedish sentence.
export function mening(rad) {
  const ord = [...rad];
  // "vill mer leka" is pressed in the order it is thought and said "vill leka mer"
  for (let i = 0; i + 1 < ord.length; i++) if (ord[i].mer && ord[i + 1].k === 'v') [ord[i], ord[i + 1]] = [ord[i + 1], ord[i]];
  const ut = [];
  let vem = null, vill = false, verb = null, inte = false, fraga = null, ont = false;
  const sag = (...x) => ut.push(...x.filter(Boolean));
  const komma = () => { if (ut.length && !ut[ut.length - 1].endsWith(',')) ut[ut.length - 1] += ','; };
  const nek = () => { if (inte) { inte = false; return 'inte'; } return ''; };

  ord.forEach((w, i) => {
    const fore = ord[i - 1], samma = fore && fore.k === w.k;
    const fritt = vem && !vill && !verb;                          // "jag …": somebody, and nothing they do yet
    if (w.k === 'h') { komma(); sag(w.t); if (i + 1 < ord.length) komma(); vem = null; vill = false; verb = null; return; }
    if (w.k === 'f') { if (ut.length) komma(); sag(w.t); fraga = w; vem = null; vill = false; verb = null; return; }
    if (fraga?.ar && ['p', 's', 'g'].includes(w.k) && !vem) { sag(samma ? 'och' : 'är', w.d || w.t); if (!samma) vem = null; return; }
    if (w.k === 'p' && vem && (vill || verb) && !samma && (w.pron ? ['m', 'n', 'v', 'a', 'o', 'b'] : ['m', 'a', 'o']).includes(ord[i + 1]?.k)) { komma(); vem = null; vill = false; verb = null; inte = false; ont = false; }
    if (w.k === 'p') {
      if (fore?.mer) { sag(w.t); return; }
      if (vill && !vem && !verb && w.pron) { sag(w.t); vem = w; fraga = w; return; }              // "vill du leka?"
      if (!vill && !verb) {
        if (samma) { if (w.pron && !fore.pron) komma(); else sag('och'); } else if (vem) komma();
        sag(w.t); vem = w; return;
      }
      if (samma) sag('och'); else if (verb?.prep) sag(verb.prep); else if (vill && !verb) sag('ha');
      sag(w.obj || w.t); return;
    }
    if (w.k === 'm') { sag(w.t, nek()); vill = true; return; }
    if (w.k === 'n') { if (fritt && !inte) inte = true; else sag(w.t); return; }
    if (w.det) { if (fritt) komma(); sag(vill && !verb ? w.t : 'det kliar'); vem = vem || w; verb = w; ont = true; return; }
    if (w.k === 'v') {
      if (verb) sag(verb === w ? '' : 'och', w.t);
      else if (vill || !vem) sag(w.t);
      else sag(w.pres, nek());
      verb = w; return;
    }
    if (w.k === 'a') { if (samma) sag('och', w.t); else if (fritt) { sag('är', nek(), w.t); verb = w; } else if (fore?.k === 's' && !vill && !verb) sag('är', w.t); else sag(w.t); return; }
    if (w.k === 'o') { if (fritt) { sag('har', nek(), w.t); verb = w; } else if (vill) sag('ha', w.t); else sag(w.t); ont = true; return; }
    if (w.k === 'c') { if (samma && ont) sag('och', w.i); else if (ont) sag(w.i); else { if (samma) sag('och'); sag(w.t); } return; }
    if (w.k === 'b') {
      if (samma) sag('och', w.ha); else if (vill && !verb) sag('ha', w.ha); else if (fritt && vem.pron) { sag('behöver', nek(), w.ha); verb = w; } else { if (vem) komma(); sag(w.t); } return;
    }
    if (w.k === 'g') {
      if (samma) sag('och', vill || verb ? w.till : w.t);
      else if (vill && !verb) { sag('gå', w.till); verb = w; }
      else if (verb?.ga) sag(w.till);
      else if (verb) sag(w.i);
      else { if (fritt) komma(); sag(w.t); }
      return;
    }
    if (w.k === 's') {
      if (fore?.mer) { sag(w.t); return; }
      const ren = ord.slice(0, i).some((x) => x.k === 'n');                                          // "inte ha äpple"
      const att = w.ha || (ren ? w.t : [w.art, w.t].filter(Boolean).join(' '));
      if (samma) { sag('och', ord[i - 2]?.mer ? w.t : verb?.prep ? w.d : vill && !verb ? att : w.t); return; }
      if (vill && !verb) sag('ha', att);
      else if (verb?.prep) sag(verb.prep, w.d);
      else if (verb?.best) sag(w.d);
      else if (verb) sag(w.t);
      else if (!vem && ['a'].includes(ord[i + 1]?.k) || ord[i + 1]?.slut) sag(w.d);
      else { if (fritt) komma(); sag(w.t); }
      return;
    }
    if (w.mer && vill && !verb) { sag('ha', w.t); return; }
    if (w.slut && fore && ['s', 'p'].includes(fore.k) && !verb && !vill) { sag('är', w.t); return; }
    sag(w.t);
  });
  sag(nek());
  if (!ut.length) return '';
  const t = ut.join(' ').replace(/,+$/, '');
  return stor(t) + (fraga ? '?' : '.');
}

// ---- recorded lines: what is said most is read in advance, so it is heard at once and without a network
const sida = (id) => SIDOR.find((s) => s.id === id).ord;
// A word the grown-up has added: a name, a favourite toy. Said as it is written.
export const egetOrd = (e) => ({ b: e.b, t: e.t, k: 'p', eget: true });
export const ALLA_ORD = [...new Set(SIDOR.flatMap((s) => s.ord))];
export const VANLIGA = [...new Set([
  ...ALLA_ORD.map((w) => stor(w.t) + (w.k === 'f' ? '?' : '.')),
  ...[...sida('gora'), ata, dricka, ga].filter((w) => w.k === 'v').flatMap((w) => [[jag, VILL, w], [VILL, du, w]]).map(mening),
  ...[...sida('mat'), ...sida('leka')].map((w) => mening([jag, VILL, w])),
  ...sida('mat').map((w) => mening([jag, VILL, INTE, w])),
  ...sida('gora').filter((w) => w.k === 'v').map((w) => mening([jag, VILL, INTE, w])),
  ...sida('mat').map((w) => mening([jag, VILL, { t: 'mer', k: 'e', mer: 1 }, w])),
  ...sida('platser').map((w) => mening([jag, VILL, w])),
  ...sida('kanslor').filter((w) => w.k === 'a').map((w) => mening([jag, w])),
  ...sida('kropp').filter((w) => w.k === 'c').map((w) => mening([jag, ONT, w])),
  ...[[jag, VILL], [jag, INTE, VILL], [jag, VILL, INTE], [jag, VILL, INTE, ata], [jag, VILL, INTE, leka], [jag, VILL, INTE, ga], [jag, VILL, { t: 'mer', k: 'e', mer: 1 }], [jag, HJALP], [jag, PAUS], [jag, VILL, HJALP], [jag, VILL, PAUS], [jag, ONT], [jag, sida('start')[19]],
    [VAR, mamma], [VAR, pappa], [mamma, HJALP], [pappa, HJALP], [jag, VILL, mamma], [jag, VILL, pappa]].map(mening),
])];
const nyckel = (t) => t.toLowerCase().replace(/[.?!,]/g, '').trim();
const INSPELAT = new Map(VANLIGA.map((t) => [nyckel(t), t]));
export const pratNamn = (t) => nyckel(t).replace(/å/g, 'aa').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const inspelad = (t) => (INSPELAT.has(nyckel(t)) ? pratNamn(t) : null);
// What has to be recorded for the board: words the library does not already say, and the sentences.
// namn(id): the picture's own word, recorded as ljud/<id>.mp3.
export const attLasaIn = (namn) => {
  const klara = new Set(ALLA_ORD.filter((w) => namn(w.b)?.toLowerCase() === w.t.toLowerCase()).map((w) => nyckel(w.t)));
  return VANLIGA.filter((t) => !klara.has(nyckel(t)));
};
