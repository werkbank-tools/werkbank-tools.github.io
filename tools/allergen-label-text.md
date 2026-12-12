---
title: LMIV allergen label text for meal prep (ingredients by weight)
url: https://werkbank-tools.github.io/tools/allergen-label-text.html
lang: de
---

# LMIV allergen label text for meal prep (ingredients by weight)

Builds the German LMIV ingredient list sorted by weight, with allergens highlighted, a “Enthält” line, net weight, use-by date and storage note.

**DE:** Allergen-Etikett nach LMIV: Zutatenliste mit hervorgehobenen Allergenen — Erstellt die Zutatenliste nach LMIV, absteigend nach Gewicht, mit hervorgehobenen Allergenen, „Enthält“-Zeile, Nettogewicht, Verbrauchsdatum und Lagerhinweis.

- Tool id: `allergen_label_text` (PrepPilot: LMIV allergen label text (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/allergen_label_text` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Build a German LMIV ingredient list sorted by weight descending with allergens highlighted, Enthält summary, net weight, use-by date, and storage note.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `dish_name` | string | no |  |  |
| `portions` | number | no | default: 10 |  |
| `use_by_date` | string | no |  |  |
| `storage` | string | no |  |  |
| `maker` | string | no |  |  |
| `ingredients` | array | yes | objects: name*, grams*, allergens |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "dish_name": "Linsen-Bowl",
  "portions": 10,
  "use_by_date": "2026-12-15",
  "storage": "Gekühlt bei max. 7 °C lagern",
  "maker": "Beispiel Meal-Prep GmbH",
  "ingredients": [
    {
      "name": "Linsen",
      "grams": 1200
    },
    {
      "name": "Reis",
      "grams": 1000
    },
    {
      "name": "Joghurt",
      "grams": 600,
      "allergens": [
        "Milch"
      ]
    },
    {
      "name": "Sesam",
      "grams": 60,
      "allergens": [
        "Sesam"
      ]
    }
  ]
}
```

Response:

```json
{
  "dish_name": "Linsen-Bowl",
  "ingredients_lmiv": "Linsen, Reis, JOGHURT, SESAM",
  "allergens_highlighted_uppercase": true,
  "contains_allergens": [
    "Milch (inkl. Laktose)",
    "Sesam"
  ],
  "net_weight_grams": 286,
  "label_text": "Linsen-Bowl\nZutaten: Linsen, Reis, JOGHURT, SESAM\nEnthält: Milch (inkl. Laktose), Sesam\nNettofüllmenge: 286 g\nZu verbrauchen bis: 15.12.2026\nGekühlt bei max. 7 °C lagern\nBeispiel Meal-Prep GmbH\nErstellt mit dem kostenlosen Etikett-Rechner von PrepPilot",
  "note": "Hinweis: Hilfsmittel ohne Gewähr, keine Rechtsberatung. Prüfen Sie alle Pflichtangaben für Ihr Produkt (z. B. Nährwertdeklaration, Anschrift, Los-Kennzeichnung) mit Ihrer Lebensmittelüberwachung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
