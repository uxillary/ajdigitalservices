import design from './spyder-design.cjs';

const goals = ['Help me decide','Get enquiries','Get calls','Show my work','Share information','Direct visitors to a booking link'];
// Match the standard rates in site.js. Do not include a domain supplied by a visitor.
const domains = [
  {label:'.co.uk registration',price:14.99}, {label:'.com registration',price:19.99},
  {label:'Standard domain',price:14.99,from:true}, {label:'Other domain',unknown:true},
  {label:'Special domain',unknown:true}
];
const pounds = n=>'£'+(Number.isInteger(n) ? n : n.toFixed(2));
function pick(list,index) {
  if (!Number.isInteger(index) || index<0 || index>=list.length) throw new Error('Unknown choice');
  return list[index];
}
function selections(list,values) {
  if (!Array.isArray(values) || values.length>list.length || new Set(values).size!==values.length ||
      !values.every(value=>list.includes(value))) throw new Error('Unknown selection');
  return values;
}
function colour(hex) {
  if (typeof hex!=='string' || !/^#[a-f0-9]{6}$/i.test(hex)) throw new Error('Unknown colour');
  return hex.toUpperCase();
}

// The only image shared with the customer is the rendered preview. Keep the
// owner's private notes, filenames and separate uploads out of the summary.
export function designSummary(c,owner) {
  const project = pick(['New website','Redesign an existing site'],c.project);
  const business = c.industry===null ? 'General' : c.industry===-1 ? 'Other business' : pick(design.profiles,c.industry).type;
  const size = pick(design.pageLabels,c.size);
  const blocks = selections(design.features,c.blocks);
  const services = selections(design.extras,c.services);
  const materials = selections(['Logo','Brand colours','Photos','Written copy'],c.ready);
  const domain = domains.find(item=>item.label===c.domain);
  if (!domain || !Number.isInteger(c.tint) || c.tint<0 || c.tint>100) throw new Error('Invalid choices');
  const estimate = design.priceDesign({size:c.size,project:c.project,industry:c.industry,blocks,services,domain},pounds);
  if (estimate.amount!==c.amount || estimate.label!==c.label) throw new Error('Estimate changed');
  const logo = owner.attachments.some(file=>file.filename.startsWith('logo.'));
  const photos = owner.attachments.filter(file=>file.filename.startsWith('photo-')).length;
  const lettering = pick(design.wordmarks,c.wordmark)+' lettering';
  const palette = c.scheme===-2 ? 'Logo colours' : c.scheme===-1 ? 'Custom' : pick(design.colours,c.scheme)[0];
  const accent = colour(c.accent);
  const shades = c.scheme===-2 ? ' · Dark '+colour(c.shades[0])+' · Light '+colour(c.shades[1]) : '';
  const choices = [
    ['Project',project+' · '+business+' · '+size],
    ['Goal',pick(goals,c.goal)],
    ['Brand',logo ? (c.showName ? 'Logo with name · '+lettering : 'Logo only') : lettering+(c.symbol?' with symbol':'')],
    ['Style',pick(design.themes,c.theme).name+' · '+pick(design.surfaces,c.surface)+' background'],
    ['Palette',palette+' · '+accent+shades],
    ['Imagery',pick(design.photos,c.photo)+' photography · '+c.tint+'% colour tint'],
    ['Layout',pick(design.layouts,c.layout)+' · '+pick(design.menus,c.menu)+' navigation'],
    ['Headings',pick(design.fonts,c.font)],
    ['Buttons',pick(design.corners,c.corner)+' · '+pick(design.buttons,c.button)],
    ['Highlights',pick(design.strips,c.strip)],
    ['Sections',blocks.map(label=>design.sectionName(label,c.industry)).join(', ') || 'To discuss'],
    ['Extras',services.join(', ') || 'None']
  ];
  if (materials.length) choices.push(['Materials',materials.join(', ')]);
  if (photos && (!Number.isInteger(c.cover) || c.cover<0 || c.cover>=photos)) throw new Error('Unknown photo');
  if (logo || photos) choices.push(['Shared with Adam',[logo && 'Logo', photos &&
    photos+' photo'+(photos===1?'':'s')+' (homepage photo '+(c.cover+1)+')'
  ].filter(Boolean).join(' · ')]);
  return {choices,estimate};
}

export function customerCopy({choices,estimate},owner) {
  const title = 'Your Spyder Web design brief';
  const intro = 'Thanks for sending your ideas to AJ Digital Services. Adam will review your brief and confirm a final quote before work starts.';
  const footer = 'Reply to this email if you’d like to change anything.';
  const {label,amount,terms,rows} = estimate;
  const lines = items=>items.map(([key,value])=>key+' — '+value).join('\r\n');
  const text = [title,intro,label+' · '+amount,lines(rows),terms,'Your choices\r\n'+lines(choices),footer].join('\r\n\r\n');
  return {from:owner.from,to:[owner.reply_to],reply_to:'hello@ajdigitalservices.co.uk',subject:title+' – '+amount,text};
}
