// School, jobs and places.
import * as K from './kit.mjs';
const { figur, huvud, arm, F, INK, BARN, VUXEN, st, sh, fl, el, ci, rr, ror, at } = K;

// ---- people
const V = (o) => ({ ...VUXEN.mamma, skagg: false, glasogon: false, ...o });
const andra = (p, n) => Object.values(BARN).filter((b) => b.hair !== p.hair && b.har !== 'tofsar').slice(0, n); // other children than p
const tofs = (p) => p.har === 'tofsar';
const pahuvud = (i, x = 150, y = 78) => at(x, y, .84, i);                                                        // something on an adult's head
const nacke = (x, y, p, s = 1) => at(x, y, s, (tofs(p) ? sh('M-60 -8 C-104 -26 -112 26 -86 48 C-74 40 -66 20 -58 10Z M60 -8 C104 -26 112 26 86 48 C74 40 66 20 58 10Z', p.hair) : '') // a head from behind
  + ci(-64, 10, 10, p.skin) + ci(64, 10, 10, p.skin) + (p.har === 'page' ? '' : sh('M0 -56 C44 -56 64 -26 64 4 C64 38 38 58 0 58 C-38 58 -64 38 -64 4 C-64 -26 -44 -56 0 -56Z', p.skin))
  + sh(p.har === 'krull' ? 'M-60 22 C-80 16 -84 -2 -72 -10 C-82 -30 -64 -48 -48 -48 C-44 -66 -20 -74 -8 -66 C0 -84 6 -88 10 -84 C14 -76 14 -72 18 -66 C34 -72 48 -62 50 -48 C66 -46 80 -28 72 -10 C84 -2 80 16 60 22 C54 38 40 32 34 34 C22 44 12 34 0 38 C-12 34 -22 44 -34 34 C-40 32 -54 38 -60 22Z'
    : p.har === 'page' ? 'M-62 56 C-78 30 -74 -20 -50 -44 C-36 -60 -14 -66 4 -84 C20 -64 40 -58 52 -44 C76 -20 78 30 62 56 Q0 66 -62 56Z' : 'M-63 12 C-72 -40 -34 -58 6 -84 C18 -64 72 -46 63 12 C58 24 50 30 40 36 L26 28 L14 40 L0 30 L-14 40 L-26 28 L-40 36 C-50 30 -58 24 -63 12Z', p.hair));
const blundar = st('M-37 6 Q-25 -6 -13 6 M13 6 Q25 -6 37 6', INK, 6.5) + fl('M-51 24 a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z M33 24 a9 6 0 1 0 18 0 a9 6 0 1 0 -18 0Z', F.ros, .55) + el(0, 31, 13, 14, '#8c2f2a', 6) + fl('M-8 39 Q0 31 8 39 Q0 45 -8 39Z', F.ros);
const ga = (x) => ({ x, blick: 7, hoft: [x - 4, 222], vb: [[x - 28, 246], [x - 52, 260]], hb: [[x + 22, 238], [x + 36, 262]], tar: [1, 1] });

// ---- things
const plus = (x, y, r, c = '#fff', w = 13) => st(`M${x} ${y - r} V${y + r} M${x - r} ${y} H${x + r}`, c, w);
const mossa = (c, i = '') => sh('M-72 -34 C-90 -72 -48 -98 0 -98 C48 -98 90 -72 72 -34Z', c) + rr(-60, -48, 120, 20, 6, INK, 0) + sh('M-52 -30 Q0 -40 52 -30 Q44 -10 0 -10 Q-44 -10 -52 -30Z', INK) + i;
const stjarna = (x, y, r, c = F.sol, w = 5) => sh([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const v = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .52 : r; return [(x + Math.cos(v) * q).toFixed(1), (y + Math.sin(v) * q).toFixed(1)]; }).map((q, i) => (i ? 'L' : 'M') + q.join(' ')).join(' ') + 'Z', c, w);
const sax = (x, y, r, s = 1, c = F.sjo) => at(x, y, s, sh('M4 -12 L-86 -38 Q-60 -2 -4 12Z', F.stal, 6) + sh('M4 12 L-86 38 Q-60 2 -4 -12Z', F.stal, 6) + st('M0 0 L32 16 M0 0 L32 -16', INK, 18) + ci(44, -23, 15, 'none', 20) + ci(44, 23, 15, 'none', 20) // open scissors, the blades point to the left
  + `<g fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"><path d="M4 2 L31 16 M4 -2 L31 -16"/><circle cx="44" cy="-23" r="15"/><circle cx="44" cy="23" r="15"/></g>` + ci(0, 0, 5, INK, 0), r);
const not = (x, y, s = 1, c = F.lila) => at(x, y, s, st('M10 22 V-34 L48 -44 V12', INK, 9) + st('M10 -30 L48 -40', INK, 15) + el(-2, 24, 15, 11, c, 7, -18) + el(36, 14, 15, 11, c, 7, -18));
const skola = (x, y, s = 1, dorren = F.brun) => at(x, y, s, st('M0 -168 V-212', INK, 7) + sh('M2 -212 H46 V-186 H2Z', F.sjo, 6) + st('M18 -210 V-188 M4 -199 H44', F.sol, 5)
  + rr(-122, -96, 244, 96, 5, F.sol) + sh('M-134 -92 L-112 -128 H112 L134 -92Z', F.rod) + sh('M-46 0 V-120 L0 -166 L46 -120 V0Z', F.sol) + st('M-56 -112 L0 -168 L56 -112', INK, 20) + st('M-56 -112 L0 -168 L56 -112', F.rod, 7)
  + K.klocka(0, -102, 21) + sh('M-24 0 V-52 Q-24 -60 -16 -60 H16 Q24 -60 24 -52 V0Z', dorren) + st('M0 -58 V0', INK, 6) + K.fonster(-106, -72, 42, 42) + K.fonster(64, -72, 42, 42));
