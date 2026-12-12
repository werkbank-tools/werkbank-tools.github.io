---
title: Monthly missing-receipts checklist before you send to the tax office
url: https://werkbank-tools.github.io/tools/missing-receipts-checklist.html
lang: de
---

# Monthly missing-receipts checklist before you send to the tax office

A short monthly routine so every bank debit has a receipt before your documents go to the Steuerbüro.

**DE:** Fehlende Belege finden: Monats-Checkliste fürs Steuerbüro — Eine kurze Monatsroutine, damit jede Kontobelastung einen Beleg hat, bevor die Unterlagen ans Steuerbüro gehen.

- Tool id: `missing_receipts_checklist` (BelegBote: monthly missing-receipts check)
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/missing_receipts_checklist` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

German monthly checklist to ensure every bank debit has a receipt before sending documents to the Steuerbüro.

## Inputs

No input needed: call with `{}`.

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{}
```

Response:

```json
{
  "checklist": [
    "Kontoauszüge des Monats heruntergeladen",
    "Jede Abbuchung hat einen Beleg (Rechnung oder Quittung)",
    "Online-Rechnungen aus Portalen geladen (z. B. Telefon, Software, Shops)",
    "Bewirtungsbelege mit Anlass und Teilnehmern ergänzt",
    "Fehlende Rechnungen beim Verkäufer angefragt",
    "Nur wo nichts mehr geht: Eigenbeleg erstellt und unterschrieben",
    "Alles an das Steuerbüro übermittelt (z. B. per Upload)"
  ],
  "note": "Hinweis: Hilfsmittel ohne Gewähr, keine Steuerberatung. Der erzeugte Eigenbeleg ersetzt keine steuerliche Prüfung und keinen Originalbeleg, soweit dieser noch beschafft werden kann. Eigenbelege sind eine Ausnahme und berechtigen in der Regel nicht zum Vorsteuerabzug. Klären Sie die Verwendung mit Ihrer Steuerberatung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
