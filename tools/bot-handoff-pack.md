---
title: Agent handoff contract: pass work between SI agents without losing context
url: https://werkbank-tools.github.io/tools/bot-handoff-pack.html
lang: en
---

# Agent handoff contract: pass work between SI agents without losing context

Packages a compact Markdown handoff (goal, done, open items, constraints, forbidden actions, evidence) with a trace ID and warnings for missing context, so the next agent picks up exactly where the last one stopped.

**DE:** Übergabe zwischen KI-Agenten: Kontext, Grenzen und Belege nicht verlieren — Packt eine kompakte Markdown-Übergabe (Ziel, erledigt, offen, Grenzen, verbotene Aktionen, Belege) mit Trace-ID und Warnungen bei fehlendem Kontext, damit der nächste Agent genau dort weitermacht.

- Tool id: `bot_handoff_pack` (Werkbank Bot-Relay: Multi-bot handoff contract builder)
- Free web version: https://werkbank-tools.github.io/startup-test-pages/us/bot-relay/handoff-and-gate-builder.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/bot_handoff_pack` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Package a compact, zero-dilution multi-agent handoff contract (Markdown + trace ID + missing-context warnings) when passing a task from one AI bot (e.g. Claude, Cursor, Codex, Grok) to another without losing constraints, evidence, or approval boundaries.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `from_agent` | string | no |  |  |
| `to_agent` | string | no |  |  |
| `goal` | string | yes |  |  |
| `done` | array | no |  |  |
| `open_items` | array | no |  |  |
| `constraints` | array | no |  |  |
| `forbidden_actions` | array | no |  |  |
| `evidence_urls` | array | no |  |  |
| `stop_condition` | string | no |  |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "from_agent": "Research agent",
  "to_agent": "Writing agent",
  "goal": "Draft a one-page summary of the E-Rechnung 2027 rules for a client",
  "done": [
    "Collected the official BMF sources"
  ],
  "open_items": [
    "Write the summary",
    "List the formats (XRechnung, ZUGFeRD)"
  ],
  "constraints": [
    "Plain German, max. 400 words"
  ],
  "forbidden_actions": [
    "send_email"
  ],
  "evidence_urls": [
    "https://werkbank-tools.github.io/startup-test-pages/de/belegbote/e-rechnung-pflicht-2027.html"
  ],
  "stop_condition": "Summary draft ready for human review"
}
```

Response:

```json
{
  "trace_id": "wb-20261212111120",
  "from_agent": "Research agent",
  "to_agent": "Writing agent",
  "handoff_markdown": "# Multi-Bot Handoff Contract (wb-20261212111120)\n**From:** Research agent -> **To:** Writing agent\n**Goal:** Draft a one-page summary of the E-Rechnung 2027 rules for a client\n\n## Completed (do not redo)\n- [x] Collected the official BMF sources\n\n## Next Actions\n- [ ] Write the summary\n- [ ] List the formats (XRechnung, ZUGFeRD)\n\n## Constraints & Assumptions\n- Plain German, max. 400 words\n\n## Forbidden Without Human Approval\n- NO: send_email\n\n## Evidence & Source Links\n- https://werkbank-tools.github.io/startup-test-pages/de/belegbote/e-rechnung-pflicht-2027.html\n\n## Stop Condition\nSummary draft ready for human review",
  "estimated_tokens": 156,
  "dilution_warnings": [],
  "note": "Free, stateless multi-agent handoff & safety-gate helper by Werkbank. Nothing is stored or sent to a server.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/us/bot-relay/handoff-and-gate-builder.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
