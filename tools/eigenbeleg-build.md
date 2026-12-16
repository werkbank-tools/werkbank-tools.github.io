---
title: Eigenbeleg (German substitute receipt): required fields and template
url: https://werkbank-tools.github.io/tools/eigenbeleg-build.html
lang: de
---

# Eigenbeleg (German substitute receipt): required fields and template

When a receipt was lost, is unreadable or was never issued (parking meter, tip), a German Eigenbeleg documents the expense. This tool returns every required field, flags missing ones and prints the text.

**DE:** Eigenbeleg erstellen: Pflichtangaben und Vorlage, wenn der Beleg fehlt — Ist ein Beleg verloren, unleserlich oder gar nicht erhältlich (Parkautomat, Trinkgeld), dokumentiert ein Eigenbeleg die Ausgabe. Das Tool liefert alle Pflichtangaben, markiert Lücken und gibt den Text druckfertig aus.

- Tool id: `eigenbeleg_build` (BelegBote: Eigenbeleg (German substitute receipt))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/eigenbeleg_build` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Create a German Eigenbeleg (Ersatzbeleg) when a receipt was lost, unreadable, or unavailable. Returns required fields, missing-field check, and printable text. No tax advice.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `date` | string | yes |  |  |
| `amount_gross` | number | string | yes |  |  |
| `payee` | string | yes |  |  |
| `payment_method` | string | no | Bar · Karte · Überweisung · PayPal · Sonstige |  |
| `reason` | string | no | Originalbeleg verloren · Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld) · Beleg unleserlich |  |
| `purpose` | string | yes |  |  |
| `issuer` | string | no |  |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "date": "2026-11-28",
  "amount_gross": 14.5,
  "payee": "Parkhaus am Markt",
  "payment_method": "Bar",
  "reason": "Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld)",
  "purpose": "Parken beim Kundentermin Müller GmbH",
  "issuer": "Jana Beispiel"
}
```

Response:

```json
{
  "fields": {
    "Aussteller": "Jana Beispiel",
    "Datum der Ausgabe": "28.11.2026",
    "Betrag (brutto)": "14,50 €",
    "Zahlungsempfänger": "Parkhaus am Markt",
    "Zahlungsart": "Bar",
    "Gegenstand / Zweck": "Parken beim Kundentermin Müller GmbH",
    "Grund für Eigenbeleg": "Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld)"
  },
  "missing_fields": [],
  "document_text": "Eigenbeleg (Ersatzbeleg)\n\nAussteller: Jana Beispiel\nDatum der Ausgabe: 28.11.2026\nBetrag (brutto): 14,50 €\nZahlungsempfänger: Parkhaus am Markt\nZahlungsart: Bar\nGegenstand / Zweck: Parken beim Kundentermin Müller GmbH\nGrund für den Eigenbeleg: Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld)\n\nIch bestätige die Richtigkeit der Angaben.\n\nErstellt am 12.12.2026 · Unterschrift: ____________________\n\nErstellt mit dem kostenlosen Eigenbeleg-Generator von BelegBote",
  "warning": "",
  "sign_reminder": "Unterschreiben nicht vergessen.",
  "note": "Hinweis: Hilfsmittel ohne Gewähr, keine Steuerberatung. Der erzeugte Eigenbeleg ersetzt keine steuerliche Prüfung und keinen Originalbeleg, soweit dieser noch beschafft werden kann. Eigenbelege sind eine Ausnahme und berechtigen in der Regel nicht zum Vorsteuerabzug. Klären Sie die Verwendung mit Ihrer Steuerberatung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
