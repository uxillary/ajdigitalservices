import { sendBrief } from '../../brief.mjs';

export async function onRequest({request,env}) {
  const origin = request.headers.get('Origin');
  const code = request.method!=='POST' ? 405 :
    origin && origin!==new URL(request.url).origin ? 403 : await sendBrief(request,env);
  return Response.json({accepted:code===202},{
    status:code, headers:{'Cache-Control':'no-store'}
  });
}
