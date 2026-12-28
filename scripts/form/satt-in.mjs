// node scripts/form/satt-in.mjs [folder] [id …] – writes the pictures drawn in Kottens form into the bank (public/bilder).
// Which child is in which picture is spread evenly and stays the same: it follows from the order in delning.json.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { BARN, svg } from './kit.mjs';
const delning = JSON.parse(readFileSync(new URL('./delning.json', import.meta.url)));
const LIKA = JSON.parse(readFileSync(new URL('./lika.json', import.meta.url)));             // words that share a picture: id -> the id it is drawn as
const barn = Object.values(BARN);
// Coordinates with one decimal are plenty on a surface of 300; a scale needs three (0.96 must not become 1).
const kort = (s) => s.replace(/scale\([^)]*\)|-?\d*\.\d{2,}/g, (n) => (n[0] === 's' ? n.replace(/-?\d*\.\d{4,}/g, (m) => String(+(+m).toFixed(3))) : String(+(+n).toFixed(1))));
export async function alla() {
  const ut = {}; let nr = 0;
  for (const [del, rad] of Object.entries(delning)) {
    const { B } = await import(`./${del}.mjs`);
    for (const id of rad.split(' ')) {
      const b = B[id]; if (!b) throw new Error(`${del}: ${id} is missing`);
      ut[id] = kort(svg(typeof b === 'function' ? b(b.p || barn[nr++ % barn.length]) : b));
    }
  }
  for (const [id, av] of Object.entries(LIKA)) ut[id] = ut[av];
  return ut;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const mapp = process.argv[2] || new URL('../../public/bilder', import.meta.url).pathname, bara = process.argv.slice(3);
  mkdirSync(mapp, { recursive: true });
  const u = Object.entries(await alla()).filter(([id]) => !bara.length || bara.includes(id));
  for (const [id, s] of u) writeFileSync(`${mapp}/${id}.svg`, s);
  console.log(u.length, 'pictures ->', mapp);
}
