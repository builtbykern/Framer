// node proto_shots.js <html> <outDir> <width> [routes comma list] — full-page captures of prototype routes, with console errors and overflow check
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [html, outDir, width, list] = process.argv.slice(2);
  const routes = list ? list.split(',') : JSON.parse(fs.readFileSync(require('path').join(require('path').dirname(html), 'src/routes.json')));
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch(); const w = parseInt(width);
  const ctx = await b.newContext({ viewport: { width: w, height: w < 500 ? 844 : w < 1000 ? 1024 : 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => document.body.classList.add('shot'));
  for (const r of routes) {
    await p.evaluate(r => { location.hash = r; }, r); await p.waitForTimeout(r === '/' ? 2100 : 450);
    const info = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight,
      wide: [...document.querySelectorAll('.page:not([hidden]) *, .prompt *, .footer *')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.right > innerWidth + 1) && !e.closest('.stage,.hero-card,.footer') ; }).slice(0, 5).map(e => e.tagName + '.' + e.className) }));
    const name = (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_')) + '-' + w + '.png';
    await p.screenshot({ path: outDir + '/' + name, fullPage: true });
    console.log(r, 'h=' + info.h, info.sw > info.cw ? 'OVERFLOW ' + info.sw : '', info.wide.length ? 'wide:' + info.wide.join(' | ') : '');
  }
  console.log('console errors:', errs.length ? errs : 'none'); await b.close();
})();
