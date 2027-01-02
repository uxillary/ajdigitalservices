// Keep the production host consistent without redirecting branch previews or API requests.
export function onRequest({request,next}) {
  const url = new URL(request.url);
  if (['GET','HEAD'].includes(request.method) && !url.pathname.startsWith('/api/') &&
      ['www.ajdigitalservices.co.uk','ajdigitalservices.pages.dev'].includes(url.hostname)) {
    url.hostname = 'ajdigitalservices.co.uk';
    url.protocol = 'https:';
    return Response.redirect(url.href,301);
  }
  return next();
}
