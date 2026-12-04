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

**The quiet one.** Every competitor either shouts (giant wordmarks, marigold and plum, paw icons) or stops at one page. Setter is calm, typographic and deep.

| Competitor | Price | What it does | Where Setter wins |
|---|---|---|---|
| Hollowell | $39 | Warm, editorial; 6 pages; prices and FAQ in CMS; demo photos not included; one setup skill | Depth (more pages and collections), photography included, full skill set |
| GOOD DOG | Free | Bold, playful; 20 pages; services, team, gallery, journal in CMS; service finder | Tone. Boarding-first structure rather than grooming-first |
| Leash | $29 | Bold, playful; hours picker; a page per play yard | Tone, CMS depth, trust content |
| Basko | Free | One page, 13 sections, booking form | Multi-page, CMS |
| PawPaw | Free | "Premium" sections, plans, form | Multi-page, CMS, real editorial identity |

Do not compete on page count alone: GOOD DOG gives away 20. Compete on tone, trust content, photography and how easy it is to edit with the agent.

## 4. Pages

| Page | Purpose | Notes |
|---|---|---|
| Home | Promise, the day in brief, stays, rates teaser, a quote, booking prompt | Hero is type-led with one photograph, no carousel |
| Stays | Overnight boarding: room types, what a stay includes | CMS list → Stay detail |
| Stay detail (CMS) | One room type: size, rate, what is included, gallery | |
| Daycare | Half and full days, play groups by size and temperament, passes | |
| Services | Grooming, training, transport, extras | CMS list → Service detail |
| Service detail (CMS) | One service: who it is for, duration, price | |
| A day here | Hour-by-hour routine | The trust page. Timeline layout |
| Rates | Every price in one table, by service and dog size | CMS-driven table |
| Before you book | Vaccinations, temperament assessment, what to bring, cancellation policy | Competitors bury or skip this |
| Team | The people who look after the dogs | CMS list, no detail page needed |
| Journal | Articles | CMS list → Article detail |
| Article (CMS) | | |
| Visit | Address, hours, tours, map link | Text and link, no embedded map dependency |
| Book | Booking request form | Native Framer Form |
| FAQ | Grouped questions | CMS |
| Privacy, Terms | Legal placeholders | |
| 404 | Custom | |

Breakpoints: 1440, 768, 390.

## 5. CMS collections

Seed files in [`cms/`](cms/).

| Collection | Fields | Seed |
|---|---|---|
| Stays | Title, Slug, Summary, Best for, Size, Night rate, Includes, Image, Gallery, Order | `stays.csv` |
| Services | Title, Slug, Category (Day / Care / Extra), Summary, Duration, From price, Price unit, Image, Order | `services.csv` |
| Rates | Service, Dog size, Price, Unit, Note, Order | `rates.csv` |
| Team | Name, Slug, Role, Bio, Qualification, Portrait, Order | `team.csv` |
| Journal | Title, Slug, Date, Category, Excerpt, Body, Cover | `journal.csv` |
| FAQ | Question, Answer, Group, Order | `faqs.csv` |

Site-wide variables (one place to edit): business name, phone, email, address, opening hours, booking portal URL.

## 6. Booking, payments, members

Framer has no native accounts, payments or bookings. The listing must not promise them.

- **Book** is a native Framer Form that sends a request: owner details, dog's name, breed, age and weight, service, dates, vaccination confirmation, notes.
- A single **booking portal URL** variable drives every "Book" button. Leave it empty to use the form; fill it to send visitors to the business's own system (Gingr, MoeGo, Revelation Pets, PetExec or similar).
- Daycare passes and monthly plans are shown as pricing with a link, not sold on the site.

## 7. Visual direction

- Paper background, deep ink text, **one** accent. No pastel palette, no paw icons, no bone or heart motifs.
- A serif display face against a plain grotesque for text. Not Fraunces: Arbour uses it, and so does the pilates template Carriage.
- Large type, generous margins, asymmetric layouts. Editorial quote blocks instead of a testimonial carousel.
- Motion: slow, few, purposeful. Respect reduced-motion.
- Photography: dogs in calm natural light, at rest and at play, plus rooms, grounds and hands-on care. One consistent grade. Roughly 30 images. Source from Lummi or generate; no Unsplash. Dog anatomy must hold up at full size — reject anything uncanny.

### References

Chosen by the studio on 4 Dec 2026. The sites could not be opened from the research environment, so the middle column is what the Awwwards listing says and the last column is still to be confirmed against the live sites.

| Reference | Recognition | What the listing says | What to take (to confirm) |
|---|---|---|---|
| [Don't Board Me](https://www.awwwards.com/sites/dont-board-me) | Site of the Year, Users' Choice 2024 | Pet care service that matches owners with carers. Praised for art direction and copywriting on a practical site | A voice in the copy; a service site that still has character |
| [VOLDOG FOOD](https://www.awwwards.com/sites/voldog-food) | Honorable Mention, 5 Jun 2026 | Playful, motion-driven pet nutrition store with custom interactions | Signature interactions and motion |
| [Kindred Pet Care](https://www.awwwards.com/sites/kindred-pet-care) | Honorable Mention, 26 Apr 2024 | Veterinary clinic: preventive care, diagnostics, surgery, dental | How services and trust content are structured |

**Open question.** Two of the three are described as playful and motion-led, while this spec positions Setter as "the quiet one". Decide before building: keep the calm typographic base and borrow voice and a few signature interactions, or move the whole direction toward playful. The Marketplace gap found in the research is on the calm side; every direct competitor except Hollowell is already bold and playful.

## 8. Agent skills

Reuse the studio pack from the "Templates" project: `design-system`, `replace-logo`, `theme-switch`, `motion`, `remove-ai-writing`, `page-metadata`, `seo-check`, `accessibility-check`, `create-llms.txt`, `launch-checklist`.

Add for this template:

| Skill | What it does |
|---|---|
| `/update-rates` | Edits the Rates collection and keeps the Home and Daycare teasers in step |
| `/new-service` | Adds a service with the right category, price unit and detail page content |
| `/new-team-member` | Adds a team entry in the house tone |
| `/connect-booking` | Sets or clears the booking portal URL and checks every Book button |
| `/set-requirements` | Rewrites the vaccination, assessment and cancellation rules for the buyer's business |

Ship a design-system page and a walkthrough video, as the Agent Template category requires.

## 9. Listing draft

- **Title:** Setter
- **Intro:** Dog hotel & daycare, quietly premium
- **Main category:** Services. Tag for pet.
- **Price:** $59
- **Opening lines:** Setter is a calm, editorial template for dog hotels, boarding houses and daycare clubs. It is built around the question every owner asks before they book: what will my dog's day look like?
- **Perfect for:** dog hotels, boarding kennels, dog daycare, dog day clubs, groomers that offer daycare, dog trainers with boarding, pet resorts.
- State plainly: booking is a request form or a link to your own booking system; photos in the demo are included.

## 10. Acceptance checks

- [ ] Name confirmed free on the Marketplace
- [ ] Every page in section 4 exists at 1440, 768 and 390
- [ ] Every collection in section 5 is bound; no hard-coded prices outside Rates
- [ ] Booking form submits and shows a success state; portal URL switch works on every Book button
- [ ] No lorem ipsum, no creator byline or studio links inside the demo
- [ ] Custom 404, page metadata and social image on every page
- [ ] Hover and pressed states on every interactive element; visible focus
- [ ] All skills run on a fresh remix
- [ ] Listing copy promises no accounts, payments or native bookings
