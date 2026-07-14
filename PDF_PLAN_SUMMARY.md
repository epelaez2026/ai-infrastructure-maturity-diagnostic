# PDF Implementation Plan — Summary & Approval Request

**Updated:** 2026-07-14  
**Status:** Ready for Approval  
**Document:** `PDF_IMPLEMENTATION_PLAN.md` (fully updated)

---

## What Changed: Look-and-Feel Template Integration

I reviewed **CF_Look_and_Feel_Example.pdf** (DXC offering document) and updated the PDF implementation plan to match its visual design approach.

### Key Findings from Template

The 2-page offering document uses:
1. **Clean, minimal aesthetic** — dark text on white, minimal color
2. **Typography hierarchy** — Large titles → Section headings (with orange underlines) → Body text
3. **Orange accents** — Used for section numbers (01., 02.), highlights, and emphasis
4. **Generous spacing** — 20-25mm margins, white space between sections
5. **Simple cards** — White background, light gray borders, clean layout
6. **Print-friendly** — No shadows, gradients, or transparency

---

## Updated Implementation Plan

### Visual Design Now Specified

**Typography**
- Title: 28px bold, dark text, orange bottom border
- Section heading: 18px bold, orange bottom underline
- Body: 11-12px, line-height 1.6, #333 color
- Metrics: 20px bold, orange (#FFAE41)

**Layout**
- Header with logo + title
- Sections with orange underline borders
- Cards with left orange accent border (4px)
- 2-column grids where appropriate
- Generous 20-25mm margins

**Color Palette**
- Primary text: #1d2833 (dark)
- Accents: Orange (#FFAE41) for highlights, borders, numbers
- Backgrounds: White (cards), Beige (#fff3e0) for disclaimers
- Borders: Light gray (#e0e0e0)

**Print Style**
- No shadows or gradients
- Embedded Inter font
- Page break controls (≤2 pages)
- High-contrast text for readability

### Aligned with Three Design Systems

1. ✅ **DXC Brand Presentation** — Orange primary, professional aesthetic
2. ✅ **Web App Style** — Dark headers, beige nav, orange accents (Phase 2 update)
3. ✅ **Offering Document Template** — Clean, minimal, print-ready design

---

## Timeline Updated

| Phase | Task | Hours | Status |
|-------|------|-------|--------|
| A | Setup & dependencies | 1.0 | Clear |
| B | PDFReport component + design | 3.0 | **+0.5h for visual design** |
| B.1 | PDF CSS (typography, spacing, print) | 1.5 | **New (based on template)** |
| C | Narrative builder + tests | 1.5 | Clear |
| D | Chart capture | 1.0 | Clear |
| E | PDF generation function | 1.0 | Clear |
| F | Testing & polish | 1.5 | Clear |
| **TOTAL** | | **10 hours** | **1.5-2 days** |

---

## Approval Checklist

### Functional Requirements
- ✅ Scope: 2-page client-side PDF
- ✅ Data source: `AssessmentResult` + metadata
- ✅ Layout: Page 1 verdict, Page 2 detail + CTA
- ✅ Chart: Recharts SVG capture
- ✅ Narrative: Rules-based, 3-4 sentences
- ✅ Tech: jsPDF + html2canvas

### Visual Design (NEW)
- ⏳ **Typography hierarchy approved?** (28px titles → 11-12pt body)
- ⏳ **Color scheme approved?** (Orange #FFAE41, dark text, beige accents)
- ⏳ **Layout pattern approved?** (Margins, spacing, card styling from template)
- ⏳ **Print styling approved?** (No shadows, embedded fonts, minimal)
- ⏳ **Visual consistency OK?** (Aligns with app + offering document)

### Practical
- ✅ Timeline: 10 hours is feasible

---

## What's Ready to Go

Once you approve the visual design elements above, I can:

1. Create PDFReport.tsx component with full design-system styling
2. Implement pdf.css with typography hierarchy and print styles
3. Build narrative engine with rules-based logic
4. Integrate chart capture and PDF generation
5. Test across browsers, page sizes, and scenarios

**Then:** Commit to repo, create PR, ready for code review.

---

## Your Approval Needed On

Before I proceed with implementation, please confirm:

1. **Typography hierarchy** — Is the sizing/spacing correct for your needs?
2. **Color palette** — Orange accents, dark text, beige callouts OK?
3. **Layout** — Generous margins, card styling, section patterns approved?
4. **Timeline** — 10 hours (1.5-2 days) works for your schedule?

**Or:** Any adjustments to the visual design based on the template analysis?

---

## How to Review

1. Read the updated `PDF_IMPLEMENTATION_PLAN.md` (sections 0, 5B, 8B have the visual design details)
2. Compare against `Content/CF_Look_and_Feel_Example.pdf` (the template)
3. Confirm the visual approach matches what you want for the PDF output
4. Approve or request adjustments

**Then:** I'll implement immediately.

---

**Status:** Awaiting your approval on visual design + timeline.
