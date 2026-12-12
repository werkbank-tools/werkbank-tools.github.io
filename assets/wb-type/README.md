# Werkbank type switch kit (v2.1, 2026-12-12)

Lets any Werkbank app switch between its standard sans and Schwabacher blackletter with one `W | W` switch, including wordmarks and logo marks, without moving anything on the page.

**Blackletter face:** Moderne Fette Schwabacher UNZ1A by Peter Wiegel (2009), a digitisation of Otto Weisert's *Moderne Schwabacher* (Stuttgart, c. 1900), which reinterprets the 15th-century Schwabacher book type. SIL Open Font License 1.1, Reserved Font Name "Moderne Schwabacher". Picked over 11 other free Schwabachers for web use: it has a plain "k" (no f-shaped k), the largest lowercase for screen reading, €, ä ö ü ß, kerning, and a license that allows business use.

The switch value and the CSS font name stay `fraktur` / `WB Fraktur`: they're the kit's generic names for its blackletter face. If the face changes again, re-tune the numbers in `wb-type.css` and re-run the check.

v1 used UnifrakturMaguntia (a Fraktur). Its files are kept in `type-review-2026-12-11-schwabacher/previous-kit-files/`.

## Files

| File | What it is |
|---|---|
| `wb-type.css` | Font, text layer, show/hide by face, wordmark, same-footprint swap |
| `wb-type.js` | Sets `<html data-wb-type>`, wires every switch, remembers the choice, `WBType` API |
| `ModerneFetteSchwabacher-UNZ1A.ttf` | The font: Wiegel's original file, byte-for-byte, only renamed (76 KB). Keep it unconverted: the license treats a format change (e.g. to WOFF) or subsetting as a Modified Version, which may not use the name "Moderne Schwabacher". |
| `OFL.txt` | Font license notice. Ship it with the font. |
| `WBFrakturFixes.ttf` | 5.6 KB readability cut of the same Schwabacher, loaded under the same family name for five characters only: the hyphen (the original is the historical double stroke, so "werkbank-mcp" printed as "werkbank=mcp") and capital I (the historical I reads as J, so "SI" printed as "SJ"). New hyphen = the font's own en dash at 62% width; new I = the font's own bar with slab serifs cut from the en dash. Both are narrower than the originals, so no line can get longer. It is a Modified Version under the OFL, so it is renamed "WB Fraktur Fixes" and stays under the OFL; its build script is `build-fixes.py` in the kit source (the Orange Prototype folder). |
| `../../tools/wb-type-check.mjs` | Automatic check: fails if switching moves anything |

Copy the `wb-type` folder into the app's assets.

## 1. Include it

```html
<html lang="de" data-wb-type-default="fraktur">   <!-- Werkbank: Schwabacher by default in every language -->
<head>
  …any script that sets <html lang> (wb-lang.js)…
  <script src="assets/wb-type/wb-type.js"></script>   <!-- in <head>: applied before first paint -->
  <link rel="stylesheet" href="assets/wb-type/wb-type.css">
  <style>/* the app layer goes here, after the kit */</style>
```

The defaults are optional. Without them every language starts on `standard`. Per language: `data-wb-type-default-en="standard"` etc.

## 2. Put a switch anywhere, as many as you like

```html
<div class="your-toggle-style" data-wb-type-switch>
  <button type="button" data-wb-type-value="standard">W</button>
  <button type="button" data-wb-type-value="fraktur">W</button>
</div>
```

The kit sets `aria-pressed`, the `active` class and EN/DE labels on the buttons. It also shows the second W in the kit font, never U+1D51A (𝔚), which many systems lack. Switches added later work too, because one delegated listener handles them all.

In a script: `WBType.set('fraktur')`, `WBType.toggle()`, `WBType.get()`. Listen for changes with `document.addEventListener('wb:type', e => e.detail.type)`.

