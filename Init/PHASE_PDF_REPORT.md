# PHASE_PDF_REPORT.md — Branded 2-page PDF summary

> Build spec for the downloadable PDF report. Read `Init/claude.md` (governance),
> `PHASE1_README.md` (scoring API), and `.claude/skills/design-system/SKILL.md`
> (tokens) first. This document pins down the layout, the exact data each block
> reads, the narrative logic, and the generation approach. Do not restate scoring
> logic — consume `AssessmentResult` from the scoring engine as-is.

---

## 1. Purpose & guardrails

The PDF is a **forwardable leave-behind**, not a report that substitutes for the
paid engagement. Design assumption: **the primary reader did NOT take the
assessment** — they were forwarded it by a colleague and have zero context. So the
PDF carries a little more scaffolding than the on-screen results (what this is,
what the levels mean, what to do next).

Hard rules (from the project governance):
- **Teaser, not substitute.** Nothing here replaces the guided, evidence-based
  engagement. Every page reinforces that the real diagnostic validates these
  indicative findings.
- **~2 pages.** Target two pages; three is the absolute ceiling. If content
  overflows, cut detail — do not add pages.
- **Indicative framing throughout.** The score is a conversation-starter, never an
  audit verdict. Keep the "indicative / starting point" language prominent.
- **No LLM-generated text.** The narrative paragraph is templated (rules-based)
  from the scores. No live model calls in V1.
- **Protect the IP.** Do NOT render the full 14-capability level detail, any
  evidence-catalog language, or the AI Factory Readiness Index. Those stay in the
  engagement. (The on-screen heatmap is fine on screen; it does NOT go in the PDF.)
- **American English. WCAG-conscious color** (don't rely on color alone; pair with
  labels/values). Neutral placeholder logo — no DXC proprietary logo/imagery yet.

---

## 2. Data source

The PDF is a pure function of the scoring output plus a few metadata fields. It
reads the `AssessmentResult` object already produced by the scoring engine
(`src/core`), so the PDF and the UI never diverge.

Fields consumed (see `PHASE1_README.md` / `types.ts`):

```
AssessmentResult
  overallCurrent      number     → "Overall Maturity" card (e.g. 0.7)
  overallTarget       number     → "Target Maturity" card (e.g. 3.5)
  overallGap          number     → "Transformation Gap" card (e.g. 2.8)
  overallTier         { level, name }  → tier label under overall (e.g. "No AI Readiness")
  areas[]             AreaResult → "Maturity by Transformation Area" cards + radar
    code, name
    currentAvg, targetAvg, gapAvg
  priorities[]        CapabilityResult[]  (already gap-sorted desc)
    capabilityName, current, target, gap  → Top-5 priorities list
  bindingConstraint   { capabilityName, current, areaCode }  → "Starting Point" callout
```

Metadata to pass alongside (not from the scoring engine):
- `generatedDate` (ISO date, formatted for display)
- `contactUrl` / `contactEmail` for the CTA (from env/config, not hard-coded)
- optional `prospectName` / `companyName` if lead capture supplies them (V1 may
  omit — design must render cleanly without them)

Display rounding: show one decimal for averages (0.7, 3.5) — round for display
only, never mutate the underlying values. Gaps shown as `+N`.

---

## 3. Layout — Page 1 (the verdict at a glance)

Order top to bottom:

1. **Header band.** Placeholder logo left; document title right or centered:
   "AI Infrastructure Maturity — Indicative Self-Assessment". Small subtitle:
   "Prepared for {companyName || 'your organization'} · {generatedDate}".

2. **Indicative disclaimer banner** (reuse the on-screen copy):
   "These results are indicative and provide a starting point for a conversation
   about your AI infrastructure maturity. A detailed assessment requires evidence
   validation through interviews and workshops." Styled as the existing warning/
   info banner. Keep it high on the page — it's honest AND a sales hook.

3. **Three headline cards** (identical to the on-screen cards):
   - Overall Maturity → `overallCurrent` (1 dp) + `overallTier.name`
   - Target Maturity → `overallTarget` (1 dp) + tier name for the target
   - Transformation Gap → `overallGap` (1 dp) + the word "levels"
   Use the accent-outlined card style from the design system.

4. **Radar chart** — current vs. target across the four areas. This is the single
   most forwardable visual. Render from the SAME chart the UI shows (capture the
   rendered SVG/canvas to an image — see §6), so PDF and UI never drift. Include
   the Current/Target legend. Current and target series must differ by more than
   color (fill vs. outline / solid vs. dashed).

5. **"Starting Point" callout** — from `bindingConstraint`:
   Title "Starting Point", then `capabilityName`, "Current maturity: {current}",
   and one templated sentence: "This capability has the lowest current maturity and
   is a natural starting point for your AI infrastructure transformation." Framed as
   opportunity, not failure. (Do NOT expose the full binding-constraint methodology.)

6. **Auto-generated narrative paragraph** (templated — see §5). 3–4 sentences that
   let a cold reader grasp the picture: where they are, where they want to be, the
   gap, and the single starting point.

---

## 4. Layout — Page 2 (detail + call to action)

1. **Maturity by Transformation Area** — four compact cards, one per `areas[]`
   entry: area `name`, Current (`currentAvg`, 1 dp), Target (`targetAvg`, 1 dp),
   Gap (`gapAvg`, 1 dp). Mirrors the on-screen block.

