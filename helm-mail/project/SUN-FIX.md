# Morning sun — diagnosis and fix (2026-12-19)

Ben: "we couldn't get the morning emails' icon to work or the graphic."
He was right — and it was never an icon or an image. There is no image
file, no emoji, no SVG in the morning masthead.

## What the sun actually is today

`helm_email_design.sun_masthead()` builds the dawn sun from **three
nested `<div>`s**, each a half-disc made purely of CSS
`border-radius: Wpx Wpx 0 0` (halo #443520 124×62, gold #eea43e
104×52, soft-gold core #ffd68a 72×36). The discs are stepped down
inside each other by the children's **top margins** (10px, 16px), and
centred by `margin: 0 auto`. The landed morning HTML
(`digest-2026-12-18-ondemand/morning-corrected-lean2.html`, the 17:02
T1 send) carries exactly this construction.

## Root cause — two failures stacked

1. **Margin collapsing breaks the geometry in every renderer,
   including the friendly one.** The parent discs have no padding or
   border, so each child's top margin collapses through its parent
   instead of stepping the disc down inside it. Measured on a 2×
   render of the engine's own output (sun-fix/sun-before.png):
   - Intended apexes (CSS px from masthead top): halo 10, gold 20,
     core 36 — a 26px stagger.
   - Actual apexes: core 26, gold 28, halo 30 — a 4px spread, order
     inverted.
   - Intended bottoms: all flush at 72, on the horizon (74).
   - Actual bottoms: core 61.5, gold 77.5, halo 87.5 — the core
     floats ~26px above the horizon with gold and halo bands hanging
     below it. The picture reads as a striped dome hovering over the
     horizon line, not a sun rising from it. That is the graphic Ben
     kept seeing "not work".
2. **The shape itself is one CSS property deep.** The disc exists
   only as `border-radius` on plain `<div>`s inside a `<td>` — the
   least-preserved construction in email. Outlook Windows ignores
   border-radius on divs entirely (the engine already hides the sun
   from Outlook with conditional comments — Outlook readers get no
   sun at all), and mobile/webmail sanitizers that rewrite div
   layout or drop border-radius turn the discs into rectangles or
   separate the stack. So on Ben's phone the already-wrong geometry
   degrades further, differently per client.

Not the cause: image blocking (there is no image), emoji variance
(there is no emoji), SVG support (there is no SVG), colour shifting
(all colours are inline + bgcolor-pinned and measured exact in the
colour audit).

## The fix — table-cell sun

Same design, rebuilt from the one construction every mail client
renders identically: **tables and bgcolor**. Eight stacked one-row
tables (width 124, `table-layout:fixed`), each row a horizontal band
of the half-disc; cell widths computed from the three circle radii
(halo 62, gold 52, core 36) at each band's height, in the same token
colours. No border-radius, no margins, no divs, no image, no emoji,
no SVG. Horizon and reflection rules were already table cells and
are unchanged, as are wordmark, dateline and sky line.

One table per band (not one table with eight rows) is deliberate:
rows with different cell boundaries in a single table get negotiated
into a shared column grid by table-layout — measured distortion
(~109px wide, asymmetric) on the first attempt. Per-band tables lay
out independently and measure exact.

Measured on the 2× render (sun-fix/sun-after.png), centre column:
halo rim CSS 10–17.5, gold ring 18–33.5, core 34–73.5; all three
discs bottom-flush at the horizon (sun ends 72, horizon rule 72–74).
Row scans are symmetric at every height (bottom band: halo 10 /
gold 16 / core 72 / gold 16 / halo 10 = 124). Bonus: the table sun
renders in Outlook Windows too — no conditional-comment hiding
needed.

The stepped edge is the honest price of the construction: the arc
is geometric steps, not a smooth curve. It reads clearly as a rising
sun and — the point — it reads identically in Gmail, Apple Mail and
Outlook.

## Files

- `sun-fix/build_before.py` / `sun-before.html` / `sun-before.png` /
  `sun-before-masthead.png` — the current engine sun, rendered and
  measured.
- `sun-fix/build_after.py` / `sun-after.html` / `sun-after.png` /
  `sun-after-masthead.png` — the table-cell fix, same shell.
- `sun-fix/sun-masthead-fixed.html` — the fixed masthead page, ready
  to lift into the digest builder.
- `sun-fix/sunmeasure.py`, `sun-fix/rowscan.py` — the measuring
  tools.

## Status

Fix built and proven in renders only. **The live digest job and
`helm_email_design.py` are untouched** — per Ben's order the fix
lands together with his colour pick.

**LANDED 2026-12-19** with Ben's colour pick (E3, 06:19 PT):
`sun_masthead()` in `helm_email_design.py` is now this table
build, colours remapped to the E3 palette — core soft gold
#ffd68a, mid ring halo1 #8f7952, outer rim halo2 #514632 (zone
classes hm-sun-halo / hm-sun-gold / hm-sun-core ride on the cells
so the dark-mode pins keep hold). The MSO hiding is gone — the
table sun renders in Outlook Windows too. Full suite 506 green
incl. the colour guarantee's morning-digest pixel proof.

**SUPERSEDED 2026-12-19 (Ben's pick, 06:39 PT):** the table
sun's stepped arc read as broken to Ben's eye, so the masthead
is now HORIZON LINES (sun-options option 4): three gold rules —
180×1 hairline, 300×2 halo1, 420×3 soft gold — over the
wordmark, in `sun_masthead()` and in the text twin. This file's
diagnosis stands (it is why both disc builds died); its fix
does not. Record: SUN-OPTIONS.md.
