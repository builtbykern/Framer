// node build.js [outHtml]
// Builds the Setter prototype as one self-contained HTML file. Content comes from ../../cms/*.csv,
// so a field the design needs and the collections lack shows up here first.
const fs = require('fs');
const path = require('path');
const SRC = __dirname;
const CMS = path.join(SRC, '..', '..', 'cms');
const out = process.argv[2] || path.join(SRC, '..', 'setter-prototype.html');

// ---------- data ----------
function csv(name) {
  const t = fs.readFileSync(path.join(CMS, name + '.csv'), 'utf8');
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter(r => r.some(Boolean)).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}
const byOrder = (a, b) => (+a.Order || 0) - (+b.Order || 0);
const stays = csv('stays').sort(byOrder), services = csv('services').sort(byOrder), rates = csv('rates').sort(byOrder);
const team = csv('team').sort(byOrder), journal = csv('journal'), faqs = csv('faqs').sort(byOrder), day = csv('day').sort(byOrder), quotes = csv('quotes').sort(byOrder), notes = csv('notes').sort(byOrder);
const DOGS = ['bruno', 'olive', 'monty', 'juno', 'pickle', 'otis', 'mabel', 'ted', 'wilma', 'crumpet'];

const SITE = {
  name: 'Setter', line: 'Dog hotel & day club', phone: '555 0142', email: 'hello@setter.example', cur: '$',
  address: ['Quince Farm', 'Mill Lane', 'Larkmoor'],
  hours: [['Daycare', 'Monday to Friday, 7.30 to 18.30'], ['', 'Saturday, 8.00 to 17.00'], ['Stays', 'Every day of the year'], ['Tours', 'Tuesday and Thursday at 11.00, by appointment']],
};

// ---------- helpers ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '’');
const money = p => +p === 0 ? 'Free' : SITE.cur + p;
const ROOMIMG = { 'the-loft': 'room-loft', 'the-garden-room': 'room-garden', 'the-pair': 'room-pair', 'the-house-suite': 'room-suite' };
const TEAMIMG = { 'ines-marlowe': 'team-ines', 'tobias-reed': 'team-tobias', 'hana-okafor': 'team-hana', 'wren-castellan': 'team-wren' };
const fromRate = title => Math.min(...rates.filter(r => r.Service === title).map(r => +r.Price));
const date = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const ballSvg = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#D8F05A"/><path d="M8 34 C30 40 44 58 40 96" fill="none" stroke="#1B4332" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><path d="M60 3 C54 34 70 56 97 62" fill="none" stroke="#1B4332" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/></svg>`;
const sparks = `<svg class="sparks" width="58" height="58" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#B4532F" stroke-width="5" stroke-linecap="round"><path d="M12 40 C8 30 8 22 11 12"/><path d="M28 44 C30 32 34 24 42 14"/><path d="M40 52 C46 46 52 42 60 40"/></g></svg>`;
const sun = `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></g></svg>`;
const moon = `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
const arrow = `<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const LEAD = 'M1250 392 C1214 462 1150 500 1084 540 C1010 584 960 650 1012 696 C1058 736 1118 696 1082 652 C1046 610 950 640 892 700 C866 728 850 748 832 772';

const arrowScr = `<svg class="scr drawn" width="64" height="44" viewBox="0 0 70 46" aria-hidden="true"><path d="M4 8 C22 2 46 10 58 34 M58 34 L43 31 M58 34 L62 19"/></svg>`;
const wm = () => `<a class="wm" href="#/" aria-label="Setter, home">setter${ballSvg}</a>`;
const wmPlain = `<span class="wm">setter${ballSvg}</span>`;
const btn = (label, href, kind = 'pri', cls = '') => `<a class="btn ${kind} ${cls}" href="${href}">${label}<i></i></a>`;
const spot = (name, alt = '', cls = '') => name ? `<img class="spot drawn ${cls}" data-img="spot-${name}" alt="${alt}">` : '';
const photo = (key, alt, cls = '', style = '') => `<figure class="ph ${cls}"${style ? ` style="${style}"` : ''}><img data-img="${key}" alt="${esc(alt)}"></figure>`;
const slot = (label, style = '') => `<figure class="ph empty"${style ? ` style="${style}"` : ''}><span class="label">Photo to make · ${label}</span></figure>`;
const crumb = (...parts) => [`<a href="#/">Setter</a>`, ...parts].join('<span>/</span>');
const tlink = (label, href) => `<a class="tlink" href="${href}">${label}</a>`;
const sechead = (title, link = '', max = '') => `<div class="sechead"><h2 class="dm"${max ? ` style="max-width:${max}"` : ''}>${title}</h2>${link}</div>`;
// the loose pieces
const sticker = (html, kind = 'y', style = '') => `<span class="sticker ${kind}"${style ? ` style="${style}"` : ''}>${html}</span>`;
const ktag = (n, title, price) => `<span class="ktag"><span class="label muted">No. ${n}</span><b class="sub">${esc(title)}</b><span class="fromline">from <b>${price}</b> a night</span></span>`;
const dtag = (kind, big, small, drop, rot, up = 0) => `<li class="dtag ${kind}" style="--drop:${drop}px;--rot:${rot}deg;--up:${up}px"><b>${big}</b><span>${small}</span></li>`;
// a page header: one colour, one piece of art, and the ball somewhere on it
const phead = ({ crumbs, title, lead, actions = '', tone = 'linen', art = '', ball = [.86, .24], ballM = null, extra = '' }) => `<header class="phead wrap"><div class="phead-card ${tone}" data-ball style="--bx-d:${ball[0]};--by-d:${ball[1]}${ballM ? `;--bx-m:${ballM[0]};--by-m:${ballM[1]}` : ''}"><div class="txt"><p class="label crumb">${crumbs}</p><h1 class="dl">${title}</h1><p class="lead measure">${lead}</p>${actions ? `<div class="row" style="margin-top:28px">${actions}</div>` : ''}</div><div class="art" aria-hidden="true">${art}</div>${extra}<div class="tball" aria-hidden="true">${ballSvg}</div></div></header>`;

