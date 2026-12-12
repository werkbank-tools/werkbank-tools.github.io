---
title: Minijob 2027: minimum wage €14.60 and the €633 limit checked
url: https://werkbank-tools.github.io/tools/minijob-mindestlohn-check.html
lang: de
---

# Minijob 2027: minimum wage €14.60 and the €633 limit checked

Checks a German Minijob against the minimum wage (€13.90 in 2026, €14.60 in 2027) and the earnings limit (€603 / €633 per month), with maximum hours, yearly limit, transition zone and the two-month exception. Official sources cited.

**DE:** Minijob 2027: Mindestlohn 14,60 € und Minijob-Grenze 633 € prüfen — Prüft einen Minijob gegen den Mindestlohn (13,90 € in 2026, 14,60 € in 2027) und die Verdienstgrenze (603 / 633 € pro Monat), mit Höchststunden, Jahresgrenze, Übergangsbereich und der Zwei-Monats-Ausnahme. Mit amtlichen Quellen.

- Tool id: `minijob_mindestlohn_check` (Werkbank: Minijob & minimum wage check 2026/2027 (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/minijob-mindestlohn-check-2027.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/minijob_mindestlohn_check` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Check a German Minijob against the minimum wage (MiLoV5: 13.90 EUR in 2026, 14.60 EUR in 2027) and the Minijob earnings limit (603 / 633 EUR per month, § 8 SGB IV), with max hours, yearly limit, transition zone and the 2-month exception rule. Official sources cited.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `year` | string | no | 2026 · 2027; default: "2027" |  |
| `hourly_wage_eur` | number | string | yes |  |  |
| `hours` | number | string | yes |  |  |
| `hours_per` | string | no | month · week; default: "month" |  |
| `planned_annual_eur` | number | string | no |  |  |
| `language` | string | no | de · en; default: "de" |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "year": "2027",
  "hourly_wage_eur": 14.6,
  "hours": 43,
  "hours_per": "month",
  "language": "de"
}
```

Response:

```json
{
  "year": 2027,
  "minimum_wage_eur": 14.6,
  "limit_month_eur": 633,
  "limit_year_eur": 7596,
  "max_in_exception_month_eur": 1266,
  "hourly_wage_eur": 14.6,
  "monthly_hours": 43,
  "monthly_pay_eur": 627.8,
  "annual_pay_eur": 7533.6,
  "meets_minimum_wage": true,
  "shortfall_per_hour_eur": 0,
  "max_hours_per_month": 43.3,
  "status": "minijob",
  "status_label": "Minijob (geringfügige Beschäftigung)",
  "summary": "2027: Mindestlohn 14,60 €/Std. (erreicht); Verdienst 627,80 €/Monat bei Grenze 633,00 €; Einordnung: Minijob (geringfügige Beschäftigung).",
  "exception_rule": "Unvorhersehbares Überschreiten in bis zu 2 Kalendermonaten innerhalb von 12 Monaten bis zum Doppelten der Grenze zulässig (§ 8 Abs. 1b SGB IV).",
  "employer_contributions": {
    "commercial_minijob_kv_flat_rate_percent": 17.5,
    "commercial_minijob_kv_flat_rate_until_2026_percent": 13,
    "household_minijob_kv_flat_rate_percent": 5,
    "effective": "2027-01-01",
    "other_contribution_changes": "pending",
    "as_of": "2026-12-08",
    "text": "Der Pauschalbeitrag zur Krankenversicherung für gewerbliche Minijobs steigt zum 01.01.2027 von 13 % auf 17,5 %; im Privathaushalt bleibt er bei 5 %. Weitere Änderungen bei den Abgaben sind noch im Gesetzgebungsverfahren (offen, Stand 08.12.2026). Quelle: Minijob-Zentrale."
  },
  "sources": [
    "MiLoV5 § 1: https://www.gesetze-im-internet.de/milov5/BJNR10C0A0025.html",
    "§ 8 SGB IV: https://www.gesetze-im-internet.de/sgb_4/__8.html",
    "§ 20 SGB IV: https://www.gesetze-im-internet.de/sgb_4/__20.html",
    "Minijob-Zentrale: https://magazin.minijob-zentrale.de/minijob-grenze-2027/",
    "Minijob-Zentrale, 25.11.2026 (Pauschalbeitrag KV 17,5 % ab 01.01.2027): https://magazin.minijob-zentrale.de/minijob-pauschalbeitrag-zur-krankenversicherung-2027/"
  ],
  "note": "Allgemeine Information, keine Rechtsberatung. Ausnahmen vom Mindestlohn: § 22 MiLoG.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/minijob-mindestlohn-check-2027.html?lang=de&utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
