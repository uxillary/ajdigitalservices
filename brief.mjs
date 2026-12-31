const address = /^[a-z0-9_+.%'-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
export function deliveryEnabled(env) {
  return !!env.RESEND_API_KEY?.trim() && address.test(env.SPYDER_FROM || '');
}
const maxBody = 20000000;
let active = 0;
const attempts = [];

function imageType(content) {
  // Inspect the signature without expanding each image into a second full-size buffer.
  const header = atob(content.slice(0,16));
  if (header.startsWith('\xff\xd8\xff')) return 'jpg';
  if (header.startsWith('\x89PNG\r\n\x1a\n')) return 'png';
  if (header.startsWith('RIFF') && header.slice(8,12)==='WEBP') return 'webp';
}

function parseBrief({reply,brief,files},sender) {
  if (typeof reply!=='string' || reply.length>254 || !address.test(reply) ||
      typeof brief!=='string' || !brief.trim() || brief.length>12000 ||
      !Array.isArray(files) || files.length>7) throw new Error();
  const used = new Set();
  const attachments = files.map(({name,content})=>{
    if (typeof name!=='string' || !/^(logo|photo-[1-6])\.(png|jpg|webp)$/.test(name) ||
        typeof content!=='string' || content.length<16 || content.length%4 ||
        /[^A-Za-z0-9+/=]/.test(content)) throw new Error();
    const padding = content.indexOf('=');
    if (padding!==-1 && padding<content.length-2) throw new Error();
    const [role,ext] = name.split('.');
    const tail = content.slice(-4);
    if (used.has(role) || imageType(content)!==ext || btoa(atob(tail))!==tail) throw new Error();
    used.add(role);
    // Never pass customer-supplied URLs, headers or recipient fields to the mail API.
    return {filename:name,content};
  });
  return {
    from:sender, to:['mail@adamj.link'], reply_to:reply,
    subject:'Spyder Web – website quote request',
    text:'Customer email: '+reply+'\r\n\r\n'+brief, attachments
  };
}

export async function sendBrief(request,env) {
  if (!deliveryEnabled(env)) return 503;
  const site = request.headers.get('sec-fetch-site');
  if (site && site!=='same-origin') return 403;
  if (request.headers.get('content-type')!=='application/json') return 415;
  if (Number(request.headers.get('content-length'))>maxBody) return 413;
  // Local backstop per Node process or Pages isolate.
  const now = Date.now();
  while (attempts.length && attempts[0]<now-600000) attempts.shift();
  if (active>=2 || attempts.length>=20) return 429;
  active++;
  try {
    let message;
    try {
      let size = 0;
      const reader = request.body.getReader();
      const decoder = new TextDecoder();
      let raw = '';
      while (true) {
        const {done,value} = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size>maxBody) {
          await reader.cancel();
          return 413;
        }
        raw += decoder.decode(value,{stream:true});
      }
      message = parseBrief(JSON.parse(raw+decoder.decode()),env.SPYDER_FROM);
    } catch { return 400; }
    const body = JSON.stringify(message);
    // Retrying the same brief after a timeout must not generate another email.
    const hash = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body));
    const key = Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
    attempts.push(now);
    const result = await fetch('https://api.resend.com/emails',{
      method:'POST', redirect:'manual', signal:AbortSignal.timeout(25000),
      headers:{
        Authorization:'Bearer '+env.RESEND_API_KEY.trim(),
        'Content-Type':'application/json', 'Idempotency-Key':'spyder/'+key
      },
      body
    });
    if (result.status===429) return 429;
    return result.ok && (await result.json()).id ? 202 : 502;
  } catch { return 502; }
  finally { active--; }
}