// hours
const FR = [-8, -4, 1, 5, 9], FY = [34, 10, 0, 12, 40];
const fcard = (d, i) => `<a class="fcard${d.Mode === 'Night' ? ' night' : ''}" href="#/a-day-here" style="--i:${i};--rot:${FR[i]}deg;--y:${FY[i]}px"><b class="time">${d.Time}</b><span class="label">${esc(d.Title)}</span>${spot(d.Drawing)}</a>`;
const fan = () => `<div class="fan">${[day[0], day[1], day[3], day[6], day[8]].map(fcard).join('')}</div>`;
// rooms
const RDROP = [0, 60, 20, 78], RROT = [-1.6, 1.3, -1, 1.8], TROT = [-6, 5, -3, 7];
const room = (s, i, n = stays.indexOf(s) + 1) => `<a class="room" href="#/stays/${s.Slug}" style="--drop:${RDROP[i % 4]}px;--rot:${RROT[i % 4]}deg;--trot:${TROT[i % 4]}deg">${photo(ROOMIMG[s.Slug], s.Title)}${ktag(n, s.Title, money(fromRate(s.Title)))}<p class="cap">${esc(s['Best for'])}</p></a>`;
// the receipt
const rline = (what, amt, small = '', unit = '', cls = '') => { const sm = [small, unit].filter(Boolean).join(' · '); return `<div class="rline ${cls}"><span class="what"><b>${what}</b>${sm ? `<small>${sm}</small>` : ''}</span><i class="dots"></i><span class="amt">${amt}</span></div>`; };
const rateLine = (r, withName = true) => rline(withName ? esc(r.Service) : esc(r['Dog size'] === 'Any' ? r.Service : r['Dog size']), money(r.Price), [withName && r['Dog size'] !== 'Any' ? r['Dog size'] : '', r.Note].filter(Boolean).map(esc).join(' · '), esc(r.Unit));
const rEnd = `<div class="rule"></div>${rline('Added at the desk', SITE.cur + '0')}<div class="rule"></div>${rline('Surprises', 'None', '', '', 'total')}`;
const receipt = (body, { head = 'Rates, in brief', foot = '', stamp = 'No<br>extras<br>at the desk', rot = 2.2, cls = '' } = {}) => `<div class="receipt-wrap ${cls}" style="--rot:${rot}deg"><div class="receipt"><div class="rhead">${wmPlain}<p class="label muted">${head}</p></div>${body}${foot}<div class="barcode" aria-hidden="true"></div></div>${stamp ? sticker(stamp, 'stamp') : ''}</div>`;
// rows
const svcRow = s => `<a href="#/services/${s.Slug}">${spot(s.Drawing)}<h3 class="sub">${esc(s.Title)}</h3><p class="muted">${esc(s.Summary)}</p><span class="dur label muted">${esc(s.Duration)}</span><span class="price"><span class="num">${money(s['From price'])}</span></span></a>`;
const miniRow = s => `<a href="#/services/${s.Slug}">${spot(s.Drawing)}<div><h3 class="sub">${esc(s.Title)}</h3><p class="muted">${esc(s.Duration)}</p></div><span class="num">${money(s['From price'])}</span></a>`;
const quote = q => { const [dog, ...rest] = q.Dog.split(', '); return `<figure class="sec wrap quote">${sticker(`<b>${esc(dog)}</b><span>${esc(rest.join(', '))}</span>`, 'y')}<div><blockquote>“${esc(q.Quote)}”</blockquote><figcaption class="label">${esc(q.Name)}, who came with ${esc(dog)}</figcaption></div></figure>`; };
// the evening notes: a pile, last night on top
const NX = ['20%', '2%', '22%', '5%'], NY = [44, 118, 196, 262], NR = [6, -4, 3, -3];
const noteHtml = (n, style, loose = true) => `<div class="nnote${n.Note.length < 12 ? ' short' : ''}"${loose ? ' data-loose' : ''} style="${style}"><p class="label"><span>${esc(n.Day)}</span><span>${esc(n.Carer)}</span></p><p>${esc(n.Note)}</p></div>`;
const notePile = () => `<div class="npile" data-loosebox>${[...notes].reverse().map((n, i) => noteHtml(n, `--x:${NX[i]};--y:${NY[i]}px;--rot:${NR[i]}deg`)).join('')}
  <figure class="print" data-loose style="--rot:6deg">${photo('photo-room', 'A red setter looking down, photographed during the day')}<figcaption class="cap">Monday, ten past four</figcaption></figure>
  <p class="say drawn" aria-hidden="true">Go on, shuffle them.${arrowScr}</p></div>`;
const faqItem = f => `<details><summary><span class="sub">${esc(f.Question)}</span><span class="plus"></span></summary><p class="ans">${esc(f.Answer)}</p></details>`;
const switchHtml = `<div class="switch" role="group" aria-label="Show daycare or overnight stays"><button type="button" class="label" data-set="day" aria-pressed="true">${sun}Day</button><button type="button" class="label" data-set="night" aria-pressed="false">${moon}Night</button></div>`;
// three steps on one lead
const PLINE = 'M-30 96 C-6 70 12 48 33 42 C90 26 150 30 200 56 C236 76 250 112 280 104 C312 96 306 46 276 50 C250 54 256 110 300 130 C330 142 352 146 378 146 C440 146 500 186 560 172 C630 154 650 96 724 76 C790 58 860 30 920 58 C960 78 980 70 1040 40';
const PDROP = [0, 104, 34], SROT = [7, -6, 5];
const pathSteps = steps => `<div class="path" data-inview><svg class="pline drawn" viewBox="0 0 1000 270" preserveAspectRatio="none" aria-hidden="true"><path d="${PLINE}"/></svg><ol class="psteps">${steps.map(([t, p, d], i) => `<li class="pstep" style="--drop:${PDROP[i]}px;--srot:${SROT[i]}deg"><span class="pnum">${i + 1}</span><h3 class="h">${t}</h3><p class="muted">${p}</p>${spot(d)}</li>`).join('')}</ol></div>`;

// ---------- pages ----------
const pages = [];
const page = (route, title, html, cls = '') => pages.push({ route, title, html, cls });

