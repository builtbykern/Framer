// npm install, then: node build_board.js ../board.html [heroes.html]
// Builds the Setter brand board as one self-contained HTML file (fonts and images inlined).
// The optional second file holds the four hero mocks at natural size, for separate captures.
const fs = require('fs');
const path = require('path');
const FONTS = process.env.BOARD_FONTS || path.join(__dirname, 'node_modules');
const IMG = path.join(__dirname, 'img');
const out = process.argv[2];

const b64 = p => fs.readFileSync(p).toString('base64');
const font = (pkg, file) => `data:font/woff2;base64,${b64(path.join(FONTS, pkg, 'files', file))}`;
const img = (p, mime) => fs.existsSync(p) ? `data:${mime || (p.endsWith('.svg') ? 'image/svg+xml' : p.endsWith('.jpg') ? 'image/jpeg' : p.endsWith('.webp') ? 'image/webp' : 'image/png')};base64,${b64(p)}` : null;
const slot = name => { for (const ext of ['png', 'webp', 'jpg', 'svg']) { const p = path.join(IMG, `${name}.${ext}`); if (fs.existsSync(p)) return img(p); } return null; };

const C = { paper: '#F4EFE4', linen: '#E9E2D2', line: '#D9D2C2', green: '#1B4332', moss: '#535E57', ball: '#D8F05A', rust: '#B4532F' };

// ---------- drawn kit (hand-made SVG) ----------
const ball = (size, extra = '') => `<svg class="ball" width="${size}" height="${size}" viewBox="0 0 100 100" ${extra}><circle cx="50" cy="50" r="49" fill="${C.ball}"/><path d="M8 34 C30 40 44 58 40 96" fill="none" stroke="${C.green}" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><path d="M60 3 C54 34 70 56 97 62" fill="none" stroke="${C.green}" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/></svg>`;
const ballS = size => `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="${C.ball}"/><path d="M68 27 C52 14 26 24 34 42 C40 56 66 46 68 62 C70 78 44 86 28 72" fill="none" stroke="${C.green}" stroke-width="7" stroke-linecap="round"/></svg>`;
const sparks = (color, s = 1, rot = 0) => `<svg width="${64 * s}" height="${64 * s}" viewBox="0 0 64 64" style="transform:rotate(${rot}deg)"><g fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"><path d="M12 40 C8 30 8 22 11 12"/><path d="M28 44 C30 32 34 24 42 14"/><path d="M40 52 C46 46 52 42 60 40"/></g></svg>`;
const lead = (color, w, h, d) => `<svg class="lead" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><path d="${d}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const arrowBtn = (bg, fg, s = 40) => `<span style="display:inline-flex;width:${s}px;height:${s}px;border-radius:50%;background:${bg};align-items:center;justify-content:center"><svg width="${s * .45}" height="${s * .45}" viewBox="0 0 20 20"><path d="M3 10h13M11 4l6 6-6 6" fill="none" stroke="${fg}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
const sun = c => `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" fill="none" stroke="${c}" stroke-width="2"/><g stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></g></svg>`;
const moon = c => `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/></svg>`;

const wordmark = (size, color) => `<span class="wm" style="font-size:${size}px;color:${color}">setter${ball(Math.max(8, Math.round(size * .25)), `style="margin-left:${(size * .03).toFixed(1)}px;flex:none"`)}</span>`;
const pill = (label, kind = 'primary', dark = false) => {
  const st = kind === 'primary' ? `background:${C.ball};color:${C.green}` : dark ? `border:1.5px solid ${C.paper};color:${C.paper}` : `border:1.5px solid ${C.green};color:${C.green}`;
  return `<span class="pill" style="${st}">${label}<i style="background:${kind === 'primary' ? C.green : dark ? C.paper : C.green}"></i></span>`;
};
const sw = (mode, dark) => `<span class="switch" style="background:${dark ? 'rgba(244,239,228,.12)' : C.paper}">
  <span class="sw ${mode === 'day' ? 'on' : ''}" style="color:${mode === 'day' ? C.green : dark ? C.paper : C.moss}">${sun(mode === 'day' ? C.green : dark ? C.paper : C.moss)}<b>Day</b></span>
  <span class="sw ${mode === 'night' ? 'on' : ''}" style="color:${mode === 'night' ? C.green : dark ? C.paper : C.moss}">${moon(mode === 'night' ? C.green : dark ? C.paper : C.moss)}<b>Night</b></span></span>`;

