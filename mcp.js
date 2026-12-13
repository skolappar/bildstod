// Minimal, dependency-free MCP server (JSON-RPC 2.0) for the open picture library.
// Exposes the design system as a skill, the catalogue, and tools to propose and
// submit new symbols. Called by server.js for POST /mcp.
import { DESIGN, STYLE_PROMPT, validateSvg } from './src/lib/design.js';
import { TOOLS, RESOURCES, PROMPTS, SKILL_MD, LICENS_MD, buildHandbook, BESKRIVNING } from './src/lib/mcpSpec.js';
import { parseSchema } from './src/lib/parser.js';
import { licensSvar } from './src/lib/licens.js';

const ok = (result) => ({ content: [{ type: 'text', text: JSON.stringify(result, null, 2) }], structuredContent: result });
const bad = (result) => ({ content: [{ type: 'text', text: JSON.stringify(result, null, 2) }], structuredContent: result, isError: true });
const slug = (s) => /^[a-z0-9_]{2,60}$/.test(String(s || ''));

function catalog(db) {
  return db.prepare('select id, namn, kategori, sokord from bilder order by kategori, namn').all()
    .map((r) => ({ id: r.id, namn: r.namn, kategori: r.kategori, sokord: (r.sokord || '').split(' ').filter(Boolean) }));
}

export function handbookFromDb(db, library) {
  const rows = db.prepare('select kategori, count(*) as n from bilder group by kategori order by kategori').all();
  const antal = db.prepare('select count(*) as n from bilder').get().n;
  return buildHandbook({ antal, kategorier: rows.map((r) => ({ namn: r.kategori, antal: r.n })), site: library?.site });
}

async function runTool(name, args, db, library) {
  const a = args && typeof args === 'object' ? args : {};
  switch (name) {
    case 'find_symbol': {
      const q = String(a.q || '').trim().slice(0, 100);
      if (!q) return bad({ ok: false, fel: 'q krävs: ett ord på svenska, t.ex. "tandborste".' });
      const limit = Math.min(Math.max(Number(a.limit) || 5, 1), 20);
      const traffar = library.sok(q, limit);
      return ok({
        q, antal: traffar.length, traffar, ...licensSvar(),
        ...(traffar.length ? {} : { tips: 'Inget hittades. Prova ett enklare ord eller grundformen ("hund", inte "hundarna"), eller rita en egen bild med Shipholms draw (kind="symbol").' }),
      });
    }

    case 'get_symbol': {
      const id = String(a.id || '').trim().toLowerCase();
      const info = library.info(id);
      if (!info) return bad({ ok: false, fel: `Bilden "${id}" finns inte. Sök med find_symbol.`, id });
      return ok({ ...info, svg: await library.svgText(id), ...licensSvar() });
    }

    case 'get_design_system':
      return ok({ designsystem: DESIGN, stilmall: STYLE_PROMPT });

    case 'list_symbols': {
      const limit = Math.min(Math.max(Number(a.limit) || 60, 1), 500);
      let rows = catalog(db);
      if (a.kategori) rows = rows.filter((r) => r.kategori.toLowerCase() === String(a.kategori).toLowerCase());
      if (a.q) {
        const q = String(a.q).toLowerCase();
        rows = rows.filter((r) => (r.namn + ' ' + r.sokord.join(' ')).toLowerCase().includes(q));
      }
      return ok({ antal: rows.length, symboler: rows.slice(0, limit) });
    }

    case 'library_stats': {
      const rows = db.prepare('select kategori, count(*) as n from bilder group by kategori order by n desc').all();
      const total = db.prepare('select count(*) as n from bilder').get().n;
      return ok({ total, per_kategori: rows, forslag: db.prepare("select count(*) as n from forslag where status='pending'").get().n, bidrag: db.prepare("select count(*) as n from bidrag where status='pending'").get().n });
    }

    case 'propose_symbol': {
      const id = String(a.id || '').trim().toLowerCase();
      if (!slug(id)) return bad({ ok: false, fel: 'id måste vara en slug med små bokstäver och understreck, 2–60 tecken.' });
      if (!a.namn || !a.kategori || !a.subject) return bad({ ok: false, fel: 'namn, kategori och subject krävs.' });
      const finns = db.prepare('select id from bilder where id = ?').get(id);
      if (finns) return bad({ ok: false, fel: `Bilden "${id}" finns redan i biblioteket – använd list_symbols.`, id });
      db.prepare('insert or replace into forslag (id, namn, kategori, sokord, subject, motivering) values (?, ?, ?, ?, ?, ?)')
        .run(id, String(a.namn).slice(0, 120), String(a.kategori).slice(0, 60), (a.sokord || []).join(' '), String(a.subject).slice(0, 800), String(a.motivering || '').slice(0, 500));
      return ok({ ok: true, id, status: 'pending', nasta_steg: 'Rita SVG:n enligt designsystemet och lämna in med submit_symbol_svg.' });
    }

    case 'submit_symbol_svg': {
      const id = String(a.id || '').trim().toLowerCase();
      if (!slug(id)) return bad({ ok: false, fel: 'id måste vara en slug med små bokstäver och understreck.' });
      const check = validateSvg(a.svg);
      if (!check.ok) return bad({ ok: false, id, ...check });
      const namn = String(a.namn || id).slice(0, 120);
      const kategori = String(a.kategori || 'Eget').slice(0, 60);
      db.prepare('insert or replace into bidrag (id, svg, namn, kategori, sokord) values (?, ?, ?, ?, ?)')
        .run(id, a.svg, namn, kategori, (a.sokord || []).join(' '));
      const iKatalog = Boolean(db.prepare('select id from bilder where id = ?').get(id));
      return ok({
        ok: true, id, status: 'pending', granskning: check,
        i_katalogen: iKatalog,
        nasta_steg: iKatalog ? 'Bidraget granskas och kan ersätta bilden i biblioteket.' : 'Ordet finns inte i katalogen – kör propose_symbol också.',
      });
    }

    case 'build_schedule': {
      const text = String(a.text || '').slice(0, 2000);
      if (!text.trim()) return bad({ ok: false, fel: 'text krävs.' });
      const c = catalog(db).map((r) => ({ id: r.id, namn: r.namn, sokord: r.sokord }));
      const s = parseSchema(text, c);
      return ok({ titel: s.titel, dagar: s.dagar, svar: s.reply });
    }

    default:
      return bad({ ok: false, fel: `Okänt verktyg: ${name}` });
  }
}

