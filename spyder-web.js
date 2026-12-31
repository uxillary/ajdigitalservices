const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const icon = id => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
const themes = [
  {name:'Modern', title:'Beyond the<br>ordinary.', example:0, layout:0, font:0, corner:0, palette:0, menu:0, button:0, surface:0, photo:0, strip:0},
  {name:'Minimal', title:'Forma', example:1, layout:1, font:3, corner:2, palette:4, menu:0, button:2, surface:0, photo:0, strip:2},
  {name:'Bold', title:'APEX', example:2, layout:0, font:2, corner:1, palette:2, menu:2, button:0, surface:2, photo:0, strip:1},
  {name:'Elegant', title:'Rowan<br>&amp; Fell', example:3, layout:2, font:1, corner:0, palette:1, menu:0, button:1, surface:1, photo:0, strip:0},
  {name:'Editorial', title:'Forma<br><i>Studio</i>', example:1, layout:3, font:4, corner:2, palette:4, menu:2, button:2, surface:0, photo:1, strip:2},
  {name:'Playful', title:'Let’s<br>go!', example:0, layout:5, font:5, corner:0, palette:5, menu:1, button:0, surface:1, photo:0, strip:1},
  {name:'Botanical', title:'Rowan<br>&amp; Fell', example:3, layout:4, font:1, corner:0, palette:1, menu:0, button:0, surface:1, photo:2, strip:2},
  {name:'Luxury', title:'A P E X', example:2, layout:2, font:4, corner:2, palette:6, menu:2, button:0, surface:2, photo:1, strip:0}
];
const fonts = ['Sans serif', 'Serif', 'Heavy', 'Light', 'Italic serif', 'Chunky'];
const wordmarks = ['Clean','Classic','Signature','Wide','Punchy','Mono'];
const layouts = ['Full image', 'Split', 'Centred', 'Image left', 'Arch', 'Spotlight'];
const corners = ['Pill', 'Soft', 'Square'];
const menus = ['Classic','Floating','Compact'];
const buttons = ['Solid','Outline','Underline'];
const surfaces = ['Light','Tinted','Dark'];
const photos = ['Natural','Mono','Warm'];
const strips = ['Icons','Cards','Numbered'];
const colours = [
  ['Ocean blue', '#214ffe', '#101b42', '#b9d8ff'],
  ['Forest', '#23755f', '#123c39', '#b6dcc8'],
  ['Sunset', '#ef5827', '#612719', '#ffd2a4'],
  ['Lavender', '#8344db', '#351c62', '#ddc5fe'],
  ['Monochrome', '#24262c', '#323338', '#d4d6db'],
  ['Cherry', '#c82457', '#3b1533', '#ffc8bc'],
  ['Champagne', '#e5bf7f', '#211e1a', '#f7ead3'],
  ['Lagoon', '#078283', '#06313d', '#98e7e4']
];
const samples = [
  {name:'Outdoor adventures', photo:'ridge', brand:'Northline', title:'Beyond the|ordinary.', text:'Small-group adventures in the world’s most spectacular landscapes.', action:'Explore trips', links:['Trips','Our story','Journal'], highlights:['Guided trips','Local experts','Unique routes']},
  {name:'Architecture studio', photo:'forma', brand:'Forma', title:'Spaces that|inspire.', text:'Contemporary architecture rooted in the Scottish landscape.', action:'View projects', links:['Projects','Studio','Process'], highlights:['Architecture','Interiors','Site visits']},
  {name:'Car detailing', photo:'motor', brand:'Apex Auto', title:'Own the|road.', text:'Mobile detailing and paint protection, delivered to your door.', action:'Get a quote', links:['Services','About','Gallery'], highlights:['Detailing','Paint care','Mobile service']},
  {name:'Garden design', photo:'garden', brand:'Rowan & Fell', title:'Gardens to|grow into.', text:'Thoughtful planting and garden design for Edinburgh and the Lothians.', action:'Plan your garden', links:['Gardens','Studio','Planting'], highlights:['Garden design','Planting','Consultations']},
  {name:'Local joinery', photo:'trade', brand:'Oak & Edge', title:'Made to|measure.', text:'Bespoke fitted furniture and joinery for homes across Fife.', action:'Request a quote', links:['Joinery','Our work','About'], highlights:['Fitted storage','Kitchens','Repairs']},
  {name:'Neighbourhood café', photo:'cafe', brand:'Daily Grind', title:'Coffee &|comfort.', text:'Fresh pastries, locally roasted coffee and a spot by the window.', action:'View the menu', links:['Menu','Our café','Visit'], highlights:['Fresh bakes','Coffee','All-day brunch']},
  {name:'Hair studio', photo:'beauty', brand:'Lumi Studio', title:'Your hair,|your way.', text:'Personalised cuts, colour and care in a relaxed local salon.', action:'Book a visit', links:['Treatments','Stylists','Prices'], highlights:['Cuts','Colour','Styling']},
  {name:'Personal training', photo:'fitness', brand:'Rep Club', title:'Find your|strength.', text:'Personal training and small group sessions at your own pace.', action:'Book a session', links:['Coaching','Classes','Plans'], highlights:['Strength','Small groups','One-to-one']},
  {name:'Business consulting', photo:'office', brand:'Clarity & Co', title:'Plan your|next move.', text:'Practical advice for independent businesses across Scotland.', action:'Arrange a call', links:['Expertise','Our team','Insights'], highlights:['Strategy','Planning','Advice']}
];
// Each profile ranks existing designs and features. No paid option is added on selection.
const profiles = [
  {type:'Outdoors & travel', mark:'peaks', position:74, looks:[0,5,2,4], font:0, goal:'Direct visitors to a booking link', picks:['Booking link','Gallery','FAQs','Map'], tip:'Show the trips on offer and link directly to your booking service.', services:'Trips'},
  {type:'Architecture', mark:'building', position:67, looks:[1,4,7,0], font:3, goal:'Show my work', picks:['Gallery','Enquiry form','FAQs'], tip:'Let clients browse completed projects and ask about their own build.', services:'Design services'},
  {type:'Automotive', mark:'speed', position:62, looks:[2,7,0,1], font:4, goal:'Get enquiries', picks:['Prices','Gallery','Enquiry form','Map'], tip:'Show service packages and before-and-after photos so drivers can compare options.'},
  {type:'Gardens & plants', mark:'leaf', position:50, looks:[6,3,4,1], font:1, goal:'Show my work', picks:['Gallery','Enquiry form','FAQs'], tip:'Show garden transformations and make it easy to ask for a consultation.'},
  {type:'Trades & repairs', mark:'trade', position:74, looks:[0,2,1,4], font:0, goal:'Get enquiries', picks:['Enquiry form','Gallery','FAQs'], tip:'Let customers request a quote and see the quality of your previous work.'},
  {type:'Food & drink', mark:'cafe', position:73, looks:[3,5,6,4], font:1, goal:'Share information', picks:['Prices','Map','Booking link','Gallery'], tip:'Help customers check your menu, find you and reserve a table.', services:'Food & drink', prices:'Menu & prices'},
  {type:'Hair & beauty', mark:'beauty', position:76, looks:[7,3,6,1], font:2, goal:'Direct visitors to a booking link', picks:['Booking link','Prices','Gallery','Map'], tip:'Show treatment prices and give clients a direct link to your appointment calendar.', services:'Treatments'},
  {type:'Fitness & coaching', mark:'fitness', position:75, looks:[2,0,5,1], font:4, goal:'Direct visitors to a booking link', picks:['Booking link','FAQs','Prices','Map'], tip:'Help new clients book a session and know what to expect on their first visit.', services:'Classes', prices:'Plans & prices'},
  {type:'Professional services', mark:'office', position:76, looks:[1,0,4,3], font:0, goal:'Get enquiries', picks:['Enquiry form','FAQs','Prices'], tip:'Explain how you work and give prospective clients a way to arrange a call.'}
];
const profile = ()=>profiles[state.industry];
function featureName(label) {
  if (label==='Services') return profile()?.services || label;
  if (label==='Prices') return profile()?.prices || label;
  return label;
}
const BUSINESS=0, STYLE=1, LAYOUT=2, FEATURES=3, DETAILS=4, REVIEW=5;
const steps = [
  ['Business','Your business',''],
  ['Style','Choose your style',''],
  ['Layout','Shape your layout',''],
  ['Features','Choose your features','Pick as many as you need. You can add anything else in the next step.'],
  ['Details','Tell us about you','Add what you know. You can leave the rest for Adam to help with.'],
  ['Review','Your project brief','Check your choices before requesting a free quote.']
];
const features = ['Services','About us','Gallery','Prices','FAQs','Enquiry form','Map','Booking link'];
const extras = ['Domain registration','Connect an existing domain','Hosting & launch','Email forwarding','Business mailbox & DNS','Landing page UX review'];
// AJ guide prices in GBP. Standard domain renewals are shared with the domain search in site.js.
const prices = {
  pages: [99, 169, 249, 299], // One, 2–3, 4–5, then 6+ by quotation
  sections: { Gallery: 25, Prices: 15, FAQs: 10, Map: 10 },
  connection: 15, launch: 30, forwarding: 19, mailbox: 39, review: 39
};
const fields = all('#details input, #details select, #details textarea, #size, #custom-type, #tagline, #cta-text');
const defaults = {step:BUSINESS, industry:null, wordmark:0, symbol:true, tint:40, theme:0, layout:0, font:0, corner:0, palette:0, example:0, locked:false,
  menu:0, button:0, surface:0, photo:0, strip:0, blocks:['Services','About us','Enquiry form'], extras:[], ready:[]};
