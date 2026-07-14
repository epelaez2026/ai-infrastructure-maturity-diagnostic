# DXC Style Update Plan
## AI Infrastructure Maturity Self-Diagnostic — Style Alignment with Client Presentation V0.2

---

## Executive Summary

Analysis of **CF_AI_Infrastructure_Strategy_Client_Presentation_V0.2.pptx** reveals a distinct DXC visual language with specific color palette, typography, and design patterns. This plan outlines recommended style updates to align the web app's look and feel with the official DXC presentation, creating visual consistency across all touchpoints.

**Current Status:** The app uses DXC design tokens from the style extraction (color-text-primary, color-accent, etc.), but some elements diverge from the presentation's visual hierarchy and accent colors.

---

## Part 1: Color Palette Analysis

### Current Project Palette (src/index.css)
```
--color-text-primary:     #1d2833    (dark gray)
--color-text-secondary:   #4b4d5d    (medium gray)
--color-text-inverse:     #2f6fd5    (blue)
--color-border-strong:    #0e1020    (very dark)
--color-surface-base:     #000000    (black)
--color-surface-muted:    #ffffff    (white)
--color-accent:           #2f6fd5    (blue)
--color-header-bg:        #1a1a1a    (dark)
--color-submenu-bg:       #F6F3F0    (warm beige)
```

### DXC Presentation Theme Colors (Extracted)
```
Primary Dark:             #0E1020    (very dark blue-black)
Accent Orange:            #FFAE41    (warm orange)
Accent Orange Alt:        #FFC982    (lighter warm orange)
Orange Deep:              #FF7E51    (deeper orange)
Orange Darkest:           #D14600    (deep orange-red)
Background Light:         #F6F3F0    (warm beige)
Blue Primary:             #004AAC    (deep blue)
Blue Accent:              #4995FF    (bright blue)
Blue Light:               #A1E6FF    (light blue)
Dark/Black:               #000000    (black)
```

