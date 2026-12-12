---
title: W-9 request email template (free, copy and send)
url: https://werkbank-tools.github.io/tools/w9-request-email.html
lang: en
---

# W-9 request email template (free, copy and send)

A polite W-9 request email with the official IRS fw9.pdf link and a reminder not to send SSNs or EINs as plain email attachments.

**DE:** W-9 anfordern: E-Mail-Vorlage für US-Auftragnehmer — Eine höfliche E-Mail zur W-9-Anforderung mit dem offiziellen IRS-Link (fw9.pdf) und dem Hinweis, SSN oder EIN nicht als einfachen E-Mail-Anhang zu senden.

- Tool id: `w9_request_email` (W9 Wrangler: W-9 request email (US))
- Free web version: https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/w9_request_email` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Generate a polite W-9 request email with the official IRS fw9.pdf link and a reminder not to send SSNs/EINs as plain email attachments.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `business_name` | string | no |  |  |
| `contractor_first_name` | string | no |  |  |
| `reply_by` | string | no |  |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "business_name": "Example Studio LLC",
  "contractor_first_name": "Sam",
  "reply_by": "January 15, 2027"
}
```

Response:

```json
{
  "subject": "Quick request: Form W-9 for Example Studio LLC",
  "body": "Hi Sam,\n\nThanks again for your work with Example Studio LLC this year. To prepare our year-end tax forms, could you send us a completed Form W-9 by January 15, 2027?\n\nYou can download the current form here: https://www.irs.gov/pub/irs-pdf/fw9.pdf\n\nBecause the W-9 includes your taxpayer ID number, please do not send it as a regular email attachment. [Tell them your secure option, e.g. an encrypted upload link or a phone call.]\n\nIf you already sent one this year and nothing changed, just let me know.\n\nThank you!\nExample Studio LLC",
  "irs_w9_pdf": "https://www.irs.gov/pub/irs-pdf/fw9.pdf",
  "note": "General information, not tax advice. Based on the IRS Instructions for Forms 1099-MISC and 1099-NEC (rev. 12/2026) and IRS Information Return Penalties for returns due in 2027. Do not pass SSNs or EINs.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
