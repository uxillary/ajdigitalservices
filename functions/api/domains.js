import { validLabel } from '../../registrar.mjs';

// Only the fixed-IP server holds the reseller credentials.
export async function onRequest({ request, env }) {
  const reply = (status, body = { source: 'dns' }) =>
    Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
  if (request.method !== 'GET') return reply(405);
  const label = new URL(request.url).searchParams.get('label');
  if (!validLabel(label)) return reply(400);
  if (!env.DOMAIN_SEARCH_ORIGIN || !env.DOMAIN_SEARCH_TOKEN) return reply(200);

  try {
    const target = new URL('/api/domains', env.DOMAIN_SEARCH_ORIGIN);
    if (target.protocol !== 'https:' || target.origin === new URL(request.url).origin) return reply(503);
    target.searchParams.set('label', label);
    const response = await fetch(target, {
      headers: { Authorization: 'Bearer ' + env.DOMAIN_SEARCH_TOKEN },
      redirect: 'error',
      signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) return reply(response.status === 429 ? 429 : 503);
    const data = await response.json();
    if (data.source !== 'registrar') return reply(200);

    const states = {};
    for (const name of [label + '.co.uk', label + '.com']) {
      const state = data.states?.[name];
      states[name] = ['available', 'taken', 'review'].includes(state) ? state : 'unknown';
    }
    return reply(200, { source: 'registrar', states });
  } catch {
    return reply(503);
  }
}
