// Section order lives in state.blocks, shared with estimates and both briefs.
const pageBuilder = (()=>{
  const paths = {
    grip:'M8 5h.1M16 5h.1M8 12h.1M16 12h.1M8 19h.1M16 19h.1',
    up:'M12 20V4m-6 6 6-6 6 6',
    down:'M12 4v16m6-6-6 6-6-6',
    home:'M2 11 12 3l10 8m-17-2v12h14V9M10 21v-7h4v7',
    services:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    person:'M16 8a4 4 0 1 0-8 0 4 4 0 1 0 8 0M4 21v-2q0-5 8-5t8 5v2',
    gallery:'M3 4h18v16H3zM3 15l6-5 5 5 3-3 4 4M15 8h.1',
    tag:'M3 3h9l10 10-9 9L3 12zM8 8h.1',
    faq:'M3 4h18v14H9l-6 4zM9 9a3 3 0 1 1 4 2.6L12 13m0 2h.1',
    mail:'M2 5h20v14H2zM2 6l10 8L22 6',
    pin:'M12 22S4 14 4 10a8 8 0 0 1 16 0q0 5-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    calendar:'M3 6h18v15H3zM7 3v6M17 3v6M3 11h18m-14 5h3',
    plant:'M12 22V9M12 17Q3 17 3 9q9 1 9 8ZM12 14q0-8 9-9-1 9-9 9ZM12 9Q8 6 12 1q4 5 0 8ZM5 22h14',
    gate:'M3 21V10a9 9 0 0 1 18 0v11H3ZM6 21V10a6 6 0 0 1 12 0v11M6 14h12M9 14v7m3-7v7m3-7v7M12 4V1M8 5 6 3M16 5l2-2M18 9l3-1M6 9 3 8',
    sun:'M1 16Q7 11 13 18l5 4M23 15q-6-3-11 2M3 21l5-3M7 14a5 5 0 1 1 10 0M12 2v2M4 5l2 2m12 0 2-2M1 11h2m18 0h2'
  };
  const glyph = key=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[key]+'"/></svg>';
  const symbols = ['services','person','gallery','tag','faq','mail','pin','calendar'];
  const history = [];
  let selected = -1;
  const title = i=>i<0 ? 'Homepage intro' : featureName(features[i]);
  const cost = i=>prices.sections[features[i]] ? '+'+pounds(prices.sections[features[i]]) : 'Included';
  const example = ()=>samples[state.example];
  const brand = ()=>wording('brand-name') || example().brand;
  const el = (name,text,cls)=>{
    const node = document.createElement(name);
    if (text!==undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const button = (text,cls,action)=>{
    const b = el('button',text,cls);
    b.type = 'button';
    b.onclick = action;
    return b;
  };
  function photo(index) {
    const {photos,selected} = media;
    if (photos.length) return photos[(selected+index)%photos.length].src;
    const alt = {garden:'forma',forma:'garden',trade:'forma'};
    const key = example().photo;
    return 'assets/'+(index===1 && alt[key] || key)+'.webp';
  }

  // Sample content only. Uploaded photos stay in the browser and the existing brief flow.
  const descriptions = [
    ['Explore a landscape with a guide.','Get to know the area.','Choose your next adventure.'],
    ['Plan a new space.','Bring the rooms together.','Explore the possibilities on site.'],
    ['Refresh the interior and exterior.','Protect the finish.','Arrange a visit at your door.'],
    ['A plan for the way you use your garden.','Colour and texture through the seasons.','A fresh pair of eyes on your outdoor space.'],
    ['Make the most of every corner.','Plan a kitchen around your day.','Give existing pieces a new life.'],
    ['Something warm from the oven.','Find your favourite roast.','Take a seat and stay a while.'],
    ['Find a cut that suits you.','Explore shades and tones.','Choose a finish for the occasion.'],
    ['Build a strength routine.','Train alongside others.','Set your own goals.'],
    ['Choose your priorities.','Turn ideas into a plan.','Talk through the next step.']
  ];
  function section(i) {
    const site = example();
    const node = el('section',undefined,'web-part part-'+i);
    node.dataset.part = i;
    const heading = (label,text)=>{
      const head = el('div',undefined,'web-heading');
      head.append(el('b',label),el('h3',text));
      node.append(head);
      return head;
    };
    const garden = site.photo==='garden';
    switch(features[i]) {
      case 'Services': {
        heading(title(i), 'How we can help');
        const cards = el('div',undefined,'web-offers');
        site.highlights.forEach((text,j)=>{
          const card = el('article');
          card.innerHTML = garden ? glyph(['gate','plant','sun'][j]) : icon([profiles[state.example].mark,'compass','fold'][j]);
          card.append(el('h4',text),el('p',descriptions[state.example][j]));
          cards.append(card);
        });
        node.append(cards);
        break;
      }
      case 'About us': {
        const img = el('img');
        img.alt = '';
        img.src = photo(1);
        node.append(img);
        const head = heading(title(i),garden?'Rooted in Scotland':brand());
        head.append(el('p',garden?'We start with a walk around your garden. We look at the light, the soil and the places you like to sit.':site.text));
        if (state.blocks.includes('Enquiry form')) head.append(link(5,'Get in touch →'));
        break;
      }
      case 'Gallery': {
        heading(title(i),'A closer look');
        const pictures = el('div',undefined,'web-pictures');
        for (let n=0;n<Math.max(3,media.photos.length);n++) {
          const img = el('img');
          img.alt = 'Photo '+(n+1);
          img.src = photo(n);
          if (n>0 && img.src===pictures.querySelector('img').src) {
            img.style.objectPosition = n===1?'5% 30%':'95% 70%';
            img.style.transformOrigin = img.style.objectPosition;
            img.style.transform = 'scale(1.55)';
          }
          const zoom = button('', '',()=>{
            $('#page-photo img').src = img.src;
            $('#page-photo img').alt = img.alt;
            $('#page-photo').showModal();
          });
          zoom.setAttribute('aria-label','Enlarge photo '+(n+1));
          zoom.append(img);
          pictures.append(zoom);
        }
        node.append(pictures);
        break;
      }
      case 'Prices': {
        heading(title(i),title(i)==='Menu & prices'?'On the menu':'Prices');
        for (const text of site.highlights) {
          const row = el('div',text,'web-price');
          row.append(el('b','On request'));
          node.append(row);
        }
        break;
      }
      case 'FAQs': {
        heading('FAQs','Common questions');
        for (const [q,a] of [
          ['What do you offer?',site.highlights.join(' · ')],
          ['How can I find out more?',site.text],
          ['How do I get started?',state.blocks.includes('Enquiry form')?'Use the enquiry form to tell us what you need.':'Contact us to discuss your plans.']
        ]) {
          const item = el('details');
          item.append(el('summary',q),el('p',a));
          node.append(item);
        }
        break;
      }
      case 'Enquiry form': {
        const head = heading('Get in touch',garden?'Tell us about your garden':'Get in touch');
        head.append(el('p','Example form · Nothing will be sent.'));
        const form = el('div');
        form.append(el('div','Your name','web-input'),el('div','Your message','web-input'),demoButton('Send enquiry →'));
        node.append(form);
        break;
      }
      case 'Map': {
        heading('Location','Find us').append(el('p','Illustrative map'));
        const figure = el('div',undefined,'web-map');
        figure.innerHTML = '<svg viewBox="0 0 240 100" aria-hidden="true"><path fill="#afcfd6" stroke="none" d="M0 0h240v15Q132 3 80 31T0 25Z"/><path stroke="white" stroke-width="5" d="M-5 74 240 30M5 36l97 38 36 30M62 100l90-80M189 100l-7-86M147 27l97 43"/><path fill="#1b503d" d="M120 70Q85 32 120 30Q155 32 120 70Z"/><circle fill="white" cx="120" cy="45" r="6"/></svg>';
        node.append(figure);
        break;
      }
      case 'Booking link':
        heading('Bookings','Choose a time');
        node.append(demoButton('Book a visit →'));
        break;
    }
    return node;
  }

  function demoButton(text) {
    const b = button(text,'web-cta',()=>{
      b.textContent = 'Preview only';
      setTimeout(()=>b.textContent=text,2200);
    });
    return b;
  }
  function link(i,text,cls) {
    return button(text,cls,()=>navigate(i));
  }

  function navigate(index) {
    selected = index;
    const page = $('#site-page');
    const target = page.querySelector('[data-part="'+index+'"]');
    if (!target) return;
    page.querySelector('.web-menu')?.remove();
    page.querySelector('.burger')?.setAttribute('aria-expanded','false');
    const top = target.getBoundingClientRect().top-page.getBoundingClientRect().top+page.scrollTop;
    page.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    for (const row of all('#section-list .part-row')) {
      row.querySelector('.part-jump').setAttribute('aria-current',String(Number(row.dataset.index)===index));
    }
  }

  function applyStyle(node) {
    node.style.setProperty('--web-button-ink',contrast(accent()));
    node.style.setProperty('--web-font',['inherit','Georgia,serif','inherit','inherit','Georgia,serif','inherit'][state.font]);
    node.style.setProperty('--web-weight',[730,400,900,350,400,900][state.font]);
    node.style.setProperty('--web-slant',[2,4].includes(state.font)?'italic':'normal');
    node.style.setProperty('--web-round',['10cqw','1cqw','0'][state.corner]);
    node.dataset.surface = state.surface;
    node.dataset.photo = state.photo;
  }
  function buildPage(page) {
    const intro = el('div',undefined,'web-intro');
    intro.dataset.part = -1;
    renderLook(intro,state.theme);
    const site = intro.firstElementChild;
    site.removeAttribute('aria-hidden');
    site.querySelector('.sim-highlights').remove();
    site.querySelector('.slide').remove();
    const indices = state.blocks.map(label=>features.indexOf(label));
    const links = site.querySelector('.sim-links');
    links.replaceChildren(...indices.filter(i=>i!==5).slice(0,3).map(i=>link(i,title(i))));
    const contact = site.querySelector('.contact');
    if (indices.includes(5)) contact.replaceWith(link(5,'Get in touch ↗','contact'));
    else contact.remove();
    const menu = button('☰','burger',()=>{
      const old = page.querySelector('.web-menu');
      menu.setAttribute('aria-expanded',String(!old));
      if (old) return old.remove();
      const list = el('div',undefined,'web-menu');
      list.append(...indices.map(i=>link(i,title(i))));
      site.querySelector('.mock-nav').append(list);
    });
    menu.setAttribute('aria-label','Example navigation');
    menu.setAttribute('aria-expanded','false');
    if (!indices.length) menu.hidden = true;
    site.querySelector('.burger').replaceWith(menu);
    const action = site.querySelector('.sim-action');
    const target = [7,2,3,5].find(i=>indices.includes(i) && (
      (i===7 && $('#goal').selectedIndex===5) || (i===2 && $('#goal').selectedIndex===3) ||
      (i===3 && state.example===5) || i===5)) ?? indices[0];
    if (target!==undefined) {
      const cta = link(target,action.textContent,'sim-action');
      cta.insertAdjacentHTML('beforeend',icon('arrow'));
      action.replaceWith(cta);
    } else action.hidden = true;
    const footer = el('div',undefined,'web-footer');
    footer.append(el('b',brand()),link(-1,'Back to top ↑'));
    page.replaceChildren(intro,...indices.map(section),footer);
    applyStyle(page);
    fitSample(site,$('#browser').classList.contains('mobile'));
  }
  function preview() {
    const page = $('#site-page');
    const show = !serviceOnly() && (state.step===FEATURES || (enlarged.open && state.step>FEATURES));
    stage.classList.toggle('whole-page',show);
    page.hidden = !show;
    $('.live').textContent = show && enlarged.open ? 'Visitor view' : 'Live preview';
    if (!show) {
      page.replaceChildren();
      return;
    }
    const top = page.scrollTop;
    buildPage(page);
    page.scrollTop = top;
  }

  function record() {
    history.push({blocks:state.blocks,selected});
    if (history.length>30) history.shift();
  }
  function change(blocks,index) {
    state.blocks = blocks;
    selected = index;
    refresh();
    navigate(index);
  }
  function move(index,to) {
    const copy = state.blocks.slice();
    const from = copy.indexOf(features[index]);
    if (from<0 || from===to || to<0 || to>=copy.length) return;
    record();
    copy.splice(to,0,copy.splice(from,1)[0]);
    change(copy,index);
  }
  function rows() {
    const order = [-1,...state.blocks.map(label=>features.indexOf(label))];
    if (!order.includes(selected)) selected = -1;
    $('#section-list').replaceChildren(...order.map((i,j)=>{
      const row = el('div',undefined,'part-row');
      row.dataset.index = i;
      const grip = el('span',undefined,'part-grip');
      if (j) grip.innerHTML = glyph('grip');
      const jump = link(i,'','part-jump');
      jump.setAttribute('aria-current',String(selected===i));
      const symbol = el('i');
      symbol.innerHTML = glyph(i<0?'home':symbols[i]);
      const label = el('span',title(i));
      label.append(el('small',i<0?'Top of page':cost(i)));
      jump.append(symbol,label);
      row.append(grip,jump);
      if (!j) {
        row.insertAdjacentHTML('beforeend',icon('pin'));
        return row;
      }
      for (const [key,delta] of [['up',-1],['down',1],['remove',0]]) {
        const control = button('','part-'+key,()=>{
          if (delta) move(i,j-1+delta);
          else {
            record();
            change(state.blocks.filter(x=>x!==features[i]),order[j+1]??order[j-1]);
          }
          const active = $('#section-list [aria-current=true]');
          const next = active.parentNode.querySelector('.part-'+key+':enabled');
          (delta && next || active).focus({preventScroll:true});
          reveal(active);
        });
        control.setAttribute('aria-label',delta?'Move '+title(i)+' '+key:'Remove '+title(i));
        control.innerHTML = delta?glyph(key):icon('plus');
        control.disabled = (delta===-1 && j===1) || (delta===1 && j===order.length-1);
        row.append(control);
      }
      return row;
    }));
    $('#undo-section').disabled = !history.length;
    $('#add-section').hidden = state.blocks.length===features.length;
  }

  function showPicker() {
    const cards = $('#section-cards');
    const suggested = profile()?.picks || [];
    const rank = label=>suggested.includes(label)?suggested.indexOf(label):features.length;
    const available = features.filter(x=>!state.blocks.includes(x)).sort((a,b)=>rank(a)-rank(b));
    cards.replaceChildren(...available.map(label=>{
      const i = features.indexOf(label);
      const item = el('div',undefined,'part-choice');
      const thumb = el('div',undefined,'part-picture');
      applyStyle(thumb);
      thumb.inert = true;
      thumb.append(section(i));
      const pick = button(title(i),'',()=>{
        const copy = state.blocks.slice();
        const at = copy.indexOf('Enquiry form');
        copy.splice(at===-1?copy.length:at,0,label);
        $('#section-picker').close();
        record();
        change(copy,i);
        const jump = $('#section-list [aria-current=true]');
        jump.focus({preventScroll:true});
        reveal(jump);
      });
      pick.append(el('small',cost(i)));
      if (suggested.includes(label)) item.classList.add('suggested');
      item.append(thumb,pick);
      return item;
    }));
    $('#section-picker').showModal();
    $('#section-picker').scrollTop = 0;
  }
  function reveal(control) {
    const box = control.getBoundingClientRect();
    const top = getComputedStyle($('.workspace')).display==='block'?stage.getBoundingClientRect().bottom:0;
    const bottom = $('.checkout').getBoundingClientRect().top;
    if (box.top<top) window.scrollBy(0,box.top-top-8);
    else if (box.bottom>bottom) window.scrollBy(0,box.bottom-bottom+8);
  }
  function sheet() {
    const estimate = calculateEstimate();
    $('#sheet-title').textContent = brand();
    $('#design-sheet .sheet-label').textContent = wording('brand-name') ? 'Spyder Web · Design brief' : 'Spyder Web · Example design';
    $('#sheet-project').textContent = [profile()?.type || $('#custom-type').value,$('#project').value,pageLabels[$('#size').selectedIndex]].filter(Boolean).join(' · ');
    const cover = $('#sheet-cover');
    renderLook(cover,state.theme);
    $('#sheet-swatches').replaceChildren(...['var(--dark)',accent(),'var(--tint)','color-mix(in srgb,var(--tint) 50%,white)','#fff'].map(colour=>{
      const band = el('i');
      band.style.background = colour;
      return band;
    }));
    $('#sheet-style').textContent = [themes[state.theme].name,paletteName()+' '+accent(),fonts[state.font]+' headings',layouts[state.layout]+' layout',menus[state.menu]+' navigation'].join(' · ');
    $('#sheet-order').replaceChildren(...[title(-1),...state.blocks.map(featureName)].map((label,i)=>el('li',(i+1)+' · '+label)));
    $('#sheet-prices').replaceChildren(...[...estimate.rows,[estimate.label,estimate.amount]].map(([label,price])=>{
      const row = el('div',label);
      row.append(el('b',price));
      return row;
    }));
    $('#sheet-terms').textContent = estimate.terms+' Adam will confirm the final quote before work starts.';
    $('#design-sheet').showModal();
    $('#design-sheet').scrollTop = 0;
    fitSample(cover.firstElementChild,false);
  }
  function init() {
    $('#add-section').onclick = showPicker;
    $('#visit-page').onclick = ()=>{
      if (phone.matches && !$('#browser').classList.contains('mobile')) {
        $('.devices button:last-child').click();
        enlarged.addEventListener('close',()=>$('.devices button:first-child').click(),{once:true});
      }
      $('#zoom').click();
    };
    $('#undo-section').onclick = ()=>{
      const last = history.pop();
      if (last) change(last.blocks,last.selected);
    };
    for (const b of all('[data-sheet]')) b.onclick = sheet;
    $('#print-page').onclick = ()=>window.print();
    $('#edit-page').onclick = ()=>{
      $('#design-sheet').close();
      go(FEATURES);
    };
    const list = $('#section-list');
    list.onpointerdown = event=>{
      if (event.button!==0 || !event.target.closest('.part-grip')) return;
      const row = event.target.closest('.part-row');
      const index = Number(row.dataset.index);
      if (index<0) return;
      let to = -1;
      row.setPointerCapture(event.pointerId);
      row.classList.add('dragging');
      row.onpointermove = e=>{
        const target = document.elementFromPoint(e.clientX,e.clientY)?.closest('.part-row');
        list.querySelector('.drop')?.classList.remove('drop');
        to = target?state.blocks.indexOf(features[target.dataset.index]):-1;
        if (to>=0 && target!==row) target.classList.add('drop');
      };
      row.onlostpointercapture = ()=>{
        row.classList.remove('dragging');
        list.querySelector('.drop')?.classList.remove('drop');
        row.onpointerup = row.onpointermove = null;
      };
      row.onpointerup = ()=>move(index,to);
    };
    const observer = new ResizeObserver(()=>{
      const page = $('#site-page .sim-sample');
      if (page) fitSample(page,$('#browser').classList.contains('mobile'));
      const cover = $('#sheet-cover .sim-sample');
      if (cover) fitSample(cover,false);
    });
    observer.observe($('#site-page'));
    observer.observe($('#sheet-cover'));
  }
  function refreshPage() {
    if (state.step===FEATURES) rows();
    else selected = -1;
    preview();
  }
  return {init,refresh:refreshPage,preview,reset:()=>{ history.length = 0; selected = -1; }};
})();
