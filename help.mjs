import { categories, guides } from './guides.mjs';

const library = '/free-tech-help';
const icon = name => `<svg class="object" aria-hidden="true"><use href="/assets/help.svg#${name}"/></svg>`;
const arrow = '<span aria-hidden="true">→</span>';
const linkTo = guide => '/help/' + guide.slug;

// Reuse the printed wording in the quote, and only accept known guide/step pairs.
export const enquiryOptions = {
  sources:['Google search','Another search engine','Google Maps','A recommendation','Social media','An advert','Somewhere else'],
  guides:Object.fromEntries(guides.map(({slug,icon,label,request,steps,help='tech'}) =>
    [slug,{icon,label,request,help,steps:steps.map(([heading])=>heading)}]))
};

function guideHelp(guide, contact) {
  const devices = guide.icon === 'text';
  return `<aside class="step-help ${guide.colour}" id="ask" aria-labelledby="ask-title">
    <div class="step-intro">
      ${icon(guide.icon)}
      <div><h2 id="ask-title">${devices ? 'Which device do you use?' : 'Stuck on a step?'}</h2>
        <p>Choose ${devices ? 'a device' : 'a step'} to start a message to Adam. You can edit it before sending.</p></div>
    </div>
    <div class="step-links">
      ${guide.steps.map(([heading],i)=>`<a href="${contact.replace('#contact','&amp;step='+(i+1)+'#contact')}">
        ${devices ? '' : `<b>${i+1}</b>`}${heading} ${arrow}</a>`).join('')}
    </div>
    <a class="text-link" href="${contact}">Ask about the whole guide ${arrow}</a>
  </aside>`;
}

