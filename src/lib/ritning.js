// Draws a picture with the child's own figure in it. Loaded only when a figure is used (src/lib/figur.js):
// it carries every drawing in Kottens form. The bank's own pictures come from the same drawings (scripts/form/satt-in.mjs).
import LIKA from '../../scripts/form/lika.json' with { type: 'json' };
import { BARN, F, huvud, kort, svg } from '../../scripts/form/kit.mjs';
import { B as b1 } from '../../scripts/form/1-morgon.mjs';
import { B as b2 } from '../../scripts/form/2-hemma.mjs';
import { B as b3 } from '../../scripts/form/3-rorelse.mjs';
import { B as b4 } from '../../scripts/form/4-kanslor.mjs';
import { B as b5 } from '../../scripts/form/5-skola-platser.mjs';
import { B as b6 } from '../../scripts/form/6-mat.mjs';
import { B as b7 } from '../../scripts/form/7-djur.mjs';
import { B as b8 } from '../../scripts/form/8-saker.mjs';
import { B as b9 } from '../../scripts/form/9-fordon-fest.mjs';
import { B as b10 } from '../../scripts/form/10-remsor-a.mjs';
import { B as b11 } from '../../scripts/form/11-remsor-b.mjs';
import { B as b12 } from '../../scripts/form/12-prata.mjs';
import { B as b13 } from '../../scripts/form/13-vardag.mjs';
import { B as b14 } from '../../scripts/form/14-hemsaker.mjs';
import { B as b15 } from '../../scripts/form/15-gora.mjs';
import { B as b16 } from '../../scripts/form/16-kanslor2.mjs';
import { B as b17 } from '../../scripts/form/17-hander.mjs';
import { B as b18 } from '../../scripts/form/18-kropp.mjs';
import { B as b19 } from '../../scripts/form/19-familj.mjs';
import { B as b20 } from '../../scripts/form/20-tid.mjs';
import { B as b21 } from '../../scripts/form/21-natur.mjs';
import { B as b22 } from '../../scripts/form/22-hogtid.mjs';
import { B as b23 } from '../../scripts/form/23-amnen.mjs';
import { B as b24 } from '../../scripts/form/24-skoldagen.mjs';
import { B as b25 } from '../../scripts/form/25-skolsaker.mjs';
import { B as b26 } from '../../scripts/form/26-verktyg.mjs';
import { B as b27 } from '../../scripts/form/27-teknik.mjs';
import { B as b28 } from '../../scripts/form/28-ravaror.mjs';
import { B as b29 } from '../../scripts/form/29-ratter.mjs';
import { B as b30 } from '../../scripts/form/30-djur2.mjs';
import { B as b31 } from '../../scripts/form/31-yrken.mjs';
import { B as b32 } from '../../scripts/form/32-platser.mjs';
import { B as b33 } from '../../scripts/form/33-platser2.mjs';
import { B as b34 } from '../../scripts/form/34-trafik.mjs';
import { B as b35 } from '../../scripts/form/35-idrott.mjs';
import { B as b36 } from '../../scripts/form/36-fritid.mjs';
import { B as b37 } from '../../scripts/form/37-varden.mjs';
import { B as b38 } from '../../scripts/form/38-hemma3.mjs';
import { B as b39 } from '../../scripts/form/39-samspel.mjs';
import { B as b40 } from '../../scripts/form/40-motsats.mjs';
import { B as b41 } from '../../scripts/form/41-lagen.mjs';
import { B as b42 } from '../../scripts/form/42-verb1.mjs';
import { B as b43 } from '../../scripts/form/43-verb2.mjs';
import { B as b44 } from '../../scripts/form/44-mobler.mjs';
import { B as b45 } from '../../scripts/form/45-hemma4.mjs';
import { B as b46 } from '../../scripts/form/46-klader.mjs';
import { B as b47 } from '../../scripts/form/47-baby.mjs';
import { B as b48 } from '../../scripts/form/48-sjuk.mjs';
import { B as b49 } from '../../scripts/form/49-kropp2.mjs';
import { B as b50 } from '../../scripts/form/50-lugn.mjs';
import { B as b51 } from '../../scripts/form/51-skola2.mjs';
import { B as b52 } from '../../scripts/form/52-mat2.mjs';
import { B as b53 } from '../../scripts/form/53-mat3.mjs';
import { B as b54 } from '../../scripts/form/54-djur3.mjs';
import { B as b55 } from '../../scripts/form/55-djur4.mjs';
import { B as b56 } from '../../scripts/form/56-natur2.mjs';
import { B as b57 } from '../../scripts/form/57-lek.mjs';
import { B as b58 } from '../../scripts/form/58-saga.mjs';
import { B as b59 } from '../../scripts/form/59-resa.mjs';
import { B as b60 } from '../../scripts/form/60-folk.mjs';
import { B as b61 } from '../../scripts/form/61-fraser.mjs';
import { B as b62 } from '../../scripts/form/62-stod.mjs';
import { B as b63 } from '../../scripts/form/63-hygien.mjs';
import { B as b64 } from '../../scripts/form/64-skada.mjs';
import { B as b65 } from '../../scripts/form/65-verb3.mjs';
import { B as b66 } from '../../scripts/form/66-verb4.mjs';
import { B as b67 } from '../../scripts/form/67-skola3.mjs';
import { B as b68 } from '../../scripts/form/68-former2.mjs';
import { B as b69 } from '../../scripts/form/69-koksredskap.mjs';
import { B as b70 } from '../../scripts/form/70-mat4.mjs';
import { B as b72 } from '../../scripts/form/72-djur5.mjs';
import { B as b74 } from '../../scripts/form/74-natur3.mjs';
import { B as b75 } from '../../scripts/form/75-platser2.mjs';
import { B as b77 } from '../../scripts/form/77-trafik2.mjs';
import { B as b79 } from '../../scripts/form/79-familj2.mjs';
import { B as b80 } from '../../scripts/form/80-kanslor3.mjs';
import { B as b81 } from '../../scripts/form/81-sport2.mjs';
import { B as b82 } from '../../scripts/form/82-lek2.mjs';
import { B as b84 } from '../../scripts/form/84-klader3.mjs';
import { B as b85 } from '../../scripts/form/85-hem5.mjs';
import { B as b87 } from '../../scripts/form/87-vuxenliv.mjs';
import { B as b88 } from '../../scripts/form/88-klockan.mjs';
import { B as b71 } from '../../scripts/form/71-mat5.mjs';
import { B as b73 } from '../../scripts/form/73-djur6.mjs';
import { B as b76 } from '../../scripts/form/76-fordon.mjs';
import { B as b78 } from '../../scripts/form/78-yrken2.mjs';
import { B as b83 } from '../../scripts/form/83-musik2.mjs';
import { B as b86 } from '../../scripts/form/86-teknik2.mjs';
import { B as b89 } from '../../scripts/form/89-rester.mjs';