// Home
const heroCopy = where => `<div class="hero-copy ${where}"${where === 'out' ? ' data-mode="day"' : ''}>
  <p class="lead swap"><span class="m-day">Daycare for dogs who like company, in play groups of eight with two carers. Home by half past six.</span><span class="m-night" aria-hidden="true">Somebody stays up anyway. Overnight stays in four rooms, with a carer asleep down the hall.</span></p>
  <div class="row"><span class="swap"><span class="m-day">${btn('Book a day', '#/book')}</span><span class="m-night" aria-hidden="true">${btn('Book a night', '#/book')}</span></span>${btn('See the rates', '#/rates', 'sec')}</div></div>`;
const rollItems = DOGS.map(n => n === 'ted' ? `<span class="dl gone">ted</span><span class="aside">went home at four</span>${ballSvg}` : `<span class="dl">${n}</span>${ballSvg}`).join('');
page('/', 'Dog hotel & day club', `
<section class="hero wrap">
  <div class="hero-card" data-mode="day" data-ball>
    <h1 class="dxl swap"><span class="m-day">they won’t ask<br>when you’re<br><span class="hl">coming</span> back.</span><span class="m-night" aria-hidden="true">lights out<br>at nine.</span></h1>
    <div class="stage" aria-hidden="true"><img class="dog dog-day" data-img="dog-day" alt=""><span class="shadow"></span><img class="dog dog-night" data-img="dog-night" alt=""><svg class="leadline drawn" viewBox="0 0 1360 760"><path pathLength="1" d="${LEAD}"/></svg></div>
    <div class="hint drawn" aria-hidden="true"><span class="say">Go on, throw it.</span>${sparks}</div>
    <div class="tball" aria-hidden="true">${ballSvg}</div>
    ${heroCopy('in')}
    ${switchHtml}
  </div>
  ${heroCopy('out')}
</section>

<div class="rollcall"><p class="sticker g"><b>in<br>today</b></p><div class="track" aria-hidden="true">${rollItems}${rollItems}</div><p hidden>In today: ${DOGS.join(', ')}.</p></div>

<section class="sec wrap intro">
  <div><p class="label muted">${esc(SITE.line)}</p>
    <h2 class="dl">a small house in the country. <span class="hl">twenty-four</span> dogs by day, <span class="hl">nine</span> by night.</h2>
    <div class="stackv"><p class="lead measure">Small on purpose. It is how four people can know every dog by name, and which one will not eat if another is watching.</p><p>${tlink('Meet the four of us', '#/team')}</p></div></div>
  <ul class="dtags">${dtag('y', '8 : 2', 'dogs to carers. No exceptions for charm.', 84, -5, 9)}${dtag('l', '19.30', 'the note goes out, with a photo.', 236, 3)}${dtag('g', '21.00', 'lights out. A carer down the hall.', 40, 6, 9)}</ul>
</section>

<section class="sec wrap">
  ${sechead('a morning first. then a routine. then they stop looking back at the gate.', tlink('Before you book', '#/before-you-book'), '17ch')}
  ${pathSteps([['A settling visit', 'Free. Three hours. Bring the dog. We meet them, see how they mix and agree food and rest times with you.', 'latch'], ['A routine, written down', 'Which group, which room, what they eat and when they sleep. You get a copy, and so does everyone on shift.', 'note'], ['Days or nights', 'Daycare by the day or with a ten-day pass. Stays by the night. The note comes home every evening.', 'bed']])}
</section>

<section class="sec wrap dayteaser">
  <div class="stackv"><p class="label muted">A day here</p><h2 class="dm">the same day, every day.</h2><p class="lead muted measure">Dogs like to know what comes next. So do owners. Here is the routine, from doors open to lights out.</p><p>${tlink('See the whole day', '#/a-day-here')}</p></div>
  ${fan()}
</section>

<section class="sec wrap">
  ${sechead('four rooms and a carer down the hall.', tlink('All stays', '#/stays'), '13ch')}
  <div class="rooms">${stays.map((s, i) => room(s, i)).join('')}</div>
</section>

<section class="sec wrap split">
  <div><h2 class="dm" style="margin-bottom:40px;max-width:9ch">daycare, a bath, a lift home.</h2><div class="rows mini">${[services[1], services[3], services[6], services[7]].map(miniRow).join('')}</div><p style="margin-top:28px">${tlink('Everything we do', '#/services')}</p></div>
  ${receipt(rateLine(rates[1]) + rateLine(rates[5]) + rateLine(rates[9]) + rline('Settling visit', 'Free', '', 'three hours') + rEnd, { foot: `<p class="note">Every price on one page.<br>We’d want that too.</p><p class="more">${tlink('See the rates', '#/rates')}</p>` })}
</section>

<section class="sec wrap"><div class="lawncard lawn split mid">
  ${notePile()}
  <div class="stackv"><p class="label muted">Every evening</p><h2 class="dm">a photo every day, a note every evening.</h2><p class="lead">Some nights it just says “Slept.”</p><p class="measure-l muted">Wren writes them before eight: what they ate, who they played with, anything we noticed. No adjectives we would not use to your face.</p><p>${tlink('How to read the note', '#/journal/reading-the-note-that-comes-home')}</p></div>
</div></section>

${quote(quotes[0])}

<section class="sec wrap">
  ${sechead('four people who know which one is yours.', tlink('Meet the team', '#/team'), '14ch')}
  <ul class="team">${team.map((t, i) => `<li style="--drop:${[0, 52, 14, 66][i]}px"><a class="print" href="#/team" style="--rot:${[-3, 2, -1.5, 3][i]}deg">${photo(TEAMIMG[t.Slug], `${t.Name} with a dog`)}<span class="cap">${esc(t.Name.split(' ')[0])}. ${esc(t['Known for'])}.</span></a><p class="label role">${esc(t.Role)}</p></li>`).join('')}</ul>
</section>`);

