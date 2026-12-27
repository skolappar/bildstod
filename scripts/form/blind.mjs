// node scripts/form/blind.mjs OUTFOLDER [seed] [id …] – pictures in random order on sheets of twelve with only a number, and a key.
// Whoever guesses gets the sheets, never the key.
import { createRequire } from 'node:module'; import { mkdirSync, writeFileSync } from 'node:fs'; import { alla } from './satt-in.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const [ut, fro = '7', ...bara] = process.argv.slice(2); let s = +fro;
const slump = () => ((s = (s * 48271) % 2147483647) / 2147483647);
const bilder = Object.entries(await alla()).filter(([k]) => !bara.length || bara.includes(k)).map((b) => [slump(), b]).sort((a, b) => a[0] - b[0]).map((b) => b[1]);
mkdirSync(ut, { recursive: true }); writeFileSync(`${ut}/facit.json`, JSON.stringify(Object.fromEntries(bilder.map(([k], i) => [i + 1, k])), null, 1));
const b = await chromium.launch(), sida = await b.newPage({ viewport: { width: 1240, height: 980 } });
mkdirSync(`${ut}/ark`, { recursive: true });
for (let i = 0; i < bilder.length; i += 12) {
  await sida.setContent('<style>body{margin:10px;background:#eee;display:grid;grid-template-columns:repeat(4,1fr);gap:10px;font:700 22px system-ui}div{background:#fff;border-radius:10px;padding:6px}svg{width:100%;display:block}</style>' + bilder.slice(i, i + 12).map(([, v], j) => `<div>${i + j + 1}${v}</div>`).join(''));
  await sida.screenshot({ path: `${ut}/ark/${String(i / 12 + 1).padStart(2, '0')}.png`, fullPage: true });
}
await b.close(); console.log(bilder.length, 'pictures,', Math.ceil(bilder.length / 12), 'sheets');
