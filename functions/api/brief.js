import { sendBrief } from '../../brief.mjs';

export async function onRequest({request,env}) {
  const origin = request.headers.get('Origin');
  const url = new URL(request.url);
  const error = request.method!=='POST' ? 405 : origin && origin!==url.origin ? 403 : 0;
  const {status,body} = error ? {status:error,body:{accepted:false}} :
    await sendBrief(request,env,url.hostname,request.headers.get('CF-Connecting-IP'));
  return Response.json(body,{
    status, headers:{'Cache-Control':'no-store'}
  });
}
