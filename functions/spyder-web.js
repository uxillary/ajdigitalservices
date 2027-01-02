import { deliveryEnabled } from '../brief.mjs';

// Pages serves spyder-web.html at the canonical /spyder-web route.
export async function onRequestGet({env,next}) {
  const page = await next();
  if (!page.ok || !deliveryEnabled(env)) return page;
  const result = new HTMLRewriter().on('form#options',{
    element(form) {
      form.setAttribute('data-delivery','direct');
      form.setAttribute('data-sitekey',env.SPYDER_TURNSTILE_SITE);
    }
  }).transform(page);
  result.headers.set('Cache-Control','no-store');
  return result;
}
