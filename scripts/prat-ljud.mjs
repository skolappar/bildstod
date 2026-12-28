// The board's own lines (src/lib/prat.js) read by Shipholm's voice, kept as public/ljud/prat/<name>.mp3.
//   node scripts/prat-ljud.mjs            lists what is missing (exit 1 when something is)
//   SHIPHOLM_TOKEN_FILE=<file> node scripts/prat-ljud.mjs --record
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { attLasaIn, pratNamn } from '../src/lib/prat.js';

const DIR = 'public/ljud/prat/';
const katalog = new Map(JSON.parse(readFileSync('public/bilder/manifest.json', 'utf8')).map((s) => [s.id, s.namn]));
const saknas = () => attLasaIn((id) => katalog.get(id)).filter((t) => !existsSync(DIR + pratNamn(t) + '.mp3'));
if (!process.argv.includes('--record')) {
  const s = saknas();
  console.log(s.length ? `${s.length} lines not recorded:\n${s.join('\n')}` : 'all recorded');
  process.exit(s.length ? 1 : 0);
}

const API = process.env.SHIPHOLM_MCP || 'https://api.shipholm.com/mcp';
const token = (process.env.SHIPHOLM_TOKEN || readFileSync(process.env.SHIPHOLM_TOKEN_FILE || '', 'utf8')).trim();
async function speak(lines) {
  const r = await fetch(API, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', Authorization: 'Bearer ' + token },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'speak', arguments: { lines, voice: 'omni', speed: 0.9, tenant: process.env.SHIPHOLM_TENANT || 'wm7w6gke' } } }),
  });
  const raw = await r.text(), ev = raw.split('\n').filter((l) => l.startsWith('data:')).pop();
  const { result, error } = JSON.parse(ev ? ev.slice(5) : raw);
  if (!result || result.isError) throw new Error((result?.content?.[0]?.text || JSON.stringify(error)).slice(0, 300));
  const ut = result.structuredContent?.result || result.structuredContent || JSON.parse(result.content[0].text);
  const andra = ut.files.filter((f) => f.read_by && f.read_by !== 'omni');
  if (andra.length || (ut.read_by && ut.read_by !== 'omni')) throw new Error('another voice answered; try again when omni is back');
  return ut.files;
}
mkdirSync(DIR, { recursive: true });
const alla = saknas(), delar = [];
for (let i = 0; i < alla.length; i += 6) delar.push(alla.slice(i, i + 6));
let gjort = 0;
async function arbetare() {
  for (let d = delar.shift(); d; d = delar.shift()) {
    for (let forsok = 1; forsok <= 4; forsok++) {
      try {
        for (const f of await speak(d.map((text) => ({ id: pratNamn(text), text })))) {
          const ra = DIR + '.' + f.id + '.raw.mp3', ut = DIR + '.' + f.id + '.mp3';
          writeFileSync(ra, Buffer.from(await (await fetch(f.url)).arrayBuffer()));
          execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', ra, '-ac', '1', '-b:a', '64k', ut]);
          rmSync(ra); renameSync(ut, DIR + f.id + '.mp3'); gjort += 1;
        }
        console.log(gjort, 'of', alla.length); break;
      } catch (e) { console.log(`attempt ${forsok}: ${e.message}`); await new Promise((r) => setTimeout(r, 4000 * forsok)); }
    }
  }
}
await Promise.all([arbetare(), arbetare()]);