const gungst = (x1, x2, y1, y2, sits = 1) => { const m = (x1 + x2) / 2; return st(`M${m - 24} ${y1} V${y2 - 46} M${m + 24} ${y1} V${y2 - 46}`, INK, 6) + rr(m - 36, y2 - 54, 72, 16, 7, F.rod) + ror(`M${x1 + 20} ${y1} L${x1} ${y2} M${x2 - 20} ${y1} L${x2} ${y2}`, F.sjo, 9) + ror(`M${x1 + 14} ${y1} H${x2 - 14}`, F.sjo, 9); };
const grasmark = (y, y2 = 284) => sh(`M16 ${y + 10} Q16 ${y} 26 ${y} H274 Q284 ${y} 284 ${y + 10} V${y2 - 12} Q284 ${y2} 272 ${y2} H28 Q16 ${y2} 16 ${y2 - 12}Z`, F.blad);
const ram = 'M36 16 H264 Q284 16 284 36 V264 Q284 284 264 284 H36 Q16 284 16 264 V36 Q16 16 36 16Z';
const eld = (x, y, s = 1) => at(x, y, s, sh('M0 0 C-40 0 -46 -36 -26 -58 C-22 -48 -16 -46 -12 -48 C-18 -74 -2 -92 12 -100 C10 -76 40 -62 38 -30 C38 -10 24 0 0 0Z', F.rav) + sh('M2 -4 C-18 -4 -20 -24 -4 -44 C2 -32 20 -30 18 -16 C17 -8 12 -4 2 -4Z', F.sol, 5));
const hink = (x, y, s = 1, c = F.sjo) => at(x, y, s, st('M-24 -40 Q0 -78 24 -40', INK, 7) + sh('M-28 -42 H28 L20 0 H-20Z', c));

// ---- jobs
const glasogonLarare = V({ skin: '#c98a5c', hair: '#4a2a18', shirt: F.lila, pants: '#6b4a7a', har: 'knut', glasogon: true });
const larare = (p) => rr(118, 20, 168, 140, 10, F.tra) + rr(132, 34, 140, 112, 5, F.tall, 6)
  + st('M232 84 V132 M232 122 Q214 122 212 106 M232 122 Q250 122 252 106', '#fff', 6) + [0, 1, 2, 3, 4].map((i) => ci(+(232 + 15 * Math.sin(i * 1.257)).toFixed(1), +(70 - 15 * Math.cos(i * 1.257)).toFixed(1), 9.5, '#fff', 0)).join('') + ci(232, 70, 8, F.sol, 0)
  + figur(glasogonLarare, { x: 78, blick: 5, face: 'skrattar', s: .98, dx: 2, h: [[136, 144], [154, 118]], framfor: ror('M152 122 L184 84', F.ljus, 4) })
  + at(218, 214, .74, sh('M-56 88 C-56 62 -34 48 0 48 C34 48 56 62 56 88Z', p.shirt)) + nacke(218, 212, p, .74);
const tand = (x, y, s) => at(x, y, s, sh('M-50 -66 C-34 -84 -14 -70 0 -66 C14 -70 34 -84 50 -66 C68 -42 52 -10 46 14 C42 40 40 74 24 74 C8 74 16 28 0 28 C-16 28 -8 74 -24 74 C-40 74 -42 40 -46 14 C-52 -10 -68 -42 -50 -66Z', '#fff') + st('M38 -44 Q43 -32 39 -18', F.is, 9));
const tandlakare = tand(222, 184, 1.12) + figur(V({ skin: '#efc396', hair: '#1f1a1c', shirt: F.is, pants: F.sjo, har: 'page' }), { x: 82, blick: 6, kort: true, h: [[134, 172], [150, 134]], pa: st('M66 124 L82 144 L98 124', INK, 6) + rr(58, 176, 30, 26, 5, F.vit, 5), framfor: ror('M146 142 L178 118', F.stal, 5) + ci(192, 107, 17, F.sjo) + st('M185 105 Q188 98 195 98', '#fff', 5) });

const rock = (x, c) => sh(`M${x - 18} 122 L${x} 164 L${x + 18} 122Z`, c, 6) + st(`M${x} 164 V240`, INK, 6);
const slang = 'M124 124 C120 158 136 168 150 168 C164 168 180 158 176 124 M150 168 V188';
const lakare = figur(V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: '#fff', pants: F.sjo, har: 'krull', glasogon: true }), { x: 160, klanning: true, v: [[112, 168], [84, 198]], face: 'skrattar',
  pa: rock(160, F.sjo), framfor: at(10, 0, 1, ror(slang, F.rav, 5) + ci(150, 200, 14, F.stal) + ci(150, 200, 5, '#fff', 0)) + st('M64 220 Q64 198 84 198 Q104 198 104 220', INK, 9) + rr(34, 216, 100, 62, 13, F.tall) + plus(84, 247, 15) });
const busschafor = ror('M70 262 V274 M230 262 V274', F.gra, 26) + rr(24, 12, 252, 252, 34, F.rod) + rr(44, 32, 212, 162, 20, F.is)
  + figur(V({ skin: '#f4c9a0', hair: '#c4622d', shirt: F.natt, har: 'lugg', skagg: true }), { hals: [150, 170], huvud: [150, 124], hoft: [150, 236], vb: null, hb: null, v: [[92, 200], [106, 174]], h: [[208, 200], [194, 174]], face: 'glad',
    pa: '', framfor: pahuvud(mossa(F.sjo), 150, 124) + st('M106 190 a46 34 0 0 1 88 0', INK, 19) + st('M106 190 a46 34 0 0 1 88 0', F.gra, 7) })
  + sh('M28 196 H272 V230 Q272 260 242 260 H58 Q28 260 28 230Z', F.rod) + ci(62, 228, 14, F.sol) + ci(238, 228, 14, F.sol) + rr(104, 216, 92, 24, 8, F.stal, 6) + ror('M15 74 V108 M285 74 V108', F.gra, 0);

