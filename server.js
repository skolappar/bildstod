// Kottens bildstöd – open-source visual support for Swedish schools and homes.
// Serves dist/ and a JSON API under /api/, with symbols + schedules in SQLite (FTS5 search).
// No packages: node:http and node:sqlite are part of Node. AI via the injected Shipholm model.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { gissningar } from './gissningar.js';
import { barntest, lasBedomare } from './barntest.js';
import { gorRemsa, ordmatchning, prataMedKotten } from './remsa.js';
import { handleMcp, handbookFromDb } from './mcp.js';
import { sokBilder } from './src/lib/sok.js';
import { kategoriNamn } from './src/lib/kategorier.js';
import { SITE_URL, licensSvar } from './src/lib/licens.js';
import { relaterade } from './src/lib/relaterade.js';
import { MALLAR } from './src/lib/mallar.js';
import { packa } from './src/lib/dela.js';
import { sidinfo } from './src/lib/sidor.js';
import { vag } from './src/lib/vagar.js';
import { llmsTxt, sitemap, skrivSida } from './pages.js';
import { kanRita, ritaPng } from './png.js';

const PORT = Number(process.env.PORT || 8080);
const DATA_DIR = process.env.DATA_DIR || '/data';
const SITE = (process.env.SITE_URL || SITE_URL).replace(/\/$/, '');
mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(join(DATA_DIR, 'app.db'));
db.exec(`
  create table if not exists bilder (id text primary key, namn text, kategori text, sokord text);
  create table if not exists saknade (ord text primary key, antal integer not null default 1, senast text not null default current_timestamp);
  create table if not exists forslag (id text primary key, namn text, kategori text, sokord text, subject text, motivering text, status text not null default 'pending', skapad text not null default current_timestamp);
  create table if not exists bidrag (id text primary key, svg text not null, namn text, kategori text, sokord text, status text not null default 'pending', skapad text not null default current_timestamp);
`);
try { db.exec(`create virtual table if not exists bilder_fts using fts5(id unindexed, namn, sokord, kategori);`); }
catch (e) { console.error('FTS5 unavailable, using LIKE:', e.message); }

// ---- Seed the symbol library from the generated manifest ----
async function loadManifest() {
  for (const p of ['public/bilder/manifest.json', 'dist/bilder/manifest.json', 'symbols/katalog.json']) {
    try { return JSON.parse(await readFile(p, 'utf8')); } catch { /* next */ }
  }
  return [];
}
const manifest = await loadManifest();
// Keep the table in sync with the files on disk: clear and re-insert on every start,
// so newly generated symbols appear without a manual migration.
// One transaction for all of it: a write of its own per row waits for the disk 6,000 times (42 s live).
db.exec('begin');
db.exec('delete from bilder;');
const insBild = db.prepare('insert or replace into bilder (id, namn, kategori, sokord) values (?, ?, ?, ?)');
for (const s of manifest) insBild.run(s.id, s.namn, s.kategori, (s.sokord || []).join(' '));
try {
  db.exec('delete from bilder_fts;');
  const insFts = db.prepare('insert into bilder_fts (id, namn, sokord, kategori) values (?, ?, ?, ?)');
  for (const s of manifest) insFts.run(s.id, s.namn, (s.sokord || []).join(' '), s.kategori);
} catch { /* no FTS */ }
db.exec('commit');
console.log(`Bildbibliotek: ${manifest.length} bilder inlästa.`);

