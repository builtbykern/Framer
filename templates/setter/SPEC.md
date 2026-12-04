# Setter — spec

Working name. A premium, multi-page Framer template for dog hotels, boarding houses and daycare clubs.

## 1. Why this, in numbers

Framer Marketplace, read live on 3 Dec 2026 (method and full tables in [`research/2026-12-proxima-template-nichos.md`](../../research/2026-12-proxima-template-nichos.md)):

- 5 dedicated dog daycare / boarding templates exist. 3 are free, the other two cost $29 and $39. None is an Agent Template.
- Across all pet templates (94), 69 are free and only 7 cost $59 or more. Most are tagged colourful, playful or pastel.
- No public sales data exists for this niche. The bet is on low premium competition, not on proven demand.

## 2. Buyer

1. **Freelancers and small agencies** building a site for a local dog hotel or daycare. They want a finished structure they can rebrand in an afternoon, and the template cost disappears inside the client fee.
2. **Owners of boutique dog hotels, country boarding kennels and daycare clubs** who charge premium rates and want a site that looks like it.

Both need to answer the same question for a nervous dog owner: *what will my dog's day look like, and can I trust you?*

## 3. Positioning

**Calm page, mischief with a system.** The layout is ordered and quiet; the character sits in a big dog with a hand-drawn lead, a dry voice, a ball you can throw on every page, and a set of objects from the house (dog tags, a till receipt, the evening notes, photo prints, stickers) that replace the sections every template has. Full canon in [`BRAND.md`](BRAND.md). A working prototype of every page is in [`prototype/`](prototype/); what it takes to build it in Framer is in [`INTEGRATION.md`](INTEGRATION.md).

Every competitor either shouts in colour and type (marigold and plum, bubble letters, paw icons), stops at one page, or goes warm-editorial with a serif. Setter does none of the three.

| Competitor | Price | What it does | Where Setter wins |
|---|---|---|---|
| Hollowell | $39 | Warm, editorial; 6 pages; prices and FAQ in CMS; demo photos not included; one setup skill | Cheaper, deeper (more pages and collections), photography included, a character of its own |
| GOOD DOG | Free | Bold, playful; 20 pages; services, team, gallery, journal in CMS; service finder | Tone. Boarding-first structure rather than grooming-first |
| Leash | $29 | Bold, playful; hours picker; a page per play yard | Same price. Tone, CMS depth, trust content |
| Basko | Free | One page, 13 sections, booking form | Multi-page, CMS |
| PawPaw | Free | "Premium" sections, plans, form | Multi-page, CMS, real editorial identity |

Do not compete on page count alone: GOOD DOG gives away 20. Compete on tone, trust content, photography and how easy it is to edit with the agent.

**Price: $29**, set by the studio on 4 Dec 2026 (the first draft of this spec said $59). That is level with Leash and below both Hollowell and the niche's paid median of $34–39. Scope is unchanged.

## 4. Pages

| Page | Purpose | Notes |
|---|---|---|
| Home | Promise, today's dogs, the house in three numbers, how it works in three steps, the day in brief, rooms, services and rates, the evening note, a quote, the team | Hero card with the Day / Night switch, a cut-out dog and the ball. Roll call, dog tags, three steps on a lead, a hand of hour cards, rooms with key tags, a receipt, the note pile, prints. No carousel |
| Stays | Overnight boarding: room types, what a stay includes | Lawn header with the sleeping dog. CMS list → Stay detail |
| Stay detail (CMS) | One room type: size, rate, what is included, gallery, other rooms | Print with key tag in the header; ticks; a receipt for the room's rates |
| Daycare | Half and full days, play groups by size, energy and manners, the day in brief, requirements | Dog tags with the three words; a hand of hour cards |
| Services | Grooming, training, transport, extras, grouped | CMS list → Service detail |
| Service detail (CMS) | One service: who it is for, duration, price, other services | Price sticker in the header; a receipt for the service's rates |
| A day here | Hour-by-hour routine, then the note that comes home | The trust page. Header split day over night; hour cards that pile up on scroll, from the Day collection; the note pile |
| Rates | Every price on one page, by group and dog size | One long receipt built from the Rates collection, with "good to know" beside it |
| Before you book | Vaccinations, settling visit, what to bring, cancellation, first questions | Four sheets under clips, with ticks. Competitors bury or skip this |
| Team | The people who look after the dogs | Photo prints with a "known for" caption. CMS list, no detail page |
| Journal | Articles | CMS list → Article detail. Covers are spot drawings on a yellow disc, not photos |
| Article (CMS) | | |
| Visit | Address, hours, tours, how to find the gate | Lawn header with the tour times on a sticker; three steps on a lead; text and link, no embedded map |
| Book | Booking request form | Native Framer Form. The dog reads over the top of it |
| FAQ | Grouped questions | CMS. The ball is the dot of the question mark |
| Privacy, Terms | Legal placeholders | |
| 404 | Custom | A giant 4●4 whose zero is the ball |

