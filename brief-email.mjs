// Table layout and inline styles keep the brief readable without a stylesheet.
const ink = '#101d38', grey = '#50607a', blue = '#184afa', border = '#e1e7f1';
const font = 'font-family:Arial,Helvetica,sans-serif';
const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const multiline = s=>escape(s).replace(/\r?\n/g,'<br>');
const table = (rows,style='')=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-spacing:0;table-layout:fixed;${style}">${rows}</table>`;
const row = cells=>'<tr>'+cells+'</tr>';
const cell = (content,style='')=>`<td style="${font};color:${ink};font-size:15px;line-height:22px;overflow-wrap:anywhere;${style}">${content}</td>`;
const section = (label,content)=>`<h2 style="font-size:19px;line-height:25px;letter-spacing:-.5px;margin:26px 0 10px">${label}</h2>${content}`;
const small = `font-size:13px;line-height:20px;color:${grey}`;
const inset = 'padding:0 6%';

function details(items,prices=false) {
  return table(items.map(([label,value])=>{
    const rule = 'padding:10px 0;vertical-align:top;border-bottom:1px solid '+border+';';
    const text = label==='Palette' ? escape(value).replaceAll(' · ','<br>').replace(/#[\da-f]{6}/gi,hex=>
      `<span style="white-space:nowrap"><span style="background:${hex};color:${hex};border-radius:4px">&nbsp;&nbsp;&nbsp;</span>&nbsp;${hex}</span>`) : multiline(value);
    return row(cell(escape(label),rule+(prices?'width:60%':'width:31%;color:'+grey))+
      cell(text,rule+(prices?'font-weight:bold;text-align:right':'padding-left:12px;font-weight:600')));
  }).join(''));
}

// The owner's free text is never passed to the customer template. Group the
// plain-text draft by its existing headings, preserving multi-line notes.
function privateDetails(text,hasSummary) {
  const groups = text.split(/\r\n\r\n(?=(?:Business|Logo & photos|Style|Layout|Features|Project|Attachments|(?:First-year estimate|Estimated total) – [^\r\n]+)\r\n)/);
  if (groups.length<2 || !groups[0].endsWith('Could I get a free quote from Spyder Web?')) return section('Project details',multiline(text));
  const uploads = groups.find(group=>group.startsWith('Attachments\r\n'));
  const photos = groups.find(group=>group.startsWith('Logo & photos\r\n'));
  const homepage = photos?.split('\r\n').find(line=>line.startsWith('Homepage photo: '))?.slice(16);
  const sections = groups.slice(1).map(group=>{
    const [heading,...lines] = group.split('\r\n');
    if (hasSummary && /^(Style|Layout|Features|First-year estimate – .+|Estimated total – .+)$/.test(heading)) return '';
    const title = {'Business':'Business &amp; branding','Project':'Project notes','Logo & photos':'Selected images'}[heading];
    if (heading==='Logo & photos' && uploads) return '';
    if (heading==='Attachments') {
      const files = lines.filter(Boolean).map(line=>{
        const [name,...parts] = line.split(' — ');
        const original = parts.join(' — ');
        const label = original && (original===homepage || original===homepage+' (preview copy)')
          ? 'Homepage photo' : name.startsWith('logo.') ? 'Logo' : 'Photo';
        return [label,original || name];
      });
      return section('Customer files',details(files));
    }
    if (heading==='Project' && hasSummary) {
      if (['New website','Redesign an existing site'].includes(lines[0])) lines.shift();
      if (lines[0]?.startsWith('Goal: ')) lines.shift();
      if (!lines.join('').trim()) return '';
    }
    return section(title || escape(heading),`<div style="line-height:24px;color:${grey}">${multiline(lines.join('\n'))}</div>`);
  });
  return sections.join('');
}

