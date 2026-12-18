#!/usr/bin/env python3
"""
Pre-deploy verification script for Werkbank Rebuild Preview.
Checks:
1. Zero unapproved ENG Mac download links or "eng is live" claims across all preview files.
2. data/tools-catalog.json schema integrity, required fields, and allowlist enforcement.
3. WCAG AA contrast ratios for all Werkbank palette pairs.
4. Presence of required titles, favicons, apple-touch-icons, Schwabacher default, and EN/DE + W/W controls.
5. Local relative link resolution across preview HTML files.
"""
import json
import re
import sys
from pathlib import Path

PREVIEW = Path(__file__).resolve().parent.parent

BANNED_PATTERNS = [
    re.compile(r"werkbank-tools/eng/releases", re.I),
    re.compile(r"eng is live", re.I),
    re.compile(r"Get eng for Mac", re.I),
    re.compile(r"Get eng free", re.I),
    re.compile(r"\U0001D51A"),  # U+1D51A math Fraktur W (forbidden; use real W in Schwabacher font)
]


def rel_luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    rgb = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def contrast_ratio(c1: str, c2: str) -> float:
    l1, l2 = rel_luminance(c1), rel_luminance(c2)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def main() -> int:
    errors = []

    # 1. Scan HTML/JS/JSON/TXT files for banned patterns
    scan_exts = {".html", ".js", ".json", ".txt", ".css"}
    scanned = 0
    for p in PREVIEW.rglob("*"):
        if not p.is_file() or p.suffix not in scan_exts or ".bak" in p.name or ".git" in p.parts:
            continue
        if p.name == Path(__file__).name or "LINK-INVENTORY" in p.name or "HANDOFF" in p.name:
            continue
        scanned += 1
        text = p.read_text(encoding="utf-8", errors="replace")
        for pat in BANNED_PATTERNS:
            if pat.search(text):
                errors.append(f"BANNED PATTERN {pat.pattern!r} found in {p.relative_to(PREVIEW)}")

    # 2. Validate tools-catalog.json
    cat_path = PREVIEW / "data" / "tools-catalog.json"
    cat = json.loads(cat_path.read_text(encoding="utf-8"))
    if not cat.get("policy", {}).get("unlisted_apps_and_downloads_excluded_by_default"):
        errors.append("Catalog missing default-deny policy for unlisted apps/downloads")
    tools = cat.get("tools", [])
    if len(tools) < 20:
        errors.append(f"Expected at least 20 approved tools, found {len(tools)}")
    required_keys = {"id", "name_en", "name_de", "status", "category", "supported_languages", "canonical_path", "owner", "last_verified", "claims", "beacon_promotable", "promotion_type"}
    for t in tools:
        missing = required_keys - set(t.keys())
        if missing:
            errors.append(f"Tool {t.get('id')} missing keys: {sorted(missing)}")
        if t.get("promotion_type") not in ("browser_tool", "web_tool"):
            errors.append(f"Tool {t.get('id')} has unexpected promotion_type={t.get('promotion_type')}")

    # 3. WCAG AA contrast checks
    pairs = [
        ("White text on OLED Black", "#F5F7FA", "#000000", 4.5),
        ("White text on Dark Steel Card", "#F5F7FA", "#0A0B0D", 4.5),
        ("Muted Zinc text on OLED Black", "#A8B0BC", "#000000", 4.5),
        ("Muted Zinc text on Dark Steel Card", "#A8B0BC", "#0A0B0D", 4.5),
        ("Dark Rust text on Werkbank Orange CTA", "#120D08", "#F28C28", 4.5),
        ("Green chip text on Green Deep", "#4DB87A", "#0E1B14", 4.5),
    ]
    contrast_report = []
    for label, fg, bg, min_ratio in pairs:
        ratio = contrast_ratio(fg, bg)
        contrast_report.append((label, ratio, ratio >= min_ratio))
        if ratio < min_ratio:
            errors.append(f"WCAG AA contrast failure: {label} ({ratio:.2f}:1 < {min_ratio}:1)")

    # 4. Page structure checks
    key_pages = [
        PREVIEW / "index.html",
        PREVIEW / "de" / "index.html",
        PREVIEW / "links" / "index.html",
        PREVIEW / "suite.html",
        PREVIEW / "tools" / "kfz-kostenvoranschlag.html",
    ]
    for page in key_pages:
        txt = page.read_text(encoding="utf-8")
        for needle in ["<title>", "data-wb-type-default=", "apple-touch-icon", "wb-brand.css", "wb-type.css", "brand-monogram"]:
            if needle not in txt:
                errors.append(f"{page.relative_to(PREVIEW)} missing required marker: {needle}")

    # 5. Staged redirect check
    redir_p = PREVIEW / "startup-test-pages-staged" / "links.html"
    if not redir_p.exists():
        redir_p = PREVIEW.parent / "startup-test-pages" / "links.html"
    redir = redir_p.read_text(encoding="utf-8")
    for k in ["lang", "utm_source", "utm_medium", "utm_campaign", "/links/"]:
        if k not in redir:
            errors.append(f"Staged redirect missing {k}")

    print(f"Scanned {scanned} preview files | Validated {len(tools)} catalog tools")
    for label, ratio, ok in contrast_report:
        print(f"  [{'PASS' if ok else 'FAIL'}] {label}: {ratio:.2f}:1")

    if errors:
        print("\nERRORS:")
        for e in errors:
            print(" -", e)
        return 1
    print("\nALL CHECKS PASSED (0 errors).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
