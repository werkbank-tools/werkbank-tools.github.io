---
title: Do I need a 1099-NEC for 2026? The $2,000 threshold checker
url: https://werkbank-tools.github.io/tools/nec-1099-check.html
lang: en
---

# Do I need a 1099-NEC for 2026? The $2,000 threshold checker

For 2026 payments, Form 1099-NEC is needed at $2,000 or more for services (up from $600) and is due Feb 1, 2027. Medical and health care payments go on Form 1099-MISC box 6, card and app payments on 1099-K. General info, not tax advice.

**DE:** Brauche ich ein 1099-NEC für 2026? Check zur 2.000-$-Grenze — Für US-Zahlungen aus 2026 ist Formular 1099-NEC ab 2.000 $ für Dienstleistungen nötig (bisher 600 $), fällig am 01.02.2027. Medizinische Leistungen gehören auf 1099-MISC Box 6, Karten- und App-Zahlungen auf 1099-K. Keine Steuerberatung.

- Tool id: `nec_1099_check` (W9 Wrangler: 2026 1099-NEC checker (US))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/nec_1099_check` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Check which IRS form a US contractor payment likely needs for 2026: Form 1099-NEC (services, attorneys) or Form 1099-MISC box 6 (medical and health care payments, even to corporations). $2,000 threshold; NEC due Feb 1, 2027. General info, not tax advice. Never pass SSNs/EINs.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `amount_usd` | number | string | yes |  |  |
| `payment_method` | string | no | direct · card; default: "direct" |  |
| `payee_type` | string | no | ind · part · corp; default: "ind" |  |
| `paid_for` | string | no | svc · legal · med · goods; default: "svc" |  |
| `in_course_of_business` | boolean | no | default: true |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "amount_usd": 2400,
  "payment_method": "direct",
  "payee_type": "ind",
  "paid_for": "svc"
}
```

Response:

```json
{
  "tax_year": 2026,
  "threshold_usd": 2000,
  "verdict": "Likely yes",
  "form": "1099-NEC",
  "reason": "You paid $2,400 in 2026, which meets the $2,000 threshold for payments made in 2026. File Form 1099-NEC and send the recipient copy.",
  "deadlines": [
    {
      "what": "Collect W-9s from every contractor",
      "due": "Before you pay them (best practice)"
    },
    {
      "what": "Send Copy B of Form 1099-NEC to the contractor",
      "due": "Mon, February 1, 2027"
    },
    {
      "what": "File Form 1099-NEC with the IRS",
      "due": "Mon, February 1, 2027"
    },
    {
      "what": "E-file required if you file 10 or more information returns in total",
      "due": "Same deadline"
    }
  ],
  "note": "General information, not tax advice. Based on the IRS Instructions for Forms 1099-MISC and 1099-NEC (rev. 12/2026) and IRS Information Return Penalties for returns due in 2027. Do not pass SSNs or EINs.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