function previewBlock(preview) {
  if (!preview) return '';
  const width = preview.width===600 ? 320 : 560;
  const mode = preview.width===600 ? 'Mobile' : 'Desktop';
  const image = `<img src="cid:${preview.attachment.content_id}" alt="${mode} website preview" width="${width}" border="0" style="display:block;width:100%;max-width:${width}px;height:auto;margin:0 auto;border:0;border-radius:12px;color:${ink};font-size:16px">`;
  return row(cell(image,`text-align:center;${inset};padding-bottom:16px`));
}

function estimateBlock({label,amount,terms,rows}) {
  const banner = table(row(
    cell(label,`width:42%;padding:17px 0 17px 5%;color:#e1eaff;font-size:14px;font-weight:bold`)+
    cell(escape(amount),'padding:17px 5% 17px 0;text-align:right;color:white;font-size:25px;line-height:29px;font-weight:bold;letter-spacing:-.7px')
  ),'background-color:#122651;border-radius:12px');
  return banner+details(rows,true)+`<p style="${small};margin:12px 0 0">${escape(terms)}</p>`;
}

export function formatBrief(message,summary,preview,owner=false) {
  const title = owner ? 'Website quote request' : 'Your website design';
  const lead = owner
    ? `Reply to <a style="color:${blue};font-weight:bold" href="mailto:${escape(message.reply_to)}">${escape(message.reply_to)}</a>`
    : 'Thanks for sharing your ideas. Adam will review your brief and confirm a final quote before work starts.';
  const masthead = table(row(
    cell(`<strong style="color:${blue};font-size:26px;font-style:italic;letter-spacing:-2px">AJ</strong>&nbsp;&nbsp;<strong style="font-size:18px;letter-spacing:-.7px">Spyder Web</strong>`,'width:58%')+
    cell(owner ? 'NEW ENQUIRY' : 'DESIGN BRIEF',`font-weight:bold;text-align:right;letter-spacing:1px;font-size:11px;color:${blue}`)
  ));
  const summaryHtml = summary ? estimateBlock(summary.estimate) : '';
  const choices = summary ? section(owner ? 'Design choices' : 'Your choices',
    details(summary.choices.filter(([label])=>!owner || label!=='Shared with Adam'))) : '';
  const privateHtml = owner ? privateDetails(message.text,!!summary) : '';
  const action = owner ? 'Reply to customer' : 'Email Adam';
  const closing = owner ? 'Use Reply to contact the customer directly.' : 'Want to change a detail? Reply to this email and tell Adam what you’d like to update.';
  const button = `<a href="mailto:${escape(message.reply_to)}" style="display:inline-block;color:white;background-color:${blue};text-decoration:none;border-radius:9px;border:1px solid ${blue};padding:11px 22px;font-weight:bold;font-size:15px">${action} &rarr;</a>`;
  const card = table(
    row(cell(masthead,`${inset};padding-top:24px;padding-bottom:21px;border-bottom:1px solid ${border}`))+
    row(cell(`<h1 style="margin:0 0 8px;font-size:28px;line-height:33px;letter-spacing:-1px">${title}</h1><p style="margin:0;color:${grey}">${lead}</p>`,`${inset};padding-top:24px;padding-bottom:21px`))+
    previewBlock(preview)+
    row(cell(summaryHtml+privateHtml+choices,`${inset};padding-bottom:26px`))+
    row(cell(`<p style="margin:0 0 14px">${closing}</p>${button}`,`${inset};padding-top:22px;padding-bottom:22px;background-color:#f4f7ff;text-align:center;border-radius:0 0 16px 16px`)),
    'background-color:white;border:1px solid '+border+';border-radius:16px'
  );
  const footer = `<p style="${small};margin:18px 0;text-align:center"><strong>AJ Digital Services</strong> &nbsp;·&nbsp; Fife, Scotland</p>`;
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head>
    <body style="margin:0;padding:0;background-color:#edf1f8">${table(row(cell(
      '<!--[if mso]><table role="presentation" width="640" align="center"><tr><td><![endif]-->'+
      '<div style="max-width:640px;margin:0 auto">'+card+footer+'</div>'+
      '<!--[if mso]></td></tr></table><![endif]-->',
      'padding:18px 2%;background-color:#edf1f8'
    )))}</body></html>`;
}
