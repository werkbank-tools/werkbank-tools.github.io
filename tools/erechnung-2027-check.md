---
title: E-Rechnung 2027: when must your German business send e-invoices?
url: https://werkbank-tools.github.io/tools/erechnung-2027-check.html
lang: de
---

# E-Rechnung 2027: when must your German business send e-invoices?

Every German business must be able to receive B2B e-invoices since Jan 1, 2025. Sending becomes mandatory on Jan 1, 2027 above €800,000 prior-year turnover and on Jan 1, 2028 for all B2B invoices. Enter your turnover to get your date; optionally validate EN 16931 fields.

**DE:** E-Rechnung-Pflicht 2027: Ab wann müssen Sie E-Rechnungen senden? — Empfangen müssen alle Unternehmen B2B-E-Rechnungen seit 01.01.2025. Die Versandpflicht gilt ab 01.01.2027 bei mehr als 800.000 € Vorjahresumsatz und ab 01.01.2028 für alle B2B-Rechnungen. Umsatz eingeben, Datum erhalten; optional Pflichtfelder nach EN 16931 prüfen.

- Tool id: `erechnung_2027_check` (BelegBote: German E-Rechnung 2027 mandate & EN 16931 validator)
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/belegbote/e-rechnung-2027-pflicht-checker.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/erechnung_2027_check` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Check whether a German B2B business must send or receive e-invoices (XRechnung 3.0 / ZUGFeRD 2.x, EN 16931) under the Jan 1, 2027 (>800k EUR) and Jan 1, 2028 mandates, and optionally validate mandatory EN 16931 Business Terms (BT-1..BT-44).

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `prior_year_turnover_eur` | number | string | yes |  | Prior-year turnover in EUR |
| `b2b` | boolean | no | default: true |  |
| `kleinunternehmer_19` | boolean | no | default: false |  |
| `invoice_amount_gross_eur` | number | string | no |  |  |
| `public_sector_buyer` | boolean | no | default: false |  |
| `invoice_fields` | object | no |  |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "prior_year_turnover_eur": 950000,
  "b2b": true
}
```

Response:

```json
{
  "receive_mandatory_now": true,
  "send_status": "E-Rechnungspflicht für Umsätze ab 01.01.2027",
  "send_deadline": "01.01.2027",
  "reason": "Für Umsätze ab 01.01.2027 müssen B2B-Rechnungen im EN-16931-Format (XRechnung oder ZUGFeRD) gesendet werden, weil der Vorjahresumsatz über 800.000 € liegt. Für Umsätze aus 2025 und 2026 gilt eine Sonderregel: Laut BMF darf dafür noch bis 30.06.2027 eine sonstige Rechnung (Papier immer, PDF mit Zustimmung des Empfängers) ausgestellt und übermittelt werden. Maßgeblich ist, wann die Leistung ausgeführt wurde, nicht, wann die Rechnung geschrieben wird. Das Gesetz selbst nennt für diese Rechnungen den 31.12.2026.",
  "transitional_rules": "Für Umsätze aus 2025 und 2026: sonstige Rechnung (Papier immer, PDF mit Zustimmung des Empfängers) noch bis 30.06.2027, laut BMF. Das Gesetz (§ 27 Abs. 38 UStG) nennt 31.12.2026. Maßgeblich ist, wann die Leistung ausgeführt wurde, nicht, wann die Rechnung geschrieben wird.",
  "sources": [
    "§ 14 UStG: https://www.gesetze-im-internet.de/ustg_1980/__14.html",
    "§ 27 Abs. 38 UStG (Übergangsregelungen, Gesetz nennt 31.12.2026): https://www.gesetze-im-internet.de/ustg_1980/__27.html",
    "BMF: Fragen und Antworten zur E-Rechnung (u. a. 30.06.2027): https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html",
    "DStV: E-Rechnung, Mehr Klarheit durch das BMF (BMF-Schreiben vom 03.12.2026): https://www.dstv.de/artikel-pool/tb-001-27-hs-e-rechnung-bmf-schafft-klarheit"
  ],
  "recommended_formats": [
    "ZUGFeRD 2.x (EN 16931 — PDF + eingebettetes XML, ideal für B2B)",
    "XRechnung 3.0 (reines XML, Pflicht für öffentliche Auftraggeber)"
  ],
  "en16931_field_check": null,
  "note": "Hinweis: Allgemeine Information zur E-Rechnungspflicht in Deutschland (EN 16931 / XRechnung 3.0 / ZUGFeRD 2.x), keine Steuer- oder Rechtsberatung. Prüfen Sie Sonderfälle (z. B. Kleinbetragsrechnungen bis 250 €, steuerfreie Umsätze, Kleinunternehmer) mit Ihrer Steuerberatung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/belegbote/e-rechnung-2027-pflicht-checker.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
