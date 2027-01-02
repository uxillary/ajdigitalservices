// Shared by the browser preview and the server-generated customer email.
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
const features = ['Services','About us','Gallery','Prices','FAQs','Enquiry form','Map','Booking link'];
const extras = ['Domain registration','Connect an existing domain','Hosting & launch','Email forwarding','Business mailbox & DNS','Landing page UX review'];
// AJ guide prices in GBP. Standard domain renewals are shared with the domain search in site.js.
const prices = {
  pages: [99, 169, 249, 299], // One, 2–3, 4–5, then 6+ by quotation
  sections: { Gallery: 25, Prices: 15, FAQs: 10, Map: 10 },
  connection: 15, launch: 30, forwarding: 19, mailbox: 39, review: 39
};
const pageLabels = ['One page','2–3 pages','4–5 pages','More than 5 pages','Help me decide'];
function sectionName(label,industry) {
  if (label==='Services') return profiles[industry]?.services || label;
  if (label==='Prices') return profiles[industry]?.prices || label;
  return label;
}

function priceDesign({size,blocks,services,industry,project,mail,domain},pounds) {
  const rows = [];
  const has = i=>services.includes(extras[i]);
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
        add(sectionName(label,industry),sectionCosts[i]);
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

// Classic scripts also work when previewing the standalone HTML from disk.
if (typeof module!=='undefined' && module.exports) module.exports = {
  themes,fonts,wordmarks,layouts,corners,menus,buttons,surfaces,photos,strips,colours,profiles,
  features,extras,pageLabels,sectionName,priceDesign
};
