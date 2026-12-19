# Helm Mail — colour design options (Ben's call, 2026-12-19 05:49 PT)

Same approved card (the langswitch status sample, byte-identical
content), four colour variants × dark and light, rendered at the
standing 2× method (`render_proof.py`, DSF 2, `--disable-lcd-text`).
Built by `build_options.py` in this folder: the sample's ten token
hexes are remapped per variant. **Samples only — no engine file,
renderer or token was changed.** Production stays on variant A
until Ben picks.

Roles: bg = page, card = card fill, soft = cockpit tiles / lead
card, ink = main text, sub = secondary text, muted = quiet text,
accent = button fills, gold-edged card borders, footer link,
headline = serif headlines + needs-you text, hairline = card lines,
on-accent = text on the accent button.

## A — CURRENT
The tokens exactly as they stand today; the baseline Ben judged.
- Dark: bg #06080d · card #0c0f16 · soft #12161f · ink #f6f2ea ·
  sub #c9c3b8 · muted #969caa · accent #eea43e · headline #ffd68a ·
  hairline #443520 · on-accent #0e0b08
- Light: bg #f7f3ec · card #fffdf7 · soft #efe8da · ink #211a10 ·
  sub #574c3d · muted #8d8172 · accent #cd8416 · headline #a56e0c ·
  hairline #d8cbae · on-accent #171106
- What it does differently: nothing — this is the amber-led design
  as shipped; in light the amber deepens so it stays legible on paper.

## B — SOFT-GOLD-LED
Soft gold #ffd68a takes every accent role; amber is gone entirely.
- Dark: accent #ffd68a · headline #ffd68a · on-accent #0e0b08 ·
  everything else as A dark.
- Light: accent #d9a92c · headline #99730f · hairline #d8cbae ·
  on-accent #171106 · neutrals as A light.
- What it does differently: one gold only — the pale app gold leads
  buttons, borders and headlines alike; no orange-leaning tone
  anywhere on the card.

## C — DEEP GOLD
A richer, yellow-metal gold, Helm's own: accent #d9a834 (derived
from the #d4af37 family, deliberately not that value — not
Vitruvian's gold), headlines in its soft tint #eed488.
- Dark: accent #d9a834 · headline #eed488 · hairline #4d3d15 ·
  on-accent #0e0b08 · everything else as A dark.
- Light: accent #bf8c10 · headline #84600a · hairline #d5c096 ·
  on-accent #171106 · neutrals as A light.
- What it does differently: the gold reads as metal, not amber —
  deeper and more yellow than A, with the hairlines deepened to sit
  in the same family.

## D — APP-MATCH
The email simply wears the app's proportions: near-black ground,
soft gold as THE gold, amber nowhere, and warm greys for secondary
text instead of the cool grey family.
- Dark: bg #06080d · card #0d0c09 · soft #14120c · ink #f6f2ea ·
  sub #cec5b3 · muted #a89d89 · accent #ffd68a · headline #ffd68a ·
  hairline #463a22 · on-accent #0e0b08
- Light: bg #f8f4ed · card #fffef9 · soft #f1ebdd · ink #221c12 ·
  sub #5e5344 · muted #978a74 · accent #d9a92c · headline #a1740f ·
  hairline #ddd2ba · on-accent #171106
- What it does differently: vs B it also warms the surfaces and the
  greys, so the whole card — not just the gold — sits in the app's
  warm register.

## E — GLOW (dark only; added 2026-12-19 06:04 PT)
Variant B plus a halo on the lead card ("Fix all of this") and on
the two primary buttons ("Do all actions", "Status"). Real CSS
glow (box-shadow / text-shadow / filter) is stripped by mail
clients, so the halo is built ONLY from solid tinted backgrounds —
concentric stepped tints of the soft gold #ffd68a blended over the
page bg #06080d, nested as table cells/divs. Nothing else changes
vs B. Built by `build_glow.py`.
- Ring tints: ring1 (55% gold) #8f7952 · ring2 (30%) #514632 ·
  ring3 (14%) #29251e
- Lead card wears all three rings (inset totals unchanged:
  3+3+2+10 = 18px vertical, 3+3+2+12 = 20px horizontal); the
  primary buttons wear ring2 + ring3 around the unchanged #ffd68a
  core.
- What it does differently: the one card and the buttons that ask
  for a tap visibly lift off the page — the closest thing to the
  app's glow that email markup can honestly do.

**Ben settled on DARK (2026-12-19 06:04 PT): the light set is
parked. A–D light renders exist but are not being developed
further; the judging set is the five dark renders.**

