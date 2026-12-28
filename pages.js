// The pages as the server sends them: the built index.html with this address' own title, description,
// canonical address, share image and structured data, and the screen itself drawn in the HTML.
// The app takes over in the browser. What each page says is in src/lib/sidor.js.
import { ARTIKLAR } from './src/lib/artiklar.js';
import { FRAGOR } from './src/lib/fragor.js';
import { ATTRIBUTION, LICENS, SITE_NAMN } from './src/lib/licens.js';
import { MALLAR } from './src/lib/mallar.js';
import { allaVagar, sidinfo, stig } from './src/lib/sidor.js';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Replacements are functions: a "$" in a text must stay a "$".
const setTag = (html, pattern, tag) => (pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', () => `  ${tag}\n</head>`));
const meta = (html, attr, key, value) => setTag(html, new RegExp(`<meta\\s+${attr}="${key}"[^>]*>`), `<meta ${attr}="${key}" content="${esc(value)}" />`);

export function skrivSida(shell, info, innehall) {
  let html = shell.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(info.titel)}</title>`);
  html = meta(html, 'name', 'description', info.beskrivning);
  html = meta(html, 'name', 'robots', info.index ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow');
  html = info.status === 404 ? html.replace(/\s*<link\s+rel="canonical"[^>]*>/, '') : setTag(html, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(info.url)}" />`);
  for (const [k, v] of [['og:type', info.typ], ['og:site_name', SITE_NAMN], ['og:title', info.namn], ['og:description', info.beskrivning], ['og:url', info.url], ['og:image', info.bild], ['og:image:alt', info.bildText]]) html = meta(html, 'property', k, v);
  if (info.ljud) html = meta(html, 'property', 'og:audio', info.ljud);
  for (const [k, v] of [['twitter:card', info.bred ? 'summary_large_image' : 'summary'], ['twitter:title', info.namn], ['twitter:description', info.beskrivning], ['twitter:image', info.bild], ['twitter:image:alt', info.bildText]]) html = meta(html, 'name', k, v);
  const data = info.data.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': info.data }).replace(/</g, '\\u003c')}</script>` : '';
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => data);
  return html.replace('<div id="root"></div>', () => `<div id="root">${innehall}</div>`);
}

// Every page, and for pictures the picture itself, so image search finds it too.
export function sitemap(site, katalog, png) {
  const rad = (v) => {
    const info = sidinfo(v, { site, katalog, png });
    const bild = v.view === 'bild' || v.view === 'mall' ? `<image:image><image:loc>${esc(info.bild)}</image:loc></image:image>` : '';
    return `  <url><loc>${esc(`${site}/${stig(v)}`)}</loc>${bild}</url>`;
  };
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + allaVagar(katalog).map(rad).join('\n') + '\n</urlset>\n';
}

// A share image of a strip: its pictures on cards. No words – the server has no fonts, and the
// link shows the title beside it. bild(id) gives the picture's SVG.
export async function remsaSvg(m, bild) {
  const ids = m.s.slice(0, 8).map(([id]) => id), n = ids.length;
  const kol = n <= 3 ? n : Math.ceil(n / 2), rader = Math.ceil(n / kol);
  const kort = Math.min((1200 - 100 - (kol - 1) * 24) / kol, (630 - 100 - (rader - 1) * 24) / rader);
  const y0 = (630 - rader * kort - (rader - 1) * 24) / 2;
  let ut = '';
  for (const [i, id] of ids.entries()) {
    const r = Math.floor(i / kol), iRad = r === rader - 1 ? n - r * kol : kol;
    const x = (1200 - iRad * kort - (iRad - 1) * 24) / 2 + (i % kol) * (kort + 24), y = y0 + r * (kort + 24);
    const svg = await bild(id);
    ut += `<rect x="${x}" y="${y}" width="${kort}" height="${kort}" rx="22" fill="#fff" stroke="#3a2418" stroke-width="6"/><image x="${x + 14}" y="${y + 14}" width="${kort - 28}" height="${kort - 28}" href="data:image/svg+xml;base64,${Buffer.from(svg || '').toString('base64')}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#ffc53d"/>${ut}</svg>`;
}

// What an AI assistant needs to know to answer about the site and to use it, made from the same
// texts as the pages (https://llmstxt.org).
export function llmsTxt(site, katalog) {
  const n = katalog.size;
  return `# ${SITE_NAMN}

> Gratis svenskt bildstöd för hem, förskola och skola. Skriv på vanlig svenska vad som ska hända och få ett bildschema med en bild per steg. Skriv ut det, visa det för barnet på skärmen med timer, eller dela en länk. Inget konto. ${n} bilder (CC0), alla med ordet uppläst på svenska.

## Gör och använd

- [Gör ett bildschema av en text](${site}/remsa)
- [Prata med Kotten](${site}/kotten): barnet berättar högt vad som ska hända, Kotten ställer en fråga i taget och remsan växer fram
- [Pratkarta](${site}/prata): barnet trycker på bilder (jag, vill, juice) och hör meningen ”Jag vill ha juice”. 12 eller 24 rutor per sida, egna ord, går att skriva ut
- [Barnets egen figur](${site}/figur): välj hud, hår, tröja, glasögon, hörapparat och rullstol, så är barnet självt med på bilderna. Figuren ritas och sparas i webbläsaren
- [Färdiga bildscheman att skriva ut](${site}/bildschema): ${MALLAR.length} stycken
- [Bildbibliotek](${site}/bibliotek): alla bilder, sökbara och per kategori. Varje bild har en egen sida, till exempel ${site}/bild/tandborste
- [Spel med bilderna](${site}/spel)

## Färdiga bildscheman och tavlor

${MALLAR.map((m) => `- [${m.titel}](${site}/bildschema/${m.id}): ${m.s.map(([, t]) => t).join(', ')}`).join('\n')}

## Guide

${ARTIKLAR.map((a) => `- [${a.titel}](${site}/guide/${a.id}): ${a.svar}`).join('\n')}

## Vanliga frågor

${FRAGOR.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## För appar och agenter

Öppet, utan nyckel, med \`Access-Control-Allow-Origin: *\`.

- \`GET ${site}/api/sok?q=tandborste\`: de bästa träffarna för ett svenskt ord, med \`svg_url\`, \`mp3_url\`, \`page_url\` och licens
- \`GET ${site}/api/bild/<id>\`: en bild med adresser och relaterade bilder
- \`GET ${site}/api/bildscheman\`: alla färdiga bildscheman med bild-id och text
- \`GET ${site}/bilder/<id>.svg\`, \`/bilder/png/<id>.png\` och \`/ljud/<id>.mp3\`: filerna, på fasta adresser
- \`GET ${site}/bilder/manifest.json\`: hela biblioteket
- \`POST ${site}/mcp\`: MCP-server (\`GET /mcp\` ger handboken). \`find_symbol\`, \`get_symbol\`, \`list_symbols\`, \`list_schedules\`, \`build_schedule\` (text blir ett bildschema och en länk att visa), \`library_stats\`, \`get_design_system\`, \`propose_symbol\`, \`submit_symbol_svg\`

## Licens

- Bilderna: ${LICENS.bild.licens}. ${LICENS.bild.villkor}
- Ljudet: ${LICENS.ljud.licens}. ${LICENS.ljud.villkor}
- Koden: ${LICENS.kod.licens}.
- Rad att visa: ”${ATTRIBUTION}”

Systersajt till [Skolappar](https://www.skolappar.org/).
`;
}
