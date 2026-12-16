---
title: GOÄ factor calculator: fee, threshold and maximum rate
url: https://werkbank-tools.github.io/tools/goae-faktor-rechner.html
lang: de
---

# GOÄ factor calculator: fee, threshold and maximum rate

Fee = points × 5.82873 cents × factor. The tool applies the threshold and maximum for personal (2.3 / 3.5), technical (1.8 / 2.5) and lab (1.15 / 1.3) services and flags when a justification is required.

**DE:** GOÄ-Faktor-Rechner: Betrag, Schwellenwert und Höchstsatz — Betrag = Punktzahl × 5,82873 Cent × Faktor. Das Tool wendet Schwellenwert und Höchstsatz für persönliche (2,3 / 3,5), technische (1,8 / 2,5) und Laborleistungen (1,15 / 1,3) an und zeigt, wann eine Begründung nötig ist.

- Tool id: `goae_faktor_rechner` (AbrechnungsLotse: GOÄ-Schwellenwert & Faktor calculator (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/abrechnungslotse/goae-faktor-rechner.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/goae_faktor_rechner` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Calculate exact German GOÄ fee (Punktzahl × 5.82873 Cent × Faktor) across personal (2.3/3.5), technical A/E/O (1.8/2.5), and lab M (1.15/1.3) tiers and flag § 12 Abs. 3 / § 2 GOÄ requirements (no fee agreement for sections A, E, M, O: § 2 Abs. 3 GOÄ). Pure math, no patient data.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `punktzahl` | number | string | yes |  | GOÄ-Punktzahl |
| `faktor` | number | string | no |  | Steigerungsfaktor, z. B. 2,3 oder 3,5 |
| `leistungsart` | string | no | persoenlich · technisch · labor; default: "persoenlich" |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "punktzahl": 200,
  "faktor": 3.0,
  "leistungsart": "persoenlich"
}
```

Response:

```json
{
  "leistungsart": "Persönliche ärztliche Leistung",
  "punktzahl": 200,
  "punktwert_cent": 5.82873,
  "faktor": 3,
  "einfachsatz_eur": 11.66,
  "betrag_eur": 34.97,
  "betrag_formatted": "34,97 €",
  "schwellenwert": 2.3,
  "schwellenwert_eur": 26.81,
  "hoechstsatz": 3.5,
  "hoechstsatz_eur": 40.8,
  "faktor_zulaessig": true,
  "honorarvereinbarung_moeglich": false,
  "requirement": "Faktor 3 liegt über dem Schwellenwert (2,3): patienten- und leistungsbezogene schriftliche Begründung auf der Rechnung erforderlich (§ 12 Abs. 3 / § 5 Abs. 2 GOÄ).",
  "note": "Hinweis: Allgemeine Information zur GOÄ in der gültigen Fassung, keine Rechtsberatung und keine medizinische Beratung. Keine Patientendaten eingeben. Verbindliche Auskünfte geben Ärztekammer, Abrechnungsstelle oder eine Rechtsberatung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/abrechnungslotse/goae-faktor-rechner.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
