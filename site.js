// Standard registration and renewal rates, in pounds per year.
const domainRates = { 'co.uk': 14.99, com: 19.99 };
function pounds(amount) {
  return amount.toLocaleString('en-GB', {
    style: 'currency', currency: 'GBP', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2
  });
}

const menu = document.querySelector('.menu');
const navigation = document.querySelector('nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  if (open) navigation.querySelector('a').focus();
}
menu.addEventListener('click', () => toggleMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const discovery = document.querySelector('#discovery');
if (discovery && typeof enquiryOptions !== 'undefined') {
  discovery.add(new Option(discovery.getAttribute('aria-label'), ''));
  for (const source of enquiryOptions.sources) discovery.add(new Option(source));
  discovery.hidden = false;
}
function discoveryLine() {
  return discovery?.value ? 'How I found AJ – ' + discovery.value : '';
}

function setupHome() {
  const dialog = document.querySelector('dialog[aria-labelledby="service-title"]');
  const service = document.querySelector('#service');
  const statusLine = document.querySelector('#status');
  const form = document.querySelector('form');
  const message = document.querySelector('#message');
  const preview = form.querySelector('.draft-preview');
  const choices = document.querySelector('#service-options');
  const support = 'Tech support';
  const [computer,web,mail] = document.querySelectorAll('.service .icon');
  const services = {
    'Tech support': ['Tech support', computer],
    'Web design': ['Web design', web],
    'Landing page UX review': ['UX review', '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'],
    'Business email & DNS': ['Business email', mail],
    'Domains & email': ['Domains', '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>'],
    '': ['Something else', '<path d="M5 12h.1m7 0h.1m7 0h.1" stroke-width="3"/>']
  };
  for (const option of service.options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = option.value;
    const [label, symbol] = services[option.value];
    if (typeof symbol==='string') button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">'+symbol+'</svg>';
    else button.append(symbol.cloneNode(true));
    button.append(label);
    button.addEventListener('click', () => {
      service.value = option.value;
      service.dispatchEvent(new Event('input', {bubbles:true}));
    });
    choices.append(button);
  }
  let suggested = '';
  let suggestedService = support;
  let syncShortcuts;
  function syncChoice() {
    for (const button of choices.children) button.setAttribute('aria-pressed', button.value===service.value);
    if (service.value!==suggestedService && message.value===suggested) {
      message.value = suggested = '';
      message.setCustomValidity('');
    }
  }
  service.addEventListener('input', syncChoice);
  syncChoice();
  function chooseSupport(issue) {
    service.value = support;
    syncChoice();
    statusLine.textContent = '';
    if (issue !== undefined && (!message.value.trim() || message.value === suggested)) {
      suggestedService = support;
      message.value = suggested = issue;
      message.setCustomValidity('');
    }
    updatePreview();
  }
  for (const link of document.querySelectorAll('[data-issue]')) {
    link.addEventListener('click', () => chooseSupport(link.dataset.issue));
  }
  const params = new URLSearchParams(location.search);
  const help = params.get('help');
  if (['laptop','wifi','printer'].includes(help)) {
    chooseSupport(document.getElementById(help).querySelector('[data-issue]').dataset.issue);
  }
  if (help === 'tech') chooseSupport();
  const enquiry = { web:'Web design', email:'Business email & DNS', domain:'Domains & email' };
  if (Object.hasOwn(enquiry, help)) {
    service.value = enquiry[help];
    syncChoice();
  }
  const slug = params.get('guide');
  if (typeof enquiryOptions !== 'undefined' && Object.hasOwn(enquiryOptions.guides,slug)) {
    const guide = enquiryOptions.guides[slug];
    const part = params.get('step');
    const step = /^[1-3]$/.test(part) && guide.steps[Number(part)-1];
    const detail = step && (guide.icon === 'text' ? step : 'Step '+part+' – '+step);
    const back = document.querySelector('#guide-return');
    back.href = '/help/'+slug+(step ? '#step-'+part : '');
    back.querySelector('use').setAttribute('href','/assets/help.svg#'+guide.icon);
    back.querySelector('b').textContent = guide.label;
    back.querySelector('small').textContent = detail || 'Free tech guide';
    back.hidden = false;
    service.value = suggestedService = enquiry[guide.help] || support;
    syncChoice();
    if (!message.value.trim() || message.value === suggested) {
      const context = !step ? 'I’ve been reading your guide.' : guide.icon === 'text'
        ? 'I’m following the '+step+' instructions.' : 'I’m on step '+part+' of your guide ('+step+').';
      const guideMessage = guide.request+'\n'+context;
      message.value = suggested = guideMessage;
      // Direct contact shortcuts carry only the public guide wording.
      const topic = encodeURIComponent(suggested);
      const emailLink = document.querySelector('.contact-links a:first-child');
      const chatLink = document.querySelector('.contact-links a[href^="https://wa.me/"]');
      syncShortcuts = () => {
        const onGuide = service.value === (enquiry[guide.help] || support) && message.value === guideMessage;
        if (emailLink.protocol === 'mailto:') emailLink.search = onGuide ? '?body='+topic : '';
        chatLink.search = onGuide ? '?text='+topic : '';
      };
      syncShortcuts();
      window.addEventListener('load',syncShortcuts);
    }
  }
  function openGuide() {
    const guide = document.getElementById(location.hash.slice(1));
    if (guide?.matches('#fixes details')) guide.open = true;
  }
  openGuide();
  window.addEventListener('hashchange',openGuide);
  const techHelp = document.querySelector('#tech-help');
  const phoneLayout = matchMedia('(max-width:740px)');
  const updateTarget = () => techHelp.setAttribute('aria-haspopup',phoneLayout.matches ? 'false' : 'dialog');
  updateTarget();
  phoneLayout.addEventListener('change',updateTarget);
  techHelp.addEventListener('click', event => {
    if (phoneLayout.matches) return chooseSupport();
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.querySelector('a').addEventListener('click', () => {
    chooseSupport(dialog.querySelector('input:checked')?.value);
    dialog.close();
  });

  function quoteBody() {
    const name = document.querySelector('#name').value.trim();
    return ['Hi Adam,', '', 'Could you give me a quote for the following?', '',
      ...(service.value ? ['Service: ' + service.value] : []),
      message.value.trim(), ...(discoveryLine() ? ['',discoveryLine()] : []), '', 'Thanks,', name].join('\r\n');
  }
  preview.hidden = false;
  function updatePreview() {
    syncShortcuts?.();
    if (preview.open) preview.querySelector('p').textContent = quoteBody();
  }
  preview.addEventListener('toggle',updatePreview);
  window.addEventListener('pageshow',updatePreview);
  form.addEventListener('input', () => {
    updatePreview();
    message.setCustomValidity(message.value.trim() ? '' : 'Please add a few details.');
  });
  setupDraft(form, () => service.value ? 'Quote request – ' + service.value : 'Quote request', quoteBody);
}

function openWhatsAppDraft(text, status) {
  const url = new URL(whatsapp.href);
  url.searchParams.set('text', text);
  status.textContent = 'Review and send your request in WhatsApp. If it didn’t open, copy the text and paste it into the chat.';
  window.open(url.href, '_blank', 'noopener,noreferrer');
}

function setupDraft(form, subject, body) {
  const getEmail = () => document.querySelector('#email').textContent.trim();
  const status = form.querySelector('[role="status"]');
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (event.submitter?.value === 'whatsapp') return openWhatsAppDraft(body(), status);
    const email = getEmail();
    status.textContent = 'Send the draft in your email app. If it didn’t open, copy the message and email it to ' + email + '.';
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject())
      + '&body=' + encodeURIComponent(body());
  });
  form.querySelector('.copy').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const text = body();
    const destination = (form.querySelector('.whatsapp-draft') ? 'WhatsApp or ' : '') + 'an email to ' + getEmail() + '.';
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied. Paste your request into ' + destination;
    } catch {
      const draft = document.createElement('textarea');
      draft.readOnly = true;
      draft.setAttribute('aria-label', 'Message to copy');
      draft.value = text;
      status.replaceChildren('Copy this request into ' + destination, draft);
      draft.select();
    }
  });
}