// Stays
page('/stays', 'Stays', `
${phead({ crumbs: crumb('<span>Stays</span>'), title: 'a room of their own.', lead: 'Four kinds of room and a carer asleep down the hall. Nine dogs at most, any night of the year.', actions: btn('Book a night', '#/book') + btn('See the rates', '#/rates', 'sec'), tone: 'lawn', art: `<span class="a-shadow"></span><img class="a-sleeper" data-img="dog-night" alt="">`, ball: [.6, .2], ballM: [.14, .78] })}
<section class="sec wrap rooms-long">${stays.map((s, i) => `<article class="split mid${i % 2 ? ' rev' : ''}">
  <div class="stackv"><p class="label muted">${esc(s.Size)} · from ${money(fromRate(s.Title))} a night</p><h2 class="dm">${esc(s.Title)}</h2><p class="lead muted measure">${esc(s.Summary)}</p><p><b style="font-weight:600">Best for:</b> ${esc(s['Best for']).toLowerCase()}.</p><p>${tlink('See the room', '#/stays/' + s.Slug)}</p></div>
  <a class="room" href="#/stays/${s.Slug}" aria-label="${esc(s.Title)}" style="--rot:${RROT[i]}deg;--trot:${TROT[i]}deg">${photo(ROOMIMG[s.Slug], s.Title)}${ktag(i + 1, s.Title, money(fromRate(s.Title)))}</a></article>`).join('')}
</section>
<section class="sec wrap split">
  <div class="stackv"><h2 class="dm">every stay includes</h2><p class="lead muted measure">Whichever room. None of it is an extra.</p></div>
  <ol class="rows steps">
    <li><h3 class="sub">Two walks a day</h3><p class="muted">Morning in the back field, evening round the orchard. Three in the House Suite.</p>${spot('lead')}</li>
    <li><h3 class="sub">Their own food</h3><p class="muted">Fed in separate rooms, at the times you give us.</p>${spot('bowl')}</li>
    <li><h3 class="sub">The evening note</h3><p class="muted">A photo and a few lines, sent before eight.</p>${spot('note')}</li>
  </ol>
</section>
${quote(quotes[1])}`);

stays.forEach((s, n) => {
  const mine = rates.filter(r => r.Service === s.Title), others = stays.filter(o => o !== s);
  page('/stays/' + s.Slug, s.Title, `
${phead({ crumbs: crumb('<a href="#/stays">Stays</a>', `<span>${esc(s.Title)}</span>`), title: esc(s.Title), lead: esc(s.Summary), actions: btn('Book a night', '#/book') + btn('All rooms', '#/stays', 'sec'), art: `<div class="print a-print" style="--rot:3deg">${photo(ROOMIMG[s.Slug], s.Title)}<span class="cap">${esc(s.Title)}, ${esc(s.Size)}</span><span style="--trot:8deg;display:contents">${ktag(n + 1, s.Title, money(fromRate(s.Title)))}</span></div>`, ball: [.6, .82], ballM: [.16, .84] })}
<section class="sec wrap split">
  <div class="stackv loose"><h2 class="dm">what the stay includes</h2><ul class="ticks">${s.Includes.split(',').map(x => `<li>${esc(x.trim().replace(/^./, c => c.toUpperCase()))}</li>`).join('')}</ul><dl class="meta"><dt class="label">Best for</dt><dd>${esc(s['Best for'])}</dd><dt class="label">Size</dt><dd>${esc(s.Size)}</dd></dl></div>
  ${receipt(mine.map(r => rateLine(r, false)).join('') + rline('Settling visit', 'Free', '', 'first morning') + rEnd, { head: `${esc(s.Title)} · per night` })}
</section>
<section class="sec wrap"><div class="gallery">${photo(ROOMIMG[s.Slug], s.Title + ', the room')}${photo('grounds', 'The back field with dogs playing')}${slot(esc(s.Title) + ' at night, lamp on')}</div></section>
<section class="sec wrap">${sechead('the other rooms', tlink('All stays', '#/stays'))}<div class="rooms three">${others.map((o, i) => room(o, i)).join('')}</div></section>`);
});

// Daycare
page('/daycare', 'Daycare', `
${phead({ crumbs: crumb('<span>Daycare</span>'), title: 'eight dogs, two carers.', lead: 'No exceptions for charm. Half days, full days and a ten-day pass, in play groups matched by size, energy and manners.', actions: btn('Book a day', '#/book') + btn('A day here', '#/a-day-here', 'sec'), art: `<img class="a-dog" data-img="dog-day" alt="">`, ball: [.6, .8], ballM: [.16, .86] })}
<section class="sec wrap">${sechead('three ways to come', tlink('All rates', '#/rates'))}<div class="rows svc">${services.filter(s => s.Category === 'Day').map(svcRow).join('')}</div></section>
<section class="sec wrap split rev mid">
  <div class="stackv"><h2 class="dm">how a group is put together</h2><p class="lead muted measure">Three things, in this order. Breed is not one of them.</p>
    <ul class="dtags words" style="margin-top:44px">${dtag('y', 'size', 'decides the field, not the friends.', 40, -4, 9)}${dtag('l', 'energy', 'how long before they want to stop.', 92, 3)}${dtag('g', 'manners', 'how they take a no.', 28, 6, 9)}</ul>
    <p style="margin-top:36px">${tlink('Read how we do it', '#/journal/how-we-put-a-play-group-together')}</p></div>
  ${photo('grounds', 'Seven dogs in the back field with two carers watching', '', 'aspect-ratio:4/3;transform:rotate(-1.4deg)')}
</section>
<section class="sec wrap dayteaser">
  <div class="stackv"><p class="label muted">A day here</p><h2 class="dm">two fields, one quiet hour.</h2><p class="lead muted measure">Nobody is asked to be sociable all day. The routine has a rest built in, and a brush before home time.</p><p>${tlink('See the whole day', '#/a-day-here')}</p></div>
  ${fan()}
</section>
<section class="sec wrap split">
  <div class="stackv"><h2 class="dm">before the first day</h2><p class="lead muted measure">The dull part, done properly.</p><p>${tlink('Before you book', '#/before-you-book')}</p></div>
  <ul class="ticks"><li>Vaccinations in date, certificate sent ahead</li><li>Spayed or neutered if over twelve months</li><li>A free settling visit, three hours on a weekday morning</li></ul>
</section>`);

