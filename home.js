/* Aerostar Edge home page: offers, filters and job goals. Loads after script.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Offers move only when the visitor swipes or taps */
  const deck = $('.deck'), prev = $('.prev'), next = $('.next');
  const ends = () => { prev.disabled = deck.scrollLeft < 4; next.disabled = deck.scrollLeft > deck.scrollWidth - deck.clientWidth - 4; };
  const slide = d => deck.scrollBy({ left: d * deck.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => slide(-1)); next.addEventListener('click', () => slide(1));
  deck.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

  /* Role and course filters */
  $$('.picks').forEach(p => {
    const list = $('#' + p.dataset.list), items = $$('li', list), buttons = $$('button', p);
    buttons.forEach(b => b.addEventListener('click', () => {
      buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
      items.forEach(i => { i.hidden = b.dataset.k !== 'all' && i.dataset.k !== b.dataset.k; });
      list.classList.toggle('some', b.dataset.k !== 'all');
    }));
  });

  /* Job goals: each button lists its courses in data-c, in order. Names and links come from "Explore all courses" */
  const KEYS = ['comm', 'eng', 'ai', 'dm', 'da', 'cy', 'cl'];
  const course = Object.fromEntries($$('#all-list li').map((li, i) => [KEYS[i], { name: $('h3', li).textContent, href: $('a', li).getAttribute('href') }]));
  const tabs = $$('.goal-tabs button'), card = $('.job-card');
  const pick = t => {
    tabs.forEach(x => { x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1; });
    card.setAttribute('aria-labelledby', t.id); $('h3', card).textContent = t.textContent;
    $('ol', card).replaceChildren(...t.dataset.c.split(',').map(k => {
      const li = document.createElement('li'), a = document.createElement('a');
      a.href = course[k].href; a.textContent = course[k].name; li.append(a); return li;
    }));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); pick(n);
    });
  });
})();
