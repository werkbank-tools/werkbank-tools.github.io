---
title: Bewirtungsbeleg: German business-meal receipt with the 70/30 split
url: https://werkbank-tools.github.io/tools/bewirtungsbeleg-build.html
lang: de
---

# Bewirtungsbeleg: German business-meal receipt with the 70/30 split

Builds a German business-meal receipt with the 70% deductible / 30% non-deductible split (§ 4 Abs. 5 Nr. 2 EStG), the full input-VAT note, a missing-field check and printable text.

**DE:** Bewirtungsbeleg erstellen: Pflichtangaben und 70/30-Aufteilung — Erstellt den Bewirtungsbeleg mit 70 % abziehbar / 30 % nicht abziehbar (§ 4 Abs. 5 Nr. 2 EStG), Hinweis auf 100 % Vorsteuer, Pflichtangaben-Check und druckfertigem Text.

- Tool id: `bewirtungsbeleg_build` (BelegBote: German Bewirtungsbeleg (70/30 meal receipt))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/belegbote/bewirtungsbeleg-generator.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/bewirtungsbeleg_build` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Build a German business-meal receipt (Bewirtungsbeleg) with exact 70% deductible / 30% non-deductible tax split (§ 4 Abs. 5 Nr. 2 EStG), 100% Vorsteuer note, missing-field check, and printable text.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `date` | string | yes |  |  |
| `restaurant` | string | yes |  |  |
| `attendees` | array | string | no |  |  |
| `host` | string | no |  |  |
| `occasion` | string | yes |  |  |
| `amount_gross_eur` | number | string | no |  |  |
| `amount_net_eur` | number | string | no |  |  |
| `vat_percent` | number | no | 7 · 19; default: 19 | USt.-Satz auf der Rechnung: 7 % für Speisen in der Gastronomie seit 01.01.2026, 19 % für Getränke (und vor 2026). Bei gemischten Rechnungen die Beträge aus der Restaurantrechnung übernehmen. |
| `tip_eur` | number | string | no |  |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "date": "2026-12-03",
  "restaurant": "Gasthaus Zur Linde, Hauptstr. 4, 70173 Stuttgart",
  "attendees": [
    "Jana Beispiel",
    "Tom Kunde (Kunde GmbH)"
  ],
  "host": "Jana Beispiel",
  "occasion": "Angebotsbesprechung Website-Relaunch",
  "amount_gross_eur": 86.4,
  "vat_percent": 19,
  "tip_eur": 8
}
```

Response:

```json
{
  "fields": {
    "Datum der Bewirtung": "03.12.2026",
    "Ort / Restaurant": "Gasthaus Zur Linde, Hauptstr. 4, 70173 Stuttgart",
    "Bewirtete Personen (Name, Firma)": "Jana Beispiel, Tom Kunde (Kunde GmbH)",
    "Bewirtende Person": "Jana Beispiel",
    "Konkreter geschäftlicher Anlass": "Angebotsbesprechung Website-Relaunch",
    "Rechnungsbetrag netto": "72,61 €",
    "USt. (19 %)": "13,79 €",
    "Rechnungsbetrag brutto": "86,40 €",
    "Trinkgeld (optional)": "8,00 €",
    "Gesamtbetrag inkl. Trinkgeld": "94,40 €"
  },
  "tax_split": {
    "net_eur": 72.61,
    "vat_eur": 13.79,
    "gross_eur": 86.4,
    "tip_eur": 8,
    "total_eur": 94.4,
    "deductible_70_eur": 56.43,
    "non_deductible_30_eur": 24.18,
    "input_vat_100_eur": 13.79
  },
  "vat_percent_used": 19,
  "vat_rate_assumed_default": false,
  "vat_note": "Seit 01.01.2026 gilt für Speisen in der Gastronomie 7 % (§ 12 Abs. 2 Nr. 15 UStG), für Getränke weiterhin 19 %. Bei gemischten Rechnungen die Netto-, Steuer- und Bruttobeträge aus der Restaurantrechnung übernehmen; maßgeblich ist der Kassenbeleg.",
  "missing_fields": [],
  "over_250_notice": "",
  "document_text": "Bewirtungsbeleg (Angaben nach § 4 Abs. 5 Nr. 2 EStG)\n\nDatum der Bewirtung: 03.12.2026\nOrt / Restaurant: Gasthaus Zur Linde, Hauptstr. 4, 70173 Stuttgart\nBewirtete Personen (Name, Firma): Jana Beispiel, Tom Kunde (Kunde GmbH)\nBewirtende Person: Jana Beispiel\nKonkreter geschäftlicher Anlass: Angebotsbesprechung Website-Relaunch\nRechnungsbetrag netto: 72,61 €\nUSt. (19 %): 13,79 €\nRechnungsbetrag brutto: 86,40 €\nTrinkgeld (optional): 8,00 €\nGesamtbetrag inkl. Trinkgeld: 94,40 €\nUSt.-Satz: Seit 01.01.2026 gilt für Speisen in der Gastronomie 7 % (§ 12 Abs. 2 Nr. 15 UStG), für Getränke weiterhin 19 %. Bei gemischten Rechnungen die Netto-, Steuer- und Bruttobeträge aus der Restaurantrechnung übernehmen; maßgeblich ist der Kassenbeleg.\n\nSteuerliche Aufteilung (Orientierung):\n- 70 % abzugsfähige Betriebsausgabe (netto + Trinkgeld): 56,43 €\n- 30 % nicht abzugsfähiger Anteil: 24,18 €\n- Vorsteuer (100 %, sofern vorsteuerabzugsberechtigt): 13,79 €\n\nOriginal-Restaurantrechnung fest anheften.\nDatum, Ort: ____________________ · Unterschrift: ____________________\nErstellt mit dem kostenlosen Bewirtungsbeleg-Generator von BelegBote",
  "note": "Hinweis: Hilfsmittel ohne Gewähr, keine Steuerberatung. Bewirtungskosten sind nach § 4 Abs. 5 Nr. 2 EStG zu 70 % als Betriebsausgabe abzugsfähig (30 % nicht abzugsfähig); die Vorsteuer ist bei ordnungsgemäßer Rechnung in der Regel zu 100 % abziehbar. Original-Kassenbon anheften und unterschreiben.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/belegbote/bewirtungsbeleg-generator.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
