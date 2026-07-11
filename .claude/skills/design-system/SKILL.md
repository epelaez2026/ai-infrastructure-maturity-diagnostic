---
name: design-system-dxc-technology
description: Creates implementation-ready design-system guidance with tokens, component behavior, and accessibility standards. Use when creating or updating UI rules, component specifications, or design-system documentation.
---

<!-- TYPEUI_SH_MANAGED_START -->

# DXC Technology

## Mission
Deliver implementation-ready design-system guidance for DXC Technology that can be applied consistently across dashboard web app interfaces.

## Brand
- Product/brand: DXC Technology
- URL: https://dxc.com/
- Audience: authenticated users and operators
- Product surface: dashboard web app

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=Inter`, `font.family.stack=Inter, sans-serif`, `font.size.base=16px`, `font.weight.base=400`, `font.lineHeight.base=24px`
- Typography scale: `font.size.xs=8.75px`, `font.size.sm=10px`, `font.size.md=12px`, `font.size.lg=13px`, `font.size.xl=14px`, `font.size.2xl=16px`, `font.size.3xl=18px`, `font.size.4xl=20px`
- Color palette: `color.text.primary=#1d2833`, `color.text.secondary=#4b4d5d`, `color.border.strong=#0e1020`, `color.text.inverse=#2f6fd5`, `color.surface.base=#000000`, `color.surface.muted=#ffffff`, `color.surface.strong=#b8b5b3`
- Spacing scale: `space.1=1px`, `space.2=5.25px`, `space.3=6px`, `space.4=7px`, `space.5=8px`, `space.6=9.63px`, `space.7=11.2px`, `space.8=12px`
- Radius/shadow/motion tokens: `radius.xs=3.5px`, `radius.sm=7px`, `radius.md=24px`, `radius.lg=30px`, `radius.xl=50px`, `radius.2xl=80px`, `radius.step7=875px`, `radius.step8=1000px` | `shadow.1=rgba(0, 0, 0, 0.1) 0px 4px 16px 0px`, `shadow.2=rgba(0, 0, 0, 0.3) 0px 4px 8px 0px` | `motion.duration.instant=200ms`, `motion.duration.fast=250ms`, `motion.duration.normal=300ms`, `motion.duration.slow=350ms`, `motion.duration.slower=400ms`, `motion.duration.step6=500ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
concise, confident, implementation-focused

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and tokens.
3. Define component anatomy, variants, and interactions.
4. Add accessibility acceptance criteria.
5. Add anti-patterns and migration notes.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Prefer system consistency over local visual exceptions.

<!-- TYPEUI_SH_MANAGED_END -->
