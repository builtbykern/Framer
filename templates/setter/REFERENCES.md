# Setter — reference intake

Three references chosen by the studio on 4 Dec 2026. Two were opened and captured the same day at 1440 and 390; captures are in [`brand/references/`](brand/references/). The third could not be found live.

Format follows the studio's `REFERENCE_INTAKE_TEMPLATE.md`.

## 1) Objective

- **Module goal:** the full demo brand and visual system for Setter, a dog hotel and daycare template.
- **Primary user outcome:** a buyer sees a site with a character of its own that still reads as a practical service site.
- **Surface:** whole template.

## 2) Reference picks

| Reference | Status | Seen at |
|---|---|---|
| Don't Board Me | **Seen.** Home, desktop and phone | https://dontboardme.com/ |
| VOLDOG FOOD | **Seen, partly.** Home, desktop and phone. Fonts (Adobe) and animation library did not load, so type is in fallback and motion was not seen | https://www.voldogfood.com/ |
| Kindred Pet Care | **Not seen.** No live address found | [Awwwards listing](https://www.awwwards.com/sites/kindred-pet-care) |

## 3) Style signals

### Don't Board Me — seen

| | |
|---|---|
| Type | **Bayon** (Google font, condensed display), uppercase, tight tracking, up to about 290px on a 1440 screen. Small text in Neue Montreal 500, 14px, uppercase |
| Colour | Each section pairs one ground with one ink. Cream `#F6F6ED` with red `#E33529`; pink `#F4CED3` with red; light blue `#AFD8FB` with petrol `#2B6786`. Cards in light grey with brown `#693413` |
| Imagery | Illustration only, in three hands: a large brush-stroke white dog holding a red lead (hero), softly shaded dogs in circles (services), flat people-and-dog scenes on cards (how it works). No photographs |
| Shapes | Circles throughout. Cream "ball" circles with seam lines as section transitions, round icon buttons on an arc, pill buttons with a dot |
| The ball | A yellow tennis ball. Alone on the entry screen, perched on a letter in headings, scattered over the blue section |
| Structure | Hero → numbered services → how it works (four tilted cards that pile up as you scroll) → statement → testimonials on a timeline → questions and phone → three price plans → footer |
| Entry | Desktop only: "Bounce a ball to get to the site". Phone goes straight in |
| Voice | All caps, exclamation marks, "Welcome woof" |

### VOLDOG FOOD — seen, without its fonts or motion

| | |
|---|---|
| Type | Peridot PE (Adobe Fonts), weights 500 and 600. Sentence case, modest sizes (headings about 36px), bold key words inside lighter sentences. Only the wordmark is huge: extended and heavy |
| Colour | White and cream `#F4F1EB` grounds, teal `#204E4A` for all text, acid yellow `#E1E53F` for buttons and shapes, coral `#C1452E` for prices and hand-drawn marks, a sage green hero card |
| Imagery | Photography. The hero is a cut-out dog on a flat sage card with the wordmark behind its ears. Product shots on grey cards. Hand-drawn spark marks and a curly arrow on top |
| Shapes | Large radii (cards about 32px, hero card about 40px), pills, round arrow buttons, arcs between sections, a yellow ribbon with text along a curve |
| Interactions | A dog / cat pill switch in the hero and above the products; a meal finder form; a product carousel. Motion not seen |
| Structure | Hero → meal finder → products with switch → benefits (bowl photo with floating check-list cards) → treats → Google reviews → footer |

### Kindred Pet Care — not seen

From its Awwwards listing only: hand-drawn illustration animated with Lottie; a page per service, wellness plans, team, blog. Use it for structure, which the spec already follows. Nothing visual is taken from it until someone sees it.

### What the two seen references share

1. A big dog in the middle of the hero, with large type around or behind it.
2. Tennis-ball yellow: it is the ball in one and the accent in the other.
3. One deep ink colour for all text on a light ground (red, teal). Neither uses black.
4. Circles, arcs and pills. No sharp boxes.
5. Hand-drawn marks on top: a lead, brush strokes, sparks, arrows.
6. A two-state pill or dial to choose a service or a pet.
7. Under it all, a practical site: services, process, prices, reviews.

### Where they differ

| | Don't Board Me | VOLDOG |
|---|---|---|
| Type volume | Shouts, everywhere | Speaks; only the wordmark is loud |
| Dog | Drawn | Photographed and cut out |
| Colour count | Four grounds | Two grounds and one accent |
| Layout | Full-bleed colour sections | White space and rounded cards |

### Corrections to what was assumed before seeing them

- Don't Board Me is **not** quiet on the surface. It is the loud one: giant condensed capitals and colour-blocked sections. Review snippets had suggested Neue Montreal headlines on cream.
- VOLDOG is the calm, ordered one, and it is **photographic**, not illustrated.
- The ball in Don't Board Me is yellow, so a tennis-ball accent comes from both references, not only from VOLDOG.

## 4) Build constraints (Framer)

- Fonts must come from Google Fonts or Fontshare. Bayon is a Google font; Neue Montreal and Peridot PE are not available.
- No entry screen: it blocks the page and Don't Board Me itself drops it on phones.
- Native features first: drag effect, component variants, scroll transforms, stroke animation. A code component only if the native ball feels flat.
- Respect reduced motion. Nothing essential may depend on an animation.

## 5) Acceptance checks

- **Visual:** (1) a first-time viewer can name neither reference from the Home hero; (2) one accent in the interface; (3) every drawn mark looks like it came from the same pen.
- **Technical:** (1) AA contrast for all text; (2) the three signature interactions work on touch and with reduced motion; (3) only Google Fonts or Fontshare faces.
- **Done when:** the brand board is approved by the studio.
