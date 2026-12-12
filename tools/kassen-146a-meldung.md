---
title: § 146a AO: report your cash register and TSE to the tax office (ELSTER)
url: https://werkbank-tools.github.io/tools/kassen-146a-meldung.html
lang: de
---

# § 146a AO: report your cash register and TSE to the tax office (ELSTER)

Prepares the German notification of electronic cash registers and TSEs for ELSTER: deadlines (one month after purchase or retirement), TSE serial and BSI ID checks, and the ELSTER fields filled in. It submits nothing.

**DE:** Kasse melden nach § 146a AO: Fristen, TSE und ELSTER-Felder — Bereitet die Mitteilung über elektronische Aufzeichnungssysteme und TSE für ELSTER vor: Fristen (ein Monat nach Anschaffung oder Außerbetriebnahme), Prüfung von TSE-Seriennummer und BSI-ID, ausgefüllte ELSTER-Felder. Es wird nichts übermittelt.

- Tool id: `kassen_146a_meldung` (Werkbank: § 146a AO cash register (TSE) notification helper (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/kassen-meldung-146a-helfer.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/kassen_146a_meldung` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Prepare the German § 146a (4) AO notification of electronic cash registers and TSEs for the ELSTER form: deadlines (one month after purchase or retirement; systems bought before 1 Jul 2025 were due 31 Jul 2025), TSE serial and BSI ID checks, and the ELSTER field names filled in. Submits nothing.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `tax_number` | string | no |  |  |
| `location_name` | string | no |  |  |
| `language` | string | no | de · en; default: "de" |  |
| `systems` | array | yes | objects: type_index, software, software_version, serial_number, manufacturer, model, purchase_date, first_use_date, retirement_date, retirement_reason, tse_serial, bsi_certification_id, tse_activation_date, tse_form_index, already_reported |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "location_name": "Café Beispiel, Hauptstr. 1, 70173 Stuttgart",
  "language": "de",
  "systems": [
    {
      "type_index": 0,
      "software": "KassenApp",
      "software_version": "4.2",
      "serial_number": "KA-2026-0042",
      "manufacturer": "Beispiel Kassensysteme",
      "model": "K1",
      "purchase_date": "2026-11-20",
      "first_use_date": "2026-11-25"
    }
  ]
}
```

Response:

```json
{
  "form": "Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Absatz 4 AO)",
  "location": "Café Beispiel, Hauptstr. 1, 70173 Stuttgart",
  "tax_number": "",
  "Anzahl der zugeordneten elektronischen Aufzeichnungssysteme": 1,
  "systems": [
    {
      "system": 1,
      "elster_fields": {
        "Art des elektronischen Aufzeichnungssystems": "Computergestützte/PC-Kassensysteme",
        "Software des elektronischen Aufzeichnungssystems": "KassenApp",
        "Software-Version": "4.2",
        "Seriennummer des elektronischen Aufzeichnungssystems": "KA-2026-0042",
        "Hersteller": "Beispiel Kassensysteme",
        "Modell": "K1",
        "Anschaffung": "20.11.2026",
        "Inbetriebnahme": "25.11.2026",
        "Außerbetriebnahme": "",
        "Grund der Außerbetriebnahme": "",
        "Seriennummer der TSE": "",
        "BSI-Zertifizierungs-ID": "",
        "Inbetriebnahme / Aktivierung der TSE": "",
        "Art / Bauform der TSE": "SD-Karte"
      },
      "deadlines": [
        "Anschaffung melden bis 21.12.2026."
      ],
      "issues": []
    }
  ],
  "rules": "Eine Mitteilung je Betriebsstätte mit allen Systemen (Bruttomethode). Frist ein Monat nach Anschaffung oder Außerbetriebnahme (§ 146a Abs. 4 AO); Wochenende verschiebt auf Montag, auch Feiertage (§ 108 Abs. 3 AO, nicht berechnet). Übermittlung nur über ELSTER oder ERiC.",
  "sources": [
    "§ 146a AO: https://www.gesetze-im-internet.de/ao_1977/__146a.html",
    "BMF 28.06.2024: https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Weitere_Steuerthemen/Abgabenordnung/2024-06-28-mitteilungsverpflichtung-nach-AO.html",
    "ELSTER: https://www.elster.de/eportal/formulare-leistungen/alleformulare/aufzeichnung146a"
  ],
  "note": "Allgemeine Information, keine Steuerberatung. Das Tool übermittelt nichts.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/kassen-meldung-146a-helfer.html?lang=de&utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
