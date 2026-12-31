import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { copyFile, mkdir, readFile, rm } from 'node:fs/promises';
import { searchBoth, validLabel } from './registrar.mjs';
import { deliveryEnabled, sendBrief } from './brief.mjs';

const files = new Map([
  ['spyder-web.html', 'text/html'], ['spyder-web.css', 'text/css'], ['spyder-web.js', 'text/javascript'],
  ['assets/spyder.svg', 'image/svg+xml'], ['assets/ridge.webp', 'image/webp'], ['assets/forma.webp', 'image/webp'],
  ['assets/motor.webp', 'image/webp'], ['assets/garden.webp', 'image/webp'],
  ['assets/trade.webp', 'image/webp'], ['assets/cafe.webp', 'image/webp'],
  ['assets/beauty.webp', 'image/webp'], ['assets/fitness.webp', 'image/webp'], ['assets/office.webp', 'image/webp'],
  ['index.html', 'text/html'], ['domains.html', 'text/html'],
  ['styles.css', 'text/css'], ['domains.css', 'text/css'],
  ['site.js', 'text/javascript'], ['domains.js', 'text/javascript'],
  ['assets/aj.svg', 'image/svg+xml'], ['assets/dm-sans.woff2', 'font/woff2'],
  ['assets/dm-sans-LICENSE.txt', 'text/plain'],
  ['assets/aj-laptop.png', 'image/png'], ['assets/domain-globe.png', 'image/png']
]);
const dist = new URL('./dist/', import.meta.url);
const root = process.argv.includes('--preview') ? dist : import.meta.url;
let nextLookup = 0;
const server = createServer(async (request, response) => {
  const end = (code, payload = '') => { response.statusCode = code; response.end(payload); };
  let url;
  try {
    url = new URL(request.url, 'http://localhost');
  } catch { return end(400); }
  if (request.method === 'POST' && url.pathname === '/api/brief') {
    response.setHeader('Cache-Control','no-store');
    response.setHeader('Content-Type','application/json');
    const code = await sendBrief({headers:new Headers(request.headers),body:Readable.toWeb(request)},process.env);
    return end(code, JSON.stringify({accepted:code===202}));
  }
  if (request.method !== 'GET') return end(405);
  if (url.pathname === '/api/domains') {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('Content-Type', 'application/json');
    const token = process.env.DOMAIN_SEARCH_TOKEN;
    if (token && request.headers.authorization !== 'Bearer ' + token) return end(403);
    const label = url.searchParams.get('label');
    if (!validLabel(label)) return end(400);
    // Sandbox data must never be presented as a real availability result.
    if (process.env.DNA_ENV !== 'live' || !process.env.DNA_API_KEY || !process.env.DNA_RESELLER_ID) {
      return end(200, JSON.stringify({ source: 'dns' }));
    }
    if (Date.now() < nextLookup) return end(429);
    nextLookup = Date.now() + 510;
    try {
      const states = await searchBoth(label);
      return end(200, JSON.stringify({ source: 'registrar', states }));
    } catch { return end(503); }
  }
  let path = url.pathname.slice(1) || 'index.html';
  if (path === 'spyder-web' || path === 'domains') path += '.html';
  if (!files.has(path)) return end(404);
  try {
    const file = await readFile(new URL(path, root));
    response.setHeader('Content-Type', files.get(path));
    if (path === 'spyder-web.html') {
      response.setHeader('Cache-Control','no-store');
      if (deliveryEnabled(process.env)) return end(200, file.toString().replace('<form id="options">','<form id="options" data-delivery="direct">'));
    }
    end(200, file);
  } catch { end(404); }
});
if (process.argv.includes('--build')) {
  // Only publish the same files that the local server allows visitors to read.
  await rm(dist, { recursive: true, force: true });
  await mkdir(new URL('assets/', dist), { recursive: true });
  for (const path of files.keys()) {
    await copyFile(new URL(path, import.meta.url), new URL(path, dist));
  }
  console.log(`Built ${files.size} public files in dist/`);
} else {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 8787);
  server.listen(port, host, () => console.log(`AJ Digital Services running at http://${host}:${port}/`));
}
