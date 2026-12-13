// Pages the server writes itself: a picture's own page (/bild/<id>) and sitemap.xml.
// The picture page is the app's index.html with its own title, description, canonical address,
// share image and structured data, and the picture in the HTML – the app takes over in the browser.
import { ATTRIBUTION, LICENS, SITE_NAMN } from './src/lib/licens.js';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = (data) => JSON.stringify(data, null, 1).replace(/</g, '\\u003c');

// Replace one tag in <head> (or add it when the page has none).
function setTag(html, pattern, tag) {
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `  ${tag}\n</head>`);
}
const meta = (html, attr, key, value) =>
  setTag(html, new RegExp(`<meta\\s+${attr}="${key}"[^>]*>`), `<meta ${attr}="${key}" content="${esc(value)}" />`);

export function picturePage(shell, { site, symbol, id, png, related }) {
  let html = shell;
  if (!symbol) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>Bilden finns inte – ${SITE_NAMN}</title>`);
    html = meta(html, 'name', 'robots', 'noindex');
    return html.replace('<div id="root"></div>', `<div id="root"><main class="static-page"><h1>Bilden finns inte</h1><p>Det finns ingen bild med id ”${esc(id)}”. <a href="/">Till Bildstöd för alla</a></p></main></div>`);
  }
  const s = symbol;
  const ord = s.namn;
  const title = `${ord} – bildstöd med bild och ljud | ${SITE_NAMN}`;
  const description = `”${ord}” som bildstöd: en tydlig bild att visa, skriva ut eller använda i en egen app, och ordet uppläst. ` +
    `Kategori: ${s.kategori_namn}. Fri att använda i skola och hem (bilden CC0).`;
  const image = png || s.svg_url;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = meta(html, 'name', 'description', description);
  html = meta(html, 'name', 'keywords', [ord, ...s.sokord, 'bildstöd', 'bild', s.kategori_namn].join(', '));
  html = setTag(html, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(s.page_url)}">`);
  html = meta(html, 'property', 'og:type', 'article');
  html = meta(html, 'property', 'og:site_name', SITE_NAMN);
  html = meta(html, 'property', 'og:title', `${ord} – bildstöd`);
  html = meta(html, 'property', 'og:description', description);
  html = meta(html, 'property', 'og:url', s.page_url);
  html = meta(html, 'property', 'og:image', image);
  html = meta(html, 'property', 'og:image:alt', `Bild: ${ord}`);
  if (s.mp3_url) html = meta(html, 'property', 'og:audio', s.mp3_url);
  html = meta(html, 'name', 'twitter:card', 'summary');
  html = meta(html, 'name', 'twitter:title', `${ord} – bildstöd`);
  html = meta(html, 'name', 'twitter:description', description);
  html = meta(html, 'name', 'twitter:image', image);
  html = meta(html, 'name', 'twitter:image:alt', `Bild: ${ord}`);

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageObject',
        '@id': `${s.page_url}#bild`,
        name: ord,
        caption: ord,
        description: `Bildstöd för ordet ”${ord}” (${s.kategori_namn}).`,
        contentUrl: s.svg_url,
        ...(png ? { thumbnailUrl: png } : {}),
        encodingFormat: 'image/svg+xml',
        url: s.page_url,
        inLanguage: 'sv-SE',
        keywords: [ord, ...s.sokord].join(', '),
        license: LICENS.bild.url,
        acquireLicensePage: s.page_url,
        creditText: SITE_NAMN,
        creator: { '@type': 'Organization', name: SITE_NAMN, url: site + '/' },
        copyrightNotice: 'CC0 1.0 – fri att använda',
        isAccessibleForFree: true,
      },
      ...(s.mp3_url ? [{
        '@type': 'AudioObject',
        '@id': `${s.page_url}#ljud`,
        name: `${ord} – uppläst`,
        contentUrl: s.mp3_url,
        encodingFormat: 'audio/mpeg',
        inLanguage: 'sv-SE',
        license: LICENS.ljud.url,
        creditText: `${SITE_NAMN}, röst OmniVoice (k2-fsa)`,
      }] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAMN, item: site + '/' },
          { '@type': 'ListItem', position: 2, name: s.kategori_namn, item: `${site}/?kategori=${s.kategori}` },
          { '@type': 'ListItem', position: 3, name: ord, item: s.page_url },
        ],
      },
    ],
  };
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${jsonLd(data)}\n    </script>`);

  // The page's content in the HTML itself; React replaces it when the app starts.
  const body = `<main class="static-page">
      <p><a href="/">${SITE_NAMN}</a> › ${esc(s.kategori_namn)}</p>
      <h1>${esc(ord)}</h1>
      <img src="/bilder/${esc(s.id)}.svg" alt="${esc(ord)}" width="300" height="300" />
      ${s.mp3_url ? `<p><audio controls src="/ljud/${esc(s.id)}.mp3"></audio></p>` : ''}
      <p>Kategori: ${esc(s.kategori_namn)}${s.sokord.length ? ` · Sökord: ${esc(s.sokord.join(', '))}` : ''}</p>
      <p><a href="/bilder/${esc(s.id)}.svg" download>Ladda ner bilden (SVG)</a>${s.mp3_url ? ` · <a href="/ljud/${esc(s.id)}.mp3" download>Ladda ner ljudet (MP3)</a>` : ''}</p>
      <p>Bilden: ${LICENS.bild.licens} – ${esc(LICENS.bild.villkor)} Ljudet: ${LICENS.ljud.licens} – ${esc(LICENS.ljud.villkor)}</p>
      <p>${esc(ATTRIBUTION)}</p>
      ${related.length ? `<h2>Fler bilder</h2><ul>${related.map((r) => `<li><a href="/bild/${esc(r.id)}">${esc(r.namn)}</a></li>`).join('')}</ul>` : ''}
    </main>`;
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

export function sitemap(site, manifest) {
  const urls = [`${site}/`, ...manifest.map((s) => `${site}/bild/${s.id}`)];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n') + '\n</urlset>\n';
}
