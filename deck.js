// Full-screen swatch deck. The picked card grows into a cover in its color; dots switch or go back.
const stage = document.querySelector('.stage');
const home = document.querySelector('.deck-screen');
const cards = [...document.querySelectorAll('.swatch')];
const panels = [...document.querySelectorAll('.panel')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const dots = document.createElement('div');
dots.className = 'dots';
dots.innerHTML = cards.map((c) => `<button type="button" style="--c:${c.style.getPropertyValue('--c')}" data-go="${c.dataset.panel}" aria-label="${c.dataset.name}" title="${c.dataset.name}"></button>`).join('')
  + '<button type="button" class="all" data-go="">All colors</button>';
stage.append(dots);

// Each panel gets a full-screen cover built from its card.
panels.forEach((p) => {
  const card = cards.find((c) => c.dataset.panel === p.id);
  const cover = document.createElement('div');
  cover.className = 'cover-screen';
  cover.innerHTML = `<img src="${card.dataset.img}" alt=""><div><p class="code">${card.dataset.code}</p></div>`;
  cover.lastElementChild.append(p.querySelector('h2'), p.querySelector('.blurb'));
  cover.insertAdjacentHTML('beforeend', '<p class="more-below" aria-hidden="true">Scroll ↓</p>');
  p.prepend(cover);
});

function show(id) {
  const card = cards.find((c) => c.dataset.panel === id);
  home.hidden = !!card;
  panels.forEach((p) => { p.hidden = p.id !== id; });
  dots.hidden = !card;
  document.querySelectorAll('video').forEach((v) => v.pause());
  stage.style.setProperty('--tone', card ? card.style.getPropertyValue('--c') : '#fff');
  stage.classList.toggle('open', !!card);
  document.body.classList.toggle('picking', !card);
  dots.querySelectorAll('[data-go]').forEach((d) => d.setAttribute('aria-pressed', d.dataset.go === id));
  scrollTo({ top: 0, behavior: 'instant' });
}

// A colored sheet expands from the clicked element, then the page underneath changes.
let busy = false;
function go(id, from) {
  if (busy) return;
  const card = cards.find((c) => c.dataset.panel === id);
  const done = () => { history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search); show(id); };
  if (calm || !card || !from) return done();
  busy = true;
  const r = from.getBoundingClientRect();
  const sheet = document.createElement('div');
  sheet.className = 'sheet';
  sheet.style.background = card.style.getPropertyValue('--c');
  document.body.append(sheet);
  sheet.animate(
    [{ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: '0px' },
     { left: '0px', top: '0px', width: `${innerWidth}px`, height: `${innerHeight}px`, borderRadius: '0px' }],
    { duration: 550, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' },
  ).finished.then(() => {
    done();
    return sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' }).finished;
  }).finally(() => { sheet.remove(); busy = false; });
}

cards.forEach((c) => c.addEventListener('click', () => go(c.dataset.panel, c)));
dots.addEventListener('click', (e) => {
  const d = e.target.closest('[data-go]');
  if (d && d.getAttribute('aria-pressed') !== 'true') go(d.dataset.go, d);
});
const linked = location.hash.slice(1);
show(panels.some((p) => p.id === linked) ? linked : '');
if (!calm) stage.classList.add('deal');