// ---- The open library: stable addresses for every picture and its sound
const byId = new Map(manifest.map((s) => [s.id, s]));
const filesIn = (dir, ext) => { for (const d of [`dist/${dir}`, `public/${dir}`]) { try { return new Set(readdirSync(d).filter((f) => f.endsWith(ext)).map((f) => f.slice(0, -ext.length))); } catch { /* next */ } } return new Set(); };
const LJUD = filesIn('ljud', '.mp3');
console.log(`Ljud: ${LJUD.size} inlästa ord.`);
const symbolInfo = (s) => ({
  id: s.id,
  namn: s.namn,
  kategori: s.kategori,
  kategori_namn: kategoriNamn(s.kategori),
  sokord: s.sokord || [],
  svg_url: `${SITE}/bilder/${s.id}.svg`,
  mp3_url: LJUD.has(s.id) ? `${SITE}/ljud/${s.id}.mp3` : null,
  page_url: `${SITE}/bild/${s.id}`,
});
const svgText = async (id) => { for (const d of ['dist/bilder', 'public/bilder']) { try { return await readFile(join(d, id + '.svg'), 'utf8'); } catch { /* next */ } } return null; };
// A link that shows the strip full screen. The strip is in the link itself; nothing is stored.
const visaUrl = (schema) => `${SITE}/visa#r=${packa(schema)}`;
const library = {
  site: SITE,
  info: (id) => (byId.has(id) ? symbolInfo(byId.get(id)) : null),
  sok: (q, limit) => sokBilder(manifest, q, limit).map(symbolInfo),
  svgText,
  remsa: async (text) => { const { schema, reply, source } = await chat(text, null); return { titel: schema.titel, dagar: schema.dagar, visa_url: schema.dagar.length ? visaUrl(schema) : null, svar: reply, kalla: source }; },
  mallar: () => MALLAR.map((m) => ({ id: m.id, titel: m.titel, beskrivning: m.ingress, tavla: Boolean(m.karta), steg: m.s.map(([id, text]) => ({ id, text })), page_url: `${SITE}/bildschema/${m.id}` })),
};

// ---- AI: Shipholm gives the app its own key (enable_ai) as OPENAI_*; AI_* is what the Studio preview has ----
const AI_URL = process.env.OPENAI_BASE_URL || process.env.AI_URL || '';
const AI_KEY = process.env.OPENAI_API_KEY || process.env.AI_KEY || '';
const AI_MODEL = process.env.OPENAI_MODEL || process.env.AI_MODEL || '';
const AI_ON = Boolean(AI_URL && AI_KEY);
async function askAI(messages, again = true) {
  const res = await fetch(AI_URL.replace(/\/$/, '') + '/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + AI_KEY },
    body: JSON.stringify({ model: AI_MODEL, messages, max_tokens: 4000, temperature: 0.2 }),
    signal: AbortSignal.timeout(45_000),
  });
  if (res.status === 503 && again) {
    await new Promise((r) => setTimeout(r, Math.min(Number(res.headers.get('retry-after')) || 2, 5) * 1000));
    return askAI(messages, false);
  }
  if (!res.ok) throw Object.assign(new Error('AI ' + res.status + ': ' + (await res.text()).slice(0, 200)), { status: res.status });
  return (await res.json()).choices?.[0]?.message?.content || '';
}

// ---------------------------------------------------------------- the API
const routes = [];
const route = (method, path, handler) => routes.push({ method, parts: path.split('/').filter(Boolean), handler });
const fail = (status, message) => Object.assign(new Error(message), { status });
const rowToSymbol = (r) => ({ id: r.id, namn: r.namn, kategori: r.kategori, sokord: (r.sokord || '').split(' ').filter(Boolean) });

function searchSymbols(q) {
  const term = (q || '').trim();
  if (!term) return db.prepare('select id, namn, kategori, sokord from bilder order by kategori, namn').all();
  try {
    const rows = db.prepare('select id, namn, kategori, sokord from bilder_fts where bilder_fts match ? order by rank limit 60').all(term + '*');
    if (rows.length) return rows;
  } catch { /* LIKE fallback */ }
  const like = '%' + term + '%';
  return db.prepare('select id, namn, kategori, sokord from bilder where namn like ? or sokord like ? order by kategori, namn limit 60').all(like, like);
}

// Every question uses the owner's AI, so one visitor and one day have a limit. Kept in memory only.
const PER_HOUR = 60, PER_DAY = 2000;
let asked = { day: '', total: 0, hour: 0, who: new Map() };
function allowed(req) {
  const day = new Date().toISOString().slice(0, 10), hour = Math.floor(Date.now() / 3_600_000);
  if (asked.day !== day) asked = { day, total: 0, hour, who: new Map() };
  if (asked.hour !== hour) { asked.hour = hour; asked.who = new Map(); }
  const who = String(req?.headers['x-real-ip'] || req?.headers['x-forwarded-for'] || req?.socket?.remoteAddress || 'mcp').split(',')[0].trim();
  const n = (asked.who.get(who) || 0) + 1;
  asked.who.set(who, n);
  asked.total += 1;
  return n <= PER_HOUR && asked.total <= PER_DAY;
}

const missed = db.prepare('insert into saknade (ord) values (?) on conflict (ord) do update set antal = antal + 1, senast = current_timestamp');
const antalBilder = (dagar) => dagar.reduce((n, d) => n + d.poster.length, 0);

