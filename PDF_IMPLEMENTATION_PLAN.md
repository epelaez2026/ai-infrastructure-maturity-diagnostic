# PDF Implementation Plan
## AI Infrastructure Maturity Diagnostic — 2-Page Branded Report

**Documents Reviewed:** 
- `init/PHASE_PDF_REPORT.md` (functional spec)
- `Content/CF_Look_and_Feel_Example.pdf` (visual template)

**Status:** Ready for Approval  
**Approach:** Client-side generation (V1)  
**Timeline Estimate:** 8-10 hours (includes visual design implementation)

---

## Part 0: Visual Design Reference — CF_Look_and_Feel_Example.pdf Analysis

### Document Structure (2-page example analyzed)

**Page 1: Offering Overview**
```
[Header: Logo + Title + Subtitle]
"Industrialize Intelligence Across the Enterprise"
"DXC AI Infrastructure & Operations Strategy"

[Narrative sections with subheadings]
- The AI Inflection Point (section heading, body text)
- From Experimentation to Industrialized Intelligence (section heading, body text)
- Where AI Meets Infrastructure Reality (section heading, body text)
- A Holistic, Patterned Approach (section heading, body text)

[Key metrics/stats highlighted]
1%, 92%, 40%, 67% (with attribution to sources: CBRE, JLL, Synergy, Deloitte)
```

**Page 2: Service Details**
```
[Section heading: "How DXC Helps"]

[Numbered service blocks]
01. Assess & Align...
02. Architect a Distributed Fabric...
03. Modernize & Operate...
[The DXC Advantage]

[Service Options grid]
- Advisory Services
- Infrastructure
- Tools & Automation
- AI Platform Integration

[About DXC section]

[Footer: copyright, date, page indicator]
```

### Visual Design Elements (to replicate in our PDF)

1. **Typography Hierarchy**
   - Main title: Large, bold, dark (appears to be ~28-32pt)
   - Section headings: Medium, bold (~18-20pt)
   - Subheadings: ~14-16pt, with number prefix (01., 02., etc.)
   - Body text: ~11-12pt, generous line spacing
   - Numbers/stats: Large highlight (18-20pt), bold

2. **Layout Pattern**
   - Generous margins (20-25mm)
   - Wide left/right margins for breathing room
   - Two-column or full-width sections
   - Section breaks with white space (not heavy dividers)
   - Clean, minimal design (no background colors except subtle accents)

3. **Color & Accent Style**
   - Primarily dark text on white background
   - Minimal color — likely uses orange accents for highlights (based on presentation)
   - Stats/metrics may use background color blocks or bold numbers
   - Section numbers (01., 02.) likely in accent color

4. **Card/Block Style**
   - Service options appear as text blocks with icon space or simple text layout
   - Bullet points for detailed lists
   - No heavy borders — simple, clean presentation

5. **Footer Pattern**
   - Copyright notice
   - Date/generation info
   - Page number
   - Confidentiality note (if applicable)

### Integration with Our PDF Design

**We will replicate this visual approach:**
- Clean, minimal aesthetic (no shadows, no busy backgrounds)
- Bold typography hierarchy (titles, section headings, body)
- Orange accents for highlights (metrics, stat numbers, section numbers)
- Generous white space
- Left/right margins for breathing room
- Footer with generation date + page number + disclaimer
- Simple, professional layout (no unnecessary graphics)

---

## Part 1: Requirements Summary & Clarity Check

### ✅ Clear Requirements
1. **Data source:** Pure function of `AssessmentResult` (from `src/core/scoring.ts`)
2. **Layout:** 2-page PDF (max 3); Page 1 = verdict, Page 2 = detail + CTA
3. **Content:** Non-negotiable blocks (header, disclaimer, cards, chart, narrative, priorities, footer)
4. **Narrative:** Rules-based templated (deterministic, no LLM)
5. **Chart:** Embed Recharts radar chart as SVG image (matches UI exactly)
6. **Client-side:** V1 uses `jsPDF` + `html2canvas` (no backend dependency)
7. **Accessibility:** WCAG contrast, no color-only meaning, semantic structure

