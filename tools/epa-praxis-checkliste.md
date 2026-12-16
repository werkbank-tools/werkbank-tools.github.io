---
title: ePA checklist for German medical practices (duties since Oct 1, 2025)
url: https://werkbank-tools.github.io/tools/epa-praxis-checkliste.html
lang: de
---

# ePA checklist for German medical practices (duties since Oct 1, 2025)

Lists the open electronic patient record (ePA) duties for practices since Oct 1, 2025, each with its legal basis (SGB V, gematik, BMG, KBV). Pass what is already done to see only what is left. No patient data.

**DE:** ePA-Checkliste für Praxen: Pflichten seit 01.10.2025 — Listet die offenen Pflichten zur elektronischen Patientenakte (ePA) für Praxen seit 01.10.2025, jeweils mit Rechtsgrundlage (SGB V, gematik, BMG, KBV). Geben Sie Erledigtes mit und sehen Sie nur, was noch offen ist. Ohne Patientendaten.

- Tool id: `epa_praxis_checkliste` (Werkbank: ePA duties checklist for German practices (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/epa-praxis-checkliste.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/epa_praxis_checkliste` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Return open items of the German electronic patient record (ePA) duties for medical practices since 1 Oct 2025, each with its legal basis (§ 347, § 353, § 341 (6) SGB V; gematik; BMG; KBV). Pass the ids already done. No patient data.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `done` | array | no | items: tech1 · tech2 · acc1 · acc2 · fill1 · fill2 · fill3 · fill4 · info1 · info2 · sens1 · sens2 |  |
| `patients` | string | no | gkv · pkv; default: "gkv" |  |
| `language` | string | no | de · en; default: "de" |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "done": [
    "tech1",
    "acc1"
  ],
  "patients": "gkv",
  "language": "de"
}
```

Response:

```json
{
  "done": 2,
  "total": 12,
  "open": [
    {
      "id": "tech2",
      "item": "Ausstattungsnachweis an KV/KZV erbracht (sonst 1 % Kürzung)",
      "legal_basis": "§ 341 Abs. 6 SGB V"
    },
    {
      "id": "acc2",
      "item": "Widersprüche vor dem Hochladen geprüft",
      "legal_basis": "§ 353 SGB V; § 347 Abs. 1 S. 2 Nr. 2 SGB V"
    },
    {
      "id": "fill1",
      "item": "Laborbefunde eingestellt",
      "legal_basis": "§ 347 Abs. 2 Nr. 1 SGB V"
    },
    {
      "id": "fill2",
      "item": "Befundberichte zur bildgebenden Diagnostik eingestellt",
      "legal_basis": "§ 347 Abs. 2 Nr. 2 SGB V"
    },
    {
      "id": "fill3",
      "item": "Befundberichte aus Maßnahmen eingestellt",
      "legal_basis": "§ 347 Abs. 2 Nr. 3 SGB V"
    },
    {
      "id": "fill4",
      "item": "eArztbriefe eingestellt",
      "legal_basis": "§ 347 Abs. 2 Nr. 4 SGB V"
    },
    {
      "id": "info1",
      "item": "Patienten informiert, welche Daten eingestellt werden",
      "legal_basis": "§ 347 Abs. 3 S. 2 SGB V"
    },
    {
      "id": "info2",
      "item": "Widersprüche in der Dokumentation protokolliert",
      "legal_basis": "§ 347 Abs. 3 S. 3 SGB V"
    },
    {
      "id": "sens1",
      "item": "Hinweis auf Widerspruchsrecht vor sensiblen Daten (STI, psychische Erkrankungen, Schwangerschaftsabbruch)",
      "legal_basis": "§ 347 Abs. 1 S. 4-5 SGB V"
    },
    {
      "id": "sens2",
      "item": "Genetische Befunde nur mit ausdrücklicher schriftlicher/elektronischer Einwilligung",
      "legal_basis": "§ 347 Abs. 1 S. 3 SGB V; § 353 Abs. 3 SGB V"
    }
  ],
  "key_dates": "Nutzungs- und Befüllungspflicht seit 01.10.2025 (BMG). Medikationsplan laut gematik-Zeitplan voraussichtlich ab 01.01.2027 (KBV). EBM-Vergütung der Befüllung endet 31.12.2026 (KBV).",
  "sources": [
    "gematik: https://www.gematik.de/anwendungen/epa-fuer-alle/praxen",
    "BMG: https://www.bundesgesundheitsministerium.de/themen/digitalisierung/elektronische-patientenakte/epa-fuer-alle.html",
    "§ 347 SGB V: https://www.gesetze-im-internet.de/sgb_5/__347.html",
    "KBV: https://www.kbv.de/html/epa.php"
  ],
  "note": "Allgemeine Information, keine Rechtsberatung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/epa-praxis-checkliste.html?lang=de&utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