// Services
const CATS = [['Day', 'Daycare', 'By the day, or ten at a time.'], ['Care', 'Grooming', 'The same groomer each visit.'], ['Extra', 'Extras', 'Add to any day or stay.']];
page('/services', 'Services', `
${phead({ crumbs: crumb('<span>Services</span>'), title: 'a bath, a trim, a lift home.', lead: 'Everything that is not a bed for the night. Add any of it to a day or a stay.', actions: btn('Book a settling visit', '#/book'), art: `<div class="a-spots">${spot('brush')}${spot('van')}${spot('bowl')}</div>`, ball: [.92, .84], ballM: [.14, .82] })}
<section class="sec wrap">${CATS.map(([k, name, line]) => `<div class="faqgroup"><div><h2 class="h">${name}</h2><p class="muted" style="margin-top:8px">${line}</p></div><div class="rows svc">${services.filter(s => s.Category === k).map(svcRow).join('')}</div></div>`).join('')}</section>`);

services.forEach(s => {
  const mine = rates.filter(r => r.Service === s.Title), others = services.filter(o => o !== s && o.Category === s.Category).concat(services.filter(o => o.Category !== s.Category)).slice(0, 3), free = +s['From price'] === 0;
  page('/services/' + s.Slug, s.Title, `
${phead({ crumbs: crumb('<a href="#/services">Services</a>', `<span>${esc(s.Title)}</span>`), title: esc(s.Title), lead: esc(s.Summary), actions: btn(free ? 'Book a settling visit' : 'Ask for a date', '#/book') + btn('All services', '#/services', 'sec'), art: spot(s.Drawing, '', 'a-spot'), ball: [.9, .78], ballM: [.14, .84], extra: sticker(free ? '<b>free</b>three hours' : `from<b>${money(s['From price'])}</b>${esc(s['Price unit'])}`, 'y', 'right:4%;top:7%;--s:150px;--rot:10deg') })}
<section class="sec wrap split">
  <dl class="meta lead"><dt class="label">Best for</dt><dd>${esc(s['Best for'])}</dd><dt class="label">Takes</dt><dd>${esc(s.Duration)}</dd><dt class="label">Price</dt><dd>${free ? 'Free' : `From ${money(s['From price'])} ${esc(s['Price unit'])}`}</dd></dl>
  ${receipt((mine.length ? mine.map(r => rateLine(r, false)).join('') : rline('Settling visit', 'Free', '', 'three hours')) + rEnd, { head: esc(s.Title), foot: `<p class="more">${tlink('Every price on one page', '#/rates')}</p>` })}
</section>
<section class="sec wrap">${sechead('also here', tlink('All services', '#/services'))}<div class="rows svc">${others.map(svcRow).join('')}</div></section>`);
});

// A day here
const ROT = [-2.2, 1.6, -1.2, 2, -1.8, 1.2, -2, 1.5, -1];
page('/a-day-here', 'A day here', `
<header class="phead wrap"><div class="phead-card duo" data-ball style="--bx-d:.84;--by-d:.2;--bx-m:.84;--by-m:.1">
  <div class="txt"><p class="label crumb">${crumb('<span>A day here</span>')}</p><h1 class="dl"><span>a good day,</span><span class="d2">then a long sleep.</span></h1><p class="lead measure">The same routine every day, because dogs like to know what comes next. Here it is, hour by hour.</p></div>
  <div class="art" aria-hidden="true"><span class="a-shadow"></span><img class="a-sleeper" data-img="dog-night" alt=""></div>
  <div class="tball" aria-hidden="true">${ballSvg}</div>
</div></header>
<section class="sec wrap daystack">
  <div class="ds-left"><div class="stackv"><p class="label muted">7.30 to 21.00</p><h2 class="dm">from doors open to lights out.</h2><p class="lead muted measure">Nine stops. Seven belong to the day, two to the night.</p></div>
    <div class="ds-dog" aria-hidden="true"><img class="d" data-img="dog-day" alt=""><img class="n" data-img="dog-night" alt=""></div></div>
  <ol class="ds-cards">${day.map((d, i) => `<li class="${d.Mode === 'Night' ? 'is-night' : ''}" style="--i:${i};--rot:${ROT[i % ROT.length]}deg"><article class="hcard${d.Mode === 'Night' ? ' night' : ''}"><b class="time">${d.Time}</b>${spot(d.Drawing)}<h3 class="h">${esc(d.Title)}</h3><p class="lead">${esc(d.Line)}</p></article></li>`).join('')}</ol>
</section>
<section class="sec wrap"><div class="lawncard lawn split mid">
  ${notePile()}
  <div class="stackv"><p class="label muted">What comes home</p><h2 class="dm">then we tell you about it.</h2><p class="lead">A photo every day, a note every evening. Some nights it just says “Slept.”</p><p>${tlink('How to read the note', '#/journal/reading-the-note-that-comes-home')}</p></div>
</div></section>`);

// Rates
const GROUPS = [['Daycare', 'Per dog, per day.'], ['Stays', 'Per room, per night.'], ['Grooming', 'Quoted before we start.'], ['Extras', 'Add to any day or stay.']];
page('/rates', 'Rates', `
${phead({ crumbs: crumb('<span>Rates</span>'), title: 'every price on one page.', lead: 'We’d want that too. Nothing is added at the desk, and the first morning is free.', actions: btn('Book a settling visit', '#/book'), art: spot('card', '', 'a-spot'), ball: [.9, .76], ballM: [.14, .84] })}
<section class="sec wrap split rev">
  <div class="stackv loose" style="position:sticky;top:calc(var(--navh) + 32px)"><h2 class="dm">good to know</h2><ul class="ticks"><li>The settling visit is free and comes before any booking</li><li>Cancel a stay up to seven days ahead for a full refund</li><li>Cancel daycare up to forty-eight hours ahead</li><li>Peak weeks need fourteen days’ notice</li></ul><p>${tlink('Before you book', '#/before-you-book')}</p></div>
  ${receipt(GROUPS.map(([g, line]) => `<p class="label rgroup">${g}<small>${line}</small></p>${rates.filter(r => r.Group === g).map(r => rateLine(r)).join('')}`).join('') + `<p class="label rgroup">First morning</p>${rline('Settling visit', 'Free', 'before any booking', 'three hours')}` + rEnd, { head: `Every price · ${SITE.address[0]}`, foot: `<p class="note">We’d want that too.</p>`, stamp: 'Nothing<br>added<br>at the desk', rot: .7, cls: 'long' })}
</section>`);