Every page closes with the same yellow booking prompt and the lawn footer.

Breakpoints: Framer's defaults. Desktop 1200 and wider (drawn at 1440), Tablet 810–1199 (drawn at 1024), Phone up to 809 (drawn at 390).

## 5. CMS collections

Seed files in [`cms/`](cms/).

| Collection | Fields | Seed |
|---|---|---|
| Stays | Title, Slug, Summary, Best for, Size, Night rate, Includes, Image, Gallery, Order | `stays.csv` |
| Services | Title, Slug, Category (Day / Care / Extra), Summary, Best for, Duration, From price, Price unit, Drawing, Order | `services.csv` |
| Rates | Service, Group (Daycare / Stays / Grooming / Extras / First morning), Dog size, Price, Unit, Note, Order | `rates.csv` |
| Team | Name, Slug, Role, Known for, Bio, Qualification, Portrait, Order | `team.csv` |
| Journal | Title, Slug, Date, Category, Excerpt, Body, Drawing | `journal.csv` |
| FAQ | Question, Answer, Group, Order | `faqs.csv` |
| Day | Time, Title, Line, Mode (Day / Night), Drawing, Order | `day.csv` |
| Notes | Day, Note, Carer, Order | `notes.csv` |
| Quotes | Quote, Name, Dog, Order | `quotes.csv` |

Added in the second pass: the Notes and Quotes collections, and the fields Group (Rates), Best for and Drawing (Services), Known for (Team), Drawing (Day, Journal). Image, Gallery and Portrait have no column in the seed files; they are filled in Framer. `Drawing` holds the name of a spot drawing (bowl, lead, bed, van, brush, card, latch, note). How each field is bound, and what Framer cannot do with them, is in [`INTEGRATION.md`](INTEGRATION.md).

Site-wide variables (one place to edit): business name, phone, email, address, opening hours, booking portal URL.

## 6. Booking, payments, members

Framer has no native accounts, payments or bookings. The listing must not promise them.

- **Book** is a native Framer Form that sends a request: owner details, dog's name, breed, age and weight, service, dates, vaccination confirmation, notes.
- A single **booking portal URL** variable drives every "Book" button. Leave it empty to use the form; fill it to send visitors to the business's own system (Gingr, MoeGo, Revelation Pets, PetExec or similar).
- Daycare passes and monthly plans are shown as pricing with a link, not sold on the site.

## 7. Visual direction

The canon is [`BRAND.md`](BRAND.md): colour styles, text styles by breakpoint, shapes, imagery, voice and motion. In short:

- Paper ground, one deep green for all text, one tennis-ball accent, a rust red only in hand-drawn marks. No pastels, no paw icons.
- Bricolage Grotesque for display, Instrument Sans for text, Newsreader Italic for the carer's note. Not Fraunces.
- A photographed dog, cut out on a flat rounded card, with a hand-drawn lead over it. About 20 photographs and eight small line drawings in place of icons.
- Objects from the house in place of generic sections: dog tags on a line, key tags on room photos, a till receipt for prices, the evening notes in a pile, photo prints, stickers and a rubber stamp.
- Three signature interactions: a ball you can throw (now on every page), a Day / Night switch, and "A day here" as a scroll story. Besides those, paper that can be moved and tags that swing. Reduced motion respected.

