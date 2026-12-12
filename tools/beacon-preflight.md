---
title: Social post checker: score a draft 0–100 with 18 checks
url: https://werkbank-tools.github.io/tools/beacon-preflight.html
lang: en
---

# Social post checker: score a draft 0–100 with 18 checks

Paste a draft for X, Instagram, LinkedIn or Facebook (English or German) and get a 0–100 score from 18 fixed checks (length, hook, link and UTM, hashtags, alt text, hype, readability, call to action and more), biggest fixes first.

**DE:** Social-Post-Check: Entwurf mit 18 Prüfungen von 0 bis 100 bewerten — Entwurf für X, Instagram, LinkedIn oder Facebook einfügen (Deutsch oder Englisch) und einen Wert von 0 bis 100 aus 18 festen Prüfungen erhalten (Länge, Hook, Link und UTM, Hashtags, Alt-Text, Übertreibung, Lesbarkeit, Handlungsaufruf u. a.), die größten Fixes zuerst.

- Tool id: `beacon_preflight` (Beacon: social post preflight (18 checks, score 0-100))
- Free web version: https://werkbank-tools.github.io/suite.html#beacon
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/beacon_preflight` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Score a draft social post (X, Instagram, LinkedIn, Facebook; English or German) 0-100 with 18 deterministic checks R1-R18: length, hook, link and UTM, hashtags, alt text, keyword, engagement bait, AI-slop words, quotes, proof number, hype claims, readability, emoji, one language, shouting, call to action. Returns the biggest fixes first. Free, offline, nothing stored.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `text` | string | yes |  | The draft post text |
| `platform` | string | no | x · instagram · linkedin · facebook; default: "x" |  |
| `language` | string | no | auto · en · de; default: "auto" |  |
| `keyword` | string | no |  | Optional keyword that should appear (first 2 lines on Instagram) |
| `alt` | string | no |  | Optional image alt text (60-250 chars) |
| `has_image` | boolean | no |  |  |
| `quotes_checked` | boolean | no |  | Set true if any quoted words were verified word for word |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "text": "New: our free Kleinunternehmer check. Enter last year and this year, see in 10 seconds if § 19 UStG still applies. No signup. https://werkbank-tools.github.io/tools/kleinunternehmer-check.html",
  "platform": "linkedin",
  "language": "en"
}
```

Response:

```json
{
  "score": 96,
  "platform": "linkedin",
  "detected_language": "en",
  "checks_applicable": 15,
  "checks_passed": 14,
  "ready_to_publish": false,
  "top_fixes": [
    {
      "rule": "R5",
      "name": "Link has complete lowercase UTM tags",
      "points": 4,
      "fix": "Add utm_source, utm_medium and utm_campaign (lowercase) so you can see what the post brought in."
    }
  ],
  "rules": [
    {
      "rule": "R1",
      "name": "Length fits LinkedIn",
      "status": "pass",
      "points": 10
    },
    {
      "rule": "R2",
      "name": "Hook: first line is short and specific",
      "status": "pass",
      "points": 8
    },
    {
      "rule": "R3",
      "name": "Points to a tool or page",
      "status": "pass",
      "points": 8
    },
    {
      "rule": "R4",
      "name": "Link style fits LinkedIn",
      "status": "pass",
      "points": 5
    },
    {
      "rule": "R5",
      "name": "Link has complete lowercase UTM tags",
      "status": "fail",
      "points": 4,
      "fix": "Add utm_source, utm_medium and utm_campaign (lowercase) so you can see what the post brought in."
    },
    {
      "rule": "R6",
      "name": "Hashtags: 0–3 for LinkedIn",
      "status": "pass",
      "points": 8
    },
    {
      "rule": "R7",
      "name": "Image alt text 60–250 chars, no hashtags",
      "status": "not_applicable",
      "points": 5
    },
    {
      "rule": "R8",
      "name": "Keyword in the text",
      "status": "not_applicable",
      "points": 6
    },
    {
      "rule": "R9",
      "name": "No engagement bait",
      "status": "pass",
      "points": 6
    },
    {
      "rule": "R10",
      "name": "No AI slop words",
      "status": "pass",
      "points": 12
    },
    {
      "rule": "R11",
      "name": "Quotes are real and checked",
      "status": "not_applicable",
      "points": 3
    },
    {
      "rule": "R12",
      "name": "Concrete proof: a number, price or time",
      "status": "pass",
      "points": 7
    },
    {
      "rule": "R13",
      "name": "No hype or unprovable claims",
      "status": "pass",
      "points": 5
    },
    {
      "rule": "R14",
      "name": "Easy to read: short sentences, no wall of text",
      "status": "pass",
      "points": 4
    },
    {
      "rule": "R15",
      "name": "Emoji: 3 or fewer",
      "status": "pass",
      "points": 3
    },
    {
      "rule": "R16",
      "name": "One language per post",
      "status": "pass",
      "points": 3
    },
    {
      "rule": "R17",
      "name": "No shouting: caps and !!!",
      "status": "pass",
      "points": 3
    },
    {
      "rule": "R18",
      "name": "One clear next step (call to action)",
      "status": "pass",
      "points": 5
    }
  ],
  "note": "Rule-based writing check, not a guarantee of reach. Runs locally; nothing is stored or sent.",
  "human_tool": "https://werkbank-tools.github.io/suite.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger#beacon"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