async function chat(text, nu, req) {
  let varfor = '';
  if (AI_ON && allowed(req)) {
    try {
      const { saknas, ...schema } = await gorRemsa({ text, nu, manifest, ask: askAI });
      for (const ord of saknas) if (/^[a-zåäöé -]{2,40}$/.test(ord)) missed.run(ord);
      const n = antalBilder(schema.dagar);
      return {
        source: 'ai', schema,
        reply: `${n} steg klara. Tryck på en bild om du vill byta den.` + (saknas.length ? ` ${saknas.length === 1 ? 'En bild saknas' : saknas.length + ' bilder saknas'} – tryck på den tomma rutan för att välja en själv.` : ''),
      };
    } catch (e) {
      console.error('The strip without AI:', e.message);
      varfor = e.status === 402 ? 'AI:n har gjort sitt för i dag och är tillbaka i morgon. ' : 'AI:n svarade inte just nu. ';
    }
  } else if (AI_ON) varfor = 'Du har gjort många remsor på kort tid, så AI:n vilar en stund. ';
  // A change to the strip needs the AI: leave what the person has as it is.
  if (nu?.dagar?.some((d) => d.poster?.length)) return { source: 'local', schema: null, reply: varfor + 'Remsan är som förut. Tryck på en bild för att byta den själv.' };
  const { saknas, reply, ...schema } = ordmatchning(text, manifest);
  return { source: 'local', schema, reply: varfor + (varfor && schema.dagar.length ? 'Jag matchade orden i texten i stället, så titta igenom bilderna.' : reply) };
}

route('GET', '/api/hals', () => ({ ok: true, ai: AI_ON, bilder: manifest.length }));
route('GET', '/api/bilder/antal', () => ({ antal: manifest.length }));
route('GET', '/api/bilder', ({ query }) => {
  if (query.q) return sokBilder(manifest, query.q, 60).map(({ id, namn, kategori, sokord }) => ({ id, namn, kategori, sokord }));
  const rows = query.kategori ? db.prepare('select id, namn, kategori, sokord from bilder where kategori = ? order by namn').all(query.kategori) : searchSymbols('');
  return rows.map(rowToSymbol);
});
// The open search for every app: the best matches with the picture, the sound and the licence.
route('GET', '/api/sok', ({ query }) => {
  const q = String(query.q || '').slice(0, 100);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 50);
  const traffar = library.sok(q, limit);
  return { q, antal: traffar.length, traffar, ...licensSvar(), ...(q ? {} : { tips: 'Ange ett ord: /api/sok?q=tandborste' }) };
});
route('GET', '/api/bild/:id', ({ params }) => {
  const s = byId.get(String(params.id || '').replace(/\.(svg|mp3|json)$/i, ''));
  if (!s) throw fail(404, 'Bilden finns inte. Sök med /api/sok?q=…');
  return { ...symbolInfo(s), relaterade: relaterade(manifest, s).map(symbolInfo), ...licensSvar() };
});
route('GET', '/api/bildscheman', () => ({ antal: MALLAR.length, bildscheman: library.mallar(), ...licensSvar() }));
route('POST', '/api/chat', ({ body, req }) => {
  const text = String(body.meddelande || '').trim().slice(0, 2000);
  if (!text) throw fail(400, 'Skriv vad som ska hända.');
  return chat(text, body.nu && typeof body.nu === 'object' && Array.isArray(body.nu.dagar) ? body.nu : null, req);
});
// Kotten talks with the child and makes the strip a little at a time. The answer is what Kotten says (svar, or rad:
// one of the recorded lines in src/lib/kotten.js) and the strip, or null when it stays as it was. Nothing said is kept.
route('POST', '/api/kotten', async ({ body, req }) => {
  const text = String(body.text || '').trim().slice(0, 1000);
  if (!text) throw fail(400, 'Säg vad som ska hända.');
  const nu = body.nu && typeof body.nu === 'object' && Array.isArray(body.nu.dagar) ? body.nu : null;
  const historik = (Array.isArray(body.historik) ? body.historik : []).filter((h) => h && typeof h === 'object');
  if (AI_ON && allowed(req)) {
    try {
      const { svar, oro, schema, saknas } = await prataMedKotten({ text, nu, historik, manifest, ask: askAI });
      if (oro) return { rad: 'oro', schema: null };
      for (const ord of saknas) if (/^[a-zåäöé -]{2,40}$/.test(ord)) missed.run(ord);
      return { svar, schema };
    } catch (e) {
      console.error('Kotten without AI:', e.message);
      if (e.status !== 402) return { rad: 'fel', schema: null };
    }
  }
  if (nu?.dagar?.some((d) => d.poster?.length)) return { rad: 'trott', schema: null };
  const { titel, dagar } = ordmatchning(text, manifest);
  return dagar.length ? { rad: 'klar', schema: { titel, dagar } } : { rad: 'trott', schema: null };
});
// Words people needed and we had no picture for – what to draw next. Only words asked for several times.
route('GET', '/api/saknade', () => db.prepare('select ord, antal from saknade where antal >= 3 order by antal desc, ord limit 200').all());