const service = new URLSearchParams(location.search).get('service');
const storageKey = 'spyder-web-brief-v2-' + (['ux','email'].includes(service) ? service : 'design');
let state = {...defaults};
let restored = false;
try {
  const saved = JSON.parse(sessionStorage.getItem(storageKey));
  if (saved) {
    state = {...defaults,...saved.state};
    if (!Object.hasOwn(saved.state,'industry') && state.step>0) state.step++;
    restored = true;
    for (const field of fields) field.value = saved.inputs[field.id] ?? field.value;
    $('#colour').value = saved.colour;
    $('#budget').value = saved.budget || '';
  }
} catch { /* The configurator also works without browser storage. */ }
$('#brand-name').value = $('#business').value;

function remember() {
  const inputs = Object.fromEntries(fields.map(field => [field.id, field.value]));
  try { sessionStorage.setItem(storageKey, JSON.stringify({state,inputs,colour:$('#colour').value,budget:$('#budget').value})); }
  catch { /* Private browsing may disable storage. */ }
}

const serviceOnly = () => $('#project').selectedIndex >= 2;
const palette = () => state.palette===-2 ? state.logoPalette : colours[state.palette];
const accent = () => palette()?.[1] || $('#colour').value;
const paletteName = () => state.palette===-2 && !media.logo?.schemes.some(s=>s[1]===accent())
  ? 'Saved palette' : palette()?.[0] || 'Custom';
function contrast(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(value => parseInt(value,16)/255)
    .map(n => n <= .04045 ? n/12.92 : ((n+.055)/1.055)**2.4);
  return r*.2126 + g*.7152 + b*.0722 > .18 ? '#080810' : '#fff';
}

// Undo only visual settings. Never roll back the customer's project details or budget.
const designHistory = [];
const designKeys = ['theme','example','layout','font','corner','palette','logoPalette','menu','button','surface','photo','strip','wordmark','symbol','tint','styled','brandStyled','showName'];
const lookOrder = ()=>[...new Set([...(profile()?.looks || []),...themes.keys()])];
const selectedPage = ()=>Math.floor(lookOrder().indexOf(state.theme)/4);
let lookPage = selectedPage();
function beforeDesignChange(colour = $('#colour').value) {
  designHistory.push({
    settings:Object.fromEntries(designKeys.map(key=>[key,state[key]])),
    colour
  });
  if (designHistory.length>30) designHistory.shift();
  $('#undo-style').disabled = false;
}
$('#undo-style').onclick = ()=>{
  const last = designHistory.pop();
  if (!last) return;
  if (state.locked) last.settings.example = state.example;
  Object.assign(state,last.settings);
  $('#colour').value = last.colour;
  $('#undo-style').disabled = !designHistory.length;
  lookPage = selectedPage();
  refresh();
};
function showLooks() {
  const order = lookOrder();
  all('#themes button').forEach(button=>{
    const index = Number(button.dataset.index);
    const rank = order.indexOf(index);
    button.hidden = Math.floor(rank/4)!==lookPage;
    button.style.order = rank;
    const title = button.querySelector('b');
    if (state.locked || media.photos.length) title.textContent = ($('#business').value.trim() || samples[state.example].brand).split(' ')[0].slice(0,8);
    else title.innerHTML = themes[index].title;
  });
  $('#themes').classList.toggle('matched',state.locked || !!media.photos.length);
  $('#look-count').textContent = profile() && !lookPage ? 'Picked for '+profile().type.toLowerCase() : (lookPage?'5–8':'1–4')+' of 8 styles · All included';
  $('#more-looks span').textContent = lookPage?(profile()?'Suggested':'First four'):'More styles';
  $('#more-looks svg').classList.toggle('reverse',Boolean(lookPage));
}
$('#more-looks').onclick = ()=>{ lookPage = 1-lookPage; showLooks(); };
all('.switcher button').forEach(button=>button.onclick = ()=>{
  for (const tab of button.parentElement.children) {
    tab.setAttribute('aria-pressed',String(tab===button));
    $('#'+tab.getAttribute('aria-controls')).hidden = tab!==button;
  }
});
function setTheme(index) {
  for (const key of Object.keys(themes[index])) {
    if (!designKeys.includes(key) || (key==='example' && state.locked) || (key==='palette' && state.palette===-2)) continue;
    state[key] = themes[index][key];
  }
  state.theme = index;
}
function chooseIndustry(index) {
  if (state.industry===index) return;
  const old = profile();
  state.industry = index;
  const current = profile();
  const goal = $('#goal');
  if (!goal.value || goal.value===old?.goal) goal.value = current?.goal || '';
  state.locked = Boolean(current);
  if (current) {
    state.example = index;
    if (!state.styled) setTheme(current.looks[0]);
    if (!state.brandStyled) state.wordmark = current.font;
  }
  lookPage = selectedPage();
  designHistory.length = 0;
  $('#undo-style').disabled = true;
  refresh();
}
for (const i of [4,5,6,2,3,7,1,0,8]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.profile = i;
  button.innerHTML = '<img alt="" src="assets/'+samples[i].photo+'.webp"><span>'+profiles[i].type+'</span><i>'+icon('tick')+'</i>';
  button.onclick = ()=>chooseIndustry(i);
  $('#industries').append(button);
}
$('#other').onclick = ()=>{ chooseIndustry(-1); $('#custom-type').focus(); };
$('#toggle-mark').onclick = ()=>{
  beforeDesignChange();
  state.symbol = !state.symbol;
  refresh();
};
$('#tint').oninput = ()=>{
  if (!$('#tint').dataset.dragging) beforeDesignChange();
  $('#tint').dataset.dragging = 'true';
  state.tint = Number($('#tint').value);
};
$('#tint').onchange = ()=>delete $('#tint').dataset.dragging;
function choices(container,key,options,markup) {
  options.forEach((label,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.key = key;
    button.dataset.index = index;
    button.setAttribute('aria-label',label);
    if (key === 'palette') button.title = label;
    button.innerHTML = markup(label,index);
    button.addEventListener('click', () => {
      if (Array.isArray(state[key])) {
        let list = state[key];
        if (key === 'extras' && index < 2) list = list.filter(item => item !== extras[1-index]);
        state[key] = list.includes(label) ? list.filter(item => item !== label) : [...list,label];
        if (key === 'extras' && label === extras[2]) state.launchPreference = state.extras.includes(label) ? 'required' : 'self';
      } else {
        if (state[key]===index && key!=='theme' && !(key==='wordmark' && media.logo && !state.showName)) return;
        beforeDesignChange();
        if (key==='wordmark') {
          state.brandStyled = true;
          if (media.logo) state.showName = true;
        }
        else state.styled = true;
        if (key==='theme') setTheme(index);
        else state[key] = index;
      }
      refresh();
    });
    $(container).insertBefore(button,$(container).querySelector('.custom'));
  });
}