// Before you book
const REQS = [
  ['card', 'Vaccinations', 'All in date, with the certificate sent ahead.', ['Rabies', 'Distemper and parvovirus (DHPP)', 'Kennel cough (Bordetella)', 'Certificate sent before the settling visit']],
  ['latch', 'A settling visit', 'Free, and before anything is booked.', ['Three hours on a weekday morning', 'We see how your dog mixes', 'Feeding and rest times agreed with you', 'Dogs over twelve months are spayed or neutered to join a group']],
  ['bowl', 'What to bring', 'Less than you think.', ['Their usual food, measured by the meal', 'Medication in its original packaging', 'One blanket or toy from home', 'Leave beds and bowls. We have them']],
  ['note', 'Changing your mind', 'Tell us early and it costs nothing.', ['Stays: seven days’ notice for a full refund', 'Daycare: forty-eight hours', 'Peak weeks: fourteen days', 'Dog unwell: ring us and we move the date']],
];
page('/before-you-book', 'Before you book', `
${phead({ crumbs: crumb('<span>Before you book</span>'), title: 'the dull part, done properly.', lead: 'Four things to sort before the first day. None of them takes long, and all of them are for your dog.', actions: btn('Book a settling visit', '#/book'), art: spot('card', '', 'a-spot'), ball: [.9, .76], ballM: [.14, .84], extra: sticker('Four<br>things,<br>once', 'stamp', 'right:6%;top:10%;--s:132px;--rot:12deg') })}
<section class="sec wrap"><div class="reqs">${REQS.map(([s, t, l, items], i) => `<article class="req" style="--rot:${[-1, 1.2, .8, -1.2][i]}deg"><h2 class="h">${t}</h2>${spot(s)}<p class="muted">${l}</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('')}</div></section>
<section class="sec wrap" style="padding-top:calc(var(--gap) + 44px)"><div class="faqgroup"><div><h2 class="h">Asked before a first visit</h2><p style="margin-top:14px">${tlink('All questions', '#/faq')}</p></div><div>${faqs.filter(f => f.Group === 'Before you book').map(faqItem).join('')}</div></div></section>`);

// Team
page('/team', 'Team', `
${phead({ crumbs: crumb('<span>Team</span>'), title: 'four people who know which one is yours.', lead: 'Between them: a veterinary nurse, a behaviour practitioner, a groomer and somebody awake at three in the morning.', art: `<div class="a-prints">${team.map(t => `<span class="print">${photo(TEAMIMG[t.Slug], '')}<span class="cap">${esc(t.Name.split(' ')[0])}</span></span>`).join('')}</div>`, ball: [.64, .2], ballM: [.14, .88] })}
<section class="sec wrap"><ul class="teamlong">${team.map((t, i) => `<li><span class="print" style="--rot:${[-3, 2, -2, 3][i]}deg">${photo(TEAMIMG[t.Slug], `${t.Name} with a dog`)}<span class="cap">${esc(t['Known for'])}.</span></span><div><h2 class="dm">${esc(t.Name)}</h2><p class="label muted" style="margin-top:14px">${esc(t.Role)}</p></div><div class="stackv tight"><p class="lead">${esc(t.Bio)}</p><p class="qual muted">${esc(t.Qualification)}</p></div></li>`).join('')}</ul></section>
${quote(quotes[2])}`);

// Journal
const jRow = a => `<a href="#/journal/${a.Slug}"><span class="cov">${spot(a.Drawing)}</span><span class="when"><span class="label muted">${date(a.Date)}</span><br><span class="tag" style="margin-top:10px">${esc(a.Category)}</span></span><span><h2 class="sub">${esc(a.Title)}</h2><p class="muted">${esc(a.Excerpt)}</p></span><span class="go">${arrow}</span></a>`;
page('/journal', 'Journal', `
${phead({ crumbs: crumb('<span>Journal</span>'), title: 'house notes.', lead: 'Short pieces on stays, play groups and the things owners ask us at the gate.', art: `<div class="a-notes">${noteHtml(notes[1], '--x:16%;--y:10px;--rot:6deg', false)}${noteHtml(notes[3], '--x:0%;--y:86px;--rot:-4deg', false)}</div>`, ball: [.6, .74], ballM: [.14, .86] })}
<section class="sec wrap"><div class="jlist">${journal.map(jRow).join('')}</div></section>`);
journal.forEach(a => {
  const paras = a.Body.split(/\n\n+/), more = journal.filter(o => o !== a).slice(0, 2);
  page('/journal/' + a.Slug, a.Title, `
<article class="wrap" style="padding-top:40px"><div class="article">
  <p class="label crumb muted" style="display:flex;gap:10px;margin-bottom:28px">${crumb('<a href="#/journal">Journal</a>', `<span>${esc(a.Category)}</span>`)}</p>
  <h1 class="dm" style="margin-bottom:22px">${esc(a.Title)}</h1><p class="label muted" style="margin-bottom:56px">${date(a.Date)}</p></div>
  <div class="artcov">${spot(a.Drawing)}${sticker(`<b>${esc(a.Category)}</b>`, 'g', '--s:132px;--rot:9deg')}</div>
  <div class="article"><p class="lead">${esc(paras[0])}</p>${paras.slice(1).map(p => `<p>${esc(p)}</p>`).join('')}</div>
</article>
<section class="sec wrap">${sechead('more notes', tlink('All notes', '#/journal'))}<div class="jlist">${more.map(jRow).join('')}</div></section>`);
});

// Visit
page('/visit', 'Visit', `
${phead({ crumbs: crumb('<span>Visit</span>'), title: 'come and look round.', lead: 'Tours on Tuesday and Thursday at eleven, by appointment. Dogs stay at home for this one.', actions: btn('Open in Maps', '#/visit') + btn('Ring ' + SITE.phone, '#/visit', 'sec'), tone: 'lawn', art: spot('latch', '', 'a-spot'), ball: [.9, .74], ballM: [.14, .84], extra: sticker('Tuesday<br>& Thursday,<br>at eleven', 'y', 'right:6%;top:10%;--s:158px;--rot:10deg') })}
<section class="sec wrap split mid">
  <div class="stackv loose"><div><p class="label muted" style="margin-bottom:12px">Address</p><p class="lead">${SITE.address.join('<br>')}</p></div>
    <div><p class="label muted" style="margin-bottom:12px">Hours</p><dl class="hours">${SITE.hours.map(([a, b]) => `<dt class="label">${a}</dt><dd>${b}</dd>`).join('')}</dl></div>
    <div><p class="label muted" style="margin-bottom:12px">Say hello</p><p class="lead">${SITE.phone}<br>${SITE.email}</p></div></div>
  ${photo('grounds', 'The house and the back field on an overcast morning', '', 'aspect-ratio:4/3;transform:rotate(1.4deg)')}
