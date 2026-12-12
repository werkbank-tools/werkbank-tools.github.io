---
title: IRS IRIS 1099 prep for tax year 2026: who gets a 1099-NEC or 1099-MISC
url: https://werkbank-tools.github.io/tools/irs-iris-1099-prep.html
lang: en
---

# IRS IRIS 1099 prep for tax year 2026: who gets a 1099-NEC or 1099-MISC

Decides which payees need Form 1099-NEC or 1099-MISC for 2026 payments ($2,000 for NEC and MISC boxes 1/3/6, $10 royalties, $600 attorney gross proceeds), applies the 10-return e-file rule, and lists 2027 due dates and the IRIS fields. Not tax advice.

**DE:** IRS IRIS: 1099-NEC und 1099-MISC für das Steuerjahr 2026 vorbereiten — Entscheidet, welche Empfänger für Zahlungen aus 2026 ein 1099-NEC oder 1099-MISC brauchen (2.000 $ für NEC und MISC Box 1/3/6, 10 $ Lizenzgebühren, 600 $ Anwaltsbruttoerlöse), wendet die E-File-Regel ab 10 Formularen an und nennt Fristen 2027 und IRIS-Felder. Keine Steuerberatung.

- Tool id: `irs_iris_1099_prep` (Werkbank: IRS IRIS 1099-NEC/MISC prep, tax year 2026 (US))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/us/tools/irs-iris-1099-prep.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/irs_iris_1099_prep` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Decide which payees need Form 1099-NEC or 1099-MISC for 2026 payments ($2,000 NEC box 1a and MISC boxes 1/3/6; $10 royalties; $600 attorney gross proceeds; any backup withholding; corporation exemptions), the 10-return e-file rule, 2027 due dates and an IRIS field checklist. Not tax advice; file via IRS IRIS. Do not pass SSNs or EINs.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `other_information_returns` | integer | no | default: 0 |  |
| `payees` | array | yes | objects: label, is_corporation, legal_services, nec_box1a_usd, nec_box4_withheld_usd, misc_box1_rents_usd, misc_box2_royalties_usd, misc_box3_other_usd, misc_box6_medical_usd, misc_box10_attorney_gross_usd, misc_box4_withheld_usd |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "payees": [
    {
      "label": "Contractor A",
      "nec_box1a_usd": 4800
    },
    {
      "label": "Landlord B",
      "misc_box1_rents_usd": 18000
    },
    {
      "label": "Law firm C",
      "is_corporation": true,
      "legal_services": true,
      "nec_box1a_usd": 2500
    },
    {
      "label": "Freelancer D",
      "nec_box1a_usd": 1500
    }
  ]
}
```

Response:

```json
{
  "tax_year": 2026,
  "payees": [
    {
      "payee": "Contractor A",
      "forms": [
        "1099-NEC"
      ],
      "why": [
        "NEC box 1a >= $2,000"
      ],
      "warnings": []
    },
    {
      "payee": "Landlord B",
      "forms": [
        "1099-MISC"
      ],
      "why": [
        "MISC box 1 >= $2,000"
      ],
      "warnings": []
    },
    {
      "payee": "Law firm C",
      "forms": [
        "1099-NEC"
      ],
      "why": [
        "NEC box 1a >= $2,000"
      ],
      "warnings": []
    },
    {
      "payee": "Freelancer D",
      "forms": [],
      "why": [
        "No 1099 for this payee based on the amounts given: below the 2026 thresholds (NEC box 1a $2,000; MISC rents and other income $2,000, royalties $10, medical $2,000, attorney $600) and no backup withholding."
      ],
      "warnings": []
    }
  ],
  "forms_1099_nec": 2,
  "forms_1099_misc": 1,
  "total_information_returns": 3,
  "e_file_required": false,
  "due_dates_2027": {
    "1099-NEC to IRS and recipients": "Mon, Feb 1, 2027",
    "1099-MISC to recipients": "Mon, Feb 1, 2027",
    "1099-MISC to recipients (boxes 8, 10)": "Tue, Feb 16, 2027",
    "1099-MISC to IRS, e-filed": "Wed, Mar 31, 2027",
    "1099-MISC to IRS, paper": "Mon, Mar 1, 2027"
  },
  "iris_checklist": [
    "IRIS Transmitter Control Code (TCC)",
    "Payer name, TIN, separate address fields",
    "Recipient name, TIN from Form W-9, street/city/state/ZIP",
    "Use the IRIS CSV template from the Taxpayer Portal (Upload CSV with Form Data, FAQ #8)",
    "Download and send payee copies by the deadline"
  ],
  "sources": [
    "https://www.irs.gov/instructions/i1099mec",
    "https://www.irs.gov/filing/e-file-information-returns-with-iris",
    "https://www.irs.gov/businesses/small-businesses-self-employed/a-guide-to-information-returns"
  ],
  "note": "Not tax advice; file via IRS IRIS. Do not pass SSNs or EINs to this tool.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/us/tools/irs-iris-1099-prep.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
