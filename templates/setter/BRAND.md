# Setter — brand and visual system

Canon for the look, the voice and the motion. If the canvas and this file disagree, this file wins.

**Status: approved, second pass.** The studio approved brand board v1 on 4 Dec 2026 ([`brand/board.html`](brand/board.html), image copy in [`brand/board.jpg`](brand/board.jpg)). The same day, after seeing the first prototype, the studio asked for the same style taken further: more play, and no sections that could belong to any template. This file records that second pass. It is shown working in [`prototype/setter-prototype.html`](prototype/setter-prototype.html). The decisions are in section 11; what is still open is in section 12.

Built from the references in [`REFERENCES.md`](REFERENCES.md). Structure and content are in [`SPEC.md`](SPEC.md).

## 1. The balance

**Calm page, mischief with a system.** VOLDOG gives the order: white space, rounded cards, one text colour, pills. Don't Board Me gives the character: a big dog, a ball, a drawn lead, one loud line of type. Kindred gives the structure the spec already has.

The second pass keeps the calm ground and moves the play into **objects from the house**: things a dog hotel really has on its desk and its walls. Each replaces a section any template could have. A row of statistics became dog tags on a line; a pricing teaser became a till receipt; a testimonial became a name sticker; team circles became photo prints; the daily report became a pile of notes you can shuffle. The full set is in section 6. The test for any new section: *could this block sit in a template for dentists?* If yes, find the object.