</section>
<section class="sec wrap">${sechead('finding us')}
  ${pathSteps([['Turn at the white gatepost', 'Mill Lane is single track for the last half mile. Passing places are marked.', 'van'], ['Park by the barn', 'Six spaces on gravel. Leave the dog in the car until we come out.', 'lead'], ['Ring at the gate', 'The yard is double-gated. We open the second once the first is shut.', 'latch']])}</section>`);

// Book
const field = (label, name, type = 'text', attrs = '') => `<div class="field"><label class="label" for="f-${name}">${label}</label><input id="f-${name}" name="${name}" type="${type}" ${attrs}></div>`;
page('/book', 'Book', `
<section class="wrap split" style="padding-top:40px">
  <div class="stackv loose" style="position:sticky;top:calc(var(--navh) + 24px)">
    <div><p class="label crumb muted" style="display:flex;gap:10px;margin-bottom:28px">${crumb('<span>Book</span>')}</p><h1 class="dl" style="margin-bottom:24px">start with a morning.</h1><p class="lead muted measure">Tell us about your dog and what you need. This sends a request, not a booking. We ring back to agree the dates.</p></div>
    <ul class="ticks"><li>We ring you before the end of the next working day</li><li>We agree a settling visit: free, three hours</li><li>Then we confirm your dates in writing</li></ul>
    <p class="muted">Rather talk? Ring ${SITE.phone}.</p>
  </div>
  <div class="formcard"><div class="readerbox"><img class="reader" data-img="dog-day" alt=""></div><p class="say drawn" aria-hidden="true">Read by a senior <br>member of the team.${arrowScr}</p>
  <div class="formpanel">
    <form class="form" novalidate>
      <fieldset><legend class="sub">You</legend>${field('Your name', 'name', 'text', 'required autocomplete="name"')}${field('Phone', 'phone', 'tel', 'autocomplete="tel"')}<div class="full">${field('Email', 'email', 'email', 'required autocomplete="email"')}</div></fieldset>
      <fieldset><legend class="sub">Your dog</legend>${field('Dog’s name', 'dog')}${field('Breed', 'breed')}${field('Age', 'age', 'text', 'placeholder="3 years"')}${field('Weight', 'weight', 'text', 'placeholder="18 kg"')}</fieldset>
      <fieldset><legend class="sub">What you need</legend><div class="field full"><label class="label" for="f-service">Service</label><select id="f-service" name="service"><option>Settling visit</option>${services.filter(s => s.Category === 'Day').map(s => `<option>${esc(s.Title)}</option>`).join('')}${stays.map(s => `<option>Stay: ${esc(s.Title)}</option>`).join('')}${services.filter(s => s.Category === 'Care').map(s => `<option>${esc(s.Title)}</option>`).join('')}</select></div>${field('From', 'from', 'date')}${field('To', 'to', 'date')}
        <div class="field full"><label class="label" for="f-notes">Anything we should know</label><textarea id="f-notes" name="notes" placeholder="Other dogs, medication, things they are afraid of"></textarea></div></fieldset>
      <label class="check full"><input type="checkbox" name="vaccinated"><span>My dog’s vaccinations are in date and I can send the certificate.</span></label>
      <div class="full" style="padding-top:8px"><button class="btn pri wide" type="submit">Send the request<i></i></button></div>
    </form>
    <div class="sent stackv"><div style="width:72px;height:72px">${ballSvg}</div><h2 class="dm">got it. we’ll ring you before the end of tomorrow.</h2><p class="lead muted">Nothing is booked yet. The settling visit comes first.</p><p>${tlink('Back to the house', '#/')}</p></div>
  </div></div>
</section>`);

// FAQ
const fgroups = [...new Set(faqs.map(f => f.Group))];
page('/faq', 'Questions', `
${phead({ crumbs: crumb('<span>Questions</span>'), title: 'asked most weeks.', lead: 'If yours is not here, ring us. It is quicker than a form.', actions: btn('Ring ' + SITE.phone, '#/visit', 'sec'), art: `<div class="a-q"><svg viewBox="0 0 240 420" aria-hidden="true"><path d="M44 112 C44 26 200 20 200 112 C200 186 120 178 120 268" fill="none" stroke="#1B4332" stroke-width="58" stroke-linecap="round"/></svg><span class="slot" data-ball-slot></span></div>` })}
<section class="sec wrap">${fgroups.map(g => `<div class="faqgroup"><h2 class="h">${esc(g)}</h2><div>${faqs.filter(f => f.Group === g).map(faqItem).join('')}</div></div>`).join('')}</section>`);

// Legal
const legal = (route, title, parts) => page(route, title, `<article class="wrap" style="padding-top:40px"><div class="article"><p class="label crumb muted" style="display:flex;gap:10px;margin-bottom:28px">${crumb(`<span>${title}</span>`)}</p><h1 class="dm" style="margin-bottom:28px">${title}</h1><p class="lead">This page holds placeholder wording. Replace it with your own before you publish.</p>${parts.map(([h, p]) => `<h2 class="sub" style="margin:40px 0 12px">${h}</h2><p>${p}</p>`).join('')}</div></article>`);
legal('/privacy', 'Privacy', [['What we collect', 'The details you send through the booking form: your name, contact details and information about your dog.'], ['How we use it', 'To reply to your request, arrange a settling visit and look after your dog during a stay.'], ['Who sees it', 'The team on shift, and your own vet if your dog is unwell. Nobody else.'], ['Your choices', 'Ask us at any time for a copy of what we hold, or to delete it.']]);
legal('/terms', 'Terms', [['Bookings', 'A request through this site is not a booking. Dates are confirmed in writing after the settling visit.'], ['Cancellations', 'Stays can be cancelled up to seven days ahead for a full refund, daycare up to forty-eight hours ahead. Peak weeks need fourteen days.'], ['Health', 'Dogs must be vaccinated and well on arrival. We may ask you to wait if they are not.'], ['If something goes wrong', 'We ring you first, then your own vet.']]);

// 404
page('/404', 'Nothing here', `
<section class="hero wrap lost"><div class="hero-card" data-mode="day" data-ball>
  <div class="inner"><p class="label muted" style="margin-bottom:20px">Page not found</p><h1 class="dl">nothing here but the ball.</h1>${btn('Back to the house', '#/')}</div>
  <p class="big404" aria-hidden="true"><span>4</span><i data-ball-slot></i><span>4</span><em class="say drawn">Go on, throw it.${arrowScr}</em></p>
  <div class="tball" aria-hidden="true">${ballSvg}</div>