const DOGS = { 'dog-day': [635, 939], 'dog-night': [840, 479], 'dog-drawn-day': [584, 704] };
const dogImg = (name, style, label) => slot(name) && DOGS[name] ? `<div style="${style};aspect-ratio:${DOGS[name][0]}/${DOGS[name][1]};background:var(--${name}) no-repeat center/contain"></div>` : `<div class="ph" style="${style}"><span>${label}</span></div>`;
const SPOTS = [['bowl', 'Meals'], ['lead', 'Walks'], ['bed', 'Overnight'], ['van', 'Pick-up'], ['brush', 'Grooming'], ['card', 'Vaccinations'], ['latch', 'Secure grounds'], ['note', 'The note']];
const spotImg = (n, h) => { const u = slot('spot-' + n); return u ? `<img src="${u}" style="height:${h}px;display:block">` : ''; };

// ---------- hero mock ----------
function hero(mode, device, variant = 'photo') {
  const night = mode === 'night';
  const fg = night ? C.paper : C.green, card = night ? C.green : C.linen, mark = night ? C.ball : C.rust;
  const lines = night ? ['lights out', 'at nine.'] : ['they won’t ask', 'when you’re', 'coming back.'];
  const sub = night ? 'Somebody stays up anyway. Overnight stays in four rooms, with a carer asleep down the hall.' : 'Daycare for dogs who like company, in play groups of eight with two carers. Home by half past six.';
  const cta = night ? 'Book a night' : 'Book a day';
  const dogName = variant === 'drawn' ? (night ? 'dog-drawn-night' : 'dog-drawn-day') : (night ? 'dog-night' : 'dog-day');
  if (device === 'desktop') {
    return `<div class="mock" style="width:1440px;height:900px;background:${C.paper}">
      <div class="nav"><div>${wordmark(34, C.green)}</div><div class="links"><span>Stays</span><span>Daycare</span><span>A day here</span><span>Rates</span><span>Journal</span></div><div>${pill('Book a settling visit')}</div></div>
      <div class="card" style="left:40px;right:40px;top:104px;bottom:36px;border-radius:40px;background:${card}">
        <h1 class="dxl" style="color:${fg};left:56px;top:44px;font-size:176px">${lines.map((l, i) => i === lines.length - 1 && !night ? `<span class="hl">${l.split(' ')[0]}</span> ${l.split(' ').slice(1).join(' ')}` : l).join('<br>')}</h1>
        ${dogImg(dogName, night ? 'position:absolute;right:56px;bottom:30px;height:440px' : 'position:absolute;right:0;bottom:0;height:640px', night ? 'perro dormido' : 'perro marcando la pelota')}
        ${night ? '' : `<div style="position:absolute;left:0;top:0">${lead(mark, 1360, 760, 'M1250 392 C1214 462 1150 500 1084 540 C1010 584 960 650 1012 696 C1058 736 1118 696 1082 652 C1046 610 950 640 892 700 C866 728 850 748 832 772')}</div>`}
        ${night ? `<div style="position:absolute;right:120px;bottom:22px;width:640px;height:46px;border-radius:50%;background:radial-gradient(closest-side,rgba(8,24,17,.55),rgba(8,24,17,0))"></div>` : ''}<div style="position:absolute;left:${night ? 706 : 716}px;top:${night ? 70 : 560}px">${ball(night ? 112 : 96)}</div>
        ${night ? '' : `<div class="throw" style="left:536px;top:606px;color:${fg}">Go on, throw it.</div><div style="position:absolute;left:806px;top:500px">${sparks(mark, .9, 28)}</div>`}
        <p class="lead-t" style="color:${fg};left:56px;bottom:136px">${sub}</p>
        <div style="position:absolute;left:56px;bottom:52px;display:flex;gap:12px">${pill(cta)}${pill('See the rates', 'secondary', night)}</div>
        <div style="position:absolute;right:48px;top:44px">${sw(mode, night)}</div>
      </div></div>`;
  }
  return `<div class="mock" style="width:390px;height:844px;background:${C.paper}">
    <div class="nav m"><div>${wordmark(28, C.green)}</div><div><span class="pill sm" style="border:1.5px solid ${C.green};color:${C.green}">Menu</span></div></div>
    <div class="card" style="left:12px;right:12px;top:72px;height:610px;border-radius:24px;background:${card}">
      <h1 class="dxl" style="color:${fg};left:20px;top:22px;font-size:68px">${lines.join('<br>')}</h1>
      ${dogImg(dogName, night ? 'position:absolute;right:14px;bottom:26px;height:196px' : 'position:absolute;right:-30px;bottom:0;height:340px', night ? 'perro dormido' : 'perro')}
      ${night ? `<div style="position:absolute;right:30px;bottom:18px;width:300px;height:26px;border-radius:50%;background:radial-gradient(closest-side,rgba(8,24,17,.55),rgba(8,24,17,0))"></div>` : ''}<div style="position:absolute;left:${night ? 262 : 40}px;top:${night ? 84 : 470}px">${ball(night ? 66 : 58)}</div>
      ${night ? '' : `<div style="position:absolute;left:104px;top:440px">${sparks(mark, .6, 10)}</div>`}
      <div style="position:absolute;left:20px;top:${night ? 164 : 216}px">${sw(mode, night)}</div>
    </div>
    <p class="lead-t m" style="color:${C.green};left:20px;top:702px">${sub.split('. ')[0]}.</p>
    <div style="position:absolute;left:12px;right:12px;bottom:20px;display:flex">${`<span class="pill" style="background:${C.ball};color:${C.green};flex:1;justify-content:space-between">${cta}<i style="background:${C.green}"></i></span>`}</div>
  </div>`;
}
const frame = (inner, w, h, s0, cap, s = s0 === .535 ? .53 : s0) => `<figure class="fr" style="width:${w * s}px"><div style="width:${w * s}px;height:${h * s}px;overflow:hidden;border-radius:${10}px;box-shadow:0 0 0 1px rgba(27,67,50,.14)"><div style="width:${w}px;height:${h}px;transform:scale(${s});transform-origin:0 0">${inner}</div></div><figcaption>${cap}</figcaption></figure>`;

