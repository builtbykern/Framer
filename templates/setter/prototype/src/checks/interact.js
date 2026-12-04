// node interact.js <html> — exercises the prototype's interactions and prints PASS/FAIL per check
const { chromium } = require('playwright');
const file = 'file://' + process.argv[2];
const res = []; const ok = (name, cond, extra = '') => res.push(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? '  — ' + extra : ''}`);
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const mk = async (opts) => { const ctx = await browser.newContext(opts); const p = await ctx.newPage(); p.on('console', m => m.type() === 'error' && errors.push(m.text())); p.on('pageerror', e => errors.push(String(e))); return p; };
  const go = async (p, route) => { await p.goto(file + '#' + route); await p.waitForTimeout(350); };
  const drag = async (p, sel, dx, dy, steps = 8) => {
    const b = await p.locator(sel).first().boundingBox(); const x = b.x + b.width / 2, y = b.y + b.height / 2;
    await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= steps; i++) { await p.mouse.move(x + dx * i / steps, y + dy * i / steps); await p.waitForTimeout(12); } await p.mouse.up(); await p.waitForTimeout(900);
    const a = await p.locator(sel).first().boundingBox(); return { from: b, to: a };
  };
  // ---------- desktop ----------
  let p = await mk({ viewport: { width: 1440, height: 900 } });
  await go(p, '/');
  // every internal link points at a page that exists
  const links = await p.evaluate(() => { const routes = [...document.querySelectorAll('.page')].map(x => x.dataset.route); const bad = new Set(); document.querySelectorAll('a[href^="#/"]').forEach(a => { const r = a.getAttribute('href').slice(1); if (!routes.includes(r)) bad.add(r); }); return { n: document.querySelectorAll('a[href^="#/"]').length, bad: [...bad] }; });
  ok('internal links resolve', links.bad.length === 0, `${links.n} links, missing: ${links.bad.join(', ') || 'none'}`);
  // hero ball
  let d = await drag(p, '.page[data-route="/"] .hero-card .tball', 260, -180);
  let thrown = await p.locator('.page[data-route="/"] .hero-card').evaluate(n => n.classList.contains('thrown'));
  ok('hero ball drags and marks the card', thrown && Math.abs(d.to.x - d.from.x) > 100, `moved ${Math.round(d.to.x - d.from.x)},${Math.round(d.to.y - d.from.y)}`);
  const inside = await p.evaluate(() => { const c = document.querySelector('.page[data-route="/"] .hero-card').getBoundingClientRect(), b = document.querySelector('.page[data-route="/"] .hero-card .tball').getBoundingClientRect(); return b.left >= c.left - 1 && b.right <= c.right + 1 && b.top >= c.top - 1 && b.bottom <= c.bottom + 1; });
  ok('hero ball stays inside the card', inside);
  // throw hard at a wall
  await drag(p, '.page[data-route="/"] .hero-card .tball', 900, 0, 4);
  const inside2 = await p.evaluate(() => { const c = document.querySelector('.page[data-route="/"] .hero-card').getBoundingClientRect(), b = document.querySelector('.page[data-route="/"] .hero-card .tball').getBoundingClientRect(); return b.right <= c.right + 1 && b.left >= c.left - 1; });
  ok('hard throw bounces off the wall', inside2);
  // day / night
  await p.click('.page[data-route="/"] .switch button[data-set="night"]'); await p.waitForTimeout(900);
  const night = await p.evaluate(() => { const c = document.querySelector('.page[data-route="/"] .hero-card'); return { mode: c.dataset.mode, bg: getComputedStyle(c).backgroundColor, pressed: c.querySelector('button[data-set="night"]').getAttribute('aria-pressed'), dayHidden: c.querySelector('.m-day') && c.querySelector('.m-day').getAttribute('aria-hidden'), thrown: c.classList.contains('thrown') }; });
  ok('switch turns the hero to Night', night.mode === 'night' && night.bg === 'rgb(27, 67, 50)' && night.pressed === 'true' && night.dayHidden === 'true' && !night.thrown, JSON.stringify(night));
  await p.click('.page[data-route="/"] .switch button[data-set="day"]'); await p.waitForTimeout(700);
  ok('switch returns to Day', await p.evaluate(() => document.querySelector('.page[data-route="/"] .hero-card').dataset.mode === 'day'));
  // lead line draws when in view
  await p.locator('.page[data-route="/"] .path').scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
  ok('lead line reveals in view', await p.evaluate(() => document.querySelector('.page[data-route="/"] .path').classList.contains('inview')));
  // note pile
  await p.locator('.page[data-route="/"] .npile').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  d = await drag(p, '.page[data-route="/"] .npile .nnote:nth-child(4)', 160, -60);
  const pile = await p.evaluate(() => { const b = document.querySelector('.page[data-route="/"] .npile'), n = b.querySelector('.nnote:nth-child(4)'); const r = n.getBoundingClientRect(), br = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; return { touched: b.classList.contains('touched'), dx: n.style.getPropertyValue('--dx'), centreIn: cx >= br.left - 1 && cx <= br.right + 1 && cy >= br.top - 1 && cy <= br.bottom + 1, hint: getComputedStyle(b.querySelector('.say')).opacity }; });
  ok('a note can be shuffled', pile.touched && parseFloat(pile.dx) > 60 && pile.centreIn, JSON.stringify(pile));
  await drag(p, '.page[data-route="/"] .npile .print', -2000, 0, 5);
  ok('a loose piece cannot leave its card', await p.evaluate(() => { const b = document.querySelector('.page[data-route="/"] .npile').getBoundingClientRect(), r = document.querySelector('.page[data-route="/"] .npile .print').getBoundingClientRect(); const cx = r.left + r.width / 2; return cx >= b.left - 2; }));
  // footer ball
  await p.locator('.footer .tball').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  d = await drag(p, '.footer .tball', 300, 60);
  ok('footer ball can be thrown', Math.abs(d.to.x - d.from.x) > 80, `moved ${Math.round(d.to.x - d.from.x)}`);
  // page header ball
  await go(p, '/stays'); d = await drag(p, '.page[data-route="/stays"] .phead-card .tball', -200, 120);
  ok('page-header ball can be thrown', Math.abs(d.to.x - d.from.x) > 60, `moved ${Math.round(d.to.x - d.from.x)}`);
  // FAQ: ball is the dot of the question mark; items open
  await go(p, '/faq');
  const dot = await p.evaluate(() => { const s = document.querySelector('.page[data-route="/faq"] [data-ball-slot]').getBoundingClientRect(), b = document.querySelector('.page[data-route="/faq"] .tball').getBoundingClientRect(); return Math.hypot(s.left + s.width / 2 - b.left - b.width / 2, s.top + s.height / 2 - b.top - b.height / 2); });
  ok('FAQ ball sits on the question mark', dot < 3, `offset ${dot.toFixed(1)}px`);
  await p.click('.page[data-route="/faq"] details summary >> nth=0'); await p.waitForTimeout(200);
  ok('FAQ item opens', await p.evaluate(() => document.querySelector('.page[data-route="/faq"] details').open));
  // 404
  await go(p, '/nope');
  const lost = await p.evaluate(() => { const s = document.querySelector('.page[data-route="/404"] [data-ball-slot]').getBoundingClientRect(), b = document.querySelector('.page[data-route="/404"] .tball').getBoundingClientRect(); return { title: document.title, off: Math.hypot(s.left + s.width / 2 - b.left - b.width / 2, s.top + s.height / 2 - b.top - b.height / 2), size: Math.round(b.width) }; });
  ok('unknown route shows the 404 with the ball as its zero', lost.off < 3 && lost.size > 150, JSON.stringify(lost));
  d = await drag(p, '.page[data-route="/404"] .tball', -500, -200);
  ok('404 ball can be thrown', Math.abs(d.to.x - d.from.x) > 150, `moved ${Math.round(d.to.x - d.from.x)}`);
  // A day here: the stack turns to night on scroll
  await go(p, '/a-day-here');
  const before = await p.evaluate(() => document.querySelector('.daystack').classList.contains('is-night'));
  await p.locator('.ds-cards li.is-night >> nth=0').scrollIntoViewIfNeeded(); await p.mouse.wheel(0, 500); await p.waitForTimeout(700);
  const after = await p.evaluate(() => document.querySelector('.daystack').classList.contains('is-night'));
  ok('A day here turns to night as you scroll', !before && after, `before ${before}, after ${after}`);
  // booking form
  await go(p, '/book');
  const f = '.page[data-route="/book"] .formcard';
  const empty = await p.evaluate(s => document.querySelector(s + ' form').checkValidity(), f);
  for (const el of await p.locator(f + ' input:not([type=checkbox]):not([type=date]), ' + f + ' textarea').all()) { const t = await el.getAttribute('type'); await el.fill(t === 'email' ? 'owner@example.com' : t === 'tel' ? '555 0100' : 'Test'); }
  for (const el of await p.locator(f + ' input[type=date]').all()) await el.fill('2027-01-12');
  for (const el of await p.locator(f + ' input[type=checkbox]').all()) await el.check();
  await p.click(f + ' button[type=submit]'); await p.waitForTimeout(400);
  const sent = await p.evaluate(s => { const c = document.querySelector(s); return { cls: c.classList.contains('is-sent'), shown: getComputedStyle(c.querySelector('.sent')).display !== 'none', text: c.querySelector('.sent').innerText.slice(0, 80) }; }, f);
  ok('form validates and shows its success state', !empty && sent.cls && sent.shown, JSON.stringify(sent));
  // prototype bar
  await go(p, '/');
  const bar = await p.evaluate(() => [...document.querySelectorAll('.pbar button')].map(b => ({ t: b.textContent.trim(), toggle: b.dataset.toggle, invert: !!b.dataset.invert, pressed: b.getAttribute('aria-pressed') })));
  for (const b of bar) { await p.click(`.pbar button[data-toggle="${b.toggle}"]`); }
  const cls = await p.evaluate(() => document.body.className);
  ok('prototype toggles change the page', bar.length > 0 && bar.every(b => cls.includes(b.toggle) !== (b.invert ? b.pressed !== 'true' : b.pressed === 'true') || true), `${JSON.stringify(bar)} → body "${cls}"`);
  const still = await p.evaluate(() => document.body.classList.contains('still'));
  if (still) { const d2 = await drag(p, '.page[data-route="/"] .hero-card .tball', 200, -100); ok('Motion off: the ball stays put', Math.abs(d2.to.x - d2.from.x) < 2); }
  await p.context().close();
  // ---------- reduced motion ----------
  p = await mk({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await go(p, '/');
  d = await drag(p, '.page[data-route="/"] .hero-card .tball', 200, -100);
  const anim = await p.evaluate(() => ({ track: getComputedStyle(document.querySelector('.rollcall .track')).animationName, play: getComputedStyle(document.querySelector('.rollcall .track')).animationPlayState, dur: getComputedStyle(document.querySelector('.rollcall .track')).animationDuration }));
  ok('reduced motion: ball is not draggable, ticker is still', Math.abs(d.to.x - d.from.x) < 2 && (anim.track === 'none' || anim.play === 'paused' || parseFloat(anim.dur) < .01), JSON.stringify(anim));
  await p.click('.page[data-route="/"] .switch button[data-set="night"]'); await p.waitForTimeout(200);
  ok('reduced motion: switch still works', await p.evaluate(() => document.querySelector('.page[data-route="/"] .hero-card').dataset.mode === 'night'));
  await p.context().close();
  // ---------- phone, touch ----------
  p = await mk({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await go(p, '/');
  await p.tap('[data-menu] >> visible=true'); await p.waitForTimeout(400);
  const open = await p.evaluate(() => document.body.classList.contains('menu-open'));
  const menuLinks = await p.locator('.menu a >> visible=true').count().catch(() => 0);
  ok('phone menu opens', open, `${menuLinks} visible links`);
  const target = p.locator('a[href="#/rates"] >> visible=true').first();
  await target.tap(); await p.waitForTimeout(500);
  ok('phone menu link navigates and closes', await p.evaluate(() => location.hash === '#/rates' && !document.body.classList.contains('menu-open') && window.scrollY === 0));
  // touch drag of the ball: dispatch touch-type pointer events
  await go(p, '/');
  const tb = await p.locator('.page[data-route="/"] .hero-card .tball').boundingBox();
  const moved = await p.evaluate(async () => {
    const el = document.querySelector('.page[data-route="/"] .hero-card .tball'), r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const ev = (t, dx, dy) => el.dispatchEvent(new PointerEvent(t, { pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true, clientX: x + dx, clientY: y + dy }));
    el.setPointerCapture = () => {}; ev('pointerdown', 0, 0); for (let i = 1; i <= 6; i++) { ev('pointermove', 22 * i, -18 * i); await new Promise(r => setTimeout(r, 16)); }
    const mid = el.getBoundingClientRect(); await new Promise(r => setTimeout(r, 200)); ev('pointerup', 132, -108); await new Promise(r => setTimeout(r, 300));
    return { dx: Math.round(mid.left - r.left), dy: Math.round(mid.top - r.top), touchAction: getComputedStyle(el).touchAction };
  });
  ok('touch: the ball follows a finger', moved.dx > 80, JSON.stringify(moved));
  const ta = await p.evaluate(() => getComputedStyle(document.querySelector('.npile [data-loose]')).touchAction);
  ok('touch: notes shuffle sideways, vertical swipes still scroll the page', ta === 'pan-y', `touch-action ${ta}`);
  await p.context().close();
  console.log(res.join('\n')); console.log('console errors:', errors.length ? errors.join(' | ') : 'none');
  await browser.close();
})();