function readResource(uri, db) {
  if (uri === 'bildstod://designsystem') return { uri, mimeType: 'application/json', text: JSON.stringify({ designsystem: DESIGN, stilmall: STYLE_PROMPT }, null, 2) };
  if (uri === 'bildstod://katalog') return { uri, mimeType: 'application/json', text: JSON.stringify(catalog(db), null, 2) };
  if (uri === 'bildstod://skill') return { uri, mimeType: 'text/markdown', text: SKILL_MD };
  if (uri === 'bildstod://licens') return { uri, mimeType: 'text/markdown', text: LICENS_MD };
  return null;
}

// Returns a JSON-RPC result object, or null when the message is a notification.
export async function handleMcp(msg, db, library) {
  const { id, method, params } = msg || {};
  const reply = (result) => (id === undefined || id === null ? null : { jsonrpc: '2.0', id, result });
  switch (method) {
    case 'initialize':
      return reply({
        protocolVersion: params?.protocolVersion || '2025-06-18',
        capabilities: { tools: {}, resources: {}, prompts: {} },
        serverInfo: { name: 'bildstod', version: '1.1.0' },
        instructions: BESKRIVNING + ' Behöver din app en bild eller ett uppläst ord? find_symbol("tandborste") ger bild (SVG), ljud (MP3) och licens. ' +
          'Vill du bidra med bilder: läs bildstod://skill och följ designsystemet. Verktyg: ' + TOOLS.map((t) => t.name).join(', ') + '.',
      });
    case 'ping':
      return reply({});
    case 'tools/list':
      return reply({ tools: TOOLS });
    case 'tools/call': {
      const result = await runTool(params?.name, params?.arguments, db, library);
      return reply(result);
    }
    case 'resources/list':
      return reply({ resources: RESOURCES });
    case 'resources/read': {
      const found = readResource(params?.uri, db);
      if (!found) throw { code: -32602, message: 'Okänd resurs: ' + params?.uri };
      return reply({ contents: [found] });
    }
    case 'prompts/list':
      return reply({ prompts: PROMPTS });
    case 'prompts/get': {
      const name = params?.name;
      const arg = params?.arguments || {};
      if (name === 'skapa-symbol') {
        const ord = arg.ord || 'ett ord';
        return reply({
          description: 'Rita och lämna in en ny symbol.',
          messages: [{ role: 'user', content: { type: 'text', text: `Rita bildstödssymbolen "${ord}"${arg.kategori ? ` i kategorin ${arg.kategori}` : ''}. Läs bildstod://skill, använd stilmallen ordagrant, rita en SVG på 300×300 och lämna in den med submit_symbol_svg.` } }],
        });
      }
      if (name === 'granska-bild') {
        return reply({
          description: 'Granska en bild mot designsystemet.',
          messages: [{ role: 'user', content: { type: 'text', text: `Hämta bilden "${arg.id || ''}" från katalogen och granska den mot bildstod://designsystem: kontur, palett, en motiv, luft, inga skuggor eller text. Föreslå konkreta rättelser.` } }],
        });
      }
      throw { code: -32602, message: 'Okänd prompt: ' + name };
    }
    default:
      throw { code: -32601, message: 'Method not found: ' + method };
  }
}