2. **Top transformation priorities** — from `priorities[]`, **capped at the top 5**.
   Each row: rank badge (#1–#5), `capabilityName`, and
   "Current: {current} → Target: {target} (gap: {gap})". Below the list, one muted
   line: "{priorities.length − 5} further capabilities were assessed." (Do not list
   all 14 — that over-discloses the diagnostic and overwhelms the reader.)

3. **"What the levels mean" strip** — a one-line gloss of the six tiers so a cold
   reader can interpret "0.7 / 5":
   `0 No AI Readiness · 1 Experimental, Isolated AI · 2 Emerging AI Capability ·
   3 Structured AI Platform · 4 Optimized AI Factory · 5 Autonomous AI Infrastructure`
   Pull tier names from the rubric `scale.tiers`, not hard-coded, so they stay in
   sync with the gold source.

4. **Call to action** (the most important block on the page). Heading + short body:
   "This self-assessment is a starting point. A DXC AI Infrastructure Strategy
   engagement validates these findings through structured interviews and workshops
   and produces a prioritized transformation roadmap." Then a clear next step:
   "Request a 60-minute executive briefing" with `contactUrl` / `contactEmail`.
   Use a primary button-style block (rendered as a prominent box in print).

5. **Footer** (both pages): generation date, page number, a confidentiality line,
   and "Results are based on self-reported inputs and are indicative only."

---

## 5. Templated narrative logic (rules-based, no LLM)

Produce the page-1 paragraph deterministically from the scores. Reference
implementation shape (pure function; unit-test it):

```
buildNarrative(result): string
```

Compose from parts:
- **Position:** "Your organization scores an indicative {overallCurrent|1dp} out of
  5 — {overallTier.name} — across the four AI-infrastructure transformation areas."
- **Ambition:** "Your stated 1–3 year target is {overallTarget|1dp}, a transformation
  gap of {overallGap|1dp} levels."
- **Starting point:** "The lowest current capability is {bindingConstraint.capabilityName},
  a natural first focus."
- **Widest gap area (optional 4th sentence):** pick the area with the largest
  `gapAvg`; "The widest area gap is in {area.name} (+{gapAvg|1dp})."

Rules:
- Choose phrasing bands by score where useful (e.g. gap ≥ 3 → "a substantial
  transformation gap"; 1.5–3 → "a meaningful gap"; < 1.5 → "a moderate gap") — keep
  the bands in a small table, easy to tune.
- Never imply certainty ("you are at level X"); always "indicative".
- Keep to 3–4 sentences. Board-readable, no jargon.
- Deterministic: same input → same text (test this).

---

## 6. Generation approach

**V1 = client-side (in the browser). Ship this first.** Rationale: no backend
dependency, no PII leaves the device, works before the Phase 3 Lambda exists, and
matches the "minimal backend / teaser" principles. Aligns with the README, which
lists server PDF generation as an *optional* Phase 3 enhancement.

Recommended technique:
- Build the report as a dedicated, print-styled React view/route (its own
  component tree, not the interactive dashboard), sized to A4/Letter at print DPI.
- For the radar chart, capture the already-rendered Recharts SVG and embed it as an
  image so the PDF matches the UI exactly (do not re-implement the chart in a PDF
  lib).
- Generate via a client-side lib (e.g. `jsPDF` + `html2canvas`, or `react-pdf`).
  Pick one; keep it isolated behind a single `generatePdf(result, meta)` module so
  the rest of the app doesn't couple to the lib choice.

**Phase 3 (optional, later): server-side.** When lead capture is built, a Lambda
can render the same HTML template to a pixel-perfect PDF (headless Chromium) and
email it to the prospect. Defer until the GDPR/retention questions (open in the
README) are resolved, since server generation means assessment data touches a
server. Keep the report template shared so both paths render identically.

Decision record: **default to client-side for V1**; add the server path only if
DXC wants emailed, server-generated copies as a sales-ops motion.

---

## 7. Print & accessibility details

- Page size: support both A4 and Letter (config flag); default Letter for US region.
- Embed fonts (the design-system typeface) so the PDF renders consistently off the
  author's machine; provide a safe fallback stack.
- Margins generous enough to survive printing; no content in the bleed.
- Sufficient contrast for text and chart series; never encode meaning in color
  alone (pair with numeric labels — already true of the cards).
- Reasonable file size (compress the chart raster).
- Filename: `AI-Infra-Maturity-Summary_{YYYY-MM-DD}.pdf` (and `_{companyName}` if
  present, slugified).

---

## 8. Explicitly out of scope for the PDF

- The full 14-capability heatmap with per-level detail (stays on screen / in the
  engagement).
- Any evidence-catalog wording or the AI Factory Readiness Index.
- LLM-generated narrative or recommendations.
- Editable/interactive elements — the PDF is a static snapshot.

---

## 9. Acceptance criteria

- [ ] Renders in ~2 pages (≤ 3 hard max) for representative low/mid/high inputs.
- [ ] All numbers match the on-screen results for the same `AssessmentResult`.
- [ ] Radar image matches the UI chart (same data, same current/target encoding).
- [ ] Top-5 priorities shown, with an accurate "{N} further capabilities" line.
- [ ] Tier gloss and area names are sourced from the rubric (not hard-coded).
- [ ] Narrative is deterministic and unit-tested (same input → same text).
- [ ] Indicative disclaimer + CTA present and prominent on the correct pages.
- [ ] No DXC proprietary logo/imagery; tokens drive all styling.
- [ ] Renders cleanly when `prospectName` / `companyName` are absent.
- [ ] `generatePdf(result, meta)` is the single entry point; lib choice isolated.