## Light ground — one honest note
`helm-design-tokens.json` carries only the dark set today, so the
light neutrals above are this sample's derivation on the paper
family (page #f7f3ec, warm-white cards #fffdf7, warm-sand tiles
#efe8da) — the same derivation for every variant, so the comparison
is fair. On paper, each variant's gold deepens to its legible form
(bright gold text on paper washes out); button fills keep dark ink
text, exactly as in dark. If Ben picks a variant, its light values
become the token file's light set when the variant is built in.

## Files
- option-A-current-dark.png / option-A-current-light.png
- option-B-soft-gold-dark.png / option-B-soft-gold-light.png
- option-C-deep-gold-dark.png / option-C-deep-gold-light.png
- option-D-app-match-dark.png / option-D-app-match-light.png
- option-E-glow-dark.png (dark only)
- Variations (below): option-B1/B2/B3, option-D1/D2/D3,
  option-E1/E2/E3 — all dark.
- html/ holds the re-skinned sample files; build_options.py
  regenerates A–D, build_glow.py regenerates E,
  build_variations.py regenerates the nine variations.

## Standing variations — Ben, 2026-12-19 06:14 PT
B (soft gold), D (app-match) and E (glow) are marked down as the
STANDING Helm colour variations, whatever wins for Helm Mail:
- candidate preset colour sets for the customer letterhead step
  ("what are the different letterheads I can have" — Helm offers
  these as named sets instead of raw colour picking);
- candidate palettes for other Helm-family apps.
The amber lesson stands behind all three: in email rendering the
amber #eea43e does not read as amber — it reads orange/Werkbank —
so email surfaces avoid it as a lead colour.

## Variations of B / D / E (Ben, 2026-12-19 06:14 PT)

Three close variations of each standing family, dark only, same
sample, same 2× render method. Built by `build_variations.py`
(E2 verified byte-identical to build_glow.py's output). Samples
only — no engine file, renderer or token was changed.

### B family — soft-gold-led (neutrals as A dark throughout:
bg #06080d · card #0c0f16 · soft #12161f · ink #f6f2ea ·
sub #c9c3b8 · muted #969caa · hairline #443520 ·
on-accent #0e0b08; only the gold moves)
- **B1 — as built.** accent #ffd68a · headline #ffd68a.
  The standing B, unchanged.
- **B2 — deeper.** accent #f7cd6e · headline #f7cd6e.
  One step deeper and warmer than B1; everything else identical.
- **B3 — champagne, inverted buttons.** accent #ffe3a3 ·
  headline #ffe3a3; the two primary buttons inverted — fill
  #0c0f16 (the card colour), border #ffe3a3, text #ffe3a3
  instead of a gold fill with dark text. Paler, champagne-leaning
  gold; the ask-for-a-tap buttons read as outlined, not filled.

### D family — app-match (bg #06080d · ink #f6f2ea ·
accent #ffd68a · headline #ffd68a · on-accent #0e0b08
throughout; only surfaces and greys move)
- **D1 — as built.** card #0d0c09 · soft #14120c ·
  sub #cec5b3 · muted #a89d89 · hairline #463a22.
  The standing D, unchanged.
- **D2 — warmer ground.** bg #050604 · card #0b0a07 ·
  soft #12100a · sub #d3c9b6 · muted #b0a48c ·
  hairline #4a3c20. The card ground goes darker and warmer;
  the greys warm with it.
- **D3 — halfway back.** card #0c0e10 · soft #131416 ·
  sub #ccc4b6 · muted #9f9c9a · hairline #453821 (each the
  midpoint of D1 and A's cool family). Soft gold stays the
  only gold; the warmth is dialled half-way down.

### E family — glow (= B1 values plus solid-tint halo rings;
ring tints: ring1 #8f7952 · ring2 #514632 · ring3 #29251e.
Lead-card inset totals held at 18px vertical / 20px horizontal)
- **E1 — one ring.** Lead card and both primary buttons wear a
  single ring: ring2 at 3px. The faintest lift of the three.
- **E2 — as built.** Lead card wears ring3 3px + ring2 3px +
  ring1 2px; buttons wear ring3 3px + ring2 3px around the
  gold core. Identical to option-E-glow-dark.
- **E3 — wide halo.** Three rings on card AND buttons, the
  outer ring (ring3) widened to 6px (then ring2 3px, ring1
  2px). The strongest halo email markup can honestly carry.

## E3 — LOCKED (Ben, 2026-12-19 06:19 PT: "E3 is the best")

E3 is now the production Helm Mail email design, applied to the
engine the same day:

- **Tokens** (`helm-design-tokens.json`): the dark set's `gold`
  now carries the soft gold #ffd68a — the amber #eea43e holds no
  lead role in email (buttons, masthead accents, footer links,
  gold-edged borders all follow the token). New tokens halo1
  #8f7952 / halo2 #514632 / halo3 #29251e (also in the light set
  for role coverage; the light set's own gold is unchanged and
  the set stays parked). Background greys unchanged — bg #06080d,
  card #0c0f16, exactly as Ben picked (his note stands: the greys
  don't look good in email to his eye, and E3 keeps them anyway —
  nothing there was changed).
- **Halo in the shared design layer** (`helm_email_design.py`):
  every primary `reply_button` wears the three rings (6/3/2px,
  radii 20/17/14 around the 11px cell), and `halo_card()` gives
  the status lead ("Fix all of this") card the three rings
  (6/3/2px, radii 22/19/16 around the 13px core, core padding
  7px/9px so the inset stays 18/20). Digests, status, functions,
  handoff and action-loop reports inherit it wherever they carry
  a primary button or the lead card. Mono skin untouched.
- **Sun**: `sun_masthead()` is the SUN-FIX table build, colours
  remapped to the E3 palette — core soft gold #ffd68a, mid ring
  halo1 #8f7952, outer rim halo2 #514632 (the choice: the two
  brightest tints carry the sun's lit zones, graduated bg →
  halo2 → halo1 → core; halo3 stays the halo's outer ring only).
- **Proof**: full suite 506 green including the colour guarantee
  (its dark presence pins now assert the soft gold); standing
  samples re-rendered at the 2× method — renders/
  langswitch-status.png, renders/T1-morning-digest-1702.png
  (canonical engine render of the T1 doc; the old lean hand-build
  predates the lock), and all 8 marketing screens. Pixel census
  on the new renders: zero #eea43e anywhere; halo tints present
  exactly where a lead card or primary button sits.