function setupProjects(preview) {
  const views = preview.querySelectorAll('.views button');
  const fullImage = preview.querySelector('.project-image');
  let images;
  function showView(index) {
    views.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    const image = images[index].cloneNode();
    image.loading = 'eager';
    fullImage.href = image.src;
    fullImage.replaceChildren(image);
    preview.querySelector('figcaption').textContent = image.dataset.note;
  }
  views.forEach((button, index) => button.addEventListener('click', () => showView(index)));
  for (const link of document.querySelectorAll('.screens')) {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const project = link.closest('.project');
      images = link.querySelectorAll('img');
      preview.querySelector('h2').textContent = project.querySelector('h3').textContent;
      preview.querySelector('.project-link').replaceChildren(project.querySelector('.text-link').cloneNode(true));
      showView(matchMedia('(max-width:740px)').matches ? 1 : 0);
      preview.showModal();
      preview.scrollTop = 0;
    });
  }
  preview.querySelector('.close').addEventListener('click', () => preview.close());
}

if (document.querySelector('#service-title')) setupHome();
const projectPreview = document.querySelector('#project-preview');
if (projectPreview) setupProjects(projectPreview);

const wifiDemo = document.querySelector('.wifi-demo');
if (wifiDemo) {
  const positions = wifiDemo.querySelectorAll('button');
  const caption = wifiDemo.querySelector('p');
  const closed = caption.textContent;
  positions.forEach((button, index) => {
    button.addEventListener('click', () => {
      wifiDemo.classList.toggle('open-air', index === 1);
      positions.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      caption.textContent = index === 0 ? closed :
        'A higher, open position can help the signal reach further. Try the same room again.';
    });
  });
}