const B = Object.assign({}, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23, b24, b25, b26, b27, b28, b29, b30, b31, b32, b33, b34, b35, b36, b37, b38, b39, b40, b41, b42, b43, b44, b45, b46, b47, b48, b49, b50, b51, b52, b53, b54, b55, b56, b57, b58, b59, b60, b61, b62, b63, b64, b65, b66, b67, b68, b69, b70, b72, b74, b75, b77, b79, b80, b81, b82, b84, b85, b87, b88, b71, b73, b76, b78, b83, b86, b89);
const ORD = (s) => new Set(s.split(' '));
// In water, asleep or with goggles on: no glasses and no hearing aid.
const UTAN = ORD('dusch bada schampo simning simhall simlarare dykning sova natt midnatt tvatta_ansiktet skyddsglasogon sova_over narkos koja badmossa tvatta_haret snorkla vattenrutschkana magnetrontgen operation tyngdtacke dromma tvattlapp somna sovmorgon vacka bubbelbad avslappnad kontaktlinser solbrand svimma armpuffar vr_glasogon');
// In another seat, on skis, or about standing or the body itself: no wheelchair.
const UTAN_STOL = ORD('gunga sta_upp sta_rak lasa paus sitta_bredvid kurator hem fars_dag bilbalte matt_mage kliar fiska skatepark skidbacke lucia ta_pa_pyjamas huvud hud kryckor vinna rulltrappa cykla bilbarnstol sitta_still ligga_pa_sjukhus torka_sig vilse rakna_till_tio peppad tung hal_golv upp ner aka ramla snubbla dromma gosa smyga balansera aka_rutschkana ga_lugnt sta_still byta_plats springa_ivag ova lara_sig boja_sig sta_pa_ett_ben ta_pa_skorna ta_pa_strumpor ta_av_strumpor mata_langd magnetrontgen operation sjukgymnast psykolog underskoterska rumpa tar ont_i_benet ont_i_foten lugna_rummet tyngdtacke vara_ensam energi_slut andas_lugnt hopplos saknar sitta_i_ring sandlada studsmatta klatterstallning gungbrada bollhav vattenrutschkana snorkla brottning tyngdlyftning ansiktsmalning kalas mala_agg konfirmation fettisdagen pass sakerhetskontroll aka_buss aka_tag aka_bil aka_flygplan djupt_vatten prinsessa inte_springa en_i_taget torka_rumpan bubbelbad tvatta_fotterna svimma stukad_fot magsjuk diarre stampa marschera skynda_sig jaga kullerbytta sta_pa_hander hjula hoppa_pa_ett_ben hoppa_jamfota krypa_under hoppa_over hanga vacka somna radda ridskola cykelvag barnsate_pa_cykel kliva_pa kliva_av rullstolsramp barnbarn alva sjojungfru envis lat rasande utmattad hemlangtan avslappnad ishockey curling vindsurfa agility rugby baseboll amerikansk_fotboll padel bandy parkour cheerleading breakdance armpuffar knaskydd hejarklack uppvarmning hoppborg berg_och_dalbana kull hoppa_hage picknick lagereld solbada sovmorgon spannande skidlift lastcykel springcykel tandemcykel');
// The picture is about hair, or shows the head from the side or without a headscarf: the bank's own child stays.
const OM_HAR = ORD('kamma_har borsta_haret torka_haret har frisor panna ogonbryn ora nasa haka nacke rygg svalja vissla lukta_blomma kla_av kla_pa balett horapparat titta_i_orat harspanne harsnodd tvatta_haret nasspray loss flata_haret tofs klippa_haret balsam luktar_illa luktar_gott prins');
const UTAN_SJAL = ORD('dusch bada schampo bubbelbad');
const BEBIS = ORD('bebis byta_bloja');

// p: the child (skin, hair, har, shirt, pants, glasogon, horapparat, rullstol). null: the picture has no child, or stays as it is.
export function rita(id, p) {
  const vem = LIKA[id] || id, b = Object.hasOwn(B, vem) && B[vem];
  if (typeof b !== 'function' || !b.length) return null;
  const sjal = p.har === 'sjal';
  if ((sjal || p.har === 'inget') && OM_HAR.has(vem)) return null;
  if (sjal && UTAN_SJAL.has(vem)) return null;
  const q = { ...p };
  if (UTAN.has(vem) || BEBIS.has(vem)) q.glasogon = q.horapparat = q.rullstol = false;
  if (UTAN_STOL.has(vem)) q.rullstol = false;
  if (BEBIS.has(vem) && (sjal || q.har === 'inget')) { q.har = 'lugg'; if (sjal) q.hair = BARN.mei.hair; }
  return kort(svg(b(q)));
}
// The head alone, for choosing hair.
export const ansikte = (p) => kort(svg(`<g transform="translate(150 160) scale(1.5)">${huvud(0, 0, p, 'glad')}</g>`));
export { BARN, F };