// ---- The child test (barntest.js). BEDOMARE says who may judge: "namn:nyckel,namn:nyckel", keys of 12 characters or more.
const svgFil = (id) => { for (const d of ['dist/bilder', 'public/bilder']) { try { return readFileSync(join(d, id + '.svg'), 'utf8'); } catch { /* next */ } } return null; };
const testet = barntest({ db, katalog: byId, bedomare: lasBedomare(process.env.BEDOMARE), svg: svgFil });
const gissat = gissningar({ db, katalog: byId, svg: svgFil });
console.log(`Barntest: ${testet.antal} basbilder, bedömning ${testet.oppen ? 'öppen' : 'stängd (BEDOMARE saknas)'}.`);
// How often one address may do something, in memory for an hour and never saved.
const raknare = new Map();
let raknarTimme = 0;
function lagom(req, vad, max) {
  const timme = Math.floor(Date.now() / 3_600_000);
  if (timme !== raknarTimme) { raknare.clear(); raknarTimme = timme; }
  const k = vad + String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim();
  const n = (raknare.get(k) || 0) + 1;
  raknare.set(k, n);
  if (n > max) throw fail(429, 'För många försök. Vänta en stund.');
}
const bedomaren = (req) => {
  if (!testet.oppen) throw fail(503, 'Bedömningen är inte öppnad än.');
  const namn = testet.vem(req.headers['x-bedomare']);
  if (!namn) { lagom(req, 'nyckel', 20); throw fail(401, 'Nyckeln stämmer inte.'); }
  return namn;
};
route('GET', '/api/test/nytt', () => testet.nytt());
// A preschool is one address with many children, so the limit is wide.
route('POST', '/api/test', ({ body, req }) => { lagom(req, 'test', 60); return testet.spara(body); });
route('POST', '/api/test/ta-bort', ({ body, req }) => { lagom(req, 'bort', 60); return testet.taBort(body.kvitto); });
route('GET', '/api/test/resultat', () => testet.oppet());
route('GET', '/api/test/resultat/:id', ({ params }) => testet.forBild(params.id));
route('GET', '/api/test/bedom', ({ req }) => testet.attBedoma(bedomaren(req)));
route('POST', '/api/test/bedom', ({ req, body }) => testet.satt(bedomaren(req), body));
route('GET', '/api/test/allt', ({ req }) => { bedomaren(req); return testet.resultat(); });
// ---- Bildstrike's guesses (gissningar.js): sums per picture, beside the child test and never part of it.
route('POST', '/api/gissa', ({ body, req }) => { lagom(req, 'gissa', 120); return gissat.spara(body); });
route('GET', '/api/gissa/resultat', () => gissat.resultat());

// ---------------------------------------------------------------- /mcp: the open agent surface
const mcpCall = async (msg) => {
  try { return await handleMcp(msg, db, library); }
  catch (e) { return { jsonrpc: '2.0', id: msg?.id ?? null, error: { code: e.code || -32603, message: e.message || 'internt fel' } }; }
};
const mcpPost = async ({ body }) => {
  if (Array.isArray(body)) {
    const out = [];
    for (const m of body) { const r = await mcpCall(m); if (r) out.push(r); }
    return { __raw: JSON.stringify(out), type: 'application/json' };
  }
  const r = await mcpCall(body);
  return r ? { __raw: JSON.stringify(r), type: 'application/json' } : { __raw: '', type: 'application/json', __status: 202 };
};
route('GET', '/mcp', () => handbookFromDb(db, library));
route('GET', '/api/mcp', () => handbookFromDb(db, library));
route('POST', '/mcp', mcpPost);
route('POST', '/api/mcp', mcpPost);

