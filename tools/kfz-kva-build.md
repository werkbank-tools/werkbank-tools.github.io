---
title: Car repair cost estimate (Kfz-Kostenvoranschlag) builder
url: https://werkbank-tools.github.io/tools/kfz-kva-build.html
lang: de
---

# Car repair cost estimate (Kfz-Kostenvoranschlag) builder

Builds a German workshop cost estimate (KVA) with 19% VAT or the § 19 UStG small-business note, six job presets or your own items, plus a WhatsApp approval text for the customer.

**DE:** Kfz-Kostenvoranschlag erstellen: Vorlage mit USt. oder § 19 UStG — Erstellt den Kostenvoranschlag mit 19 % USt. oder Kleinunternehmer-Hinweis (§ 19 UStG), sechs Job-Vorlagen oder eigenen Posten, plus WhatsApp-Text zur Freigabe durch den Kunden.

- Tool id: `kfz_kva_build` (WerkstattOS: Kfz-Kostenvoranschlag builder (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/werkstattos/kostenvoranschlag-generator.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/kfz_kva_build` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Build a German car-workshop cost estimate (KVA) with 19% VAT or Kleinunternehmer (§ 19 UStG), 6 job presets or custom items, and WhatsApp approval text.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `workshop_name` | string | no |  |  |
| `workshop_address` | string | no |  |  |
| `workshop_contact` | string | no |  |  |
| `customer_name` | string | no |  |  |
| `vehicle` | string | no |  |  |
| `license_plate` | string | no |  |  |
| `vin` | string | no |  |  |
| `mileage_km` | number | string | no |  |  |
| `kva_number` | string | no |  |  |
| `date` | string | no |  |  |
| `valid_until` | string | no |  |  |
| `binding_type` | string | no | unverbindlich · verbindlich |  |
| `kleinunternehmer_19` | boolean | no |  |  |
| `customer_note` | string | no |  |  |
| `preset` | string | no | bremsen · inspektion · reifen · huau · batterie · fehler |  |
| `items` | array | no | objects: kind, desc*, qty*, unit, unit_price_net_eur* |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "workshop_name": "Kfz-Meister Beispiel",
  "customer_name": "Herr Schmidt",
  "vehicle": "VW Golf VII 1.6 TDI",
  "license_plate": "S-AB 1234",
  "mileage_km": 148000,
  "binding_type": "unverbindlich",
  "preset": "bremsen"
}
```

Response:

```json
{
  "totals": {
    "net_eur": 280.5,
    "vat_eur": 53.3,
    "gross_eur": 333.8,
    "kleinunternehmer_19": false
  },
  "items": [
    {
      "kind": "Teil",
      "desc": "Bremsbelagsatz vorne (Beispielwert)",
      "qty": 1,
      "unit": "Stk.",
      "unit_price_net_eur": 49,
      "line_total_net_eur": 49
    },
    {
      "kind": "Teil",
      "desc": "Bremsscheiben vorne, Paar (Beispielwert)",
      "qty": 1,
      "unit": "Stk.",
      "unit_price_net_eur": 89,
      "line_total_net_eur": 89
    },
    {
      "kind": "Arbeit",
      "desc": "Bremsen vorne wechseln (Beispielwert)",
      "qty": 1.5,
      "unit": "Std.",
      "unit_price_net_eur": 95,
      "line_total_net_eur": 142.5
    }
  ],
  "document_text": "Kfz-Meister Beispiel\nKostenvoranschlag  · Datum: 12.12.2026 · Gültig bis: 26.12.2026\nKunde: Herr Schmidt\nFahrzeug: VW Golf VII 1.6 TDI · Kennzeichen: S-AB 1234 · km-Stand: 148000\n\n- [Teil] Bremsbelagsatz vorne (Beispielwert): 1 Stk. × 49,00 € = 49,00 €\n- [Teil] Bremsscheiben vorne, Paar (Beispielwert): 1 Stk. × 89,00 € = 89,00 €\n- [Arbeit] Bremsen vorne wechseln (Beispielwert): 1.5 Std. × 95,00 € = 142,50 €\n\nSumme netto: 280,50 €\nzzgl. 19 % USt.: 53,30 €\nGesamt brutto: 333,80 €\n\nUnverbindlicher Kostenvoranschlag. Sollten sich die Kosten wesentlich erhöhen, informieren wir Sie vorher.\nAuftrag erteilt: ____________________ (Datum, Unterschrift Kunde)\nErstellt mit dem kostenlosen KVA-Generator von WerkstattOS",
  "whatsapp_text": "Hallo Herr Schmidt, hier ist unser Kostenvoranschlag für Ihr Fahrzeug VW Golf VII 1.6 TDI, Kennzeichen S-AB 1234:\n• Bremsbelagsatz vorne (Beispielwert) (1 Stk.)\n• Bremsscheiben vorne, Paar (Beispielwert) (1 Stk.)\n• Bremsen vorne wechseln (Beispielwert) (1.5 Std.)\nGesamt: 333,80 € inkl. 19 % USt.\nBitte antworten Sie mit OK zur Freigabe.\nKfz-Meister Beispiel",
  "note": "Hinweis: Hilfsmittel ohne Gewähr, keine Rechtsberatung. Der erzeugte Kostenvoranschlag ist ein Entwurf und wird erst nach Ihrer Prüfung und Übersendung verbindlich. Vorlagenpreise sind Beispielwerte, keine Marktpreise, und müssen von der Werkstatt geprüft werden.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/werkstattos/kostenvoranschlag-generator.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