// ---------- sober alternative (serif, photo, rust accent) ----------
function sober() {
  const ph = slot('photo-room');
  return `<div class="mock" style="width:1440px;height:900px;background:#F3EEE4">
    <div class="nav"><div style="font:400 30px 'Young Serif';color:#171C18">Setter</div><div class="links" style="color:#171C18"><span>Stays</span><span>Daycare</span><span>A day here</span><span>Rates</span><span>Journal</span></div><div><span class="pill" style="background:#A63D1E;color:#F3EEE4">Book a settling visit</span></div></div>
    <h1 style="position:absolute;left:40px;top:150px;margin:0;font:400 108px/1.02 'Young Serif';letter-spacing:-.02em;color:#171C18;width:780px">They won’t ask when you’re <span style="color:#A63D1E">coming back.</span></h1>
    <p class="lead-t" style="left:40px;bottom:132px;color:#171C18">Daycare and overnight stays for dogs who like company, in play groups of eight with two carers.</p><div style="position:absolute;left:40px;bottom:52px"><span class="pill" style="background:#A63D1E;color:#F3EEE4">Book a settling visit</span></div>
    ${ph ? `<img src="${ph}" style="position:absolute;right:40px;top:120px;width:520px;height:740px;object-fit:cover;border-radius:6px">` : `<div class="ph" style="position:absolute;right:40px;top:120px;width:520px;height:740px;border-radius:6px;background:#D9D0BE"><span>fotografía a sangre</span></div>`}
  </div>`;
}

