const search = document.querySelector('#search');
const field = document.querySelector('#domain');
const feedback = document.querySelector('#feedback');
const results = document.querySelector('#results');
const matches = document.querySelector('#matches');
const desktop = matchMedia('(min-width: 921px)');
const hero = document.querySelector('.hero');
const resultsTitle = document.querySelector('#results-title');
const tip = document.querySelector('#results .tip');
function positionSearch() {
  if (desktop.matches && matches.childElementCount) {
    if (!results.contains(search)) resultsTitle.after(search);
    hero.hidden = true;
  } else {
    hero.hidden = false;
    if (results.contains(search)) document.querySelector('.rates').before(search);
    results.hidden = !matches.childElementCount;
  }
}
desktop.addEventListener('change', positionSearch);
const requestDialog = document.querySelector('dialog');
const choice = document.querySelector('#choice');
const estimate = document.querySelector('#estimate');
const extra = document.querySelector('#extra');
const plan = document.querySelector('#plan');
function updatePlanLink() {
  const email = extra.value.toLowerCase().includes('email');
  plan.href = '/spyder-web#domain=' + encodeURIComponent(choice.textContent)
    + (email ? '&email=yes' : '') + (choice.dataset.price === 'review' ? '&price=review' : '');
}
extra.addEventListener('change', updatePlanLink);
document.querySelector('#uk-rate').textContent = pounds(domainRates['co.uk']);
document.querySelector('#com-rate').textContent = pounds(domainRates.com);
const messages = {
  taken: 'Already in use',
  available: 'Available at last check',
  review: 'Special pricing or checks required',
  provisional: 'No DNS records found. Availability still needs checking.',
  unknown: 'Check unavailable · I can check this manually'
};

// A DNS miss is never proof that a name can be registered.
async function checkDNS(domain, signal) {
  try {
    const response = await fetch('https://dns.google/resolve?type=NS&name=' + domain, {
      signal, referrerPolicy: 'no-referrer', credentials: 'omit'
    });
    if (!response.ok) return 'unknown';
    const data = await response.json();
    if (data.Status === 0 && data.Answer?.some(record => record.type === 2)) return 'taken';
    if (data.Status === 3) return 'provisional';
  } catch { /* Offer a manual check below. */ }
  return 'unknown';
}

async function checkNames(label, domains, signal) {
  if (location.protocol !== 'file:') {
    try {
      const response = await fetch('api/domains?label=' + label, { signal, cache: 'no-store' });
      if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
        const data = await response.json();
        if (data.source === 'registrar') return data;
      }
    } catch { /* Static hosting may not have a registrar endpoint. */ }
  }
  const states = await Promise.all(domains.map(name => checkDNS(name, signal)));
  return { source: 'dns', states: Object.fromEntries(domains.map((name, i) => [name, states[i]])) };
}

function showMatch(domain, status) {
  const row = document.querySelector('#match').content.firstElementChild.cloneNode(true);
  const state = Object.hasOwn(messages, status) ? status : 'unknown';
  const rate = pounds(domainRates[domain.slice(domain.indexOf('.') + 1)]);
  row.dataset.state = state;
  row.querySelector('h3').textContent = domain;
  row.querySelector('.state').textContent = messages[state];
  const button = row.querySelector('button');
  if (state === 'taken') {
    row.querySelector('.result-icon').innerHTML = '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></svg>';
    row.querySelector('strong').remove();
    button.className = 'btn outline wide-only';
    button.textContent = 'Try another name';
    button.addEventListener('click', () => {
      field.focus();
      field.select();
    });
  } else {
    const special = state === 'review';
    row.querySelector('strong').textContent = special ? 'Price on request' : rate + ' / year';
    if (state !== 'available') button.textContent = 'Ask Adam to check';
    button.setAttribute('aria-label', button.textContent + ' for ' + domain);
    button.addEventListener('click', () => {
      choice.textContent = domain;
      choice.dataset.price = state;
      updatePlanLink();
      estimate.hidden = special;
      document.querySelector('#first-rate').textContent = rate;
      document.querySelector('#renewal-rate').textContent = rate + ' / yr';
      document.querySelector('#price-note').textContent = special
        ? 'I’ll confirm the price and any extra requirements before you decide.'
        : 'Standard rates. I’ll confirm availability and price before you pay.';
      document.querySelector('#status').textContent = '';
      requestDialog.showModal();
    });
  }
  matches.append(row);
}

let pending;
function resetSearch() {
  pending?.abort();
  // While editing on desktop, keep the form in place and clear stale results.
  results.hidden = !results.contains(search);
  matches.replaceChildren();
  tip.hidden = true;
  document.querySelector('#explanation').textContent = '';
  field.removeAttribute('aria-invalid');
  feedback.textContent = '';
  feedback.className = '';
}
field.addEventListener('input', resetSearch);
search.addEventListener('submit', async event => {
  event.preventDefault();
  resetSearch();
  const input = field.value.trim().toLowerCase();
  const parsed = /^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(?:\.(co\.uk|com))?$/.exec(input);
  if (!parsed || input.startsWith('xn--')) {
    field.setAttribute('aria-invalid', 'true');
    feedback.className = 'error';
    feedback.textContent = 'Enter a name like fife-flowers or fife-flowers.co.uk. Use 1–63 letters or numbers, with hyphens only in the middle. We check .co.uk and .com.';
    field.focus();
    return;
  }
  const label = parsed[1];
  const domains = Object.keys(domainRates).map(tld => label + '.' + tld);
  if (parsed[2] === 'com') domains.reverse();
  feedback.textContent = 'Checking both names…';
  pending = new AbortController();
  const current = pending;
  const signal = AbortSignal.any([current.signal, AbortSignal.timeout(9000)]);
  const data = await checkNames(label, domains, signal);
  if (current.signal.aborted) return;
  feedback.textContent = '';
  matches.replaceChildren();
  for (const name of domains) showMatch(name, data.states?.[name]);
  const taken = domains.every(name => data.states?.[name] === 'taken');
  tip.hidden = taken || !domains.some(name => data.states?.[name] === 'taken');
  document.querySelector('#explanation').textContent = taken
    ? 'Both names look taken. Try adding your town or a word describing what you do.'
    : data.source === 'registrar'
      ? 'Registration is first come, first served. I’ll check again before you pay.'
      : 'This is a preliminary DNS check. A name without records may still be registered. I’ll confirm availability and pricing before you pay.';
  results.hidden = false;
  positionSearch();
  resultsTitle.focus({ preventScroll: true });
  if (desktop.matches) window.scrollTo(0, 0);
  else results.scrollIntoView({ block: 'start' });
});

requestDialog.querySelector('.close').addEventListener('click', () => requestDialog.close());
setupDraft(document.querySelector('#registration'), () => 'Domain request – ' + choice.textContent, () => [
  'Hi Adam,', '',
  choice.dataset.price === 'available' ? 'I’d like to register ' + choice.textContent + ' for one year.'
    : 'Could you check ' + choice.textContent + ' for a one-year registration?',
  'Please confirm availability, the registration price and the renewal price.',
  ...(extra.value ? ['Please also quote for ' + extra.value.toLowerCase() + '.'] : []),
  ...(discoveryLine() ? ['',discoveryLine()] : []),
  '', 'Thanks,', document.querySelector('#customer').value.trim()
].join('\r\n'));
