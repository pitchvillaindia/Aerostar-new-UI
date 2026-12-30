/* Aerostar Edge blog */
(() => {
  document.documentElement.classList.add('js');
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* All news always shows every article. A topic link moves its articles to the top and highlights them */
  const links = $$('.topics a'), rows = $$('.news li'), list = $('.news ul');
  const show = topic => {
    links.forEach(a => a.dataset.topic === topic ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const mine = r => r.dataset.topic === topic;
    rows.forEach(r => r.classList.toggle('on', mine(r)));
    list.append(...rows.filter(mine), ...rows.filter(r => !mine(r)));
  };
  $$('[data-topic]').filter(e => e.tagName === 'A').forEach(a => a.addEventListener('click', () => {
    show(a.dataset.topic);
    const on = links.find(l => l.dataset.topic === a.dataset.topic), bar = on.parentElement;
    bar.scrollTo({ left: on.offsetLeft - bar.clientWidth / 2 + on.offsetWidth / 2 });
  }));

  const bar = $('.topics'), top = $('.blog-top');
  const onScroll = () => bar.classList.toggle('stuck', scrollY > top.offsetTop + top.offsetHeight);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Email form: a preview, so nothing is sent */
  $('.mail form').addEventListener('submit', e => { e.preventDefault(); $('.mail .note').hidden = false; });

  const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); x.target.classList.add('in'); } }), { threshold: .12 });
  $$('.reveal').forEach(e => io.observe(e));
})();