The choice is stored per language in `localStorage` under `wbType2` (v1 used `wbType`; the key changed when Schwabacher became Werkbank's default, so old choices start fresh). It is shared by every app on the same site and kept in sync across open tabs.

## 3. Wordmark

```html
<a class="wb-wordmark" href="/">
  <span data-wb-type-show="standard">WERKBANK</span><span data-wb-type-show="fraktur">Werkbank</span>
</a>
```

**You don't size the Fraktur word.** `wb-type.js` measures the standard word as it actually renders in that app (its font, weight, size, letter-spacing and case), then sets the Fraktur so that:

* **its ink is exactly as wide as the standard word's ink.** It fills the same space and ends the same distance before whatever follows.
* **its lowercase body is centered where the standard body is.** For an all-caps word that's the cap height, otherwise the x-height. So it sits on the logo exactly where the standard word does.

It re-measures on load, on resize, on language change and on switching, so a header that changes size at a breakpoint stays matched. It never stretches the letters, and the box height never changes. After adding a wordmark with script, call `WBType.fit()`.

Optional per-app settings, on the wordmark:

```css
.brand .wb-wordmark {
  --wb-wordmark-height: 26.35px;          /* the line box both versions share (default 26.35px) */
  --wb-wordmark-fraktur-fit: 1;           /* 1 = same ink width; 0.95 = 5% narrower */
  --wb-wordmark-fraktur-align: center;    /* center (on the standard body) | baseline */
  --wb-wordmark-fraktur-max-height: 26px; /* cap for very wide standard words (default: the box height) */
  --wb-wordmark-fraktur-stroke: 0px;      /* add a little only for a light face */
}
```

### Using artwork instead of the font

When the approved blackletter wordmark is a drawing rather than a font, use the artwork itself so it is exactly the approved letters:

```html
<a class="wb-wordmark" href="/">
  <span data-wb-type-show="standard">WERKBANK</span><span data-wb-type-show="fraktur" class="wb-wordmark-art"
    data-wb-art="assets/brand/schwabacher/werkbank-wordmark-schwabacher-white.png" role="img" aria-label="Werkbank"></span>
</a>
```

* **The artwork:** a transparent PNG of the letters only, with no glow and no background.
* **Color:** it is painted in the wordmark's text color, so it's white in a dark header and orange where the text is orange.
* **Fitting:** the kit reads the image's own letter box and lowercase band, then gives it the same automatic width match and centering as the font version.
* **Werkbank** now sets its wordmark from the font itself (the plain markup above), so no artwork is needed in the header.

## 4. Logo marks and other swaps

* Swap anything with `data-wb-type-show="standard|fraktur"`. The element's own display is kept when shown.
* Where the two versions differ in size, wrap them in `.wb-type-swap`. Both stay laid out and the hidden one is invisible, so the box is always the larger of the two and nothing around it moves:

```html
<span class="wb-type-swap">
  <img data-wb-type-show="standard" src="mark-sans.svg" alt="Werkbank">
  <img data-wb-type-show="fraktur"  src="mark-fraktur.svg" alt="" aria-hidden="true">
</span>
```

### Werkbank's Schwabacher logo files

In `assets/brand/schwabacher/`, all built from the kit font:

| File | Use |
|---|---|
| `werkbank-wordmark-schwabacher-{white,orange,black}.svg` / `.png` | Wordmark "Werkbank", vector and 2400 px transparent PNG |
| `werkbank-ring-schwabacher-orange-glow-{2048,512,180,64,32}.png` | The approved orange ring and glow with a Schwabacher W (180 = touch icon, 32/64 = favicon) |
| `werkbank-w-schwabacher-white-mask-384.png` | White W used as the header mask when the mark is switched to white |
| `werkbank-w-schwabacher.svg` | The W alone, vector |

Werkbank uses the Schwabacher ring W in every mode, and as the favicon (64 px) and touch icon (180 px). The W is sized to the largest that stays inside the ring. The earlier Textura ring (`assets/brand/werkbank-uploaded-orange-glow.png`) is kept but no longer used.

## 5. Keep things out of Fraktur

These keep their own font automatically: code, pre, kbd, samp, svg, switches and wordmarks. Add `data-wb-type-keep` to anything else that must stay as it is, such as data tables, monospace panels or the language switch.

## 6. The app layer (per app, not in the kit)

* **Header rows:** decide them by width and language, never by content. If the sans needs two rows at some width, force two rows there for both faces. Otherwise switching changes the header height.
* **Small labels:** blackletter turns to mush below about 12px rendered. Give small chips and captions the floor: `html[data-wb-type="fraktur"] .chip { font-size: var(--wb-fraktur-label-size) !important; }`, or add the class `wb-type-label`.
* **Two-row headers:** pin the switch to the right edge (`margin-left:auto`) so it never slides away from the pointer.

## 7. Check before shipping

```bash
node tools/wb-type-check.mjs http://localhost:8000/index.html http://localhost:8000/de/index.html --watch ".brand-monogram" --watch-pos ".brand-slogan"
```

It tests six widths, from 1440 to 360. It fails if the header height changes, or if the wordmark, the switch or any `--watch` element moves between faces. Add `--shots dir` to save standard/Fraktur screenshot pairs.

## What the kit does to text, and why

* **`size-adjust: 91.5%`:** the Schwabacher lowercase matches the sans x-height, and no measured text sets wider than in the sans, so switching never re-wraps lines.
* **No all-caps:** `text-transform` is reset, because blackletter capitals are not meant to be set in all-caps.
* **No tracking:** `letter-spacing` is reset, because tracking breaks Fraktur joins and the ch, ck and tz ligatures.
* **German:** ä, ö, ü, ß, ẞ and € are all in the font. Only → is missing; the browser draws it in the sans.
* **Known traits of the face (traditional, not bugs):** capital I and J look nearly alike ("Ihre" reads like "Jhre"). The UNZ1A version is used because the plain Moderne Fette Schwabacher types every s as a long ſ ("unfere").
