// How many: exactly that many of the same thing, the same size and colour, never on top of each other, in the pattern of a die
// where it helps (relatives: tva_applen, tre_bollar, fyra_bilar in 244-tvaord2, fem_ljus in 260-tvaord3). Nothing else in the picture.
import * as K from './kit.mjs';
import { barn, van } from './delar.mjs';
import { tredje, fjarde } from './183-lekar2.mjs';
import { B as DJUR } from './7-djur.mjs';
import { B as DJUR2 } from './30-djur2.mjs';
import { B as MAT } from './6-mat.mjs';
import { B as FORDON } from './9-fordon-fest.mjs';
import { B as RATT } from './29-ratter.mjs';
const { F, INK, st, sh, ror } = K, VIT = '#fff';
const tunn = (x, y, s, i, r = 0) => K.at(x, y, s, i.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * s ** -.7).toFixed(2)}"`), r);   // small, with a slightly thinner line
const mitt = (i, x = 150, y = 150) => K.at(-x, -y, 1, i);                                                                                       // a whole picture round 0,0
const pa = (i, s, ...l) => l.map(([x, y]) => tunn(x, y, s, i)).join('');                                                                        // the same thing at every place
const tva = (y, a = 78) => [[a, y], [300 - a, y]], tre = (a, b, x = 78) => [[150, a], [x, b], [300 - x, b]], fyra = (x, y, m = 150) => [[x, m - y], [300 - x, m - y], [x, m + y], [300 - x, m + y]], fem = (x, y, m = 150) => [...fyra(x, y, m), [150, m]];

const KATT = mitt(DJUR.katt, 150, 152), HUND = mitt(DJUR.hund.replace(K.fart('M12 86 Q6 100 8 114'), ''), 156, 152), APPLE = mitt(MAT.apple, 150, 158), BIL = mitt(FORDON.bil, 150, 162);
const BOLL = K.boll(0, 0, 100).replace(/stroke-width="6"/, 'stroke-width="10"');
const AGG = mitt(sh('M112 26 C160 26 196 98 196 150 C196 198 160 226 112 226 C64 226 28 198 28 150 C28 98 64 26 112 26Z', F.ljus) + st('M58 132 Q56 104 76 80', VIT, 11), 112, 126);              // 6-mat, the whole one
const FAGEL = mitt(DJUR.fagel.replace(/^(<g[^>]*>)(?:<path[^>]*\/>){4}/, '$1' + st('M134 220 V262 M116 266 H150 M176 220 V262 M158 266 H192', INK, 9)), 150, 152);                                  // without its branch, on its own feet
const FISK = mitt(DJUR2.fisk_djur.replace(/<ellipse[^>]*#cfeaf7[^>]*\/>/g, ''), 150, 165);                                                      // without its bubbles
const HOG = (l) => { const [, blad, krona] = DJUR.blomma.match(/^(?:<path[^>]*\/>){2}(<path[^>]*\/>)(.*)$/s); return K.at(-150, -150 - l / 2, 1, ror(`M150 150 V${276 + l}`, F.blad, 9) + K.at(0, l, 1, blad) + krona); };                    // the flower with a longer stem
const BLOMMA = HOG(0), BANAN = mitt(MAT.banan, 158, 145), TALLRIK = mitt(MAT.tallrik), MUGG = mitt(RATT.mugg, 153, 154);
const BALLONG = sh('M0 84 L-17 112 H17Z', F.rod) + sh('M0 -108 C66 -108 98 -60 92 -6 C86 50 38 92 0 98 C-38 92 -86 50 -92 -6 C-98 -60 -66 -108 0 -108Z', F.rod) + st('M-60 -22 Q-56 -58 -30 -72', VIT, 12);   // 260-tvaord3
const star = (q, x, s, f = 'glad') => barn(q, x, s, () => ({ face: f }));

export const B = {
  tva_katter: pa(KATT, .49, ...tva(150, 76)),
  tre_katter: pa(KATT, .49, ...tre(78, 222, 77)),
  tva_hundar: pa(HUND, .49, ...tva(150, 76)),
  tre_hundar: pa(HUND, .49, ...tre(78, 222, 77)),
  tre_applen: pa(APPLE, .54, ...tre(80, 222, 78)),
  fyra_applen: pa(APPLE, .51, ...fyra(80, 72, 152)),
  fem_applen: pa(APPLE, .42, ...fem(60, 90, 152)),
  tva_bilar: pa(BIL, .78, [150, 78], [150, 222]),
  fem_bilar: pa(BIL, .46, ...fem(72, 96)),
  tva_barn: (p) => star(van(p), 226, .86) + star(p, 75, .86),
  tre_barn: (p) => K.at(0, -44, 1, star(van(p), 51, .58) + star(tredje(p), 249, .58) + star(p, 150, .58)),
  fyra_barn: (p) => K.at(0, -134, 1, star(p, 80, .49) + star(van(p), 220, .49)) + K.at(0, 10, 1, star(tredje(p), 80, .49) + star(fjarde(p), 220, .49)),
  tva_bollar: pa(BOLL, .66, ...tva(150, 77)),
  fem_bollar: pa(BOLL, .52, ...fem(64, 88)),
  sex_agg: pa(AGG, .49, [54, 88], [150, 88], [246, 88], [54, 212], [150, 212], [246, 212]),
  tre_faglar: pa(FAGEL, .5, ...tre(78, 222, 77)),
  fem_faglar: pa(FAGEL, .4, ...fem(66, 98)),
  tva_bananer: pa(BANAN, .6, ...tva(150, 80)),
  tre_fiskar: pa(FISK, .48, ...tre(78, 222, 78)),
  fyra_fiskar: pa(FISK, .48, ...fyra(78, 72)),
  tre_blommor: pa(HOG(100), .55, [54, 150], [150, 150], [246, 150]),
  fem_blommor: pa(BLOMMA, .42, ...fem(60, 87, 148)),
  tre_ballonger: st('M150 124 V284 M64 206 Q72 246 150 284 M236 206 Q228 246 150 284', INK, 6) + pa(BALLONG, .53, [150, 68], [64, 146], [236, 146]),
  tva_muggar: pa(MUGG, .52, ...tva(150, 76)),
  tre_tallrikar: pa(TALLRIK, .5, ...tre(78, 220, 78)),
};
