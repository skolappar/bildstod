// node scripts/form/ark.mjs FILE [out.png] [id id …] – draws the pictures of one file on a sheet, with their names, small ones too.
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path'; import * as K from './kit.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const [fil, ut = 'ark.png', ...bara] = process.argv.slice(2);
const { B } = await import(pathToFileURL(resolve(fil))), id = Object.keys(B).filter((k) => !bara.length || bara.includes(k));
const rita = (k) => K.svg(typeof B[k] === 'function' ? B[k](B[k].p || Object.values(K.BARN)[id.indexOf(k) % 5]) : B[k]);
const html = `<meta charset="utf8"><style>*{box-sizing:border-box}body{margin:0;padding:12px;width:1300px;background:#f3efe4;font:600 17px system-ui;display:grid;grid-template-columns:repeat(${Math.min(5, Math.max(3, id.length))},1fr);gap:10px}div{background:#fff;border-radius:12px;position:relative;text-align:center;padding:4px}div>svg:first-child{width:100%;display:block}span svg{width:32px;height:32px;position:absolute;right:4px;bottom:2px}</style>` + id.map((k) => `<div>${rita(k)}${k}<span>${rita(k)}</span></div>`).join('');
const b = await chromium.launch(), s = await b.newPage({ viewport: { width: 1300, height: 600 } });
await s.setContent(html); await s.screenshot({ path: ut, fullPage: true }); await b.close(); console.log(id.length, 'bilder ->', ut);