</div></section>`, 'bare');

// ---------- shell ----------
const NAV = [['Stays', '#/stays'], ['Daycare', '#/daycare'], ['A day here', '#/a-day-here'], ['Rates', '#/rates'], ['Journal', '#/journal']];
const MORE = [['Services', '#/services'], ['Before you book', '#/before-you-book'], ['Team', '#/team'], ['Visit', '#/visit'], ['Questions', '#/faq']];
const nav = `<header class="nav"><div class="wrap">${wm()}<nav class="links label" aria-label="Main">${NAV.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</nav><span class="cta">${btn('Book a settling visit', '#/book')}</span><button class="btn sec sm menubtn" type="button" data-menu aria-label="Open menu">Menu</button></div></header>
<div class="menu lawn"><div class="top">${wm()}<button class="btn sec sm" type="button" data-menu aria-label="Close menu">Close</button></div><nav aria-label="Menu">${[...NAV, ...MORE].map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</nav><div class="foot">${btn('Book a settling visit', '#/book', 'pri', 'wide')}<p class="muted">Ring ${SITE.phone}</p></div></div>`;
const prompt = `<section class="sec wrap prompt"><div class="prompt-card"><img class="sleeper" data-img="dog-night" alt="">${sticker('Free.<br>Three hours.<br>Bring the dog.', 'g')}<h2 class="dxl">start with<br>a morning.</h2><div class="row">${btn('Book a settling visit', '#/book', 'dark')}${btn('Before you book', '#/before-you-book', 'sec')}<span class="or">or ring ${SITE.phone}</span></div></div></section>`;
const footer = `<footer class="footer lawn" data-ball><div class="wrap"><div class="wmrow"><a class="wm" href="#/" aria-label="Setter, home">setter<span class="slot" data-ball-slot></span></a><p class="again drawn" aria-hidden="true">${arrowScr}Go on. Again.</p></div>
  <div class="footcols"><div><p class="label">${esc(SITE.line)}</p><p class="lead">${SITE.address.join(', ')}</p><p class="muted" style="margin-top:14px">Daycare Monday to Saturday. Stays every day of the year.</p></div>
  <div><p class="label">Stay and play</p><ul>${NAV.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
  <div><p class="label">The house</p><ul>${MORE.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
  <div><p class="label">Say hello</p><ul><li>${SITE.phone}</li><li>${SITE.email}</li><li style="margin-top:18px">${btn('Book a settling visit', '#/book', 'pri', 'sm')}</li></ul></div></div>
  <div class="legal"><span>© 2026 Setter</span><span><a href="#/privacy">Privacy</a> · <a href="#/terms">Terms</a></span></div></div><div class="tball" aria-hidden="true">${ballSvg}</div></footer>`;
const pbar = `<div class="pbar" role="group" aria-label="Prototype controls"><span>Prototype</span><button type="button" data-toggle="no-drawings" data-invert="1" aria-pressed="true">Drawings</button><button type="button" data-toggle="still" data-invert="1" aria-pressed="true">Motion</button></div>`;

// ---------- assets ----------
const b64 = p => fs.readFileSync(p).toString('base64');
const mime = f => f.endsWith('.webp') ? 'image/webp' : f.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
const IMG = Object.fromEntries(fs.readdirSync(path.join(SRC, 'img')).map(f => [f.replace(/\.\w+$/, ''), `data:${mime(f)};base64,${b64(path.join(SRC, 'img', f))}`]));
const font = f => `url(data:font/woff2;base64,${b64(path.join(SRC, 'fonts', f))}) format("woff2")`;
const fonts = `@font-face{font-family:"Bricolage Grotesque";src:${font('bricolage-grotesque-latin-standard-normal.woff2')};font-weight:200 800;font-stretch:75% 100%;font-display:swap}
@font-face{font-family:"Instrument Sans";src:${font('instrument-sans-latin-wght-normal.woff2')};font-weight:400 700;font-display:swap}
@font-face{font-family:"Newsreader";font-style:italic;src:${font('newsreader-latin-standard-italic.woff2')};font-weight:200 800;font-display:swap}`;
const used = new Set(); pages.forEach(p => (p.html + nav + footer).replace(/data-img="([^"]+)"/g, (_, k) => used.add(k)));
const missing = [...used].filter(k => !IMG[k]); if (missing.length) { console.error('missing images:', missing); process.exit(1); }

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Setter — prototype</title>
<style>${fonts}
${fs.readFileSync(path.join(SRC, 'styles.css'), 'utf8')}</style></head><body>
${nav}
${pages.map(p => `<main class="page ${p.cls}" data-route="${p.route}" data-title="${esc(p.title)} — Setter" hidden>${p.html}</main>`).join('\n')}
${prompt}
${footer}
${pbar}
<script>window.IMG=${JSON.stringify(IMG)};</script>
<script>${fs.readFileSync(path.join(SRC, 'client.js'), 'utf8')}</script>
</body></html>`;
fs.writeFileSync(out, html);
fs.writeFileSync(path.join(SRC, 'routes.json'), JSON.stringify(pages.map(p => p.route), null, 1));
console.log('written', out, Math.round(html.length / 1024), 'KB,', pages.length, 'pages');
