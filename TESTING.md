# Testing Guide — AI Infrastructure Maturity Self-Diagnostic

## Prerequisites

**Node.js & npm required.** If not installed:

1. **Download Node.js LTS** from https://nodejs.org/
2. **Install Node.js** (includes npm)
3. Restart your terminal/command prompt

Verify installation:
```bash
node --version  # Should show v18+ or v20+
npm --version   # Should show v9+
```

---

## Running the Application

### 1. Install Dependencies

```bash
cd path/to/project
npm install
```

This installs React, Vite, Recharts, Vitest, TypeScript, and other packages (~800MB, takes 1-2 min).

### 2. Start Dev Server

```bash
npm run dev
```

Output will show:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:5173/
➜  Press h to show help
```

### 3. Open in Browser

Visit **http://localhost:5173** in any modern browser (Chrome, Firefox, Safari, Edge).

---

## Complete User Flow Test

### Screen 1: Introduction

**URL:** `http://localhost:5173/`

**Verify:**
- [ ] Title: "AI Infrastructure Maturity Self-Diagnostic"
- [ ] Subtitle visible with 4 bullet-point features
- [ ] Yellow disclaimer box about "indicative" nature
- [ ] Blue "Begin Assessment" button
- [ ] Button is clickable and leads to questionnaire

