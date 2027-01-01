// Génère une page HTML complète pour chaque adresse du site, plus sitemap.xml, robots.txt et 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { render, meta, routes } from '../dist-ssr/entry-server.js';

const DIST = path.resolve('dist');
const SITE = (process.env.VITE_SITE_URL || 'https://developperhub.vercel.app').replace(/\/$/, '');
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page(p, { status } = {}) {
  const m = meta(p);
  const url = SITE + (p === '/' ? '/' : p);
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    status === 404 ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="DEVHUB">`,
    `<meta property="og:locale" content="fr_MA">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE}/og.png">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join('\n    ');
  return template
    .replace(/\s*<meta (?:name="description"|property="og:[a-z:]+"|name="twitter:card")[^>]*>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace(/<div id="root">[\s\S]*?<\/div>\s*<\/div>|<div id="root"><\/div>/, `<div id="root">${render(p)}</div>`);
}

const all = routes();
for (const p of all) {
  const file = p === '/' ? path.join(DIST, 'index.html') : path.join(DIST, p, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(p));
}
fs.writeFileSync(path.join(DIST, '404.html'), page('/page-introuvable', { status: 404 }));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(DIST, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  all.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod>${p === '/' ? '<priority>1.0</priority>' : ''}</url>`).join('\n') +
  '\n</urlset>\n');
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log(`Pré-rendu : ${all.length} pages + 404.html, sitemap.xml, robots.txt`);
