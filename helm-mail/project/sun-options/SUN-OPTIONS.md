# Morning masthead — five options (Ben's order, 2026-12-19 06:33 PT)

The table-built sun's stepped arc read as broken. Ben's rule: a
graphic works every time, in every client, or it goes. Register:
Helm is a chief of staff — seal-and-standard energy, not
clip-art weather.

Method: each option is the REAL morning digest (the corrected
on-demand doc, canonical engine renderer) with only the masthead
row swapped — everything below is byte-identical production
output. E3 palette only (soft gold #ffd68a, halo tints
#8f7952 / #514632 / #29251e, bg #06080d). Every graphic is
tables + flat token colours: verified zero border-radius, zero
SVG, zero images, zero emoji in all five mastheads. Rendered at
the standing 2× method (render_proof.py), cropped to the header
band. Samples only — production is unchanged until Ben picks.
Builder: build_sun_options.py; HTML twins in html/.

1. **Flat Sun** — option-1-flat-sun.png. One solid soft-gold
   half-disc (radius 90, nine 10px bands) sitting flush on the
   production gold horizon rule. Can't break: a single colour in
   stacked table rows — there is no geometry to collapse, and
   the bands are wide enough that the steps read as deliberate
   geometry, not a failed curve.

2. **The Seal** — option-2-the-seal.png. Concentric flat rings
   (halo3 rim, halo2, halo1) around a soft-gold centre disc with
   HELM letterspaced in dark small caps inside. Can't break:
   every ring is a full table row of flat cells, symmetric by
   construction, and the name is real text in a real cell — no
   shape property anywhere for a client to drop.

3. **The Standard** — option-3-the-standard.png. A small gold
   flag on a halo-tint pole at the left of the masthead (finial,
   flag, pole, base — rectangles only, zero curves), HELM MAIL
   wordmark beside it with a short gold rule and the dateline
   under. Can't break: pure rectangles in table cells; a flag
   has no curve to degrade, and left placement is plain block
   layout (an early build floated the rule table and the
   dateline wrapped beside it — caught in the render, rebuilt
   float-free).

4. **Horizon Lines** — option-4-horizon-lines.png. No picture
   at all: three gold rules stacked over the wordmark — 180×1
   hairline, 300×2 halo1, 420×3 soft gold — an abstracted
   sunrise in rules alone. Can't break: it is three table cells;
   a horizontal rule is the single most-preserved element in
   email, and there is nothing else to lose.

5. **Sun Rays** — option-5-sun-rays.png. A solid soft-gold
   half-disc (radius 54, 9px bands) with flat rectangular rays —
   a centre bar, two stepped diagonal bars, two side bars, all
   in halo1 — Bauhaus office-poster style, flush on the horizon
   rule. Can't break: the rays are rectangles in the same band
   tables as the disc, stepped on purpose; no angle depends on
   a property a client can drop.

Status: **OPTION 4 — HORIZON LINES — LOCKED (Ben's pick,
2026-12-19 06:39 PT)** and applied to the engine the same
morning: `sun_masthead()` in `helm_email_design.py` now builds
exactly this graphic (verified byte-identical to the approved
sample page's masthead, 1,754 bytes), the text twin `_DAWN`
carries the same three rules (20/34/48, centred), and the table
sun it replaces is retired. Full suite 506 green incl. the
colour guarantee; T1 morning render and marketing screen 03
re-rendered at the 2× method. The loser graphics stay on file.

## Option 6 — logo (Ben's follow-up, 2026-12-19 06:39 PT)

Minutes after picking Horizon Lines, Ben asked for the thing he
actually wanted on top: the Helm LOGO MARK, replacing the sun —
"shouldn't it be the logo mark on top?" Built as a synthesis:
the 8A mark centred on top, the HELM MAIL wordmark under it,
and option 4's three horizon rules beneath as the frame, so the
header still reads as designed in a client that blocks images.
Sample only — production untouched. Builder:
build_logo_option.py; HTML twins in html/.

- **option-6-logo.png** — the logo loaded. The mark is the Helm
  wheel (gold/brass wheel, blue compass star, transparent
  ground), hosted on the live site at
  https://werkbank-tools.github.io/helm-mail/assets/Helm-Logo-8A-mark.png
  — verified live (HTTP 200, image/png). **Native size:
  1024×1024 px** (986,485 bytes, RGBA), so the 56px display
  size carries ~18× retina headroom.
- The img tag used, exactly:

  `<img src="https://werkbank-tools.github.io/helm-mail/assets/Helm-Logo-8A-mark.png" width="56" height="56" alt="Helm" border="0" style="display:block;margin:0 auto;width:56px;height:56px;border:0;outline:none;text-decoration:none">`

- **option-6b-logo-blocked.png** — the same header with the
  image pointed at a dead URL: the honest blocked-image state.
  The client shows the broken-image glyph and the "Helm" alt
  text in the 56px box, and the wordmark, dateline and horizon
  rules below carry the header — it still looks designed,
  which is the whole point of keeping the lines as the frame.
- Render note: the headless shell cannot use this VM's
  authenticated egress proxy (ERR_NO_SUPPORTED_PROXIES), so
  the builder fetches the logo bytes over the env proxy and
  fulfils them for the exact hosted URL inside the render —
  the HTML points at the live site, and the bytes are verified
  identical to a direct download of that URL (986,485 bytes).
  The screenshot waits for the image to finish loading before
  it is taken. Pixel check on the logo box: loaded render
  carries 686 gold-signature pixels (the wheel), blocked
  render 0 — the logo is provably in the picture, and provably
  absent from the fallback.
- The honest caveat Ben already knows: an <img> is the one
  masthead element a client CAN refuse (images-off, blocked
  remote content). Options 1–5 cannot break at all; option 6
  trades that certainty for the real mark, with 6b as the
  worst case — and the worst case still looks like Helm.

## Option 6 (logo) — DECLINED by Ben, 2026-12-19 06:48 PT
"Lines only — keep it simple." No image in Helm email mastheads.
Final state: horizon lines (option 4) alone. The logo sample stays
on file; the 8A mark remains the website/app mark, not an email one.