// Carry the selected business example into a new Spyder Web brief.
const sampleButtons = document.querySelectorAll('.samples button');
for (const button of sampleButtons) {
  button.addEventListener('click', () => {
    for (const item of sampleButtons) {
      item.setAttribute('aria-pressed', String(item === button));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
    }
    const example = button.getAttribute('aria-controls').slice('sample-'.length);
    document.querySelector('[data-planner]').hash = 'example=' + example;
  });
}

// WhatsApp mark from Simple Icons v13, https://simpleicons.org/
document.querySelector('.symbols').insertAdjacentHTML('beforeend', `
  <symbol id="wa-mark" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </symbol>`);
const whatsapp = document.createElement('a');
whatsapp.className = 'whatsapp';
whatsapp.href = document.querySelector('#contact a[href^="https://wa.me/"]')?.href.split('?')[0] || 'https://wa.me/447396961595';
whatsapp.target = '_blank';
whatsapp.rel = 'noopener noreferrer';
whatsapp.setAttribute('aria-label', 'Message Adam on WhatsApp (opens in a new tab)');
whatsapp.innerHTML = '<svg aria-hidden="true"><use href="#wa-mark"/></svg>';
const checkoutControls = document.querySelector('.checkout .controls');
(checkoutControls || document.body).append(whatsapp);

for (const target of document.querySelectorAll('nav, .about-actions')) {
  const link = whatsapp.cloneNode(true);
  link.setAttribute('aria-label','Message me on WhatsApp (opens in a new tab)');
  link.className = target===navigation ? 'phone-only chat-link' : 'chat-link';
  link.append('Message me on WhatsApp');
  target.append(link);
}

const contact = document.querySelector('#contact');
if (contact) {
  new IntersectionObserver(([entry]) => {
    whatsapp.hidden = entry.isIntersecting;
  }).observe(contact);
}
