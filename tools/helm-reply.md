---
title: Polite business email reply generator (German & English)
url: https://werkbank-tools.github.io/tools/helm-reply.html
lang: de
---

# Polite business email reply generator (German & English)

Pick an intent (cancel, reschedule, decline, follow up, confirm), a language and a tone (Sie/du or formal/casual), and get a short, polite reply ready to paste.

**DE:** Geschäfts-E-Mail-Antwort: höflich absagen, verschieben, nachfassen — Anliegen wählen (absagen, verschieben, ablehnen, nachfassen, bestätigen), Sprache und Ton (Sie/du), und Sie erhalten eine kurze, höfliche Antwort zum Einfügen.

- Tool id: `helm_reply` (Helm: Business email reply template (DE & EN))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/us/helm/email-reply-generator.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/helm_reply` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Write a short, polite German or English business email reply (cancel, reschedule, politely decline, follow up, confirm; Sie/du or formal/casual). Free, deterministic, nothing stored.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `intent` | string | yes | cancel · move · decline · follow · confirm |  |
| `language` | string | no | de · en; default: "de" |  |
| `formality` | string | no | sie · du · formal · casual; default: "sie" |  |
| `recipient_name` | string | no |  |  |
| `sender_name` | string | no |  |  |
| `topic` | string | no |  |  |
| `alternative` | string | no |  |  |
| `reason` | string | no |  |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "intent": "move",
  "language": "de",
  "formality": "sie",
  "recipient_name": "Frau Weber",
  "sender_name": "Jana",
  "topic": "Projekt-Kickoff",
  "alternative": "Donnerstag, 10 Uhr"
}
```

Response:

```json
{
  "language": "de",
  "situation": "Meeting verschieben",
  "subject": "Neuer Termin: Projekt-Kickoff",
  "body": "Guten Tag Frau Weber,\n\nkönnen wir „Projekt-Kickoff“ verschieben?\n\nIch könnte am Donnerstag um 10 Uhr. Wenn das nicht passt, nennen Sie mir gern zwei Zeiten, die Ihnen besser liegen.\n\nDanke für Ihr Verständnis und freundliche Grüße\nJana",
  "formality": "Sie",
  "note": "Hinweis: Die Vorlagen sind Vorschläge. Bitte vor dem Senden lesen und anpassen.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/helm/antwort-vorlagen-generator.html?s=move&utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