const kockhatt = sh('M-50 -50 C-98 -58 -94 -114 -54 -108 C-46 -142 -8 -146 2 -126 C26 -148 62 -132 56 -108 C98 -110 94 -58 50 -50Z', '#fff') + rr(-56, -56, 112, 32, 8, '#fff') + st('M-22 -92 V-74 M20 -92 V-74', INK, 5);
const kock = figur(V({ skin: '#f8d3b0', hair: '#7a4322', shirt: '#fff', pants: '#5a4a3f', har: 'lugg', skagg: true }), { s: .84, dx: 34, face: 'glad', v: [[92, 170], [66, 178]], h: [[212, 164], [218, 122]],
  pa: sh('M128 124 L150 144 L172 124 L164 118 H136Z', F.rod, 6) + [162, 184, 206].map((y) => ci(138, y, 4.5, INK, 0) + ci(162, y, 4.5, INK, 0)).join(''),
  framfor: pahuvud(kockhatt) + ror('M74 178 H52', INK, 6) + at(28, 0, 1, el(-26, 180, 56, 24, F.gra) + fl('M-66 179 q-2 -15 24 -11 q20 -10 34 2 q26 -2 20 13 q-20 14 -40 8 q-30 4 -38 -12Z', '#fff') + el(-24, 179, 14, 9, F.sol, 0))
    + ror('M218 136 V48', F.stal, 5) + sh('M196 34 H248 Q246 62 222 62 Q198 62 196 34Z', F.stal) });

const hjalm = sh('M-70 -26 C-76 -72 -42 -98 0 -98 C42 -98 76 -72 70 -26Z', F.rod) + st('M0 -96 V-76', INK, 6) + rr(-82, -36, 164, 20, 10, F.rod) + sh('M-17 -70 H17 V-52 Q17 -38 0 -32 Q-17 -38 -17 -52Z', F.sol, 6);
const reflex = (x, y1, w1) => st(`M${x - w1} ${y1} H${x + w1}`, F.sol, 11);
const brandman = eld(248, 278, 1.05) + st('M176 168 C214 134 244 136 256 152 M178 178 C206 158 228 158 238 172', F.sjo, 11)
  + figur(V({ skin: '#c98a5c', hair: '#2a1a14', shirt: F.natt, pants: F.natt, har: 'page' }), { x: 88, s: .95, dx: 6, blick: 6, sko: F.gra, v: [[44, 172], [70, 206]], h: [[136, 168], [138, 190]], pa: reflex(88, 212, 38) + st('M88 124 V200', F.sol, 6), framfor: pahuvud(hjalm, 88, 78) + ror('M18 270 C22 226 60 206 104 202 L156 178', F.gra, 13) + ror('M152 180 L168 172', F.sol, 17) });

const polis = figur(V({ skin: '#f4c9a0', hair: '#e5a93c', shirt: F.sjo, pants: F.natt, har: 'page' }), { x: 122, s: .95, dx: 6, sko: INK, v: [[72, 170], [92, 204]], h: null,
  pa: sh('M104 122 L122 140 L140 122Z', '#fff', 5) + sh('M116 138 H128 L132 172 L122 182 L112 172Z', F.natt, 5) + st('M84 206 H160', INK, 13) + rr(113, 198, 18, 16, 3, F.sol, 5), framfor: pahuvud(mossa(F.natt, stjarna(0, -66, 17)), 122, 78) + arm({ skin: '#f4c9a0', shirt: F.sjo, vuxen: true }, [153, 148], [200, 184], [232, 150], { handen: false }) + at(233, 142, .6, K.oppenhand({ skin: '#f4c9a0' }, -1, false), 4) });

const stra = sh('M-50 -34 C-54 -78 -34 -98 0 -98 C34 -98 54 -78 50 -34Z', F.sol) + st('M-48 -46 H48', F.rod, 13) + el(0, -28, 94, 14, F.sol);
const bonde = st('M190 194 L182 178 M212 192 L216 172 M238 192 L236 174 M262 194 L274 178 M280 216 L290 208 M280 246 L290 252', INK, 14) + st('M190 194 L182 178 M212 192 L216 172 M238 192 L236 174 M262 194 L274 178 M280 216 L290 208 M280 246 L290 252', F.sol, 4)
  + rr(172, 192, 110, 82, 10, F.sol) + st('M176 220 H278 M176 248 H278', F.bark, 7) + st('M196 206 L212 202 M232 208 L248 204 M206 236 L222 232 M246 238 L262 234 M190 262 L204 260 M232 264 L248 260', INK, 5)
  + figur(V({ skin: '#f8d3b0', hair: '#7a4322', shirt: F.rod, pants: F.sjo, har: 'lugg', skagg: true }), { x: 138, s: .95, dx: 2, sko: F.tall, v: [[82, 172], [40, 186]], h: [[192, 170], [182, 200]],
    pa: at(22, 0, 1, sh('M88 226 V166 H144 V226 Q116 232 88 226Z', F.sjo, 7) + st('M92 166 L96 126 M140 166 L136 126', INK, 16) + st('M92 166 L96 128 M140 166 L136 128', F.sjo, 5) + rr(102, 182, 28, 22, 5, F.sjo, 5) + ci(92, 170, 4, F.sol, 0) + ci(140, 170, 4, F.sol, 0)),
    framfor: pahuvud(stra, 138, 78) + st('M22 84 V116 Q22 134 40 134 Q58 134 58 116 V84 M40 84 V134', INK, 8) + ror('M40 140 V270', F.tra, 6) });

