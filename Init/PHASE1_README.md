# Phase 1 — Rubric asset + scoring engine

This is the deterministic core of the AI Infrastructure Maturity self-diagnostic:
the typed rubric (generated from the V0.4 US gold source) and a pure, unit-tested
scoring engine. The UI (Phase 2) reads from these; no scoring logic should live in
components. See `CLAUDE.md` for the full project spec.

## What's here

```
src/
  rubric/
    types.ts       Type definitions (rubric + assessment input/output)
    rubric.ts      AUTO-GENERATED rubric asset (4 areas, 14 capabilities, 6 levels)
    index.ts       Barrel export
  scoring/
    scoring.ts     Pure scoring engine (validation, averages, gaps, priorities, binding constraint)
    index.ts       Barrel export
    __tests__/
      scoring.test.ts   28 unit tests (rubric integrity + scoring behavior)
scripts/
  generate_rubric.py    Regenerates src/rubric/rubric.ts from the gold-source .xlsx
```

## Commands

```bash
npm install
npm test         # run the 28 unit tests (vitest)
npm run typecheck  # strict tsc --noEmit
```

## Regenerating the rubric

`src/rubric/rubric.ts` is **generated, not hand-edited**. When a new gold-source
version ships, re-run:

```bash
python scripts/generate_rubric.py path/to/CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx
```

The script asserts the 3/4/3/4 capability distribution and fails loudly if the
source shape changes unexpectedly. After regenerating, run `npm test` — the rubric
integrity tests will catch structural regressions (wrong counts, missing levels,
UK spellings, duplicate ids).

## Scoring model (as implemented)

- **Area score** = mean of its capability current scores (exact, unrounded — round
  only for display).
- **Overall score** = mean of the four area averages (NOT the raw mean of 14
  capabilities — this weights each area equally regardless of capability count; a
  dedicated test locks this behavior in).
- **Gap** = target − current, floored at 0, at capability / area / overall levels.
- **Priorities** = all capabilities sorted by descending gap; ties broken by lower
  current, then id (fully deterministic).
- **Binding constraint** = the single lowest current-state capability (ties broken
  by id). This is the "starting point" callout — frame it as an opportunity in the
  UI, and do NOT expose the full binding-constraint gating methodology (that stays
  in the paid engagement).
- **Overall tier** = `overallCurrent` floored to a 0–5 tier name.

## Public API

```ts
import { rubric } from './src/rubric';
import { scoreAssessment, validateResponses, tierForScore } from './src/scoring';

const result = scoreAssessment(rubric, responses); // responses: one per capability
// result.overallCurrent / overallTarget / overallGap / overallTier
// result.areas[].currentAvg / targetAvg / gapAvg / capabilities[]
// result.priorities[]          (gap-ranked)
// result.bindingConstraint      (lowest current capability)
```

`scoreAssessment` throws `AssessmentValidationError` on incomplete, duplicate,
out-of-range, or target-below-current input — so the UI should validate/guard the
questionnaire before calling, and can rely on the engine as a backstop.

## Notes for Phase 2 (UI)

- Each capability's `levels[]` gives you the 0–5 answer anchors: use `headline` as
  the option label and `detail` as tooltip/secondary text.
- The questionnaire captures BOTH current and a desired 1–3-year target per
  capability (confirmed V1 scope).
- Keep all result numbers labeled as *indicative / directional* per the product
  principles. The score is a conversation-starter, not an audit verdict.
