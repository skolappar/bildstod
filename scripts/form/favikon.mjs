// node scripts/form/favikon.mjs – Kotten as the site's icon (public/favicon.svg); then run scripts/ikoner.mjs.
import { writeFileSync } from 'node:fs'; import { huvud, KOTTEN, svg } from './kit.mjs';
const kotte = huvud(150, 174, KOTTEN, 'glad', { s: 1.12 });
writeFileSync(new URL('../../public/favicon.svg', import.meta.url), svg(`<rect width="300" height="300" rx="66" fill="#ffc53d"/>${kotte}`));
