---
title: Batch 1099-NEC screener for 2026, with 2027 IRS penalty tiers
url: https://werkbank-tools.github.io/tools/nec-1099-batch-check.html
lang: en
---

# Batch 1099-NEC screener for 2026, with 2027 IRS penalty tiers

Screen your whole contractor list in one call: who needs a 2026 Form 1099-NEC (or 1099-MISC for medical payments), whether the 10-return e-file rule applies, 24% backup withholding for missing W-9s, and late-filing penalty tiers. Never send SSNs or EINs.

**DE:** 1099-NEC für viele Auftragnehmer auf einmal prüfen (2026), mit IRS-Strafstufen 2027 — Die ganze Liste der US-Auftragnehmer in einem Aufruf prüfen: Wer braucht 2026 ein 1099-NEC (oder 1099-MISC), gilt die E-File-Pflicht ab 10 Formularen, 24 % Backup Withholding bei fehlendem W-9, Strafstufen bei Verspätung. Keine SSN oder EIN senden.

- Tool id: `nec_1099_batch_check` (W9 Wrangler: Batch 2026 1099-NEC screener & IRS 2027 penalty calculator)
- Free web version: https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html
- MCP (streamable HTTP, no key): https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp
- REST: `POST https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/nec_1099_batch_check` (OpenAPI: https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json)
- npm (stdio): `npx -y @ksystemnotifications/werkbank-mcp`
- All tools: https://werkbank-tools.github.io/agents.html

## What it does

Screen a list of US contractors in one call for 2026 Form 1099-NEC (or 1099-MISC for medical payments) filing ($2,000 threshold, NEC due Feb 1, 2027), 10+ e-file rule, 24% backup withholding for missing W-9s, and IRS 2027 late-filing penalty tiers ($60/$130/$340/$690). Never pass SSNs/EINs.

## Inputs

| Field | Type | Required | Values | Notes |
|---|---|---|---|---|
| `contractors` | array | yes | objects: label, amount_usd*, payment_method, payee_type, paid_for, in_course_of_business, missing_w9 |  |

## Example (live response, Dec 12, 2026, v0.5.1)

Input:

```json
{
  "contractors": [
    {
      "label": "Designer A",
      "amount_usd": 3200,
      "payee_type": "ind",
      "paid_for": "svc"
    },
    {
      "label": "Law firm B",
      "amount_usd": 900,
      "payee_type": "corp",
      "paid_for": "legal"
    },
    {
      "label": "Clinic C",
      "amount_usd": 2500,
      "payee_type": "corp",
      "paid_for": "med"
    },
    {
      "label": "Dev D",
      "amount_usd": 5000,
      "payee_type": "ind",
      "paid_for": "svc",
      "missing_w9": true
    }
  ]
}
```

Response:

```json
{
  "tax_year": 2026,
  "deadline": "Mon, February 1, 2027",
  "total_screened": 4,
  "likely_need_1099_count": 3,
  "efile_required": false,
  "total_backup_withholding_24pct_usd": 1200,
  "penalties_due_2027": {
    "within_30_days_per_form_usd": 60,
    "day_31_to_aug_1_per_form_usd": 130,
    "after_aug_1_per_form_usd": 340,
    "intentional_disregard_per_form_usd": 690,
    "estimated_if_all_late_30d_irs_only_usd": 180,
    "estimated_if_all_unfiled_after_aug1_irs_only_usd": 1020,
    "note_two_penalties": "IRS filing and recipient copy carry separate penalties; missing both can double the per-contractor exposure."
  },
  "contractors": [
    {
      "label": "Designer A",
      "amount_usd": 3200,
      "verdict": "Likely yes",
      "form": "1099-NEC",
      "reason": "You paid $3,200 in 2026, which meets the $2,000 threshold for payments made in 2026. File Form 1099-NEC and send the recipient copy.",
      "missing_w9": false,
      "backup_withholding_24pct_usd": 0
    },
    {
      "label": "Law firm B",
      "amount_usd": 900,
      "verdict": "Not yet",
      "form": "1099-NEC",
      "reason": "Payments to attorneys are reportable even if the firm is a corporation. Threshold for 2026 payments: $2,000.",
      "missing_w9": false,
      "backup_withholding_24pct_usd": 0
    },
    {
      "label": "Clinic C",
      "amount_usd": 2500,
      "verdict": "Likely yes, on Form 1099-MISC",
      "form": "1099-MISC (box 6)",
      "reason": "Medical and health care payments of $2,000 or more are reported on Form 1099-MISC, box 6, not on Form 1099-NEC. This applies even when the provider is a corporation.",
      "missing_w9": false,
      "backup_withholding_24pct_usd": 0
    },
    {
      "label": "Dev D",
      "amount_usd": 5000,
      "verdict": "Likely yes",
      "form": "1099-NEC",
      "reason": "You paid $5,000 in 2026, which meets the $2,000 threshold for payments made in 2026. File Form 1099-NEC and send the recipient copy.",
      "missing_w9": true,
      "backup_withholding_24pct_usd": 1200
    }
  ],
  "note": "General information, not tax advice. Based on the IRS Instructions for Forms 1099-MISC and 1099-NEC (rev. 12/2026) and IRS Information Return Penalties for returns due in 2027. Do not pass SSNs or EINs.",
  "human_tool": "https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger"
}
```

General information, not tax or legal advice. Never send SSNs, EINs or patient data.
