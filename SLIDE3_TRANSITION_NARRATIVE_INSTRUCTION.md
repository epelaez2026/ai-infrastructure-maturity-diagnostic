# Claude Code Task — Slide 3: "What Moving From Current to Target Means"

## Objective
Rework **slide 3** of the diagnostic PDF summary from the current numeric
"Top Transformation Priorities" list into a **high-level transition narrative**:
1. a short, band-appropriate rationale for why the client should begin with their
   **largest-gap capabilities** (weak foundations constrain everything above them;
   focusing on the biggest gaps first yields the most leverage and sets sequencing), and
2. for each priority capability, **one high-level sentence** describing what
   *advancing that capability from current toward target* means — the arc across
   **people, process, and technology**, tuned to the size of the gap.

Slides 1, 2, and 4 are final. Only slide 3 changes.

## Content is already curated — do not author copy
The client-facing copy has been written and validated. **Use it as-is; do not generate
new sentences at build or render time.** Drop the provided file in as:
`src/core/capabilityTransitions.ts`

It exports:
- `capabilityTransitions: Record<string, { wide: string; moderate: string }>` — the 14
  capabilities (keyed by rubric `id`), each with two variants.
- `priorityRationaleIntro: Record<'wide' | 'moderate', string>` — the opening rationale, two variants.
- `gapBand(gap)`, `transitionFor(capabilityId, gap)`, `rationaleIntroFor(topPriorityGap)` — selectors.

### Band selection (gap chooses the variant; the gap is never printed)
- `wide`  → gap **> 2** (`GAP_BAND_THRESHOLD = 2`): a near-foundational build.
- `moderate` → gap **≤ 2**: a focused advancement.

## Source lineage (context, not to be shipped)
The copy was distilled from `src/core/capabilityCharacterization.ts` (the People/Process/
Technology × level 0–5 model). **That file is DXC-Internal** and must not be printed or
referenced on the client slide. The provided copy already contains no verbatim overlap
with it (validated: 0 exact matches, 0 shared 8-word spans across 580 points).

## Hard constraints (do not violate)
1. **No diagnostic data on slide 3.** No numeric scores, current/target levels, or gap
   sizes — no digits representing any of these. (Those live on slides 1–2.)
   - **Documented exception — the gap bar.** Each priority shows a small orange bar
     under its name whose *width* is proportional to that capability's current→target
     gap (normalized against the 0–5 maturity scale, `GAP_SCALE_MAX = 5`). This is the
     only place slide 3 conveys gap magnitude, and it does so **visually only — never as
     a digit**, so the "no digits" rule and its test still hold. The bar is a relative
     size cue that reinforces the sequencing rationale; it is intentional and approved.
2. **No internal IP.** Do not import, print, or paraphrase `capabilityCharacterization.ts`
   into the slide.
3. **Curated & rules-based, no render-time LLM** (CLAUDE.md §10). Selection is a pure
   lookup by `capabilityId` + `gap`.
4. **American English** throughout.
5. **Teaser framing preserved** — the intro already carries the "indicative / starting
   point for a conversation with DXC" disclaimer; keep the footer disclaimer too.

## Renderer wiring (slide 3)
1. Compute the top-N priority capabilities from the existing scoring output (same source
   that fed the old priorities list). Keep N consistent with today's slide (5).
2. `topGap = max(gap)` across the shown priorities → `rationaleIntroFor(topGap)` for the
   opening paragraph, so the framing matches whether the lead capabilities are
   foundational (wide) or focused (moderate).
3. Render the intro, then each priority as a curated **capability icon** (from
   `capabilityIcons` / `iconFor(capabilityId)` — one representative emoji per capability,
   part of the deterministic TS data) followed by the **capability name** (NO
   scores/levels/gaps), a **gap bar** (see the documented exception above), and
   `transitionFor(priority.capabilityId, priority.gap)`.
4. Retain the indicative footer disclaimer.
   *Optional toggle:* if a fully non-attributed variant is ever wanted, render the intro
   plus a single generic paragraph and omit names — not required for this task.

## Tests
Add the provided `src/tests/capabilityTransitions.test.ts` (Vitest). It asserts:
- keys exactly match the 14 rubric capability ids;
- both bands present and non-empty for every capability;
- no digits in any message or intro variant;
- no characterization point is quoted verbatim (IP protection);
- `gapBand` / `transitionFor` / `rationaleIntroFor` select correctly.

## Acceptance checks
- Slide 3 shows no digits representing scores, levels, or gaps.
- Intro variant matches the largest-gap band among the shown priorities.
- Each priority renders name + the band-correct sentence.
- `npm run test` passes, including the new suite.
- Board-level readability; American English; teaser disclaimer present.