// ---- school
const bocker = (x, y, rad) => { let q = x; return rad.map(([w, h, c, l]) => { const r = l ? at(q + 4, y, 1, rr(0, -h, w, h, 3, F[c], 6), -12) : rr(q, y - h, w, h, 3, F[c], 6); q += w + (l ? 10 : 0); return r; }).join(''); };
const bibliotek = (p) => rr(14, 14, 172, 264, 10, F.tra) + rr(28, 28, 144, 236, 4, F.brun, 6)
  + bocker(34, 98, [[20, 54, 'rod'], [16, 46, 'sol'], [22, 58, 'sjo'], [18, 50, 'blad'], [22, 56, 'lila'], [18, 46, 'rav']]) + bocker(34, 178, [[18, 50, 'tall'], [22, 58, 'rav'], [18, 46, 'is'], [22, 56, 'rod'], [18, 50, 'sol']]) + bocker(34, 258, [[22, 56, 'sjo'], [18, 48, 'ros'], [20, 58, 'sol'], [18, 50, 'lila']])
  + ror('M26 104 H174 M26 184 H174', F.tra, 5)
  + figur(p, { x: 214, s: tofs(p) ? .8 : .9, dx: tofs(p) ? -2 : 6, blick: -7, face: 'glad', v: [[166, 178], [158, 150]], h: [[250, 206], [232, 214]], framfor: at(148, 126, 1, rr(-22, -30, 44, 58, 5, F.sol) + st('M-11 -28 V26', INK, 5), -10) });

const bjud = (x, y, p, r = 0) => at(x, y, 1, sh('M16 -9 C8 -12 2 -11 -3 -9 Q-7 -22 -14 -19 Q-18 -14 -12 -4 L-30 -5 Q-38 -2 -33 4 Q-18 14 4 12 L16 9Z', p.skin, 7), r); // an open hand with the palm up, pointing left
const kom_in = (p) => { const vard = V({ skin: '#f8d3b0', hair: '#c4622d', shirt: F.ros, har: 'lugg' }); // seen from inside: walls, a lamp and a rug; the outdoors in the doorway behind the child
  return sh(ram, F.gradde) + sh('M16 226 H284 V264 Q284 284 264 284 H36 Q16 284 16 264Z', F.ljus)
    + rr(42, 34, 108, 196, 5, F.tra) + rr(55, 48, 82, 182, 3, F.is, 7) + fl('M59 176 Q90 160 133 174 V226 H59Z', F.blad) + st('M59 176 Q90 160 133 174', INK, 6) + ci(118, 68, 9, F.sol, 5) + sh('M55 48 L30 36 V254 L55 230Z', F.rav, 7) + ci(38, 150, 4, F.sol, 4)
    + st('M174 18 V30', INK, 6) + sh('M166 30 H182 L193 54 H155Z', F.sol, 7) + el(124, 258, 76, 16, F.sjo)
    + figur(p, { x: 150, hs: tofs(p) ? .84 : 1, s: .64, dx: -52, dy: -10, face: 'skrattar', blick: 6, vb: [[132, 244], [126, 262]], hb: [[170, 234], [176, 252]], v: [[112, 206], [104, 230]], h: [[188, 206], [196, 230]] })
    + figur(vard, { x: 232, s: .88, dx: -3, dy: 0, blick: -7, lut: -5, face: 'glad', v: null, h: [[272, 176], [266, 206]] }) + arm(vard, [203, 164], [194, 204], [180, 206], { handen: false }) + bjud(170, 207, vard, -8); };
const ga_ut = (p) => rr(14, 34, 146, 242, 8, F.ros) + sh('M6 44 L22 14 H160 L174 44Z', F.rod) + rr(48, 78, 92, 198, 5, F.brun) + sh('M48 78 L20 92 V284 L48 274Z', F.sjo) + ci(30, 188, 5, F.sol, 4)
  + K.solen(252, 48, 20) + sh('M140 276 H286 V258 Q250 244 212 256 Q176 266 140 262Z', F.blad) + K.golv(276, 14, 286)
  + figur(p, { ...ga(160), s: tofs(p) ? .74 : .8, dx: tofs(p) ? 28 : 32, dy: 4, face: 'skrattar', v: [[118, 206], [132, 232]], h: [[212, 196], [234, 176]], bakom: 'h' });

const mala = (p) => ror('M170 96 L146 274 M250 96 L276 274', F.tra, 7) + rr(136, 40, 148, 138, 6, '#fff')
  + st('M176 148 A46 46 0 0 1 268 148', F.rod, 14) + st('M190 148 A32 32 0 0 1 254 148', F.sol, 14) + st('M204 148 A18 18 0 0 1 240 148', F.sjo, 14) + ror('M134 184 H286', F.tra, 7)
  + figur(p, { x: 80, s: tofs(p) ? .8 : .95, dx: 2, blick: 7, v: [[36, 204], [54, 222]], h: [[128, 190], [146, 170]], framfor: ror('M136 180 L158 160', F.ljus, 5) + sh('M160 166 L152 154 Q164 140 176 142 Q176 156 160 166Z', F.rod, 6) + sh('M14 232 C10 200 66 194 82 218 C88 238 68 236 66 246 C58 264 18 260 14 232Z', F.ljus, 7) + ci(30, 228, 6.5, F.sol, 0) + ci(30, 244, 6.5, F.sjo, 0) + ci(46, 248, 6.5, F.rod, 0) });

const lasa = (p) => ror('M52 270 V278 M248 270 V278', F.brun, 9) + rr(46, 66, 208, 196, 44, F.tall) + rr(74, 196, 152, 50, 16, F.blad)
  + figur(p, { hals: [150, 160], huvud: [150, 98], hoft: [150, 210], vb: [[130, 226], [122, 262]], hb: [[170, 226], [178, 262]], v: [[102, 198], [92, 208]], h: [[198, 198], [208, 208]], face: 'lugn', framfor: K.bok(150, 200, .86) })
  + rr(18, 158, 48, 108, 22, F.tall) + rr(234, 158, 48, 108, 22, F.tall);

