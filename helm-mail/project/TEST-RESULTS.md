# Helm Mail — live test results (Ben's method, 2026-12-18 evening)

Loop run by Muse from 20:49 PT: real emails from Ben's Gmail to the
Helm mailbox, answers judged on what actually landed (mailbox record +
Ben's Gmail), one failure = one fix in the owning file + retest of
that test only. Per Ben's 21:03 PT rule, every test's exact answer
text and a rendered design PNG are surfaced to Ben for his verdict
before the test counts as passed. Renders: renders/ in this folder.

## T1 — "send me a morning digest" (verified from tonight's record, not re-sent)
- Evidence: corrected morning digest reply, sent 17:02 PT (thread
  1530750850125396, message 1530813010119180).
- Sun masthead present; Helm colours (#eea43e on #06080d); no
  letterhead; English-led; action buttons present (connect Gmail /
  run the defaults / update me / do all actions); combined size
  13,753 bytes — under the cap.
- **Verdict: PASS** (content + design), pending Ben's text/design verdict.
- Render: renders/T1-morning-digest-1702.png

## T2 — "send me an evening digest" (verified from tonight's record, not re-sent)
- Evidence: corrected all-systems evening brief, sent 19:40 PT
  (message 1531021050098376).
- No sun; no letterhead; Helm colours; all-systems scope verified in
  the text (Vitruvian, Press, CFO, Werkbank, Beacon, K Cockpit, Silk
  Road, Saints); action buttons present; combined 17,246 bytes.
- **FAIL — subject/thread only:** it went as a reply inside the
  Morgenbericht thread under "Re: Helm Mail — Morgenbericht…", so it
  reads as a morning brief. Content and design pass.
- Fix applied: hourly job DIGESTS paragraph now carries a SUBJECT
  RULE — an evening ask inside the morning thread goes as its own
  new email ("Helm Mail — Abendbericht, <date>") whenever the
  proactive limit permits; in-thread only when the limit blocks,
  with the first line naming it the Abendbericht. Mirrored for
  morning asks. Retest = the next on-demand evening ask.
- Render: renders/T2-evening-digest-1940.png

## T3 — "what can you do"
- Attempt 1: sent 20:49 PT; answer landed 21:02 PT (plain-text
  functions reply). Content PASS — exactly the FUNCTIONS registry,
  only real functions. **FAIL — design:** plain text, no HTML part
  (only the mail service's <p> wrapper); Ben's 19:50 rule requires a
  designed card reply.
- Fixes applied: helm_digest.py gained functions_html() (compact
  designed card renderer, Helm tokens, inline styles; 5,222 B HTML +
  1,240 B text twin; check_reply_style kind="designed" clean; unit
  suite green); hourly job FUNCTIONS paragraph now requires the
  designed reply; library updated to match.
- Ben's text verdict on attempt 1 (21:06 PT): TWEAK — (1) split the
  Status entry into "Status — say 'status'…" and "Mail status — say
  'helm mail status'…"; (2) Drafts line: letterhead ask-first
  wording. Both fixed in the FUNCTIONS registry (source) and
  mirrored in DIGEST-AND-INBOX-COMMANDS.md; suite green.
- Retest (21:09 PT send): the processing run built the DESIGNED
  reply with the tweaked wording and handed it off; the send was
  still in the mail worker's queue at last check.
- Ben's verdict on the design + text (21:25 PT): TWEAK BOTH —
  three more fixes, all applied in the source:
  1. COLOURS/FONT: the masthead "H E L M M A I L" in #eea43e read
     ORANGE and did not match the app. functions_html masthead now
     wears the soft gold #ffd68a (same as the headline), and the
     body/card text sets the token sans stack explicitly (font
     longhand: -apple-system/'SF Pro Text'/…; Georgia for the
     headline only) so no client falls back to serif.
  2. STALE COPY: the render Ben judged had been generated before
     his 21:06 wording tweak landed in the registry — the renderer
     itself was verified single-source (functions_html and
     functions_text both build from the one FUNCTIONS registry;
     no second copy exists). Regenerated render below carries the
     current registry.
  3. LIST TOO SHORT: the FUNCTIONS registry was rebuilt from the
     real parser surface — 10 entries now: morning digest
     (EN + „Morgenbericht“), evening digest (EN + „Abendbericht“),
     both digests, status, helm mail status, status-for-one-app
     (incl. „Leuchtfeuer update“ for Beacon), actions / do all
     actions, drafts (letterhead ask-first), connect-an-inbox
     (the four forwarding inboxes named; iCloud = routing, no
     step), and this list. Suite green; designed pair 11,229
     bytes combined, style gate clean.
- Retest 3: fresh "what can you do" sent 21:28 PT; answer through
  the real path pending. New full text: appendix B (filled when
  it lands). New render: renders/T3-functions-v2.png (renderer
  output; the landed copy gets its own render when it arrives).
- Ben's verdict on the v2 text + design (21:38 PT): BOTH CORRECT —
  then REOPENED the text in the same breath: the 10 entries still
  cover only the email command words; whole built areas are
  missing ("invoices and taking care of family and emails and all
  the different inboxes — isn't there a lot more functionality
  that we have built in?"). He is right.
- Expansion (21:38 PT round): the FUNCTIONS registry was rebuilt
  from the system document, the multi-inbox + business-system
  docs, the first-email library builder and the practice log —
  25 entries in 8 plain-word groups: Your briefs (morning /
  evening / both / pings & the daytime log), Status (full /
  mail-only / per-app incl. Beacon), Actions, Handling your mail
  (nine-bucket sorting, invoices & reminders, requests & quotes,
  customer service, Stripe & payment notices, comments,
  cross-inbox updates, per-inbox rules, calendar & family),
  Drafts & letters (drafts with the letterhead ask, family &
  real-people mail, standard replies), Connections (the five
  inboxes by name), Your library (first-email builder, language
  modes, morning growth + export/delete), This list. The 10
  approved entries keep their wording verbatim. Honesty rule:
  every function that needs a connected inbox says "once an
  inbox is connected" in its line — none is connected yet, and
  the list does not pretend otherwise. functions_html rebuilt
  lean (one table, spacing gaps, font stack inherited from the
  content cell) so the bigger list still fits: designed pair
  19,631 bytes combined, under the ~20 KB cap; check_reply_style
  kind="designed" clean; unit suite 363/363 green. Backup:
  helm_digest.py.bak-2026-12-18-t3expand. New render:
  renders/T3-functions-v3.png. No retest send in this round —
  the expanded text + render go to Ben for his verdict first.
- Ben's feedback on the expanded list (21:48 PT): the functions
  themselves are right, but the MARKETED ones must sit on top,
  bigger and separated — pings (a big thing; he names what matters
  at setup, Helm names its defaults, he adds his own), the morning
  & evening digests, the daytime log, customer service — and the
  CARDS must come back ("I miss our cards"; v3's lean one-table
  build had flattened them). Customer service is its own thing:
  a trained add-on, set up per company (his: K Systems + Health
  Stories), Helm running the email side as chief of staff and
  coordinating the customer's other bots for the other channels.
  Calendar & family needs to be a big one too, and the calendar
  itself heavily tested (→ new T11); connect-an-inbox never
  worked for him and needs a bug test (→ new T12). Pictures of
  every version keep being saved to renders/ for the website.
- V4 rebuild (21:48 round): the registry is now TWO TIERS —
  24 entries. TIER 1, "THE BIG FOUR", on top as big cards in this
  order: (1) Pings — split out of the old combined entry, in
  Ben's setup framing (he names what matters, Helm names its
  defaults — money moving, urgent, due today — he adds his own);
  (2) Morning & evening digests — one headline entry keeping both
  EN/DE word pairs (Morgenbericht / Abendbericht, plus "morning
  and evening digest" for both at once); (3) The daytime log —
  split out on its own; (4) Customer service — moved OUT of
  "Handling your mail" into tier 1 as its own separated card
  (TRAINED ADD-ON label), honestly positioned as the trained
  per-company add-on: Helm does the email side as chief of
  staff and coordinates the connected bots elsewhere. TIER 2
  keeps the v3 groups and wording, except calendar & family is
  promoted to the head of "Handling your mail" and strengthened
  (chief-of-staff calendar line; the not-connected honesty line
  stays). CARDS RESTORED: tier 1 wears the token card padding
  (18px 20px) and 16px radius on the bright surface with a gold
  hairline border and larger type; tier 2 cards are distinct
  again (own darker surface, border, 16px radius) with compact
  padding — the size was won back by setting the font size once
  per card cell instead of wrapping every line in a span.
  Designed pair 19,956 bytes combined (HTML 13,573 + text
  6,383), under the cap; check_reply_style kind="designed"
  clean; unit suite 364/364 green. Backup:
  helm_digest.py.bak-2026-12-18-t3v4. New render:
  renders/T3-functions-v4.png (visually verified: big four
  distinct and separated, CS labelled apart, tier-2 cards real).
  No retest send in this round — v4 text + render go to Ben for
  his verdict first.
- **Verdict: FIXED (×3 rounds) + EXPANDED (21:38 round) +
  REBUILT AS V4 TWO-TIER WITH REAL CARDS (21:48 round), v4
  text + design pending Ben's verdict.**

## Found-and-fixed failure — wrong forwarding address (20:13 PT card)
- The connect-Gmail card sent 20:13 PT told Ben to forward Gmail to
  helm@helm.cool. That address is send-only (no inbox/MX) — the
  confirmation code and HELM-GMAIL-START could never have arrived.
- A corrected card naming muse-krempp@muse.ai went at 20:55 PT.
- Source fix: FIVE_INBOXES connect steps and the connect-gmail
  action text in helm_digest.py now name muse-krempp@muse.ai
  explicitly; the library warning names it as the only forwarding
  target; the hourly job carries a CONNECT-GMAIL ADDRESS RULE.
  T6/T7 are judged against the corrected address.

## T10 — scheduled runs
- Evening half (21:00 PT Abendbericht): **built + verified,
  proactive send blocked by the daily limit, then delivered via
  Ben's chosen in-thread reply route.** The job built the
  all-systems Abendbericht (evening-2100.html/.txt: no sun, no
  letterhead, Helm colours, all-systems scope, action buttons,
  English-led); the proactive send was REFUSED by the daily
  proactive-message limit and no retry was made. Ben decided
  21:13 PT: send it as a reply in his digest thread. Landed
  21:15 PT in the Morgenbericht thread (to his iCloud). Landed
  copy verified: no sun, no letterhead, Helm gold on #06080d,
  all-systems scope (Vitruvian, Press, CFO, Werkbank, Beacon,
  Silk Road, Saints), action buttons present, English-led.
  **Verdict: PASS** on scope/design/content via the chosen route.
  Two flags: (1) combined size of the landed copy is 20,047 bytes
  (built pair 20,169) — marginally over the nominal 20,000-byte
  working cap; the lean builders should trim ~200 bytes of slack
  for future digests. (2) It sits under the thread's
  "Re: Morgenbericht" subject — inherent to the reply route Ben
  chose for tonight; the subject rule fix (T2) governs future
  on-demand asks when the limit permits a new email.
- Renders: renders/T10-evening-2100-built.png (built file),
  renders/T10-evening-2100-landed.png (landed copy)
- Morning half (07:00 PT): pending tomorrow.

## T4 — "status"
- Attempt 1 (21:10 PT, v1 card): **FAIL on text + design** —
  German-led body, the routing inbox listed "not connected"
  against its own text, eight stub systems with placeholder
  steps, the Helm Mail card squeezed to half width, machine-
  speak ("last read 0.0 min ago"). Ben's verdict 22:03 PT:
  fix those and retest.
- v2 rebuild (22:11 PT): English-led with German summary,
  routing inbox shown working, stubs dropped, full-width
  cards, plain-word read ages, COCKPIT added on top (Ben
  22:04 PT) — but the cockpit sat under a "Most important"
  block and the buttons, and every system still got a prose
  detail card.
- Ben's correction 22:31 PT: "At a glance should literally be
  the FIRST thing. Then action cards, one after another.
  Status is about ACTION — here are all the actions, the
  things we could do. I'm not going to read all about the
  not-connected stuff."
- v3 rebuild (22:38 PT, helm_status.py, backup
  helm_status.py.bak-2026-12-18-t4v3): cockpit literally
  first under the title (6 tiles: Helm Mail working, Helm /
  iCloud working, four inboxes not connected); then ACTION
  CARDS only — Connect K-System Notifications, Connect
  Health Stories / Vitruvian, Connect Gmail, Connect BK
  Direct Mail — each titled by its action, one short line
  ("Not connected yet."), then the step. Working systems earn
  no card. No most-important block (folded into the tiles;
  the sentences survive only in the German summary). Buttons
  moved under the cards. Helm Mail probe lines flipped
  English-first ("read just now / gerade eben gelesen").
  Ordering rule written into HELM-ENGINE-STANDARD.md
  ("STATUS IS AN ACTION LIST"). Unit suite 370/370 green
  (layout-encoding tests updated to the v3 rule, incl. a new
  cockpit-first test); check_reply_style designed clean;
  HTML 8,839 B + text 1,658 B. Build:
  hidden_files/status-answer-v3/. Render:
  renders/T4-status-v3.png (visually verified: cockpit
  first, four Connect cards, no working-system cards,
  buttons under cards, German summary last).
- **Verdict: FIXED (v3), text + design pending Ben's
  verdict. Retest send follows his verdict — not sent in
  this round.**

## T5 — "helm mail status" (scoped status, run 2026-12-18 23:32 PT on Ben's "Go")
- Sent: test email from Ben's Gmail to muse-krempp@muse.ai,
  subject "helm mail status", body asking how his inboxes are
  doing — the way a customer would write it. Arrived in the Helm
  mailbox as message 1531322560068225, thread 1531322556734892.
  parse_command reads it as ('status', 'helm-mail').
- ENGINE BUG FOUND + FIXED first: the scoped path silently
  dropped every inbox. SCOPE_GROUPS["helm-mail"] was only
  ("helm-mail", "calendar"), so answer_status_command filtered
  out all five inbox systems (keys "inbox-*") and answered with
  the Helm Mail card alone ("Nothing needs you. Everything is
  running.") — while four inboxes sat unconnected. That is the
  exact failure T5 exists to catch. Fix: the group now carries
  the five inbox keys inbox_connection_systems emits
  (inbox-ksystem, inbox-health-stories, inbox-gmail,
  inbox-bk-direct, inbox-icloud), helm_status.py, backup
  helm_status.py.bak-2026-12-18-t5scope. Full unit suite green
  after the fix (all five test modules OK).
- Answer built by the fixed engine (answer_status_command,
  lang en-de, helm skin): proof scan of the newest 50 mailbox
  messages found NO test word and no forwarded mail — all four
  forwarding inboxes honestly not connected; Helm Mail read
  this run (working); Helm / iCloud working as routing.
  Calendar carries no reading (not connected, no connector),
  so per the T4 rule it stays off the card. Layout = the T4 v3
  rule: AT A GLANCE cockpit literally first (6 tiles), then
  the four Connect action cards (one short line + the step),
  buttons under the cards, German summary at the bottom.
  check_reply_style designed: clean. HTML 8,849 B + text
  1,668 B. Build: hidden_files/status-answer-t5/.
- Send: handed to the mail worker 23:44 PT (handoff
  chat-40a20fbb-fa13-5a33-88a2-68b8a287695f) as an in-thread
  reply carrying the exact built files. LANDING NOT YET
  CONFIRMED: ~24 minutes of polling the mailbox record to
  ~00:08 PT shows the thread still holding only Ben's inbound
  test email — the worker's queue is the bottleneck tonight,
  and the handoff was NOT repeated (an uncertain send is never
  resent). The hourly job remains a second landing route.
  Landed message id: pending.
- Render: renders/T5-helm-mail-status.png (of the built
  answer; visually verified — cockpit first, four Connect
  cards, no working-system cards, German summary last).
- **Verdict: text + design pending Ben's verdict; landing
  verification pending the worker.**

### T5 v2 — the ACTION LOOP (Ben, 2026-12-19 00:08 PT)
- Ben's correction on the v1 card: if inboxes are not connected,
  the card should first say "click this button and I'll go and
  fix them, then I'll give you an updated report" — status starts
  a LOOP: report → do-all → Helm does everything it can → an
  UPDATED report arrives on its own (new cockpit, new action
  cards, done vs still-Ben's-step). Built into the engine the
  same night:
  - LEAD CARD (helm_status.render_status / render_text): when
    anything is actionable and the answer covers more than one
    system, the first action card under the cockpit is "Fix all
    of this" — one line ("Tap Do all actions — Helm does
    everything it can do itself, then sends you an updated
    report.") plus the do-all button itself (the same mailto a
    digest's Do-all button sends: subject "Helm Mail — Aktion",
    body "do all actions"). Per-item cards stay below it. A
    scoped single-app answer keeps its one full card (no lead).
  - THE LOOP (helm_digest.run_action_loop, over plan_actions):
    the caller's runner executes each offered action and reports
    a clear outcome — done / waiting (with the one step that is
    Ben's) / not-run. Anything unclear, failed or step-less
    records as not-run — never a faked run; a 'draft' action
    under do-all still stops at the draft. State for the updated
    report is RE-READ after the run; a waiting connect action
    narrows its inboxes' card to exactly Ben's remaining step
    (helm_status.ACTION_SYSTEM_KEYS / status_offered_actions).
    The follow-up is a full status email dict (sent=False —
    sending it in the same thread, unprompted, is the caller's
    mail step; no second ask is the rule).
  - HONEST SCOPING: Helm's part of connecting an inbox is
    everything except adding the forwarding address inside the
    mailbox's own settings + entering the confirmation code —
    that one step is what a waiting card shrinks to.
  - Standard: "THE ACTION LOOP" section added to
    files/practice/HELM-ENGINE-STANDARD.md; the functions
    registry "Actions" line now says do-all runs the set AND
    Helm reports back with an updated cockpit and action cards.
  - Tests: 10 new (ActionLoopLead in test_helm_status,
    ActionLoop in test_helm_digest — lead ordering, German lead,
    no-lead cases, offered-set derivation, waiting-narrowing,
    done-in-fresh-cockpit, unproven-run refusals, draft rail).
    Full suite green: all five modules OK (status 49, digest
    53, core 236, design + parity OK). Backups:
    helm_status.py.bak-2026-12-19-actionloop,
    helm_digest.py.bak-2026-12-19-actionloop.
- v2 REBUILD (hidden_files/status-answer-t5/, v1 files kept):
  build_status_v2.py re-ran the real path — proof scan of the
  newest 50 messages still finds no test word and no forwarded
  mail, so the state is honestly unchanged (four inboxes not
  connected, Helm Mail + iCloud working). New answer:
  status-v2.html / status-v2.txt, dateline Saturday, December
  19, 2026, 00:12 PT; cockpit first, then the gold "Fix all of
  this" lead card with its Do-all button, then the four Connect
  cards, buttons, German summary. check_reply_style designed:
  clean. HTML 10,070 B + text 1,785 B.
- Render: renders/T5-helm-mail-status-v2.png (visually verified
  — cockpit, lead card with button, four Connect cards, German
  summary last).
- **Verdict: v2 text + design APPROVED by Ben 2026-12-19
  00:13 PT ("Text and design both correct"). Nothing was sent.**

### T5 v2 — the loop WIRED LIVE (2026-12-19, after Ben's approval)
- The gap: run_action_loop existed in the engine (unit-tested
  with fake runners) but the hourly job's ACTIONS handling still
  ran plan_actions alone and only reported what each action did —
  no loop, no updated report. CLOSED: the
  helm-mail-hourly-email-test job's paragraph (3) ACTIONS was
  rewritten (cron.update, read back verified; every other
  paragraph intact, CONNECT-GMAIL ADDRESS RULE preserved
  verbatim). It now instructs, for a single action command AND
  for "do all actions" alike:
  - run the set through helm_digest.run_action_loop(ids,
    execute, systems_after, command=<"status" for a digest's
    buttons / full status card, "helm mail status" for the
    helm-mail card>, dateline, lang "en-de", owner Ben) — never
    plan_actions alone;
  - execute = the REAL per-action executor mapping:
    connect-gmail (ben-step) sends the FIVE_INBOXES Gmail
    walk-through card in the command's thread + watches for
    HELM-GMAIL-START, returns waiting with Ben's one step (add
    muse-krempp@muse.ai under Gmail Settings → Forwarding +
    enter the confirmation code), never "done";
    connect-inboxes (ben-step) same walk-through cards for
    K-System / Health Stories / BK Direct, waiting with Ben's
    step; run-defaults (auto) files the Q1–Q5 defaults as the
    standing answers, done only once filed; look-into-inboxes
    (auto) re-scans the mailbox (find_test_word + forwarded-mail
    check), done with a note of what arrived / did not;
    update-me (auto) done — the follow-up IS the update;
    draft-mode actions produce the draft only (engine rail:
    waiting on Ben's yes on the exact text);
  - NEVER-FAKE: an offered id with no executor in the mapping
    returns {"outcome": "not-run", "note": "no real executor
    wired"} — no invented executors, no claimed runs;
  - systems_after REBUILDS the systems fresh after the run
    (fresh proof scan -> inbox_connection_systems + status
    systems from fresh readings, the T5 build path), never the
    pre-run list;
  - FOLLOW-UP SEND: result["follow_up"] is gated with
    check_reply_style(kind="designed") and sent as a reply IN
    THE SAME THREAD via the mail worker, UNPROMPTED (it carries
    sent=False / needs_approval=False by design); the KNOWN
    LIMIT rule still governs the send itself (blocked -> held +
    noted pending, never resend a succeeded/uncertain send);
    every outcome is logged in PRACTICE-LOG.md.
- Verification: (a) full unit suite green after the wiring —
  all five modules OK (test_helm_digest, test_helm_status,
  test_helm_mail_core, test_helm_email_design,
  test_website_parity); no engine code changed in this step.
  (b) Dry end-to-end rehearsal with a stubbed send path —
  hidden_files/rehearse_action_loop_2026-12-19.py, 18/18
  checks PASS, 0 real sends: Ben's "do all actions" ->
  parse_action_command -> ('actions_all', [connect-gmail,
  connect-inboxes]) with the offered set derived by
  status_offered_actions -> the real executor mapping ran
  (walk-through cards handed to the send stub) -> both connect
  actions recorded waiting on exactly Ben's step -> the
  updated report was built from RE-READ state (a HELM-K-START
  fixture landing mid-run shows K-System working in the fresh
  cockpit, while Gmail honestly stays not-connected and its
  card is narrowed to Ben's step alone, the long walk-through
  gone) -> style gate clean -> follow-up recorded as the last
  send in the same thread. Pass 2 proved the auto actions
  (mailbox re-scan really ran, defaults really filed) and the
  never-fake rule (an action with no executor, and a runner
  that raises, both record not-run).
- T5 v1 LANDING: re-checked 2026-12-19 ~00:15 PT via the
  mailbox record — thread 1531322556734892 still holds ONLY
  Ben's inbound test email (message 1531322560068225,
  has_outbound false). The v1 answer (handed off 23:44 PT)
  has NOT landed; left noted as pending, NOT resent (an
  uncertain send is never resent). The hourly job remains a
  second landing route.

### T5 v3 — the GPT HANDOFF (Ben, 2026-12-19 00:16 PT)
- Ben's rule: a customer with only Helm Mail gets a Helm that
  acts through mail only — so for anything beyond mail, Helm
  offers BOTH the step-by-step AND a ready HANDOFF BRIEF for a
  GPT with screen control (his example: Dot). "Give this to
  another GPT" is now one of Helm Mail's main, named moves.
  Built into the engine the same night:
  - THE GENERATOR (helm_digest.py, new handoff section):
    handoff_brief(action_id, inbox_key=None, lang) turns any
    action Helm cannot execute itself into a self-contained
    brief — THE JOB, THE STEPS (exact, numbered, in order),
    DONE LOOKS LIKE, REPORT BACK, and THE RAILS (Ben's standing
    ones: one step at a time, stop-and-report on a mismatch;
    nothing sent/bought/booked/paid/deleted beyond what the
    steps name — the one named send is part of the job and the
    owner's yes is handing the brief over; test/practice data
    wherever offered, never the owner's real data unless the
    step names it; no other setting touched; codes never
    saved). The proof is Helm's, never the GPT's word: Helm
    confirms a connection when the test word lands.
    Exact step lists: Connect Gmail its own; the other
    forwarding inboxes per inbox (own name, own test word) or
    all three grouped; any other known action builds from its
    registry description; custom_handoff(title, job, steps,
    done, report) covers any caller-described job. Unknown
    action/inbox and empty steps are refused bilingual — Helm
    never invents steps. The brief goes out as a designed card
    (handoff_html, Helm tokens) + ONE copy-ready plain-text
    block (handoff_text) from the same spec, so the twins
    cannot drift. parse_handoff_command / answer_handoff_command
    give it the standard owner-line discipline: "handoff",
    "handoff connect gmail", "write me the handoff", "Übergabe"
    parse; a sentence about a handoff stays mail; a bare
    "handoff" takes the first ben-step action among the
    pending offered ids, else Connect Gmail.
  - THE OFFER ON THE CARD (helm_status.py): every card
    carrying a connect step — a step only the owner can do —
    now carries the handoff offer under the step, EN + DE,
    HTML + text twin: "Or hand it to a GPT with screen
    control: say “handoff” — Helm writes the brief for your
    GPT." No offer on cards without a connect step.
  - THE LOOP (helm_digest.run_action_loop): "handed-off" is
    a first-class outcome — the runner returns it when the
    owner delegated the action with the brief sent. It
    records as handed off, NOT done and NOT not-run, and
    narrows nothing: the updated report keeps the item's
    full step until the work lands and the re-read state
    says otherwise.
  - REGISTRY: "Handoffs for another GPT" added to the
    Actions group in helm_digest.FUNCTIONS (ask: "handoff") —
    one plain line: Helm writes a ready brief for anything
    beyond mail; give it to a GPT with screen control and it
    does the steps; Helm checks the result when it lands.
  - STANDARD: "THE GPT HANDOFF" section added to
    files/practice/HELM-ENGINE-STANDARD.md (mail-only
    boundary, both doors, brief contents + rails, proof is
    Helm's, handed-off as a loop outcome).
  - Tests: 13 new (GptHandoff in test_helm_digest — brief
    block shape, per-inbox test words, grouped brief, German
    brief, generic + custom jobs, refusals, parser, answer
    path, loop handed-off; HandoffOffer in test_helm_status
    — offer present/follows the step, German, scoped card,
    absent without a connect step). Full suite green: digest
    62, status 53, core 236, design + parity OK. Backups:
    helm_digest.py.bak-2026-12-19-handoff,
    helm_status.py.bak-2026-12-19-handoff.
- v3 REBUILD (hidden_files/status-answer-t5/, v1/v2 files
  kept): build_status_v3.py re-ran the real path — proof
  scan of the newest 50 messages still finds no test word
  and no forwarded mail, so the state is honestly unchanged.
  New answer: status-v3.html / status-v3.txt, dateline
  Saturday, December 19, 2026, 00:20 PT; cockpit first, the
  gold "Fix all of this" lead card, then the four Connect
  cards — each now carrying its step PLUS the handoff offer
  line — buttons, German summary. check_reply_style
  designed: clean. HTML 10,766 B + text 2,189 B.
- Render: renders/T5-helm-mail-status-v3.png (visually
  verified — cockpit, lead card, four Connect cards each
  with step + handoff offer, German summary last).
- **Verdict: Ben approved the brief + card 2026-12-19
  00:21 PT ("Brief and card both correct"). Nothing was
  sent.**

### T5 v3 — the handoff WIRED LIVE (2026-12-19, after Ben's approval)
- The hourly job (helm-mail-hourly-email-test) now calls the
  handoff path — before this pass the engine functions
  existed and were unit-tested, but no live mail run would
  ever reach them. Job-text change only (cron.update,
  verified by read-back: the saved body matches the intended
  body byte for byte, and removing the two insertions
  reproduces the previous body exactly — every other
  paragraph intact, the CONNECT-GMAIL ADDRESS RULE verbatim):
  - NEW (2b) HANDOFFS step in the COMMANDS sequence, checked
    after FUNCTIONS and before ACTIONS: when Ben's mail
    parses as a handoff command, the job builds the brief
    with answer_handoff_command(text, pending=<the offered
    set of the card being answered — the same set the run
    log keeps for ACTIONS>, lang=<the card's lang>), gates
    it with check_reply_style(kind="designed"), and sends
    it as a reply IN THE SAME THREAD via the mail worker —
    the brief goes to Ben only, never to the GPT; the KNOWN
    LIMIT rule governs the send (blocked -> held + noted
    pending, never resend a succeeded/uncertain send).
    DELEGATION RECORDING: when the handoff answers a
    status/digest offer and the brief's action is a connect
    action in the offered set, the delegation also runs
    through the loop in (3) and the loop's follow-up (the
    updated report) is gated and sent in the same thread
    unprompted. A handoff ask with no offered set behind it
    is answered with the brief alone (a bare "handoff"
    defaults to Connect Gmail). Every handoff is logged in
    PRACTICE-LOG.md.
  - DELEGATION clause added to the (3) ACTIONS executor
    mapping: when Ben's reply delegates a connect action to
    a GPT (a "handoff" reply against the offer), that
    action's executor returns {"outcome": "handed-off",
    "note": "brief sent — you delegated this one to a GPT;
    Helm confirms the connection itself when its test word
    lands"} — Helm's part in that mode is the brief (built
    and sent by the (2b) step), NOT the walk-through card,
    and never "waiting" or "done"; the updated report
    records it as handed off and the item's card keeps its
    full step until the work lands and the re-read state
    says otherwise.
- Verification: full unit suite green after the wiring
  (393 tests, all five modules OK — unchanged, no engine
  code was touched). Dry end-to-end rehearsal with a
  stubbed send — hidden_files/rehearse_handoff_2026-12-19.py,
  20/20 checks PASS, 0 real sends:
  - Pass 1 (the (2b) path): the status card's offered set
    derives as [connect-gmail, connect-inboxes]; a bare
    "handoff" parses and takes the first ben-step action
    offered (connect-gmail); "handoff connect gmail" names
    the action; a sentence merely mentioning a handoff
    returns None (stays normal mail); the built brief is
    the Connect Gmail brief (HANDOFF FOR ANOTHER GPT,
    HELM-GMAIL-START, muse-krempp@muse.ai), carries
    sent=False / needs_approval=False, passes the designed
    style gate, and is recorded as an in-thread send; a
    bare "handoff" with no offer behind it defaults to
    Connect Gmail.
  - Pass 2 (delegation in a do-all run): "do all actions"
    over the same offered set with connect-gmail delegated
    records connect-gmail as handed-off with the delegation
    note (not done, not not-run, not waiting), sends NO
    walk-through card for it, and runs connect-inboxes
    normally (waiting on Ben's step); the updated report is
    built from re-read state, keeps the Gmail card's FULL
    step (handed-off narrows nothing), still shows Gmail
    honestly not connected, and passes the style gate;
    send order in the one thread: brief first, the three
    inbox walk-through cards, updated report last.

## T6–T9 + B6 bug-test sweep (2026-12-19 02:47–02:56 PT, overnight block B6)

### The headline finding — the outbound leg is stuck, not the engine
- Fresh re-check at 02:50 PT: all eleven answer threads handed off since
  21:03 PT (21:03/21:09/21:28 functions, 21:10/22:10 status, T5, T6, T7,
  T8, T9, 23:33 helm-mail status) still contain exactly ONE message each —
  the inbound ask. No outbound has landed in any of them in 5+ hours.
  The mail-worker queue is the bottleneck; per the standing rule none of
  them was re-handed-off or resent.
- The inbound leg is healthy: the four new B6 test emails below each
  arrived in the Helm mailbox within seconds of sending.

### T6 — "take care of: connect Gmail" (sent 21:22 PT, rapid-fire run)
- Parser bug found + fixed in that run (button LABEL did not parse;
  _ACTION_BY_LABEL + aliases; suite green then, still green now).
- Built answer judged against the settled rules: PASS on content —
  correct forwarding target muse-krempp@muse.ai (never helm@helm.cool),
  HELM-GMAIL-START test word, honest not-connected, style gate clean
  under current code (4,304 B HTML + 1,303 B text).
- STALE on one point: the built card predates the GPT-handoff rule
  (2026-12-19 00:16 PT), so it carries no handoff offer. Status cards
  built by the current engine carry the offer; the standalone
  walk-through text (FIVE_INBOXES connect string) still does not.
  Flagged for B7/the morning pass — not edited this run, because the
  pending handoff must not be duplicated and the fix belongs with the
  design polish pass. Landing: still pending (see headline).

### T7 — "do all actions" (sent 21:22 PT)
- Built answer judged: content PASS for its time (plan_actions report:
  connect-gmail prepared, look-into-inboxes done, run-defaults filed
  Q1–Q5, update-me done; nothing sent, no draft upgraded; style gate
  clean, 3,924 B + 1,688 B).
- STALE by design change: it is a prose report, not the ACTION LOOP.
  Since 00:08 PT a do-all must run through run_action_loop and end
  with an UPDATED status report (fresh cockpit + action cards); the
  hourly job was rewired to do exactly that, so the next do-all is
  judged against the loop, not this card. Landing: still pending.

### T8 — "send me a reply with only text" (sent 21:22 PT)
- Built answer judged: PASS — true plain text, no HTML part at all
  (372 B), check_reply_style kind="text" clean under current code.
  This is the one allowed plain-text-only case: Ben asked for it by
  name. Landing: still pending.

### T9 — landlord draft (sent 21:22 PT)
- Built answer judged: PASS — letterhead question asked FIRST and no
  letterhead applied, draft shown plain, every fact a placeholder
  (landlord name / address+unit / date / contact), no landlord address
  invented, nothing sent to anyone; style gate clean (3,473 B + 1,320 B).
  Landing: still pending.

### T2 retest + edge commands — sent this run (each exactly once)
Sent from Ben's Gmail to the Helm mailbox under the loop's standing
test approvals; all four arrived inbound within seconds (Muse Mail
ids/threads in the run record). Answers are the hourly job's work;
landings are judged when they land — none is claimed passed yet.
- T2 retest — "send me an evening digest" (Gmail 1a28dec228bab91e;
  Helm thread 1531578426709305). Pass line: Abendbericht, NO sun, NO
  letterhead, all-systems scope, action buttons, own Abendbericht
  subject (a reply inside the Morgenbericht thread cannot be sent
  from Gmail — that thread lives in Ben's Apple Mail, not Gmail; the
  subject rule itself is in the hourly job text and was verified by
  read-back when wired).
- Handoff edge — "handoff" (Gmail 1a28dec32906e52d; thread
  1531578556709292). Pass line: the Connect Gmail brief (bare handoff
  with no offered set defaults to it), designed card + copy-ready
  text block, to Ben only.
- Scoped status edge, German — "Leuchtfeuer update" (Gmail
  1a28dec41809128a; thread 1531578613375953). Pass line: Beacon's
  full scoped card, never a thin version.
- German digest command — "Morgenbericht" (Gmail 1a28dec4c4e60ddc;
  thread 1531578683375946). Pass line: on-demand Morgenbericht, sun
  masthead, English-led, whole brief, labelled on-demand.

### Parser sweep (local, real engine, this run)
19 command forms run through parse_digest_command /
parse_functions_command / parse_handoff_command / parse_action_command
/ helm_status.parse_command in the hourly job's order — ALL correct:
evening EN (long + short), Abendbericht, Morgenbericht, both-in-one
DE, was kannst du, what can you do, handoff bare / +connect gmail /
Übergabe, a sentence merely mentioning "handoff" stays normal mail,
the T6 button label, do all actions against the Abendbericht offered
set, status / helm mail status / Leuchtfeuer update / Beacon update,
and T8/T9 correctly parse as no command (direct instructions).
Full unit suite after the sweep: 400 tests, OK. No code fix was
needed this run — the two stale points above are held-answer
staleness, not source bugs.

---

## Appendix A — T3 attempt 1, exact text as landed (21:02 PT)

What Helm can do — ask in plain words, Helm answers:
- Morning digest — say “morning digest”. The whole brief at 07:00 daily — most important first, decisions, handled, drafts — and any time you ask.
- Evening digest — say “evening digest”. The day closed out at 21:00 daily — decisions made, handled, tomorrow's first look — and any time you ask.
- Status — say “helm mail status”. Every connected system on one card, plain sentences, real state only — including which inboxes are really connected and the one step that connects each other one.
- Actions — say “do all actions”. Every digest ends with action buttons. Tap one (or reply with its words) and Helm does that action; 'do all actions' runs the whole offered set.
- Drafts for you — say “draft …”. Helm drafts letters and emails for you — on your letterhead when they are for other people — and never sends one without your yes.
- Connect an inbox — say “connect Gmail first”. Helm walks the one forwarding step per inbox and confirms the inbox by name when its test word lands.
- This list — say “what can you do”. Ask any time — the answer is this registry, in plain words.
Nothing sends to anyone without your yes.

---

## Outbound leg cleared — 2026-12-19 05:22–05:36 PT

Root cause: the handed-off answers died at the mail-worker's
approval step — every worker send is an approval-gated CLI exec;
cards not approved inside their short window timed out (Beacon
03:47 PT is the recorded case) or the worker turns never
reached a send, and the never-re-hand-off rule froze them.
Fix: all 13 pending replies executed once each through the CLI
reply path with the exact approved files (Ben approved each
card); every thread verifies with exactly one outbound, no
duplicates. Message ids are listed in BUG-TEST-2026-12-19.md
(outbound-leg section). Fresh proof: "status" from Ben's Gmail
05:33:35 PT → inbound 1531838800016601 → answer landed
1531841813349633 in ~2 minutes. Not sent, deliberately: the
rejected German-first 21:10 status v1 and a duplicate in-thread
reply for the 22:10 ask (both answered by the 22:15 standalone
status email 1531225790077902).

## Language switcher — built 2026-12-19 05:44 PT (Ben's order 05:30 PT)

- **What:** every designed email ends with the standard language
  switch line (tap offers, mailto subject "Helm Mail — Aktion",
  body = command phrase; the same words work typed). Modes now:
  en, de, en-de (DE+EN, unchanged), de-us, **mix-de-en** (he
  writes German, Helm answers in English only — no German
  summary) and **mix-en-de** (he writes English, Helm answers
  German-led + English summary).
- **Footer text, EN mode:** `Language — reply with one line:
  “auf deutsch wechseln” · “german in english out”`
- **Footer text, DE mode:** `Sprache — antworten Sie mit einer
  Zeile: „switch to english“ · „englisch rein deutsch raus“`
- **Where it renders:** shared design layer (digests + core
  reports), status card (both skins), functions answer, handoff
  HTML. The handoff TEXT block stays pure (it is the paste for
  the GPT). check_reply_style accepts the footer as standard —
  the confirmation emails for all six modes gate clean.
- **Commands:** parse_language_command / answer_language_command
  in helm_digest.py, owner-line discipline (a sentence mentioning
  a switch stays normal mail). Confirmation = one line in the
  NEW mode; the returned mode is stored as the customer's
  language mode (cron step (2c) LANGUAGE, wired + read-back
  verified in helm-mail-hourly-email-test).
- **Tests:** 418 green across the five standing test files
  (400 baseline + 18 new). test_helm_features.py (parallel
  build-out, mid-build) has 37 failures/errors of its own —
  not touched by this change. Functions pair now 27,152 bytes
  vs the ~20 KB cap (build-out registry growth + this footer);
  Ben's trim/accept call still open.
- **Sample:** hidden_files/status-answer-langswitch/ in the goal
  workspace (T5 build path, real readings, gate clean, switch
  line in both twins). Render: renders/langswitch-status.png —
  cockpit first, Fix-all card, connect cards, German summary,
  switch line last under the sign-off. Nothing sent.

## Language switcher — PASS (Ben, 2026-12-19 05:40 PT)
Footer switch line on every designed email (tap links + typed one-line commands), modes en / de / en-de / mix-de-en (German in, English out — Ben's) / mix-en-de, confirmation in the new mode, stored per customer, wired as step (2c) LANGUAGE in the hourly job. Sample: renders/langswitch-status.png. Ben's verdict: "Text and design both correct."


## Build-out of the held pieces — 2026-12-19 (Ben's 05:27 PT order)

Ben's correction: "hold it" meant hold PUBLISHING, never building.
The five held pieces were built in the engine
(hidden_files/helm-mail-upgrade/helm_features.py, new module) with
unit tests against the 2026-12-18 study's mock-ups; nothing was
sent to anyone.

- **Item 1 — CS training pack (N4) + gap learning (N5) + coverage
  (N6): BUILT.** Questionnaire EN+DE (practice files
  files/practice/CS-QUESTIONNAIRE.md), CUSTOMER SERVICE LIBRARY
  block intake (PENDING lines named, contradictions fall back to
  pending and are reported — B10), three-door rule wired to the
  library (M4 door 1 from confirmed facts, M5 half-covered day
  gap, M6/M9/M11 door 3, M10 pending fact never quoted, B4
  customer override gets no number), gap loop (M7/M8 learn-once;
  B7 question-only / bare-yes replies store nothing), coverage
  card. 25 feature tests.
- **Item 2 — Pings catalogue (N1): BUILT.** "my pings" card (M12)
  with the questionnaire card, add/remove by plain sentence
  (M14/M15), per-entry timing, PING LIST block intake, B8
  ping-everything rule held for clarification, never armed
  silently.
- **Item 3 — Quiet hours (N2): BUILT.** Set by reply, breakthrough
  phrases, escalation class always breaks through (B9: plain mail
  held at 23:30, angry mail pings), held pings land first in the
  morning brief, numbered with arrival times. Opt-in only.
- **Item 4 — Calendar (N7/N8): GROUNDWORK BUILT, live proof owed.**
  Connection state model (connected ONLY on a test event read
  back), connect walk-through card (Apple CalDAV + Google
  sign-in), both routes as GPT handoffs, auto-booking skeleton
  (sender classes VIP/known/stranger; modes auto/ask/draft,
  default ask; holds on not-connected / missing fact / clash
  with buffers guarded). **What remains for T11: a real calendar
  connection — Ben's own Apple/Google account steps — then the
  test-event read-back. Nothing else is missing.**
- **Item 5 — Waiting-on watch (N12) + absence cover (N10) +
  manage-this (N11): BUILT.** Watch fed by the five facts,
  overdue surfaces both directions, drop by sentence, staleness
  default = deadline day then daily (named as the default).
  Absence as standing state (EN+DE dates incl. „vom 24. bis 31.
  Dezember"; drafts from confirmed facts only; complaints
  escalate through it). Manage-this: sender proposal from the
  mail, filed only on confirmation; new inboxes get their own
  test word and the same proof rule as the named five.
- **Registry truth:** 25 → 29 entries (27 mail / 2 plus). Pings,
  customer_service and calendar_family lines rewritten to the
  built truth; four new entries (calendar_connect, waiting_on,
  absence_cover, manage_this), all tier "mail".
- **Suite:** 486 tests green — digest 74, status 60, core 236,
  design 40, website parity 8, features 68 (new). Two module bugs
  found and fixed by the tests: a quiet-hours breakthrough phrase
  standing before its verb parsed to nothing, and an absence
  "back on 2 January" after a late-December closure read into the
  wrong year.
- **Size:** the functions pair now measures 27,152 bytes vs the
  ~20,000 working cap (21,103 before this build — already over;
  +~6,000 from the registry truth-telling). NOT trimmed: cutting
  approved wording is Ben's decision 13, still open.
- **Known limits, stated plainly:** library escalation lines
  (e.g. a named VIP) match on the mail's words, so a VIP line
  fires reliably only when the mail itself carries the line's
  words — sender-based VIP matching is not in this build. B7's
  vaguer half-answers ("around 2.6 metres, I think") are not
  machine-decidable; the loop enforces the two decidable forms
  (question-only, bare yes/no). German month names in absence
  drafts render in the system locale, like the rest of the
  engine.

## T11 — Calendar (driven by email, 2026-12-19 05:44–06:00 PT, Ben's order 05:38 PT)

SETUP DONE FIRST: the calendar/CS routing was built in
helm_features.py but not wired into the hourly job. New paragraphs
(2d) CALENDAR and (2e) CUSTOMER SERVICE were added to
helm-mail-hourly-email-test (cron.update, verified by read-back:
all prior paragraphs intact, each new one present once). Ben's
feature library created at hidden_files/feature-library-ben.json.
Per-company CS libraries live at hidden_files/cs-setup-2026-12-19/
(see CS-SETUP-2026-12-19.md for the CS half of this order).

THE FLOW, BY EMAIL (Ben's Gmail → muse-krempp@muse.ai):
- 05:44 PT "Connect my calendar" (inbound 1531856133348201,
  thread 1531856126681535). The 05:44 hourly run parsed it
  (calendar/connect — no other parser fired), built the
  walk-through card with answer_calendar_command (names Google +
  Apple, asks which and which is main, Google route = the
  connector connect page, proof rule stated: test event placed +
  read back), gated check_reply_style(kind="designed") clean,
  handed off in-thread via the mail worker (conversation
  ab04fff8-8cb1-57c7-957e-f74707c5f511). Built pair:
  hidden_files/calendar-answers-0544/connect.html/.txt.
- T11(a) named event: "Studio visit — Helm calendar test",
  2026-12-22 15:00, 60 min (inbound 1531858653347949, thread
  1531858650014616). Parsed fully (who/what/start/minutes);
  booking_decision = HOLD, reason calendar-not-connected; the
  answer says exactly that — nothing booked, no event claimed.
  Gated pair in calendar-answers-0544/studio.html/.txt, handed
  off in-thread (conversation 45ceb760-fc22-5c97-9326-776ed45851bb).
- T11(b) appointment request from a sender: "Appointment
  request — K Systems rollout call", 2026-12-23 10:00, 45 min
  (inbound 1531858740014607, thread 1531858723347942; labelled
  test mail, simulated customer). Parsed fully; booking_decision
  = HOLD, calendar-not-connected; answer to Ben only, nothing
  sent to any customer. Gated pair appt.html/.txt, handed off
  in-thread (conversation bd033d2e-9cbd-5222-9549-ea93fa21db02).
- LANDING: at the last mailbox check (06:00 PT) the three
  replies were handed off but not yet visible as outbound in
  their threads — the mail-worker leg is still turning them
  (the 05:40 status handoff is in the same state). NOT claimed
  landed. The running hourly run's rotation is to verify these
  landings; the UNFREEZE rule re-drives any that never executed.

REAL CALENDAR STATE (verified, not asserted): the Google
Calendar connector is NOT connected — hatch_gws_cli calendar
status returns not_connected with connect_url
https://agent.meta.ai/connectors/connect/google_calendar, and
+agenda fails "connector is not connected". No calendar read or
write is possible until Ben connects. Library state: calendar
main = null, readings = {} — no calendar counts as connected,
and the engine's proof discipline (test event read back) has
not been met for either calendar.

THE ONE CLICK BEN OWES: open
https://agent.meta.ai/connectors/connect/google_calendar,
sign in with the Google account whose calendar Helm should
read, and allow calendar access. That is the whole step. After
it, Helm places the test event itself, reads it back, files the
reading, and confirms the calendar by name — then T11(a)/(b)
re-run against the real calendar. Ben also owes one line with
his calendar choice (Google / Apple / both, and which is main)
in reply to the connect card — the flow is waiting on that
answer; no choice was recorded for him. (Apple route instead:
the handoff's CalDAV steps — app-specific password created by
Ben at appleid.apple.com and entered on his own device only;
Helm never receives or stores it.)

VERDICT: T11 stands UNPROVEN — as the test plan requires until
the event is seen on the real calendar. What is proven today:
the connect flow works end to end by email up to Ben's click;
both booking halves parse and HOLD honestly with the reason
named; nothing was booked or claimed. One gap recorded against
the test plan: T11(b) as written expects auto-booking with no
ask first, but the built skeleton defaults every sender class
to "ask" until Ben rules (morning-summary decision 6, still
open) — even after connection, auto-book needs that ruling.

## Colour guarantee — BUILT (2026-12-19, Ben's order 05:44 PT)
Full write-up: COLOR-AUDIT-2026-12-19.md, "Guarantee" addendum.
Headline findings: (1) the light scheme did not exist — no light
token set, no light renderer anywhere; "light" was approved prose
and an unbuilt gap. (2) The Black Mono skin was a private literal
copy in helm_status, duplicated again as the letter gate's set.
Built: token file now carries all three sets single-sourced (dark
values byte-identical; light set derived role-by-role from Ben's
approved values under his "white background, dark text — the same
cards" definition; ONE new value, light muted #767676, flagged
derived pending Ben's eye on the T13 renders). helm_status gained
the light skin built from tokens; functions_html/handoff_html take
scheme="dark"|"light" and paint from the tokens (dark output
byte-identical); the style gate walks the nested sets, so light
answers pass check_reply_style(kind="designed"). Digests stay
dark-locked per Ben's rule — the test pins them dark.
Permanent proof: test_helm_color_guarantee.py, 20 tests (token
completeness + renderer source sweep + headless-Chromium pixel
sampling of every designed surface in its schemes, ±1/channel).
Light pixel verdict: no deviation in any flat region (table in
the addendum). Suite: 506 tests, all green (was 486).
Renders: renders/T13-status-light.png, T13-functions-light.png,
T13-handoff-light.png, T13-status-mono.png.
Still open (noted in the addendum): stored per-customer light/dark
preference (THEME-SYSTEM GAP 2) — renderers can paint light now,
live sends stay dark until the preference is stored; helm_features
card emails are dark-only (all-token literals, sweep-clean).

## T14 — Always-allowed send path (Ben's order 2026-12-19 05:36 PT)

**Change.** All three mail jobs now route every reply to Ben through
mail.handoff → the mail worker's Muse Mail connector send path
(messages.send), which Ben's durable Allow grants cover (three
durable grants verified live in permissions.list_active). The
card-gated `muse-mail` CLI exec path is expressly forbidden in the
job text. Ben's standing order is written into the jobs: replies to
Ben are always-allowed (Ben, 2026-12-19). UNFREEZE RULE added with
it: a handoff whose send NEVER EXECUTED (card timed out, or the
worker turn never reached a send) is re-driven once per run until
it lands — not a resend; an EXECUTED send with an uncertain outcome
is still never resent; mail.status is checked before every
re-drive; a timed-out card is reported in the run log the same run.
Hourly job: SEND PATH + UNFREEZE paragraphs after KNOWN LIMIT,
governing the (2b)/(3) holds. Morning + evening digest jobs: SEND
PATH + UNFREEZE paragraph after their send paragraphs. All verified
by cron.view read-back; morning/evening byte-exact by diff (hourly
also carries the language lane's (2c) section, landed after — both
changes intact).

**Proof run.** Test command "status" sent from Ben's Gmail
(hatch_gws_cli, no card — Gmail send grant covered it) 05:40 PT →
inbound 1531849140015567, thread 1531849136682234, 05:40:07 PT.
Manual hourly run 39ed657b (05:40:38 PT) built the full status card
from fresh readings, check_reply_style(kind="designed") clean,
saved hidden_files/status-answer-0540/ (status.html 20,772 B,
status.txt 4,921 B), handed off in-thread via mail.handoff (worker
conversation 99a9ef10-129b-57ec-9f32-2f6bea9cf9c6) — the run report
states "with no CLI exec". NO APPROVAL CARD APPEARED:
permissions.list_pending was empty at every check from 05:47 PT on,
and permissions.history shows no request after 13:43:02 UTC (the
handoff went out ~13:44 UTC). The 05:44 scheduled run independently
exercised UNFREEZE correctly: re-drove the never-executed 21:10
status thread exactly once; did NOT re-drive 22:10 (a landed
standalone answer exists); made no duplicate handoff for this
merely-pending answer.

**Open at write time (06:02 PT).** The proof reply had not yet
landed in thread 1531849136682234 — the thread still holds exactly
one inbound. No card is blocking it; the wait is on the mail
worker's completion (a status nudge was handed to conversation
99a9ef10 at ~05:55 PT). Verdict: send-path rewiring PASS (no card
needed, none appeared); landing confirmation PENDING on the worker
— the UNFREEZE rule re-drives on the next hourly run if the worker
reports the send never executed.

## Morning sun fix — built, not yet live (2026-12-19 06:10 PT)
Diagnosis: the dawn sun is three nested <div> half-discs made only of border-radius, stepped by child top margins. The margins collapse through the borderless/paddingless parents, so even in Chromium the discs share one apex (measured apexes CSS 26/28/30 vs intended 10/20/36) and stagger at the bottom (core bottom 61.5 vs horizon 88) — a striped dome floating over the horizon, before any client-specific damage; clients that drop border-radius on divs (Outlook Windows already gets no sun at all) degrade it further. No image/emoji/SVG is involved. Fix: the same sun rebuilt as eight stacked one-row tables, cell widths computed from the three radii in the same token colours — measured exact and symmetric, all discs flush on the horizon, renders in Outlook too. Full record: SUN-FIX.md; renders sun-fix/sun-before-masthead.png and sun-fix/sun-after-masthead.png. Engine and live digest job untouched — lands with Ben's colour pick.

## E3 colour lock — APPLIED to production (2026-12-19 06:19 PT)

Ben picked E3 ("E3 is the best", 06:19 PT) from the design-options
variations. Applied to the engine
(hidden_files/helm-mail-upgrade/) the same morning:

- **Tokens**: dark `gold` #eea43e → #ffd68a (the amber holds no
  lead role in email any more — primary buttons, masthead
  wordmark/sky accents, footer links, gold-edged card borders all
  read the token). New tokens halo1 #8f7952 / halo2 #514632 /
  halo3 #29251e in the dark set (and the light set, for role
  coverage only — its own gold is unchanged, the set stays
  parked). bg #06080d / surface #0c0f16 unchanged, per the pick.
- **Halo**: `helm_email_design` — every primary reply_button wears
  the three solid rings (halo3 6px / halo2 3px / halo1 2px, radii
  20/17/14 around the 11px cell, nested-table construction lifted
  from the approved E3 sample); new `halo_card()` gives the
  status lead ("Fix all of this") card the same rings (radii
  22/19/16, core padding 7px 9px — inset stays 18/20). Helm skin
  only; mono untouched. Digests, status, functions, handoff and
  the action loop's updated report inherit it wherever they carry
  a primary button or the lead card.
- **Sun**: sun_masthead() is the SUN-FIX table build (8 one-row
  tables), colours remapped to E3 — core #ffd68a, mid ring halo1,
  outer rim halo2; MSO hiding removed (renders in Outlook too).
- **Suite: 506 tests, ALL GREEN**, incl. test_helm_color_guarantee
  (token completeness with the halo roles, source sweep, pixel
  proofs in dark/light/mono). Palette pins that asserted the old
  amber's presence now assert the soft gold (guarantee morning/
  evening/status-dark pins; design token-pair tests; status ×2;
  core onboarding/brand ×6; the T1 sample builder's colour
  assert). Smoke check: dark digest + status renders carry
  #eea43e ZERO times and pass check_reply_style.
- **Renders re-done at the 2× method**: renders/
  langswitch-status.png; renders/T1-morning-digest-1702.png
  (canonical engine render of the T1 doc via
  build_corrected_morning.py — the old lean hand-build predates
  the lock and still carries the retired design); all 8
  marketing screens (build + render_screens). Pixel census:
  #eea43e = 0 px on every render; halo tints present exactly
  where a lead card or primary button sits (08-gpt-handoff has
  neither, correctly ring-free).
- Records: DESIGN-OPTIONS.md (E3 LOCKED section), SUN-FIX.md
  (status: landed), HELM-ENGINE-STANDARD.md (REPLY DESIGN colours
  + E3 LOCK paragraph), goal LOG.md. Backups:
  *.bak-2026-12-19-e3lock beside every edited engine/test file.
- **Verdict: PASS** — production now renders E3 everywhere the
  shared design layer reaches. Nothing sent.

## Horizon lines masthead — LOCKED + APPLIED (2026-12-19 06:39 PT)

- Ben's pick from the five sun-options: **option 4, Horizon
  Lines** — "if we're going to do some sort of graphic it needs
  to work every single time." The table sun (SUN-FIX, landed
  with E3 at 06:19) is retired: its stepped arc read as broken.
- **Applied to production** (`helm_email_design.py`, backup
  *.bak-2026-12-19-horizon): `_sun_tables()`/`_SUN_BANDS`
  replaced by `_horizon_lines()` — 180×1 hairline #443520,
  300×2 halo1 #8f7952 (5px below), 420×3 soft gold #ffd68a
  (5px below) — tables + flat token colours only. Wordmark,
  dateline and sky blocks unchanged; the evening masthead stays
  the plain wordmark (no graphic), as before.
- **Byte-faithfulness proven:** the new engine's masthead on
  the T1 doc is byte-identical to the approved sample page's
  masthead (sun-options/html/option-4-horizon-lines.html),
  1,754 bytes end to end.
- **Text twin:** `_DAWN`'s ASCII disc retired with the HTML
  sun — now the same three rules (20/34/48 dashes, centred on
  column 36, growing downward like the HTML lines).
- **Pins updated at the source:** design test's masthead test
  now asserts the three lines in the HTML twin + the 48-dash
  rule (and disc absence) in the text twin; colour-guarantee
  morning comment updated (soft gold now sourced by the horizon
  line, button, headline); the T1 builder's and the marketing
  builder's sun asserts now pin the 420×3 gold line (and its
  absence from the evening screen).
- **Suite: 506 tests, ALL GREEN**, incl.
  test_helm_color_guarantee (morning digest pixel proof passes
  on the lines: soft gold + hairline present, all fills exact).
- **Renders re-done at the 2× method:** renders/
  T1-morning-digest-1702.png (canonical build; head band
  visually verified — three rules over the wordmark, longest
  soft-gold run 840px = the 420 rule at 2×) and marketing
  screen 03-morning-digest.png + its HTML twin (all 8 screens
  rebuilt/re-rendered; only 03 changed).
- Records: SUN-OPTIONS.md (option 4 = LOCKED), SUN-FIX.md
  (status: superseded), HELM-ENGINE-STANDARD.md (E3 LOCK
  paragraph), goal LOG.md.
- **Verdict: PASS** — the morning masthead is now three rules
  no client can break. Nothing sent.
