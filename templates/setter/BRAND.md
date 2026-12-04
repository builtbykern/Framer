# Setter — brand and visual system

Canon for the look, the voice and the motion. If the canvas and this file disagree, this file wins.

**Status: proposal.** Brand board v1 (4 Dec 2026) is in [`brand/board.html`](brand/board.html), with an image copy in [`brand/board.jpg`](brand/board.jpg). This file becomes final when the studio approves the board. Open choices are listed in section 11.

Built from the references in [`REFERENCES.md`](REFERENCES.md). Structure and content are in [`SPEC.md`](SPEC.md).

## 1. The balance

**Calm page, one line of mischief.** VOLDOG gives the order: white space, rounded cards, one text colour, pills. Don't Board Me gives the character: a big dog, a ball, a drawn lead, one loud line of type. Kindred gives the structure the spec already has.

| Dimension | Comes from | In Setter |
|---|---|---|
| Layout | VOLDOG | Light ground, rounded cards, generous space. No full-bleed colour blocks except the Night card and the footer |
| Type volume | Midway | One loud line per page (hero or statement), in lowercase. Everything else speaks at VOLDOG's volume |
| Dog | Both | A photographed dog, cut out, on a flat card (VOLDOG), with a hand-drawn lead and marks over it (Don't Board Me) |
| Colour | Both | One deep green for all text, one tennis-ball accent, a rust red only in the drawn marks |
| Shapes | Both | Pills, circles and one arc per page. The ball is the round shape everything else echoes |
| Interaction | Both | The ball (Don't Board Me), a two-state pill switch (VOLDOG), a scroll story (both) |
| Voice | Don't Board Me, lowered | Dry and specific. The house speaks, never the dog |

## 2. Name and marks

- **Template and demo brand:** Setter. Demo line: *Setter — dog hotel & day club*.
- The Marketplace was searched for "setter" on 4 Dec 2026. No template has the name; the nearest is "Seater".
- **Wordmark:** `setter` in lowercase in the display face, closed with a tennis ball in place of a full stop.
- **Favicon and small mark:** the ball alone, its seam drawn so it reads as an "s".
- The hero dog is a red setter doing what the breed is named for: frozen, pointing at the ball.

## 3. Colour styles

Eight styles, named by purpose. No others.

| Style | Nickname | Hex | Use |
|---|---|---|---|
| `Background` | paper | `#F4EFE4` | Page ground |
| `Surface` | linen | `#E9E2D2` | Cards, fields, the Day hero card |
| `Border` | line | `#D9D2C2` | 1px rules, field outlines |
| `Text Primary` | green | `#1B4332` | All text and icons on light grounds |
| `Text Muted` | moss | `#535E57` | Secondary text |
| `Surface Inverse` | lawn | `#1B4332` | The Night hero card, footer, one band per page at most |
| `Accent` | ball | `#D8F05A` | The ball, primary buttons, the active side of the switch, highlighter marks |
| `Mark` | rust | `#B4532F` | Hand-drawn lead and sparks only |

Contrast, computed:

| Pair | Ratio |
|---|---|
| green on paper | 9.7:1 |
| green on linen | 8.6:1 |
| moss on paper / on linen | 5.9:1 / 5.2:1 |
| paper on lawn | 9.7:1 |
| ball on lawn | 8.7:1 |
| green on ball (button label) | 8.7:1 |
| ball on paper | 1.1:1 — never text |
| rust on paper | 4.3:1 — marks only, never text |
| rust on lawn | 2.2:1 — not used; on lawn the marks switch to ball |

Rules:

- One accent in the interface. Rust never fills a button, a card or a word.
- On paper, the accent is a fill or a highlighter stroke behind a word, never the colour of the word.
- No pure black, no pure white, no gradients, no shadows heavier than a soft 0 8 30 at 8%.
- `Text Primary` and `Surface Inverse` share a value on purpose but stay separate styles so a buyer can change one without the other.

## 4. Typography

Three families, all free to ship: two from Google Fonts, one more from Google Fonts for the note.

- **Bricolage Grotesque** — display and headings. ExtraBold and Bold, lowercase, narrow width at display sizes.
- **Instrument Sans** — text, labels, buttons.
- **Newsreader Italic** — the carer's note and pull quotes only.

Not used: Fraunces, Lilita One, Bayon, any script or handwriting face.

| Style | Family, weight | 1440 | 768 | 390 | Line | Tracking | Notes |
|---|---|---|---|---|---|---|---|
| Display XL | Bricolage 800, width 75 | 176 | 116 | 68 | 0.86 | -0.012em | Hero only. Lowercase |
| Display L | Bricolage 800, width 75 | 104 | 72 | 46 | 0.90 | -0.012em | One statement per page |
| Heading | Bricolage 700 | 52 | 42 | 32 | 1.0 | -0.02em | Section titles |
| Subheading | Bricolage 700 | 28 | 25 | 22 | 1.1 | -0.01em | Card titles |
| Number | Bricolage 700 | 44 | 38 | 32 | 1.0 | -0.02em | Prices and times |
| Lead | Instrument Sans 400 | 22 | 20 | 18 | 1.4 | 0 | Max 38 characters wide in the hero |
| Body | Instrument Sans 400 | 17 | 16 | 16 | 1.55 | 0 | |
| Label | Instrument Sans 600 | 13 | 13 | 12 | 1.2 | 0.06em | Uppercase. Nav, buttons, tags |
| Note | Newsreader Italic 400 | 26 | 24 | 21 | 1.3 | 0 | Notes and quotes |

One H1 per page. No centred body text. No exclamation marks in any heading.

Checked on the board: at the narrow width, tracking tighter than -0.012em makes the letters collide. If the studio chooses the normal width instead (section 11), display tracking becomes -0.035em.

## 5. Shape, space, layout

Breakpoints: 1440, 768, 390.

| Token | 1440 | 768 | 390 |
|---|---|---|---|
| Page padding | 40 | 32 | 20 |
| Max content width | 1360 | — | — |
| Columns / gutter | 12 / 24 | 8 / 20 | 4 / 16 |
| Section gap | 168 | 120 | 88 |
| Hero card radius | 40 | 32 | 24 |
| Card radius | 32 | 28 | 24 |
| Field radius | 16 | 16 | 14 |
| Buttons and switch | Pill | Pill | Pill |
| Button height | 56 | 52 | 52 |

- The hero sits in a rounded card inset from the page edge, as in VOLDOG.
- One arc divider per page at most: the top edge of a section drawn as the curve of a very large ball.
- Asymmetric grids: text on 5 columns, image on 6, one column of air. No rows of three equal cards.
- Borders are 1px `Border`. Cards are flat `Surface`; no outline and fill together.

## 6. Imagery

Three layers, always in this order from back to front.

**1. Photographs (the proof).** About 20.

- Dogs are photographed, cut out and placed on a flat card. Rooms, grounds and people are full photographs with rounded corners.
- One grade: soft daylight, slightly warm, no heavy contrast.
- Team portraits show the carer with a dog, face turned or in profile.
- A buyer replaces a cut-out by dropping in their own photo with the background removed. Layouts must also hold with an uncut rectangular photo.
- Source: Lummi first, generated if needed, never Unsplash. Any dog with odd anatomy is rejected at full size.

**2. Drawn marks (the character).** One pen: a loose brush line of nearly even weight.

- The lead: one rust line that leaves the dog's collar and wanders down the page. It appears once per page.
- Sparks: three short strokes beside a word or a dog's ear.
- Arrows and underlines, used sparingly.
- Highlighter: a ball-coloured stroke behind one or two words in a heading.
- All are vector strokes whose colour follows the `Mark` or `Accent` style.

**3. The ball.** Flat `Accent` circle with a drawn seam. One per screen at most.

**Spot drawings.** Eight small line drawings replace icons, one per service: bowl, lead, bed, van, brush, vaccination card, latch, note. Same pen, `Text Primary`. A first test set is on the board: bowl, lead, van, brush and note work as a direction; the vaccination card and the latch do not read and need redrawing.

Rules:

- A drawing never covers more than a third of the screen and never replaces a photograph of the place.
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
| 404 | Nothing here but the ball. |

## 8. Motion

Three set pieces. Everything else is still.

| Piece | Where | What happens | How | Reduced motion |
|---|---|---|---|---|
| The ball | Home hero, 404 | The ball can be picked up and thrown inside the hero card | Native drag effect with limits and momentum | Ball is static |
| Day / Night switch | Home hero | A pill with two sides. Day: linen card, dog awake, "Book a day". Night: lawn card, dog asleep, "Book a night" | Component with two variants | Instant swap |
| A day here | A day here page; three cards on Home | Hour cards arrive slightly tilted and pile up as you scroll, from 7.30 to 21.00; the last ones turn to Night | Native scroll transforms; sticky on desktop, inline on phone | Cards laid out flat in a list |

Ambient, and no more than this:

- The lead draws itself once when the hero appears (native stroke animation).
- Buttons: the dot in a pill button is a small ball that rolls to the right on hover.
- Hover and pressed states on every interactive element. Visible focus ring in `Text Primary`.

Not used: entry screens, cursor trails, Lottie, parallax on photographs, page-wide dark mode.

## 9. Components

| Component | Notes |
|---|---|
| Hero card | Variants Day and Night. Day: the dog sits flush to the right and bottom edges, about 640px high at 1440, looking down at the ball; the lead leaves its collar, loops once and runs off the bottom edge. Night: the dog is asleep on the floor of the card and the ball sits high beside the headline, like a moon. The switch stays top right in both |
| Pill button | Primary (ball fill, green label, ball dot), secondary (1px green outline), on-lawn (ball fill) |
| Switch | Two-sided pill; active side is a ball-coloured circle |
| Note card | Linen card, slight rotation, Newsreader Italic, signed with a carer's first name |
| Hour card | Number style for the time, one line of Body, optional spot drawing |
| Rate row | Service, dog size, price in Number style; 1px rule between rows |
| Quote block | Display L or Note, no carousel, name and dog in Label |
| Arc divider | One per page |
| Spot drawing | Vector, colour from style, can be hidden |

## 10. What it is not

- Not Don't Board Me: no cream-and-red, no giant capitals, no playing to get in, no pink.
- Not VOLDOG: not a shop, no sage and teal, no product grid.
- Not a pet template: no pastels, no paw prints, no rounded bubble type.
- Not a serif editorial template: that lane is taken in this niche.

## 11. Open choices for the board

1. **The dog:** photographed and cut out (recommended) or fully drawn. A buyer can swap a cut-out for their own dog; a drawn dog they cannot.
2. **Default hero state** and Marketplace thumbnail: Day (linen, recommended) or Night (lawn). In the Marketplace results for "dog daycare" on 4 Dec 2026, Hollowell and one more template already lead with a dark green photo; nothing there looks like the Day card.
3. **Wordmark:** ball as full stop (recommended), or the two t's joined by a stroke that runs off as a lead.
4. **Display width:** narrow (recommended) or normal Bricolage at hero size.
