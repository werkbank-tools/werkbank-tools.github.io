---
title: Food cost calculator for meal prep and catering (cost per portion)
url: https://werkbank-tools.github.io/tools/food-cost-calc.html
lang: de
---

# Food cost calculator for meal prep and catering (cost per portion)

Enter ingredients with grams and price per kilo: get cost per portion, net weight, food-cost %, an optional target price and the LMIV allergens of the dish.

**DE:** Food Cost berechnen: Wareneinsatz pro Portion für Meal-Prep und Catering — Zutaten mit Gramm und Kilopreis eintragen: Sie erhalten Wareneinsatz pro Portion, Nettogewicht, Food-Cost-Quote, optional den Zielpreis und die LMIV-Allergene des Gerichts.

- Tool id: `food_cost_calc` (PrepPilot: food cost & portion calculator (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/food_cost_calc` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Calculate cost per portion (Wareneinsatz), net weight, food-cost %, optional target gross price, and LMIV allergens for German meal-prep/catering recipes.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `dish_name` | string | no |  |  |
| `portions` | number | no | default: 10 |  |
| `selling_price_gross_eur` | number | string | no |  |  |
| `vat_percent` | number | no | 7 · 19; default: 7 |  |
| `target_food_cost_percent` | number | string | no |  |  |
| `ingredients` | array | yes | objects: name*, grams*, price_per_kg_eur*, allergens |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "dish_name": "Linsen-Bowl",
  "portions": 10,
  "selling_price_gross_eur": 9.9,
  "vat_percent": 7,
  "ingredients": [
    {
      "name": "Linsen",
      "grams": 1200,
      "price_per_kg_eur": 3.2
    },
    {
      "name": "Reis",
      "grams": 1000,
      "price_per_kg_eur": 2.1
    },
    {
      "name": "Joghurt",
      "grams": 600,
      "price_per_kg_eur": 2.8,
      "allergens": [
        "Milch"
      ]
    },
    {
      "name": "Sesam",
      "grams": 60,
      "price_per_kg_eur": 9.5,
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
  "portions": 10,
  "total_cost_eur": 8.19,
  "cost_per_portion_eur": 0.82,
  "cost_per_portion_formatted": "0,82 €",
  "grams_per_portion": 286,
  "vat_percent": 7,
  "selling_price_gross_eur": 9.9,
  "selling_price_net_eur": 9.25,
  "food_cost_percent": 8.9,
  "suggested_gross_price_eur": null,
  "allergens_present": [
    "Milch (inkl. Laktose)",
    "Sesam"
  ],
  "note": "Hinweis: Hilfsmittel ohne Gewähr, keine Rechtsberatung. Prüfen Sie alle Pflichtangaben für Ihr Produkt (z. B. Nährwertdeklaration, Anschrift, Los-Kennzeichnung) mit Ihrer Lebensmittelüberwachung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