### References

Chosen by the studio on 4 Dec 2026. What was seen in each, and what is taken, is in [`REFERENCES.md`](REFERENCES.md).

| Reference | Recognition | Seen | What Setter takes |
|---|---|---|---|
| [Don't Board Me](https://dontboardme.com/) | Awwwards Site of the Year, Users' Choice 2024 | Yes | The ball, a hand-drawn lead, one loud line of type, cards that pile up on scroll |
| [VOLDOG FOOD](https://www.voldogfood.com/) | Awwwards Honorable Mention, 5 Jun 2026 | Yes, without its fonts or motion | Calm layout, rounded hero card with a cut-out dog, one text colour, pill switch |
| [Kindred Pet Care](https://www.awwwards.com/sites/kindred-pet-care) | Awwwards Honorable Mention, 26 Apr 2024 | No | Structure only: a page per service, plans, team, journal |

## 8. Agent skills

Framer's Agent Template guide advises a small set: `/design-system` first, then a skill only for a task buyers repeat. From the studio pack in the "Templates" project keep `design-system`, `replace-logo`, `page-metadata` and `launch-checklist`; review the rest when the pack is opened.

For this template:

| Skill | What it does |
|---|---|
| `/update-rates` | Edits the Rates collection and keeps the Home and Daycare teasers in step |
| `/new-service` | Adds a service with the right category, price unit and detail page content |
| `/connect-booking` | Sets or clears the booking portal URL and checks every Book button |
| `/set-requirements` | Rewrites the vaccination, assessment and cancellation rules for the buyer's business |
| `/drawings` | Shows or hides the drawn layer (lead, sparks, spot drawings) across the site |

Ship a design-system page and a short walkthrough video, as the Agent Template category requires. Every page uses the layout template, as the guide's checklist asks.

## 9. Listing draft

- **Title:** Setter
- **Intro:** Dog hotel & daycare. Calm page, mischief with a system
- **Main category:** Services. Tag for pet.
- **Price:** $29
- **Opening lines:** Setter is a calm template with a character of its own for dog hotels, boarding houses and daycare clubs. It is built around the question every owner asks before they book: what will my dog's day look like?
- **Perfect for:** dog hotels, boarding kennels, dog daycare, dog day clubs, groomers that offer daycare, dog trainers with boarding, pet resorts.
- State plainly: booking is a request form or a link to your own booking system; photos in the demo are included.

## 10. Acceptance checks

- [x] Name confirmed free on the Marketplace (searched 4 Dec 2026; nearest is "Seater"). Check again on the day of listing
- [x] Brand board approved; `BRAND.md` section 11 closed (4 Dec 2026)
- [x] Every page prototyped and checked at 1440, 1024 and 390, with the interactions tested ([`prototype/`](prototype/))
- [ ] `BRAND.md` section 12 closed: currency and spelling, final art
- [ ] Every page in section 4 exists in Framer at Desktop, Tablet and Phone
- [ ] Every collection in section 5 is bound; no hard-coded prices outside Rates
- [ ] Booking form submits and shows a success state; portal URL switch works on every Book button
- [ ] No lorem ipsum, no creator byline or studio links inside the demo
- [ ] Custom 404, page metadata and social image on every page
- [ ] Hover and pressed states on every interactive element; visible focus
- [ ] The ball, the switch, "A day here" and the note pile work on touch and with reduced motion
- [ ] No section fails the test in `BRAND.md` section 1 ("could this sit in a template for dentists?")
- [ ] Every drawn layer can be hidden and the section still composes
- [ ] All skills run on a fresh remix
- [ ] Listing copy promises no accounts, payments or native bookings
