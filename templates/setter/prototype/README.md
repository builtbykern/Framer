# Setter — prototype

A working prototype of every page of the template, in HTML. It exists to settle the design and to find out what the Framer build needs. It is not code to reuse: nothing here goes into Framer as it is.

| File | What it is |
|---|---|
| `setter-prototype.html` | The prototype. One self-contained file (fonts and images inside); open it in a browser. 32 pages, switched by the address after `#` |
| `shots/` | A few captures of the second pass: Home at 1440 and 390, Rates, A day here, Before you book, 404, and one sheet of page headers |
| `src/` | Source: `build.js` (pages and content), `styles.css`, `client.js` (behaviour), `img/`, `fonts/`, `checks/` |

The black bar at the bottom of the prototype is not part of the template. "Drawings" hides the drawn layer; "Motion" turns movement off.

What the prototype showed, the inventory of everything the build needs and the plan to build it in Framer are in [`../INTEGRATION.md`](../INTEGRATION.md) (in Spanish). The look it follows is [`../BRAND.md`](../BRAND.md).

## What was checked

On the file in this folder, with Chromium, on 4 Dec 2026:

- All 32 pages at 1440, 1024 and 390 wide: no horizontal overflow, no console errors.
- 256 internal links, all pointing at a page that exists.
- 25 interaction checks, all passing: the ball in the hero, the page headers, the footer, FAQ and 404; the Day / Night switch; the note pile; the line that draws itself; A day here turning to night; the form and its sent state; FAQ items; the phone menu; touch dragging; reduced motion.

Not checked: Safari, a real phone, anything in Framer.

## Rebuild

```
cd src
node build.js
```

`build.js` reads the CSV files in [`../cms/`](../cms/) and writes `../setter-prototype.html`. It needs Node and nothing else.

## Run the checks

They need Playwright with Chromium.

```
cd src
node checks/shots.js "$PWD/../setter-prototype.html" /tmp/setter-shots 1440
node checks/interact.js "$PWD/../setter-prototype.html"
```

`shots.js` takes a full-page capture of every route at the given width and reports overflow and console errors. `interact.js` prints PASS or FAIL for each interaction.

## How the prototype stands in for Framer

Each block in `client.js` says which Framer feature it imitates: the ball and the loose notes are the drag effect, the Day / Night switch is a component with two variants, the pages are real pages, the form is a native form. Breakpoints in `styles.css` are Framer's defaults: desktop from 1200, tablet 810 to 1199, phone up to 809.

Some things here are done in code that Framer cannot do the same way (a different tilt for each item of a list, splitting a text by commas, working out the lowest price). They are listed, with what to do instead, in `INTEGRATION.md` sections 3.3 and 4.2.

## Images and fonts

Every image in `src/img/` is a preview-size test made for the brand board and the prototype; none is final art. Prompts and notes are in [`../brand/README.md`](../brand/README.md). The fonts in `src/fonts/` are Bricolage Grotesque, Instrument Sans and Newsreader, all under the SIL Open Font License.