| Dimension | Comes from | In Setter |
|---|---|---|
| Layout | VOLDOG | Light ground, rounded cards, generous space. Colour arrives in cards, never full-bleed: the Night card, one lawn card and the yellow booking prompt per page, then the footer |
| Type volume | Midway, raised | One loud line per page (hero or statement), in lowercase. Section titles are display type too (Display M); card titles stay quiet |
| Dog | Both | A photographed dog, cut out, on a flat card (VOLDOG), with a hand-drawn lead and marks over it (Don't Board Me) |
| Colour | Both | One deep green for all text, one tennis-ball accent, a rust red only in the drawn marks |
| Shapes | Both | Pills, circles and one arc per page. The ball is the round shape everything else echoes |
| Interaction | Both | The ball on every page (Don't Board Me), a two-state pill switch (VOLDOG), a scroll story (both), and loose paper you can move |
| Voice | Don't Board Me, lowered | Dry and specific. The house speaks, never the dog |

## 2. Name and marks

- **Template and demo brand:** Setter. Demo line: *Setter — dog hotel & day club*.
- The Marketplace was searched for "setter" on 4 Dec 2026. No template has the name; the nearest is "Seater".
- **Wordmark:** `setter` in lowercase in the display face, closed with a tennis ball in place of a full stop.
- **Favicon and small mark:** the ball alone, its seam drawn so it reads as an "s".
- The hero dog is a red setter doing what the breed is named for: frozen, pointing at the ball.

## 3. Colour styles

Nine styles, named by purpose. No others.

| Style | Nickname | Hex | Use |
|---|---|---|---|
| `Background` | paper | `#F4EFE4` | Page ground |
| `Surface` | linen | `#E9E2D2` | Cards, the Day hero card, page-header cards |
| `Surface Raised` | stock | `#FBF7EE` | Paper objects that lie on top of a card or the page: receipt, notes, prints, key tags, checklist sheets, form fields |
| `Border` | line | `#D9D2C2` | 1px rules, field outlines |
| `Text Primary` | green | `#1B4332` | All text and icons on light grounds |
| `Text Muted` | moss | `#535E57` | Secondary text |
| `Surface Inverse` | lawn | `#1B4332` | The Night hero card, the notes card, some page-header cards, the footer. One lawn card per page besides the footer |
| `Accent` | ball | `#D8F05A` | The ball, primary buttons, the active side of the switch, highlighter marks, round stickers and tags, the booking prompt card |
| `Mark` | rust | `#B4532F` | The pen: lead, sparks, arrows, underlines, ticks, the wire and strings of the tags, the ring and lettering of a rubber stamp |

Contrast, computed:

| Pair | Ratio |
|---|---|
| green on paper | 9.7:1 |
| green on linen | 8.6:1 |
| moss on paper / on linen | 5.9:1 / 5.2:1 |
| paper on lawn | 9.7:1 |
| ball on lawn | 8.7:1 |
| green on ball (button label) | 8.7:1 |
| green on stock / moss on stock | 10.4:1 / 6.3:1 |
| rust on stock (stamp lettering) | 4.7:1 |
| ball on paper | 1.1:1 — never text |
| rust on paper / on linen | 4.3:1 / 3.9:1 — marks only, never text |
| rust on lawn | 2.2:1 — not used; on lawn the marks switch to ball |

Rules:

- One accent in the interface. Rust never fills a button, a card or a word. Hand-written asides ("Go on, throw it.") are set in the text colour; only the arrow beside them is rust. The one exception is the lettering inside a rubber stamp, which repeats a fact already stated in text next to it.
- On paper, the accent is a fill or a highlighter stroke behind a word, never the colour of the word.
- No pure black, no pure white, no gradients. Cards are flat. Only paper objects (`Surface Raised`) and the ball cast a shadow, a soft 0 14 34 at 12%, because they lie on top of something.
- `Text Primary` and `Surface Inverse` share a value on purpose but stay separate styles so a buyer can change one without the other.

## 4. Typography

Three families, all free to ship: two from Google Fonts, one more from Google Fonts for the note.

- **Bricolage Grotesque** — display and headings. ExtraBold and Bold, lowercase, narrow width at display sizes.
- **Instrument Sans** — text, labels, buttons.
- **Newsreader Italic** — the carer's note and pull quotes only.

Not used: Fraunces, Lilita One, Bayon, any script or handwriting face.

| Style | Family, weight | Desktop | Tablet | Phone | Line | Tracking | Notes |
|---|---|---|---|---|---|---|---|
| Display XL | Bricolage 800, width 75 | 176 | 116 | 60 | 0.86 | -0.012em | Hero and booking prompt only. Lowercase. 68 did not fit "they won't ask" in the phone card |
| Display L | Bricolage 800, width 75 | 104 | 72 | 46 | 0.90 | -0.012em | Page titles and one statement per page |
| Display M | Bricolage 800, width 75 | 76 | 56 | 40 | 0.92 | -0.012em | Section titles. Added in the second pass: one size for every heading was one of the generic tells |
| Heading | Bricolage 700 | 40 | 34 | 28 | 1.0 | -0.02em | Titles inside a card or a row |
| Subheading | Bricolage 700 | 28 | 25 | 22 | 1.1 | -0.01em | Small card titles, FAQ questions |
| Number | Bricolage 700 | 44 | 38 | 32 | 1.0 | -0.02em | Prices and times |
| Lead | Instrument Sans 400 | 22 | 20 | 18 | 1.4 | 0 | Max 38 characters wide in the hero |
| Body | Instrument Sans 400 | 17 | 16 | 16 | 1.55 | 0 | |
| Label | Instrument Sans 600 | 13 | 13 | 12 | 1.2 | 0.06em | Uppercase. Nav, buttons, tags |
| Note | Newsreader Italic 400 | 26 | 24 | 21 | 1.3 | 0 | Notes, quotes, captions on prints, the small line on a sticker, hand-written asides |

One H1 per page. No centred body text. No exclamation marks in any heading.

Checked on the board: at the narrow width, tracking tighter than -0.012em makes the letters collide.

## 5. Shape, space, layout

Breakpoints are Framer's defaults: **Desktop** 1200 and wider (drawn at 1440), **Tablet** 810 to 1199 (drawn at 1024), **Phone** up to 809 (drawn at 390). The first draft of this file said 768 for tablet; 768 falls inside Framer's phone range, so the prototype was drawn and checked at 1024 instead.

| Token | Desktop | Tablet | Phone |
|---|---|---|---|
| Page padding | 40 | 32 | 20 |
| Max content width | 1360 | — | — |
| Columns / gutter | 12 / 24 | 8 / 20 | 4 / 16 |
| Section gap | 176 | 128 | 96 |
| Hero card radius | 40 | 32 | 24 |
| Card radius | 32 | 28 | 24 |
| Field radius | 16 | 16 | 14 |
| Buttons and switch | Pill | Pill | Pill |
| Button height | 56 | 52 | 52 |

- The hero sits in a rounded card inset from the page edge, as in VOLDOG.
- One arc divider per page at most: the top edge of a section drawn as the curve of a very large ball.
- Asymmetric grids: text on 5 columns, image on 6, one column of air. No rows of three equal cards: where three or four things sit in a row (rooms, steps, tags, prints) each hangs at its own height and its own small angle.
- Paper objects are tilted between 1 and 6 degrees and never all the same way. Cards are never tilted, except the hour cards.
- Borders are 1px `Border`. Cards are flat `Surface`; no outline and fill together.
- Every page header is a card with its own art, not the same block repeated. Linen for most; lawn for Stays and Visit; half linen, half lawn for A day here. See section 9.

## 6. Imagery

Three layers, always in this order from back to front.

**1. Photographs (the proof).** About 20.

- Dogs are photographed, cut out and placed on a flat card. Rooms, grounds and people are full photographs with rounded corners.
- One grade: soft daylight, slightly warm, no heavy contrast.
- Team portraits show the carer with a dog, face turned or in profile.
- A buyer replaces a cut-out by dropping in their own photo with the background removed. Layouts must also hold with an uncut rectangular photo.
- Source: Lummi first, generated if needed, never Unsplash. Any dog with odd anatomy is rejected at full size.

**2. Drawn marks (the character).** One pen: a loose brush line of nearly even weight.

- The lead: one rust line that leaves the dog's collar and wanders down the page. It appears once per page. On Home and Visit it comes back once more as the line that threads the three steps, with a loop in it.
- Sparks: three short strokes beside a word or a dog's ear.
- Arrows, underlines and ticks. Ticks replace bullet points wherever a list is a set of promises or requirements.
- Highlighter: a ball-coloured stroke behind one or two words in a heading.
- All are vector strokes whose colour follows the `Mark` or `Accent` style.

**3. The ball.** Flat `Accent` circle with a drawn seam and a soft shadow so it reads on any ground. One per screen at most, and one on every page: in the hero, in each page-header card, as the full stop of the footer wordmark, as the dot of the question mark on FAQ and as the zero of 404. Wherever it is, it can be picked up and thrown.

**4. Objects from the house (the play).** All are `Surface Raised` paper or `Accent` / `Surface Inverse` discs. This is the whole set; do not add a new kind without removing one.

| Object | What it is | Where |
|---|---|---|
| Dog tags on a line | Round tags hanging by rust strings from a sagging rust wire, each at its own height. A number or a word, then one line | Home (8:2, 19.30, 21.00), Daycare (size, energy, manners) |
| Key tag | A small stock tag pinned to a room photo with a tiny ball: room number, name, from-price | Every room photo |
| The receipt | A till receipt with a zigzag foot, dotted leaders, "Added at the desk $0", "surprises … none", a barcode and a rubber stamp | Home (short), stay and service detail, and the whole Rates page |
| The evening notes | Four ruled notes and one photo print in a pile on a lawn card. They can be dragged. The last one says "Slept." | Home, A day here; small in the Journal header |
| Photo print | A photo with a stock border and a caption in the Note style | Team, room header, the note pile |
| Sticker | A round disc with one or two words: yellow, green, or a rust rubber stamp | Dog names beside quotes, "in today", prices, "Free. Three hours. Bring the dog." |
| Sheet under a clip | A stock sheet held by a green clip, with rust ticks | Before you book |
| Hour card | See section 9. On Home five of them are held like a hand of cards | Home, Daycare, A day here |
| Roll call | Today's dogs by name in display type, moving slowly, a ball between each, one crossed out with an aside | Home, under the hero |

**Spot drawings.** Eight small line drawings replace icons: bowl, lead, bed, van, brush, vaccination card, latch, note. They are used in rows, on hour cards, as page-header art and as Journal covers (on a yellow disc). Same pen, `Text Primary`. A first test set is on the board: bowl, lead, van, brush and note work as a direction; the vaccination card and the latch do not read and need redrawing.

Rules:

- A drawing never covers more than a third of the screen and never replaces a photograph of the place.
- At most two kinds of object in one viewport. An object must carry real content (a price, a name, a rule); none is decoration.
- No paw prints, bones, hearts or cartoon eyes.
- Every drawn layer can be hidden; the section must still compose.

Alt text: say what is in the picture in one plain phrase. Never "image1".

## 7. Voice

The house speaks ("we"), never the dog. Times, numbers and names come before adjectives. One dry line per screen, placed after the fact it comments on.

Never: woof, pawfect, fur baby, pooch, luxury, resort, five-star, exclamation marks in headings.

| Place | Line |
|---|---|
| Hero, Day | They won't ask when you're coming back. |
| Hero, Night | Lights out at nine. Somebody stays up anyway. |
| Primary button | Book a settling visit |
| Under the button | Free. Three hours. Bring the dog. |
| Beside the ball | Go on, throw it. |
| How it works | A morning first. Then a routine. Then your dog stops looking back at the gate. |
| Team | Four people who know which one is yours. |
| Play groups | Eight dogs, two carers, no exceptions for charm. |
| Rates | Every price on one page. We'd want that too. |
| Before you book | The dull part, done properly. |
| The note | A photo every day, a note every evening. Some nights it just says "Slept." |
| Form sent | Got it. We'll ring you before the end of tomorrow. |
| Roll call | bruno · olive · monty · juno · pickle … with one crossed out: "went home at four" |
| Tags | 8:2 — dogs to carers. No exceptions for charm. · 19.30 — the note goes out, with a photo. · 21.00 — lights out. A carer down the hall. |
| Receipt | Added at the desk … $0 · surprises … none · stamp: No extras at the desk (short receipt), Nothing added at the desk (Rates) |
| Notes | "Ate everything. Lost the ball twice and found it once. Asleep by nine." · "Would not come in from the field. Came in for cheese." · "Made a friend called Pickle. Pickle has not decided yet." · "Slept." |
| Beside the notes | Go on, shuffle them. |
| Beside the footer ball | Go on. Again. |
| Over the form | Read by a senior member of the team. (the dog is reading it) |
| Before you book stamp | Four things, once |
| Booking prompt | Start with a morning. — or ring 555 0142 |
| 404 | Nothing here but the ball. |

## 8. Motion

Three set pieces, and paper that behaves like paper. Nothing else moves.

| Piece | Where | What happens | How | Reduced motion |
|---|---|---|---|---|
| The ball | Home hero, every page header, footer, FAQ, 404 | The ball can be picked up and thrown inside its card; it bounces off the edges | Native drag effect with limits and momentum | Ball is static |
| Day / Night switch | Home hero | A pill with two sides. Day: linen card, dog awake, "Book a day". Night: lawn card, dog asleep, "Book a night" | Component with two variants | Instant swap |
| A day here | A day here page; three cards on Home | Hour cards arrive slightly tilted and pile up as you scroll, from 7.30 to 21.00; the last ones turn to Night | Native scroll transforms; sticky on desktop, inline on phone | Cards laid out flat in a list |

Ambient, and no more than this:

- The lead draws itself once when the hero appears, and the line through the three steps draws itself when it scrolls into view (native stroke or appear animation).
- The note pile: each note and the print can be dragged inside the lawn card and slides a little when let go. On touch they move sideways only, so the page still scrolls.
- Tags swing once on hover, as if knocked. Key tags swing on their pin. Hour cards in the hand lift on hover.
- The roll call moves slowly and continuously (native ticker). It stops with reduced motion.
- Nav links: a small ball drops under the link on hover and stays under the current page.
- Buttons: the dot in a pill button is a small ball that hops on hover; the pill tips by a degree.
- Hover and pressed states on every interactive element. Visible focus ring in `Text Primary`.

Not used: entry screens, cursor trails, Lottie, parallax on photographs, page-wide dark mode, anything that moves without being touched except the roll call.

## 9. Components

| Component | Notes |
|---|---|
| Hero card | Variants Day and Night. Day: the dog sits flush to the right and bottom edges, about 640px high at 1440, looking down at the ball; the lead leaves its collar, loops once and runs off the bottom edge. Night: the dog is asleep on the floor of the card and the ball sits high beside the headline, like a moon. The switch stays top right in both |
| Pill button | Primary (ball fill, green label, ball dot), secondary (1px green outline), on-lawn (ball fill) |
| Switch | Two-sided pill; active side is a ball-coloured circle |
| Note | Stock paper with ruled lines, slight rotation, day and carer's first name in Label, the note in Newsreader Italic. A short note ("Slept.") is set large |
| Page-header card | Crumbs, Display L title, lead, buttons, a ball, and art that changes by page: the sleeping dog and a moon-ball (Stays), a print with its key tag (room), the dog (Daycare), three spot drawings (Services), a spot drawing and a price sticker (service), day over night (A day here), a spot drawing (Rates), a stamp (Before you book), four fanned prints (Team), small notes (Journal), a sticker with the tour times (Visit), a question mark with the ball as its dot (FAQ) |
| Dog tag, key tag, receipt, print, sticker, sheet, roll call | See section 6 |
| Booking prompt | Yellow card closing every page: Display XL line, a green sticker, two pills, the phone number in the Note style, the sleeping dog on its top edge |
| Three steps on a lead | Three numbered ball markers on one rust line with a loop; text under each, a spot drawing under the text |
| Footer | Lawn, arc top edge, large wordmark whose full stop is a ball you can throw |
| Hour card | Number style for the time, one line of Body, optional spot drawing |
| Rate row | A line of the receipt: service in bold, size and unit small beneath, dotted leader, price right-aligned |
| Service row | Spot drawing, title, one line, price in Number style; 1px rule between rows; the row turns yellow on hover |
| Quote block | A yellow sticker with the dog's name, breed and age; the quote in Note; the owner's name in Label. No carousel, no stars, no portrait |
| Arc divider | One per page |
| Spot drawing | Vector, colour from style, can be hidden |

## 10. What it is not

- Not Don't Board Me: no cream-and-red, no giant capitals, no playing to get in, no pink.
- Not VOLDOG: not a shop, no sage and teal, no product grid.
- Not a pet template: no pastels, no paw prints, no rounded bubble type.
- Not a serif editorial template: that lane is taken in this niche.

## 11. Decisions

Approved by the studio on 4 Dec 2026, on brand board v1:

1. **The dog** is photographed and cut out, not drawn. A buyer can swap it for their own.
2. **Default hero state and Marketplace thumbnail:** Day (linen).
3. **Wordmark:** `setter` closed with the ball as a full stop.
4. **Display width:** narrow Bricolage (width 75).

Asked for by the studio the same day, after the first prototype:

5. **More play, same style, nothing generic.** Answered by the objects in section 6, Display M, colour in cards, a page header with its own art on every page and the ball on every page.

## 12. Still open

1. **Currency and spelling.** The demo uses `$` with British spelling and words ("ring us", "behaviour", "m²"). Pick one market for the demo: US dollars and American spelling, or pounds and British spelling.
2. **Final art.** Every image in the prototype is a preview-size test (see [`brand/README.md`](brand/README.md)). The day dog is cropped on its right edge and must be re-cut whole. The vaccination card and latch drawings still need redrawing. Three more dog poses would help: peeking over an edge, head tilted, looking back.
3. **The 768 column** in older captures and notes is superseded by the breakpoints in section 5.
