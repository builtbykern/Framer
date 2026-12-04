# Setter — brand folder

| File | What it is |
|---|---|
| `board.html` | Brand board v1, 4 Dec 2026. One self-contained file; open it in a browser |
| `board.jpg` | The same board as an image |
| `hero-day-1440.jpg`, `hero-night-1440.jpg`, `hero-day-390.jpg`, `hero-night-390.jpg` | The hero mock in both states at both sizes |
| `references/` | Captures of Don't Board Me and VOLDOG taken on 4 Dec 2026 |
| `src/` | Source of the board |

The board is a mock in HTML. Nothing here was built in Framer.

## Rebuild the board

```
cd src
npm install
node build_board.js ../board.html
```

`npm install` fetches the four font packages the board inlines (Bricolage Grotesque, Instrument Sans, Newsreader, Young Serif).

## Generated images

The dog photographs and the drawings on the board are tests, made with Recraft (`recraftv4_1_raster`) on 4 Dec 2026 to decide the direction. They are preview size (about 800 × 1024) and are not final art. Final images are produced and checked at full size during the build.

| File in `src/img/` | Prompt |
|---|---|
| `dog-day.webp` (background removed) and `photo-room.jpg` (original) | Studio photograph of an Irish red setter dog, head and chest portrait, three-quarter view, the dog is alert and perfectly still, head lowered slightly and gaze fixed on something on the ground to the left of the frame, ears relaxed, mouth closed, long silky mahogany-red coat with fine fur detail, a plain thin dark leather collar. Soft even daylight from a large window, gentle shadows. Plain seamless pale warm-grey studio backdrop, nothing else in frame. Natural colour, true-to-life anatomy, sharp focus on the eyes, 85mm lens. No text, no props, no people. |
| `dog-night.webp` (background removed) | Studio photograph of an Irish red setter dog fast asleep, curled up tightly in a round ball shape, seen from a low three-quarter angle, nose tucked under its feathered tail, eyes closed, long silky mahogany-red coat with fine fur detail, whole dog visible with space around it. Soft even daylight from a large window, gentle shadow beneath the dog. Plain seamless pale warm-grey studio backdrop and floor, nothing else in frame. Natural colour, true-to-life anatomy, four legs tucked naturally, sharp focus, 85mm lens. No text, no props, no bed, no people. |
| `dog-drawn-day.webp` (white removed, line recoloured to green) | Hand-drawn editorial illustration of an Irish red setter dog, head and chest, three-quarter view, head lowered and looking down to the left, calm and still. Drawn with a loose black brush-pen line of nearly even weight, slightly wobbly, confident, few strokes, visible brush texture, long ear and feathered chest suggested with a handful of flowing strokes. One flat rust-red wash fills the coat, slightly offset from the line like a misregistered print. No cartoon eyes, a simple small dark eye. Plain pure white background, generous empty space around the drawing. No text, no border, no shadow, no other colours, no paw prints. |
| `spots.webp` and `spot-*.webp` (white removed) | A sheet of eight small hand-drawn spot illustrations arranged in a neat grid of two rows and four columns, evenly spaced, each a single object: a dog's food bowl, a coiled dog lead with a clip, a round dog bed with a blanket, a small van seen from the side, a grooming brush, a folded vaccination card with a tick, a garden gate latch, a handwritten note card with a few scribbled lines. All drawn with the same loose dark green brush-pen line of nearly even weight, slightly wobbly, few confident strokes, no fills, no shading, no colour other than dark green line. Plain pure white background. No text labels, no borders, no paw prints, no hearts. |

Notes for the next round: the two calls that passed `input_style` to this model were rejected and the same prompts without it worked, so the style goes in the prompt. `rivals.jpg` is a capture of the Marketplace results for "dog daycare" on 4 Dec 2026.
