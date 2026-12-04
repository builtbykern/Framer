// Setter prototype behaviour. Each block notes the Framer feature it stands in for.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('still');

  // images are inlined once and shared by every page
  $$('img[data-img]').forEach(i => { const u = window.IMG[i.dataset.img]; if (u) i.src = u; });

  // ---- pages (in Framer: real pages) ----
  const pages = $$('.page');
  const balls = [];
  function go() {
    const path = location.hash.replace(/^#/, '') || '/';
    const page = pages.find(p => p.dataset.route === path) || pages.find(p => p.dataset.route === '/404');
    pages.forEach(p => { p.hidden = p !== page; p.classList.remove('in'); });
    document.title = page.dataset.title;
    document.body.dataset.route = page.dataset.route;
    document.body.classList.remove('menu-open');
    const sec = '/' + path.split('/')[1];
    $$('.nav .links a').forEach(a => a.getAttribute('href') === '#' + sec ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    window.scrollTo(0, 0);
    requestAnimationFrame(() => { page.classList.add('in'); balls.forEach(b => b.home(false)); });
  }
  addEventListener('hashchange', go);

  // ---- mobile menu (in Framer: overlay) ----
  $$('[data-menu]').forEach(b => b.addEventListener('click', () => document.body.classList.toggle('menu-open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('menu-open'); });

  // ---- the ball (in Framer: drag effect with limits and momentum) ----
  function Ball(card) {
    const el = $('.tball', card); if (!el) return;
    let x = 0, y = 0, vx = 0, vy = 0, raf = 0, dragging = false, last = null, r = 48;
    const slot = $('[data-ball-slot]', card);
    const size = () => { r = el.offsetWidth / 2; return [card.clientWidth, card.clientHeight]; };
    const put = anim => { el.style.transition = anim && !reduced() ? 'transform .7s cubic-bezier(.2,.9,.2,1)' : 'none'; el.style.transform = `translate(${x - r}px,${y - r}px)`; };
    const homePos = () => {
      if (slot) { const c = card.getBoundingClientRect(), b = slot.getBoundingClientRect(); el.style.width = el.style.height = b.width + 'px'; size(); return [b.left - c.left + b.width / 2, b.top - c.top + b.height / 2]; }
      const cs = getComputedStyle(card), m = card.dataset.mode || 'day', [w, h] = size(); return [parseFloat(cs.getPropertyValue('--bx-' + m)) * w, parseFloat(cs.getPropertyValue('--by-' + m)) * h];
    };
    const home = anim => { cancelAnimationFrame(raf); vx = vy = 0; if (!card.clientWidth) return; [x, y] = homePos(); put(anim); };
    const step = t0 => now => {
      const dt = Math.min(32, now - t0) / 1000, [w, h] = size();
      x += vx * dt; y += vy * dt;
      if (x < r) { x = r; vx = -vx * .55; } else if (x > w - r) { x = w - r; vx = -vx * .55; }
      if (y < r) { y = r; vy = -vy * .55; } else if (y > h - r) { y = h - r; vy = -vy * .55; }
      const f = Math.pow(.12, dt); vx *= f; vy *= f;
      put(false);
      if (Math.hypot(vx, vy) > 12) raf = requestAnimationFrame(step(now));
    };
    el.addEventListener('pointerdown', e => {
      if (reduced()) return;
      dragging = true; cancelAnimationFrame(raf); el.setPointerCapture(e.pointerId);
      last = { x: e.clientX, y: e.clientY, t: performance.now() }; vx = vy = 0; card.classList.add('thrown');
    });
    el.addEventListener('pointermove', e => {
      if (!dragging) return;
      const now = performance.now(), dt = Math.max(1, now - last.t) / 1000, dx = e.clientX - last.x, dy = e.clientY - last.y, [w, h] = size();
      x = Math.min(w - r, Math.max(r, x + dx)); y = Math.min(h - r, Math.max(r, y + dy));
      vx = .6 * vx + .4 * dx / dt; vy = .6 * vy + .4 * dy / dt;
      last = { x: e.clientX, y: e.clientY, t: now }; put(false);
    });
    const up = () => { if (!dragging) return; dragging = false; if (performance.now() - last.t > 90) vx = vy = 0; raf = requestAnimationFrame(step(performance.now())); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    addEventListener('resize', () => home(false));
    balls.push({ home, card });
    return { home };
  }
  $$('[data-ball]').forEach(Ball);

  // ---- loose pieces: the notes and the photo (in Framer: drag effect, constrained to the parent, with momentum) ----
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  $$('[data-loose]').forEach(el => {
    const box = el.closest('[data-loosebox]'); if (!box) return;
    let dx = 0, dy = 0, vx = 0, vy = 0, last = null, raf = 0, dragging = false, L = null;
    const put = () => { el.style.setProperty('--dx', dx + 'px'); el.style.setProperty('--dy', dy + 'px'); };
    const limits = () => { const b = box.getBoundingClientRect(), r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; return { x0: dx + b.left - cx, x1: dx + b.right - cx, y0: dy + b.top - cy, y1: dy + b.bottom - cy }; };
    el.addEventListener('pointerdown', e => {
      if (reduced()) return;
      dragging = true; cancelAnimationFrame(raf); el.setPointerCapture(e.pointerId); el.classList.add('dragging'); box.classList.add('touched');
      L = limits(); last = { x: e.clientX, y: e.clientY, t: performance.now() }; vx = vy = 0;
    });
    el.addEventListener('pointermove', e => {
      if (!dragging) return;
      const now = performance.now(), dt = Math.max(1, now - last.t) / 1000, mx = e.clientX - last.x, my = e.clientY - last.y;
      dx = clamp(dx + mx, L.x0, L.x1); dy = clamp(dy + my, L.y0, L.y1);
      vx = .6 * vx + .4 * mx / dt; vy = .6 * vy + .4 * my / dt; last = { x: e.clientX, y: e.clientY, t: now }; put();
    });
    const up = () => {
      if (!dragging) return; dragging = false; el.classList.remove('dragging');
      if (performance.now() - last.t > 90) vx = vy = 0;
      let t0 = performance.now();
      const step = now => { const dt = Math.min(32, now - t0) / 1000; t0 = now; dx = clamp(dx + vx * dt, L.x0, L.x1); dy = clamp(dy + vy * dt, L.y0, L.y1); const f = Math.pow(.015, dt); vx *= f; vy *= f; put(); if (Math.hypot(vx, vy) > 14) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });

  // ---- things that draw themselves when they come into view (in Framer: appear effect) ----
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('inview'); io.unobserve(en.target); } }), { threshold: .3 });
    $$('[data-inview]').forEach(n => io.observe(n));
  } else $$('[data-inview]').forEach(n => n.classList.add('inview'));

  // ---- Day / Night switch (in Framer: a component with two variants) ----
  $$('.hero-card .switch').forEach(sw => {
    const card = sw.closest('.hero-card');
    sw.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const mode = b.dataset.set; card.dataset.mode = mode; card.classList.remove('thrown');
      $$('button', sw).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $$('.m-day', card).forEach(n => n.setAttribute('aria-hidden', String(mode !== 'day')));
      $$('.m-night', card).forEach(n => n.setAttribute('aria-hidden', String(mode !== 'night')));
      const out = card.parentElement.querySelector('.hero-copy.out'); if (out) out.dataset.mode = mode;
      balls.filter(x => x.card === card).forEach(x => x.home(true));
    });
  });

  // ---- A day here: the pile turns to night (in Framer: sticky cards, scroll variant on the dog) ----
  $$('.daystack').forEach(ds => {
    const first = $('.ds-cards li.is-night', ds); if (!first || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(es => es.forEach(en => ds.classList.toggle('is-night', en.isIntersecting || en.boundingClientRect.top < 0)), { rootMargin: '0px 0px -45% 0px' }).observe(first);
  });

  // ---- booking form (in Framer: native form with a success state) ----
  $$('.formcard form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.closest('.formcard').classList.add('is-sent'); f.closest('.formcard').scrollIntoView({ block: 'center' }); }));

  // ---- prototype-only bar ----
  $$('.pbar button').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on));
    document.body.classList.toggle(b.dataset.toggle, b.dataset.invert ? !on : on);
    balls.forEach(x => x.home(false));
  }));

  go();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => balls.forEach(b => b.home(false)));
  addEventListener('load', () => balls.forEach(b => b.home(false)));
  if (/[?&]shot\b/.test(location.search)) document.body.classList.add('shot');
})();
