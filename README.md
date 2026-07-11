# AI Infrastructure Maturity Self-Diagnostic

A lightweight, web-based pre-sales diagnostic tool that lets enterprise prospects assess their AI-infrastructure maturity and see an indicative visual result with directional guidance.

## Project Overview

This is a **teaser tool**, not the paid product. It creates a credible, self-serve taste of the DXC AI Infrastructure Strategy diagnostic and generates qualified leads.

**V1 scope:** prospects complete a ~14-question assessment, view a radar chart and heatmap of current-vs-target maturity, read directional recommendations, download a branded 2-page PDF summary, and submit contact details to request a DXC executive briefing.

See `Init/claude.md` for the full specification and governance rules.

## Quick Start

### Development

```bash
npm install
npm run dev
```

Opens the dev server at `http://localhost:5173`.

### Testing

```bash
npm test          # Watch mode
npm run test:run  # Single run
```

### Build

```bash
npm run build
npm run preview
```

### Type Checking

```bash
npm run typecheck
```

## Project Structure

```
src/
  core/                 Phase 1: rubric, scoring, types (headless)
    types.ts
    rubric.ts          (auto-generated; see scripts/generate_rubric.py)
    scoring.ts         (pure, unit-tested)
    index.ts           (barrel export)
  tests/
    scoring.test.ts     28 tests covering rubric integrity and scoring logic
  components/          Phase 2: UI (questionnaire, results, etc.)
  pages/               Phase 2: screen-level layouts
  App.tsx
  main.tsx
  index.css

Init/
  claude.md           Project specification (source of truth)
  PHASE1_README.md    Phase 1 status and notes
  generate_rubric.py  Script to regenerate rubric from gold-source Excel

.claude/
  skills/design-system/SKILL.md   DXC design tokens & guidance

Content/
  CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx   Gold-source model
  ClearFoundation_AI_Infrastructure_Strategy_V0.2.pdf     Offering PDF
```

## Build Phases

1. ✅ **Phase 0 — Spec & scaffold**
2. ✅ **Phase 1 — Rubric + scoring engine** (headless, fully tested)
3. 🔄 **Phase 2 — Frontend** (in progress)
   - Questionnaire flow
   - Results dashboard (radar + heatmap + gaps)
   - Recommendations view
   - Landing page + CTA
4. 📋 **Phase 3 — Backend**
   - Lead-capture Lambda + DynamoDB + SES
   - Optional PDF generation
5. 📋 **Phase 4 — Deployment & hardoff**
   - Infrastructure as Code (AWS CDK)
   - HANDOFF.md for DXC ops
   - WAF, CloudFront, env config

## Key Principles

- **Teaser, not substitute.** Never try to replace the guided, evidence-based consulting engagement.
- **Content, not code.** Rubric and copy live in data files, editable without touching components.
- **Pure scoring.** All scoring logic is deterministic, unit-tested TypeScript with no UI coupling.
- **American English.** All UI copy uses US spelling throughout.
- **Accessibility.** WCAG 2.2 AA, keyboard-navigable, sufficient color contrast.

## Regenerating the Rubric

When the gold-source Excel file (`Content/CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx`) is updated:

```bash
npm run regenerate-rubric
```

This rebuilds `src/core/rubric.ts` and validates the 3/4/3/4 capability distribution. Always run tests after regenerating.

## Design System

DXC Technology design tokens and component guidance are documented in `.claude/skills/design-system/SKILL.md`. This includes:

- Typography (Inter, font sizes, weights)
- Color palette (semantic tokens)
- Spacing scale
- Radius, shadows, motion
- Accessibility requirements (WCAG 2.2 AA, keyboard-first)
- Component states (default, hover, focus, active, disabled, loading, error)

All Phase 2 UI must conform to this design system.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Frontend | React 18 + TypeScript 5 + Vite 5 |
| Charts | Recharts |
| Styling | CSS with design tokens |
| Scoring | Pure TypeScript module |
| Testing | Vitest |
| Lead API | Lambda + API Gateway (Phase 3) |
| Storage | DynamoDB (Phase 3) |
| Email | SES (Phase 3) |
| Hosting | AWS Amplify (dev), S3 + CloudFront (prod) |
| IaC | AWS CDK (Phase 4) |

## Open Questions

- [ ] **Lead-capture fields & retention:** exact fields, consent language, storage region, and retention period — needs DXC privacy/GDPR sign-off before Phase 3.
- [ ] **Binding-constraint framing:** confirm "starting point" messaging without exposing full methodology.
- [ ] **Testing domain:** AWS test subdomain before dxc.com handoff.

## Resources

- **Spec & governance:** `Init/claude.md`
- **Design system:** `.claude/skills/design-system/SKILL.md`
- **Gold-source materials:** `Content/`
- **Phase 1 notes:** `Init/PHASE1_README.md`

---

**Owner:** Enrique Pelaez  
**Status:** Phase 1 complete, Phase 2 in progress
