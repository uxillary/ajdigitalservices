const find = document.querySelector('#search-guides');
if (find) {
  const filters = document.querySelector('.filters');
  const topics = [...filters.querySelectorAll('button')];
  const cards = [...document.querySelectorAll('.catalogue a')];
  const empty = document.querySelector('#empty');
  const normalise = text => text.toLowerCase().replace(/wi[\s‑-]?fi/g, 'wifi')
    .replace(/e-mail/g, 'email').replace(/[^a-z0-9]+/g,' ').trim();
  const keywords = cards.map(card => normalise(card.textContent + ' ' + card.dataset.search));

  function showGuides(topic) {
    if (topic) topics.forEach(button => button.setAttribute('aria-pressed', String(button === topic)));
    const group = filters.querySelector('[aria-pressed=true]').dataset.filter;
    const ignore = ['how','can','do','i','my','to','a','the','is','why','on','in','for','it','with','make','and'];
    const words = normalise(find.value).split(' ').filter(word => !ignore.includes(word));
    let visible = 0;
    cards.forEach((card, i) => {
      card.hidden = (group !== '' && group !== card.dataset.group) || !words.every(word => keywords[i].includes(word));
      if (!card.hidden) visible++;
    });
    empty.hidden = visible > 0;
    document.querySelector('#count').textContent = visible + (visible === 1 ? ' guide' : ' guides');
  }

  filters.hidden = find.parentElement.hidden = false;
  find.addEventListener('input', () => showGuides());
  topics.forEach(button => button.addEventListener('click', () => showGuides(button)));
  empty.querySelector('button').addEventListener('click', () => {
    find.value = '';
    showGuides(topics[0]);
    find.focus();
  });
  window.addEventListener('pageshow', () => showGuides());
} else {
  document.querySelector('.utilities').hidden = false;
  document.querySelector('#print-guide').addEventListener('click', () => window.print());
  document.querySelector('#copy-link').addEventListener('click', async () => {
    const result = document.querySelector('#share-status');
    try {
      await navigator.clipboard.writeText(location.href);
      result.textContent = 'Guide link copied.';
    } catch {
      const input = document.createElement('input');
      input.readOnly = true;
      input.value = location.href;
      input.setAttribute('aria-label','Guide link to copy');
      result.replaceChildren('Select and copy this link.',input);
      input.select();
    }
  });

  const controls = document.querySelector('.controls');
  if (controls) {
    const buttons = controls.querySelectorAll('button');
    const explanations = document.querySelectorAll('.explanation p');
    controls.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach((choice,i) => {
        choice.setAttribute('aria-pressed',String(choice === button));
        document.getElementById(choice.getAttribute('aria-controls')).hidden = choice !== button;
        explanations[i].hidden = choice !== button;
      });
    }));
  }
  const size = document.querySelector('#size');
  if (size) {
    size.parentElement.hidden = false;
    const resize = () => { document.querySelector('#sample').style.fontSize = size.value + 'px'; };
    size.addEventListener('input',resize);
    resize();
  }
  const router = document.querySelector('.wifi-demo .switch');
  if (router) router.hidden = false;
}
