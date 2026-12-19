# Colour Audit — Helm Mail designed emails vs the Helm tokens
2026-12-19 · Audit only — no code changed. Method: PIL pixel-sampling of the
actual PNG renders, full source sweep of the renderers, markup inspection of
the emitted HTML, and a measured downscale simulation.

## VERDICT

**The email colours ARE token-exact. The emails are not shifting Ben's
colours.** In every one of the 13 renders sampled, the flat fills — page
background, card surfaces, gold button fill, hairlines — sit pixel-for-pixel
on the token values, and the retired orange #e86a17 appears in **zero
pixels** of any render. There is exactly **one** real deviation in the
source (four pill-border tints that are not in the token file — small, and
listed below).

The softness Ben sees is real, but it is not the email files. It comes from
two places, both measured below:

1. **The chat downscale.** The renders Ben judges are 700px-wide full-page
   screenshots that the chat client shows at roughly half that width or
   less. At a 50% downscale, the share of pixels that are still the exact
   token gold falls from 0.96% to 0.45%, exact goldSoft and exact hairline
   fall to **0.000%** — every 1px hairline and every thin goldSoft glyph
   dissolves into a blend — and the surviving gold shifts darker
   (#eaa13d, #eca33e…). The image's unique-colour count explodes from
   9,642 to 34,627: at display size, most of what Ben sees is intermediate
   blends, not the token colours. The Helm app, by contrast, renders live
   at native device resolution — no resampling — so the same tokens look
   sharp there.
2. **Subpixel fringing in the screenshots themselves.** The headless
   Chromium that takes the renders uses LCD subpixel anti-aliasing, which
   fringes every glyph with navy/red speckle (measured: #112b57 navy,
   #291416 dark red, ~2,000–2,500 px each in the functions render,
   distributed exactly along text). A real mail client re-renders the text
   itself on the reader's device and does not inherit this fringe — but in
   the PNGs Ben is shown, it is baked in, and the downscale smears it
   further.

What would remove the softness Ben sees: judge renders at native size (or
2× renders, like the T1 morning digest at 1360px wide, which holds up far
better under downscale), and take proof screenshots with grayscale
anti-aliasing instead of LCD subpixel. The emails themselves need no colour
fix beyond the pill tints below.

## 1 · PIXEL SAMPLES — actual hex found vs token

Top flat fills per render (share of all pixels). Every dominant fill is the
exact token value in every image:

| Render | bg #06080d | surface #0c0f16 | surface2 #12161f | gold #eea43e | hairline #443520 | goldSoft #ffd68a |
|---|---|---|---|---|---|---|
| langswitch-status | 28.40% ✓ | 46.10% ✓ | 13.64% ✓ | 0.96% ✓ | 0.95% ✓ | 0.10% ✓ |
| T5 status v4-b7 | 24.48% ✓ | 53.98% ✓ | 10.04% ✓ | 0.76% ✓ | 0.86% ✓ | 0.08% ✓ |
| T4 status v3 | 30.69% ✓ | 52.56% ✓ | 6.05% ✓ | 0.40% ✓ | 1.14% ✓ | 0.06% ✓ |
| T3 functions v5-b7 | 32.68% ✓ | 41.87% ✓ | 12.53% ✓ | present ✓ | 0.24% ✓ | present ✓ |
| T1 morning digest (1360w) | 48.90% ✓ | 18.74% ✓ | 22.89% ✓ | 0.60% ✓ | 0.55% ✓ | 0.54% ✓ |
| 01 hero cockpit | 34.39% ✓ | 24.06% ✓ | 31.98% ✓ | 1.61% ✓ | 0.80% ✓ | 0.06% ✓ |
| 02 pings setup | 51.79% ✓ | 13.74% ✓ | — | 0.71% ✓ | 0.23% ✓ | 0.15% ✓ |
| 03 morning digest | 54.37% ✓ | 13.93% ✓ | 20.66% ✓ | 0.77% ✓ | 0.49% ✓ | 0.41% ✓ |
| 04 evening digest | 57.97% ✓ | 10.31% ✓ | — | 0.81% ✓ | 0.25% ✓ | 0.18% ✓ |
| 05 daytime log | 52.73% ✓ | — | — | 0.82% ✓ | — | 0.19% ✓ |
| 06 customer service | 48.82% ✓ | 15.34% ✓ | 22.95% ✓ | 0.70% ✓ | 0.24% ✓ | 0.15% ✓ |
| 07 the loop | 35.57% ✓ | 39.93% ✓ | — | 1.32% ✓ | 0.92% ✓ | 0.06% ✓ |
| 08 gpt handoff | 27.84% ✓ | 51.38% ✓ | — | present ✓ | 0.21% ✓ | present ✓ |

sub #c9c3b8, ink #f6f2ea, muted #969caa and lineSoft #2b2417 likewise appear
at their exact values wherever they are used. Deviations from token values
in the pixels: **none in any flat region.** The only non-token pixel
populations of any size are (a) text anti-aliasing blends (expected, correct
— glyph edges between ink/sub and the surfaces) and (b) the LCD subpixel
fringes described in the verdict (#112b57, #291416, #0c0f1b, #110f16,
#0c142a… — each a few thousand pixels hugging text across whole pages,
verified visually at 20× zoom: orange/blue fringes on glyph edges).

**Retired orange #e86a17: 0 pixels in all 21 PNGs in renders/ and
marketing-screens/.**

## 2 · SOURCE SWEEP — every colour literal in the renderers

Files swept: helm_email_design.py, helm_status.py, helm_digest.py,
helm_features.py, helm_mail_core.py (current versions, not .bak).

- **Alpha / blending: NONE.** No `rgba(`, no `opacity` on any coloured
  element (the only opacity in the codebase is `opacity:0` on the hidden
  preheader div in helm_email_design.py:870 — invisible by design), no
  gradients, no box-shadow, no filters, no blend modes. Nothing composites
  a token over a background at partial strength, so nothing can shift a
  token's perceived value in the file.
- **All hex literals are token values**, with these exceptions:

| # | Where | Values | What it is | Severity |
|---|---|---|---|---|
| D1 | helm_email_design.py:186–189 (`PILL` dict) | #1f5138 (ok border), #17504a (safe border), #5c4718 (warn border), #5c2626 (bad border) | Dark tints of the ok/safe/warn/bad tokens, used as pill border colours; re-emitted in the dark-mode pin block (~line 795) | Real deviation — the only one. Small: 1px pill borders on surface2. Fix: add the four as named tokens (e.g. okBorder…) to helm-design-tokens.json so the file stays the single source, or document them there as derived tints. |
| — | helm_status.py:59–61 | #000000, #0a0a0a, #141414, #ffffff, #d8d8d8, #9a9a9a, #2e2e2e | The separate **Black Mono skin** (Ben's letter style), a different approved skin — not the Helm design. The sampled renders all use the helm skin. helm_digest.py:2151 `_BLACK_MONO_COLORS` is the style gate's allowlist for that same skin. | Not a deviation — flagged so it is never mistaken for one. |

## 3 · EMAIL-CLIENT FACTOR — can a client shift these colours?

From the markup the engine actually emits (helm_email_design.py:864–871 and
the emitted marketing HTML; helm_status.py:939; helm_digest.py:972):

- `<meta name="color-scheme" content="dark">` **and**
  `<meta name="supported-color-schemes" content="dark">` are present —
  the standard instruction that this mail is dark-only.
- Backgrounds are carried **three ways at once**: `bgcolor` attributes,
  inline `background-color`, and a `@media (prefers-color-scheme:dark)`
  pin block that re-asserts every surface, text colour, button, pill,
  border and even the masthead sun/horizon lines with `!important`
  (helm_email_design.py:~777–800). Cards, buttons and pills carry bgcolor
  on the cell (lines 391, 471, 514–528).
- No `<style>` block is needed for the colours themselves (the sample HTML
  contains zero non-inline style for colour); everything a client could
  strip is duplicated inline and as attributes.

What the clients do with this: **Apple Mail** honours the color-scheme
meta and the dark pin block — the mail renders with its colours as sent,
in both light and dark system modes. **Gmail** strips `<style>` (the pins
go) but keeps inline styles and bgcolor, and its apps are known to apply
their own dark-mode adjustment heuristics to some mail despite the meta —
with already-dark inline backgrounds like these, Gmail generally leaves
the surfaces alone; the residual risk is Gmail's, not the markup's, and no
further markup defence exists. Outlook.com is covered by the pin block +
bgcolor redundancy (the design file's own hardening notes, third cycle
2026-12-17, document exactly this). **Nothing in the emitted HTML invites
a colour shift; the markup does everything the standards offer.**

## 4 · CHAT-RENDER FACTOR — what the downscale does (measured)

langswitch-status.png, native 700px wide vs Lanczos downscales to chat
display widths:

| Measure | Native 700px | 50% (350px) | 36% (~250px) |
|---|---|---|---|
| Pixels that are exact token gold #eea43e | 0.962% | 0.452% | 0.273% |
| Pixels that are exact goldSoft #ffd68a | 0.104% | **0.000%** | **0.000%** |
| Pixels that are exact hairline #443520 | 0.954% | **0.000%** | **0.000%** |
| Unique colours in image | 9,642 | 34,627 | 19,092 |
| Most common gold-ish values after gold | — | #eaa13d, #eca33e (darker blends) | #eaa13d, #c38838 |

The strongest hairline at native size is a 608-of-700px run of pure
#443520; after a 50% downscale not one exact hairline pixel survives
anywhere in the image. Flat fills survive downscale unchanged (a 100px
field of #06080d is #06080d at any scale) — which matches what Ben
reports: the big areas look right, the *sharpness* (thin gold lines, gold
text edges, hairline borders) is what reads soft. That is a resampling
artefact of judging a 700px screenshot at ~250–350px, compounded by the
subpixel fringe baked into the screenshot. The Helm app shows the same
tokens rendered live at full device resolution, so it wins the comparison
for reasons that have nothing to do with the email files.

## FIX LIST

1. **D1 (only code-level item):** move the four pill-border tints
   (#1f5138, #17504a, #5c4718, #5c2626 — helm_email_design.py:186–189)
   into helm-design-tokens.json as named tokens so the token file is again
   the single source of every colour the emails use.
2. **Render pipeline (not the emails):** take proof/marketing screenshots
   at 2× width (the T1 digest at 1360px already holds up noticeably
   better) and/or with grayscale font anti-aliasing
   (`--font-render-hinting` / `-webkit-font-smoothing` in the shot page)
   so no LCD fringe is baked in; judge design at native size before
   judging it in chat.
3. **No other fix.** Backgrounds, surfaces, gold, text colours and button
   fills in the emitted HTML and in the rendered pixels are the tokens,
   exactly. Changing any colour value in the engine in response to the
   softness complaint would move the emails *away* from the app.

---

## ADDENDUM — THE GUARANTEE (2026-12-19, Ben's order 05:44 PT)

Ben: the colours must work EVERY time, in dark AND in light, identically
on every email. Built, not just described. Three findings came first:

**Finding 1 — the light scheme did not exist.** The token file carried
NO light set, and no renderer in the engine could paint one: the design
renderer is dark-only, helm_status had two skins (helm, mono), and the
functions/handoff renderers in helm_digest carried hand-mirrored hex
literals. "Light" existed only as approved prose (THEME-SYSTEM §2 and
sign-up step 5: "white background, dark text — the same cards") and as
an unbuilt gap (THEME-SYSTEM GAP 2). A light audit of the old code
would have had nothing to sample.

**Finding 2 — the Black Mono skin was a private literal copy** in
helm_status.SKINS, duplicated a second time as the letter gate's
allowlist in helm_digest. Same values, two sources — exactly how
colours drift.

**Finding 3 — fix-list item 1 from the audit above was already done**
by the parallel fix pass (the four pill tints are tokens now:
okBorder/safeBorder/warnBorder/badBorder; helm_email_design.py holds
zero hex literals).

### What was built

- **helm-design-tokens.json is again the single source for all three
  schemes.** Dark set unchanged (every value byte-identical). Added:
  a nested **light** set (full role mirror of dark) and a nested
  **mono** set (the Black Mono values, incl. the letter gate's three
  extra greys). The light set is DERIVED, openly: every value is one
  Ben already approved in his own colour universe (dark tokens or the
  Black Mono set), mapped role by role under his definition of light —
  bg = mono white #ffffff; ink = the dark bg #06080d; surface = the
  dark ink #f6f2ea (the warm Helm paper); status hues swap each pill
  pair (dark tint becomes text, bright hue becomes border) so status
  text stays readable on white; gold/goldSoft/goldInk unchanged, with
  one added role, accentText #0e0b08 (goldSoft is a FILL in light,
  never text). ONE value is new: **light muted #767676**, the lightest
  neutral grey holding 4.5:1 on white and on the paper surface —
  every approved grey was lighter and failed as text. It is flagged
  in the token file as derived, pending Ben's eye on a light render.
- **Renderers read tokens, no literals.** helm_status.SKINS is built
  from the token sets and gained the **light skin** (plus an
  on_accent role so gold buttons carry gold-ink text, not white);
  its colour-scheme meta follows the skin. helm_digest's
  functions_html and handoff_html take `scheme="dark"|"light"` and
  paint from a token-read palette (custom_handoff passes it through);
  an unknown scheme is refused bilingual. helm_email_design validates
  the nested sets in load_tokens and exports TL/TM/PILL_LIGHT.
  helm_digest's style gate now walks the nested sets, so light and
  mono colours are inside the designed gate — a light answer passes
  check_reply_style(kind="designed") by construction, and the letter
  gate's Black Mono set is pinned as a subset of the mono tokens.
- **Digests stay dark-locked.** Ben's rule (THEME-SYSTEM §1) gives the
  morning/evening digest NO light variant, ever — so the guarantee
  test pins them dark (dark meta, dark bg) instead of inventing a
  light digest. Light applies to the reply surfaces: status,
  functions, handoff, the action loop's updated report.

### The light table — token vs measured (pixel-sampled 2026-12-19)

Renders saved as renders/T13-status-light.png, T13-functions-light.png,
T13-handoff-light.png, T13-status-mono.png (same PIL census method as
the dark audit; cropped to content).

| Surface | bg | surface | surface2 | gold | hairline | other exact tokens |
|---|---|---|---|---|---|---|
| Status, light skin | #ffffff 69.99% ✓ | #f6f2ea 23.15% ✓ | (in cards) | #eea43e 1.72% ✓ | #443520 0.61% ✓ | goldInk #0e0b08, ink #06080d present ✓ |
| Functions, light | #ffffff 42.56% ✓ | #f6f2ea 43.78% ✓ | #ffffff (big cards) | — (no gold fills on this surface, either scheme) | #443520 0.20% ✓ | lineSoft #d8d8d8 1.02% ✓, sub #333333 0.29% ✓ |
| Handoff, light | #ffffff 42.72% ✓ | #f6f2ea 48.70% ✓ | #ffffff (big card) | — | #443520 0.23% ✓ | lineSoft #d8d8d8 0.75% ✓, sub #333333 0.13% ✓ |
| Status, mono skin | #000000 40.89% ✓ | card #0a0a0a 23.13% ✓ | soft #141414 29.07% ✓ | n/a (mono accent = ink) | border #2e2e2e 0.61% ✓ | ink #ffffff 1.87% ✓, muted #9a9a9a present ✓ |

Deviations in the pixels: **none in any flat region of any light or
mono render.** The largest sub-threshold population is #eff2ea at
0.23% in the functions render — a glyph/border anti-aliasing blend
between the paper surface and white, the same expected class the dark
audit measured, an order below the 0.4% fill threshold.

### Deviations found and fixed at the source

| # | Deviation | Fix |
|---|---|---|
| L1 | No light token set; no light renderer anywhere | Light set completed in the token file (derivation above); light skin + scheme palettes built, all reading tokens |
| L2 | functions_html / handoff_html painted hand-mirrored hex literals | Both read `_scheme_palette()` from the token sets; dark output byte-identical (suite pins it) |
| L3 | SKINS literals duplicated the tokens (helm + mono) | SKINS built from T/TL/TM; values unchanged |
| L4 | Letter gate's Black Mono set was a second private copy | Pinned by test as a subset of the mono tokens (single source of record = the token file) |
| L5 | Status colour-scheme meta hardcoded "dark" for every skin | Meta follows the skin (light skin emits "light"); helm/mono output byte-identical |

### The permanent test

**test_helm_color_guarantee.py** (20 tests, in the standing suite;
suite total now **506, all green**). It pins the guarantee three ways:
(1) token completeness — three complete sets, light covers every dark
colour role, skins/pills/gate provably read the tokens; (2) a source
sweep — any hex literal in any of the five renderer files that is not
a token value fails the suite; (3) pixel proof — morning digest,
evening digest, status ×3 skins, functions ×2 schemes, handoff ×2
schemes and the action loop's updated report ×2 schemes are rendered
in headless Chromium and pixel-sampled: corner pixel and page share
must be the scheme's bg token, every fill ≥0.4% of the frame must sit
within ±1 per channel of an active-scheme token, and each scheme's
key tokens must be measurably present. If the Chromium shell is
missing the pixel tests fail loudly — a guarantee that silently
skips is not a guarantee.

**What the guarantee does NOT yet cover** (honest edges): the stored
per-customer light/dark preference (THEME-SYSTEM GAP 2) is still a
separate build — the renderers can now paint light on demand, but no
customer record yet says "this customer is light", so live sends
remain dark until that lands. helm_features' card emails are dark-only
by construction today (their literals are all dark tokens, so the
sweep passes them); giving them the scheme treatment is the same
one-line palette swap when GAP 2 is built. And light muted #767676
wants Ben's eye on renders/T13-*.png before it is called approved.

---

## ADDENDUM — fixes applied (2026-12-19, later the same morning)

**Fix 1 (D1, token hygiene) — DONE.** The four pill-border tints are now
named tokens in helm-design-tokens.json — `okBorder` #1f5138,
`safeBorder` #17504a, `warnBorder` #5c4718, `badBorder` #5c2626 — and
helm_email_design.py's PILL dict references them via T[...]; they are
also in the loader's validated _COLOR_TOKENS list. **No colour value
changed anywhere** (PILL output verified byte-identical). The token
file is again the single source of every colour the emails use.
Suite: **486 tests, all green.**

**Fix 2 (render pipeline) — DONE, and now the standing method.**
Proof/marketing screenshots are taken at viewport width 700 with
**deviceScaleFactor 2** (1400px-wide images) and Chromium launched
with **`--disable-lcd-text`** (grayscale font anti-aliasing). The
method is codified in `render_proof.py` (this folder) and in
`marketing-screens/render_screens.py` / `signup-screens/render_screens.py`.
Verified by pixel-sampling the status sample at DSF 1 before adopting
it: baseline fringe speckle (#112b57/#291416/#0c0f1b/#110f16/#0c142a)
was **5,439 px → 0** with the flag; unique colours fell 9,642 → 2,694.
(`--font-render-hinting=none` alone had **no effect** in this
environment — measured identical to baseline — so it is not part of
the method.)

**Re-renders at the new settings** (overwritten in place):
`renders/langswitch-status.png` (from status-answer-langswitch/
status.html) and `renders/T1-morning-digest-1702.png` (source
identified as digest-2026-12-18-ondemand/morning-corrected-lean2.html —
its masthead/brand bands are pixel-identical to the old render, the
other candidates are not).

Before/after, status card (exact-token pixel shares):

| Measure | Before: 700px, LCD AA | After: 1400px (DSF 2), grayscale AA |
|---|---|---|
| Native size | 700×1653 | 1400×3306 |
| gold #eea43e, native | 0.962% | 1.017% |
| goldSoft #ffd68a, native | 0.104% | 0.362% |
| hairline #443520, native | 0.954% | 0.996% |
| LCD fringe pixels, native | 5,439 | **0** |
| Unique colours, native | 9,642 | 3,005 |
| gold, at 50% downscale | 0.452% | 0.618% |
| goldSoft, at 50% downscale | 0.000% | 0.002% |
| hairline, at 50% downscale | 0.000% | 0.000% |
| Unique colours, at 50% downscale | 34,627 | 9,596 |

Honest limit, unchanged from the audit: a 50% Lanczos downscale still
dissolves 1px hairlines into blends — that is resampling, not colour
error, and no render setting removes it. What the new pipeline does
remove is the fringe (gone entirely, at every size) and most of the
blend noise; and at native size — how these renders are now meant to
be judged — every exact-token share is up, goldSoft more than 3×.
New T1 render: 1400×3918, fringe 0, shares in line with the audit's
T1 row (gold 0.62%, goldSoft 0.58%, hairline 0.53%).