### ✅ Design System Integration
- Colors: DXC design tokens (orange primary, blue secondary, beige backgrounds)
- Typography: Inter font (embedded in PDF)
- Margins & spacing: Design system tokens
- Styling: Pure CSS (will work in both browser + PDF)

### ⚠️ Minor Ambiguity (Clarified Below)
1. **Tier names for target:** Spec says "tier name for the target" but doesn't specify how to map `overallTarget` (2.5) to a tier. Solution: Use interpolation or the nearest tier.
2. **Chart capture method:** Spec says "capture rendered SVG" but doesn't specify screenshot vs. canvas export. Solution: Use `html2canvas` on the chart component.
3. **Page breaks:** Spec targets 2 pages but doesn't define break strategy. Solution: Use CSS `page-break-inside: avoid` on cards, let content flow naturally.

---

## Part 2: Implementation Plan

### Phase A: Setup & Infrastructure (1-1.5 hours)

**1.1 Install PDF library**
```bash
npm install jspdf html2canvas
```

**1.2 Create PDF module structure**
```
src/services/pdfGenerator.ts          # Main entry point (generatePdf function)
src/components/PDFReport.tsx          # Print-styled component (A4/Letter)
src/utils/pdfNarrative.ts            # Templated narrative builder (unit-testable)
```

**1.3 Create print CSS**
```
src/styles/pdf.css                    # A4/Letter sizing, print styles, page breaks
```

### Phase B: Build the Report Component (2-2.5 hours)