choices('#themes','theme',themes.map(theme=>theme.name),(label,i) =>
  '<span class="thumbnail t'+i+'"><b>'+themes[i].title+'</b></span>'+
  '<span class="tile-title">'+label+'<i>'+icon('tick')+'</i></span>');
choices('#palettes','palette',colours.map(c=>c[0]),(_,i) =>
  '<i style="background:linear-gradient(90deg,'+colours[i][2]+' 33%,'+colours[i][1]+' 33% 67%,'+colours[i][3]+' 67%)"></i>');
choices('#layouts','layout',layouts,(label,i)=>'<i class="wire w'+i+'"><b></b></i>'+label);
choices('#fonts','font',fonts,(label,i)=>'<strong class="font'+i+'">Aa</strong>'+label);
choices('#wordmarks','wordmark',wordmarks,(label,i)=>'<b class="brand-font'+i+'"></b>'+label);
choices('#corners','corner',corners,(label,i)=>'<i class="shape corner'+i+'"></i>'+label);
choices('#menus','menu',menus,(label,i)=>'<i class="mini-nav nav'+i+'"></i>'+label);
choices('#buttons','button',buttons,(label,i)=>'<i class="mini-button b'+i+'">Go ↗</i>'+label);
choices('#surfaces','surface',surfaces,(label,i)=>'<i class="mini-page surface'+i+'">Aa</i>'+label);
choices('#photos','photo',photos,(label,i)=>'<i class="mini-image photo'+i+'"></i>'+label);
choices('#strips','strip',strips,(label,i)=>'<i class="mini-strip strip'+i+'">'+[icon('mountain')+icon('compass')+icon('fold'),'<b></b><b></b><b></b>','01 &nbsp;02 &nbsp;03'][i]+'</i>'+label);
for (const [key,labels] of [['blocks',features],['extras',extras],['ready',['Logo','Brand colours','Photos','Written copy']]]) {
  choices('#'+key,key,labels,label=>'<i>'+icon('tick')+'</i><span>'+label+'</span>');
}
let previousColour = $('#colour').value;
let pickingColour = false;
$('#colour').addEventListener('click',()=>{
  previousColour = $('#colour').value;
  pickingColour = false;
});
$('#colour').addEventListener('input',()=>{
  if (!pickingColour) beforeDesignChange(previousColour);
  pickingColour = true;
  state.styled = true;
  state.palette = -1;
  refresh();
});
$('#colour').addEventListener('change',()=>{ pickingColour = false; previousColour = $('#colour').value; });

const pageOptions = [...$('#size').options];
const pageLabels = pageOptions.map(option=>option.textContent);
prices.pages.forEach((price,i)=>{
  pageOptions[i].label = pageLabels[i]+' · '+(i===3?'from ':'')+pounds(price);
});
pageOptions[4].label = 'Help me decide · from '+pounds(prices.pages[0]);
$('#email-type').options[1].label = 'Forwarding only · '+pounds(prices.forwarding);
$('#email-type').options[2].label = 'One mailbox & DNS · '+pounds(prices.mailbox);
for (const button of all('#blocks button, #extras button')) {
  const tag = document.createElement('small');
  tag.id = button.dataset.key+'-cost-'+button.dataset.index;
  button.setAttribute('aria-describedby',tag.id);
  button.append(tag);
}

