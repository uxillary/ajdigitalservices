import { formatBrief } from './brief-email.mjs';
import { customerCopy, designSummary } from './customer-copy.mjs';

const address = /^[a-z0-9_+.%'-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
export function deliveryEnabled(env) {
  return !!env.RESEND_API_KEY?.trim() && address.test(env.SPYDER_FROM || '') &&
    /^[\w-]+$/.test(env.SPYDER_TURNSTILE_SITE || '') && !!env.SPYDER_TURNSTILE_SECRET?.trim();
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

// Only accept a bounded canvas JPEG. Discard metadata, reject extra data after
// the scan, and supply all MIME fields here. The customer's original uploads
// never go through this path.
function readPreview(content) {
  if (content==null) return null;
  if (typeof content!=='string' || content.length<1024 || content.length>800000 ||
      content.length%4 || /[^a-zA-Z0-9+/=]/.test(content)) throw new Error();
  const bytes = atob(content);
  const byte = i=>bytes.charCodeAt(i);
  const word = i=>byte(i)*256+byte(i+1);
  if (word(0)!==0xffd8 || word(bytes.length-2)!==0xffd9) throw new Error();
  const parts = [bytes.slice(0,2)];
  let width, quantization, huffman;
  for (let i=2; i<bytes.length-4 && parts.length<40;) {
    const marker = word(i);
    const length = word(i+2);
    const end = i+2+length;
    if (length<2 || end>bytes.length-2) throw new Error();
    if (marker===0xffc0) {
      if (width || length!==17 || byte(i+4)!==8 || byte(i+9)!==3) throw new Error();
      const height = word(i+5);
      width = word(i+7);
      if (!(width===1200 && height>=600 && height<=840 ||
            width===600 && height>=966 && height<=1260)) throw new Error();
    } else if (marker===0xffdb) quantization = true;
    else if (marker===0xffc4) huffman = true;
    else if (marker===0xffda) {
      if (!width || !quantization || !huffman || length!==12 || end>=bytes.length-2) throw new Error();
      for (let j=end; j<bytes.length-2; j++) {
        if (byte(j)===255 && byte(++j)!==0) throw new Error();
      }
      parts.push(bytes.slice(i));
      return {width,attachment:{filename:'spyder-web-preview.jpg',
        content_type:'image/jpeg',content:btoa(parts.join(''))}};
    } else if (marker>=0xffe0 && marker<=0xffef || marker===0xfffe) {
      i = end;
      continue;
    } else throw new Error();
    parts.push(bytes.slice(i,end));
    i = end;
  }
  throw new Error();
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

async function checkVisitor(request,env,hostname,ip) {
  const token = request.headers.get('X-Spyder-Token');
  if (!token || token.length>2048) return 403;
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST', redirect:'manual', signal:AbortSignal.timeout(8000),
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({secret:env.SPYDER_TURNSTILE_SECRET.trim(),response:token,remoteip:ip || undefined})
    });
    if (!response.ok) return 503;
    const result = await response.json();
    return result.success===true && result.hostname===hostname && result.action==='spyder_brief' ? 200 : 403;
  } catch { return 503; }
}

export async function sendBrief(request,env,hostname,ip) {
  const result = await processBrief(request,env,hostname,ip);
  return typeof result==='number' ? {status:result,body:{accepted:false}} :
    {status:202,body:{accepted:true,...result}};
}

async function processBrief(request,env,hostname,ip) {
  if (!deliveryEnabled(env)) return 503;
  const site = request.headers.get('sec-fetch-site');
  if (site && site!=='same-origin') return 403;
  if (request.headers.get('content-type')!=='application/json') return 415;
  if (Number(request.headers.get('content-length'))>maxBody) return 413;
  // Local backstop per Node process or Pages isolate.
  const now = Date.now();
  while (attempts.length && attempts[0].time<now-600000) attempts.shift();
  const limited = ()=>attempts.length>=20 ||
    (ip && attempts.filter(entry=>entry.ip===ip).length>=4);
  if (active>=2 || limited()) return 429;
  // Validate before reading any images. A single-use token never enters the email or retry key.
  const check = await checkVisitor(request,env,hostname,ip);
  if (check!==200) return check;
  if (active>=2 || limited()) return 429;
  active++;
  try {
    let message,choices,preview;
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
      const input = JSON.parse(raw+decoder.decode());
      message = parseBrief(input,env.SPYDER_FROM);
      choices = input.choices;
      // A browser with an unsupported JPEG encoder must not lose the enquiry.
      try { preview = readPreview(input.screenshot); } catch { preview = null; }
    } catch { return 400; }
    // Give each message a distinct, address-shaped MIME Content-ID. Retries
    // reuse the same IDs and payloads so an uncertain send cannot cause duplicates.
    if (preview) message.attachments.push(preview.attachment);
    const hash = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(message)));
    const key = Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
    const cid = role=>'preview.'+role+'.'+key.slice(0,32)+'@ajdigitalservices.co.uk';
    if (preview) preview.attachment.content_id = cid('aj');
    let summary;
    if (choices) {
      try { summary = designSummary(choices,message); }
      catch { console.error('Spyder copy unavailable'); }
    }
    message.html = formatBrief(message,summary,preview,true);
    const body = JSON.stringify(message);
    if (limited()) return 429;
    attempts.push({time:Date.now(),ip});
    const status = await deliver(body,env,'spyder/'+key,25000);
    if (status!==202) return status;
    // An older tab may have sent just the original brief. Never retry a successful
    // enquiry because the separate customer email is unavailable.
    if (!summary) return {copyAccepted:false};
    try {
      const copy = customerCopy(summary,message);
      const customerPreview = preview && {width:preview.width,attachment:{...preview.attachment,content_id:cid('customer')}};
      if (customerPreview) copy.attachments = [customerPreview.attachment];
      copy.html = formatBrief(copy,summary,customerPreview);
      const sent = await deliver(JSON.stringify(copy),env,'spyder-copy/'+key,8000);
      return {copyAccepted:sent===202,previewIncluded:!!preview};
    } catch {
      console.error('Spyder copy unavailable');
      return {copyAccepted:false};
    }
  } catch { return 502; }
  finally { active--; }
}

async function deliver(body,env,key,timeout) {
  try {
    const result = await fetch('https://api.resend.com/emails',{
      method:'POST', redirect:'manual', signal:AbortSignal.timeout(timeout),
      headers:{
        Authorization:'Bearer '+env.RESEND_API_KEY.trim(),
        'User-Agent':'SpyderWeb/1.0 (AJ Digital Services)',
        'Content-Type':'application/json', 'Idempotency-Key':key
      },
      body
    });
    if (!result.ok) {
      // Log only the status and a recognised provider error, never keys or customer data.
      const error = await result.json().catch(()=>null);
      const known = ['invalid_api_key','restricted_api_key','validation_error','invalid_from_address',
        'missing_required_field','invalid_attachment','application_error','rate_limit_exceeded','access_denied'];
      const reason = ['api key','authorization','attachment','from','subject','reply_to','email address','idempotency','domain','json']
        .find(field=>error?.message?.toLowerCase().includes(field));
      console.error('Spyder delivery',result.status,known.includes(error?.name) ? error.name : 'provider rejection',reason || 'other');
      return result.status===429 ? 429 : 502;
    }
    return (await result.json()).id ? 202 : 502;
  } catch (error) {
    console.error('Spyder delivery',error?.name==='TimeoutError' ? 'timeout' : 'request failed');
    return 502;
  }
}