const rita = (p) => figur(p, { hals: [150, 158], huvud: [150, 98], hoft: [150, 206], vb: null, hb: null, v: null, h: null }) + ror('M44 240 V278 M256 240 V278', F.tra, 9)
  + sh('M54 174 H246 L286 246 Q288 260 274 260 H26 Q12 260 14 246Z', F.tra) + sh('M88 180 H204 L222 250 H70Z', '#fff', 6)
  + ci(177, 198, 8, F.sol, 0) + fl('M112 238 V214 H152 V238Z', F.sjo) + st('M104 214 L132 194 L160 214', F.rod, 8) + st('M84 242 H168', F.blad, 7)
  + ror('M178 240 L212 206', F.rod, 7) + ror('M246 226 L258 246', F.sol, 6)
  + arm(p, [177, 172], [230, 190], [208, 212]) + arm(p, [123, 172], [66, 190], [74, 226]);
const sjunga = (p) => not(26, 58, .95, F.rod) + not(236, 62, .95, F.sjo) + figur(p, { face: 'ingen', v: [[94, 196], [66, 170]], h: [[206, 196], [234, 170]], framfor: at(150, 104, 1, blundar) }) + '';

// open scissors that point to the left, a thumb and a finger through the loops: over the near side of the ring, under the far side
const saxgrepp = (p, x, y, c = F.sjo) => { const h = `<g fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round">`, f = 'M88 -6 L38 -27 M88 8 L38 27', b = 'M48 -46 A19 19 0 0 0 48 -8 M48 8 A19 19 0 0 0 48 46';
  return at(x, y, 1, sh('M4 -12 L-82 -36 Q-58 -2 -4 12Z', F.stal, 6) + sh('M4 12 L-82 36 Q-58 2 -4 -12Z', F.stal, 6) + st('M0 0 L30 17 M0 0 L30 -17', INK, 19) + ci(48, -27, 19, 'none', 21) + ci(48, 27, 19, 'none', 21) + h + '<path d="M4 2 L31 17 M4 -2 L31 -17"/><circle cx="48" cy="-27" r="19"/><circle cx="48" cy="27" r="19"/></g>' + ci(0, 0, 5, INK, 0)
    + st(f, INK, 25) + ci(92, 0, 19, p.skin, 7) + st(f, p.skin, 12) + st(b, INK, 21) + h + `<path d="${b}"/></g>`); };
const klippa = (p) => figur(p, { hals: [150, 150], huvud: [150, 90], hoft: [150, 214], vb: null, hb: null, v: null, h: null }) + K.bord(256)
  + arm(p, [177, 164], [270, 178], [258, 206], { handen: false }) + arm(p, [123, 164], [30, 178], [30, 212], { handen: false })
  + sh('M38 176 H132 V206 H88 V218 H132 V250 H38Z', F.ros, 7) + saxgrepp(p, 164, 212)
  + ci(34, 214, 14, p.skin, 7) + ror('M38 208 L52 204', p.skin, 6);

const liten = (p, x, y, o = {}) => at(x, y, 1, figur(p, { x: 0, hals: [0, 58], huvud: [0, 0], hoft: [0, 96], hb: [[40, 112], [2, 120]], vb: [[-40, 112], [-2, 120]], tar: [-1, 1], v: [[-34, 94], [-24, 106]], h: [[34, 94], [24, 106]], ...o }));
const ryggen = (p, x, y) => at(x, y, 1, sh('M-38 112 C-42 70 -30 46 0 46 C30 46 42 70 38 112 Q0 124 -38 112Z', p.shirt)) + nacke(x, y, p);
const samling = (p) => { const q = andra(p, 4), b = q.find((c) => c.har === 'lugg'), a = q.find((c) => c !== b), l = V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.lila, har: 'knut' });
  return el(150, 212, 136, 72, F.ros) + el(150, 212, 108, 50, F.rosa, 5)
    + at(150, 64, .74, liten(l, 0, 0, { face: 'skrattar' })) + at(tofs(p) ? 82 : 62, 134, .74, liten(p, 0, 0, { blick: 6 })) + at(238, 134, .74, liten(a, 0, 0, { blick: -6 }))
    + at(150, 200, .74, ryggen(b, 0, 0)); };
const rast = (p) => { const [, b] = andra(p, 2), upp = [[52, 156], [66, 112]], ner = [[-52, 156], [-66, 112]]; return skola(150, 246, .96) + K.golv(276, 14, 286)
  + at(tofs(p) ? 84 : 72, 96, .66, figur(p, { x: 0, hs: tofs(p) ? .9 : 1, face: 'skrattar', blick: 6, v: ner, h: [[46, 186], [62, 164]], hoft: [-4, 220], vb: [[-20, 244], [-24, 262]], hb: [[24, 236], [52, 240]], tar: [-1, 1] }))
  + at(228, 84, .66, figur(b, { x: 0, face: 'skrattar', blick: -6, h: upp, v: ner, hoft: [0, 220], hb: [[30, 240], [22, 264]], vb: [[-30, 240], [-22, 264]], tar: [-1, 1] })) + K.boll(148, 244, 23, F.rod); };
const matsack = sh('M34 134 L52 46 Q54 34 66 34 H190 Q202 34 204 46 L214 134Z', F.sjo) + sh('M58 122 L70 54 H186 L192 122Z', F.is, 6)
  + rr(50, 132, 98, 30, 10, F.ljus) + rr(46, 122, 106, 13, 6, F.ros, 6) + sh('M44 114 q9 -10 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 l-6 10 H50Z', F.blad, 6) + sh('M50 108 V96 Q50 78 72 80 Q99 74 126 80 Q148 78 148 96 V108Z', F.ljus)
  + st('M182 96 Q182 84 190 78', INK, 7) + sh('M182 102 C160 86 142 112 154 140 Q166 160 182 152 Q198 160 210 140 C222 112 204 86 182 102Z', F.rod)
  + rr(18, 150, 206, 108, 24, F.sjo) + rr(96, 142, 50, 30, 8, F.sol, 7)
  + sh('M244 102 H276 V122 H244Z', F.rod) + sh('M238 126 H280 Q286 126 286 140 V246 Q286 258 274 258 H244 Q234 258 234 246 V140 Q234 126 238 126Z', F.tall) + st('M238 178 H282', F.sol, 14) + K.golv(262, 14, 286);

