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

function setupHome() {
  const dialog = document.querySelector('dialog');
  const service = document.querySelector('#service');
  const title = document.querySelector('#service-title');
  const statusLine = document.querySelector('#status');
  document.querySelectorAll('[data-service]').forEach(button => {
    button.addEventListener('click', () => {
      title.textContent = button.dataset.service;
      const list = button.closest('article').querySelector('ul').cloneNode(true);
      list.hidden = false;
      document.querySelector('#scope').replaceChildren(list);
      dialog.showModal();
    });
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.querySelector('a').addEventListener('click', () => {
    service.value = title.textContent;
    statusLine.textContent = '';
    dialog.close();
  });

  const form = document.querySelector('form');
  const message = document.querySelector('#message');
  function quoteBody() {
    const name = document.querySelector('#name').value.trim();
    return ['Hi Adam,', '', 'Could you give me a quote for the following?', '',
      ...(service.value ? ['Service: ' + service.value] : []),
      message.value.trim(), '', 'Thanks,', name].join('\r\n');
  }
  form.addEventListener('input', () => {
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
  const email = document.querySelector('#email').textContent.trim();
  const destination = (form.querySelector('.whatsapp-draft') ? 'WhatsApp or ' : '') + 'an email to ' + email + '.';
  const status = form.querySelector('[role="status"]');
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (event.submitter?.value === 'whatsapp') return openWhatsAppDraft(body(), status);
    status.textContent = 'Send the draft in your email app. If it didn’t open, copy the message and email it to ' + email + '.';
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject())
      + '&body=' + encodeURIComponent(body());
  });
  form.querySelector('.copy').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const text = body();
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

if (document.querySelector('#service-title')) setupHome();

document.querySelector('.symbols').insertAdjacentHTML('beforeend', `
  <symbol id="wa-mark" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path fill-rule="evenodd" d="M12 1a11 11 0 1 1-5.3 20.64L.8 23.2l1.59-5.75A11 11 0 0 1 12 1Zm0 1.96a9.04 9.04 0 0 0-7.62 13.9l.23.36-.94 3.27 3.39-.89.34.2A9.04 9.04 0 1 0 12 2.96Z"/>
    <path d="M8.1 6.6c.2-.2.5-.3.8-.3h.65c.32 0 .48.1.64.49l1.02 2.45c.13.3.09.55-.08.78l-.88 1.1c-.15.18-.18.36-.05.58a9.1 9.1 0 0 0 4.07 3.55c.25.1.43.07.6-.14l1.11-1.36c.19-.24.4-.28.7-.15l2.35 1.13c.32.16.41.28.39.6-.05.84-.42 1.64-1.04 2.1-.94.69-2 .87-3.36.44-3.55-1.12-5.73-3.34-7.47-6.06-1.13-1.78-1.02-3.76.55-5.21Z" transform="translate(.25 .4) scale(.94)"/>
  </symbol>`);
const whatsapp = document.createElement('a');
whatsapp.className = 'whatsapp';
whatsapp.href = document.querySelector('#contact a[href^="https://wa.me/"]')?.href || 'https://wa.me/447396961595';
whatsapp.target = '_blank';
whatsapp.rel = 'noopener noreferrer';
whatsapp.setAttribute('aria-label', 'Message Adam on WhatsApp (opens in a new tab)');
whatsapp.innerHTML = '<svg aria-hidden="true"><use href="#wa-mark"/></svg>';
const checkoutControls = document.querySelector('.checkout .controls');
(checkoutControls || document.body).append(whatsapp);

const contact = document.querySelector('#contact');
if (contact) {
  new IntersectionObserver(([entry]) => {
    whatsapp.hidden = entry.isIntersecting;
  }).observe(contact);
}