// Contributions from agents, waiting for review.
route('GET', '/api/forslag', () => db.prepare('select id, namn, kategori, sokord, subject, motivering, status, skapad from forslag order by skapad desc limit 100').all());
route('GET', '/api/bidrag', () => db.prepare('select id, namn, kategori, status, skapad, length(svg) as bytes from bidrag order by skapad desc limit 100').all());
route('GET', '/api/bidrag/:id', ({ params }) => {
  const id = String(params.id || '').replace(/\.svg$/i, '');
  const row = db.prepare('select svg from bidrag where id = ?').get(id);
  if (!row) throw fail(404, 'no such contribution');
  return { __raw: row.svg, type: 'image/svg+xml' };
});

// ---------------------------------------------------------------- plumbing (rarely needs changes)
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8' };
const DIST = resolve('dist');

function match(method, pathname) {
  const parts = pathname.split('/').filter(Boolean);
  for (const r of routes) {
    if (r.method !== method || r.parts.length !== parts.length) continue;
    const params = {};
    if (r.parts.every((p, i) => (p.startsWith(':') ? ((params[p.slice(1)] = decodeURIComponent(parts[i])), true) : p === parts[i]))) {
      return { handler: r.handler, params };
    }
  }
  return null;
}

async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 250_000) throw fail(413, 'the request is too large');
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    return body && typeof body === 'object' ? body : {};
  } catch {
    throw fail(400, 'the request body is not JSON');
  }
}

function send(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body), 'Cache-Control': 'no-store' });
  res.end(body);
}

// The page itself, with the site's address filled in (index.html says %SITE_URL%).
let shell = null;
async function shellHtml() {
  const file = join(DIST, 'index.html');
  const mtime = statSync(file).mtimeMs;
  if (!shell || shell.mtime !== mtime) shell = { mtime, html: (await readFile(file, 'utf8')).replaceAll('%SITE_URL%', SITE) };
  return shell.html;
}
function sendHtml(res, status, html) {
  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': Buffer.byteLength(html), 'Cache-Control': 'no-cache' });
  res.end(html);
}

function cacheFor(pathname) {
  if (/^\/assets\//.test(pathname)) return 'public, max-age=31536000, immutable';
  if (/^\/(bilder|ljud)\//.test(pathname)) return 'public, max-age=86400';
  return 'no-cache';
}

// Every picture and share image as a PNG, drawn when asked for (png.js).
async function sendPng(res, sort, id) {
  let png;
  try { png = await ritaPng(sort, id); } catch (e) {
    console.error(`png ${sort}/${id}:`, e.message);
    res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '10' });
    return res.end('Bilden kan inte ritas just nu.\n');
  }
  res.writeHead(200, { 'Content-Type': 'image/png', 'Content-Length': png.length, 'Cache-Control': 'public, max-age=86400' });
  return res.end(png);
}

async function sendFile(req, res, pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { throw fail(400, 'bad address'); }
  const wanted = resolve(DIST, `.${decoded}`);
  const inside = wanted === DIST || wanted.startsWith(DIST + sep);
  if (inside && extname(wanted) && existsSync(wanted) && statSync(wanted).isFile()) {
    const data = await readFile(wanted);
    const headers = { 'Content-Type': TYPES[extname(wanted)] || 'application/octet-stream', 'Cache-Control': cacheFor(pathname), 'Accept-Ranges': 'bytes' };
    // Safari asks for sound in pieces (Range); without 206 answers it will not play it.
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && (range[1] || range[2])) {
      let a = range[1] ? Number(range[1]) : data.length - Number(range[2]);
      let b = range[1] && range[2] ? Number(range[2]) : data.length - 1;
      a = Math.max(0, a); b = Math.min(b, data.length - 1);
      if (a > b) { res.writeHead(416, { 'Content-Range': `bytes */${data.length}` }); return res.end(); }
      res.writeHead(206, { ...headers, 'Content-Range': `bytes ${a}-${b}/${data.length}`, 'Content-Length': b - a + 1 });
      return res.end(data.subarray(a, b + 1));
    }
    res.writeHead(200, { ...headers, 'Content-Length': data.length });
    return res.end(data);
  }
  if (extname(pathname) && !pathname.endsWith('.html')) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end('Finns inte.\n');
  }
  return sendPage(res, pathname);
}