const dator = rr(48, 28, 204, 152, 14, F.gra) + rr(64, 44, 172, 118, 5, F.is, 6) + fl('M67 126 Q110 92 150 122 Q190 100 233 128 V159 H67Z', F.blad) + st('M67 126 Q110 92 150 122 Q190 100 233 128', INK, 5) + ci(196, 76, 14, F.sol, 5)
  + sh('M48 184 H252 L284 246 Q288 262 272 262 H28 Q12 262 16 246Z', F.stal) + st('M70 202 H230 M62 218 H238', INK, 9) + `<path d="M70 202 H230 M62 218 H238" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="13 6"/>` + rr(116, 232, 68, 20, 6, '#fff', 5);

const hoglasning = (p) => { const [a] = andra(p, 1); return K.golv(278, 14, 286) + rr(76, 92, 148, 182, 36, F.sjo)
  + figur(V({ skin: '#9a5f3a', hair: '#2a1a14', shirt: F.ros, pants: '#5a4a3f', har: 'krull', skagg: true }), { hals: [150, 132], huvud: [150, 78], hoft: [150, 206], face: 'skrattar', vb: [[128, 222], [122, 264]], hb: [[172, 222], [178, 264]], v: [[92, 190], [104, 178]], h: [[208, 190], [196, 178]], framfor: K.bok(150, 172, .76, F.rod) })
  + at(tofs(p) ? 60 : 53, 188, .6, liten(p, 0, 0, { blick: 9, hs: tofs(p) ? .85 : 1 })) + at(247, 188, .6, liten(a, 0, 0, { blick: -9, face: 'skrattar' })); };

const sta_i_led = (p) => { const r = [p, ...andra(p, 3)], X = [44, 112, 180, 248], s = .62; // four in a row, a hand on the shoulder in front
  let u = K.golv(277, 12, 284);
  [3, 2, 1, 0].forEach((i) => { u += at(X[i], 100, s, figur(r[i], { x: 0, tar: [1, 1], hs: r[i].har === 'tofsar' ? .78 : .92, blick: 9, h: i < 3 ? [[44, 206], [82, 178]] : [[46, 210], [48, 240]] })); });
  return u; };
const ga_till_skolan = (p) => sh('M16 284 Q90 270 150 252 H236 Q200 280 180 284Z', F.ljus, 6) + skola(192, 258, .74)
  + figur(p, { ...ga(96), s: tofs(p) ? .8 : .92, dx: tofs(p) ? -10 : -22, dy: 6, face: 'glad', v: [[62, 210], [84, 232]], h: [[146, 200], [166, 212]], bakom: 'h', framfor: rr(34, 164, 42, 66, 17, F.rod) + st('M46 206 H64', INK, 6) + st('M72 172 Q92 170 90 204', INK, 13) + st('M72 172 Q92 170 90 203', F.rod, 4) });

// ---- places
const ambulans = (x, y, s = 1) => at(x, y, s, rr(12, -112, 24, 16, 6, F.sjo, 6) + sh('M-80 -20 V-86 Q-80 -96 -70 -96 H40 Q48 -96 54 -86 L70 -58 L86 -50 Q92 -46 92 -38 V-20Z', F.sol) + sh('M36 -82 H44 L58 -56 H36Z', F.is, 6) + rr(-70, -84, 78, 52, 6, '#fff', 6) + plus(-31, -58, 15, F.tall, 12) + ci(-44, -16, 17, INK, 0) + ci(-44, -16, 7, F.stal, 0) + ci(54, -16, 17, INK, 0) + ci(54, -16, 7, F.stal, 0));
const sjukhus = rr(30, 84, 240, 192, 8, '#fff') + rr(88, 14, 124, 108, 14, F.tall) + plus(150, 68, 30, '#fff', 24) + [48, 214].map((x) => K.fonster(x, 134, 38, 38)).join('') + K.fonster(131, 134, 38, 38) + K.fonster(48, 192, 38, 38) + K.golv(278, 14, 286) + ambulans(182, 276, 1.02);

const affar = rr(26, 60, 248, 214, 6, F.gradde) + rr(42, 118, 76, 156, 6, F.sjo) + rr(55, 134, 50, 70, 4, F.is, 6) + ci(100, 222, 5, F.sol, 4)
  + [0, 1, 2, 3, 4, 5].map((i) => sh(`M${18 + i * 44} 24 H${62 + i * 44} V86 Q${62 + i * 44} 106 ${40 + i * 44} 106 Q${18 + i * 44} 106 ${18 + i * 44} 86Z`, i % 2 ? '#fff' : F.rod)).join('') + K.golv(278, 10, 290)
  + sh('M176 190 V142 L186 126 H208 L218 142 V190Z', '#fff', 7) + fl('M180 152 H214 V168 H180Z', F.sjo) + st('M178 142 H216', INK, 5) + ci(158, 172, 16, F.rod, 7) + st('M158 158 V150', INK, 5) + sh('M226 190 V150 Q226 132 242 132 Q258 132 258 150 V190Z', F.tra, 7) + st('M234 152 L248 146 M234 168 L248 162', INK, 5)
  + ror('M122 162 H134 L152 236 H246', F.gra, 5) + sh('M138 178 H280 L264 222 H150Z', F.stal) + st('M170 180 L174 220 M206 180 V220 M244 180 L238 220 M146 200 H270', INK, 5) + ci(164, 260, 13, F.gra, 7) + ci(242, 260, 13, F.gra, 7);