function domainCost() {
  const name = $('#address').value.trim().toLowerCase().replace(/^https?:\/\//,'').split(/[/?#]/)[0];
  if (name && name === state.specialDomain) return {label:'Special domain', unknown:true};
  const suffix = Object.keys(domainRates).find(tld=>name.endsWith('.'+tld));
  if (suffix) return {label:'.'+suffix+' registration', price:domainRates[suffix]};
  if (name.includes('.')) return {label:'Other domain', unknown:true};
  return {label:'Standard domain', price:Math.min(...Object.values(domainRates)), from:true};
}

function calculateEstimate({size = $('#size').selectedIndex, blocks = state.blocks, services = state.extras} = {}) {
  const rows = [];
  const project = $('#project').selectedIndex;
  const has = i=>services.includes(extras[i]);
  const domain = domainCost();
  const multi = size > 0 && size < 4;
  const addOns = [
    domain.price, multi || has(2) ? 0 : prices.connection, multi ? 0 : prices.launch,
    prices.forwarding, prices.mailbox, prices.review
  ];
  const sectionCosts = features.map(label=>prices.sections[label] || 0);
  const add = (label, cost)=>rows.push([label,pounds(cost)]);
  let from = false;
  let terms = '';
  let once = 0;
  let annual = 0;
  if (project===2) {
    once = prices.review;
    add('One-page UX review', once);
  } else if (project===3) {
    const mail = $('#email-type').selectedIndex;
    once = mail===2 ? prices.mailbox : prices.forwarding;
    from = mail===0;
    add(mail===2 ? 'One mailbox & DNS' : 'Email forwarding', once);
    terms = (from ? 'Based on forwarding only. ' : '')+'Provider fees are separate.';
  } else {
    const tier = size===4 ? 0 : size;
    once = prices.pages[tier];
    from = size>=3;
    add(pageLabels[tier]+(multi?' with launch':!has(2)?' · files only':''),once);
    features.forEach((label,i)=>{
      if (blocks.includes(label) && sectionCosts[i]) {
        once += sectionCosts[i];
        add(featureName(label),sectionCosts[i]);
      }
    });
    extras.forEach((label,i)=>{
      if (i===0 || !has(i)) return;
      once += addOns[i];
      rows.push([i===2?'Launch setup':label,addOns[i] ? pounds(addOns[i]) : 'Included']);
    });
    terms = 'Your text and images, one revision. Styling, device checks and basic SEO included.';
    if (!multi && !has(2)) terms += ' Add launch under Features for '+pounds(prices.launch)+'.';
    if (size===3) terms += ' Extra pages need a custom quote.';
    if (has(0)) {
      annual = domain.price || 0;
      from ||= Boolean(domain.from || domain.unknown);
      rows.push([domain.label,domain.unknown ? 'Quoted separately' : (domain.from?'From ':'')+pounds(annual)+'/year']);
      terms += domain.unknown ? ' Domain fees excluded.' : ' Includes the first year at standard rates. Domain renewals are annual.';
    }
    if (has(2) || multi || has(4)) terms += ' Hosting and mailbox provider fees are separate.';
  }
  const label = annual ? 'First-year estimate' : 'Estimated total';
  const total = Math.round((once+annual)*100);
  const amount = (from?'From ':'')+pounds(total/100);
  return {rows, label, amount, terms, total, from, addOns, sectionCosts, domain};
}

function updateEstimate() {
  const {rows,label,amount,terms,total,from,addOns,sectionCosts,domain} = calculateEstimate();
  const tag = value=>value ? '+'+pounds(value) : 'Included';
  sectionCosts.forEach((cost,i)=>$('#blocks-cost-'+i).textContent = tag(cost));
  addOns.forEach((cost,i)=>$('#extras-cost-'+i).textContent = i ? tag(cost)
    : domain.unknown ? 'On request' : (domain.from?'From ':'+')+pounds(cost)+'/yr');
  if ($('#estimate-label').textContent!==label) $('#estimate-label').textContent = label;
  if ($('#total').textContent!==amount) $('#total').textContent = amount;
  $('#items').replaceChildren(...[...rows,[label,amount]].map(([description,value])=>{
    const row = document.createElement('div');
    const cost = document.createElement('strong');
    cost.textContent = value;
    row.append(description,cost);
    return row;
  }));
  $('#terms').textContent = (terms+' Adam will confirm the final quote before work starts.').trim();
  const input = $('#budget');
  const remaining = Math.round(input.valueAsNumber*100)-total;
  const balance = !input.value || !input.validity.valid ? '' : remaining < 0
    ? pounds(-remaining/100)+' over budget'
    : (from?'Up to ':'')+pounds(remaining/100)+' left';
  for (const element of [$('#balance'),$('#budget-result')]) {
    if (element.textContent!==balance) element.textContent = balance;
    element.classList.toggle('over',remaining<0);
  }
}
$('#estimate').onclick = ()=>$('#costs').showModal();
$('#done').onclick = ()=>$('#costs').close();
$('#budget').oninput = ()=>{ updateEstimate(); remember(); };

// Use the same goals as the brief. The first section is the main reason for the site.
const priorities = {
  'Get enquiries': ['Enquiry form','Prices','FAQs','Gallery'],
  'Get calls': ['Map','Prices','FAQs'],
  'Show my work': ['Gallery','FAQs','Prices'],
  'Share information': ['FAQs','Map','Prices'],
  'Direct visitors to a booking link': ['Booking link','Prices','FAQs','Map','About us']
};
for (const option of $('#goal').options) {
  if (option.value) $('#priority').append(option.cloneNode(true));
}

function suggestedFeatures(goal) {
  const current = profile();
  const standard = priorities[goal];
  if (!current) return standard;
  return [...new Set([...(goal===current.goal ? [] : [standard[0]]),...current.picks,...standard])];
}
function recommend(limit) {
  const priority = suggestedFeatures($('#priority').value);
  const publish = $('#publish').value;
  const services = state.extras.filter(item=>item!==extras[2]);
  if (publish==='required') services.push(extras[2]);
  const blocks = [...defaults.blocks];
  if (priority[0]==='Booking link') blocks.splice(1,1,'Booking link');
  const plan = {size:0,blocks,services};
  const minimum = calculateEstimate(plan);
  if (minimum.total>limit) return {minimum};

  // Keep one page to four sections. Add pages only when they make room for useful content.
  const tryBlock = label=>{
    if (plan.blocks.includes(label)) return;
    const next = [...plan.blocks,label];
    const size = next.length<=4 ? 0 : next.length<=6 ? 1 : 2;
    if (calculateEstimate({...plan,blocks:next,size}).total<=limit) {
      plan.blocks = next;
      plan.size = size;
    }
  };
  const target = calculateEstimate({...plan,blocks:[...new Set([...blocks,priority[0]])]});
  tryBlock(priority[0]);
  if (publish==='auto') {
    const launched = [...services,extras[2]];
    if (calculateEstimate({...plan,services:launched}).total<=limit) plan.services = launched;
  }
  // Give customers' existing choices priority over other optional sections.
  const previous = state.blocks.filter(label=>!defaults.blocks.includes(label));
  for (const label of [...previous,...priority.slice(1)]) tryBlock(label);
  return {plan,estimate:calculateEstimate(plan),target};
}

function showSuggestion() {
  const input = $('#limit');
  const valid = input.value!=='' && input.validity.valid && Number.isSafeInteger(Math.round(input.valueAsNumber*100));
  const limit = Math.round(input.valueAsNumber*100);
  for (const button of all('.presets button')) {
    button.setAttribute('aria-pressed',String(valid && Number(button.value)===input.valueAsNumber));
  }
  $('#suggestion').hidden = !valid;
  $('#apply-plan').disabled = true;
  $('#plan-note').textContent = '';
  if (!valid) return;
  const {minimum,plan,estimate,target} = recommend(limit);
  const domain = domainCost();
  const registering = state.extras.includes(extras[0]);
  $('#plan-sections').textContent = '';
  $('#plan-extras').textContent = '';
  $('#plan-removed').textContent = '';
  if (registering && domain.unknown) {
    $('#plan-name').textContent = 'Domain price needed';
    $('#plan-cost').textContent = '';
    $('#plan-balance').textContent = '';
    $('#plan-reason').textContent = 'This domain needs a separate quote. Ask Adam to check the price or deselect domain registration under Features to plan just the site.';
    return;
  }
  if (!plan) {
    $('#plan-name').textContent = 'Lowest estimate';
    $('#plan-cost').textContent = minimum.amount;
    $('#plan-balance').textContent = pounds((minimum.total-limit)/100)+' over budget';
    $('#plan-reason').textContent = 'One page starts at '+pounds(prices.pages[0])+'. '+(
      state.extras.some(item=>item!==extras[2]) ? 'This estimate keeps your selected extras. You can remove them under Features.'
      : $('#publish').value==='required' ? 'Choose self-publishing to save '+pounds(prices.launch)+'.' : 'Try a higher limit to see a suggested setup.');
    return;
  }
  const launched = plan.services.includes(extras[2]);
  const goal = $('#priority').value;
  const main = suggestedFeatures(goal)[0];
  const reasons = {
    'Get enquiries':'An enquiry form gives visitors a direct way to request a quote.',
    'Get calls':'A map helps local customers check your location before calling.',
    'Show my work':'A gallery puts your projects in front of potential clients.',
    'Share information':'FAQs let visitors find answers quickly.',
    'Direct visitors to a booking link':'A booking link takes visitors to your existing booking service.'
  };
  $('#plan-name').textContent = pageLabels[plan.size]+(launched?' with launch':' · self-publish');
  $('#plan-cost').textContent = estimate.amount;
  $('#plan-balance').textContent = (estimate.from?'Up to ':'')+pounds((limit-estimate.total)/100)+' left in your budget';
  $('#plan-reason').textContent = plan.blocks.includes(main) ? (profile()?.goal===goal ? profile().tip : reasons[goal])
    : 'A one-page site with '+featureName(main)+' starts at '+pounds(target.total/100)+' ('+pounds((target.total-limit)/100)+' above your limit).';
  $('#plan-sections').textContent = plan.blocks.map(featureName).join(' · ');
  const retained = plan.services.filter(item=>item!==extras[2]);
  if (retained.length) $('#plan-extras').textContent = 'Also included — '+retained.join(', ');
  const omitted = state.blocks.filter(item=>!plan.blocks.includes(item));
  if (omitted.length) $('#plan-removed').textContent = 'Leaves out '+omitted.map(featureName).join(', ')+'.';
  $('#plan-note').textContent = (registering ?
    'Includes the first year of '+(domain.from?'a standard .co.uk domain':domain.label)+' at '+pounds(domain.price)+'/year. '
    : 'New domain fees are separate. ')+ 'Hosting and other provider fees are excluded. You can edit this setup.';
  $('#apply-plan').disabled = false;
  return plan;
}
function openPlanner() {
  $('#costs').close();
  $('#limit').value = $('#budget').value;
  $('#priority').value = $('#goal').value || 'Get enquiries';
  $('#publish').value = state.launchPreference || (state.extras.includes(extras[2]) ? 'required' : 'auto');
  showSuggestion();
  $('#planner').showModal();
  $('#planner').scrollTop = 0;
}
$('#plan-budget').onclick = $('#suggest').onclick = openPlanner;
$('#planner-form').oninput = showSuggestion;
for (const button of all('.presets button')) button.onclick = ()=>{
  $('#limit').value = button.value;
  showSuggestion();
};
$('#planner-form').onsubmit = event=>{
  event.preventDefault();
  const plan = showSuggestion();
  if (!plan) return;
  $('#budget').value = $('#limit').value;
  $('#goal').value = $('#priority').value;
  $('#size').selectedIndex = plan.size;
  state.blocks = plan.blocks;
  state.extras = plan.services;
  state.launchPreference = $('#publish').value;
  $('#planner').close();
  go(state.step<=STYLE ? state.step : FEATURES);
};

// Keep reduced image previews separate from the brief and the design undo history.
const mediaKey = storageKey+'-media';
const media = {logo:null, photos:[], selected:0};
// Originals live only as long as the current page. Never put them into session storage.
const originals = new WeakMap();
const maxPhotos = 6;
try {
  const saved = JSON.parse(sessionStorage.getItem(mediaKey));
  const valid = file => /^data:image\/(png|webp);base64,[a-z0-9+/=]+$/i.test(file.src);
  if (saved && saved.photos.every(valid) && (!saved.logo || valid(saved.logo))) Object.assign(media,saved);
} catch { /* Images are optional. */ }

// Group similar pixels, ignoring transparent areas and plain backgrounds.
function logoColours(canvas) {
  const sample = document.createElement('canvas');
  const scale = 96 / Math.max(canvas.width,canvas.height);
  sample.width = Math.max(1,Math.round(canvas.width*scale));
  sample.height = Math.max(1,Math.round(canvas.height*scale));
  const ctx = sample.getContext('2d');
  ctx.drawImage(canvas,0,0,sample.width,sample.height);
  const pixels = ctx.getImageData(0,0,sample.width,sample.height).data;
  const buckets = new Map();
  for (let i=0;i<pixels.length;i+=4) {
    if (pixels[i+3]<100) continue;
    const key = (pixels[i]>>5)*64 + (pixels[i+1]>>5)*8 + (pixels[i+2]>>5);
    const bucket = buckets.get(key) || [];
    bucket.push(i);
    buckets.set(key,bucket);
  }
  const ranked = [...buckets.values()].sort((a,b)=>b.length-a.length);
  if (!ranked.length) throw new Error('Empty logo');
  // A median keeps flat brand colours intact around anti-aliased edges.
  const candidates = ranked.filter(b=>b.length>=ranked[0].length*.005)
    .map(b=>[0,1,2].map(c=>b.map(i=>pixels[i+c]).sort((a,b)=>a-b)[Math.floor(b.length/2)]));
  const accents = candidates.filter(rgb=>Math.max(...rgb)-Math.min(...rgb)>24);
  const inks = candidates.filter(rgb=>Math.min(...rgb)<235);
  const picks = [];
  for (const rgb of accents.length ? accents : inks.length ? inks : candidates) {
    if (picks.every(other=>Math.hypot(...rgb.map((v,i)=>v-other[i]))>82)) picks.push(rgb);
    if (picks.length===3) break;
  }
  const hex = rgb=>'#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
  return picks.map(rgb=>['Logo colours',hex(rgb),hex(rgb.map(v=>v*.23+12)),hex(rgb.map(v=>v*.18+209))]);
}

async function readPreview(file,logo) {
  const image = new Image();
  const url = URL.createObjectURL(file);
  try {
    image.src = url;
    await image.decode();
    const {naturalWidth:w,naturalHeight:h} = image;
    if (!w || !h || w*h>64000000) throw new Error('Invalid image dimensions');
    const canvas = document.createElement('canvas');
    let scale = (logo ? 640 : 1500)/Math.max(w,h);
    if (file.type!=='image/svg+xml') scale = Math.min(scale,1);
    // Bound storage even for noisy photos and browsers without WebP encoding.
    let src;
    do {
      canvas.width = Math.max(1,Math.round(w*scale));
      canvas.height = Math.max(1,Math.round(h*scale));
      canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
      src = canvas.toDataURL(logo ? 'image/png' : 'image/webp',.84);
      scale *= .76;
    } while (src.length>290000);
    if (!src.startsWith('data:image/')) throw new Error('Image conversion failed');
    return {name:file.name.replace(/[\x00-\x1f]/g,' '),src,schemes:logo ? logoColours(canvas) : []};
  } finally {
    URL.revokeObjectURL(url);
  }
}

function saveMedia() {
  try {
    sessionStorage.removeItem(mediaKey);
    if (media.logo || media.photos.length) sessionStorage.setItem(mediaKey,JSON.stringify(media));
    $('#storage-note').hidden = true;
  } catch { $('#storage-note').hidden = !media.logo && !media.photos.length; }
  if (state.step===REVIEW) review();
  refresh();
}

function renderMedia() {
  const {logo,photos} = media;
  for (const img of [$('#logo-thumb'),$('#uploaded-logo')]) {
    img.hidden = !logo;
    if (logo) img.src = logo.src;
    else img.removeAttribute('src');
  }
  $('#pick-logo svg').toggleAttribute('hidden',!!logo);
  $('#uploaded-logo').classList.toggle('light-logo',!!logo && contrast(logo.schemes[0][1])!=='#fff');
  $('#pick-logo b').textContent = logo ? 'Replace logo' : 'Add your logo';
  $('#pick-logo small').textContent = logo?.name || 'PNG, JPG, WebP or SVG';
  $('#remove-logo').hidden = $('#name-option').hidden = !logo;
  $('#toggle-mark').hidden = !!logo;
  for (const group of all('.logo-colours')) {
    group.hidden = !logo;
    const list = group.querySelector('.schemes');
    list.replaceChildren();
    for (const scheme of logo?.schemes || []) {
      const [,colour,dark,tint] = scheme;
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.accent = colour;
      button.setAttribute('aria-label','Use logo palette with accent '+colour);
      const swatch = document.createElement('i');
      swatch.style.background = 'linear-gradient(90deg,'+dark+' 25%,'+colour+' 25% 75%,'+tint+' 75%)';
      button.append(swatch,colour);
      button.onclick = ()=>{
        beforeDesignChange();
        state.palette = -2;
        state.logoPalette = scheme;
        state.styled = true;
        refresh();
      };
      list.append(button);
    }
  }
  $('#photo-count').textContent = photos.length+' / '+maxPhotos;
  $('#gallery').hidden = $('#remove-photo').hidden = !photos.length;
  $('#pick-photos').hidden = photos.length>=maxPhotos;
  $('#gallery').replaceChildren(...photos.map((photo,i)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.title = photo.name;
    button.setAttribute('aria-label','Use photo '+(i+1)+' — '+photo.name);
    const image = new Image();
    image.src = photo.src;
    image.alt = '';
    button.append(image);
    button.onclick = ()=>{ media.selected = i; saveMedia(); };
    return button;
  }));
}