**Expected styling:**
- Clean, centered layout
- DXC colors: dark text (#1d2833), blue button (#2f6fd5)
- Inter font, 16px base size
- Good color contrast for accessibility

---

### Screen 2: Questionnaire (Area 1)

**Click "Begin Assessment"**

**URL:** Changes but stays on localhost:5173

**Verify:**

#### Sidebar (left)
- [ ] 4 area boxes labeled:
  1. Intent & Governance (active/highlighted)
  2. Platform & Infrastructure
  3. Engineering & Operations
  4. AI Value Realization & Economics
- [ ] Progress counter: "0 / 4 sections complete"
- [ ] Each area has a numbered circle
- [ ] Active area has blue background
- [ ] Completed areas show green checkmark when done

#### Main Content (right)
- [ ] Area title: "Intent & Governance"
- [ ] Subtitle: "3 capabilities"
- [ ] Three capability questions displayed

#### For Each Question:

**Question 1: "Strategic Intent and Workload Portfolio"**

**Current State section:**
- [ ] Label: "Current State"
- [ ] 6 radio buttons (levels 0-5)
- [ ] Each radio button has:
  - Brief headline (e.g., "No AI strategy..." for level 0)
  - Supporting detail text
- [ ] Hover effect highlights options

**Target State section:**
- [ ] Label: "Target State (1–3 years)"
- [ ] Same 6 radio buttons
- [ ] Can select independently from Current

**Validation:**
- [ ] If you select target < current, error appears:
  "Target maturity must be ≥ current maturity for a meaningful gap."
- [ ] Error disappears when you fix it

#### Navigation:
- [ ] "Next →" button (disabled until area complete)
- [ ] "Cancel" button
- [ ] All questions in area must have valid answers for Next to enable

**Test a complete Area 1:**
1. Select current state for each 3 capabilities (any valid level 0-5)
2. Select target state for each (must be ≥ current)
3. See "Next →" button enable
4. See sidebar shows checkmark on "Intent & Governance"
5. Sidebar counter updates to "1 / 4 sections complete"

---

### Screen 3: Questionnaire (Areas 2-4)

**Click "Next →"**

**Area 2: Platform & Infrastructure**
- [ ] Sidebar highlights area 2
- [ ] Main content shows "Platform & Infrastructure"
- [ ] 4 capabilities displayed:
  1. Facilities and Sustainability Readiness
  2. Network and Interconnect
  3. Compute Platform Readiness
  4. Storage and Data Movement
- [ ] Previous button appears
- [ ] Next button disabled until complete

**Test each area:**
- [ ] Set current/target for all capabilities
- [ ] Mark area complete
- [ ] Navigate between areas using Next/Previous
- [ ] Can jump to any area in sidebar (if visiting sidebar nav button click)
- [ ] Progress counter increments: "1/4" → "2/4" → "3/4" → "4/4"

**Area 3: Engineering & Operations** (3 capabilities)
- [ ] Inference Platform Engineering & Operations
- [ ] Reliability, Observability, & Lifecycle Monitoring
- [ ] People, Operating Model, & Service Management

**Area 4: AI Value Realization & Economics** (4 capabilities)
- [ ] FinOps and Inference Economics
- [ ] AI Value Measurement & Attribution
- [ ] AI Portfolio Performance & Optimization
- [ ] AI Adoption & Business Integration

**On Area 4 (final area):**
- [ ] Next button changes to "View Results"
- [ ] Message appears if incomplete: "Complete all sections above to view your results."

---

### Screen 4: Results Dashboard

**Click "View Results"**

**Page loads with:**

#### 1. Disclaimer Box (Yellow)
- [ ] Text: "These results are indicative and provide a starting point..."
- [ ] Yellow background (#fff3cd)

#### 2. Summary Cards (3 columns)
- [ ] Card 1: Overall Maturity
  - Shows maturity tier name (e.g., "Emerging AI Capability")
  - Shows score (e.g., "2.4 / 5")
- [ ] Card 2: Target Maturity
  - Shows target tier and score (e.g., "Structured AI Platform", "3.1 / 5")
- [ ] Card 3: Transformation Gap
  - Shows gap (e.g., "0.7 levels")
- [ ] All cards have borders and are evenly spaced

#### 3. Radar Chart
- [ ] Large chart centered on page
- [ ] 4 points representing the 4 areas:
  - Intent & Governance
  - Platform & Infrastructure
  - Engineering & Operations
  - AI Value Realization & Economics
- [ ] Blue line = current maturity
- [ ] Green line = target maturity
- [ ] Larger gaps show visually as distance between lines
- [ ] Legend shows "Current" (blue) and "Target" (green)
- [ ] Description below explains the chart

**Example scenario:**
If you set all current=2 and all target=4:
- Radar shows a perfect square (2 on blue, 4 on green)
- Overall score = 2.0 / 5
- Target = 4.0 / 5
- Gap = 2.0

#### 4. Capability Heatmap
- [ ] Color legend at top showing levels 0-5 with colors
  - 0 = Red (#ef5350)
  - 1 = Orange (#ff9800)
  - 2 = Yellow (#fdd835)
  - 3 = Light Green (#66bb6a)
  - 4 = Green (#43a047)
  - 5 = Dark Green (#2e7d32)
- [ ] Grid showing all 14 capabilities grouped by area
- [ ] For each capability:
  - Name (left)
  - Current (colored cell)
  - Target (colored cell)
  - Gap (yellow/green cells)
- [ ] Hover on any cell shows tooltip with value
- [ ] Cells scale up slightly on hover

**Example heatmap cells:**
If current=1, target=3:
- Current cell: Orange (#ff9800)
- Target cell: Light green (#66bb6a)
- Gap cell: "+2" in yellow background

#### 5. Binding Constraint (Blue callout box)
- [ ] Title: "Starting Point"
- [ ] Capability name (e.g., "Strategic Intent and Workload Portfolio")
- [ ] Current level shown
- [ ] Description: "This capability has the lowest current maturity..."
- [ ] Blue left border

#### 6. Area Breakdown (Cards)
- [ ] 4 cards, one per transformation area
- [ ] Each shows:
  - Area name
  - Current average (e.g., "2.3")
  - Target average (e.g., "3.8")
  - Gap (e.g., "1.5")

#### 7. Transformation Priorities
- [ ] Title: "Transformation Priorities (by gap size)"
- [ ] Top 5 capabilities sorted by largest gap first
- [ ] Each shown with:
  - Rank badge (blue circle with #1, #2, etc.)
  - Capability name
  - Current → Target progression
  - Gap value
- [ ] If more than 5 priorities, shows "+X more priorities" message

**Example:**
```
#1  Strategic Intent and Workload Portfolio
    Current: 1 → Target: 5 (gap: 4)

#2  Network and Interconnect
    Current: 2 → Target: 4 (gap: 2)
```

#### 8. Action Buttons
- [ ] "Start New Assessment" button (blue)
- [ ] "Download PDF Report" button (gray, disabled with "coming soon")

---

## Keyboard & Accessibility Testing

### Test Keyboard Navigation
```
1. Open intro screen
2. Press Tab → highlights "Begin Assessment"
3. Press Enter → goes to questionnaire
4. Press Tab → cycles through radio buttons
5. Press Space/Enter → selects radio button
6. Press Tab → moves to next question
7. Tab through all elements → should be logical order
```

### Test Screen Reader (NVDA, JAWS, or VoiceOver on Mac)
- [ ] All form labels are announced
- [ ] Radio button groups identified as fieldsets
- [ ] Error messages announced when target < current
- [ ] Current area identified by `aria-current="step"`
- [ ] Chart descriptions provide alt text

### Test Color Contrast
Use browser DevTools or https://www.tpgi.com/color-contrast-checker/
- [ ] Text on all backgrounds: ≥ 4.5:1 ratio (AA standard)
- [ ] Button text: ≥ 3:1 ratio
- [ ] Heatmap cells readable at all levels

---

## Responsive Design Testing

### Desktop (1920x1080)
- [ ] Sidebar on left, main content on right
- [ ] Radar chart displays full size
- [ ] Heatmap rows show 3 columns (name, current, target, gap)
- [ ] All 4 area cards in 2x2 grid or single row

### Tablet (768px)
- [ ] Single column layout
- [ ] Sidebar might collapse or move below
- [ ] Radar chart slightly smaller but readable
- [ ] Heatmap adapts with adjusted spacing
- [ ] Touch targets ≥ 44x44px

### Mobile (375px)
- [ ] Single column for everything
- [ ] Sidebar shows tabs or accordion
- [ ] Heatmap stacks vertically
- [ ] Text remains readable (14px min)
- [ ] Buttons full-width or centered
- [ ] No horizontal scroll

---

## Test Scenarios

### Scenario A: Uniform Maturity
Set all current=2, all target=4:
- **Expected:** Overall score 2.0, target 4.0, gap 2.0
- **Radar:** Perfect symmetric square, blue center, green outer
- **All capabilities:** Current orange, target light green, gap +2

### Scenario B: Already Mature
Set all current=4, all target=5:
- **Expected:** Overall score 4.0, target 5.0, gap 1.0
- **Radar:** Small gap between blue and green
- **Capabilities:** All current green/dark green, target dark green, gap +1 or 0

### Scenario C: Mixed Maturity
Vary responses across areas:
- Area 1: current 1, target 5
- Area 2: current 3, target 4
- Area 3: current 2, target 3
- Area 4: current 0, target 4
- **Expected:** Different radar shape, varied heatmap colors
- **Binding constraint:** Should identify Area 4 capability with level 0

### Scenario D: Error Handling
Try to set target < current:
- Select current=3, target=2
- **Expected:** Red error box appears immediately
- Change target to ≥3
- **Expected:** Error disappears
- Progress button remains disabled

---

## Performance Testing

### Check Bundle Size
```bash
npm run build
```
- [ ] Final bundle is reasonable (~150-200KB gzipped)
- [ ] No console errors or warnings
- [ ] No memory leaks (check DevTools → Memory)

### Check Responsiveness
- [ ] Clicking next/previous: instant (< 50ms)
- [ ] Heatmap hover effects: smooth (60fps)
- [ ] Radar chart interaction: smooth
- [ ] Form validation: immediate (no lag)

---

## Unit Test Verification

Run the scoring logic tests:

```bash
npm run test
```

Expected output:
```
PASS src/tests/scoring.test.ts
  rubric integrity
    ✓ has exactly 4 transformation areas
    ✓ has exactly 14 capabilities distributed 3/4/3/4
    ✓ uses the expected area codes in order
    ✓ defines six tiers (0–5) with the correct names
    ✓ gives every capability exactly six level descriptors
    ✓ has unique capability ids
    ✓ is fully American-English (no UK spellings)

  validateResponses
    ✓ accepts a complete, in-range response set
    ✓ rejects a missing capability
    ✓ rejects an unknown capabilityId
    ✓ rejects a duplicate capabilityId
    ✓ rejects an out-of-range level
    ✓ rejects a non-integer level
    ✓ rejects target below current
    ✓ allows target equal to current

  tierForScore
    ✓ floors an exact score to its tier
    ✓ clamps scores outside 0–5

  scoreAssessment — averages
    ✓ computes uniform area and overall averages
    ✓ computes a fractional area average correctly
    ✓ overall is the mean of area averages

  scoreAssessment — gaps and priorities
    ✓ floors negative gaps at zero
    ✓ ranks priorities by descending gap
    ✓ breaks priority ties deterministically
    ✓ identifies the binding constraint
    ✓ produces one priority entry per capability

  determinism
    ✓ produces identical results for identical input
    ✓ is not affected by response ordering

28 tests passed ✓
```

---

## Type Checking

```bash
npm run typecheck
```

Expected:
```
✓ No TypeScript errors
✓ Strict mode: enabled
✓ All types resolve correctly
```

---

## Troubleshooting

### "npm: command not found"
- Node.js not installed; download from https://nodejs.org/
- Restart terminal after installing

### "vite: command not found"
- Run `npm install` first
- If persists, try `npx vite` instead

### Port 5173 already in use
- Find process: `lsof -i :5173` (Mac/Linux) or `netstat -ano | findstr :5173` (Windows)
- Or specify different port: `npm run dev -- --port 5174`

### Styles not loading
- Hard refresh browser: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
- Clear .vite cache: `rm -rf node_modules/.vite`

### Radar chart not rendering
- Check browser console for errors
- Ensure Recharts installed: `npm ls recharts`
- Verify chart data isn't empty

---

## Checklist for Sign-Off

- [ ] Intro screen displays and CTA button works
- [ ] Questionnaire shows all 4 areas with correct capability counts (3/4/3/4)
- [ ] Current & target scales work with 0-5 radio buttons
- [ ] Validation prevents target < current
- [ ] Progress sidebar tracks completion accurately
- [ ] Navigation (next/previous) works across all areas
- [ ] Results screen displays all components
- [ ] Radar chart shows current vs target with correct area names
- [ ] Heatmap color codes all 14 capabilities correctly
- [ ] Summary cards show correct aggregated scores
- [ ] Binding constraint identifies lowest capability
- [ ] Top 5 priorities sorted by gap
- [ ] Keyboard navigation works end-to-end
- [ ] Mobile responsive (test at 375px, 768px, 1920px)
- [ ] No console errors
- [ ] All 28 unit tests pass
- [ ] No TypeScript errors

---

## Next Steps After Testing

✅ **If all tests pass:** Move to Phase 3 (Backend)
- Lead capture form
- Lambda + DynamoDB integration
- SES email notifications

❓ **If issues found:** Debug, fix, and re-test before Phase 3

---

**Test Date:** _______________  
**Tester:** _______________  
**Status:** ☐ PASS  ☐ FAIL  ☐ NEEDS FIXES  
