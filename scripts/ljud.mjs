// Talking pictures: every word in symbols/katalog.json is read aloud by Shipholm's `speak`
// (voice omni) and kept as public/ljud/<id>.mp3. public/ljud/lines.json keeps the text that was
// spoken for each id, so a changed name or pronunciation is due for recording again.
//
//   node scripts/ljud.mjs --check            lists what is not recorded (exit 1 when something is)
//   node scripts/ljud.mjs --list             prints the lines that are due, as JSON
//   SHIPHOLM_TOKEN_FILE=<file> node scripts/ljud.mjs --record [--limit N]
//
// Recording: at most 6 lines a call and 2 calls at once; each file is downloaded and packed with
// ffmpeg (mono, 64 kbit/s). Resumable: run it again and it only does what is left.
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { spokenText } from '../src/lib/uttal.js';

const DIR = 'public/ljud';
const LINES = join(DIR, 'lines.json');
const katalog = JSON.parse(readFileSync('symbols/katalog.json', 'utf8'));
const uttal = JSON.parse(readFileSync('symbols/uttal.json', 'utf8'));

// Retakes: omni is a generative voice and now and then says a word wrong. A word the speech
// recogniser did not hear was read again with another text ("pappa." instead of "pappa"), and the
// one that was heard is kept in symbols/omtag.json – only while the word itself is unchanged.
// A retake may also have its own speed: { "for": "dörr", "say": "dörr", "speed": 0.85 }.
const omtag = existsSync('symbols/omtag.json') ? JSON.parse(readFileSync('symbols/omtag.json', 'utf8')) : {};
const all = Object.fromEntries(katalog.map((s) => {
  const text = spokenText(s.namn, uttal);
  return [s.id, omtag[s.id]?.for === text ? omtag[s.id].say : text];
}));
const readLines = () => (existsSync(LINES) ? JSON.parse(readFileSync(LINES, 'utf8')) : {});
const due = () => {
  const done = readLines();
  return Object.entries(all).filter(([id, text]) => !existsSync(join(DIR, id + '.mp3')) || done[id] !== text);
};

const arg = (name) => process.argv.includes(name);
if (arg('--check')) {
  const todo = due();
  if (todo.length) { console.log(`${todo.length} of ${Object.keys(all).length} not recorded or changed:`, todo.slice(0, 40).map(([id]) => id).join(', ')); process.exit(1); }
  console.log(Object.keys(all).length, 'words, all recorded');
  process.exit(0);
}
if (arg('--list') || !arg('--record')) {
  console.log(JSON.stringify(due().map(([id, text]) => ({ id, text })), null, 1));
  process.exit(0);
}

// ---- recording through Shipholm's MCP API
const API = process.env.SHIPHOLM_MCP || 'https://api.shipholm.com/mcp';
const TENANT = process.env.SHIPHOLM_TENANT || 'wm7w6gke';
const token = (process.env.SHIPHOLM_TOKEN || readFileSync(process.env.SHIPHOLM_TOKEN_FILE || '', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function rpc(body, sid) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', Authorization: 'Bearer ' + token, ...(sid ? { 'Mcp-Session-Id': sid } : {}) },
    body: JSON.stringify(body),
  });
  const raw = await res.text();
  if (!res.ok) throw new Error(`mcp ${res.status}: ${raw.slice(0, 200)}`);
  const ev = raw.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim());
  const text = ev.length ? ev[ev.length - 1] : raw;
  return { sid: res.headers.get('mcp-session-id') || sid, msg: text.trim() ? JSON.parse(text) : null };
}

const SPEED = 0.95;
const speedOf = (id) => (omtag[id] && omtag[id].say === all[id] && omtag[id].speed) || SPEED;
async function speak(lines, speed = SPEED) {
  const { sid } = await rpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'bildstod-ljud', version: '1' } } });
  await rpc({ jsonrpc: '2.0', method: 'notifications/initialized' }, sid);
  const { msg } = await rpc({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'speak', arguments: { lines, voice: 'omni', speed, tenant: TENANT } } }, sid);
  const res = msg?.result || {};
  if (res.isError || msg?.error) throw new Error('speak: ' + (res.content?.[0]?.text || JSON.stringify(msg.error)).slice(0, 300));
  const sc = res.structuredContent;
  return (sc?.result || sc || JSON.parse(res.content[0].text)).files;
}

async function pack(url, id) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`download ${id}: ${r.status}`);
  const raw = join(DIR, `.${id}.raw.mp3`);
  writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
  const out = join(DIR, `.${id}.mp3`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-ac', '1', '-b:a', '64k', out]);
  rmSync(raw);
  renameSync(out, join(DIR, id + '.mp3'));
}

mkdirSync(DIR, { recursive: true });
const limit = Number(process.argv[process.argv.indexOf('--limit') + 1]) || Infinity;
const todo = due().slice(0, limit);
const batches = [];
// One speed per call: words with a speed of their own go in calls of their own.
for (const speed of new Set(todo.map(([id]) => speedOf(id)))) {
  const same = todo.filter(([id]) => speedOf(id) === speed);
  for (let i = 0; i < same.length; i += 6) batches.push(same.slice(i, i + 6));
}
console.log(`${todo.length} words to record in ${batches.length} calls`);

const recorded = readLines();
let next = 0, made = 0;
const failed = [];
async function worker() {
  while (next < batches.length) {
    const batch = batches[next++];
    const lines = batch.map(([id, text]) => ({ id, text }));
    for (let attempt = 1; ; attempt++) {
      try {
        const files = await speak(lines, speedOf(lines[0].id));
        for (const f of files) {
          await pack(f.url, f.id);
          recorded[f.id] = all[f.id];
          made++;
        }
        writeFileSync(LINES, JSON.stringify(Object.fromEntries(Object.entries(recorded).sort()), null, 1) + '\n');
        console.log(`[${made}/${todo.length}] ${lines.map((l) => l.id).join(' ')}`);
        break;
      } catch (e) {
        console.log(`attempt ${attempt} failed (${lines[0].id}…): ${e.message}`);
        if (attempt >= 5) { failed.push(...lines.map((l) => l.id)); break; }
        await sleep(5000 * attempt);
      }
    }
  }
}
await Promise.all([worker(), worker()]);
console.log(`done: ${made} recorded, ${failed.length} failed${failed.length ? ': ' + failed.join(', ') : ''}`);
