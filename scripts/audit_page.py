#!/usr/bin/env python3
"""Static craft & quality auditor for pages built with the folio-weblog skill."""

import os
import re
import sys
from pathlib import Path


def read_bundle(html_path: Path):
    html = html_path.read_text(encoding="utf-8", errors="replace")
    css_parts = re.findall(r"<style[^>]*>(.*?)</style>", html, re.S | re.I)
    for href in re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]*href=["\']([^"\']+)["\']', html, re.I):
        if href.startswith(("http://", "https://", "//")):
            continue
        p = (html_path.parent / href.split("?")[0]).resolve()
        if p.exists():
            css_parts.append(p.read_text(encoding="utf-8", errors="replace"))
    return html, "\n".join(css_parts)


def audit(html_path: Path):
    html, css = read_bundle(html_path)
    results = []

    def check(status, code, msg):
        results.append((status, code, msg))

    # 1. Viewport & semantic landmarks
    if re.search(r'<meta[^>]+name=["\']viewport["\']', html, re.I):
        check("PASS", "viewport", "Responsive viewport meta tag present")
    else:
        check("FAIL", "viewport", "Missing <meta name='viewport'>")

    landmarks = [tag for tag in ("header", "main", "nav", "footer") if re.search(rf"<{tag}\b", html, re.I)]
    if len(landmarks) >= 3:
        check("PASS", "landmarks", f"Semantic landmarks found: {', '.join(landmarks)}")
    else:
        check("WARN", "landmarks", f"Sparse semantic landmarks ({', '.join(landmarks) or 'none'})")

    # 2. Typography craft
    if "tabular-nums" in css:
        check("PASS", "tabular-nums", "font-variant-numeric: tabular-nums enforced")
    else:
        check("FAIL", "tabular-nums", "Missing font-variant-numeric: tabular-nums for numeric alignment")

    if "-webkit-font-smoothing" in css:
        check("PASS", "smoothing", "Optical font smoothing enabled")
    else:
        check("WARN", "smoothing", "Consider -webkit-font-smoothing: antialiased on body")

    if "text-wrap" in css:
        check("PASS", "text-wrap", "Modern text-wrap (balance/pretty) present")
    else:
        check("WARN", "text-wrap", "Consider text-wrap: balance on headings and pretty on prose")

    if re.search(r"clamp\s*\(", css):
        check("PASS", "fluid-type", "Fluid clamp() sizing detected")
    else:
        check("WARN", "fluid-type", "No clamp() fluid typography detected")

    # 3. Apple restraint / anti-slop checks
    slop_hexes = re.findall(r"#(?:6366f1|a855f7|8b5cf6|ec4899|00ffff|ff00ff)\b", css, re.I)
    if slop_hexes:
        check("WARN", "anti-slop-color", f"Detected common neon-SaaS colors: {sorted(set(slop_hexes))}")
    else:
        check("PASS", "anti-slop-color", "No neon-purple/cyan AI-slop palette detected")

    backdrop_count = len(re.findall(r"(?<!-webkit-)backdrop-filter\s*:", css))
    if 1 <= backdrop_count <= 5:
        check("PASS", "frosted-restraint", f"Restrained frosted chrome usage ({backdrop_count} declarations)")
    elif backdrop_count == 0:
        check("WARN", "frosted-restraint", "No frosted sticky chrome (backdrop-filter) found")
    else:
        check("WARN", "frosted-restraint", f"Heavy backdrop-filter usage ({backdrop_count} declarations); keep strictly on chrome/overlays")

    pure_black_body = re.search(r"body\s*\{[^}]*color\s*:\s*(?:#000\b|#000000\b|black\b)", css, re.I | re.S)
    if pure_black_body:
        check("WARN", "ink-tone", "Body uses pure #000 black; prefer refined charcoal ink (#1C1F23 / #1D242E)")
    else:
        check("PASS", "ink-tone", "Refined charcoal ink hierarchy (no raw pure-black body text)")

    # 4. Accessibility, motion & print
    if "focus-visible" in css:
        check("PASS", "focus-visible", ":focus-visible keyboard ring styled")
    else:
        check("FAIL", "focus-visible", "Missing :focus-visible styling")

    if "prefers-reduced-motion" in css:
        check("PASS", "reduced-motion", "prefers-reduced-motion media query present")
    else:
        check("FAIL", "reduced-motion", "Missing @media (prefers-reduced-motion: reduce)")

    if "@media print" in css:
        check("PASS", "print", "@media print rules included")
    else:
        check("WARN", "print", "Consider adding @media print rules for clean archival export")

    # 5. Interactive affordances
    interactive_signals = sum([
        bool(re.search(r'aria-pressed=', html)),
        bool(re.search(r'aria-selected=', html)),
        bool(re.search(r'<canvas\b|<svg\b', html, re.I)),
        bool(re.search(r'<dialog\b|<details\b', html, re.I)),
    ])
    if interactive_signals >= 2:
        check("PASS", "interactivity", f"Rich interactive editorial signals detected ({interactive_signals}/4 categories)")
    else:
        check("WARN", "interactivity", "Low interactive density; consider segmented controls, interactive figures, or collapsible details")

    # Summary
    fails = sum(1 for s, _, _ in results if s == "FAIL")
    warns = sum(1 for s, _, _ in results if s == "WARN")
    passes = sum(1 for s, _, _ in results if s == "PASS")

    print(f"folio-weblog audit -> {html_path}")
    print("=" * 68)
    for status, code, msg in results:
        icon = {"PASS": "[PASS]", "WARN": "[WARN]", "FAIL": "[FAIL]"}[status]
        print(f"  {icon} {code:<18} {msg}")
    print("=" * 68)
    print(f"Score: {passes} PASS · {warns} WARN · {fails} FAIL")
    return 1 if fails else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: audit_page.py <path/to/index.html>")
        sys.exit(2)
    target = Path(sys.argv[1]).resolve()
    if not target.exists():
        print(f"File not found: {target}")
        sys.exit(2)
    sys.exit(audit(target))
