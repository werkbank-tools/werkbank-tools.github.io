---
title: Approval gate for autonomous agents: ALLOW, HOLD_FOR_HUMAN or BLOCK
url: https://werkbank-tools.github.io/tools/bot-gate-check.html
lang: en
---

# Approval gate for autonomous agents: ALLOW, HOLD_FOR_HUMAN or BLOCK

Before an agent publishes, emails, posts, pushes code, spends money or deletes data, this deterministic gate checks reversibility, external reach, personal data and human approval, and answers ALLOW, HOLD_FOR_HUMAN or BLOCK with reasons.

**DE:** Freigabe-Gate für autonome Agenten: ALLOW, HOLD_FOR_HUMAN oder BLOCK — Bevor ein Agent veröffentlicht, mailt, postet, Code pusht, Geld ausgibt oder Daten löscht, prüft dieses feste Gate Umkehrbarkeit, Außenwirkung, personenbezogene Daten und menschliche Freigabe und antwortet ALLOW, HOLD_FOR_HUMAN oder BLOCK mit Begründung.

- Tool id: `bot_gate_check` (Werkbank Bot-Relay: Multi-bot action approval gate)
- Free web version: https://werkbank-tools.github.io/startup-test-pages/us/bot-relay/handoff-and-gate-builder.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/bot_gate_check` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Deterministic safety gate for autonomous or multi-bot workflows. Evaluates a proposed action (publish, send_email, post_social, git_push, spend_money, delete_data, read_only) and returns ALLOW, HOLD_FOR_HUMAN, or BLOCK with explicit reasons.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `action_type` | string | yes | read_only · publish · send_email · post_social · git_push · spend_money · delete_data |  |
| `action_summary` | string | no |  |  |
| `reversible` | boolean | no | default: true |  |
| `touches_external_users` | boolean | no | default: false |  |
| `has_human_approval` | boolean | no | default: false |  |
| `contains_pii` | boolean | no | default: false |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "action_type": "send_email",
  "action_summary": "Send the drafted invoice reminder to 40 customers",
  "reversible": false,
  "touches_external_users": true,
  "has_human_approval": false,
  "contains_pii": true
}
```

Response:

```json
{
  "decision": "BLOCK",
  "action_type": "send_email",
  "action_summary": "Send the drafted invoice reminder to 40 customers",
  "reasons": [
    "Action exposes PII/sensitive data to an external target.",
    "Action 'send_email' requires explicit human approval.",
    "Action is irreversible and lacks human approval.",
    "Action affects external users or public state without approval."
  ],
  "required_next_step": "Strip all PII/sensitive data before retrying.",
  "note": "Free, stateless multi-agent handoff & safety-gate helper by Werkbank. Nothing is stored or sent to a server.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/us/bot-relay/handoff-and-gate-builder.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