// The screens drawn by the server (npm run build makes dist-server). Without it – in Studio's
// preview – the page is the plain index.html and the app draws everything in the browser.
let rita = null;
try { ({ rita } = await import('./dist-server/entry-server.js')); } catch (e) { console.log('Pages are drawn in the browser only:', e.message); }
const sidor = new Map(); // the pages last asked for: they are the same for everybody until the next deploy

async function sendPage(res, pathname) {
  let shellet;
  try { shellet = await shellHtml(); }
  catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not built yet: run `npm run build`.\n');
  }
  const v = vag(pathname);
  const info = sidinfo(v, { site: SITE, katalog: byId, ljud: (id) => LJUD.has(id), png: kanRita });
  const nyckel = info.status === 404 ? '404' : pathname;
  let sida = sidor.get(nyckel);
  if (sida?.shell !== shellet) {
    sida = { shell: shellet, html: skrivSida(shellet, info, rita ? rita(info.status === 404 ? '/finns/inte/har' : pathname) : '') };
    if (sidor.size > 150) sidor.delete(sidor.keys().next().value);
    sidor.set(nyckel, sida);
  }
  return sendHtml(res, info.status, sida.html);
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    // Everything here is free for every app: pictures, sound, the API and /mcp.
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (url.pathname === '/mcp' || url.pathname.startsWith('/api/')) {
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id, Link');
      res.setHeader('Link', '<https://creativecommons.org/publicdomain/zero/1.0/>; rel="license"');
      if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    }
    if (url.pathname === '/api' || url.pathname.startsWith('/api/') || url.pathname === '/mcp' || url.pathname === '/mcp/') {
      const found = match(req.method, url.pathname);
      if (!found) throw fail(404, 'no such API route');
      const body = req.method === 'GET' || req.method === 'HEAD' ? {} : await readJson(req);
      const out = await found.handler({ body, query: Object.fromEntries(url.searchParams), params: found.params, req, res });
      if (out && out.__raw !== undefined) {
        res.writeHead(out.__status || 200, { 'Content-Type': out.type || 'application/json', 'Content-Length': Buffer.byteLength(out.__raw), 'Cache-Control': 'no-store' });
        return res.end(out.__raw);
      }
      return send(res, 200, out ?? { ok: true });
    }
    if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS', 'Access-Control-Allow-Headers': 'Range' }); return res.end(); }
    if (req.method !== 'GET' && req.method !== 'HEAD') throw fail(405, 'method not allowed');
    // One address per page: no slash at the end, and the library's old ?kategori= has a page of its own.
    const kat = url.pathname === '/' && url.searchParams.get('kategori');
    const flytt = kat && vag('/bibliotek/' + kat).view === 'bibliotek' ? '/bibliotek/' + kat : /^\/[^/].*\/$/.test(url.pathname) && !url.pathname.includes('//') ? url.pathname.slice(0, -1) + url.search : null;
    if (flytt) { res.writeHead(301, { Location: flytt, 'Cache-Control': 'public, max-age=3600' }); return res.end(); }
    if (url.pathname === '/llms.txt') {
      const text = llmsTxt(SITE, byId);
      res.writeHead(200, { 'Content-Type': TYPES['.txt'], 'Content-Length': Buffer.byteLength(text), 'Cache-Control': 'public, max-age=3600' });
      return res.end(text);
    }
    if (url.pathname === '/sitemap.xml') {
      const xml = sitemap(SITE, byId, kanRita);
      res.writeHead(200, { 'Content-Type': TYPES['.xml'], 'Content-Length': Buffer.byteLength(xml), 'Cache-Control': 'public, max-age=3600' });
      return res.end(xml);
    }
    const p = kanRita && /^\/(?:bilder\/(png)|og)\/([a-z0-9_-]+)\.png$/.exec(url.pathname);
    if (p && (p[1] ? byId.has(p[2]) : MALLAR.some((m) => m.id === p[2]))) return await sendPng(res, p[1] ? 'bild' : 'og', p[2]);
    return await sendFile(req, res, url.pathname);
  } catch (error) {
    if (!error.status) console.error(error);
    return send(res, error.status || 500, { error: error.status ? error.message : 'something went wrong on the server' });
  }
}).listen(PORT, () => console.log(`listening on :${PORT}, data in ${DATA_DIR}`));