const sw8 = [
  ['Background', 'paper', C.paper, 'Fondo de día'], ['Surface', 'linen', C.linen, 'Tarjetas, hero de Día'], ['Border', 'line', C.line, 'Filetes de 1px'],
  ['Text Primary', 'green', C.green, 'Todo el texto · 9,7:1 sobre paper'], ['Text Muted', 'moss', C.moss, 'Texto secundario · 5,9:1'],
  ['Surface Inverse', 'lawn', C.green, 'Hero de Noche, pie'], ['Accent', 'ball', C.ball, 'Pelota, botón, interruptor · green encima 8,7:1'], ['Mark', 'rust', C.rust, 'Solo correa y chispas dibujadas'],
];
const refImg = (f, cap) => { const s = slot('ref-' + f.replace('.png', '')); return s ? `<figure class="fr"><img src="${s}" style="width:100%;border-radius:10px;box-shadow:0 0 0 1px rgba(27,67,50,.14)"><figcaption>${cap}</figcaption></figure>` : ''; };
const rivals = slot('rivals');
const spots = slot('spots');
const hasDrawn = !!slot('dog-drawn-day');

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Setter — tablero de marca</title><meta name="viewport" content="width=1720">
<style>
@font-face{font-family:"Bricolage Grotesque";src:url(${font('@fontsource-variable/bricolage-grotesque', 'bricolage-grotesque-latin-standard-normal.woff2')}) format("woff2");font-weight:200 800;font-stretch:75% 100%}
@font-face{font-family:"Instrument Sans";src:url(${font('@fontsource-variable/instrument-sans', 'instrument-sans-latin-wght-normal.woff2')}) format("woff2");font-weight:400 700}
@font-face{font-family:"Newsreader";font-style:italic;src:url(${font('@fontsource-variable/newsreader', 'newsreader-latin-standard-italic.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:"Young Serif";src:url(${font('@fontsource/young-serif', 'young-serif-latin-400-normal.woff2')}) format("woff2")}
:root{${Object.keys(DOGS).filter(slot).map(n => `--${n}:url(${slot(n)})`).join(';')}}
*{box-sizing:border-box}
body{margin:0;background:#EDE7DA;color:${C.green};font:400 15px/1.5 "Instrument Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.page{width:1640px;margin:0 auto;padding:56px 40px 80px}
h2.sec{font:700 30px/1.1 "Bricolage Grotesque";letter-spacing:-.02em;margin:72px 0 6px}
p.note{margin:0 0 22px;color:${C.moss};max-width:900px}
.kick{font:600 12px/1.2 "Instrument Sans";letter-spacing:.08em;text-transform:uppercase;color:${C.moss}}
.top h1{font:800 84px/.9 "Bricolage Grotesque";font-stretch:75%;letter-spacing:-.012em;margin:10px 0 14px}
.row{display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start}
figure{margin:0}.fr figcaption{font-size:13px;color:${C.moss};margin-top:8px;max-width:760px}
.mock{position:relative;overflow:hidden;font-family:"Instrument Sans"}
.nav{position:absolute;left:40px;right:40px;top:28px;height:56px;display:flex;align-items:center;justify-content:space-between}
.nav.m{left:20px;right:12px;top:14px;height:44px}
.links{display:flex;gap:34px;font:600 13px/1 "Instrument Sans";letter-spacing:.06em;text-transform:uppercase;color:${C.green}}
.card{position:absolute;overflow:hidden}
.dxl{position:absolute;margin:0;font-family:"Bricolage Grotesque";font-weight:800;font-stretch:75%;line-height:.86;letter-spacing:-.012em;white-space:nowrap}
.hl{background:linear-gradient(${C.ball},${C.ball}) no-repeat 0 62%/100% 46%;border-radius:6px;padding:0 .06em;margin:0 -.06em}
.lead-t{position:absolute;margin:0;font:400 22px/1.4 "Instrument Sans";max-width:470px}
.lead-t.m{font-size:17px;max-width:340px}
.throw{position:absolute;font:italic 400 24px/1 "Newsreader";transform:rotate(-4deg)}
.wm{font-family:"Bricolage Grotesque";font-weight:800;font-stretch:75%;letter-spacing:-.012em;line-height:1;display:inline-flex;align-items:baseline}
.wmball{display:inline-block;border-radius:50%;background:${C.ball};box-shadow:inset 0 0 0 1.5px rgba(27,67,50,.35);margin-left:.05em}
.pill{display:inline-flex;align-items:center;gap:14px;height:56px;padding:0 26px;border-radius:999px;font:600 13px/1 "Instrument Sans";letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.pill i{width:9px;height:9px;border-radius:50%;display:inline-block}
.pill.sm{height:40px;padding:0 18px}
.switch{display:inline-flex;padding:6px;border-radius:999px;gap:4px}
.sw{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 18px;border-radius:999px;font:600 13px/1 "Instrument Sans";letter-spacing:.06em;text-transform:uppercase}
.sw b{font-weight:600}.sw.on{background:${C.ball}}
.ph{display:flex;align-items:center;justify-content:center;aspect-ratio:3/4;border:2px dashed rgba(27,67,50,.35);border-radius:28px;color:${C.moss};font:600 12px/1.2 "Instrument Sans";letter-spacing:.06em;text-transform:uppercase;text-align:center;padding:10px}
.sws{display:grid;grid-template-columns:repeat(8,1fr);gap:12px}
.swatch{border-radius:18px;overflow:hidden;background:${C.paper};box-shadow:0 0 0 1px rgba(27,67,50,.12)}
.swatch .c{height:120px}.swatch .t{padding:10px 12px 12px;font-size:12.5px;line-height:1.35}.swatch b{display:block;font-size:14px}
.panel{background:${C.paper};border-radius:24px;padding:28px 30px;box-shadow:0 0 0 1px rgba(27,67,50,.10)}
.spec .l{font:600 11px/1 "Instrument Sans";letter-spacing:.08em;text-transform:uppercase;color:${C.moss};margin:18px 0 6px}
.notec{background:${C.linen};border-radius:24px;padding:22px 24px;width:300px;transform:rotate(-2.2deg);font:italic 400 23px/1.3 "Newsreader"}
.notec small{display:block;margin-top:14px;font:600 12px/1 "Instrument Sans";letter-spacing:.06em;text-transform:uppercase;color:${C.moss}}
.hour{background:${C.linen};border-radius:24px;padding:20px 22px;width:236px}
.voice{margin-top:12px}.voice>div{display:grid;grid-template-columns:130px 1fr;gap:16px;padding:11px 0;border-top:1px solid ${C.line};align-items:baseline}.voice span{font:600 11px/1.3 "Instrument Sans";letter-spacing:.08em;text-transform:uppercase;color:${C.moss}}.voice b{font-weight:600;font-size:16px}.voice em{font-style:normal;font-size:12px;color:${C.moss};border:1px solid ${C.line};border-radius:999px;padding:2px 9px;white-space:nowrap;margin-left:4px}
.spots{display:grid;grid-template-columns:repeat(4,1fr);gap:26px 18px}.spots>div{display:flex;flex-direction:column;align-items:center;gap:12px}.spots .sp{height:104px;display:flex;align-items:center}.spots span{font:600 12px/1.2 "Instrument Sans";letter-spacing:.06em;text-transform:uppercase;color:${C.moss}}
.srow{display:grid;grid-template-columns:86px 1fr;gap:14px;align-items:center;padding:16px 0;border-top:1px solid ${C.line};color:${C.moss}}.srow b{display:block;font:700 24px/1.1 "Bricolage Grotesque";letter-spacing:-.01em;color:${C.green};margin-bottom:4px}
ul.why{margin:12px 0 0;padding-left:18px}ul.why li{margin:0 0 9px}
ol.open i{color:${C.moss}}
.hour b{display:block;font:700 44px/1 "Bricolage Grotesque";letter-spacing:-.02em}
.hour.n{background:${C.green};color:${C.paper}}
.rate{display:grid;grid-template-columns:1fr 120px 90px;align-items:baseline;padding:14px 0;border-top:1px solid ${C.line}}
.rate b{font:700 30px/1 "Bricolage Grotesque";text-align:right}
ol.open{margin:0;padding-left:20px}ol.open li{margin:0 0 8px}
</style></head><body><div class="page">

<div class="top"><div class="kick">BuiltByKern · tablero de marca v1 · 4 dic 2026 · propuesta para aprobar</div>
<h1>${wordmark(84, C.green)}</h1>
<p class="note" style="font-size:19px;color:${C.green}"><b>Página tranquila, una línea de travesura.</b> El orden viene de VOLDOG (aire, tarjetas redondeadas, un solo color de texto, píldoras). El carácter viene de Don’t Board Me (un perro grande, una pelota, una correa dibujada, una línea de tipografía en voz alta).</p></div>

<h2 class="sec">1 · Hero, opción A: perro fotografiado y recortado + trazos a mano</h2>
<p class="note">Recomendada. Es el punto medio literal entre las dos referencias: la foto recortada sobre tarjeta plana de VOLDOG y la correa dibujada de Don’t Board Me. El interruptor Día / Noche cambia tarjeta, titular, perro y botón.<br><b style="color:${C.green}">Cambia respecto al plan:</b> el plan proponía un perro dibujado. Al abrir las webs, VOLDOG resultó ser fotográfica y Don’t Board Me la ruidosa, así que el punto medio es foto recortada más trazos a mano. El perro dibujado queda como opción B, más abajo.</p>
<div class="row">${frame(hero('day', 'desktop'), 1440, 900, .535, 'Día · 1440. La pelota se puede coger y lanzar dentro de la tarjeta.')}${frame(hero('night', 'desktop'), 1440, 900, .535, 'Noche · 1440. Mismo componente, segunda variante.')}</div>
<div class="row" style="margin-top:24px">${frame(hero('day', 'mobile'), 390, 844, .62, 'Día · 390')}${frame(hero('night', 'mobile'), 390, 844, .62, 'Noche · 390')}
<div class="panel" style="flex:1;min-width:520px"><div class="kick">Qué sale de dónde</div>
<div class="row" style="margin-top:14px;gap:16px"><div style="flex:1">${refImg('voldog-hero-1440.png', 'VOLDOG: tarjeta redondeada, perro recortado, tipografía detrás, píldoras amarillas, interruptor perro/gato.')}</div><div style="flex:1">${refImg('dont-board-me-hero-1440.png', 'Don’t Board Me: perro enorme, correa roja dibujada, titular alrededor.')}</div></div>
<div class="row" style="margin-top:16px;gap:16px"><div style="flex:1">${refImg('dont-board-me-services-1440.png', 'Don’t Board Me: la pelota amarilla sobre el titular.')}</div><div style="flex:1">${refImg('voldog-switch-1440.png', 'VOLDOG: texto tranquilo, chispas dibujadas, interruptor en píldora.')}</div></div>
<p style="margin:16px 0 0;font-size:13px;color:${C.moss}">Sin ver: Kindred Pet Care (no encontré dirección en vivo; solo aporta estructura) y las tipografías y animaciones de VOLDOG (sus servidores de fuentes están fuera de la red de esta sesión).</p></div></div>

<h2 class="sec">2 · Color</h2>
<p class="note">Ocho estilos con nombre por función. Un solo acento en la interfaz. El rojizo vive solo en los trazos a mano. No hay negro ni blanco puros.</p>
<div class="sws">${sw8.map(([n, k, h, u]) => `<div class="swatch"><div class="c" style="background:${h}"></div><div class="t"><b>${n}</b>${k} · ${h}<br><span style="color:${C.moss}">${u}</span></div></div>`).join('')}</div>

<h2 class="sec">3 · Tipografía</h2>
<p class="note">Tres familias de Google Fonts, incluidas en Framer. Bricolage Grotesque estrecha y pesada para una línea por página; Instrument Sans para todo lo demás; Newsreader en cursiva solo para la nota del cuidador.</p>
<div class="row"><div class="panel spec" style="flex:1.5;min-width:760px">
<div class="l">Display XL · Bricolage Grotesque 800, estrecha · 176 / 116 / 68</div><div style="font:800 132px/.86 'Bricolage Grotesque';font-stretch:75%;letter-spacing:-.012em">a good day, then<br>a long sleep.</div>
<div class="l">Heading · Bricolage 700 · 52 / 42 / 32</div><div style="font:700 52px/1 'Bricolage Grotesque';letter-spacing:-.02em">What happens at 7.30</div>
<div class="l">Lead · Instrument Sans 400 · 22 / 20 / 18</div><div style="font:400 22px/1.4 'Instrument Sans';max-width:560px">Play groups go out by size and energy. Eight dogs, two carers, no exceptions for charm.</div>
<div class="l">Body · Instrument Sans 400 · 17 / 16 / 16</div><div style="font:400 17px/1.55 'Instrument Sans';max-width:560px">Bring their usual food, any medication in its original packaging and one blanket or toy from home. We provide beds and bowls.</div>
<div class="l">Label · Instrument Sans 600 · 13 · mayúsculas</div><div style="font:600 13px/1.2 'Instrument Sans';letter-spacing:.06em;text-transform:uppercase">Stays · Daycare · A day here · Rates</div>
<div class="l">Note · Newsreader Italic · 26 / 24 / 21</div><div style="font:italic 400 26px/1.3 'Newsreader';max-width:560px">Slept through the thunder. Ate everything. Missed you around six.</div></div>
<div class="panel spec" style="flex:1;min-width:420px"><div class="kick">Opción a comparar · ancho normal</div><div style="font:800 96px/.9 'Bricolage Grotesque';font-stretch:100%;letter-spacing:-.035em;margin:10px 0 26px">a good day, then a long sleep.</div>
<div class="kick">Descartada salvo que la prefieras · serif (Young Serif)</div><div style="font:400 64px/1 'Young Serif';letter-spacing:-.02em;margin-top:10px">A good day, then a long sleep.</div></div></div>

<h2 class="sec">4 · Marca</h2>
<p class="note">El nombre está libre: busqué “setter” en el Marketplace el 4 dic 2026 y no hay ninguna template que se llame así (la más cercana es “Seater”).</p>
<div class="row" style="align-items:stretch"><div class="panel" style="flex:1;min-width:390px"><div class="kick">Wordmark A · la pelota como punto · recomendado</div><div style="margin:22px 0 8px">${wordmark(150, C.green)}</div></div>
<div class="panel" style="flex:1;min-width:390px;background:${C.green}"><div class="kick" style="color:${C.paper};opacity:.7">Sobre lawn</div><div style="margin:22px 0 8px">${wordmark(150, C.paper)}</div></div>
<div class="panel" style="flex:1;min-width:390px"><div class="kick">Wordmark B · boceto · las dos t unidas por la correa</div><div style="margin:22px 0 8px;position:relative;display:inline-block"><span class="wm" style="font-size:150px;color:${C.green}">setter</span><svg width="330" height="120" viewBox="0 0 330 120" style="position:absolute;left:118px;top:20px;overflow:visible"><path d="M-16 34 C10 31 36 31 60 33 C92 36 102 4 130 -2 C158 -8 168 26 196 30 C214 32 222 18 236 14" fill="none" stroke="${C.rust}" stroke-width="9" stroke-linecap="round"/></svg></div></div>
<div class="panel" style="width:300px"><div class="kick">Favicon · costura en “s”</div><div class="row" style="margin-top:22px;align-items:center;gap:18px">${ballS(110)}${ballS(52)}${ballS(28)}</div></div></div>

<h2 class="sec">5 · Piezas</h2>
<p class="note">Píldoras, círculos y un arco por página. El punto del botón es una pelota pequeña que rueda al pasar el cursor.</p>
<div class="row" style="align-items:stretch">
<div class="panel" style="display:flex;flex-direction:column;gap:14px;align-items:flex-start"><div class="kick">Botones e interruptor</div>${pill('Book a settling visit')}${pill('See the rates', 'secondary')}<div style="background:${C.linen};padding:6px;border-radius:999px">${sw('day', false)}</div><div style="background:${C.green};padding:10px;border-radius:999px">${sw('night', true)}</div></div>
<div class="panel"><div class="kick">La nota</div><div style="padding:26px 10px 10px"><div class="notec">A photo every day, a note every evening. Some nights it just says “Slept.”<small>Wren · night carer</small></div></div></div>
<div class="panel" style="flex:1;min-width:700px"><div class="kick">A day here · tarjetas que se apilan al hacer scroll</div><div style="position:relative;height:230px;width:680px;margin-top:20px">
<div class="hour" style="position:absolute;left:0;top:14px;transform:rotate(-3deg)"><b>7.30</b>Doors open. Leads on a hook, breakfast for the dogs who stayed.</div>
<div class="hour" style="position:absolute;left:214px;top:34px;transform:rotate(2deg);box-shadow:0 8px 30px rgba(27,67,50,.08)"><b>9.00</b>First field. Eight dogs, two carers.</div>
<div class="hour n" style="position:absolute;left:428px;top:8px;transform:rotate(-1.5deg);box-shadow:0 8px 30px rgba(27,67,50,.08)"><b>21.00</b>Lights out. A carer sleeps down the hall.</div></div></div>
</div>
<div class="row" style="align-items:stretch;margin-top:24px">
<div class="panel" style="flex:1.4;min-width:520px"><div class="kick">Tarifas</div><div style="margin-top:14px"><div class="rate"><span>Full day</span><span style="color:${C.moss}">Any size</span><b>$52</b></div><div class="rate"><span>The Garden Room</span><span style="color:${C.moss}">Per night</span><b>$94</b></div><div class="rate" style="border-bottom:1px solid ${C.line}"><span>Settling visit</span><span style="color:${C.moss}">3 hours</span><b>Free</b></div></div><p style="font:italic 400 20px/1.3 'Newsreader';margin:18px 0 0">Every price on one page. We’d want that too.</p></div>
<div class="panel" style="flex:1;min-width:480px"><div class="kick">Trazos a mano · un solo rotulador</div><div class="row" style="align-items:center;gap:26px;margin-top:22px">${sparks(C.rust, 1.2)}${lead(C.rust, 120, 150, 'M30 4 C10 40 0 70 30 90 C60 110 100 90 80 60 C66 40 30 60 40 100 C46 124 70 136 60 150')}${ball(84)}<span style="font:800 54px/1 'Bricolage Grotesque';font-stretch:75%"><span class="hl">dull</span> part</span></div><p style="margin:18px 0 0;font-size:13px;color:${C.moss}">Correa y chispas en rust; sobre lawn pasan a ball. El subrayado de rotulador va detrás de una o dos palabras, nunca como color de texto.</p></div>
</div>

<h2 class="sec">6 · Voz y movimiento</h2>
<p class="note">Habla la casa, nunca el perro. Horas, números y nombres antes que adjetivos. Tres piezas de movimiento; todo lo demás, quieto.</p>
<div class="row" style="align-items:stretch">
<div class="panel" style="flex:1.2;min-width:620px"><div class="kick">Voz · textos en inglés, como la template</div><div class="voice">
${[['Hero, Día', 'They won’t ask when you’re coming back.'], ['Hero, Noche', 'Lights out at nine. Somebody stays up anyway.'], ['Botón', 'Book a settling visit — Free. Three hours. Bring the dog.'], ['Equipo', 'Four people who know which one is yours.'], ['Grupos', 'Eight dogs, two carers, no exceptions for charm.'], ['Requisitos', 'The dull part, done properly.'], ['404', 'Nothing here but the ball.']].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<p style="margin:16px 0 0;font-size:13px;color:${C.moss}">Nunca: woof, pawfect, fur baby, pooch, luxury, resort, five-star, ni signos de exclamación en titulares.</p></div>
<div class="panel" style="flex:1;min-width:520px"><div class="kick">Movimiento · funciones nativas de Framer</div><div class="voice">
${[['La pelota', 'Se coge y se lanza dentro de la tarjeta del hero. Vuelve en el 404.', 'Efecto Drag'], ['Día / Noche', 'La píldora cambia tarjeta, titular, perro y botón.', 'Componente con dos variantes'], ['A day here', 'Las tarjetas de hora llegan inclinadas y se apilan de 7.30 a 21.00; las últimas pasan a Noche.', 'Scroll Transforms'], ['La correa', 'Se traza una vez cuando aparece el hero.', 'Stroke Animation']].map(([a, b, c]) => `<div><span>${a}</span><b style="font-weight:400">${b} <em>${c}</em></b></div>`).join('')}</div>
<p style="margin:16px 0 0;font-size:13px;color:${C.moss}">No hay pantalla de entrada, rastro de cursor, Lottie ni modo oscuro de toda la web. Con movimiento reducido todo queda estático.</p></div>
</div>

${slot('spot-bowl') ? `<h2 class="sec">7 · Dibujos pequeños en lugar de iconos</h2><p class="note">Prueba de trazo generada con Recraft; no es arte final. El cuenco, la correa, la furgoneta, el cepillo y la nota valen como dirección. La cartilla y el pestillo no se entienden y habría que redibujarlos.</p>
<div class="row" style="align-items:stretch"><div class="panel" style="flex:1.5;min-width:760px"><div class="spots">${SPOTS.map(([n, l]) => `<div><div class="sp">${spotImg(n, 92)}</div><span>${l}</span></div>`).join('')}</div></div>
<div class="panel" style="flex:1;min-width:480px"><div class="kick">En uso · lista de servicios</div><div style="margin-top:10px">${[['bed', 'Overnight stays', 'Four rooms. A carer sleeps down the hall.'], ['van', 'Pick-up and drop-off', 'Within six miles, in a crate that fits.'], ['brush', 'Brush and check', 'Paws, ears and coat, before home time.']].map(([n, t, d]) => `<div class="srow">${spotImg(n, 58)}<div><b>${t}</b>${d}</div></div>`).join('')}</div></div></div>` : ''}

<h2 class="sec">8 · Alternativas para comparar a ojo</h2>
<p class="note">Las dos direcciones que quedan fuera, al mismo tamaño, y la prueba de miniatura junto a lo que hoy sale al buscar “dog daycare” en el Marketplace.</p>
<div class="row">${hasDrawn ? frame(hero('day', 'desktop', 'drawn'), 1440, 900, .36, 'Opción B · el perro dibujado entero (lo que proponía el plan). Tiene más carácter de marca, pero se acerca a Don’t Board Me y el comprador no puede cambiarlo por su propio perro.') : ''}${frame(sober(), 1440, 900, .36, 'Opción C · la versión sobria: serif, foto sin recortar, acento rojizo. Correcta, pero es el carril de Hollowell ($39).')}
<div class="panel" style="flex:1;min-width:420px"><div class="kick">Por qué A</div><ul class="why"><li>Es lo que comparten las dos referencias que pude ver: un perro grande en el centro y trazos a mano encima.</li><li>El comprador cambia la foto por la de su perro sin fondo y la web sigue siendo suya. Con un perro dibujado, no.</li><li>La foto aporta la confianza que pide un negocio que cuida animales; el dibujo aporta el carácter.</li><li>Ninguna template del nicho combina hoy tarjeta crema, foto recortada, pelota y correa dibujada.</li></ul></div></div>
<div class="row" style="margin-top:24px">${rivals ? `<figure class="fr" style="flex:1;min-width:700px"><img src="${rivals}" style="width:100%;border-radius:10px;box-shadow:0 0 0 1px rgba(27,67,50,.14)"><figcaption>Resultados de “dog daycare” en el Marketplace, 4 dic 2026. Hollowell y otra más ya usan verde oscuro con foto.</figcaption></figure>` : ''}
<div style="display:flex;flex-direction:column;gap:18px">${frame(hero('day', 'desktop'), 1440, 900, .34, 'Miniatura con Día. No se parece a ninguna de la rejilla. Recomendada.')}${frame(hero('night', 'desktop'), 1440, 900, .34, 'Miniatura con Noche. Buena, pero compite con los verdes que ya hay.')}</div></div>

<h2 class="sec">9 · Lo que tienes que decidir</h2>
<div class="panel" style="max-width:1000px"><ol class="open">
<li><b>El perro:</b> fotografiado y recortado (A) o dibujado entero (B). <i>Recomiendo A.</i></li>
<li><b>Estado por defecto y miniatura del Marketplace:</b> Día (crema) o Noche (verde). <i>Recomiendo Día.</i></li>
<li><b>Wordmark:</b> pelota como punto (A) o las dos t unidas por la correa (B). <i>Recomiendo A.</i></li>
<li><b>Ancho del titular:</b> estrecho, como en el hero, o normal. <i>Recomiendo estrecho.</i></li></ol>
<p style="margin:14px 0 0;color:${C.moss}">Las fotos del perro y los dibujos de este tablero son pruebas generadas con Recraft para decidir la dirección. Las imágenes finales se producen y revisan a tamaño completo durante la construcción.</p></div>

</div></body></html>`;
fs.writeFileSync(out, html);
if (process.argv[3]) {
  const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>') + 8);
  fs.writeFileSync(process.argv[3], `<!doctype html><html><head><meta charset="utf-8">${css}</head><body style="background:#fff"><div id="day-1440">${hero('day', 'desktop')}</div><div id="night-1440">${hero('night', 'desktop')}</div><div id="day-390" style="width:390px">${hero('day', 'mobile')}</div><div id="night-390" style="width:390px">${hero('night', 'mobile')}</div></body></html>`);
}
console.log('written', out, Math.round(html.length / 1024), 'KB');