const lekplats = grasmark(238) + gungst(38, 146, 40, 246)
  + ror('M182 82 V250 M226 82 V250', F.sol, 8) + ror('M182 212 H226 M182 178 H226 M182 144 H226', F.sol, 5) + ror('M178 104 H230', F.sol, 9) + st('M228 98 C252 114 242 234 272 240', INK, 36) + st('M228 98 C252 114 242 234 272 240', F.rod, 21);

const svamp = (x, y, s = 1) => at(x, y, s, sh('M-12 0 Q-8 -20 -10 -34 H10 Q8 -20 12 0Z', F.gradde) + sh('M-40 -30 C-40 -72 40 -72 40 -30 Q0 -20 -40 -30Z', F.rod) + ci(-16, -44, 6, '#fff', 0) + ci(6, -52, 6, '#fff', 0) + ci(20, -38, 5, '#fff', 0));
const skog = K.gran(150, 214, 1.18) + K.gran(76, 220, 1.05) + K.gran(224, 220, 1.05) + sh('M14 284 V226 Q50 206 96 220 Q150 206 204 220 Q250 206 286 226 V284Z', F.blad) + K.trad(106, 252, .96) + K.gran(216, 256, .96) + svamp(54, 270, 1) + svamp(156, 276, .8);

const vagor = (y, x1, x2) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2 - 10; x += 28) d += ` q7 -8 14 0 q7 8 14 0`; return st(d, '#fff', 6); };
const simhall = (p) => sh('M22 280 V104 L150 18 L278 104 V280Z', '#fff') + st('M26 140 H274 M26 172 H274 M70 108 V200 M110 108 V200 M190 108 V200 M230 108 V200 M150 112 V200', F.is, 5) + sh('M112 92 a38 38 0 0 1 76 0Z', F.is, 7)
  + sh('M26 200 H274 V276 H26Z', F.sjo) + st('M18 108 L150 20 L282 108', INK, 22) + st('M18 108 L150 20 L282 108', F.tall, 8)
  + ror('M92 250 L66 216 L56 166', p.skin, 19) + ci(55, 158, 14, p.skin, 7) + huvud(142, 176, { ...p, har: 'inget' }, 'glad', { s: .84 }) + at(142, 176, .84, sh('M-64 -8 C-68 -50 -34 -66 0 -66 C34 -66 68 -50 64 -8 Q0 -30 -64 -8Z', F.rav)) + fl('M30 224 H270 V272 H30Z', F.sjo) + st('M30 224 q11 -10 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0', '#fff', 7) + vagor(252, 52, 220)
  + ror('M222 240 V170 Q222 152 238 152 M252 240 V170 Q252 152 268 152', F.stal, 4) + ror('M222 200 H252 M222 226 H252', F.stal, 4);

const frisor = (p) => ror('M92 236 V268 M54 272 H130', F.gra, 9) + rr(24, 112, 136, 126, 26, F.rod)
  + figur(V({ skin: '#f4c9a0', hair: '#c4622d', shirt: F.tall, har: 'knut' }), { x: 226, blick: -7, s: .98, dx: 4, face: 'glad', v: null, h: [[268, 170], [260, 200]] })
  + sh('M92 152 C54 156 36 190 32 242 Q92 260 152 242 C148 190 130 156 92 152Z', F.is) + st('M70 248 Q74 216 80 196 M114 248 Q110 216 104 196', INK, 5)
  + huvud(tofs(p) ? 102 : 92, 108, p, 'glad', { s: .88 }) + sax(tofs(p) ? 134 : 126, 60, 8, .82, F.sol) + arm(VUXEN.mamma, [200, 148], [176, 146], [168, 92]) + ror('M252 210 H284', F.lila, 6) + st('M256 224 V232 M264 224 V232 M272 224 V232 M280 224 V232', INK, 5) + ci(258, 204, 12, '#f4c9a0', 7);
const strand = sh(ram, F.is) + fl('M20 128 H280 V200 H20Z', F.sjo) + st('M18 128 H282', INK, 7) + vagor(160, 32, 96) + vagor(152, 196, 262) + sh('M18 196 Q80 170 150 188 Q220 204 282 178 V264 Q282 282 264 282 H36 Q18 282 18 264Z', F.ljus) + K.solen(248, 56, 15)
  + ror('M124 100 L152 250', F.vit, 6) + at(121, 98, 1.02, sh('M-88 22 C-80 -44 -36 -66 0 -66 C36 -66 80 -44 88 22 Q74 8 58 22 Q44 8 28 22 Q14 8 0 22 Q-14 8 -28 22 Q-44 8 -58 22 Q-74 8 -88 22Z', F.rod) + sh('M-28 22 C-26 -28 -10 -60 0 -66 C10 -60 26 -28 28 22 Q14 8 0 22 Q-14 8 -28 22Z', '#fff', 7), -9)
  + hink(82, 266, 1.05) + ror('M240 208 L230 238', F.sol, 6) + sh('M216 232 L244 242 Q240 268 222 268 Q208 262 216 232Z', F.sol);

const valv = (x, y, w, h, c) => sh(`M${x - w / 2} ${y} V${y - h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y}Z`, c, 7);
const kyrka = K.golv(278, 14, 286) + st('M96 10 V44 M84 22 H108', INK, 8) + rr(110, 158, 164, 118, 4, '#fff') + sh('M108 164 L132 104 H262 L286 164Z', F.gra) + rr(46, 108, 100, 168, 4, '#fff') + sh('M34 114 L96 40 L158 114Z', F.gra) + K.klocka(96, 142, 21) + valv(96, 276, 48, 78, F.brun) + st('M96 206 V276', INK, 5) + valv(180, 236, 28, 50, F.sol) + valv(236, 236, 28, 50, F.sol);