function page(path, title, description, main, guide) {
  const contact = guide ? '/?help=' + (guide.help || 'tech') + '&amp;guide=' + guide.slug + '#contact' : '/#contact';
  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | AJ Digital Services</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="https://ajdigitalservices.co.uk${path}">
  <link rel="icon" href="/assets/aj.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css?v=fife-1">
  ${guide?.icon === 'signal' ? '<link rel="stylesheet" href="/services.css?v=fife-1">' : ''}
  <link rel="stylesheet" href="/help.css?v=steps-1">
  <script src="/site.js?v=fife-1" defer></script>
  <script src="/help.js" defer></script>
</head>
<body id="top">
  <svg class="symbols" aria-hidden="true"><symbol id="out" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></symbol></svg>
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <div class="wrap bar">
      <a class="brand" href="/"><img src="/assets/aj.svg" width="56" height="38" alt="AJ">Digital Services</a>
      <nav id="navigation" aria-label="Main">
        <a href="${library}" aria-current="${guide ? 'location' : 'page'}">Free guides</a>
        <a href="/tech-support-fife">Tech help</a>
        <a href="/web-design-fife">Web design</a>
        <a href="/domains">Domains</a>
        <a href="/#about">About me</a>
      </nav>
      <a class="btn dark" href="${contact}"><span class="wide-only">Get a free quote <svg aria-hidden="true"><use href="#out"/></svg></span><span class="phone-only">Free quote</span></a>
      <button class="menu" aria-controls="navigation" aria-expanded="false" aria-label="Toggle navigation">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h20M2 17h20"/></svg>
      </button>
    </div>
  </header>
  <main id="main" class="wrap">
    ${main}
    ${guide ? guideHelp(guide,contact) : `<aside class="ask">
      <div><h2>Want a hand?</h2><p>Tell me where you got stuck. Please leave out passwords and private details.</p></div>
      <a class="btn" href="${contact}">Ask Adam for help ${arrow}</a>
    </aside>`}
  </main>
  <footer class="wrap">
    <a class="brand" href="/"><img src="/assets/aj.svg" width="56" height="38" alt="AJ">Digital Services</a>
    <a class="text-link" href="/#faqs">FAQs</a>
    <a class="text-link" href="#top">Back to top ↑</a>
  </footer>
</body>
</html>`;
}

function card(guide) {
  return `<a class="guide-card ${guide.colour}" href="${linkTo(guide)}" data-group="${guide.category}" data-search="${guide.title} ${guide.keywords}">
    ${icon(guide.icon)}
    <div><h2>${guide.label}</h2><p>${guide.hint}</p></div>
    ${arrow}
  </a>`;
}

const catalogue = `<section class="welcome" aria-labelledby="title">
    <div>
      <h1 id="title">Free <span>tech help.</span></h1>
      <p>Pick a picture or search for a problem. Try each step at your own pace.</p>
      <div class="find" role="search" hidden>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" autocomplete="off" aria-label="Search the free guides" placeholder="Try “printer” or “Wi-Fi”" id="search-guides">
      </div>
    </div>
    <div class="shelf" aria-hidden="true">
      <div class="books"><i></i><i></i><i></i></div>
      <img src="/assets/aj-laptop-560.webp" width="560" height="448" alt="">
      <svg class="lens" viewBox="0 0 112 124">
        <path d="m69 72 29 36" stroke="#172c62" stroke-width="21"/>
        <path d="m74 74 26 31" stroke="#365496" stroke-width="7"/>
        <circle cx="46" cy="46" r="38" fill="#c6eeff" fill-opacity=".82" stroke="#f79a12" stroke-width="13"/>
        <circle cx="46" cy="44" r="38" stroke="#ffc441" stroke-width="8"/>
        <path d="M23 44q0-16 17-22" stroke="white" stroke-width="6"/>
      </svg>
    </div>
  </section>
  <div class="tools">
    <div class="filters" role="group" aria-label="Filter guides by topic" hidden>
      <button aria-pressed="true" data-filter="">All guides</button>
      ${categories.map((category,i) => `<button aria-pressed="false" data-filter="${i}">${category}</button>`).join('')}
    </div>
    <span role="status" id="count">${guides.length} guides</span>
  </div>
  <div class="catalogue">
    ${guides.map(card).join('\n    ')}
  </div>
  <div id="empty" hidden><h2>No matching guides yet</h2><p>Try a shorter word or check another topic.</p><button class="btn outline">Show all guides</button></div>`;

function example(guide, i) {
  const second = i === 1;
  switch (guide.icon) {
    case 'slow':
      return `<div class="browser"><div class="tabs">${(second ? ['Mail'] : ['Mail','Shop','News','…']).map(tab => `<b>${tab}</b>`).join('')}</div>
        <div class="inbox">${icon('mail')}<b>${second ? 'Just your inbox' : 'Mail + other tabs'}</b></div></div>`;
    case 'print':
      return `<div class="paper">${second ? icon('print') : '<span class="pdf">PDF</span>'}<b>${second ? 'To the printer' : 'To a file'}</b></div>`;
    case 'call':
      return `<div class="call">${icon('call')}<svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="12" y="3" width="8" height="16" rx="4"/><path d="M8 13v2a8 8 0 0 0 16 0v-2M16 23v6m-4 0h8"/>
        ${second ? '' : '<path d="M4 4l24 24" stroke="#bb281f" stroke-width="4"/>'}</svg><b>${second ? 'Mic on' : 'Mic off'}</b></div>`;
    case 'together':
      return `<div class="note-card"><b>${second ? 'Print one page' : 'On a video call'}</b><ol>${(second
        ? ['Choose Print.', 'Check the printer name.', 'Select page 1, then Print.']
        : ['Tap the screen.', 'Find the microphone.', 'Tap it if it’s crossed out.']).map(line=>`<li>${line}</li>`).join('')}</ol></div>`;
    case 'web':
      return `<div class="estimate"><div aria-hidden="true">${'<i></i>'.repeat([1,3,5][i])}</div>From <strong>${guide.choices[i][2]}</strong></div>`;
    case 'mail':
      return `<div class="from">${icon('mail')}<span>Your customer sees a reply from</span><b>${second ? 'hello@oakandedge.example' : 'alex@personal.example'}</b></div>`;
    case 'domain':
      return `<div class="address">${icon('domain')}<b>${second ? 'oakandedge' : 'oak-and-edge'}<span>.example</span></b></div>`;
  }
}

function demo(guide) {
  if (guide.icon === 'signal') return `<div class="wifi-demo">
    <div class="house" aria-hidden="true">
      <img src="/assets/house.svg" width="560" height="310" alt="">
      <svg class="router"><use href="/assets/help.svg#signal"/></svg>
      <svg class="bars" viewBox="0 0 60 46"><path d="M6 38h6"/><path class="extra" d="M20 38V29M34 38V19M48 38V8"/></svg>
    </div>
    <div class="switch" role="group" aria-label="Example router position" hidden>
      <button aria-pressed="true">In a cupboard</button>
      <button aria-pressed="false">Out in the open</button>
    </div>
    <p aria-live="polite">A closed cupboard can weaken the signal in the next room.</p>
  </div>`;
  if (guide.icon === 'text') return `<div class="reading">
    <div id="sample">The next bus to St Andrews leaves at half past two.</div>
    <label for="size" hidden>Example text size <input id="size" type="range" min="16" max="36" value="22" step="2"></label>
    <p>Only this sample changes. Try reading it at your usual distance.</p>
  </div>`;
  return `<div class="practice" aria-live="polite">
    ${guide.choices.map((choice,i) => `<div id="view-${i}" class="scene" ${i?'hidden':''}>${example(guide,i)}</div>`).join('')}
  </div>
  <div class="controls" role="group" aria-label="${guide.demo}" hidden>
    ${guide.choices.map(([name],i) => `<button aria-pressed="${i===0}" aria-controls="view-${i}">${name}</button>`).join('')}
  </div>
  <div class="explanation" aria-live="polite">
    ${guide.choices.map(([,text],i) => `<p ${i?'hidden':''}>${text}</p>`).join('')}
  </div>
  <noscript>${guide.choices.slice(1).map(([name,text,amount])=>`<p><b>${name}${amount?' from '+amount:''}</b> ${text}</p>`).join('')}</noscript>`;
}

function article(guide) {
  const related = guides.find(item => item.slug === guide.related);
  const sources = guide.sources || (guide.source ? [guide.source] : []);
  const devices = guide.icon === 'text';
  return `<article>
    <div class="trail">
      <a href="${library}">← All free guides</a>
      <div class="utilities" hidden>
        <button id="copy-link">Copy link</button><button id="print-guide">Print guide</button>
      </div>
    </div>
    <div id="share-status" role="status"></div>
    <div class="lesson">
      <div class="heading">
        <p>${categories[guide.category]} · ${devices ? 'Choose your device' : '3 steps'}</p>
        <h1>${guide.title}</h1>
        <p class="summary">${guide.intro}</p>
      </div>
      <figure class="board ${guide.colour}">
        <figcaption>${guide.demo}</figcaption>
        ${demo(guide)}
      </figure>
      <${devices?'ul':'ol'} class="instructions">
        ${guide.steps.map(([title,text],i) => `<li id="step-${i+1}"><h2>${title}</h2><p>${text}</p></li>`).join('')}
      </${devices?'ul':'ol'}>
    </div>
    <div class="after">
      <div>
        <p class="tip">${guide.tip}</p>
        ${sources.length ? `<p class="sources">Further help from ${sources.map(([label,url])=>`<a href="${url}">${label}</a>`).join(' · ')}</p>` : ''}
        ${guide.action ? `<a class="text-link" href="${guide.action[1]}">${guide.action[0]} ${arrow}</a>` : ''}
      </div>
      <div><p class="also">You might also like</p>${card(related)}</div>
    </div>
    <p class="print-address">AJ Digital Services · Fife · ajdigitalservices.co.uk${linkTo(guide)}</p>
  </article>`;
}

// Generate complete, crawlable pages for both the local server and the static build.
export const helpPages = new Map([
  ['free-tech-help.html', page(library, 'Free tech help and illustrated guides',
    'Try free step-by-step guides from Adam in Fife. Fix everyday tech problems, practise using your devices and explore small business websites and email.', catalogue)],
  ...guides.map(guide => [linkTo(guide).slice(1) + '.html',
    page(linkTo(guide),guide.title,guide.intro,article(guide),guide)])
]);