**2.1 Create `PDFReport.tsx` component**
- Receives `AssessmentResult` + metadata
- Renders two logical "pages" (A4-sized divs)
- Styled for print (no colors/shadows that don't print, readable fonts)

**2.2 Implement Page 1 blocks** (design-system template integrated)
```
[Header section: Logo left | Title "AI Infrastructure Maturity — Indicative Self-Assessment" right]
[Subtitle: "Prepared for {companyName} · {generatedDate}"]

[Disclaimer banner: Orange/beige background, left border accent, bold text]
"These results are indicative and provide a starting point..."

[Three headline cards: Overall / Target / Gap]
- Clean white cards with left orange border (matching our style update)
- Large number (orange, 1 decimal point)
- Tier/label below
- Generous padding, minimal borders

[Radar chart image]
- Embedded Recharts SVG capture
- Legend below showing Current (solid) vs. Target (dashed)

[Starting Point callout]
- Orange left border, white background
- Bold heading: "Starting Point"
- Capability name (bold)
- Current maturity level
- Templated opportunity sentence

[Narrative paragraph]
- 3-4 sentences, clean typography
- No bullet points
- Board-readable language
```

**2.3 Implement Page 2 blocks** (design-system template integrated)
```
[Section heading with orange underline: "Maturity by Transformation Area"]
[4 Area cards in 2x2 or 1x4 grid]
- Area name
- Current / Target / Gap metrics
- Simple, clean layout (matching template card style)

[Section heading: "Top Transformation Priorities"]
[Numbered list (01. - 05.)]
- Orange rank badge
- Capability name (bold)
- Metrics: "Current: X → Target: Y (gap: Z)"
- "{N} further capabilities were assessed" line

["What the levels mean" reference strip]
- Single row showing all 6 tier names
- Clean, scannable reference
- Smaller text (11-12pt), muted color

[CTA section - prominent block]
- Heading: "This self-assessment is a starting point"
- Body paragraph explaining engagement value
- Button-style box: "Request Executive Briefing" (orange background, dark text)
- Contact info (email/URL)

[Footer (both pages)]
- Date generated
- Page number
- "Results are based on self-reported inputs and are indicative only"
- Copyright: © 2026 DXC Technology
```

**2.4 CSS for PDF rendering** (based on CF_Look_and_Feel_Example.pdf design)
```css
/* Page setup */
@page {
  size: Letter; /* A4 as fallback */
  margin: 25mm 20mm; /* Generous margins like template */
}

/* Typography hierarchy (matching template) */
.pdf-title { font-size: 28px; font-weight: 700; margin-bottom: 8px; }
.pdf-subtitle { font-size: 12px; color: #666; margin-bottom: 24px; }
.pdf-section-heading { font-size: 18px; font-weight: 600; margin-top: 20px; margin-bottom: 12px; 
                       border-bottom: 2px solid var(--color-accent-orange); padding-bottom: 8px; }
.pdf-subheading { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
.pdf-body { font-size: 11px; line-height: 1.6; color: #333; }
.pdf-stat-number { font-size: 20px; font-weight: 700; color: var(--color-accent-orange); }
.pdf-rank-badge { font-size: 14px; font-weight: 600; background: var(--color-accent-orange); 
                  color: #0E1020; padding: 4px 8px; border-radius: 3px; }

/* Cards - clean, minimal design */
.pdf-card { background: white; border: 1px solid #e0e0e0; border-left: 4px solid var(--color-accent-orange);
            padding: 16px; margin-bottom: 16px; }
.pdf-card-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }

/* Layout controls */
.pdf-page { page-break-after: always; padding-bottom: 40px; }
.pdf-section { page-break-inside: avoid; }
.pdf-card { page-break-inside: avoid; }

/* Colors */
.pdf-banner { background-color: #fff3e0; border-left: 4px solid var(--color-accent-orange); 
              padding: 12px 16px; margin-bottom: 20px; }
.pdf-cta-button { background-color: var(--color-accent-orange); color: #0E1020; 
                  padding: 12px 24px; font-weight: 600; text-align: center; 
                  border-radius: 4px; margin-top: 12px; }

/* Print-specific */
@media print {
  * { box-shadow: none; }
  .pdf-page { page-break-after: always; }
  .pdf-no-break { page-break-inside: avoid; }
}

/* Font embedding (Inter) */
@font-face { 
  font-family: 'Inter'; 
  src: url('data:application/x-font-ttf;base64,...') format('truetype'); 
}
```

- A4 (210mm × 297mm) and Letter (8.5" × 11") page sizes
- Generous margins (20-25mm) matching template
- Font: Inter (embedded for PDF consistency)
- Print media queries (`@media print`) for print-safe rendering
- Page break controls (`page-break-inside: avoid` on cards/sections)
- Typography hierarchy: title → section heading → body (matching template proportions)
- Orange accents (#FFAE41) for highlights, metrics, numbers
- Minimal borders and shadows (print-friendly)

### Phase C: Implement Templated Narrative (1-1.5 hours)

**3.1 Create `pdfNarrative.ts`**
```typescript
buildNarrative(result: AssessmentResult): string

Rules:
- Position sentence (current score + tier)
- Ambition sentence (target score + gap)
- Gap phrasing bands:
  - gap >= 3: "substantial transformation gap"
  - gap 1.5-3: "meaningful gap"
  - gap < 1.5: "moderate gap"
- Starting point sentence (binding constraint capability)
- Optional 4th sentence (widest area gap)

Example output:
"Your organization scores an indicative 1.5 out of 5 — Experimental, Isolated AI — 
across the four AI-infrastructure transformation areas. Your stated 1–3 year target 
is 3.8, a meaningful transformation gap of 2.3 levels. The lowest current capability 
is Compute Platform Readiness, a natural first focus. The widest area gap is in 
Platform & Infrastructure (+2.1)."
```

**3.2 Unit tests for narrative**
- Same input → same output (deterministic)
- Verify gap phrasing bands applied correctly
- Edge cases (zero gap, full scores, missing binding constraint)

### Phase D: Chart Capture (1 hour)

**4.1 Strategy: Embed Recharts SVG as image**
- Render the existing `MaturityRadar` component inside `PDFReport`
- Use `html2canvas` to capture the chart div
- Convert canvas to base64 image
- Embed as `<img src="data:image/png;base64,...">`

**4.2 Alternative: Direct SVG export**
- If Recharts allows SVG serialization, extract it directly
- Embed as inline SVG or base64 data URI

**4.3 Chart styling for print**
- Ensure current vs. target are distinguishable without color:
  - Current: solid line + filled area
  - Target: dashed line + outline only
- Legend clearly labeled

### Phase E: PDF Generation Function (1 hour)

**5.1 Create `pdfGenerator.ts`**
```typescript
export async function generatePdf(
  result: AssessmentResult,
  metadata: {
    generatedDate: string
    prospectName?: string
    companyName?: string
    contactUrl?: string
    contactEmail?: string
  }
): Promise<Blob>
```

Flow:
1. Render `PDFReport` component to a hidden DOM element
2. Use `html2canvas` to capture each page
3. Use `jsPDF` to create A4/Letter document
4. Add images to PDF
5. Return Blob for download

**5.2 Download trigger**
- Add "Download PDF" button to `ResultsScreen`
- Onclick: `generatePdf(result, metadata).then(blob => download(blob))`
- Filename: `AI-Infra-Maturity-Summary_{YYYY-MM-DD}_{companyName}.pdf`

### Phase F: Styling & Polish (1-1.5 hours)

**6.1 Design system integration**
- Use all existing color tokens (`--color-accent-orange`, `--color-text-primary`, etc.)
- Font embedding (Inter)
- Spacing via design system tokens

**6.2 Print styles**
- No shadows, reduced transparency
- High contrast for text
- Page break controls
- Margin/bleed safety

**6.3 Testing across scenarios**
- Low score (0.5 overall)
- Mid score (2.5 overall)
- High score (4.0 overall)
- With/without company name
- Mobile vs. desktop rendering

---

## Part 3: File Structure & Dependencies

### New Files to Create
```
src/services/pdfGenerator.ts          # Main PDF generation (entry point)
src/components/PDFReport.tsx          # Print-styled report component
src/utils/pdfNarrative.ts            # Narrative builder (deterministic)
src/utils/pdfNarrative.test.ts       # Unit tests for narrative
src/styles/pdf.css                    # PDF-specific styles
```

### Modified Files
```
src/App.tsx                           # Add PDF button to ResultsScreen
src/components/index.ts               # Export PDFReport (optional)
package.json                          # Add jspdf, html2canvas
```

### Dependencies to Install
```
jspdf@^2.5.0                          # PDF generation
html2canvas@^1.4.0                    # DOM to canvas capture
```

---

## Part 4: Key Implementation Decisions

### ✅ Decision 1: Client-Side Generation (V1)
**Why:** No backend needed, no PII leaves device, works immediately, aligns with minimal-backend principles
**Trade-off:** File generation happens in browser; slower for large PDFs (acceptable for 2-page report)
**Future:** Server-side (Lambda) can be added in Phase 4

### ✅ Decision 2: Dedicated Report Component
**Why:** Allows print CSS isolation, easier to style for A4/Letter, can be tested separately
**Approach:** `PDFReport` is a pure component (receives data, renders PDF content)

### ✅ Decision 3: Templated Narrative (Rules-Based)
**Why:** Deterministic (no LLM), fully testable, complies with governance
**Implementation:** `pdfNarrative.ts` with gap-band logic

### ✅ Decision 4: SVG Chart Capture
**Why:** Ensures PDF chart matches UI exactly, avoids re-implementing Recharts
**Method:** `html2canvas` on rendered chart → embed as PNG

### ✅ Decision 5: Isolate PDF Library
**Why:** Single entry point (`generatePdf`) means easy to swap libs later if needed
**Benefits:** If jsPDF proves limiting, can switch to `react-pdf` or server-side without touching app logic

---

## Part 5: Acceptance Criteria (From Spec)

- [ ] Renders in ~2 pages (≤ 3 absolute max) for low/mid/high inputs
- [ ] All numbers match on-screen results (same `AssessmentResult`)
- [ ] Radar image matches UI chart (Recharts SVG, current vs. target encoding)
- [ ] Top 5 priorities displayed, "{N} further capabilities" line accurate
- [ ] Tier names sourced from rubric (not hard-coded)
- [ ] Narrative deterministic & unit-tested (same input → same output)
- [ ] Indicative disclaimer + CTA present and prominent
- [ ] No DXC proprietary logo/imagery (neutral placeholder)
- [ ] Renders cleanly without company/prospect name
- [ ] `generatePdf(result, meta)` is single entry point; lib isolated

---

## Part 5B: Visual Design Implementation (Based on Template)

### Design Specifications (from CF_Look_and_Feel_Example.pdf)

**Typography**
```
Title: 28px bold, dark text, orange bottom border
Section heading: 18px bold, orange bottom border, 12px margin
Subheading: 16px bold
Body text: 11-12px, line-height 1.6, #333 color
Metrics/stats: 20px bold, orange color
Labels: 12px, gray (#666)
```

**Layout Pattern**
- Header: Logo + title (left/right split or center)
- Sections: Full-width with headings, orange underlines
- Cards: 2-column grid or single column, left orange border accent
- Metrics: Highlighted with orange numbers
- CTA: Prominent orange background button

**Color Application**
- Primary text: #1d2833 (dark)
- Secondary text: #666 (gray)
- Accents: Orange (#FFAE41) for highlights, borders, stats, section numbers
- Background: White (cards), beige (#fff3e0) for disclaimers/callouts
- Borders: Light gray (#e0e0e0) for section dividers

**Spacing & Margins**
- Page margins: 20-25mm (standard print)
- Between sections: 20px
- Between cards: 16px
- Internal padding: 12-16px per card
- Section heading margin: 20px top, 12px bottom

**Print-Friendly Design**
- No drop shadows
- No gradient overlays
- No transparency effects
- Solid colors only
- Embedded fonts (Inter)
- High-contrast text

---

## Part 6: Testing Strategy

### Unit Tests
- `pdfNarrative.ts`: All gap bands, all edge cases (zero gap, full scores)
- Determinism: Same input always produces same narrative

### Integration Tests
- Generate PDF with real `AssessmentResult` from scoring engine
- Verify all fields render (overall, areas, priorities, binding constraint)
- Check page breaks (should fit ~2 pages)

### Visual/Manual Tests
- Render PDF in multiple browsers (Chrome, Firefox, Safari)
- Print preview on A4 and Letter
- Check contrast (WCAG AA)
- Verify chart readability

### Responsive Scenarios
- High score (4.5), mid score (2.5), low score (0.8)
- With company name, without
- With 14 priorities, with fewer

---

## Part 7: Timeline & Effort Breakdown (with Visual Design Implementation)

| Phase | Task | Hours | Notes |
|-------|------|-------|-------|
| A | Setup & npm install | 1.0 | Quick |
| B | PDFReport component + design-system styling | 3.0 | Includes look-and-feel template integration |
| B.1 | PDF CSS (pages, typography, spacing, print) | 1.5 | Based on CF_Look_and_Feel_Example.pdf |
| C | Narrative builder + unit tests | 1.5 | Rules-based logic, deterministic |
| D | Chart capture & embedding | 1.0 | Recharts SVG to image |
| E | PDF generation function | 1.0 | jsPDF + html2canvas integration |
| F | Polish, cross-browser, print preview | 1.5 | Template visual verification |
| **TOTAL** | | **10 hours** | **Estimate: 1.5-2 days** |

---

## Part 8: Risk Assessment

| Risk | Likelihood | Mitigation |
|------|------------|-----------|
| PDF page overflow (>3 pages) | Medium | Test early with long company names; use `page-break-inside: avoid` |
| Chart capture quality | Low | html2canvas handles Recharts well; test with actual chart |
| Narrative too long | Low | Limit to 4 sentences; unit tests enforce length |
| Font rendering (Inter embedded) | Low | jsPDF supports embedded fonts; test in Firefox |
| File size too large | Low | html2canvas compresses PNGs; 2-page report should be <5MB |

---

## Part 8B: Visual Design Decision Log

### Template-Driven Design Decisions

**1. Typography Hierarchy**
- ✅ Following CF_Look_and_Feel_Example.pdf: Large titles, section headings with orange underlines
- ✅ Body text at 11-12px for readability in print
- ✅ Metrics highlighted in 20px orange (same visual weight as template)

**2. Layout Pattern**
- ✅ Generous margins (20-25mm) matching template
- ✅ Orange left border on cards (already implemented in app, extends to PDF)
- ✅ Section headings with orange underline (from template pattern)
- ✅ Full-width sections with card grids (2-column or flexible)

**3. Color Strategy**
- ✅ Minimal color palette: Dark text, orange accents, white/beige backgrounds
- ✅ Orange (#FFAE41) for highlights, metrics, section numbers (matching presentation)
- ✅ Beige (#fff3e0) for disclaimers/callouts (matching app style update)
- ✅ High contrast for print (dark text on light backgrounds)

**4. Print-Friendly Design**
- ✅ No shadows, gradients, or transparency (template uses solid colors)
- ✅ Embedded fonts (Inter) for consistent rendering
- ✅ Page break controls to maintain 2-page limit
- ✅ Bleed-safe margins (no content in danger zone)

**5. Card & Section Styling**
- ✅ Clean borders (1px light gray) with left orange accent
- ✅ Minimal padding (12-16px) matching template
- ✅ Numbered sections (01., 02., etc.) in orange, matching template format
- ✅ No background colors on body text (clean, minimal like template)

### Design Consistency Achieved
The PDF will maintain visual continuity with:
- The DXC brand presentation (orange primary, blue secondary)
- The web app styling (dark headers, beige nav, orange accents)
- The offering document template (clean, minimal, professional)

---

## Part 9: Approval Checklist

Before implementation, confirm:

**Functional Requirements:**
- [ ] **Scope is clear:** 2-page client-side PDF with templated narrative ✓
- [ ] **Data source confirmed:** `AssessmentResult` + metadata (name, date, email) ✓
- [ ] **Layout approved:** Page 1 verdict, Page 2 detail + CTA ✓
- [ ] **Chart approach OK:** Capture Recharts SVG via html2canvas ✓
- [ ] **Narrative rules approved:** Gap-band phrasing, 3-4 sentences ✓
- [ ] **Library choice OK:** jsPDF + html2canvas ✓

**Visual Design (based on CF_Look_and_Feel_Example.pdf):**
- [ ] **Typography hierarchy approved:** Large titles, section headings with orange borders, 11-12pt body ✓
- [ ] **Color scheme confirmed:** Orange accents (#FFAE41), dark text, beige callouts ✓
- [ ] **Layout pattern OK:** Generous margins (20-25mm), orange left borders on cards ✓
- [ ] **Print styling approved:** No shadows/gradients, embedded fonts, minimal design ✓
- [ ] **Visual consistency:** Aligns with app style + offering template ✓

**Practical:**
- [ ] **Timeline feasible:** 10 hours (includes visual design) fits project schedule ✓

---

## Part 10: Next Steps After Approval

1. **Create feature branch:** `feature/pdf-report`
2. **Implement Phase A (setup):** Install deps, create file structure
3. **Implement Phase B (component):** Build PDFReport, style for A4/Letter
4. **Implement Phase C (narrative):** Build rule engine, unit tests
5. **Implement Phase D (chart):** Capture and embed chart image
6. **Implement Phase E (generation):** Wire up generatePdf function
7. **Implement Phase F (testing):** Cross-browser, print preview, edge cases
8. **Create PR** with tests + documentation
9. **Deploy to main** after review

---

**Status:** ✅ Specification is clear, plan is comprehensive, ready for execution upon approval.