async function addFiles(input,logo) {
  const files = [...input.files];
  input.value = '';
  if (!files.length) return;
  const status = $('#media-status');
  status.textContent = 'Preparing previews…';
  const controls = all('.upload, #remove-photo, #remove-logo');
  controls.forEach(button=>button.disabled=true);
  const warnings = new Set();
  let added = 0;
  for (const file of files) {
    if (!logo && media.photos.length>=maxPhotos) { warnings.add('You can keep up to six photos.'); break; }
    if (file.size>20000000) { warnings.add('Choose files up to 20 MB each.'); continue; }
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) && !(logo && file.type==='image/svg+xml')) {
      warnings.add('Choose one of the listed image formats.');
      continue;
    }
    try {
      const preview = await readPreview(file,logo);
      if (file.type!=='image/svg+xml') originals.set(preview,file);
      if (logo) media.logo = preview;
      else {
        if (!added) media.selected = media.photos.length;
        media.photos.push(preview);
      }
      added++;
    } catch { warnings.add('Couldn’t read an image. Try a smaller JPG or PNG.'); }
  }
  controls.forEach(button=>button.disabled=false);
  status.textContent = [...warnings].join(' ');
  if (added) { renderMedia(); saveMedia(); }
  else if (state.step===REVIEW) review();
}
$('#pick-logo').onclick = ()=>$('#logo-file').click();
$('#pick-photos').onclick = ()=>$('#photo-files').click();
$('#logo-file').onchange = event=>addFiles(event.target,true);
$('#photo-files').onchange = event=>addFiles(event.target,false);
$('#show-name').oninput = event=>{ beforeDesignChange(); state.showName = event.target.checked; };
$('#remove-logo').onclick = ()=>{
  media.logo = null;
  $('#media-status').textContent = '';
  renderMedia();
  saveMedia();
};
$('#remove-photo').onclick = ()=>{
  media.photos.splice(media.selected,1);
  media.selected = Math.max(0,Math.min(media.selected,media.photos.length-1));
  $('#media-status').textContent = '';
  renderMedia();
  saveMedia();
};
renderMedia();

