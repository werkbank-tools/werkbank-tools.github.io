# LOG — Helm Mail thorough test and Helm Plus comparison

## 2026-12-19
- 07:52 PT LANE STATUS WRITTEN FOR OTHER AIs (Ben's order): complete current state in ~/workspace/helm-mail-digest-fix-2026-12-18/STATUS-FOR-OTHER-AIS-2026-12-19.md, with matching entries in the lane LOG.md + KEY-FINDINGS.md. State in brief: DESIGN SETTLED — E3 colours locked (soft gold leads, halo rings, amber out of email lead roles), horizon-lines masthead locked, logo masthead declined by Ben (no images in Helm email), language switcher PASS, colour guarantee 506 green; B/D stand as variations. MAILBOXES — Regular Gmail forwarding ON (settings page verified 06:05 PT), HELM-GMAIL-START sent 06:51 PT, landing in the Helm mailbox NOT yet verified; K Systems: saved password was dead, Ben changed it via recovery ~07:30 PT, account signs in, Forwarding page + Add-address dialog open on Ben's Mac (Chrome "Buck" profile) — Muse's Mac controls are BLOCKLISTED from typing muse.ai addresses, so Ben types muse-krempp@muse.ai + Next (Touch ID passkey if asked), then Muse relays the confirmation from the Helm mailbox, then Forward-a-copy + keep-copy + Save; Health Stories (healthstoriesonline@gmail.com, learned today) and BK Direct NOT started. ROUTE: computer.control on Ben's MacBook Pro drives his real Chrome profiles and completes passkeys — the route for all remaining mailbox work; cloud browser retired for sign-ins (cannot do passkeys). SEND PATH — always-allowed connector path + UNFREEZE in force; OPEN FLAG from the Stripe lane (ceed5541, 07:47 PT): five answers reported not landed after re-drives (05:40 status, calendar connect card, both booking-held cards, Dec 18 21:10 status) — check the mailbox record, do not assume. DIGESTS — today's 07:00 Morgenbericht landed (~07:06 PT); T10 morning verification (scope/design/size) still owed. LIGHT — test email landed (outbound 1531905860009895); Ben's verdict owed; preference storage unbuilt; digests dark-locked. CALENDAR T11 UNPROVEN — connector not connected, Ben has the link + owes choice/main line; the three 05:44 calendar answers are among the flagged unlanded. CS — both setups filed (23 K Systems topics + 2 Health Stories pending Ben), routing live (hourly ¶2e), go-live waits on inbox connections. FAMILY — database built; mom's older archive not on the Mac; …1991 = mom unconfirmed. DECISIONS 1–3 answered; 4–19 open (decision 13: functions answer 27,152 B vs ~20 KB cap). WEBSITE — staged, nothing pushed; deploy only on Ben's explicit go, one batched pass. Nothing sent. No GitHub.
- ~07:30 PT FIVE DIGEST DEFECTS FIXED IN CANONICAL CODE (Ben 07:23 PT: the digest reports felt like relay notices, no visible improvement — he ordered the improvement work back into this chat; defects read off today's digest, hidden_files/digest-2026-12-19-morning/): (1) TEXT-TWIN DAWN GARBLED — helm_email_design._DAWN was the horizon rules' width ratios as three bare dash lines (20/34/48); replaced with a small ASCII sunrise (rays / .–~~~~~~~–. arc / ~~~~ horizon, centred col 35); the pre-existing masthead test that pinned "-"*48 was updated to pin the sunrise (it had encoded the defect). (2) GERMAN SUMMARY SIE→DU FOR BEN — new helm_digest.owner_summary_de() (closed Sie→du set: Ihr Wort→dein Wort, Ihre Entscheidung→deine Entscheidung, Ihnen→dir) + check_owner_summary_de() gate; customer-facing German keeps Sie everywhere else. (3) ACTION LINES STUTTER — text twin printed "label: body" ("Take care of: connect Gmail first: take care of the inbox connections"); new helm_digest.digest_actions_text() prints the label once (labels are parseable commands). (4) Q1–Q5 RE-ASKED VERBATIM EVERY DIGEST — new helm_digest.library_question_lines(): defaults running + nothing changed → ONE line "Running: draft-first, instant pings, no quiet hours, hold at night, $ pricing — reply to change any"; full questions only for unset defaults or when Ben asks. Rule written into files/practice/DIGEST-AND-INBOX-COMMANDS.md ("Digest text rules") and into BOTH digest cron bodies (helm-mail-morning-digest, helm-mail-evening-digest; verified in the saved definitions). (5) Today's build_lean.py rebuilt on the canonical helpers and regenerated: sunrise masthead, Q-block = 1 line, actions label-once, summary in du; style gate clean, combined 17,248 B < ~20 KB cap. FULL SUITE 514 GREEN (color-guarantee 20, digest 79 incl. 5 new, design 43 incl. 3 new + 1 updated, features 68, core 236, status 60, parity 8). Backups *.bak-2026-12-19-digestfixes. Nothing sent. No GitHub.
- ~06:39 PT HORIZON LINES MASTHEAD LOCKED + APPLIED (Ben's pick from the five sun-options: "4 — Horizon lines"; his rule: a graphic must work every single time, in every client, or it goes). The table-built SUN-FIX sun landed with E3 at 06:19 was retired the same morning — its stepped arc read as broken to Ben's eye. Engine (helm_email_design.py, backup *.bak-2026-12-19-horizon): _sun_tables()/_SUN_BANDS replaced by _horizon_lines() — three gold rules over the wordmark, 180×1 hairline #443520 / 300×2 halo1 #8f7952 / 420×3 soft gold #ffd68a, each lower rule 5px below the one above; tables + flat token colours only. Byte-faithfulness proven: the new engine's masthead on the T1 doc is byte-identical to the approved sample page's masthead (sun-options/html/option-4-horizon-lines.html, 1,754 bytes). Wordmark/dateline/sky unchanged; evening masthead stays the plain wordmark. Text twin _DAWN: ASCII disc retired, now the same three rules (20/34/48 dashes, centred, growing downward). Pins updated at the source: design masthead test asserts the lines in both twins (+ disc absence), colour-guarantee morning comment (soft gold sourced by the horizon line/button/headline), T1 builder + marketing builder sun asserts now pin the 420×3 gold line and its absence from the evening screen. FULL SUITE 506 GREEN incl. test_helm_color_guarantee. Renders at the 2× method: renders/T1-morning-digest-1702.png (head band visually verified; longest soft-gold run 840px = the 420 rule) and marketing-screens/03-morning-digest.png + HTML twin (all 8 rebuilt; only 03 changed). Records: SUN-OPTIONS.md (option 4 = LOCKED), SUN-FIX.md (status: superseded), TEST-RESULTS.md (horizon-lines section), HELM-ENGINE-STANDARD.md (E3 LOCK paragraph). The other four masthead options stay on file in sun-options/. Nothing sent. No GitHub.
- ~06:20 PT E3 LOCKED INTO PRODUCTION (Ben's pick 2026-12-19 06:19 PT: "E3 is the best"): the dark email design is now E3 — soft-gold-led with the widest halo. Tokens (helm-design-tokens.json): dark `gold` #eea43e → #ffd68a (amber holds NO lead role in email any more: primary buttons, masthead accents, footer links, gold-edged borders all read the token); halo1 #8f7952 / halo2 #514632 / halo3 #29251e added to the dark set (and the light set for role coverage only — its own gold unchanged, set stays parked); bg #06080d / card #0c0f16 unchanged (Ben's note that the greys don't look good in email is recorded, not acted on — E3 as picked keeps them). Design layer (helm_email_design.py): new halo_card() + every primary reply_button wears the three solid rings from the approved E3 sample (outer 6px, then 3px, 2px; button radii 20/17/14 around the 11px cell, lead-card radii 22/19/16 with core padding 7px 9px so the inset stays 18/20); status lead card ("Fix all of this") halo-wrapped in the helm skin only, mono untouched; digests, functions, handoff and action-loop reports inherit via the shared button. SUN: sun_masthead() is the SUN-FIX table build (8 one-row tables) remapped to E3 — core soft gold, mid ring halo1, outer rim halo2 (choice logged: the two brightest tints carry the sun's lit zones; halo3 stays the halo's outer ring); MSO hiding gone, renders in Outlook. FULL SUITE 506 GREEN incl. test_helm_color_guarantee (its dark presence pins now assert #ffd68a; light designed replies keep emitting #eea43e legitimately — the helm_digest allow-set keeps it, deliberately); old-palette presence pins updated in test_helm_email_design/status/core + the T1 sample builder (all backed up *.bak-2026-12-19-e3lock). Renders re-done at the 2× method: renders/langswitch-status.png, renders/T1-morning-digest-1702.png (canonical engine render of the T1 doc — the old lean hand-build predates the lock), all 8 marketing screens; pixel census: #eea43e = 0 px everywhere, halo tints exactly where a lead card/primary button sits. Records: DESIGN-OPTIONS.md (E3 = LOCKED), TEST-RESULTS.md (E3 section), SUN-FIX.md (status landed), HELM-ENGINE-STANDARD.md (REPLY DESIGN colours + E3 LOCK paragraph). B and D stand as the standing variations (letterhead presets / other apps). Nothing sent. No GitHub.
- ~06:05 PT CALENDAR-BY-EMAIL DRIVE (T11) + CS SETUP FOR K SYSTEMS AND HEALTH STORIES (Ben's order 2026-12-19 05:38 PT): (1) WIRING — the build-out's helm_features routing was not in the hourly job; added (2d) CALENDAR (parse_calendar_command / answer_calendar_command / calendar_handoff / parse_booking_request / booking_decision; Ben's feature library at hidden_files/feature-library-ben.json) and (2e) CUSTOMER SERVICE (cs block intake / commands / three-door cs_answer against per-company libraries) to helm-mail-hourly-email-test via cron.update, verified by read-back with every prior paragraph intact. (2) T11 DRIVEN BY EMAIL: "connect my calendar" from Ben's Gmail (inbound 1531856133348201) → the 05:44 hourly run built the walk-through card (Google + Apple, which-is-main ask, proof rule: test event read back), gated clean, handed off in-thread via the mail worker; T11(a) named event (Studio visit, 2026-12-22 15:00, 60 min) and T11(b) sender appointment request (K Systems rollout call, 2026-12-23 10:00, 45 min) both parsed fully and answered HOLD / calendar-not-connected — nothing booked, nothing claimed; built pairs in hidden_files/calendar-answers-0544/. Landing of the three replies was NOT yet visible in the mailbox record at 06:00 PT (mail-worker leg still turning; UNFREEZE re-drive covers any that never executed) — not claimed landed. REAL CALENDAR STATE VERIFIED: Google Calendar connector NOT connected (status + connect_url checked; +agenda fails), library calendar main=null, readings={} → T11 stands UNPROVEN per its own rule. THE ONE CLICK BEN OWES: https://agent.meta.ai/connectors/connect/google_calendar — open it, sign in with the Google account whose calendar Helm should read, allow calendar access; plus one reply line naming his calendar choice + main. After the click Helm places the test event itself and reads it back. Gap recorded: T11(b) expects auto-book/no-ask, skeleton defaults every class to "ask" (Ben's decision 6 still open). Full record: TEST-RESULTS.md "T11 — Calendar" section. (3) CS SETUP: both companies' CUSTOMER SERVICE LIBRARY blocks built from Ben's real material (practice library §5/§6, Ben-approved Health Stories site wording) and filed through cs_intake — K Systems: 5 confirmed fact/policy lines + 4 escalation + voice (Sie, draft-mode acks, no same-day answer promise), 23 topics PENDING; Health Stories: 17 confirmed lines incl. 5 FAQs with approved answers, 2 pending. Libraries + blocks + intake emails in hidden_files/cs-setup-2026-12-19/; four engine smoke tests pass (door 2 pending-fact, door 1 covered, door 2 + gap on a personal health question with ack-only to the customer, door 3 refund escalation). UNCONFIRMED lists for Ben (K Systems offer/prices/terms/refund/warranty/hours/customer list; Health Stories story-about standing reply + moderation + HS-02/HS-05 words) in ~/workspace/helm-mail-digest-fix-2026-12-18/CS-SETUP-2026-12-19.md, including a parser nit: section headers carrying words ("A. My business") file as confirmed facts — Ben's blocks use bare letters, a customer's GPT block would not. Sections go live when each inbox's test word lands. Nothing sent to anyone but Ben's three test mails. No GitHub.
- ~06:00 PT HELD PIECES BUILT OUT (Ben's direct order 2026-12-19 05:27 PT: "hold it" meant hold PUBLISHING, never building): new engine module helm_features.py in hidden_files/helm-mail-upgrade/ + test_helm_features.py (68 tests; FULL SUITE 486 GREEN — digest 74, status 60, core 236, design 40, parity 8, features 68). Built: (1) CS training pack N4 — questionnaire EN+DE (also as practice files files/practice/CS-QUESTIONNAIRE.md + PING-QUESTIONNAIRE.md), CUSTOMER SERVICE LIBRARY block intake (PENDING named, contradictions → pending + reported, B10), three-door rule wired to the library (M4/M5/M6/M9/M10/M11 fixtures pass, B4 override gets no number), gap learning N5 (learn-once, B7 question-only/bare-yes store nothing), coverage answer N6. (2) Pings catalogue N1 — "my pings" card + questionnaire card, add/remove by sentence, per-entry timing, PING LIST intake, B8 everything-rule held for clarification. (3) Quiet hours N2 — set by reply, breakthrough phrases, escalations always break through (B9 fixtures), held pings first in the morning brief. (4) Calendar N7/N8 GROUNDWORK — connection state model (connected ONLY on a test event read back), connect walk-through card (Apple CalDAV + Google sign-in) + both as GPT handoffs, auto-booking skeleton (sender classes VIP/known/stranger, modes auto/ask/draft, DEFAULT ASK; holds on not-connected/missing-fact/clash, buffers guarded). LIVE PROOF T11 STILL OWED — needs a real calendar connection, i.e. Ben's own account steps; everything not needing the live connection is built. (5) Waiting-on watch N12 (five-facts feed, both directions, drop by sentence, staleness default = deadline day then daily, named), absence cover N10 (standing state, EN+DE dates, drafts from confirmed facts only, complaints escalate through), manage-this N11 (sender proposal filed only on confirmation; new inboxes get own test word + same proof rule). Registry 25 → 29 entries (27 mail / 2 plus, all four new entries tier "mail"); pings / customer_service / calendar_family lines rewritten to the built truth. Docs updated: CUSTOM-ANSWERS.md (entries 1, 4, 10 + new entries 26–29 + counts), NEW-FUNCTIONS.md (build-status block + table), HELM-VS-PLUS.md (29 / 27+2), TEST-RESULTS.md (build-out section). Two module bugs caught by the new tests and fixed: quiet-hours breakthrough phrase before its verb parsed to nothing; absence "back 2 January" after a late-Dec closure read into the wrong year. Functions pair now 27,152 B vs ~20 KB cap (was 21,103, already over; +~6,000 registry growth) — NOT trimmed, Ben's decision 13 stands open. Known limits recorded in TEST-RESULTS.md (VIP escalation lines match on mail words, not sender; B7 vague half-answers not machine-decidable). NOTHING SENT to anyone. No GitHub.
- 05:44 PT LANGUAGE SWITCHER BUILT (Ben's order 2026-12-19 05:30 PT): every designed email Helm sends now ends with the standard language switch line — two tap offers (mailto, subject "Helm Mail — Aktion", body = the command phrase, the digest buttons' mechanics) plus the same words typed as a reply. EN footer text: `Language — reply with one line: “auf deutsch wechseln” · “german in english out”`; DE: `Sprache — antworten Sie mit einer Zeile: „switch to english“ · „englisch rein deutsch raus“`. Mode set extended in helm_email_design.py (LANG_MODES + check_mode/mode_output_lang/mode_input_lang/lang_switch_offers/lang_switch_footer_html/lang_switch_footer_text): en, de, en-de (DE+EN unchanged), de-us, plus the two MIXED modes — mix-de-en (Ben writes German, Helm answers in English ONLY, no German summary) and mix-en-de (Ben writes English, Helm answers German-led + English summary, en-de's mirror). Footer rendered by the shared layer: design.render/render_text (digests + all core reports), helm_status (both skins; mono keeps its own colours), functions_html/functions_text, handoff HTML (the handoff TEXT stays the pure paste block by design). helm_digest.py: parse_language_command / answer_language_command / language_switch_email — owner-line discipline like the other parsers (a sentence mentioning a switch stays normal mail; quoted/signature lines never count), confirmation is one line in the NEW mode (paired modes also carry the other language's summary line), returns the mode for the caller to store as the customer's language mode. Registry language_modes entry now names the footer switcher + mixed modes honestly. Wired into the helm-mail-hourly-email-test cron as step (2c) LANGUAGE between HANDOFFS and ACTIONS (verified by read-back; everything else preserved). Tests: 418 green across the five standing test files (400 baseline + 18 new: design modes/footer, status mixes, digest parse/confirm/gate). NOTE: test_helm_features.py (the parallel build-out agent's file, landed mid-build during this work) currently shows 37 failures/errors internal to that build — untouched by this change; the functions pair now measures 27,152 bytes vs the ~20 KB cap (build-out registry additions + this footer), still awaiting Ben's trim/accept call. Sample: hidden_files/status-answer-langswitch/ (real readings, style gate clean, switch line in both twins); render: ~/workspace/helm-mail-digest-fix-2026-12-18/renders/langswitch-status.png. Nothing sent to anyone.
- 05:29 PT COPY RULE FIX (Ben's correction): Werkbank/Helm never calls the product "AI" — the house term is SI ("Helm Mail, your SI chief of staff" / „Ihr SI-Stabschef"; the live site says "endpoints for SI agents", "give it to any SI you like"), and headlines are Ben's own lines ("Helm Mail — your German chief of staff for your inbox." / "Your inbox's chief of staff."). The overnight MARKETING-COPY.md had invented "the AI chief of staff for your inboxes" — fixed: hero headline replaced with Ben's line, German hero now „Ihr SI-Stabschef", and the SI-never-AI rule written into the file's header rules. Swept the other customer-facing overnight texts (marketing-screens + signup-screens HTML twins and CAPTIONS, SIGNUP-FLOW.md message texts, HELM-VS-PLUS.md comparison): no other "AI" as product descriptor found, so no PNG needed re-rendering (hero screen visually verified clean). "AI" legitimately remains only in OVERNIGHT-2026-12-19.md's B4 line, which quotes Ben's own brief wording ("the AI I was looking for") in an internal checklist — a quote, not product copy. Noted as resolved in MORNING-SUMMARY.md's decision area.
- 04:17 PT Overnight flush-out loop, block B9 done — LOOP COMPLETE: MORNING-SUMMARY.md in ~/workspace/helm-mail-digest-fix-2026-12-18/ — what's done (B1–B8: custom-answers catalogue for all 25 functions, 12 new-function candidates, Helm vs Plus split + registry tier, publish-ready marketing copy EN+DE, 8 marketing screens, B6 bug-test sweep, design polish with 6 source fixes, sign-up flow + 5 signup screens), a morning read order for Ben's manual pass, what still needs landing judgement (the stuck outbound leg — 11 handed-off answers + 4 B6 sends unlanded at last check, nothing resent; T11 calendar proof and T12 connect test still owed and named as owed in the copy), and all 19 decision points from B1–B8 rolled up in four groups (publishing, product rules, build order & sizing, sign-up flow shape). B9 ran early because B1–B8 were done, per its own wording; no new work after this block; the job's disable is due at/after 08:00 PT per the stop rule.
- 03:51 PT Overnight flush-out loop, block B8 done: SIGNUP-FLOW.md in ~/workspace/helm-mail-digest-fix-2026-12-18/ — the sign-up/intro flow Ben described, written message by message with the exact Helm text at each step: pings first (customer names what matters most, Helm names its defaults, customer adds), then inboxes (one forwarding step, test-word proof, handoff door), library in two short parts in one email (word-for-word, next-morning show-back, GPT handoff door, calendar honesty line), letterhead (per-email ask-first stands), light/dark last (digests keep the fixed Helm design; the closing summary arrives in the chosen scheme as proof). Confirm-and-carry-on keeps it to five customer replies and six Helm emails; stop/skip/later work at every step. Honest table inside: the ordered sequence, the stored light/dark preference, per-customer letterhead sets and the automatic sign-up trigger are planned — the pieces they ride on are built. Five signup screens rendered from the real renderer in signup-screens/ (Steps 1, 2, 3, 5 + closing; Step 4 is text-only in the file), visually verified. Five open points for Ben's morning pass (step size, light/dark position, reminder rule, skip wording, customer service outside the intro). B1–B8 are now all done; next block is B9, the morning summary.
- 03:20 PT Overnight flush-out loop, block B7 done: design polish pass in ~/workspace/helm-mail-digest-fix-2026-12-18/DESIGN-POLISH.md. All customer-facing renderers audited against the Helm tokens + canonical digest renderer; six fixes at the source (suite 400 green): status font stack completed to the token stack, status card padding aligned to the token 18px 20px, mono-skin buttons raised to the canonical tap target, status head meta hardening, handoff card padding aligned, and the B6 flag closed (inbox walk-through strings now carry the GPT handoff offer; status dedupes it to exactly one per card). Ben-approved compact designs and the 600/640px column split deliberately left alone (widths flagged for Ben). Morning finding: the functions answer pair is 21,103 bytes vs the ~20 KB cap — already over before this pass; nothing trimmed without Ben's call. All 8 marketing screens rebuilt and re-rendered; fresh T3/T5 renders added beside the historical ones. Next block: B8 sign-up/intro flow.
- 02:56 PT Overnight flush-out loop, block B6 done: bug-test sweep in ~/workspace/helm-mail-digest-fix-2026-12-18/TEST-RESULTS.md. Headline finding: Helm's outbound leg is stuck — all 11 answer threads handed off since 21:03 PT are still inbound-only at a fresh re-check (mail-worker queue; nothing resent). Built T6–T9 answers judged under current code: T8 text-only and T9 landlord draft pass outright; T6 passes on content but its held card predates the GPT-handoff offer; T7 is stale against the new action loop. Four new test emails sent once from Ben's Gmail and arrived in seconds: T2 evening-digest retest, bare "handoff", "Leuchtfeuer update", „Morgenbericht“ — their answers are the hourly job's and get judged when they land. Parser sweep 19/19 correct (English + German, handoff discipline, scoped statuses); full suite 400 green; no source fix needed. Next block: B7 design polish.
- 02:23 PT Overnight flush-out loop, block B5 done: marketing screens built in ~/workspace/helm-mail-digest-fix-2026-12-18/marketing-screens/ — 8 website-ready PNGs, all from the real renderers (status renderer for the hero cockpit, the canonical digest renderer for pings setup / morning digest with sun / evening digest / daytime log / customer service, run_action_loop's own updated report for the loop screen, the handoff renderer for the GPT handoff), viewport 700, full page, Helm tokens, no white backgrounds. Sample content is a fictional customer (Anna Meyer, heating & plumbing firm) so no real mail, systems, addresses or numbers appear; CAPTIONS.md carries one caption per screen plus the honesty notes (pings/CS questionnaires planned, calendar T11 still owed, live Connect-Gmail brief kept off the site because it names Ben's mailbox). All 8 visually verified; two fixes on the pass (morning screen dropped the Ben-specific "inbox problem" button, daytime log's empty-hour card replaced with a real light hour). Next block: B6 bug-test sweep.
- 01:49 PT Overnight flush-out loop, block B4 done: MARKETING-COPY.md in ~/workspace/helm-mail-digest-fix-2026-12-18/ — publish-ready EN website copy (hero built on Ben's line: take care of all my inboxes, ping me on what matters, do my replies; the Big Four; inboxes/replies; status/actions/handoff; library; calendar & family; $10 founding + 14-day no-card trial; Helm Plus carried as $79 waitlist-only with no description, per the standing site rule) plus DE lines for hero/Big Four/inboxes/closing. Built-vs-planned claims audit inside the file; the two not-yet-live pieces (CS training questionnaire, calendar live proof T11) flagged with publish/hold options for Ben, plus a do-not-use claims list. Next block: B5 marketing screens.
- 00:24 PT Overnight flush-out loop, block B1 done: CUSTOM-ANSWERS.md in ~/workspace/helm-mail-digest-fix-2026-12-18/ — all 25 registry functions flushed out (what the customer can customise, the exact setup questions, a worked example, what stays fixed). Honest labels: pings + customer-service questionnaires and the calendar connection are planned, not built. Three open points for Ben at the end of the file.
- 00:50 PT Overnight flush-out loop, block B2 done: NEW-FUNCTIONS.md in ~/workspace/helm-mail-digest-fix-2026-12-18/ — 12 new-function candidates, each checked against the 25-entry registry so nothing already listed is re-proposed (ping catalogue + "my pings" card, quiet hours, pings-first intro flow, customer-service training pack, gap-question learning loop, coverage answer, calendar auto-booking, calendar connect Apple+Google, family people & dates database, absence cover, "manage this", waiting-on watch). Each carries pitch, mail flow, Helm Mail vs Helm Plus, an effort guess and a Ben-decision flag; 6 open points rolled up for the morning summary (quiet-hours wording, auto-book defaults, calendar priority/pricing, beyond-the-five inboxes, staleness rule, training-pack timing). Next block: B3.

## 2026-12-15
- 19:49 PT Ben ordered the overnight Helm Mail test (23:15 / 00:35 / 01:45),
  real mail back and forth with his Apple Mail/iMail, bug fixes, and a plain
  Helm Mail vs Helm Plus function list for him and the website. Brief staged
  in hidden_files/BRIEF.md; morning upload/fix decision is Ben's.
- 19:56 PT Ben: go through it now, get it on the site foundationally; we just sell Helm Mail right now; Helm and Helm Plus still prototype. Done now: real Apple Mail <-> Muse Mail round-trip threaded and delivered both ways (2 test messages), live generator + Helm page verified, practice draft-loss bug fixed in staging, comparison section added to staged founding page, foundation variant staged without test checkout. One GitHub push attempted on Ben's direct order, card approved, refused 403 write access to werkbank-tools repo — nothing live. Tonight's three runs stand for the deep pass.
- 20:08 PT Ben set Helm Mail founding price to $10 (was $20), raise public price later when functionality is real, founding locked 24 months. Staged page, foundation variant, EN/DE copy and comparison updated; old $20 Stripe test link removed from staged page and marked stale — recreate at $10 before any deploy.
- 20:09 PT Ben ordered Helm Mail upgraded as much as possible, working every 15 minutes until tomorrow morning. Queue written (hidden_files/UPGRADE-QUEUE.md, 17 items), item 1 done in chat: core triage + EN/DE draft builder with placeholders, 7 tests pass. Cron helm-mail-upgrade-15m starts 20:24 PT, runs to 2026-12-16 08:00 PT, one finished tested item per run; the three phase test crons removed as superseded.
- 20:11 PT Ben: great in German is the key. Queue reordered German-first, German scenario pack built in chat (complaint/invoice/booking/decline/follow-up/confirm/reschedule/price, Sie form, Herr/Frau greeting), 10 tests pass.
- 20:16 PT Ben: go again now. German depth done: Angebotsanfrage, Lieferzeit, polite Mahnung, Terminabsage, Dank/Weiterempfehlung; 14 tests pass. Next queue item 3b EN pack, then forward/CC parser; 15-minute loop continues from 20:24 PT.
- 20:18 PT Ben set Helm Mail brand: super German, prompt/organized/systematic personality, email onboarding install, systematic morning email always asking how to improve/add/watch, living System Document/library linked in the email, chief-of-staff over an inbox/company mail. Brand doc written, onboarding/morning/system-doc builders built+tested (17 tests), brand section added to staged+foundation pages, queue items 3c-3e added.
- 20:20 PT Ben: brand to the website front page and videos in that brand, produce quick, post tonight. Brand lead added to staged Werkbank front page EN+DE (live publish still blocked on GitHub repo access). Video 1 built: Pünktlich/Geordnet/Systematisch, 19s vertical DE, masculine German TTS stand-in (not Enceladus), frame checked. 8 video ideas filed. Posting awaits Ben approving exact video+caption for Werkbank accounts.
- 20:23 PT Ben corrected video approach: no cheap card video; give text for another GPT using our heroic standard (Heroic music, Enceladus voice, real photos, Helm wheel standard ending from Desktop). Front-page Helm Mail text expanded EN+DE (entire system, morning+night report, $10/mo) and staged; video script DE+EN written in files/HELM-MAIL-FRONT-PAGE-AND-VIDEO-TEXT.md. Desktop checked: Almost Ready To Go v5 cuts, 01-Brand-Icons-And-Logos/Helm + Logo-Animations.
- 20:24 PT upgrade run, queue 3b done: English scenario pack built to
  match German (all 11 scenarios + reschedule/general, Mr/Ms/Mrs/Dr
  greeting, placeholders only, nothing sends without approval), 22 tests
  pass. Also fixed mid-file unittest.main() in the core test file that
  silently skipped later test classes on script runs. Staging only;
  practice-apps hourly latest (19:44) touches different files, no clash.
  Next queue item: 3f brand videos 2-8 (posting needs Ben's exact approval).
- 20:25 PT Ben: never mind videos, focus on making Helm Mail the best it can be. Videos/posting parked in queue. Forward/CC intake parser built EN+DE with CC fallback; 25 tests pass.
- 20:39 PT upgrade run, queue 3c done: onboarding steps 2-5 by email
  built German-first (inbox scope/forward-CC only, approval rules,
  standard answers with placeholders never invented facts, tone +
  morning-report time, final System Document confirmation), English
  twins, each step records to its System Document section. 28 tests
  pass. Staging only, no mail sent. Next: 3d System Document update flow.
- 20:43 PT Ben: website needs super-detailed 3x3 cards, clear buckets, research what German customers need most tonight. Nine buckets defined and added as cards to staged+foundation Helm Mail page; research+bucket-clarity queue items 18-19 added for overnight loop. First research signal: German back-office services sell Angebot/Rechnung/Mahnung/Termin/Ablage/Fristen at 199-749 EUR/mo human packages; email chaos costs orders, invoices in wrong inbox endanger payment deadlines.
- 20:45 PT Ben: develop buckets, put on Desktop to be deployed. Deploy package built and landed on Mac Desktop Helm-Mail-Deploy-2026-12-15.zip (15,248 bytes verified): helm-mail page with 9 cards, front page EN/DE, brand/comparison/video-text docs, README with exact deploy blockers.
- 20:55 PT upgrade run, queue 3d done: System Document update flow
  built German-first — a customer reply becomes a dated change-log
  entry in the owner's own words, pending and not in force; unclear
  replies file as open questions, never guessed rules; the next
  morning report asks confirm-or-correct, and nothing applies
  without that confirmation. 34 tests pass. Staging only, no mail
  sent; practice-apps hourly 20:44 touched practice servers, not
  this code, no clash. Next: 3e company inbox example end-to-end.
- 21:09 PT upgrade run, queue 3e done: company inbox end-to-end example
  built German-first with a made-up firm (Beispiel Sanitär GmbH,
  labelled invented): forwarded complaint sorted needs-you/owner-first
  with draft, quote and delivery questions draft-ready, newsletter
  can-wait with no draft; owner approval gate blocks approval while
  placeholders are unfilled and an approved draft is ready-to-send but
  never sent from staging; morning report and System Document update
  (owner reply -> dated entry -> confirmation -> applied) wired into
  the same flow. Triage reasons now written in German for the owner.
  38 tests pass. Staging only, no mail sent; practice-apps hourly
  20:44 touched practice servers, not this code, no clash.
  Next: 5 approval flow states + audit log.
- 21:24 PT upgrade run, queue 5 done: approval flow built German-first
  — every draft waits for the owner's Freigabe; approving is blocked
  (and the blocked attempt is written to the audit log) while any
  placeholder is still open; an edit goes back to pending with
  placeholders re-detected so no bracket slips past; approved and
  rejected are final, only the owner decides, and approved means
  ready to send, never sent from staging. Owner-readable
  Freigabe-Protokoll for the morning report, English twin.
  45 tests pass. Staging only, no mail sent; practice-apps hourly
  20:44 touched practice servers, not this code, no clash.
  Next: 6 practice Helm Mail forward/cc/archive/trash/unread states.
- 21:39 PT upgrade run, queue 6 done: practice mailbox states built
  German-first in the core — Posteingang/Entwürfe/Archiv/Papierkorb
  with unread counts, mark read/unread, archive/trash/restore,
  delete-for-good only from the trash, and forwarding as a WG:
  draft (Fwd: in English) keeping the original Von/Betreff header,
  CC deduped and never repeating the To list, owner approval
  required, never sent. 51 tests pass. Staging only, no mail sent;
  practice-server wiring deliberately left for coordination with
  the practice-apps hourly job, which owns that file (latest 20:44).
  Next: 7 draft edit/delete, search, empty/long/umlaut error cases.
- 21:54 PT upgrade run, queue 7 done: practice drafts can now be
  created, edited and deleted properly, German first — editing only
  works in Entwürfe (received mail is never rewritten), placeholders
  are re-checked after every edit and approval is required again;
  deleting a draft puts it in the Papierkorb, recoverable, never
  silent loss. Search runs across Posteingang + Entwürfe (Archiv
  only when named) and understands umlauts however typed: für,
  fuer and fur all find each other. Empty recipient or body and
  over-long subject/body are clear German errors (nothing is
  silently cut); an empty subject is a warning the owner can
  knowingly approve. 57 tests pass. Staging only, no mail sent;
  practice-apps hourly latest still 19:44, no clash.
  Next: 8 sorting rules v2 (urgency, sender priority, deadlines).
- 22:09 PT upgrade run, queue 8 done: sorting rules v2, German first.
  Urgency now has tiers (dringend/Notfall/Beschwerde/Mahnung pull the
  owner in; Frist/fällig/heute-noch pressure counts with a question),
  and the false positives are handled: newsletter marketing urgency
  ("Nur heute! Dringend sparen") stays can-wait, "Guten Morgen" and
  "keine Eile / not urgent" no longer read as urgency, and
  Stornierungsbedingungen footers are not a customer cancelling —
  while a real complaint or an explicit Frist date still surfaces
  past an unsubscribe footer. Deadlines are detected in German and
  English, explicit (18.12.2026, 20. Januar 2027, December 18) and
  relative (bis morgen, in 2 Tagen, bis Freitag), with days left and
  overdue flagged; appointment dates and invalid dates are ignored.
  The owner's priority-sender list pulls that mail to needs-you
  (their newsletters still can-wait), and the morning report now
  orders nearest-Frist first. 64 tests pass. Staging only, no mail
  sent; practice-apps hourly latest still 19:44, no clash.
  Next: 9 voice/tone variants of every scenario.
- 22:24 PT upgrade run, queue 9 done: voice/tone variants, German
  first. Every one of the 13 scenarios now speaks three ways in
  German and English: förmlich (Sehr geehrte Frau Müller / Mit
  freundlichen Grüßen), freundlich (Hallo Frau Müller / Herzliche
  Grüße — warmer, but still Sie form, never du), and kurz (Guten
  Tag, Frau Müller / Freundliche Grüße, filler cut, measurably
  shorter). The placeholders are identical in all three tones, so
  changing the voice never invents or drops a fact, and the price
  placeholder survives every tone. The onboarding words
  förmlich/freundlich/kurz are accepted directly, an unknown tone
  fails loudly, and draft_variants() puts all three side by side
  for the owner's approval choice. 71 tests pass. Staging only, no
  mail sent; practice-apps hourly latest 21:44 touched practice
  servers, not this code, no clash.
  Next: 10 website German-first DE $10 founding page parity + FAQ.
- 22:39 PT upgrade run, queue 10 done: website German-first. The
  German founding page now exists in staging at full parity with
  English — Sie form throughout, pünktlich/geordnet/systematisch,
  10 $ founding locked 24 months then 20 $, every reply approved by
  the owner, placeholders instead of invented prices, morning
  report and Systemdokument explained, Helm/Helm Plus labelled
  prototype, Essential waitlist only. The English page was polished
  to the same structure; both pages share five sections and an
  eight-question FAQ and link to each other (Deutsch/English).
  6 new parity tests pass, 77 total with the core suite. Staging
  only, no deploy, no mail sent; practice-apps hourly latest 21:44
  touched practice servers, not these pages, no clash. Two honest
  notes: the live EN/DE pages plus Desktop polish/Grok deploy
  package are a separate lane, so this copy must be merged into
  that package before any publish rather than overwriting it; and
  the deploy-package README claimed nine-bucket cards on the page
  that are not there — corrected, buckets remain queue item 19.
  Next: 11 free generator upgrade spec + staged improvements.
- 22:54 PT upgrade run, queue 11 done: free generator upgraded in
  staging, German first. The live generator offers 4 scenarios in
  2 tones; the staged DE page (EN twin at full parity) offers all
  13 Helm Mail scenarios — Angebotsanfrage, Lieferzeit, höfliche
  Mahnung, Terminabsage, Dank, Reklamation, Rechnung, Buchung,
  Absage, Nachfassen, Bestätigung, Termin verschieben, allgemein —
  in förmlich/freundlich/kurz, Sie form throughout, Herr/Frau
  greeting, and a price-asked checkbox that adds the price
  placeholder instead of inventing a number. The copy button has
  honest states (disabled empty, ready, Kopiert only after the
  clipboard confirms, failure selects the text for manual copy;
  any edit resets it), and open placeholders are counted and named
  under the draft so none slips into a sent mail silently. Built
  from the core templates so page and product cannot drift: all
  156 scenario/tone/language/price drafts byte-identical to the
  core, 6 new tests pass, 83 total. Browser-only proven by test
  (no network, storage, or form). Staging only, no deploy, no mail
  sent; practice-apps hourly latest 22:44 touched practice
  servers, not these pages, no clash. Morning merge note in
  hidden_files/free-generator/SPEC.md.
  Next: 12 real mail test 3-4 German round-trip.
- 23:09 PT upgrade run, queue 13 done (12 deferred: Ben asleep, a
  real round-trip needs his reply; cap still 2 of 6). Attachments
  built German-first, metadata only: Helm Mail lists name, size and
  state — erhalten, am Entwurf, blockiert, zu groß, bitte prüfen,
  entfernt — and says plainly "Inhalt wurde nicht gelesen" (no
  opening, no executing, no virus-scan claim). Executables are
  blocked and never forwarded (the forward names them as not
  carried); unknown types, double extensions and empty files wait
  for the owner's check; practice limits (10 MB per file, 20 MB
  per mail, 10 files — staging values, not a live promise) block
  draft approval with the real size named, while incoming mail
  only warns. Umlaut file names survive, paths are stripped,
  duplicates are renamed for display, sizes use the German decimal
  comma, attach/remove works only on drafts with approval required
  again, and search finds attachment names. Design note in
  hidden_files/ATTACHMENTS-DESIGN.md. 7 new tests pass, 84 total
  in core+parity, generator suite green. Staging only, no mail
  sent; practice-apps hourly latest 22:44 touched practice
  servers, not this code, no clash.
  Next: 14 onboarding copy (forwarding setup, first email,
  support/refund wording EN/DE); 12 when Ben is awake.
- 23:24 PT upgrade run, queue 14 done: onboarding copy written
  German-first and tested — the forwarding-address setup email
  (forward or CC, Helm Mail sees only that mail, never asks for a
  password, pause by simply stopping forwarding; the real address
  stays a bracket placeholder until the owner fills it), the
  first-email walkthrough (made-up example: sort, draft with
  [PREIS] placeholder, freigeben/ändern/ablehnen with approval
  blocked while placeholders are open, morning report and
  Systemdokument), and support/refund wording that matches the
  staged founding page exactly ($10 refundable any time before
  launch, cancel any time after launch, $10 locked 24 months then
  $20, no invented response-time promise). English twins at parity.
  Deliverable files/HELM-MAIL-ONBOARDING-COPY.md generated from the
  tested templates so copy and code cannot drift. 4 new tests pass,
  88 total in core+parity, generator suite green. Staging only, no
  mail sent; practice-apps hourly latest 22:44 touched practice
  servers, not this code, no clash.
  Next: 15 privacy/security page draft; 12 when Ben is awake.
- 23:39 PT upgrade run, queue 15 done: privacy/security page drafted
  German-first and tested — nine sections in Sie form (only mail the
  owner forwards or CCs, no inbox access, never a password; mail
  used only to sort/draft/report/System Document, never sold or
  used for ads; nothing sent without Freigabe and placeholders
  block approval; attachments metadata only, content not read, no
  virus scan promised, executables blocked; what is stored; access,
  correction and deletion with a usable deletion-request email; no
  silent changes to the page), English twin at parity. Everything
  not yet decided stays a visible bracket placeholder —
  responsible controller, privacy contact, retention period,
  providers and storage location, deletion timeframe, legal
  retention, technical measures — and tests forbid invented
  DSGVO/GDPR-compliance, end-to-end-encryption, ISO/SOC,
  server-location, virus-scanned claims and any made-up timeframe.
  Deliverable files/HELM-MAIL-PRIVACY-SECURITY.md generated from the
  tested templates. 4 new tests pass, 92 total in core+parity,
  generator suite green. Staging only, no mail sent; practice-apps
  hourly latest 22:44 touched practice servers, not this code, no
  clash. Next: 16 full use-case retest + bug-fix pass; 12 when Ben
  is awake.
- 23:54 PT upgrade run, queue 16 done: full use-case retest, German
  first. Probing real German business-mail shapes found 8 bugs, all
  fixed in staging: the greeting broke on academic titles ("Frau
  Dr. Müller" became "Sehr geehrte Frau Dr,") and now handles
  Dr./Prof. Dr., von Berg, Frau Anna Müller -> Frau Müller, Herrn,
  and the comma form, never guessing a gender without Frau/Herr
  (English: Mr John Smith -> Mr. Smith, email-only sender ->
  "Hello,"); Outlook forwards with no marker line (just
  Von/Gesendet/An/Betreff) are now recognised and nested forwards
  unwrap to the innermost customer; negated/reversed mail no
  longer drafts the opposite reply ("keine Beschwerde", "Termin
  nicht absagen", accepting an Angebot, "Mahnung längst bezahlt")
  and no longer sorts needs-you; and a placeholder in the subject
  ([TERMIN] in the Betreff) now blocks approval like one in the
  body. Free-generator greeting mirrored, parity tested. 100
  core+parity + 7 generator tests pass. Honest verdict table in
  files/TEST-RESULTS.md: reply-all, BCC, junk folder, iCloud sync,
  offline queue and live product sending are not features yet and
  must not be claimed. Staging only, no mail sent (cap 2 of 6);
  practice-apps hourly 23:44 touched practice servers, not this
  code, no clash. Next: 17 morning package (or 18 German customer
  research / 19 buckets if time before 08:00 allows — morning
  package is item 17, do research/buckets first if runs remain);
  12 when Ben is awake.

## 2026-12-16
- 00:09 PT upgrade run, queue 18 done: German customer research,
  ranked with sources (files/HELM-MAIL-GERMAN-CUSTOMER-RESEARCH.md).
  Angebote are the #1 office burden (37% of trade firms name quote
  writing most laborious, Civey/awicontax 526 firms; only 68% send
  quotes digitally, Bitkom 504 firms), then Erreichbarkeit (85%
  say customers expect always-on reachability; email reply expected
  within 24h), Rechnung/Zahlung (7.4 days average payment delay,
  Creditreform; only 7.9% of trade websites state a payment
  deadline, 5.4% ask a deposit), E-Rechnung (receive duty since
  2025, issue duty 2027 over €800k / 2028 all, only ~1/3 of trade
  firms issue e-invoices), Termine (48% online booking),
  Verwaltung/Fristen (KfW: ~7% of working time, ~32h/month),
  DSGVO trust (DIHK 4,900 firms: >3/4 high effort; 96% data-
  security concerns), then Reklamation/Dank. Vendor/secondary
  sources labelled in the file; none of these numbers is a Helm
  Mail website claim. Winner folded into the product: new
  E-Rechnung scenario DE+EN in all 3 tones — XRechnung/ZUGFeRD/
  Leitweg-ID requests get a correct Sie-form draft, format and
  recipient stay placeholders so nothing unconfirmed is promised.
  Core + free generator now 14 scenarios, 168 page drafts
  byte-identical. Nine research-backed buckets defined in the
  research file for queue item 19 (Anfragen & Angebote lead).
  Queued for 20+: Eingangsbestätigung/Zwischenstand and
  Anzahlung/Zahlungsziel scenarios. 102 core+parity + 7 generator
  tests pass. Staging only, no mail sent (cap 2 of 6);
  practice-apps hourly 23:44 touched practice servers, not this
  code, no clash. Next: 19 bucket clarity pass; 12 when Ben awake.
- 2026-12-16 00:26 PT Ben: Helm Mail testing days by email all night, morning digest every day, build System Document on him, standard real-people/family email proposed. Done: BEN-HELM-MAIL-SYSTEM-DOCUMENT.md created (definition PENDING), 15m loop updated to email one labelled use case per check in existing thread, daily 07:00 digest cron helm-mail-morning-digest added, test 3 kickoff email sent to Ben (message 1525217687345379, reply subject kept original, test-3 label in first line). Night cap superseded by Ben for labelled Ben-only tests; third parties still need exact approval.
- 00:24 PT upgrade run, queue 19 done: bucket clarity, German first.
  One filing system everywhere: the nine buckets from the research
  (Anfragen & Angebote, Termine, Rechnung & Zahlung, Lieferung &
  Auftrag, Reklamation & Probleme, Nachfassen & Fristen, Dank &
  Weiterempfehlung, Ordnung & Morgenbericht, Vertrauen & Freigabe)
  now live in the core, and tests prove all 14 scenarios and every
  use case file in exactly one bucket — an unknown scenario fails
  loudly instead of landing in a default. Every draft carries its
  bucket and German/English title; every inbox mail is filed,
  including can-wait newsletters (Ordnung & Morgenbericht, never
  nowhere); the morning report gains "Ihre neun Bereiche" with all
  nine names and counts in page order. The staged German and
  English founding pages gain the detailed 3x3 bucket cards Ben
  ordered, titles and order proven identical to the core by parity
  tests, claims kept inside tested truth (approval, placeholders,
  E-Rechnung reply draft only, attachment metadata only). Mid-run
  Ben ruled 00:30 PT: Helm Plus is Helm Essential, one tier at
  $79/month waitlist only, and the website says nothing about what
  Helm/Helm Plus do and never says "prototype" — staged pages and
  parity test updated to that rule the same run. 108 core+parity +
  7 generator tests pass. Staging only, no mail sent (cap 2 of 6),
  nothing deployed. Next: 20+ deepen (Eingangsbestätigung first,
  per research), 12 when Ben is awake, 17 morning package last.
- 00:39 PT upgrade run, queue 20a done: Eingangsbestätigung /
  Zwischenstand, German first — the Erreichbarkeit winner from the
  research. When a customer asks "Ist meine Nachricht angekommen?",
  "Bitte bestätigen Sie den Eingang meiner Anfrage" or "Wie ist der
  Stand?", Helm Mail now drafts a proper Sie-form acknowledgement:
  received, being worked on, full reply by [ZEITPUNKT] — topic and
  reply time stay placeholders, so approval is blocked until Ben
  (the owner) sets them and no deadline is ever promised
  unconfirmed. Receipt/status chasing beats quote/booking/confirm/
  follow-up wording in the same mail, but a real Beschwerde still
  gets the complaint draft, never a bare ack (its own test caught
  that bug; fixed same run), and "keine Eingangsbestätigung"
  does not trigger it. English twin, all 3 tones, filed under
  Nachfassen & Fristen. Core + free generator now 15 scenarios,
  180 page drafts byte-identical. 111 core+parity + 7 generator
  tests pass. Staging only, nothing deployed; practice-apps hourly
  latest 23:44 touched practice servers, not this code, no clash.
  No reply from Ben to test 3 yet. Test 4 email handed off this run with
  the German acknowledgement draft for his reply/approval — that
  starts the queue-12 German round-trip; it completes when he
  answers. Next: 20+ Anzahlung/Zahlungsziel; 17 morning package last.
- 00:54 PT upgrade run, queue 20b done: Anzahlung / Zahlungsziel,
  German first — the Rechnung/Zahlung winner from the research
  (only 7.9% of trade sites state a Zahlungsfrist, 5.4% ask a
  deposit). "Wie hoch ist die Anzahlung, und welches Zahlungsziel
  gilt?" now drafts a Sie-form answer with the deposit, the payment
  terms and the next step as placeholders, so approval blocks until
  Ben (the owner) sets them and no amount or deadline is invented.
  A deposit question inside an Angebot/Rechnung mail still gets the
  terms draft; a Beschwerde demanding the Anzahlung back still gets
  the complaint draft (its own test caught the fallback loop picking
  terms, fixed same run). English twin, all 3 tones, bucket
  Rechnung & Zahlung. Core + free generator now 16 scenarios,
  192 page drafts byte-identical. 114 core+parity + 7 generator
  tests pass. Staging only, nothing deployed; practice-apps hourly
  latest 00:44 touched practice servers, not this code, no clash.
  Test 4 confirmed in thread 00:43 PT; no reply from Ben to tests
  3-4 yet. Test 5 email handed off this run with the German draft
  and one question: standing deposit rule or ask him every time?
  Next: 20+ accessibility/mobile page check; 17 morning package last.
- 01:09 PT upgrade run, queue 20c done: accessibility/mobile check,
  German pages first. The orange button's white text was 3.23:1
  contrast — unreadable for many, fails the standard — so the
  staged accent is now a deeper orange at 5.35:1 on the DE/EN
  founding pages and the free generator. Founding pages gain a
  keyboard focus ring (there was none), a main landmark for screen
  readers, a 44px language link, and on phones the nine buckets
  stack in one column with a full-width founding button. The
  generator's tone choices are now a labelled group for screen
  readers, radio/checkbox tap targets are 44px+, inputs are 16px
  so iPhones do not zoom on tap, and buttons stack full-width on
  mobile. One truth fix found on the way: the generator footer
  still called Helm/Helm Plus "Prototypen" — it now says Helm Plus
  waitlist only, $79/month, per Ben's 00:30 rule, and a test
  forbids the old word. 115 core+parity + 8 generator tests pass.
  Staging only, nothing deployed, live site untouched; no reply
  from Ben to tests 3-5 yet (test 5 confirmed in thread 00:58 PT).
  Test 6 email handed off this run. Next: 20+ next scenario;
  17 morning package last.
- 01:24 PT upgrade run, queue 20d done: Urlaubsnotiz / Abwesenheit,
  German first. "Sind Sie zwischen den Jahren geöffnet? Bitte
  bestätigen Sie meine Buchung" now drafts a proper Sie-form
  Betriebsferien note — closed von/bis, back on a date, message
  handled after return, emergency contact for urgent cases — with
  every date and the contact as placeholders, so approval blocks
  until Ben (the owner) fills them and no return date is ever
  invented. A Beschwerde asking "Sind Sie im Urlaub?" still gets
  the complaint draft, never a bare absence note, and a customer
  saying "ich bin im Urlaub" does not trigger our absence
  (owner-directed triggers only). English twin, all 3 tones,
  bucket Nachfassen & Fristen. Core + free generator now 17
  scenarios, 204 page drafts byte-identical. 118 core+parity + 8
  generator tests pass. Staging only, nothing deployed;
  practice-apps hourly touched practice servers, not this code, no
  clash. Test 6 confirmed in thread; no reply from Ben to tests
  3-6 yet. Test 7 email handed off this run with the German draft
  and one question: standing holiday dates in his System Document,
  or ask him every time? Next: 20+ Widerruf/Storno Kunde;
  17 morning package last.
- 01:39 PT upgrade run, queue 20e done: Widerruf / Storno durch
  den Kunden, German first. "Hiermit widerrufe ich meine
  Bestellung. Bitte Anzahlung zurückzahlen" now drafts a Sie-form
  receipt — Widerruf erhalten — with order, legal effect/next
  step and refund as placeholders, so approval blocks until Ben
  (the owner) fills them and no refund or Widerrufsfrist is ever
  promised unchecked. A Beschwerde that also widerruft still
  gets the complaint draft, "Termin stornieren" stays the
  appointment scenario, and asking about Stornierungsbedingungen
  or saying "kein Widerruf" does not trigger a cancellation.
  English twin, all 3 tones, bucket Lieferung & Auftrag. Core +
  free generator now 18 scenarios, 216 page drafts
  byte-identical; generator SPEC counts corrected (stale since
  20d). 121 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly touched practice
  servers, not this code, no clash. Test 7 confirmed in thread
  01:29 PT; no reply from Ben to tests 3-7 yet. Test 8 email
  handed off this run with the German draft and one question:
  standing Widerruf/refund rule in his System Document, or ask
  him every time? Next: 20+ Garantie/Gewährleistung;
  17 morning package last.
- 01:54 PT upgrade run, queue 20f done: Garantie / Gewährleistung,
  German first. "Gilt noch Garantie auf das Gerät aus dem Angebot?
  Rechnung liegt vor" now drafts a Sie-form answer — item, whether
  Garantie or Gewährleistung applies, and the next step (Kaufbeleg /
  Prüfungstermin) stay placeholders, so approval blocks until Ben
  (the owner) fills them and no cover or duration is ever promised
  unchecked. A Beschwerde that mentions Garantie still gets the
  complaint draft, and "keine Garantie nötig" does not trigger it.
  English twin, all 3 tones, bucket Reklamation & Probleme. Core +
  free generator now 19 scenarios, 228 page drafts byte-identical.
  124 core+parity + 8 generator tests pass. Staging only, nothing
  deployed; practice-apps hourly touched practice servers, not this
  code, no clash. Test 8 confirmed in thread; no reply from Ben to
  tests 3-8 yet. Test 9 email handed off this run with the German
  draft and one question: standing Garantie/Gewährleistung rule in
  his System Document, or ask him every time? Next: 20+ next
  scenario; 17 morning package last.
- 02:09 PT upgrade run, queue 20g done: Adressänderung, German
  first. "Wir sind umgezogen. Bitte neue Rechnungsadresse für die
  Rechnung verwenden" now drafts a Sie-form confirmation — new
  address received, copied exactly as the customer gave it, with
  order/customer, the address itself and gilt-ab/next step as
  placeholders, so approval blocks until Ben (the owner) fills
  them and no address is ever rewritten from memory; the customer
  is asked to confirm it is correct. A Beschwerde about delivery
  to the old address still gets the complaint draft, and "keine
  Adressänderung / die Adresse bleibt" does not trigger it.
  English twin, all 3 tones, bucket Lieferung & Auftrag. Core +
  free generator now 20 scenarios, 240 page drafts
  byte-identical. 127 core+parity + 8 generator tests pass.
  Staging only, nothing deployed; practice-apps hourly touches
  practice servers, not this code, no clash. Test 9 confirmed in
  thread 01:58 PT; no reply from Ben to tests 3-9 yet. Test 10
  email handed off this run with the German draft and one
  question: standing address-change rule (always ask the customer
  to confirm, gilt ab sofort?) in his System Document, or ask him
  every time? Next: 20+ Reklamation with photo/attachment
  request; 17 morning package last.
- 02:24 PT upgrade run, queue 20h done: Reklamation mit Foto,
  German first. "Gerät defekt, Foto anbei. Gilt noch Garantie?"
  now drafts a Sie-form photo-specific reply — apology kept,
  with problem, item/order, photo/document state (erhalten or
  bitte noch senden), reply time and next step as placeholders,
  so approval blocks until Ben (the owner) fills them and Helm
  never claims to have assessed a photo's content or promises
  a remedy unchecked. The specific photo draft beats the
  generic complaint and Garantie wording; "kein Foto
  vorhanden" stays the plain complaint. English twin, all
  3 tones, bucket Reklamation & Probleme. Core + free
  generator now 21 scenarios, 252 page drafts byte-identical.
  130 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly touches practice
  servers, not this code, no clash. Test 10 confirmed in
  thread 02:12 PT; no reply from Ben to tests 3-10 yet.
  Test 11 email handed off this run with the German draft and
  one question: standing Reklamation rule (always ask for a
  photo first?) in his System Document, or ask him every
  time? Next: 20+ Termin-Erinnerung/no-show; 17 morning
  package last.- 02:39 PT upgrade run, queue 20i done: Termin-Erinnerung /
  No-show, German first. "Bitte erinnern Sie mich an den Termin.
  Bitte Buchung bestätigen" and "Ich habe meinen Termin verpasst"
  now draft a Sie-form reminder — Termin (Datum/Uhrzeit),
  Leistung/Ort, neuer Termin/nächster Schritt and the
  Ausfallregelung stay placeholders, so approval blocks until Ben
  (the owner) fills them and no time or no-show fee is ever
  invented. A Beschwerde about a late reminder still gets the
  complaint draft, "keine Erinnerung" does not trigger it, and a
  Zahlungserinnerung stays payment, never an appointment reminder.
  English twin, all 3 tones, bucket Termine. Core + free
  generator now 22 scenarios / 264 drafts byte-identical.
  133 core+parity + 8 generator tests pass. Staging only, nothing
  deployed; practice-apps hourly touches practice servers, not
  this code, no clash. Test 11 confirmed in thread 02:28 PT; no
  reply from Ben to tests 3-11 yet. Test 12 email handed off this
  run with the German draft and one question: standing
  Termin-Erinnerung rule (remind how far ahead, any no-show fee?)
  in his System Document, or ask him every time? Next: 20+ next
  scenario; 17 morning package last.
- 02:43 PT BLOCKER: test 12 email NOT sent — Muse Mail thread reply limit reached (tests 2-11 used Ben's test-1 message). Fix applied: loop + digest instructions updated to start a fresh labelled email to Ben when the thread refuses, never hold the check email. Test 12 content (Termin-Erinnerung) to be re-sent as new email by next run if not already sent.
- 02:54 PT upgrade run, queue 20j done: Preisliste /
  Leistungsübersicht, German first. "Bitte senden Sie mir Ihre
  Preisliste. Danach gerne ein Angebot" now drafts a Sie-form
  reply — the list itself (Anhang/Link), gültig ab/Stand and
  the next step stay placeholders, so approval blocks until Ben
  (the owner) fills them and no price is ever invented and no
  list is claimed current unchecked. A Beschwerde about a wrong
  Preisliste still gets the complaint draft, and "keine
  Preisliste nötig" stays the Angebot draft. The generator
  parity test caught a real bug: "Preisliste" contains "Preis",
  so the extra price line fired on top of the list draft —
  fixed in German and English. English twin, all 3 tones,
  bucket Anfragen & Angebote. Core + free generator now 23
  scenarios / 276 drafts byte-identical. 136 core+parity + 8
  generator tests pass. Staging only, nothing deployed;
  practice-apps hourly touches practice servers, not this code,
  no clash. No reply from Ben to tests 3-11 (thread checked:
  only his test-1 inbound). Test 12 (Termin-Erinnerung, never
  sent — thread reply limit) re-sent together with test 13 as
  ONE new labelled email to Ben this run, once only, with two
  questions: standing reminder rule, and standing price-list
  rule (always attach the current list?) or ask him every time?
  Next: 20+ next scenario; 17 morning package last.
- 03:09 PT upgrade run, queue 20k done: Öffnungszeiten /
  Anfahrt, German first. This fixed a real bug: a regular
  "Wann haben Sie geöffnet?" question used to draft the
  Betriebsferien absence note, because "Öffnungszeiten" was an
  absence trigger. Now it drafts a Sie-form hours/directions
  reply — Öffnungszeiten, Adresse/Anfahrt and Parken/nächster
  Schritt stay placeholders, so approval blocks until Ben (the
  owner) fills them and no hour, address or parking promise is
  invented. Holiday wording (zwischen den Jahren, Betriebsferien,
  Christmas) still gets the absence draft, a Beschwerde still
  gets the complaint draft, and "keine Öffnungszeiten nötig"
  stays the Angebot draft. English twin, all 3 tones, bucket
  Anfragen & Angebote. Core + free generator now 24 scenarios /
  288 drafts byte-identical. 139 core+parity + 8 generator tests
  pass. Staging only, nothing deployed; practice-apps hourly
  02:44 touched practice servers, not this code, no clash. No
  reply from Ben to tests 3-11; the test 12+13 combined new
  email handed off in the 02:54 run was not yet visible in Muse
  Mail at the 03:10 check and was not resent. Test 14 email
  handed off this run as a new labelled email with the German
  draft and one question: standing Öffnungszeiten/Anfahrt rule
  (always the same hours/address/parking text?) in his System
  Document, or ask him every time? Next: 20+ next scenario;
  17 morning package last.
- 03:14 PT mail check: test 12+13 combined new email and test 14 new email both in running send state, not confirmed sent (likely approval pending for new-email recipient). Do not resend; verify before morning package; if expired, re-hand once with Ben awake.
- 03:24 PT upgrade run, queue 20l done: Rechnungskopie /
  Duplikat, German first. "Bitte senden Sie mir eine Kopie der
  Rechnung noch einmal, ich habe die Rechnung verloren" now
  drafts a Sie-form copy reply — Rechnungsnummer, Leistung/
  Auftrag, Kopie/Versandweg and nächster Schritt stay
  placeholders, so approval blocks until Ben (the owner) fills
  them and no invoice number, amount or paid status is invented
  and no copy is claimed attached unchecked. A Beschwerde that
  also asks for a copy still gets the complaint draft, and
  "keine Rechnungskopie nötig" stays the Angebot draft.
  English twin, all 3 tones, bucket Rechnung & Zahlung. Core +
  free generator now 25 scenarios / 300 drafts byte-identical.
  142 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly touches practice
  servers, not this code, no clash. No reply from Ben to tests
  3-11; test 12+13 combined and test 14 new emails still not
  confirmed sent in Muse Mail at the 03:24 check and were not
  resent (uncertain outcome stops that chain). Test 15 email
  handed off this run as a new labelled email with the German
  draft and one question: standing Rechnungskopie rule (always
  attach the copy as PDF?) in his System Document, or ask him
  every time? Next: 20+ Rückruf-Bitte; 17 morning package last.
- 03:39 PT upgrade run, queue 20m done: Rückruf-Bitte, German
  first. "Bitte um Rückruf zum Angebot. Rufen Sie mich bitte an"
  now drafts a Sie-form callback reply — topic, the phone number
  (exactly as given, never rewritten from memory), the callback
  time window and the next step stay placeholders, so approval
  blocks until Ben (the owner) fills them and no number or
  callback time is ever invented. A Beschwerde saying "Rufen Sie
  mich an" still gets the complaint draft, and "kein Rückruf /
  bitte nicht anrufen" does not trigger it. English twin, all
  3 tones, bucket Nachfassen & Fristen. Core + free generator
  now 26 scenarios / 312 drafts byte-identical. 145 core+parity
  + 8 generator tests pass. Staging only, nothing deployed;
  practice-apps hourly 02:44 touched practice servers, not this
  code, no clash. No reply from Ben to tests 3-11; test 12+13,
  14 and 15 new emails still not confirmed sent in Muse Mail at
  the 03:39 check and were not resent (uncertain outcome stops
  that chain). Test 16 email handed off this run as a new
  labelled email with the German draft and one question:
  standing Rückruf rule (always offer a same-day window?) in his
  System Document, or ask him every time? Next: 20+ next
  scenario; 17 morning package last.
- 03:43 PT mail flood guard: tests 12+13, 14, 15, 16 new emails all unconfirmed sent (approval likely pending, Ben asleep). Loop updated: no more per-check email hand-offs while earlier sends are unconfirmed — bundle use cases into System Document + 07:00 digest; resume per-check email only after a send confirms or Ben replies/approves. Work continues every 15m.
- 03:54 PT upgrade run, queue 20n done: Lieferstatus /
  Sendungsverfolgung, German first. "Wo ist meine Lieferung?
  Bitte Sendungsverfolgung und Sendungsnummer" now drafts a
  Sie-form status reply — order, current status, tracking
  number/link (exactly as the carrier gave it) and expected
  delivery/next step stay placeholders, so approval blocks
  until Ben (the owner) fills them and no status, tracking
  number or delivery date is ever invented. A Beschwerde
  asking where the parcel is still gets the complaint draft,
  a plain Lieferzeit question stays the delivery-time draft,
  and "kein Lieferstatus nötig" does not trigger it. English
  twin, all 3 tones, bucket Lieferung & Auftrag. Core + free
  generator now 27 scenarios / 324 drafts byte-identical.
  148 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly 03:44 touched
  practice servers, not this code, no clash. No email handed
  off: tests 12+13, 14, 15 and 16 are still unconfirmed sent,
  so test 17 is bundled into the System Document and the
  07:00 digest per the 03:43 flood guard. Next: 20+ next
  scenario; 17 morning package last.
- 04:09 PT upgrade run, queue 20o done: Zahlungsbestätigung /
  Zahlungseingang, German first. "Ist meine Zahlung angekommen?
  Bitte Zahlungsbestätigung für die Rechnung" and "Bitte
  bestätigen Sie den Eingang meiner Zahlung" now draft a
  Sie-form payment-receipt reply — invoice/order, receipt
  status, amount (exactly as received) and balance/next step
  stay placeholders, so approval blocks until Ben (the owner)
  fills them and Helm never confirms money arrived, an amount,
  or that nothing is still open, unchecked. Beats
  Eingangsbestätigung/Rechnung/Anzahlung wording, a Beschwerde
  still gets the complaint draft, negations do not trigger it,
  and bare "bezahlt" is not a trigger — disputing a Mahnung
  ("längst bezahlt") still drafts the invoice reply. English
  twin, all 3 tones, bucket Rechnung & Zahlung. Core + free
  generator now 28 scenarios / 336 drafts byte-identical.
  151 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly 03:44 touched practice
  servers, not this code, no clash. No email handed off: tests
  12+13, 14, 15 and 16 are still unconfirmed sent, so test 18
  is bundled into the System Document and the 07:00 digest per
  the 03:43 flood guard. Next: 20+ next scenario; 17 morning
  package last.
- 04:24 PT upgrade run, queue 20p done: Gutschrift /
  Rückzahlung-Status, German first. "Wo bleibt meine
  Rückzahlung? Ist die Gutschrift zur Rechnung schon
  erstellt?" and "Ist die Rückzahlung angekommen?" now draft
  a Sie-form status reply — invoice/order, credit/refund
  status, amount (exactly as credited) and timing/next step
  stay placeholders, so approval blocks until Ben (the owner)
  fills them and Helm never claims a refund was approved,
  sent or received unchecked. Beats Zahlungsbestätigung
  wording ("Rückzahlung angekommen" contains "Zahlung
  angekommen"), Rechnung and Anzahlung; a Beschwerde and a
  Widerruf/Storno still get their own drafts, negations do
  not trigger it. English twin, all 3 tones, bucket Rechnung
  & Zahlung. Core + free generator now 29 scenarios / 348
  drafts byte-identical. 154 core+parity + 8 generator tests
  pass. Staging only, nothing deployed; practice-apps hourly
  touches practice servers, not this code, no clash. No email
  handed off: tests 12+13, 14, 15 and 16 are still
  unconfirmed sent, so test 19 is bundled into the System
  Document and the 07:00 digest per the 03:43 flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 04:39 PT upgrade run, queue 20q done: Mahnung widersprechen /
  falsche Rechnung, German first. "Ich widerspreche der Mahnung,
  die Rechnung ist falsch und doppelt berechnet" and "Der Betrag
  stimmt nicht" now draft a Sie-form dispute reply — invoice/
  reminder, check outcome (prüfen / korrigierte Rechnung / Mahnung
  zurückgenommen), amount/balance and timing/next step stay
  placeholders, so approval blocks until Ben (the owner) fills
  them and Helm never admits the invoice was wrong, withdraws a
  Mahnung, or states what is still owed unchecked. Beats
  Gutschrift/Zahlungsbestätigung/Rechnung wording; a Beschwerde
  and a Widerruf still get their own drafts; negations do not
  trigger it. Disputed-Mahnung mail ("längst bezahlt" / "already
  paid") now gets this draft instead of the plain invoice draft
  (old tests updated to the better answer). English twin, all
  3 tones, bucket Rechnung & Zahlung. Core + free generator now
  30 scenarios / 360 drafts byte-identical. 157 core+parity + 8
  generator tests pass. Staging only, nothing deployed;
  practice-apps hourly touches practice servers, not this code,
  no clash. No email handed off: tests 12+13, 14, 15 and 16 are
  still unconfirmed sent, so test 20 is bundled into the System
  Document and the 07:00 digest per the 03:43 flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 04:54 PT upgrade run, queue 20r done: Terminbestätigung mit
  Wegbeschreibung, German first. "Bitte Terminbestätigung und
  Wegbeschreibung zum Termin. Was soll ich mitbringen?" now drafts
  a Sie-form confirmation — Termin, Leistung/Ort, Adresse/
  Wegbeschreibung and mitbringen/nächster Schritt stay
  placeholders, so approval blocks until Ben (the owner) fills
  them and no time, address, directions or documents list is
  ever invented. Beats Bestätigung/Buchung/Öffnungszeiten
  wording; plain "bestätigen Sie den Termin" stays the plain
  confirm draft (trigger narrowed after its own test caught it);
  a Beschwerde and a Terminabsage still get their own drafts,
  negations do not trigger it. English twin, all 3 tones, bucket
  Termine. Core + free generator now 31 scenarios / 372 drafts
  byte-identical. 160 core+parity + 8 generator tests pass.
  Staging only, nothing deployed; practice-apps hourly 04:44
  touched practice servers, not this code, no clash. No email
  handed off: tests 12+13, 14, 15 and 16 are still unconfirmed
  sent, so test 21 is bundled into the System Document and the
  07:00 digest per the 03:43 flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 05:09 PT upgrade run, queue 20s done: Unterlagen-Anfrage,
  German first. "Welche Unterlagen benötigen Sie? Haben Sie
  meine Unterlagen erhalten, sind sie vollständig?" now drafts
  a Sie-form documents reply — Thema/Auftrag, Unterlagen,
  Status/fehlt-noch and Frist/nächster Schritt stay
  placeholders, so approval blocks until Ben (the owner) fills
  them and Helm never claims documents arrived or are
  complete, and never invents a document list or deadline.
  Beats Eingangsbestätigung/Angebot wording; a Beschwerde
  still gets the complaint draft; "Unterlagen mitbringen"
  stays the appointment-directions draft; negations do not
  trigger it. English twin, all 3 tones, bucket Nachfassen &
  Fristen. Core + free generator now 32 scenarios / 384 drafts
  byte-identical. 163 core+parity + 8 generator tests pass.
  Staging only, nothing deployed; practice-apps hourly touches
  practice servers, not this code, no clash. No email handed
  off: tests 12+13, 14, 15 and 16 are still unconfirmed sent,
  so test 22 is bundled into the System Document and the 07:00
  digest per the 03:43 flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 05:24 PT upgrade run, queue 20t done: Vertrag /
  Kündigungsfrist, German first. "Wie lang ist die
  Kündigungsfrist? Verlängert sich der Vertrag automatisch?"
  now drafts a Sie-form contract-terms reply — Vertrag,
  Laufzeit/Kündigungsfrist, Verlängerung and nächster Schritt
  stay placeholders, so approval blocks until Ben (the owner)
  fills them and Helm never states a term, notice deadline or
  renewal rule unchecked. An actual Kündigung/Widerruf still
  gets the cancellation receipt, a Beschwerde still gets the
  complaint draft, negations do not trigger it. English twin,
  all 3 tones, bucket Nachfassen & Fristen. Core + free
  generator now 33 scenarios / 396 drafts byte-identical.
  166 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly touches practice
  servers, not this code, no clash. No email handed off:
  tests 12+13, 14, 15 and 16 are still unconfirmed sent, so
  test 23 is bundled into the System Document and the 07:00
  digest per the flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 05:39 PT upgrade run, queue 20u done: Angebot-Gültigkeit /
  Angebotsfrist, German first. "Ist Ihr Angebot noch gültig?
  Bis wann gilt das Angebot, gilt die Preisbindung noch?" and
  "Die Angebotsfrist ist vorbei — können Sie das Angebot
  verlängern?" now draft a Sie-form validity reply — Angebot,
  gültig bis/Angebotsfrist, Preis/Leistung bleibt and nächster
  Schritt stay placeholders, so approval blocks until Ben (the
  owner) fills them and Helm never extends a quote, holds a
  price or states a deadline unchecked. Accepting the Angebot
  still gets the confirm draft, a Beschwerde still gets the
  complaint draft ("Angebotsfrist" contains "angebot", so a
  guard was added after its own test caught the quote draft
  winning), negations do not trigger it, and "Preisbindung"
  does not fire the extra price line. English twin, all 3
  tones, bucket Anfragen & Angebote. Core + free generator now
  34 scenarios / 408 drafts byte-identical. 169 core+parity +
  8 generator tests pass. Staging only, nothing deployed;
  practice-apps hourly touches practice servers, not this code,
  no clash. No email handed off: tests 12+13, 14, 15 and 16
  are still unconfirmed sent, so test 24 is bundled into the
  System Document and the 07:00 digest per the flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 05:54 PT upgrade run, queue 20v done: Lieferverzögerung /
  Terminverschiebung durch uns, German first. Our-side delay
  wording now drafts a Sie-form apology reply — Auftrag/Termin,
  Grund/Stand, neuer Zeitpunkt/neuer Termin and nächster
  Schritt/Ausgleich stay placeholders, so approval blocks until
  Ben (the owner) fills them and Helm never invents a reason, a
  new date or compensation unchecked. A Beschwerde still gets
  the complaint draft, the customer's own "ich muss den Termin
  verschieben" still gets reschedule, negations do not trigger
  it. English twin, all 3 tones, bucket Lieferung & Auftrag.
  Core + free generator now 35 scenarios / 420 drafts
  byte-identical. 172 core+parity + 8 generator tests pass.
  Staging only, nothing deployed; practice-apps hourly touches
  practice servers, not this code, no clash. No email handed
  off: tests 12+13, 14, 15 and 16 are still unconfirmed sent,
  so test 25 is bundled into the System Document and the 07:00
  digest per the flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 06:09 PT upgrade run, queue 20w done: Teil-Lieferung /
  Restlieferung, German first. "Teillieferung: nur ein Teil
  geliefert, Restlieferung?" and "Lieferung unvollständig,
  fehlende Positionen" now draft a Sie-form partial-delivery
  reply — Auftrag/Bestellung, bereits gelieferte Positionen,
  fehlt noch/Restlieferung and Zeitpunkt/nächster Schritt stay
  placeholders, so approval blocks until Ben (the owner) fills
  them and Helm never claims the remainder shipped, a date, or
  extra shipping cost unchecked. Beats Lieferstatus/
  Lieferverzögerung wording; a Beschwerde and a Widerruf still
  get their own drafts, negations do not trigger it. English
  twin, all 3 tones, bucket Lieferung & Auftrag. Core + free
  generator now 36 scenarios / 432 drafts byte-identical.
  175 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly touches practice
  servers, not this code, no clash. No email handed off: tests
  12+13, 14, 15 and 16 are still unconfirmed sent, so test 26
  is bundled into the System Document and the 07:00 digest per
  the flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 06:24 PT upgrade run, queue 20x done: Retoure /
  Rücksendeetikett, German first. "Retoure: Bitte ein
  Rücksendeetikett, wie kann ich zurückschicken?" now drafts a
  Sie-form return reply — Auftrag/Bestellung, Artikel,
  Rücksendeetikett/Rücksendeadresse and Frist/Kosten/nächster
  Schritt stay placeholders, so approval blocks until Ben (the
  owner) fills them and Helm never claims a label is attached,
  a return is free, or a deadline/refund unchecked. A
  Beschwerde and a Widerruf mentioning a return still get their
  own drafts; "keine Retoure / kein Rücksendeetikett" does not
  trigger it. English twin, all 3 tones, bucket Lieferung &
  Auftrag. Core + free generator now 37 scenarios / 444 drafts
  byte-identical. 178 core+parity + 8 generator tests pass.
  Staging only, nothing deployed; practice-apps hourly touches
  practice servers, not this code, no clash. No email handed
  off: tests 12+13, 14, 15 and 16 are still unconfirmed sent,
  so test 27 is bundled into the System Document and the
  07:00 digest per the flood guard.
  Next: 20+ next scenario; 17 morning package last.
- 06:32 PT morning digest run (Ben tapped send-now, ahead of 07:00):
  read System Document, LOG, KEY-FINDINGS, TEST-RESULTS and Muse Mail.
  No inbound reply from Ben since test 1, so no answers to file and no
  rule confirmed; all test 4-27 rules remain PENDING. Mail check found
  tests 12+13, 14, 15, 16 SUBMITTED 03:43-03:44 PT (earlier unconfirmed
  state resolved, none resent) and the 06:31 live check submitted.
  ONE digest email handed off to Ben only, subject "[Helm Mail]
  Morgenbericht / Morning digest — Mittwoch, 16. Dezember 2026",
  German first then short English: overnight state, bundled tests
  17-27, full PENDING list, forward/CC intake flow for approval,
  five one-line questions, three standing improve/add/watch questions.
  Handoff accepted; send confirmation not yet in Muse Mail at log time.
- 06:39 PT upgrade run, queue 20y done: Ersatzlieferung/
  Austausch scenario built German-first (DE+EN x 3 tones, Sie
  form) — order, item/problem, replacement/exchange and
  timing/return-of-old-item/next step stay placeholders, so
  Helm never promises a replacement is approved, shipped or
  free unchecked; it beats Retoure/Lieferstatus wording, a
  Beschwerde and a Widerruf still get their own drafts, and
  "keine Ersatzlieferung / kein Austausch" does not trigger
  it. Filed in Lieferung & Auftrag; core + free generator now
  38 scenarios / 456 drafts byte-identical. 181 core+parity
  + 8 generator tests pass. Staging only, nothing deployed.
  No email handed off: earlier test emails/digest send are
  not confirmed in Muse Mail, so test 28 is bundled into the
  System Document per the flood guard.
  Next: 20+ next scenario (Kulanz/Preisnachlass); 17 morning
  package last, near 08:00.
- 06:54 PT upgrade run, queue 20z done: Kulanz/Preisnachlass
  scenario built German-first (DE+EN x 3 tones, Sie form) —
  Angebot/Rechnung, Kulanz/Preisnachlass, Betrag/neuer Preis
  and gilt-bis/nächster Schritt stay placeholders, so Helm
  never grants a discount, names an amount or holds a price
  unchecked; it beats Angebot/Rechnung wording, a Beschwerde
  and a Widerruf still get their own drafts, and "keine
  Kulanz / kein Preisnachlass" does not trigger it. Its own
  test caught "Sonderpreis"/"Preisnachlass" firing the extra
  price line (both contain "Preis") — fixed DE+EN. Filed in
  Anfragen & Angebote; core + free generator now 39 scenarios
  / 468 drafts byte-identical. 184 core+parity + 8 generator
  tests pass. Staging only, nothing deployed; practice-apps
  hourly touches practice servers, not this code, no clash.
  No email handed off: earlier test emails/digest send are
  not confirmed in Muse Mail, so test 29 is bundled into the
  System Document per the flood guard.
  Next: 20+ next scenario (Ratenzahlung/Stundung); 17 morning
  package last, near 08:00.
- 07:00 PT morning digest run (scheduled): read System Document, LOG,
  KEY-FINDINGS, TEST-RESULTS and Muse Mail (25 newest). No inbound reply
  from Ben since test 1, so no answers to file and no rule confirmed;
  working definition and test 4-29 rules remain PENDING his yes/no.
  Today's digest was already handed off at 06:32 PT ahead of schedule
  (Ben tapped send-now) and is still not confirmed in Muse Mail
  (newest outbound is the 06:31 live check, SUBMITTED), so per the
  never-resend-uncertain rule NO second digest was sent this run.
  Tests 28 (Ersatzlieferung) and 29 (Kulanz) landed bundled since the
  06:32 digest and carry into the next digest/flow. Next digest
  2026-12-17 07:00 PT unless Ben replies sooner.
- 07:09 PT upgrade run, queue 20aa done: Ratenzahlung /
  Stundung, German first. "Kann ich die Rechnung in Raten
  zahlen?" and "Bitte um Stundung / Zahlungsaufschub" now
  draft a Sie-form reply — Rechnung/Auftrag, Ratenzahlung/
  Stundung, Raten/Beträge/Termine (incl. Zinsen/Gebühren)
  and Voraussetzungen/nächster Schritt stay placeholders, so
  approval blocks until Ben (the owner) fills them and Helm
  never grants installments or a deferral and never names a
  rate, date, interest or fee unchecked. Beats Rechnung/
  Anzahlung wording (the old deposit test sample that
  mentioned Ratenzahlung now gets this better draft; sample
  updated), a Beschwerde and a Widerruf still get their own
  drafts, negations do not trigger it. English twin, all 3
  tones, bucket Rechnung & Zahlung. Core + free generator
  now 40 scenarios / 480 drafts byte-identical. 187
  core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly touches practice
  servers, not this code, no clash. No email handed off:
  earlier test emails and the digest send are not confirmed
  in Muse Mail, so test 30 is bundled into the System
  Document (flood guard). Next: 17 morning package near
  08:00 (one more scenario only if a run lands before it).
- 07:24 PT upgrade run, queue 20ab done: Skonto / Zahlungsart,
  German first. "Gibt es Skonto auf die Rechnung?
  Frühzahlerrabatt möglich?" and "Welche Zahlungsart geht —
  Kreditkarte oder PayPal? Bankverbindung?" now draft a
  Sie-form reply — Rechnung/Auftrag, Skonto/Zahlungsart,
  Skontosatz/Skontofrist/Betrag and Zahlungsweg/
  Bankverbindung/nächster Schritt stay placeholders, so
  approval blocks until Ben (the owner) fills them and Helm
  never grants Skonto, names a rate or deadline, or invents
  bank details unchecked (a test proves no percentage or
  IBAN-shaped number appears). Beats Rechnung/Kulanz wording
  ("Frühzahlerrabatt" contains "rabatt"; the old deposit
  test sample that mentioned Skonto now gets this better
  draft, sample updated), a Beschwerde and a Widerruf still
  get their own drafts, negations do not trigger it. English
  twin, all 3 tones, bucket Rechnung & Zahlung. Core + free
  generator now 41 scenarios / 492 drafts byte-identical.
  190 core+parity + 8 generator tests pass. Staging only,
  nothing deployed; practice-apps hourly touches practice
  servers, not this code, no clash. No email handed off:
  earlier test emails and the digest send are not confirmed
  in Muse Mail, so test 31 is bundled into the System
  Document (flood guard). Next: 17 morning package near
  08:00 (one more scenario only if a run lands before it).
- 07:39 PT upgrade run, queue 20ac done: Versandkosten /
  Mindestbestellwert, German first. "Wie hoch sind die
  Versandkosten? Versandkostenfrei ab wann?" and "Gibt es einen
  Mindestbestellwert?" now draft a Sie-form reply instead of a
  delivery-time or quote draft. Order/item, shipping costs/
  minimum order, amount/threshold and applies-to/next step
  stay placeholders, so approval blocks until Ben (the owner)
  fills them and Helm never grants free shipping or names an
  amount unchecked. Two bugs caught by its own tests and fixed
  same run: "Versandkosten" contains "kosten", so the extra
  price line fired on top; and "versand"/"shipping" made a
  Beschwerde mentioning Versandkosten draft delivery-time
  instead of complaint. English twin, all 3 tones, bucket
  Lieferung & Auftrag. Core + free generator now 42 scenarios
  / 504 drafts byte-identical. 193 core+parity + 8 generator
  tests pass. Staging only, nothing deployed. No email handed
  off: earlier sends unconfirmed, so test 32 is bundled into
  the System Document per the flood guard. Next: 17 morning
  package near 08:00.
- 07:54 PT upgrade run, queue 17 done: morning package finished.
  HELM-MAIL-VS-HELM-PLUS.md and WEBSITE-TRUTH-CHECK.md rewritten
  (they still said prototype / not open — superseded by the
  00:15 PT live launch and Ben's 00:30 PT Helm Plus $79 waitlist
  rule), TEST-RESULTS.md final section appended, price-raise
  criteria proposed, six exact morning choices listed for Ben
  (merge staged pages/generator, confirm definition, answer
  PENDING rules, unconfirmed sends, privacy placeholders/legal,
  price criteria). Suites re-run fresh: 193 core+parity + 8
  generator tests pass; 42 scenarios / 504 drafts. Staging only,
  live site untouched, no email handed off (flood guard; digest
  send still unconfirmed at 07:00 PT, tests 12+13-16 submitted
  03:43-03:44 PT, nothing resent). Next run after 08:00 PT:
  remove cron helm-mail-upgrade-15m and report; daily digest
  cron stays; tracked item stays open for Ben's decisions.
- 2026-12-16 08:05 PT Ben: Helm Mail takes care of literally all business stuff — case system, Health Stories, probably more; great practice to make it good. Merge of staged pages/generator approved 08:04 PT, in progress preserving live Stripe links.
- 08:09 PT upgrade loop final run (after 08:00 PT stop): morning
  package verified complete (queue 17 done 07:54 PT); suites re-run
  fresh this run, 193 core+parity + 8 generator tests pass, 42
  scenarios / 504 drafts. Ben's 08:04 PT merge approval (logged
  08:05 PT, preserving live Stripe links, in progress in the deploy
  lane) supersedes morning choice 1; his 08:05 PT scope note (Helm
  Mail takes care of all business stuff — case system, Health
  Stories, probably more) is practice direction, not a website
  claim. Cron helm-mail-upgrade-15m removed this run per the stop
  condition; daily helm-mail-morning-digest stays (next
  2026-12-17 07:00 PT). Tracked item stays open: definition,
  PENDING test 4-32 rules, unconfirmed sends, privacy
  placeholders/legal review, and price criteria still Ben's.
  No email handed off, live site untouched by this loop.
- 2026-12-16 ~08:05-08:15 PT Ben approved merge. Nine-bucket 3x3 cards EN/DE + focus-visible accessibility merged INTO live helm-mail pages (staged waitlist pages NOT overwritten; live Stripe 14-day links, big logo, standard font, Helm Plus $79 waitlist, German fixes preserved; bucket CSS restyled to live dark theme). One push_files snapshot, 1 approval card, commit c7f8f43a9b996e47180a699be17cf812552bdf86 on werkbank-tools.github.io main (head before 35881ef). Verified live: 9 buckets each EN/DE, Stripe links byte-identical. GENERATOR BLOCKER: live generator is NOT in this repo — it is served from separate repo werkbank-tools/startup-test-pages (us/helm/email-reply-generator.html EN, de/helm/antwort-vorlagen-generator.html DE, head 75311cf). Merged 42-scenario generator files prepared with live canonical/hreflang/OG head preserved at hidden_files/live-merge-2026-12-16/generator-merged/ — needs ONE more push (1 more approval card) to that repo on Ben's go.
- 2026-12-16 08:13 PT Ben go: 42-scenario generator pushed to werkbank-tools/startup-test-pages commit 2751acf9ef504a12215ee95348cf31ef7d8460e0 (EN us/helm/email-reply-generator.html, DE de/helm/antwort-vorlagen-generator.html), 1 approval card approved, read-back verified byte-identical to merged files.
- 2026-12-16 08:42 PT practice run: TEARDOWN-RESETUP-DRILL-V2.md in files/practice/ — timed pass/fail drill, dead-air rule, delta-only re-ask; simulated, no email (no Ben reply to 06:31 test), zero GitHub. Detail: hidden_files/PRACTICE-LOG.md.
- 2026-12-16 22:44 PT helm-design-finish-overnight run 1: disk audit + live check, nothing deleted/sent. Full Disk Access still NOT granted (comms.log authorization-denied restart loop 22:27/22:41/22:44 PT, no Settings window open); Mail poll 90s-timeout every ~2 min since 22:18 PT blocks status-email proof. Safe-clear candidates named with sizes (Ollama+Gemini update caches ~457 MB, Playwright ~460 MB, HuggingFace ~967 MB); biggest consumer Ollama models ~9.70 GB (Ben's call). Detail: hidden_files/HELM-DESIGN-FINISH-OVERNIGHT.md.
- 2026-12-16 23:44 PT helm-design-finish-overnight run 2: Mac offline
  (last seen 21:56 PT), so disk/access/email proof not re-checkable.
  Item 5 bugs fixed + tested in staging (Systemstatus/Leuchtfeuer
  English-above-German, German calendar line + Uhr times, unchecked
  cards no longer say "Not connected yet", plain mailbox times);
  11 tests pass incl. canonical live renderer. Not deployed — deploy
  helm_design_replies.py only when Mac returns. Detail:
  hidden_files/HELM-DESIGN-FINISH-OVERNIGHT.md.
- 2026-12-17 07:00 PT morning digest run: read System Document, practice
  log (263 tests, status-parsing + morning-brief pending fixes overnight),
  PENDING register, overnight design-finish log; Muse Mail checked —
  newest inbound service notices only, no Ben reply/status command, no
  drafts for Freigabe. Digest generated in Helm design (sun masthead,
  gold #eea43e, no retired orange) at hidden_files/digest-2026-12-17/
  (digest.html + digest.txt twin): Das Wichtigste = Mail.app polling hung
  all night, status-email proof blocked on quit/reopen; needs today
  (Mail.app reopen, Full Disk Access confirm, optional Playwright unlock
  + one GitHub push), overnight handled, status use-case step by step,
  library Q1-Q5 oldest-first with defaults (ack draft-first, good-news
  ping, quiet hours, unsure-at-night, $ vs €), improve/add/watch +
  connector recovery step, German-American with translation at bottom.
  ONE digest handed to mail worker for Ben's iCloud routing address
  (not Gmail, address not printed); send outcome pending mail worker —
  not resent. No Ben answers to file this morning.
- 2026-12-18 07:00 PT morning digest run: read System Document, practice log (hourly runs overnight, 301 tests pass at 06:44 PT), PENDING register; Muse Mail checked (15 newest, fields only) — no new Ben reply / status command since his 2026-12-17 18:28 PT reply about the black letterhead colour (already answered by another lane 18:39 PT, newest outbound); no answers to file, no rule confirmed, no drafts for Freigabe, Q1–Q5 still PENDING with defaults running. Lean Black Mono digest built (Das Wichtigste max 3 one-line bullets, needs-you 1 item, handled 3 lines, Q1–Q5 one line each, improve/add/watch one line each, no use-case flow — nothing new to teach; German-American, translation at bottom) at hidden_files/digest-2026-12-18/digest-mono.html + digest-mono.txt. ONE digest handed to mail worker for Ben's iCloud routing address (not Gmail, address not printed); send outcome pending mail worker — not resent.
- 2026-12-18 15:51-16:05 PT Ben order (side chat): he emailed Helm asking for the morning and evening digest; Helm said 4 of his 5 inboxes are not connected; Muse to check if that is true and build the digests in manually as a library so he can talk to Helm right now and fix the mailboxes. CHECKED: Helm is right — full Helm mailbox history (44 messages) holds zero test words and zero forwarded mail from any of the five inboxes; no inbox was ever connected by forwarding. The 1 working door is Helm/iCloud as routing (digests land on Ben's iCloud, his replies return; proven 2026-12-17/18), not a forwarded inbox. BUILT: hidden_files/helm-mail-upgrade/helm_digest.py — parse_digest_command / answer_digest_command (morning / evening / both, EN+DE, loop-guarded, normal mail never swallowed, missing builder refused not silently skipped), FIVE_INBOXES registry (both published test-word sets accepted, short form primary), inbox_connection_systems (connected only on real test-word/forward proof, else not-connected + its one connect step), DIGEST_LIBRARY entries. test_helm_digest.py 23 tests; full suite 339/339 pass. Library doc: files/practice/DIGEST-AND-INBOX-COMMANDS.md. Wired into the instructions of helm-mail-hourly-email-test, helm-mail-morning-digest and helm-mail-evening-digest crons. Ben's just-sent message had NOT arrived in the Helm mailbox as of 15:53 PT; helm@helm.cool is send-only (Resend receiving off, no MX) — mail sent there cannot be answered. No email sent, no GitHub.
- 2026-12-18 16:04-16:10 PT Ben ordered on-demand both digests in chat. Morning on-demand digest SENT (mail worker confirmed, to Ben's iCloud only, Black Mono + real K logo, subject "Helm Mail — Morgenbericht, Freitag 18. Dezember 2026 (auf Befehl)"). Evening on-demand digest NOT sent: mail service blocked it, daily proactive-message limit 429 for the recipient, worker confirmed no message sent; not retried per the standing limit rule. Built copies saved in hidden_files/digest-2026-12-18-ondemand/ (morning/evening, html+txt). Unblocks when Ben replies to the morning digest (reply send) or the limit resets; the scheduled 21:00 Abendbericht remains in place.
- 2026-12-18 16:18 PT Ben correction: the on-demand morning digest sent at his 16:04 order was WRONG — built by hand on his K letterhead, all in German, short status-note content. Root cause: the digest cron bodies carried a "Black Mono letterhead for Ben's digest" rule written by a morning lane (2026-12-18 letterhead rollout), which overrode the design of record. Ben: the morning digest is the laid-out Helm Mail digest — sun masthead, Helm gold on blue-black, English-led German-American, the whole brief (masters-gallery 06-morning-digest + the digest sent 2026-12-17); the K letterhead has nothing to do with it. Fixed same day: corrected on-demand morning digest rebuilt with helm_email_design.py (sun verified, no letterhead, full brief) in hidden_files/digest-2026-12-18-ondemand/morning-corrected.html/.txt; HELM-ENGINE-STANDARD.md rule corrected; BOTH digest cron bodies rewritten (design paragraph replaced, letterhead confined to letters Helm writes FOR Ben); MEMORY.md corrected. Corrected copy not emailed yet (mail daily limit + it is 29 KB via the renderer; Ben shown the preview in chat first).
- 2026-12-18 16:25 PT Ben round 2: the corrected digest is the base ("start with this, get this right"). Three builds landed same turn in helm_digest.py (suite 339 -> 356 tests, all passing): (1) FUNCTIONS — "what can you do"/"was kannst du" is a command answered from a registry of only real functions (functions_text). (2) ACTIONS — digest end-buttons are now recommendation actions: ACTION_KINDS catalogue (connect-gmail/connect-inboxes ben-step, look-into-inboxes/run-defaults/update-me auto), digest_actions() prints one button per open item + "Do all actions" last, parse_action_command()/plan_actions() run them with modes as rails (do-all never upgrades a draft into a send); corrected morning preview rebuilt with the five buttons. (3) REPLY STYLE — Ben got a text reply rendered pink; checked every outbound mail today: no pink in anything Helm sent (white/grey or Helm gold only), so the colour was added on the reading side; standing fix gated in code: check_reply_style() — text replies go out as true plain text (no HTML part), designed replies token colours only, letters Black Mono only; any other colour blocks the send. Wiring: hourly mail-check body rewritten (command order digests -> functions -> actions -> inbox proof, style gate before any send, stale "Abendbericht Black Mono" line removed); both digest jobs now mandate digest_actions buttons + the style gate. Test flow armed: Ben replies to any earlier Helm email with "send me a morning digest" / "send evening" and the hourly check (next ~16:44) answers in-thread with the real digest; his reply also re-opens the mail limit for the answer.
- 2026-12-18 ~16:56 PT SIZE LIMIT found the hard way: Ben's reply ("Send again") landed and the mail worker tried to answer with the corrected morning digest — the send FAILED, nothing went out: helm_email_design.render() output is 31.6 KB HTML + 3.9 KB text and the Muse Mail send path refuses a combined state above ~20 KB. Root implication: any future digest built with the full renderer would fail the same way at send time. Fix built same turn: build_lean.py renders the SAME doc in the same design with compact markup (no style block, inline styles carry it, short font stacks) -> morning-corrected-lean.html 13,559 bytes + canonical text twin 3,878 = 17,437 combined; style gate passes, content parity verified (every section/bullet/button; most_important <b> lead-ins preserved raw like the canonical renderer). Send of the lean copy is queued behind Ben's next words (the mail task can only continue on his message) — offered as a one-tap option in chat.
- 2026-12-18 17:02 PT SENT: the corrected morning digest went out to Ben as a reply in his "Send again" thread (message 1530813010119180, thread 1530750850125396) — lean rendering, HTML 10,449 bytes, same design/content/text twin, reply-style gate passed clean before the send. The on-demand loop is now proven end to end: Ben replies -> Helm answers in-thread with the real digest in the laid-out design.
- 2026-12-18 19:03 PT Ben caught the evening digest's scope bug: the 18:44 on-demand Abendbericht went through ONLY Helm Mail itself (five inboxes, Gmail step, Q1–Q5) — "it was supposed to go through all these different things; it's doing none of that." Checked and confirmed: both the on-demand builder and the 21:00 job drew their content only from the System Document, the practice log, and mail state, so the brief could only ever talk about mail, despite HELM-ENGINE-STANDARD.md defining the Abendbericht as all systems, the day's scope. FIXED same turn: ALL-SYSTEMS SCOPE paragraph written into the helm-mail-evening-digest job (gather today's daily memory file + today's LOG.md/KEY-FINDINGS.md entries across the active goal workspaces + mail state for the mail card; every system contributes its card in engine order; no-reading systems get one plain sentence; practice-log-alone self-check) and into the hourly mail check's digest command; input rule added to HELM-ENGINE-STANDARD.md. Verified by reading the evening job back. Tonight's 21:00 run is the first under the fix. The 18:44 narrow copy Ben approved in the other chat still stands as approved; a corrected all-systems edition for today was built separately (hidden_files/digest-2026-12-18-ondemand/evening-full-1903) and offered to Ben, not sent on the narrow copy's yes.
- 2026-12-18 19:33 PT Ben tapped "apply the same fix to the morning digest too" and, in the same minute, said he had started a second Helm Mail chat (474acbd5) because he thought this lane was screwing it up — "we gotta fix this right now." Morning fix applied and verified by read-back: ALL-SYSTEMS SCOPE paragraph in helm-mail-morning-digest (overnight scope: yesterday-evening + overnight daily memory, today's goal-workspace LOG/KEY-FINDINGS, mail card from practice log + mail.status; practice-log-alone self-check), "each morning" line and digest-commands paragraph updated to match. First fixed morning run: 2026-12-19 07:00 PT. The parallel chat was sent a coordination note standing it down from editing the digest jobs/files (one lane, this one); its design and colour points (cards closer to the app, dark/light choice, digest colours locked, custom letterhead colours) are recorded as Ben's product decisions to settle, not built tonight.
- 2026-12-18 19:34 PT Ben tapped "send the corrected all-systems evening brief now." Attempted exactly once as a NEW email (own subject, not a thread reply — the 19:05 narrow copy had landed inside the Morgenbericht thread under a Re: subject, part of why it read wrong): mail service refused, daily proactive-message limit (429), nothing sent. Not retried, no fallback, content unchanged, per the standing limit rule. Options put to Ben: send it tonight as a reply in his digest thread (replies to his inbound are not blocked — proven 17:02 and 19:05; downside: Re: subject), or tomorrow as its own email when the limit resets.
- 2026-12-18 19:40 PT SENT: Ben chose the in-thread route; the corrected all-systems evening brief went out as a reply in his digest thread (message 1531021050098376, thread 1530750850125396), to Ben only, exact evening-full-1903.html/.txt unchanged. It carries the thread's Re: subject, as he chose after the new-email attempt hit the daily proactive limit.
- 2026-12-18 19:50 PT Ben settled the reply-design question: yes, cards in email are possible and adopted — every Helm answer (replies, status, step-by-step action answers) is designed as cards in the customer's light/dark scheme (Ben: dark, the Helm app colours), plain-text-only retired except one-line replies, wording clarity pass; letterhead per-email opt-in only (Helm asks first). Written into THEME-SYSTEM.md (19:50 refinement section), HELM-ENGINE-STANDARD.md, the hourly job's REPLY STYLE paragraph, and MEMORY.md. The held connect-Gmail reply for his 19:42 Gmail mail (resend confirmation asked in chat) is still awaiting his yes.
- 2026-12-18 20:12 PT Ben confirmed ("go ahead and fix that now"): the held connect-Gmail reply was rebuilt under the 19:50 rule — designed dark Helm cards, inline styles, one step per card, plain-text twin, no letterhead — and SENT to Ben at his Gmail as the reply to his 19:42 mail (message 1531065003427314). First live send under the new reply-design rule. Still Ben's step: Gmail forwarding setup + a HELM-GMAIL-START mail; no inbox has connected yet.
- 2026-12-18 20:40 PT Ben ordered the live email tests started NOW (supersedes the other lane's wait-for-21:00 park; that lane notified to stay stood down). Test plan: ~/workspace/helm-mail-digest-fix-2026-12-18/TEST-PLAN.md. Tests 1–2 count as run tonight in corrected form (17:02 corrected morning digest reply; 19:40 corrected all-systems evening brief — known flaw: Re: thread subject). Loop opens at test 3 ("what can you do"); Ben sends each test email, the hourly checker answers in-thread (manual cron runs to keep it fast), each answer checked against its pass line here.
- 2026-12-18 21:00 PT scheduled Abendbericht run: all-systems gathering done first (daily memory 2026-12-18, CFO/Treasury log, Helm Open weekend log, Vitruvian/Press state from the day's record, Helm Mail practice log + Muse Mail state). Mail check: newest inbound is Ben's 20:49 PT "what can you do" (live test T3, its plain-text functions answer is the newest outbound in that thread); no test word / forwarded mail / Gmail confirmation code arrived — all five inboxes still not-connected on proof, iCloud routing only. Built the scheduled edition in hidden_files/digest-2026-12-18-ondemand/build_evening_2100.py: Helm design of record, NO sun, NO letterhead, inline critical colours (the 19:40 shared-CSS copy is why Ben saw all-text), plain sentences, no badges/labels/count-speak. Content updates since the 19:03 corrected brief: live tests are Muse-driven per Ben's 20:40 order (T3 passed), Vitruvian live merge installed 19:10 with server restart parked at Ben's word, reply-design + letterhead opt-in settled 19:50, first designed connect-Gmail card sent 20:13 — FLAGGED in the brief itself: that card names helm@helm.cool (send-only, no MX) as the forwarding address, correction owed and not sent, Ben asked which address the corrected card should name; Shorts link-direction fix approved but blocked on Ben opening the Buck Chrome profile; Helm Open Block 7 done 20:00 + cadence now every 5 minutes, Semafor real connect waiting on Ben; Vitruvian library 99 records staged, not deployed (toxin-drift suite failure stands). Actions offered via digest_actions: connect-gmail, look-into-inboxes, run-defaults, update-me (+ Do all actions). check_reply_style: no problems. Sizes: HTML 13,269 B + text 6,900 B = 20,169 B combined, under the send cap. Send handed off via mail.handoff as ONE new email to Ben only (subject "Helm Mail — Evening digest, Friday December 18, 2026"); send confirmation pending the mail worker at log time — not claimed sent, never resend a succeeded/uncertain send.
- 2026-12-18 21:15 PT SENT: tonight's scheduled Abendbericht (evening-2100.html/.txt, as the 21:00 run built it, unchanged) went out as a reply in Ben's digest thread (message 1531155240084957) after the proactive send hit the daily limit and Ben chose the in-thread route at 21:13 PT. T10 evening half: built on schedule under the all-systems fix; delivery via reply route, Re: subject as chosen.
- 2026-12-18 21:48 PT Ben's feedback on the expanded functions list (v3): PINGS are a headline feature — big in the list and in the sign-up intro (customer names what matters at setup, Helm names its defaults, customer adds); keep taking PICTURES of every step/design for the website/marketing (he'll cover that at the end). Status/mail status good; actions/do-all perfect. CUSTOMER SERVICE: separate section, a trained add-on — Helm chief of staff runs the email side and coordinates bots on other channels (his setup: K Systems + Health Stories); marketable if done at a high level. CALENDAR & FAMILY: big one — calendars still unconnected and untested; he wants live calendar tests (Helm books automatically from mail) added to the loop. Drafts & letters: key, flesh out. Connect-an-inbox: never worked for him — bug-test it. REDO ordered (v4): the marketed key functions on top, bigger, separated, in real cards — his key set: customer service, morning+evening digests, pings, daytime log. v3's lean renderer had flattened the cards; restore them. v4 rebuild + tests T11 (calendar) and T12 (connect bug test) commissioned.
- 2026-12-18 21:57 PT TEST 3 PASSED: Ben approved functions list v4 — text and design both correct. The registry is now 24 entries, two tiers (Big Four on top: Pings, Morning & evening digests, Daytime log, Customer service as the trained add-on), real cards restored, 19,956 bytes combined, suite 364/364. This is the functions answer Helm gives from now on.
- 2026-12-18 22:31 PT Ben reframed STATUS (and the cockpit rule with it): At a glance is LITERALLY the first thing; after it, ACTION CARDS one after another — status is about action ("here are all the actions, the things we could do"), not a report; the not-connected detail prose is demoted to small print. v2 had Most important + buttons above the cockpit and prose cards below — wrong order. T4 v3 rebuild commissioned: cockpit first, one action card per actionable item (working systems get no card), detail minimal, German summary at the bottom; ordering rule goes into HELM-ENGINE-STANDARD.md.
- 2026-12-18 23:28 PT TEST 4 PASSED: Ben approved status v3 — text and design both correct. The status answer is now: cockpit (At a glance) literally first, then action cards only (working systems get no card), buttons under the cards, German summary last. The cockpit-first + action-cards ordering is written into HELM-ENGINE-STANDARD.md as the standing pattern. Tests closed so far: T1 morning digest PASS, T2 evening digest (subject fix in, retest on next on-demand ask), T3 functions list PASS (24 entries, Big Four on top), T4 status PASS.
- 2026-12-19 00:13 PT TEST 5 PASSED: Ben approved helm-mail-status v2 — text and design both correct. The card now carries the gold "Fix all of this" lead card, and the ACTION LOOP is built into the engine (report → do-all → updated report from a fresh state read, never a faked run; waiting items narrow to Ben's one remaining step). Remaining step commissioned same turn: wire the hourly job to call run_action_loop with its real executors so a tap runs it live. Also from T5: a real engine bug was found and fixed — the helm-mail scope had been dropping all five inboxes and answering "everything is running."
- 2026-12-19 00:21 PT GPT HANDOFF approved: Ben judged the Connect Gmail handoff brief and the T5 v3 card both correct. "Give this to another GPT" is now a named Helm Mail function (registry, Actions group): mail-only Helm writes a self-contained brief (job, exact steps, done-looks-like, report-back, rails) for anything beyond mail; the loop records delegation as handed-off, and the proof stays Helm's (a connection counts when the test word lands, not on the GPT's word). Wiring the hourly job to answer "handoff" live commissioned same turn.
- 2026-12-19 01:17 PT overnight loop B3 done: HELM-VS-PLUS.md in ~/workspace/helm-mail-digest-fix-2026-12-18/ — customer-facing Helm Mail vs Helm Plus comparison (Mail = mail alone; Plus = connected systems, screen-side help, deeper automation), Big Four first, full 25-entry split table, honest limits, 3 open points for Ben (publish rule vs comparison, the two Plus entries, price lines deferred to B4). Registry: all 25 FUNCTIONS entries carry "tier" (23 mail, 2 plus: status, status_app); functions answers can be given per tier; default answers byte-identical; suite green (digest 67, status 55, core 236, design OK, parity 8). Next block: B4 marketing copy.
- 2026-12-19 05:36 PT OUTBOUND LEG ROOT-CAUSED AND CLEARED (Ben's direct order): the 13 stuck answers were not a queue or engine problem — mail-worker sends are approval-gated CLI execs whose cards timed out unapproved (Beacon 03:47 PT the recorded corpse) or whose worker turns never reached a send, and the never-re-hand-off rule froze them for 8+ hours. All 13 replies executed once each via the CLI reply path with the exact approved files, Ben approving each card; every thread verifies with exactly one outbound (ids in BUG-TEST-2026-12-19.md). Fresh end-to-end proof: Gmail "status" 05:33:35 → inbound 1531838800016601 → answer 1531841813349633 landed in ~2 min. Standing risk flagged for Ben: unattended worker sends still die silently on a card timeout — a send-approval mechanics fix, not a Helm engine fix.
- 2026-12-19 05:37–06:02 PT ALWAYS-ALLOWED SEND PATH WIRED (Ben's explicit order 05:36 PT, tapped in chat): the durable Allow grants for Muse Mail messages.send were verified live in permissions (three durable grants), but worker sends ran as card-gated CLI execs — that mismatch was the freeze. All three jobs rewritten and verified by read-back: (1) helm-mail-hourly-email-test gained a SEND PATH — ALWAYS-ALLOWED paragraph (every reply to Ben goes via mail.handoff and the worker sends through the Muse Mail connector send path messages.send, never a `muse-mail` CLI exec; Ben's standing order recorded: replies to Ben are always-allowed; connector-path failure is a same-run reported blocker, never a silent CLI fallback) and an UNFREEZE RULE paragraph (a handoff whose send NEVER EXECUTED — card timed out or worker turn never reached a send — is re-driven once per run until it lands and is NOT a resend; an EXECUTED send with uncertain outcome is still never resent; mail.status checked before every re-drive; a timed-out card is reported in PRACTICE-LOG the same run, never silently; the rule expressly governs the (2b) brief and (3) follow-up holds and overrides the old never-re-hand-off reading). (2) helm-mail-morning-digest and helm-mail-evening-digest each gained the same SEND PATH + UNFREEZE paragraph after their send paragraphs; morning/evening verified byte-exact by diff, hourly verified by read-back (the language lane's (2c) section landed on top minutes later — both changes intact). LIVE PROOF: fresh "status" from Ben's Gmail sent 05:40 PT (inbound 1531849140015567, thread 1531849136682234); manual hourly run 39ed657b built the full status card, style-gated clean, saved hidden_files/status-answer-0540/, handed off via mail.handoff (worker conversation 99a9ef10) with no CLI exec. NO APPROVAL CARD APPEARED at any point — permissions.list_pending empty at every check and permissions.history shows no request after 13:43:02 UTC (handoff ~13:44 UTC). The 05:44 scheduled run also applied UNFREEZE correctly in the wild: re-drove the 21:10 status thread exactly once (never executed), refused to re-drive 22:10 (landed standalone answer exists), made no duplicate handoff for the merely-pending 05:40 answer. OPEN at log time: the 05:40 proof reply had not yet landed in its thread as of 06:02 PT — worker-side completion latency, not a card block; a status nudge was handed to the worker conversation, and the UNFREEZE rule re-drives it on the next run if the worker reports it never executed. Full record in TEST-RESULTS.md (~/workspace/helm-mail-digest-fix-2026-12-18/).
- 07:00 PT MORNING DIGEST 2026-12-19 (scheduled run): all-systems gathering done first (daily memory 2026-12-18 + 2026-12-19, goal LOG/KEY-FINDINGS, PRACTICE-LOG, MORNING-SUMMARY) — mail is one card among the rest, self-check passed. Lean digest built in hidden_files/digest-2026-12-19-morning/ (build_lean.py): Das Wichtigste 3 lines (no inbox connected on proof / Vitruvian staged 139 live 108, deploy gate closed on toxin drift / Helm Open chooser held on Bug 13 Beacon ruling); ENTSCHEIDUNGEN = Q1–Q5 with copy-paste line + Beacon A/B + calendar-connect A/B + Vitruvian-deploy A/B; ERLEDIGT 3 lines (flush-out B1–B9 done, calendar + CS libraries wired, language switcher + registry 29, suite 506 green); plain-sentence lines for K/IBKR paper, Press, CFO, Helm Store Portion 1, Health Stories funnel, Saints/Silk Road/Confucian/Lore. Design: E3 soft gold + Horizon Lines masthead, no K letterhead, German summary at bottom, language-switch footer line. Action buttons via digest_actions: offered ids [connect-gmail, connect-inboxes, run-defaults, update-me] + Do all actions. check_reply_style designed = clean. Combined 19,236 B < ~20 KB cap. Mailbox check at run start: no new Ben reply since the 02:50 PT commands; newest outbound is the 06:19 PT status answer (SUBMITTED — recent sends landing again; older stuck threads still not claimed landed). HANDED OFF to the mail worker for send via the Muse Mail connector path to Ben's iCloud routing address (handoff chat-e008bf63-4e97-5a44-b749-5e510c623cba); send outcome not yet confirmed at log time — UNFREEZE rule applies if it never executed. No GitHub.
