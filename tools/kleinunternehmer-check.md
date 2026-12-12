---
title: Kleinunternehmer (§ 19 UStG): the €25,000 / €100,000 limits checked
url: https://werkbank-tools.github.io/tools/kleinunternehmer-check.html
lang: de
---

# Kleinunternehmer (§ 19 UStG): the €25,000 / €100,000 limits checked

Since 2025, the German small-business VAT exemption applies if net turnover was at most €25,000 last year and stays at or below €100,000 this year, with a separate founding-year rule. The tool also returns your remaining headroom.

**DE:** Kleinunternehmerregelung prüfen: Grenzen 25.000 € und 100.000 € (§ 19 UStG) — Seit 2025 gilt die Kleinunternehmerregelung, wenn der Nettoumsatz im Vorjahr höchstens 25.000 € betrug und im laufenden Jahr 100.000 € nicht übersteigt; für das Gründungsjahr gilt eine eigene Regel. Das Tool zeigt auch Ihren Restspielraum.

- Tool id: `kleinunternehmer_check` (WerkstattOS: German § 19 UStG Kleinunternehmer 2025/2026 checker)
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/werkstattos/kleinunternehmer-grenzen-rechner.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/kleinunternehmer_check` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Check German Kleinunternehmer eligibility under the reformed § 19 UStG thresholds (25,000 EUR net prior year / 100,000 EUR net current year, plus founding-year rule) and calculate remaining net headroom.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `prior_year_net_eur` | number | string | no |  | Prior calendar year net turnover in EUR |
| `current_year_net_eur` | number | string | yes |  | Current year net turnover so far in EUR |
| `founded_this_year` | boolean | no | default: false |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "prior_year_net_eur": 22000,
  "current_year_net_eur": 41000
}
```

Response:

```json
{
  "eligible": true,
  "status": "Kleinunternehmer nach § 19 UStG möglich",
  "reason": "Vorjahr (22.000,00 € <= 25.000 € netto) und laufendes Jahr (41.000,00 € <= 100.000 € netto) erfüllen beide Grenzen. Verbleibender Spielraum im laufenden Jahr: 59.000,00 € netto.",
  "thresholds_net_eur": {
    "prior_year": 25000,
    "current_year": 100000,
    "founding_year": 25000
  },
  "remaining_headroom_net_eur": 59000,
  "invoice_note": "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Steuerbefreiung für Kleinunternehmer).",
  "note": "Hinweis: Allgemeine Information zur Kleinunternehmerregelung nach § 19 UStG (Reform ab 01.01.2025: 25.000 € Vorjahr / 100.000 € laufendes Jahr, jeweils netto), keine Steuerberatung. Klären Sie Sonderfälle mit Ihrer Steuerberatung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/werkstattos/kleinunternehmer-grenzen-rechner.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