function fitPreviewText() {
  const width = $('#sample').clientWidth;
  if (!width) return;
  const headline = $('#headline');
  const logo = $('#logo');
  const mobile = $('#browser').classList.contains('mobile');
  for (const el of [headline,logo]) {
    el.style.fontSize = '';
    const start = parseFloat(getComputedStyle(el).fontSize);
    const height = start * 2.05;
    for (let ratio=1;ratio>.4;ratio-=.05) {
      if (el===logo ? el.scrollWidth<=el.clientWidth : el.offsetHeight<=height && el.scrollWidth<=el.clientWidth) break;
      el.style.fontSize = start * (ratio-.05)+'px';
    }
  }
  $('#action').style.fontSize = $('#cta-text').value.length>17 ? (mobile?'3.5cqw':'1.45cqw') : '';
}
new ResizeObserver(fitPreviewText).observe($('#sample'));
document.fonts.ready.then(fitPreviewText);
function preview() {
  const sample = samples[state.example];
  const site = $('#sample');
  site.className = ['layout','font','corner','menu','button','surface','photo','strip']
    .map(key=>key+state[key]).join(' ');
  const root = document.documentElement.style;
  const photo = media.photos[media.selected];
  root.setProperty('--photo','url("'+(photo?.src || 'assets/'+sample.photo+'.webp')+'")');
  root.setProperty('--accent',accent());
  root.setProperty('--dark',palette()?.[2] || 'color-mix(in srgb, var(--accent) 24%, #121522)');
  root.setProperty('--tint',palette()?.[3] || 'color-mix(in srgb, var(--accent) 25%, white)');
  site.style.setProperty('--button-ink',contrast(accent()));
  const current = profiles[state.example];
  root.setProperty('--position',(photo ? 50 : current.position)+'%');
  root.setProperty('--strength',state.tint+'%');
  $('.examples span').textContent = photo ? 'Homepage photo' : 'Example site';
  $('#example').textContent = photo ? 'Photo '+(media.selected+1)+' of '+media.photos.length : sample.name;
  const slide = $('.slide');
  slide.hidden = media.photos.length===1;
  slide.querySelector('b').textContent = '0'+(media.selected+1);
  slide.lastChild.textContent = '0'+(media.photos.length || 3);
  slide.style.setProperty('--progress',photo ? 100*(media.selected+1)/media.photos.length+'%' : '33%');
  all('.examples button').forEach((button,i)=>{
    button.hidden = media.photos.length===1;
    button.setAttribute('aria-label',(i?'Next':'Previous')+(photo?' photo':' example'));
  });
  all('#gallery button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===media.selected)));
  $('#lock-example').hidden = !!photo;
  $('#logomark').setAttribute('href','#'+current.mark);
  $('#logomark').parentElement.style.display = state.symbol && !media.logo ? '' : 'none';
  $('#logo').hidden = !!media.logo && !state.showName;
  $('#show-name').checked = !!state.showName;
  $('#lock-example').setAttribute('aria-pressed',String(state.locked));
  $('#lock-example use').setAttribute('href',state.locked?'#pin':'#unpin');
  $('#lock-example span').textContent = state.locked?'Example locked':'Lock example';
  const brand = $('#business').value.trim() || sample.brand;
  $('#logo').className = 'brand-font'+state.wordmark;
  $('#logo').textContent = brand;
  $('#brand-name').placeholder = sample.brand;
  for (const name of all('#wordmarks b')) {
    name.textContent = brand.split(' ')[0].slice(0,10);
    name.style.fontSize = name.textContent.length>7?'13px':'';
  }
  $('#tagline').placeholder = sample.title.replace('|',' ');
  const headline = $('#tagline').value.trim();
  $('#headline').textContent = headline || sample.title.replace('|','\n');
  $('#headline').classList.toggle('personal',Boolean(headline));
  $('#subtitle').textContent = sample.text;
  const action = current.goal===$('#goal').value ? sample.action :
    (['','Get a quote','Call us','View our work','Learn more','Book now'][$('#goal').selectedIndex] || sample.action);
  $('#cta-text').placeholder = action;
  $('#action').textContent = $('#cta-text').value.trim() || action;
  $('#action').insertAdjacentHTML('beforeend',icon('arrow'));
  const picks = state.blocks.filter(x=>x!=='Enquiry form');
  $('#links').textContent = (picks.join() === 'Services,About us' ? sample.links : picks.slice(0,3).map(featureName)).join('     ');
  $('.contact').textContent = state.blocks.includes('Enquiry form') ? 'Get in touch ↗' : 'Contact ↗';
  const highlights = state.blocks.join() === defaults.blocks.join() ? sample.highlights : state.blocks.map(featureName);
  $('#highlights').replaceChildren(...highlights.slice(-3).map((label,i)=>{
    const item = document.createElement('span');
    item.innerHTML = state.strip===2 ? '<b>0'+(i+1)+'</b>' : icon([current.mark,'compass','fold'][i]);
    item.append(label);
    return item;
  }));
  $('#highlights').hidden = !highlights.length;
  fitPreviewText();
}

function alreadyShown(label) {
  return (label==='Logo' && !!media.logo) || (label==='Photos' && media.photos.length>0)
    || (label==='Brand colours' && state.palette===-2);
}

function refresh() {
  const current = profile();
  for (const button of all('[data-profile]')) button.setAttribute('aria-pressed',String(state.industry===Number(button.dataset.profile)));
  $('#other').setAttribute('aria-pressed',String(state.industry===-1));
  $('#custom-type').hidden = state.industry!==-1;
  $('#toggle-mark').setAttribute('aria-pressed',String(state.symbol));
  $('#tint').value = state.tint;
  $('#tint-value').textContent = state.tint ? state.tint+'%' : 'Off';
  $('#feature-tip').hidden = !current;
  $('#feature-tip').textContent = current ? '✦ Suggested for '+current.type.toLowerCase()+'. '+current.tip : '';
  for (const button of all('#blocks button')) {
    const label = features[button.dataset.index];
    const picked = current?.picks.includes(label);
    button.querySelector('span').textContent = featureName(label);
    button.classList.toggle('suggested',Boolean(picked));
    button.setAttribute('aria-label',featureName(label)+(picked?' (suggested)':''));
    button.style.order = picked ? current.picks.indexOf(label) : features.length;
  }
  showLooks();
  all('[data-key]').forEach(button=>{
    const {key,index} = button.dataset;
    const selected = Array.isArray(state[key]) ? state[key].includes(key==='blocks'?features[index]:button.getAttribute('aria-label')) : state[key] === Number(index);
    const provided = key==='ready' && alreadyShown(button.getAttribute('aria-label'));
    if (key==='ready') button.disabled = provided;
    button.setAttribute('aria-pressed',String(selected || provided));
  });
  $('#palette-name').textContent = paletteName() + (state.palette < 0 ? ' '+accent() : '');
  for (const button of all('.schemes button')) {
    button.setAttribute('aria-pressed',String(state.palette===-2 && accent()===button.dataset.accent));
  }
  $('.custom').classList.toggle('selected',state.palette === -1);
  const size = $('#size').selectedIndex;
  const count = state.blocks.length;
  $('#fit').textContent = size === 0 && count > 4 ? 'That’s a lot for one page. Consider splitting your content across a few pages.'
    : size === 4 ? (count > 4 ? 'A few pages will give these sections room.' : 'A single page could be enough to start with.') : '';
  const domainNote = $('#pending-domain');
  domainNote.hidden = serviceOnly() || !state.extras.includes(extras[0]) || !$('#address').value.trim();
  domainNote.textContent = 'Domain request for ' + $('#address').value.trim() + '. Adam will check availability and pricing before registration.';
  updateEstimate();
  preview();
  remember();
}

function briefRows() {
  const read = id => $('#'+id).value.trim();
  const materials = state.ready.filter(label=>!alreadyShown(label));
  const rows = [];
  if (!serviceOnly()) rows.push(
    ['Business',[profile()?.type || (state.industry===-1 && read('custom-type')) || 'General',
      read('business'), (!media.logo || state.showName) && wordmarks[state.wordmark]+' logo lettering',
      media.logo ? (state.showName?'Logo with name':'Logo only') : (state.symbol?'With symbol':'Text only'),
      read('tagline') && 'Headline: '+read('tagline'), read('cta-text') && 'Button: '+read('cta-text')].filter(Boolean),BUSINESS],
    ['Style',[themes[state.theme].name+' starting style',paletteName()+' ('+accent()+')',
      ...(state.palette===-2 ? ['Dark '+palette()[2]+', light '+palette()[3]] : []),
      surfaces[state.surface]+' background',photos[state.photo]+' photography',state.tint+'% colour tint'],STYLE],
    ['Layout',[layouts[state.layout], menus[state.menu]+' navigation', fonts[state.font]+' headings',
      corners[state.corner]+' buttons ('+buttons[state.button]+')', 'Highlights: '+strips[state.strip]],LAYOUT],
    ['Features',[read('size'),state.blocks.map(featureName).join(', ') || 'Sections to discuss',...state.extras],FEATURES]
  );
  if (!serviceOnly() && (media.logo || media.photos.length)) {
    rows.splice(1,0,['Logo & photos',[
      media.logo && 'Logo: '+media.logo.name,
      ...media.photos.map((photo,i)=>(i===media.selected?'Homepage photo: ':'Photo: ')+photo.name)
    ].filter(Boolean),BUSINESS]);
  }
  rows.push(['Project',[read('project'),
    $('#project').selectedIndex===3 && read('email-type'),
    serviceOnly() && read('business') && 'Business: '+read('business'),read('address') && 'Website or domain: '+read('address'),
    !serviceOnly() && read('goal') && 'Goal: '+read('goal'),
    !serviceOnly() && materials.length && 'Materials available: '+materials.join(', '),read('notes'),read('name') && 'Name: '+read('name')].filter(Boolean),DETAILS]);
  return rows;
}
function draft() {
  const {label,amount,rows} = calculateEstimate();
  return ['Hi Adam,','Could I get a free quote from Spyder Web?',
    ...briefRows().map(([title,items])=>title+'\r\n'+items.join('\r\n')),
    label+' – '+amount+'\r\n'+rows.map(row=>row.join(' · ')).join('\r\n')].join('\r\n\r\n');
}
const directDelivery = ()=>!serviceOnly() && $('#options').dataset.delivery==='direct';
let sending = false;
let accepted = '';
function attachments() {
  if (serviceOnly()) return [];
  const files = [media.logo,...media.photos].filter(Boolean).map(item=>{
    const file = originals.get(item);
    const role = item===media.logo ? 'logo' : 'photo-'+(media.photos.indexOf(item)+1);
    const previewSize = Math.ceil((item.src.length-item.src.indexOf(',')-1)*.75);
    return {item,role,file,previewSize,size:file?.size ?? previewSize};
  });
  // Keep the encoded email below typical inbox limits. Reduce the biggest photos first.
  let total = files.reduce((sum,f)=>sum+f.size,0);
  for (const f of [...files].sort((a,b)=>b.size-a.size)) {
    if (total<=14000000) break;
    if (!f.file || f.size<=f.previewSize) continue;
    total -= f.size-f.previewSize;
    f.size = f.previewSize;
    f.file = null;
  }
  for (const f of files) {
    const type = f.file?.type || f.item.src.slice(5,f.item.src.indexOf(';'));
    f.name = f.role+'.'+({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'})[type];
  }
  return files;
}
// Prepare the same originals and preview copies shown on the review screen.
// File sharing must start directly from the customer's click.
function shareableImages(plan) {
  if (!plan.length || !navigator.share || !navigator.canShare) return null;
  try {
    const files = plan.map(({file,item,name})=>{
      if (file) return new File([file],name,{type:file.type});
      const [header,content] = item.src.split(',');
      const bytes = Uint8Array.from(atob(content),char=>char.charCodeAt(0));
      return new File([bytes],name,{type:header.slice(5,header.indexOf(';'))});
    });
    return navigator.canShare({files}) ? files : null;
  } catch {
    return null;
  }
}
function requestKey() {
  return JSON.stringify([draft(),$('#reply').value.trim(),attachments().map(f=>[f.name,f.size,f.file?.lastModified])]);
}
function updateSendButton() {
  const ready = !$('#pick-logo').disabled || serviceOnly();
  const direct = directDelivery();
  const done = direct && accepted && accepted===requestKey();
  $('#send').disabled = !!done || sending || !ready;
  $('.whatsapp-draft').disabled = $('#send').disabled;
  $('#whatsapp-text').disabled = $('#send').disabled;
  $('#save-email').disabled = sending || !ready;
  $('#send span').textContent = sending ? 'Please wait…' : !ready ? 'Preparing images…' : done ? 'Brief sent' :
    direct ? 'Send brief to Adam' : attachments().length ? 'Download email with images' : 'Open email app';
}
function updateDelivery() {
  const files = attachments();
  const direct = directDelivery();
  $('#reply-field').hidden = !direct;
  $('#attach-note').hidden = !files.length;
  const images = shareableImages(files);
  const whatsappButton = $('.whatsapp-draft');
  whatsappButton.querySelector('span').textContent = images ? 'Share brief with images' : 'Open WhatsApp with brief';
  whatsappButton.onclick = images ? ()=>shareBrief(images) : openBriefChat;
  $('#whatsapp-text').hidden = !images;
  $('#whatsapp-images').hidden = !files.length;
  $('#whatsapp-images').textContent = images
    ? 'Choose WhatsApp, then Adam on 07396 961 595. Check the images and text before sending. If the text is missing, use Copy brief.'
    : files.length ? 'This browser can only open the text in WhatsApp. Attach your images in the chat before sending.' : '';
  $('#save-email').hidden = !direct || !files.length;
  $('#delivery-note').textContent = direct ? 'send your brief'+(files.length?' and the images above':'')+' via Resend to' :
    files.length ? 'open the downloaded .eml draft in a compatible email app and send it to' : 'review the draft in your email app and send it to';
  const total = files.reduce((sum,f)=>sum+f.size,0);
  $('#attachment-count').textContent = files.length+(files.length===1?' attachment':' attachments')+' · '+
    (total<1000000 ? Math.ceil(total/1000)+' KB' : (total/1000000).toFixed(1)+' MB');
  $('#attachment-strip').replaceChildren(...files.map(f=>{
    const img = new Image();
    img.src = f.item.src;
    img.className = f.role;
    img.alt = img.title = f.item.name+' — '+(f.file?'original':'preview copy');
    return img;
  }));
  const copies = files.filter(f=>!f.file).map(f=>f.role.replace('-',' '));
  $('#attachment-info').textContent = (copies.length ? 'Preview copies for '+copies.join(', ')+'. This applies to SVGs, large batches and restored previews. ' : '')+
    (files.some(f=>f.file) ? 'Original files can include location data.' : '');
  updateSendButton();
}
function encodeFile(blob) {
  return new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.onload = ()=>resolve(reader.result.split(',')[1]);
    reader.onerror = ()=>reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

// A mailto link cannot include files. Offer a complete MIME draft on static hosting.
async function downloadEmail(brief,files) {
  const boundary = 'spyder-web-images';
  const wrap = content=>content.match(/.{1,76}/g).join('\r\n');
  const lines = ['X-Unsent: 1','To: '+$('#email').textContent.trim(),'Subject: Spyder Web - website quote request',
    'MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="'+boundary+'"','',
    '--'+boundary,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
    wrap(await encodeFile(new Blob([brief])))];
  for (const {name,content} of files) {
    const type = name.split('.')[1].replace('jpg','jpeg');
    lines.push('--'+boundary,'Content-Type: image/'+type,'Content-Disposition: attachment; filename="'+name+'"',
      'Content-Transfer-Encoding: base64','',wrap(content));
  }
  lines.push('--'+boundary+'--','');
  download(new Blob([lines.join('\r\n')],{type:'message/rfc822'}),'spyder-web-brief.eml');
}
async function submitBrief(direct) {
  if (sending || state.step!==REVIEW) return;
  const reply = $('#reply').value.trim();
  if (direct && !/^[a-z0-9_+.%'-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(reply)) {
    $('#reply').setCustomValidity('Please enter an email address so Adam can reply.');
    $('#reply').reportValidity();
    return;
  }
  const key = requestKey();
  const plan = attachments();
  const brief = draft() + (plan.length ? '\r\n\r\nAttachments\r\n'+plan.map(f=>
    f.name+' — '+f.item.name+(f.file?'':' (preview copy)')).join('\r\n') : '');
  const status = $('#status');
  const notify = (text,result='')=>{
    status.dataset.result = result;
    status.textContent = text;
    status.scrollIntoView({block:'nearest'});
  };
  sending = true;
  updateSendButton();
  notify(direct?'Sending your brief…':'Preparing your email…');
  try {
    const files = await Promise.all(plan.map(async f=>({
      name:f.name, content:f.file ? await encodeFile(f.file) : f.item.src.split(',')[1]
    })));
    if (!direct) {
      await downloadEmail(brief,files);
      notify('Open the downloaded draft in your email app, check the attachments and press Send. Nothing has been sent yet.');
      return;
    }
    const response = await fetch('/api/brief',{
      method:'POST',headers:{'Content-Type':'application/json'},redirect:'error',
      body:JSON.stringify({brief,reply,files}),signal:AbortSignal.timeout(45000)
    });
    if (response.status===202 && (await response.json()).accepted===true) {
      accepted = key;
      notify('Your brief was accepted for delivery. Adam can reply to '+reply+'.','accepted');
    } else if (response.status===429) {
      notify('Too many requests. Please try again in a few minutes. Your brief is still here.','error');
    } else throw new Error();
  } catch {
    notify(direct ? 'We couldn’t confirm delivery. Your brief is still here. Please retry or email Adam using the options above.'
      : 'We couldn’t prepare the email. Your brief is still here. Please check the images and try again.','error');
  } finally {
    sending = false;
    updateSendButton();
  }
}

function review() {
  updateDelivery();
  $('#summary').replaceChildren(...briefRows().map(([title,items,index])=>{
    const row = document.createElement('div');
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.textContent = 'Edit';
    edit.setAttribute('aria-label','Edit '+title);
    edit.onclick = ()=>{
      go(index);
      if (title==='Logo & photos') $('[aria-controls="media"]').click();
    };
    const heading = document.createElement('h3');
    heading.textContent = title;
    const description = document.createElement('p');
    description.textContent = items.join(index === DETAILS ? '\n' : ' · ');
    row.append(edit,heading,description);
    return row;
  }));
}

function projectFields() {
  const project = $('#project').selectedIndex;
  $('#email-choices').hidden = project!==3;
  $('#scope-note').textContent = ['','Include the current site and anything you’d like to keep.',
    'One public page, checked at mobile and desktop widths. You’ll receive an annotated PDF and three prioritised recommendations. Please include the page link.',
    'Include your domain, current provider and whether you need forwarding or mailboxes. Provider fees are separate.'][project];
  $('#materials').hidden = $('#goal').hidden = $('label[for="goal"]').hidden = serviceOnly();
  $('#notes').placeholder = ['What do you do, where do you work and what should your site include? Add links, budget or timing if known.',
    'What works well? What would you like to change?', 'Who visits the page? What should they do next?',
    'How many addresses do you need? Do you need to send and receive, or just forward mail?'][project];
}
function go(index,focus=true) {
  const first = serviceOnly() ? DETAILS : BUSINESS;
  if (index < first) index = first;
  state.step = index;
  $('#reply').disabled = index!==REVIEW || !directDelivery();
  const [,title,hint] = steps[index];
  document.body.classList.toggle('standalone',serviceOnly());
  $('#plan-budget').hidden = $('#suggest').hidden = serviceOnly();
  $('#plan-budget span').textContent = index<=STYLE && !$('#budget').value ? 'Start with a budget' : 'Budget planner';
  $('#steps').replaceChildren();
  steps.forEach(([name],i)=>{
    const section = i===BUSINESS ? $('#industry') : $('#'+name.toLowerCase());
    section.hidden = i !== index;
    if (i < first) return;
    const button = document.createElement('button');
    button.innerHTML = '<span>'+(i < index ? icon('tick') : i+1-first)+'</span>'+name;
    if (i === index) button.setAttribute('aria-current','step');
    button.classList.toggle('done',i<index);
    button.onclick = ()=>go(i);
    $('#steps').append(button);
  });
  $('#step-count').textContent = 'Step '+(index-first+1)+' of '+(steps.length-first);
  $('#question').textContent = title;
  $('#hint').hidden = !hint;
  if (index===STYLE) lookPage = selectedPage();
  $('#hint').textContent = hint;
  $('#back').hidden = index === first;
  $('#next').hidden = index === REVIEW;
  $('#send').hidden = index !== REVIEW;
  $('#next span').textContent = ['Choose your style','Continue to layout','Continue to features','Continue to details','Review your brief'][index] || '';
  $('#status').textContent = '';
  projectFields();
  if (index === REVIEW) review();
  refresh();
  if (focus) {
    window.scrollTo(0,0);
    $('#question').focus({preventScroll:true});
  }
}

$('#options').addEventListener('input',event=>{
  if (event.target.type==='file') return;
  if (event.target.id==='reply') {
    event.target.setCustomValidity('');
    updateSendButton();
    return;
  }
  if (event.target.id==='brand-name') $('#business').value = event.target.value;
  if (event.target.id==='business') $('#brand-name').value = event.target.value;
  if (event.target.id === 'project') go(DETAILS,false);
  else refresh();
});
$('#options').addEventListener('submit',event=>{
  if (state.step===REVIEW && !directDelivery() && !attachments().length) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (state.step!==REVIEW) return go(state.step+1);
  if (!$('#send').disabled) submitBrief(directDelivery());
});
setupDraft($('#options'),()=> 'Spyder Web – '+$('#project').value,draft);
function openBriefChat() {
  $('#status').dataset.result = '';
  openWhatsAppDraft(draft(), $('#status'));
}
$('#whatsapp-text').onclick = openBriefChat;
async function shareBrief(files) {
  const status = $('#status');
  status.dataset.result = '';
  status.textContent = '';
  try {
    await navigator.share({text:draft(),files});
  } catch (error) {
    if (error.name === 'AbortError') return;
    status.dataset.result = 'error';
    status.textContent = 'Couldn’t share the images. Open Adam’s WhatsApp chat and attach them manually, or use email.';
    status.scrollIntoView({block:'nearest'});
  }
}
function download(blob,filename) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
$('#save').onclick = ()=>download(new Blob([draft()],{type:'text/plain;charset=utf-8'}),'spyder-web-brief.txt');
$('#save-email').onclick = ()=>submitBrief(false);
$('#next').onclick = ()=>go(state.step+1);
$('#back').onclick = ()=>go(state.step-1);
$('#brief').onclick = ()=>go(REVIEW);
$('#help').onclick = ()=>$('#info').showModal();
$('#services').onclick = ()=>$('#catalogue').showModal();
all('.close').forEach(button=>button.onclick=()=>button.closest('dialog').close());
function selectService(index) {
  $('#project').selectedIndex = index;
  go(index >= 2 ? DETAILS : BUSINESS);
}
all('[data-project]').forEach(button=>button.onclick=()=>{
  $('#catalogue').close();
  selectService(Number(button.dataset.project));
});
$('#lock-example').onclick = ()=>{
  state.locked = !state.locked;
  refresh();
};
all('.examples button').forEach((button,i)=>button.onclick=()=>{
  const count = media.photos.length;
  if (count) {
    media.selected = (media.selected+(i?1:-1)+count)%count;
    saveMedia();
    return;
  }
  state.example = (state.example+(i?1:-1)+samples.length)%samples.length;
  refresh();
});
all('.devices button').forEach((button,i)=>button.onclick=()=>{
  all('.devices button').forEach(item=>item.setAttribute('aria-pressed',String(button===item)));
  $('#browser').classList.toggle('mobile',i===1);
});
const enlarged = $('#enlarged');
const stage = $('#stage');
function zoomLabel(expanded) {
  const button = $('#zoom');
  button.title = expanded ? 'Close preview' : 'Expand preview';
  button.setAttribute('aria-label',button.title);
  button.innerHTML = icon(expanded?'plus':'expand');
}
$('#zoom').onclick = ()=>{
  if (enlarged.open) return enlarged.close();
  enlarged.append(stage);
  zoomLabel(true);
  enlarged.showModal();
  $('#zoom').focus();
};
enlarged.onclose = ()=>{
  $('.workspace').prepend(stage);
  zoomLabel(false);
  $('#zoom').focus();
};

const request = new URLSearchParams(location.hash.slice(1));
const domain = request.get('domain') || '';
if (/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.(co\.uk|com)$/.test(domain)) {
  if (serviceOnly()) $('#project').selectedIndex = 0;
  $('#address').value = domain;
  state.specialDomain = request.get('price') === 'review' ? domain : '';
  state.extras = state.extras.filter(item=>item !== extras[1]);
  if (!state.extras.includes(extras[0])) state.extras.push(extras[0]);
  if (request.get('email') === 'yes' && !state.extras.includes(extras[4])) state.extras.push(extras[4]);
  go(state.step,false);
} else if (!restored && (service === 'ux' || service === 'email')) {
  selectService(service === 'ux' ? 2 : 3);
} else {
  go(state.step,false);
}
if (location.protocol !== 'file:' && domain) history.replaceState(null,'',location.pathname);
