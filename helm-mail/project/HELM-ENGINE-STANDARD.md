# The Helm Engine — one standard for everything Helm tells you

Ben's ruling, 2026-12-18: every thing Helm reports — the morning digest,
the evening digest, a status run, the answer to any custom question —
is the SAME engine. Not four formats. One engine, four doors.

## What every connected system hands Helm

Any app, bot, or outside vendor that connects to Helm Mail provides,
for itself, exactly three things — nothing else is needed:

1. **Das Wichtigste** — the single most important thing about this
   system right now. One line. If nothing is important, it says so.
2. **Die Entscheidung** — the decision the owner has to make, stated
   as the question plus the options ("Neu bauen oder warten?
   A: neu bauen, B: warten"). No decision = no entry here.
3. **Die Details** — the short supporting lines: state, numbers,
   what changed. Only real state, never invented.

Plus its state: läuft / braucht Aufmerksamkeit / gestoppt /
noch nicht verbunden (with the one step to connect it).

That is the whole contract. A vendor does not design cards, does not
write summaries, does not decide what Ben sees first. It hands Helm
its most important thing and its decision — Helm does the rest.

## What Helm does with it (the chief-of-staff step)

Helm collects every system's three things, then sorts — always in
this order:

1. **Decisions first.** Anything that needs Ben's decision leads.
2. **Then what's stopped or needs attention.**
3. **Then the most important things** from the running systems.
4. Details last, per system, in the system's own card.

Output shape, every time, no exceptions:

- **Das Wichtigste** — one section on top that carries the whole
  picture (Ben's digest stays lean: max 3 lines).
- **Entscheidungen** — every open decision, with its options,
  answerable by reply.
- **Details** — one card per system: its most important thing on
  top, its decision under it, then its lines.

## The four doors (same engine, different scope)

- **Morgenbericht** — all systems, overnight scope. Scheduled 07:00,
  and a command since 2026-12-18: email "morning digest" /
  "Morgenbericht" any time and Helm sends it on demand, labelled
  on-demand (helm_digest.py; library in DIGEST-AND-INBOX-COMMANDS.md).
- **Abendbericht** — all systems, the day's scope. Scheduled 21:00,
  and a command since 2026-12-18: "evening digest" / "Abendbericht".
  One line naming both ("morning and evening digest") returns both.
- **Status** — all systems right now; "status <app>" or a one-tap
  button (Leuchtfeuer update) = that one system, but with its FULL
  card: most important, decision, details — never a thin version.
- **Jede Frage** — a custom question is a scoped pull from the same
  feed: Helm answers with the most important thing and the decision
  in that scope, then the details.

## Rules that never bend

- Real state only. A system that cannot report renders OFFEN
  (open/unchecked), never a guessed "running".
- Nothing sends without approval; a decision Helm surfaces is a
  question, never an action already taken.
- Quick and to the point, very systematic — the German way:
  Wichtigste zuerst, Entscheidung klar, Details darunter.
- The digests wear the Helm Mail design of record — morning:
  dawn-sun masthead, Helm gold on blue-black, English-led
  German-American, the whole brief (masters-gallery
  06-morning-digest + the digest actually sent 2026-12-17).
  NEVER Ben's K letterhead on a digest, and never all-German.
  Ben's Black Mono letterhead is only for letters Helm writes
  FOR Ben to other people. (Corrected by Ben 2026-12-18 16:18 PT,
  after an on-demand digest went out on the K letterhead, all in
  German — that copy was wrong, and this line replaces the rule
  that caused it.) Other customers: Helm design, or their own
  letterhead when Helm writes for them.

## Where a digest gets its facts (input rule, Ben 2026-12-18 19:03 PT)

Ben caught the 18:44 on-demand Abendbericht covering ONLY Helm Mail
itself — the five inboxes, the Gmail step, Q1–Q5 — and nothing else
from his day: "it was supposed to go through all these different
things; it's doing none of that." He is right, and the cause was the
input, not the shape: the digest jobs read only the System Document,
the practice log, and mail state, so the engine could only ever talk
about mail.

The rule from now on: a digest is built from the whole day's state,
gathered before writing — the day's daily memory file, today's
LOG.md / KEY-FINDINGS.md entries in the active goal workspaces, and
only then Helm Mail's own practice log and mail state for the mail
card. Mail is one system among the rest. Every system with something
real contributes its card; a system with no reading gets one plain
sentence, never invented state and never silent omission. Self-check:
if a brief could have been written from the practice log alone, it
is wrong. This rule is written into the helm-mail-evening-digest job
(ALL-SYSTEMS SCOPE) and the hourly mail check's digest command.

Code of record: `hidden_files/helm-mail-upgrade/helm_status.py`
(system entries carry `top` = most important, `decision` = the
decision, `lines` = details, `needs`/`connect` as before) and
`helm_mail_core.py` morning/evening reports, which follow the same
shape.

## How it reads (Ben, 2026-12-18 — the redesign)

The engine's output copies the apps and the PDFs, because Ben
already approved those and can read them at a glance:

- Plain sentences that say what is going on. Nothing else.
- NO state badges or pills (no LÄUFT / ACHTUNG / OFFEN tags) —
  if a system is stopped or not connected, one plain sentence
  with its name says so.
- NO field labels stamped in front of content (no "Entscheidung:",
  no "Braucht Sie:") — a decision is written as its own plain
  question with its options.
- NO count-speak ("2 Sachen brauchen Sie") — the header's
  most-important block is real sentences, at most three, in the
  engine's sort order.
- Variation by kind, like the apps: a system that needs Ben gets
  the full-width gold-edged card; quiet running systems pair up
  side by side; a not-connected system shows its one connect step.
- Implemented in helm_status.py (render_status / render_text);
  the digest jobs carry the same rule in their instructions.


## REPLY DESIGN — Ben, 2026-12-18 19:50 PT

Every Helm answer is designed, not just the digests. Normal replies,
status answers, and step-by-step action answers (e.g. the connect-Gmail
walk-through) are built as cards — the digest card layout, inline
styles only — in the customer's chosen scheme: light or dark. Ben's
scheme: dark, the Helm app colours (near-black #06080d, soft gold
#ffd68a leading, ink #f6f2ea — the E3 lock below). Status wears the same chosen scheme as
replies. A plain-text twin always rides along; plain-text-ONLY sends
are retired except one-line conversational replies. Wording gets a
clarity pass: plain sentences, one step per card. Letterhead is
per-email opt-in only: Helm asks "do you want letterhead on this
email?" and uses it only on a yes for that email — never by default,
never on a digest. Full spec: ~/workspace/helm-mail-digest-fix-2026-12-18/THEME-SYSTEM.md.

E3 LOCK — Ben, 2026-12-19 06:19 PT ("E3 is the best"): the dark
email design is E3. The amber #eea43e read as orange / Werkbank in
mail clients, so it holds NO lead role in email: the dark token
`gold` now carries the soft gold #ffd68a (buttons, masthead
accents, footer links, gold-edged borders), and the lead card +
every primary button wear the E3 halo — three solid stepped tint
rings (tokens halo3 #29251e outer 6px, halo2 #514632 3px, halo1
#8f7952 2px; no box-shadow/text-shadow/filter, clients strip
those). The morning masthead is HORIZON LINES (Ben's lock, 2026-12-19
06:39 PT): three gold rules over the wordmark — 180×1 hairline,
300×2 halo1, 420×3 soft gold — tables + flat colours only, the
one graphic no client can break; the table-built SUN-FIX sun it
replaced read as broken and is retired. Background greys
unchanged (bg #06080d, card #0c0f16). B (soft gold) and D
(app-match) remain the standing variations (letterhead presets /
other apps). The light set is parked, not developed. The colour
guarantee test (test_helm_color_guarantee.py) pins all of it.


## COCKPIT ON TOP — Ben, 2026-12-18 22:04 PT

Designed emails that report state open with a COCKPIT: a roll-up row of
small summary tiles at the top — one per system or part, name + one-line
state — so the whole picture reads in one glance; the detail cards sit
below it, and nothing appears in the cockpit that is not also in the
detail. Same roll-up pattern as the K cockpit. First build: the status
card (test 4). The pattern is the standing header for Helm's designed
emails wherever a roll-up makes sense.

## THE ACTION LOOP — Ben, 2026-12-19 00:08 PT

Ben's rule, from the T5 review: "If they're not connected, why isn't
it saying to me: okay, just click this button and I'll go and fix
them, and then I'll give you an updated report? ... If I tell it go
do all these things, it goes and does all of them, then it gives me
an updated action report. Shouldn't that be a loop that it does?"

It is now the standing loop for every status/action answer:

1. **The report leads with the fix-it offer.** When a status answer
   shows anything undone, the first action card under the cockpit is
   the lead card — "Fix all of this" — carrying the do-all-actions
   button. The per-item action cards stay below it.
2. **Report → act → updated report.** Ben taps "do all actions";
   Helm runs the whole offered set — everything it can do itself —
   and then sends the UPDATED report on its own, in the same thread,
   with no second ask: a fresh cockpit, fresh action cards,
   completed items shown as done, and what is left reduced to
   exactly Ben's remaining step(s) as the new action cards.
3. **Honest scoping.** Helm's part of connecting an inbox is
   everything except the one settings step only the owner can do —
   adding the forwarding address inside the mailbox's own settings,
   and entering the confirmation code. The updated report never
   claims a step ran that did not: what cannot run unattended shows
   as waiting on Ben's one named step. State in the updated report
   is re-read after the run, never remembered from before it.

Code of record: helm_status.py (the lead card in render_status /
render_text; status_offered_actions derives the offered set from
the systems that earn a card) and helm_digest.py (run_action_loop
over plan_actions: the runner's clear outcome is the only witness —
an unclear or failed run records as not-run, and a 'draft' action
under do-all still stops at the draft, waiting on Ben's yes).

## STATUS IS AN ACTION LIST — Ben, 2026-12-18 22:31 PT (T4 v3)

A status answer is not a report; it is the list of actions. The order
is fixed: (1) the cockpit — at a glance — literally FIRST, the first
element under the title, no most-important block above it (the tiles
carry it; the sentences survive only in the bottom summary); (2) the
ACTION CARDS, one per thing the owner can act on, in action order —
decision, stopped, needs-you, connect, not-connected. A not-connected
inbox's card is titled by its action ("Connect Gmail") and carries
one short line plus the step; the detail shrinks to what the action
needs — no prose paragraphs about being not connected. Working
systems get no card; they are already in the cockpit. The command
buttons sit under the action cards, the German summary stays at the
bottom. A card carrying exactly one system still shows that system's
full card (a scoped status is never a thin version).

## THE GPT HANDOFF — Ben, 2026-12-19 00:16 PT

Ben's rule: a customer with only Helm Mail (no Helm Plus, no
connected systems) gets a Helm that acts through mail only. For
anything beyond mail, Helm does NOT just say "not connected" and
does NOT leave a manual step sitting there. It offers BOTH doors:

1. **The step-by-step for the person** — the one step, in plain
   words, on the action card as today.
2. **A ready HANDOFF BRIEF for another GPT** — "give this to
   another GPT" is one of Helm Mail's main, named moves, used for
   anything beyond mail. The card carrying an owner-only step
   carries the offer with it: say "handoff" and Helm sends the
   brief as a designed card plus ONE copy-ready plain-text block
   the customer pastes to a GPT with screen control (Ben's
   example: Dot).

The brief is self-contained — the GPT needs nothing else: the
job, the exact steps one at a time and in order, what done looks
like, what to report back, and the standing safety rails (one
step at a time and stop-and-report on a mismatch; nothing sent,
bought, booked, paid for or deleted beyond what the steps name —
the one send a brief names is part of the job and the owner's
yes is handing the brief over; test or practice data wherever a
step offers it, never the owner's real data unless the step
names it; no other setting touched; passwords and codes never
saved).

The proof is Helm's, never the GPT's word: the brief says what
done looks like, the GPT reports back what it did, and Helm
checks the result itself when it lands — a connection counts
when the test word arrives, a state counts when the fresh
reading says so.

In the action loop, handing off is a first-class outcome: an
action the owner delegates records as **handed off** (with the
brief sent) — not done (nothing has run yet) and not not-run
(the delegation really happened). It narrows nothing in the
updated report; the item's card keeps its full step until the
work lands and the re-read state says otherwise.

Code of record: helm_digest.py (the handoff section —
handoff_brief / custom_handoff / parse_handoff_command /
answer_handoff_command; the functions registry's "Handoffs for
another GPT" line) and helm_status.py (the handoff offer on
every card carrying a connect step). Exact step lists exist
today for the connect actions — Gmail its own, the other
forwarding inboxes per inbox or grouped; any other action
builds from its registry description, and a caller-described
job goes through custom_handoff. Helm never invents steps for
a job it does not know.