const oga = (x, y) => el(x, y, 5, 6.5, INK, 0) + ci(x - 1.6, y - 2.4, 2, '#fff', 0);
const giraff = st('M216 40 V20 M240 40 V20', INK, 8) + ci(216, 20, 7, F.brun, 5) + ci(240, 20, 7, F.brun, 5) + sh('M204 96 L196 250 H266 L252 96Z', F.sol) + el(184, 52, 16, 9, F.sol, 7, 14) + el(272, 52, 16, 9, F.sol, 7, -14) + sh('M200 46 C200 30 256 30 256 46 L252 84 Q262 114 228 114 Q194 114 204 84Z', F.sol) + sh('M200 90 Q228 78 256 90 Q264 116 228 116 Q192 116 200 90Z', F.gradde, 6) + el(214, 62, 6, 8, INK, 0) + ci(212, 59, 2.6, '#fff', 0) + el(242, 62, 6, 8, INK, 0) + ci(240, 59, 2.6, '#fff', 0) + ci(219, 95, 2.8, INK, 0) + ci(237, 95, 2.8, INK, 0) + st('M218 104 Q228 111 238 104', INK, 5) + fl('M212 128 h16 l4 14 l-12 8 l-10 -8Z M236 146 h12 l2 18 l-14 2Z M208 166 l18 -4 l4 18 l-20 6Z', F.bark);
const lejon = ci(66, 90, 15, F.rav, 7) + ci(142, 90, 15, F.rav, 7) + sh('M104 62 q18 -14 30 4 q22 -4 24 18 q20 8 12 28 q12 18 -8 30 q-2 22 -24 20 q-14 18 -34 6 q-20 12 -34 -6 q-22 2 -24 -20 q-20 -12 -8 -30 q-8 -20 12 -28 q2 -22 24 -18 q12 -18 30 -4Z', F.bark) + ci(104, 116, 38, F.sol) + el(90, 110, 6.5, 8.5, INK, 0) + ci(88, 107, 2.8, '#fff', 0) + el(118, 110, 6.5, 8.5, INK, 0) + ci(116, 107, 2.8, '#fff', 0) + sh('M97 122 H111 L104 130Z', INK, 4) + st('M104 130 V135 M92 136 Q98 143 104 136 Q110 143 116 136', INK, 5);
const zoo = K.golv(280, 14, 286) + giraff + rr(56, 160, 96, 80, 34, F.sol) + lejon + ror('M18 206 H282 M18 248 H282', F.tra, 11) + [30, 78, 126, 174, 222, 270].map((x) => sh(`M${x - 12} 278 V192 L${x} 176 L${x + 12} 192 V278Z`, F.tra)).join('');

const skolgard = skola(150, 180, .78) + sh('M16 190 Q16 178 28 178 H272 Q284 178 284 190 V272 Q284 284 272 284 H28 Q16 284 16 272Z', F.stal)
  + sh('M84 278 L90 254 H140 L142 278Z', F.ros, 6) + sh('M62 254 L70 230 H114 V254Z', F.sol, 6) + sh('M114 254 V230 H158 L166 254Z', F.sjo, 6) + sh('M93 230 L96 209 H134 L137 230Z', F.blad, 6) + sh('M96 209 L99 191 H131 L134 209Z', F.lila, 6) + K.boll(228, 238, 26, F.rod);
const tivoli = (() => { const cx = 130, cy = 122, r = 86, P = ['rod', 'sol', 'sjo', 'lila', 'blad', 'rav'].map((c, i) => { const v = i * Math.PI / 3 - Math.PI / 2; return [Math.round(cx + Math.cos(v) * r), Math.round(cy + Math.sin(v) * r), c]; });
  return K.golv(278, 14, 286) + ror(`M${cx} ${cy} L78 274 M${cx} ${cy} L182 274`, F.natt, 10) + st(P.map(([x, y]) => `M${cx} ${cy} L${x} ${y}`).join(' '), INK, 7) + ci(cx, cy, r, 'none', 19) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${F.stal}" stroke-width="6"/>` + ci(cx, cy, 17, F.sol)
    + P.map(([x, y, c]) => at(x, y, 1, sh('M-29 4 H29 Q29 34 0 34 Q-29 34 -29 4Z', F[c]) + ci(0, 0, 8, F.stal, 6))).join('')
    + at(68, 70, .75, sh('M186 212 H280 V276 H186Z', '#fff') + sh('M200 212 H219 V276 H200Z M247 212 H266 V276 H247Z', F.rod, 0) + sh('M233 226 Q222 256 216 276 H250 Q244 256 233 226Z', INK, 4) + sh('M176 214 L233 160 L290 214Z', F.rod) + sh('M214 214 L233 162 L252 214Z', '#fff', 6) + st('M233 160 V140', INK, 7) + sh('M235 140 L256 147 L235 155Z', F.sol, 5)); })();

// a little smaller, so that everything stays inside 6–294
const in_ = (b, dx = 0, dy = 0) => (typeof b === 'function' ? (p) => at(6 + dx, 6 + dy, .96, b(p)) : at(6 + dx, 6 + dy, .96, b));
export const B = {
  larare: in_(larare), tandlakare: in_(tandlakare), lakare: in_(lakare, 20), busschafor, kock, brandman, polis, bonde: in_(bonde, -8), bibliotek, kom_in, ga_ut: in_(ga_ut), mala: in_(mala), lasa, rita, sjunga, klippa: in_(klippa),
  samling: in_(samling), rast: in_(rast), matsack, dator, hoglasning: in_(hoglasning), sta_i_led: in_(sta_i_led, 0, -18), ga_till_skolan: in_(ga_till_skolan), sjukhus, affar, lekplats, skog, simhall, frisor, strand, kyrka, zoo, skolgard, tivoli,
};
