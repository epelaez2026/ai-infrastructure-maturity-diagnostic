#!/usr/bin/env python3
"""Generate src/rubric/rubric.ts from the gold-source maturity model spreadsheet.

Usage:
    python scripts/generate_rubric.py [path/to/CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx]

This keeps the TypeScript rubric asset reproducible: when a new gold-source
version ships, re-run this script rather than hand-editing rubric.ts.
Requires: openpyxl  (pip install openpyxl)
"""
import sys
import re
import json
from pathlib import Path
from openpyxl import load_workbook

DEFAULT_SRC = "CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx"
OUT = Path(__file__).resolve().parent.parent / "src" / "rubric" / "rubric.ts"

# Excel tab name -> (area code, display name). Tab names are the V0.4 US names.
AREAS = [
    ("Intent & Governance", "INTENT_GOVERNANCE", "Intent & Governance"),
    ("Platform & Infrastructure", "PLATFORM_INFRASTRUCTURE", "Platform & Infrastructure"),
    ("Engineering & Operations", "ENGINEERING_OPERATIONS", "Engineering & Operations"),
    ("AI Value Realization & Econ.", "VALUE_ECONOMICS", "AI Value Realization & Economics"),
]

TIERS = [
    "No AI Readiness",
    "Experimental, Isolated AI",
    "Emerging AI Capability",
    "Structured AI Platform",
    "Optimized AI Factory",
    "Autonomous AI Infrastructure",
]


def norm(s):
    return re.sub(r"\s+", " ", str(s).strip()) if s is not None else ""


def cap_id(name):
    words = re.sub(r"[^A-Za-z0-9]+", " ", name).strip().split()
    return words[0].lower() + "".join(w.capitalize() for w in words[1:])


def split_dash(text):
    parts = re.split(r"\s*[—–]\s*", text, maxsplit=1)
    return parts[0].strip(), (parts[1].strip() if len(parts) > 1 else "")


def esc(s):
    return s.replace("\\", "\\\\").replace("'", "\\'")


def build(src_path):
    wb = load_workbook(src_path, data_only=True)
    areas = []
    for sheet, code, disp in AREAS:
        ws = wb[sheet]
        caps = []
        for r in range(3, ws.max_row + 1):
            raw = ws.cell(row=r, column=1).value
            if not raw or not str(raw).strip():
                continue
            name, desc = split_dash(norm(raw))
            levels = []
            for lvl, col in enumerate(range(2, 8)):  # B..G = level 0..5
                hl, detail = split_dash(norm(ws.cell(row=r, column=col).value))
                levels.append((lvl, hl, detail))
            caps.append({"id": cap_id(name), "name": name, "description": desc, "levels": levels})
        areas.append({"code": code, "name": disp, "capabilities": caps})
    return areas


def render(areas):
    L = []
    L.append("// AUTO-GENERATED from CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx (gold source).")
    L.append("// Do not edit by hand. Regenerate via scripts/generate_rubric.py when the gold source changes.")
    L.append("// Content: 4 transformation areas -> 14 capabilities -> 6 maturity levels (0-5).")
    L.append("")
    L.append("import type { Rubric } from './types';")
    L.append("")
    L.append("export const rubric: Rubric = {")
    L.append("  version: 'ai-infra-maturity-v0.4-US',")
    L.append("  source: 'CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx',")
    L.append("  scale: {")
    L.append("    min: 0,")
    L.append("    max: 5,")
    L.append("    tiers: [")
    for i, t in enumerate(TIERS):
        L.append(f"      {{ level: {i}, name: '{esc(t)}' }},")
    L.append("    ],")
    L.append("  },")
    L.append("  areas: [")
    for a in areas:
        L.append("    {")
        L.append(f"      code: '{a['code']}',")
        L.append(f"      name: '{esc(a['name'])}',")
        L.append("      capabilities: [")
        for c in a["capabilities"]:
            L.append("        {")
            L.append(f"          id: '{c['id']}',")
            L.append(f"          name: '{esc(c['name'])}',")
            L.append(f"          description: '{esc(c['description'])}',")
            L.append("          levels: [")
            for lvl, hl, detail in c["levels"]:
                L.append(f"            {{ level: {lvl}, headline: '{esc(hl)}', detail: '{esc(detail)}' }},")
            L.append("          ],")
            L.append("        },")
        L.append("      ],")
        L.append("    },")
    L.append("  ],")
    L.append("};")
    L.append("")
    return "\n".join(L)


def main():
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(DEFAULT_SRC)
    if not src.exists():
        sys.exit(f"Gold-source spreadsheet not found: {src}")
    areas = build(src)
    total = sum(len(a["capabilities"]) for a in areas)
    if [len(a["capabilities"]) for a in areas] != [3, 4, 3, 4] or total != 14:
        sys.exit(f"Unexpected capability counts: {[len(a['capabilities']) for a in areas]} (expected 3/4/3/4)")
    OUT.write_text(render(areas))
    print(f"Wrote {OUT} ({total} capabilities across {len(areas)} areas)")


if __name__ == "__main__":
    main()
