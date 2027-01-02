import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { helpPages, enquiryOptions } from './help.mjs';
import { searchBoth, validLabel } from './registrar.mjs';
import { deliveryEnabled, sendBrief } from './brief.mjs';

const generated = new Map([...helpPages, ['enquiry-options.js', 'const enquiryOptions = '+JSON.stringify(enquiryOptions)+';']]);
const files = new Map([
  ['enquiry-options.js', 'text/javascript'],
  ['favicon.ico', 'image/x-icon'],
  ['assets/email-signature.png', 'image/png'],
  ['assets/aj-logo.png', 'image/png'], ['assets/aj-share.jpg', 'image/jpeg'],
  ['assets/compare-wide.webp', 'image/webp'], ['assets/compare-phone.webp', 'image/webp'],
  ['assets/type-wide.webp', 'image/webp'], ['assets/type-phone.webp', 'image/webp'],
  ['assets/seo-wide.webp', 'image/webp'], ['assets/seo-phone.webp', 'image/webp'],
  ['help.css', 'text/css'], ['help.js', 'text/javascript'],
  ...Array.from(helpPages.keys(), path => [path, 'text/html']),
  ['spyder-design.js', 'text/javascript'], ['spyder-page.js', 'text/javascript'], ['spyder-page.css', 'text/css'],
  ['home.css', 'text/css'], ['services.css', 'text/css'],
  ['tech-support-fife.html', 'text/html'], ['web-design-fife.html', 'text/html'], ['business-email.html', 'text/html'],
  ['404.html', 'text/html'], ['robots.txt', 'text/plain'], ['sitemap.xml', 'application/xml'],
  ['assets/coast.svg', 'image/svg+xml'], ['assets/help.svg', 'image/svg+xml'], ['assets/house.svg', 'image/svg+xml'],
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
  ['assets/aj-laptop-560.webp', 'image/webp'], ['assets/aj-laptop-1040.webp', 'image/webp'],
  ['assets/domain-globe-560.webp', 'image/webp'], ['assets/domain-globe-1040.webp', 'image/webp'],
  ['assets/example-trade.webp', 'image/webp'], ['assets/example-cafe.webp', 'image/webp'], ['assets/example-garden.webp', 'image/webp']
]);
// The same classic script is a CommonJS module for the server-side quote.
const source = path => new URL(path === 'spyder-design.js' ? 'spyder-design.cjs' : path, import.meta.url);
const dist = new URL('./dist/', import.meta.url);
const preview = process.argv.includes('--preview');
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
    const headers = new Headers(request.headers);
    const {status,body} = await sendBrief({headers,body:Readable.toWeb(request)},process.env,headers.get('host')?.split(':')[0]);
    return end(status, JSON.stringify(body));
  }
  if (!['GET','HEAD'].includes(request.method)) return end(405);
  // Owner view is available on loopback only. It is deliberately outside dist.
  if (url.pathname === '/insights' && request.socket.localAddress === '127.0.0.1' &&
      request.socket.remoteAddress === '127.0.0.1' && request.headers.host === '127.0.0.1:'+request.socket.localPort) {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.setHeader('X-Robots-Tag', 'noindex');
    try { return end(200, await readFile(source('insights.html'))); }
    catch { return end(404); }
  }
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
  if (files.has(path + '.html')) path += '.html';
  if (!files.has(path)) path = '404.html';
  try {
    const file = !preview && generated.has(path) ? generated.get(path)
      : await readFile(preview ? new URL(path, dist) : source(path));
    const type = files.get(path);
    response.setHeader('Content-Type', type.startsWith('text/') ? type + '; charset=utf-8' : type);
    if (path === '404.html') return end(404,file);
    if (path === 'spyder-web.html') {
      response.setHeader('Cache-Control','no-store');
      if (deliveryEnabled(process.env)) return end(200, file.toString().replace('<form id="options">',
        '<form id="options" data-delivery="direct" data-sitekey="'+process.env.SPYDER_TURNSTILE_SITE+'">'));
    }
    end(200, file);
  } catch { end(404); }
});
if (process.argv.includes('--build')) {
  // Only publish the same files that the local server allows visitors to read.
  await rm(dist, { recursive: true, force: true });
  await mkdir(new URL('assets/', dist), { recursive: true });
  await mkdir(new URL('help/', dist), { recursive: true });
  for (const path of files.keys()) {
    if (generated.has(path)) await writeFile(new URL(path, dist), generated.get(path));
    else await copyFile(source(path), new URL(path, dist));
  }
  await copyFile(source('_routes.json'), new URL('_routes.json', dist));
  console.log(`Built ${files.size} public files in dist/`);
} else {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 8787);
  server.listen(port, host, () => console.log(`AJ Digital Services running at http://${host}:${port}/`));
}
