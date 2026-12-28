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

const B = Object.assign({}, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23, b24, b25, b26, b27, b28, b29, b30, b31, b32, b33, b34, b35, b36, b37, b38, b39);
const ORD = (s) => new Set(s.split(' '));
// In water, asleep or with goggles on: no glasses and no hearing aid.
const UTAN = ORD('dusch bada schampo simning simhall simlarare dykning sova natt midnatt tvatta_ansiktet skyddsglasogon sova_over narkos koja');
// In another seat, on skis, or about standing or the body itself: no wheelchair.
const UTAN_STOL = ORD('gunga sta_upp sta_rak lasa paus sitta_bredvid kurator hem fars_dag bilbalte matt_mage kliar fiska skatepark skidbacke lucia ta_pa_pyjamas huvud hud kryckor vinna rulltrappa cykla bilbarnstol sitta_still ligga_pa_sjukhus torka_sig vilse rakna_till_tio peppad');
// The picture is about hair, or shows the head from the side or without a headscarf: the bank's own child stays.
const OM_HAR = ORD('kamma_har borsta_haret torka_haret har frisor panna ogonbryn ora nasa haka nacke rygg svalja vissla lukta_blomma kla_av kla_pa balett horapparat titta_i_orat');
const UTAN_SJAL = ORD('dusch bada schampo');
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