### Key Observations
1. **Orange is the DXC signature accent color** — appearing prominently in presentations (#FFAE41, #FF7E51, #D14600)
2. **Current app uses only blue (#2f6fd5)** — missing the warm orange accent that defines DXC visual identity
3. **Beige background (#F6F3F0)** — correctly used in submenu, now used in header after color inversion
4. **Blue is secondary** — used for hover states, focus indicators, secondary accents (#004AAC, #4995FF)

---

## Part 2: Typography Analysis

### DXC Presentation Uses
- **Primary Font:** Inter (confirmed in project already)
- **Font Weights:** Regular (400), Medium (500), Bold (600), and extra-bold for titles
- **Size Hierarchy:** Large titles (32-44pt), section headers (20-24pt), body text (14-16pt), captions (12pt)
- **Line Height:** Generous line spacing for readability (1.6-2.0)
- **Title Casing:** Title Case for headings, Sentence case for body text

### Current Project Usage
✅ Already aligned — Inter font, appropriate hierarchy
✅ Already aligned — weight and size variety
⚠️ Minor: Could enhance emphasis with color variation (orange for key terms)

---

## Part 3: Design Elements & Patterns

### From Presentation Analysis
1. **Hero images** — Large, full-bleed backgrounds with gradient overlays
2. **Color blocks** — Bold colored backgrounds (orange, blue, beige) to highlight key concepts
3. **Icons & illustrations** — Geometric, flat style with the color palette
4. **Call-to-action buttons** — Large, prominent, using accent colors (orange primary)
5. **Whitespace & breathing room** — Generous margins, clean layouts
6. **Accent rules/borders** — Thin orange or blue lines to separate sections

### Current App Usage
✅ Good: Clean layout, generous whitespace
⚠️ Partial: CTA buttons are blue-only; could feature orange variant
❌ Missing: Orange accent blocks, colored section dividers
❌ Missing: Geometric icon styling consistent with presentation

---

## Part 4: Recommended Style Updates

### Phase 1: Color Additions (HIGH PRIORITY)
Update `src/index.css` to include DXC's orange accent colors:

```css
/* Add to :root */
--color-accent-orange: #FFAE41;        /* Primary warm accent */
--color-accent-orange-light: #FFC982;  /* Light variant */
--color-accent-orange-dark: #FF7E51;   /* Dark variant */
--color-accent-orange-darkest: #D14600; /* Darkest variant */
--color-accent-blue-primary: #004AAC;  /* Primary blue (deeper) */
--color-accent-blue-bright: #4995FF;   /* Bright accent blue */
--color-accent-blue-light: #A1E6FF;    /* Light blue accent */
```

### Phase 2: Button & CTA Styling (MEDIUM PRIORITY)
Update button components to feature orange as primary:

**Primary Button (Hero CTA):**
- Background: `--color-accent-orange` (#FFAE41)
- Text: #0E1020 (dark, high contrast)
- Hover: `--color-accent-orange-dark` (#FF7E51)
- Update: "Begin Assessment" and "Request Executive Briefing" buttons

**Secondary Button:**
- Keep blue for secondary actions
- Border: `--color-accent-blue-primary` (#004AAC)

### Phase 3: Accent Elements & Visual Hierarchy (MEDIUM PRIORITY)
1. **Section dividers:** Replace solid gray borders with thin orange rules
2. **Key metrics/highlights:** Add orange background blocks or badges (e.g., "Binding Constraint" callout)
3. **Links:** Consider orange for primary links instead of blue
4. **Focus indicators:** Use orange ring instead of blue for keyboard focus

### Phase 4: Components & Cards (LOW PRIORITY)
1. **Summary cards (Results):** Add subtle orange left border or top accent
2. **Lead capture form:** Update primary button to orange
3. **Success state:** Use orange checkmark instead of green

### Phase 5: Dark Mode Adjustments (LOW PRIORITY)
Ensure orange colors maintain contrast in dark mode:
- Test `--color-accent-orange-light` (#FFC982) on dark backgrounds
- May need to adjust to `--color-accent-orange-dark` (#FF7E51) for better contrast on #0f1419

---

## Part 5: Implementation Details

### Files to Update

1. **src/index.css**
   - Add orange color tokens
   - Update button-primary background colors
   - Add orange section dividers
   - Update focus indicators

2. **src/components/LeadCaptureForm.tsx**
   - Update button background to orange
   - Add orange validation/success states

3. **src/App.tsx** (IntroScreen & ResultsScreen)
   - Update "Begin Assessment" button to orange
   - Add orange accent to key callouts

4. **src/styles/layout.css**
   - Update header/nav focus states to orange
   - Add orange accent rules to sections

### Color Application Map
```
ORANGE (#FFAE41):
- Primary CTAs (hero buttons)
- Active links
- Icon highlights
- Success states
- Key metric badges

BLUE (#004AAC / #4995FF):
- Secondary buttons
- Links (maintain for link continuity)
- Hover effects (secondary)
- Info callouts

BEIGE (#F6F3F0):
- Background (nav, sections)
- Light cards
- Light backgrounds

DARK (#0E1020):
- Text (primary)
- Text on orange (high contrast)
```

---

## Part 6: Mockup Examples

### Example 1: Hero Button (Before vs. After)
```
BEFORE:
  Button: Blue (#2f6fd5) → "Begin Assessment"
  
AFTER:
  Button: Orange (#FFAE41) → "Begin Assessment"
  Text: Dark (#0E1020)
  Hover: Orange-dark (#FF7E51)
  Effect: More prominent, matches presentation branding
```

### Example 2: Results Summary Cards (Before vs. After)
```
BEFORE:
  Card with white background, gray border, blue number

AFTER:
  Card with warm beige background (#F6F3F0), 
  Left border accent in orange (#FFAE41),
  Number in orange accent color
```

### Example 3: Section Dividers (Before vs. After)
```
BEFORE:
  Solid gray border (1px #e0e0e0)
  
AFTER:
  Thin orange rule (2px #FFAE41)
  Adds visual interest and brand consistency
```

---

## Part 7: Implementation Phases & Timeline

| Phase | Updates | Priority | Effort | Timeline |
|-------|---------|----------|--------|----------|
| 1 | Add orange colors to tokens | HIGH | 30 min | Immediate |
| 2 | Update button styles to orange | HIGH | 1 hr | Next |
| 3 | Add section dividers & accents | MEDIUM | 1.5 hrs | Week 1 |
| 4 | Update component backgrounds | MEDIUM | 1 hr | Week 1 |
| 5 | Dark mode adjustments | LOW | 30 min | Week 2 |
| | **TOTAL** | | **~4.5 hrs** | **2 weeks** |

---

## Part 8: Testing & QA Checklist

- [ ] All buttons render orange with correct contrast (WCAG AA)
- [ ] Orange colors work in both light and dark mode
- [ ] Section dividers appear correctly across all pages
- [ ] Lead capture form button is orange (primary) and blue (secondary)
- [ ] Results cards display orange accents
- [ ] Links remain accessible and understandable
- [ ] Focus indicators are visible (orange ring or border)
- [ ] Presentation opens side-by-side with app — visual consistency check
- [ ] Mobile responsiveness maintained
- [ ] No color-only indicators (contrast verified)

---

## Part 9: Risk Assessment

| Risk | Likelihood | Mitigation |
|------|------------|-----------|
| Orange on beige insufficient contrast | Low | Test with WCAG validator; adjust if needed |
| Orange clashes with existing blue | Low | Orange is accent, blue remains secondary; both DXC approved |
| Dark mode orange too bright | Medium | Use orange-dark (#FF7E51) variant in dark themes |
| Deviation from user expectations | Low | Changes bring app closer to official DXC brand |

---

## Part 10: Approval Checklist

Before implementing, confirm:

- [ ] **Design alignment:** Orange (#FFAE41) as primary accent is approved
- [ ] **Color scope:** All 4 orange variants to be added to tokens
- [ ] **Button strategy:** Primary CTAs (hero, form submit) switch to orange
- [ ] **Section accents:** Orange dividers / left borders on key sections approved
- [ ] **Dark mode:** Adjusted orange colors acceptable for dark backgrounds
- [ ] **Timeline:** 4.5-hour implementation window fits project schedule
- [ ] **Testing:** QA checklist items will be verified before completion

---

## Appendix: DXC Presentation Slide Count & Structure

Presentation has **17 slides** covering:
1. Title slide — "From infrastructure to intelligence"
2. The AI Inflection Point
3. AI Value Chain
4. Transformation framework
5. Operationalizing the AI Factory
6-17. Detailed capability assessments, roadmaps, engagement models

**Design Consistency Observed:**
- Consistent use of orange in callouts and highlights
- Blue reserved for data visualizations and supporting elements
- Beige backgrounds in content areas
- Large imagery with gradient overlays
- Clean, minimal typography

---

## Next Steps

1. **User reviews this plan** — Approve or request modifications
2. **Confirm orange as primary accent** — Lock in color choice
3. **Implement Phase 1 (tokens)** — Add colors to CSS
4. **Implement Phase 2 (buttons)** — Update CTAs to orange
5. **Iterate Phases 3-5** — Add accents, test, refine
6. **Final QA & approval** — Verify against presentation style guide

---

**Prepared:** 2026-07-14  
**Status:** Ready for Review & Approval  
**Next Review:** After user feedback
