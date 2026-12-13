// Open-source symbol pipeline: turns symbols/katalog.json into SVG files via shipholm-draw.
//   node scripts/generate-symbols.mjs [fromIndex] [toIndex]
//   node scripts/generate-symbols.mjs --manifest   (only rebuild the manifest from the SVGs there are)
// Robust + resumable: draws one picture at a time, skips finished files, retries a failed
// picture once with variant=1, and keeps going. Rebuilds public/bilder/manifest.json at the end.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { STYLE_PROMPT } from '../src/lib/design.js';

const catalog = JSON.parse(await readFile('symbols/katalog.json', 'utf8'));
const onlyManifest = process.argv.includes('--manifest');
const from = onlyManifest ? 0 : Number(process.argv[2] || 0);
const to = onlyManifest ? 0 : Number(process.argv[3] || catalog.length);
const batch = catalog.slice(from, to);

const pic = (s, variant) => ({
  id: s.id,
  subject: STYLE_PROMPT + s.subject,
  size: '300x300',
  background: false,
  ...(variant ? { variant } : {}),
});

await mkdir('public/bilder', { recursive: true });
await mkdir('symbols/.tmp', { recursive: true });

function draw(s, variant) {
  const file = `symbols/.tmp/${s.id}.json`;
  return writeFile(file, JSON.stringify([pic(s, variant)])).then(() =>
    spawnSync('shipholm-draw', [file, '--out', 'public/bilder'], { stdio: 'inherit' }).status
  );
}

let done = 0, skipped = 0, failed = [];
for (const s of batch) {
  if (existsSync(`public/bilder/${s.id}.svg`)) { skipped++; continue; }
  process.stdout.write(`[${done + skipped + 1}/${batch.length}] ${s.id} … `);
  let ok = (await draw(s, 0)) === 0 && existsSync(`public/bilder/${s.id}.svg`);
  if (!ok) {
    console.log('misslyckades – försöker igen med variant 1');
    ok = (await draw(s, 1)) === 0 && existsSync(`public/bilder/${s.id}.svg`);
  }
  if (ok) { done++; console.log('ok'); }
  else { failed.push(s.id); console.log('gav upp'); }
}

// Rebuild the manifest from whatever SVGs now exist.
const ready = catalog.filter((s) => existsSync(`public/bilder/${s.id}.svg`));
const manifest = ready.map(({ id, namn, kategori, sokord }) => ({ id, namn, kategori, sokord }));
await writeFile('public/bilder/manifest.json', JSON.stringify(manifest, null, 1));
console.log(`\nKlart: ${done} nya, ${skipped} fanns redan, ${failed.length} gav upp${failed.length ? ' (' + failed.join(', ') + ')' : ''}.`);
console.log(`Manifest: ${manifest.length} symbols ready.`);