---
title: GOÄ reduction by private insurer: checklist by reason
url: https://werkbank-tools.github.io/tools/goae-kuerzung-check.html
lang: de
---

# GOÄ reduction by private insurer: checklist by reason

Pick the reason the private insurer cut the bill (factor, analog rating, exclusion, necessity, form, tariff) and get an ordered checklist plus a text block for the patient letter. No patient data.

**DE:** GOÄ-Kürzung durch die PKV: Checkliste nach Kürzungsgrund — Kürzungsgrund wählen (Faktor, Analogbewertung, Ausschluss, Notwendigkeit, Form, Tarif) und eine geordnete Checkliste samt Baustein für den Patientenbrief erhalten. Ohne Patientendaten.

- Tool id: `goae_kuerzung_check` (AbrechnungsLotse: GOÄ-Kürzung checklist (DE))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/de/abrechnungslotse/goae-kuerzung-checkliste.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/goae_kuerzung_check` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Return an ordered German GOÄ-Kürzung checklist and patient cover letter block by reason (faktor, analog, ausschluss, notwendig, form, tarif). No patient data, no legal advice.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `reason` | string | yes | faktor · analog · ausschluss · notwendig · form · tarif; default: "faktor" |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "reason": "faktor"
}
```

Response:

```json
{
  "reason": "faktor",
  "title": "Steigerungsfaktor über dem Schwellenwert nicht anerkannt",
  "checklist": [
    "Welche Leistungsart? Persönliche Leistungen: Schwellenwert 2,3, Höchstsatz 3,5. Medizinisch-technische Leistungen (Abschnitte A, E, O): 1,8 bzw. 2,5. Labor (Abschnitt M): 1,15 bzw. 1,3.",
    "Liegt für jede Leistung über dem Schwellenwert eine schriftliche Begründung auf der Rechnung vor (§ 12 Abs. 3 GOÄ)?",
    "Ist die Begründung auf die einzelne Leistung und diesen Patienten bezogen, verständlich und nachvollziehbar, statt eines pauschalen Textbausteins?",
    "Nennt sie Kriterien aus § 5 Abs. 2 GOÄ: Schwierigkeit, Zeitaufwand oder Umstände bei der Ausführung?",
    "Liegt der Faktor über dem Höchstsatz? Dann ist eine vor der Leistung getroffene schriftliche Honorarvereinbarung nötig (§ 2 GOÄ).",
    "Ist die Begründung in der Dokumentation nachvollziehbar, falls eine nähere Erläuterung verlangt wird?"
  ],
  "patient_letter_template": "Sehr geehrte/r [Name],\n\nIhre private Krankenversicherung hat die Erstattung unserer Rechnung vom [Datum] mit Hinweis auf die Begründung des erhöhten Steigerungsfaktors gekürzt.\n\nWir haben die Rechnung geprüft. [Ergebnis der Prüfung: z. B. Die Begründung nach § 12 Abs. 3 GOÄ ist auf der Rechnung angegeben und bezieht sich auf … / Wir haben die Rechnung korrigiert, die neue Fassung liegt bei.]\n\nGern stellen wir Ihnen für Ihren Widerspruch bei der Versicherung eine kurze ärztliche Stellungnahme zur Verfügung. Bei anhaltenden Meinungsverschiedenheiten mit Ihrer Versicherung können Sie sich kostenlos an den Ombudsmann Private Kranken- und Pflegeversicherung wenden.\n\nMit freundlichen Grüßen\n[Praxis]",
  "note": "Hinweis: Allgemeine Information zur GOÄ in der gültigen Fassung, keine Rechtsberatung und keine medizinische Beratung. Keine Patientendaten eingeben. Verbindliche Auskünfte geben Ärztekammer, Abrechnungsstelle oder eine Rechtsberatung.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/de/abrechnungslotse/goae-kuerzung-checkliste.html?c=faktor&utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
