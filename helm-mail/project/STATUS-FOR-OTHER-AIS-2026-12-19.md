# STATUS FOR OTHER AIs — Helm Mail lane, 2026-12-19 ~07:52 PT

Written on Ben's order so any other AI can pick this lane up and
CHECK it. Plain language, most important first. Every item carries
its status and what would prove it. Nothing here is on GitHub; this
chat never calls GitHub — the main chat runs the one batched pass.

## 1. MAILBOXES — where the live work is stuck

- **Regular Gmail (Ben's own, bkrempp5): forwarding ON.** Verified on
  the Gmail Forwarding settings page itself, 2026-12-19 06:05 PT:
  "Forward a copy of incoming mail to muse-krempp@muse.ai",
  "keep Gmail's copy in the Inbox", saved.
  - OPEN: the HELM-GMAIL-START test word was sent to that inbox at
    06:51 PT. Its landing in the Helm mailbox is NOT yet verified.
    PROOF: search the Helm mailbox (muse-mail) for the
    HELM-GMAIL-START message arriving via the forward. Until it is
    seen there, the engine still reads this inbox as not connected.
- **K Systems (ksystemnotifications@gmail.com): mid-setup, on Ben's
  Mac, waiting on Ben's hands for one step.**
  - The saved password for this account was DEAD (Google rejected it
    twice). Ben changed the password through account recovery,
    ~07:30 PT. The account now signs in.
  - On Ben's MacBook Pro, in his Chrome "Buck" profile, Gmail is
    open as that account and the Forwarding settings page is up with
    the "Add a forwarding address" dialog OPEN.
  - BLOCKER: Muse's Mac controls (computer.control) are
    BLOCKLISTED from typing muse.ai addresses — the fill was refused
    by the platform, not by Google. Do not retry it through another
    tool. BEN types `muse-krempp@muse.ai` into that dialog and
    clicks Next (a passkey prompt, if it appears, is his Touch ID —
    it works on his Mac).
  - THEN: Gmail sends a forwarding confirmation to the Helm mailbox
    (muse-krempp@muse.ai). Muse reads it there and relays the
    confirmation link; then select "Forward a copy of incoming mail
    to muse-krempp@muse.ai" + "keep Gmail's copy in the Inbox" +
    Save Changes on the Forwarding page.
  - PROOF it is done: the Forwarding page shows forwarding enabled
    to muse-krempp@muse.ai, AND the HELM-K-START test word sent from
    that inbox lands in the Helm mailbox.
- **Health Stories (healthstoriesonline@gmail.com): NOT started.**
  The address was only learned today. Same desktop pattern as
  K Systems: Ben's Mac, his Chrome profile, his passkey; Muse does
  the settings clicks; Ben types the forwarding address if the
  blocklist refuses Muse again. Test word: HELM-HS-START.
- **BK Direct Mail: NOT started.** Same pattern when its turn comes.
- **ROUTE RULE (learned today, hard): all remaining mailbox work
  goes through computer.control on Ben's MacBook Pro, driving his
  real Chrome profiles.** The cloud browser CANNOT complete
  passkeys and is retired for sign-in work — it burned an hour today
  on prompts it could never finish. The Mac route works: the K
  Systems passkey completed there via the system passkey sheet +
  Touch ID.

## 2. SEND PATH — replies to Ben

- Helm's replies to Ben run on the always-allowed connector path
  (mail.handoff → mail worker → connector send). No approval cards.
  Ben ordered this 2026-12-19 05:36 PT; the three jobs (hourly,
  morning digest, evening digest) were rewired and read back.
- UNFREEZE RULE: a handoff whose send NEVER EXECUTED is re-driven
  once per hourly run until it lands. A send that executed with an
  uncertain outcome is never resent. Check mail.status before every
  re-drive.
- **OPEN FLAG (from the Stripe lane, chat ceed5541, 07:47 PT):
  five answers were reported still not landing after re-drives —
  the 05:40 status answer, the calendar connect card, both
  booking-held cards, and the Dec 18 21:10 status.** This needs
  checking against the actual mailbox record (muse-mail), thread by
  thread. Do not assume they landed; do not resend blindly — check
  mail.status / the thread first, per the UNFREEZE rule.

## 3. DESIGN — SETTLED, do not reopen without Ben

- **E3 colours LOCKED** (Ben, 06:19 PT, "E3 is the best"). Soft gold
  #ffd68a leads every email surface; halo rings (halo1 #8f7952 /
  halo2 #514632 / halo3 #29251e) on the lead card and primary
  buttons; amber #eea43e holds NO lead role in email — in email
  rendering it reads orange / Werkbank, which is why it was
  retired. Backgrounds unchanged: bg #06080d, card #0c0f16.
- **Horizon-lines masthead LOCKED** (Ben's pick, option 4, 06:39
  PT): three gold rules over the wordmark, tables + flat colours
  only. The logo masthead (option 6) was DECLINED by Ben 06:48 PT —
  "Lines only — keep it simple." NO images in Helm email mastheads.
- **B and D colour families are the standing variations** (Ben,
  06:14 PT) — kept for customer letterhead presets and other
  Helm-family apps. Recorded in design-options/DESIGN-OPTIONS.md.
- **Language switcher: built and PASS** (Ben's verdict 05:40 PT).
  Footer line on every designed email offers the switch commands;
  modes en / de / en-de / de-us / mix-de-en / mix-en-de; per-customer
  mode persists; unknown mode refused, never a silent fallback.
- **Colour guarantee: 506 tests green**, including
  test_helm_color_guarantee.py (token completeness, source sweep —
  any non-token hex in the renderers fails — and pixel proofs across
  surfaces and skins). Any design change must keep this suite green.

## 4. DIGESTS

- All-systems scope is in all three jobs (morning, evening, hourly):
  sources are the day's memory file and the LOG.md / KEY-FINDINGS.md
  of active goal workspaces; a system with no reading gets one plain
  sentence, never silence, never invention.
- T1 morning digest: PASS. T2 evening digest: content/design pass,
  subject/thread rule added (an evening ask inside the morning
  thread goes as its own email when limits permit).
- **Today's 07:00 Morgenbericht landed** (out ~07:06 PT, per the
  Stripe lane). **T10 morning half still to verify**: all-systems
  scope, E3 + horizon-lines design, and size under the ~20 KB cap,
  judged on the landed email — check the mailbox record.
- Known size item: the 21:00 Abendbericht landed at 20,047 bytes,
  ~200 over the ~20 KB cap — trim stands open unless decision 13
  (below) changes the approach.

## 5. LIGHT SCHEME

- The live light-scheme test email LANDED (outbound message
  1531905860009895, "Helm Mail — Status (light test)").
  **Ben's inbox verdict on light is still owed** — he judges it on
  his phone in real Gmail. Do not send a second light test.
- Light tokens exist BY DERIVATION from the dark set (documented in
  helm-design-tokens.json); one derived value (light muted #767676)
  is flagged pending Ben's eye.
- Digests stay DARK-LOCKED by Ben's own rule. The stored
  per-customer light/dark preference is still UNBUILT — live sends
  remain dark until it lands.

## 6. CALENDAR — T11 UNPROVEN

- The Google Calendar connector is NOT connected
  (hatch_gws_cli calendar status → not_connected). The engine counts
  a calendar as connected ONLY when a test event Helm placed is read
  back. Nothing has been placed or read back. T11 = UNPROVEN.
- Ben has the connect link:
  https://agent.meta.ai/connectors/connect/google_calendar
  He also owes one reply line naming his calendar choice and which
  calendar is main.
- Three calendar-flow test answers were built and handed off at
  05:44 PT (connect walk-through card; T11(a) "Studio visit" held —
  calendar not connected; T11(b) "K Systems rollout call" held —
  calendar not connected). The Stripe lane flags the connect card
  and both held cards as NOT landed — see §2, check the record.
- Auto-booking skeleton defaults every sender class to ASK. Ben has
  not ruled on changing that (decision 6).

## 7. CUSTOMER SERVICE

- Both setups are FILED through the engine (see
  CS-SETUP-2026-12-19.md in this folder): K Systems (confirmed facts
  + policies, 23 topics PENDING Ben — above all what K Systems
  sells, prices, payment/deposit terms, quote validity, refund and
  warranty rules, hours/address) and Health Stories (confirmed incl.
  5 FAQs with Ben-approved answers, 2 topics pending).
- CS routing is wired LIVE in the hourly job (paragraph 2e) with the
  three-door rule: answer from confirmed facts only / name the gap
  and ask the owner / complaints-legal-danger = acknowledgement
  only + instant owner ping.
- GO-LIVE waits on the K Systems and Health Stories inboxes
  connecting (§1). Present Ben's pending lists in chat, in small
  pieces — never as a document dump.

## 8. FAMILY

- family-database/ is built from the Mac's own threads (family
  group "❤️ My family", 62 messages; mom's 1:1, 45): Kenneth —
  Dec 12, born 2019; Mikaylah — Dec 19, year unstated; Jane Krempp —
  February, born 1936, day unknown; anniversary — mom's parents,
  Nov 24, married 1966; Christmas gathering Dec 26; Krempp Family
  Bowling Dec 27, Easttown, 4pm EST.
- Mom's older iMessage history — the real birthday archive — is NOT
  on the Mac, so the full birthday set cannot be completed from
  here. Nothing was invented to fill gaps.
- Handle …1991 is probably Ben's mom (posts the birthday notices,
  speaks as a parent) — UNCONFIRMED by Ben. Number→name mapping for
  the other participants still owed.
- FAMILY-FUNCTIONS.md lists 9 handling functions from the real
  patterns; none are wired into the engine yet, and the file says so.

## 9. DECISIONS

- Answered: (1) Plus comparison stays INTERNAL — site keeps Plus as
  waitlist + price only. (2) Customer-service site section HELD
  until live tests pass (the training pack is now built; the hold is
  on publishing, not building). (3) Calendar/family site section
  HELD until T11 lands.
- Open: decisions 4–19 in MORNING-SUMMARY.md (this folder). The one
  most likely to bite: **decision 13 — the functions answer is
  27,152 bytes against the ~20 KB cap**; trim the registry wording
  or accept, Ben has not ruled.
- House rules that bind everything: SI, never AI, in product copy;
  headlines from Ben's own lines (working headline "Your inbox's
  chief of staff", NOT final); nothing sends without Ben's explicit
  approval for that exact content — the standing exception is
  Helm's replies to Ben on the always-allowed path (§2); call Ben's
  mailbox "BK Direct Mail", never its address.

## 10. WEBSITE

- Nothing has been pushed. Marketing copy (SI-corrected), 8
  marketing screens + captions, signup flow and screens are built
  and staged locally in this folder.
- Deploy ONLY on Ben's explicit go, as ONE batched pass through the
  proper lane. CS section gated on live tests; calendar section
  gated on T11; Plus stays waitlist + price only.

## Key files

- This folder: TEST-RESULTS.md, TEST-PLAN.md, BUG-TEST-2026-12-19.md,
  MORNING-SUMMARY.md, CUSTOM-ANSWERS.md, NEW-FUNCTIONS.md,
  HELM-VS-PLUS.md, MARKETING-COPY.md, SIGNUP-FLOW.md,
  COLOR-AUDIT-2026-12-19.md, SUN-FIX.md (superseded by horizon
  lines), CS-SETUP-2026-12-19.md, FAMILY-FUNCTIONS.md,
  THEME-SYSTEM.md; design-options/DESIGN-OPTIONS.md;
  sun-options/SUN-OPTIONS.md; family-database/.
- Engine: ~/workspace/goals/helm-mail-thorough-test-and-helm-plus-comparison/hidden_files/helm-mail-upgrade/
  (helm_digest.py, helm_status.py, helm_email_design.py,
  helm_features.py, helm-design-tokens.json, test files incl.
  test_helm_color_guarantee.py). Suite state: 506 green at the E3
  lock; a later digest-fixes pass the same morning reports 514 —
  re-run before quoting.
