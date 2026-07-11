# V1.1 Layout Refactor Design Specification

**Date:** 2026-07-11  
**Version:** V1.1  
**Status:** Design Approved  
**Scope:** Layout refactoring with DXC-inspired persistent header/submenu

---

## 1. Overview

The V1.1 refactoring adds a persistent DXC-branded header and submenu to all pages of the AI Infrastructure Maturity Diagnostic (intro, questionnaire, results). The core questionnaire logic, calculations, and visualizations remain unchanged. This design maintains the existing component-driven architecture while introducing a professional, navigable interface that matches DXC's design aesthetic.

**Primary Goal:** Users should see consistent branding, navigation, and layout across all pages while maintaining all existing functionality.

---

## 2. Design Goals & Constraints

**Goals:**
- Professional, enterprise-ready appearance matching DXC's design patterns
- Persistent navigation across all pages (intro → questionnaire → results)
- Mobile-responsive with hamburger menu on small screens
- Zero impact on existing questionnaire logic and results calculations
- Accessible keyboard navigation and focus states

**Constraints:**
- Do not copy DXC copyrighted material; adapt design patterns only
- Maintain existing React component structure for questionnaire/results
- Keep performance (no new heavy dependencies required)
- Support both light and dark themes (CSS variables, prefers-color-scheme)

---

## 3. Component Architecture

### 3.1 Component Structure

```
src/components/
├── Layout/
│   ├── Header.tsx              (DXC logo + icon navigation)
│   ├── Submenu.tsx             (Self-Diagnostic, ClearFoundation, FAQs)
│   ├── LayoutWrapper.tsx        (Main layout container)
│   └── index.ts                (Exports)
├── [Existing components]
│   ├── Question.tsx            (no changes)
│   ├── AreaView.tsx            (no changes)
│   ├── QuestionnaireFlow.tsx   (no changes)
│   ├── MaturityRadar.tsx       (no changes)
│   ├── CapabilityHeatmap.tsx   (no changes)
│   └── ...
└── ...

src/styles/
├── index.css                   (existing, add layout variables)
└── layout.css                  (new, DXC-specific styling)
```

### 3.2 Component Hierarchy

```
App.tsx (router/state manager)
  └─ LayoutWrapper
      ├─ Header
      │   └─ NavMenu (5 icon buttons)
      ├─ Submenu (3 items: Self-Diagnostic, ClearFoundation, FAQs)
      └─ MainContent (scrollable)
          └─ [IntroScreen | QuestionnaireFlow | ResultsScreen | FAQsPage | ...]
```

### 3.3 File Changes Summary

**New Files:**
- `src/components/Layout/Header.tsx`
- `src/components/Layout/Submenu.tsx`
- `src/components/Layout/LayoutWrapper.tsx`
- `src/components/Layout/index.ts`
- `src/styles/layout.css`

**Modified Files:**
- `src/App.tsx` (refactor routing/layout integration)
- `src/index.css` (add layout CSS variables)

**Unchanged:**
- All questionnaire and results components
- All core logic (scoring, validation, etc.)

---

## 4. Header Design

### 4.1 Visual Specification

**Dimensions:**
- Height: 56px (fixed)
- Width: 100vw (full viewport width)
- Position: sticky (stays at top while scrolling)
- Z-index: 1000 (above all other content)

**Layout:**
- Left side: DXC logo
- Right side: Icon-based navigation menu
- Distribution: flex with space-between

**Logo:**
- Text: "DXC"
- Font size: 18px
- Font weight: 700
- Color: #2f6fd5 (DXC blue accent)
- Letter spacing: -0.5px

**Navigation Icons (5 items):**
1. Industries (≡)
2. Platforms (⬡)
3. Advisory (◆)
4. Solutions (★)
5. Insights (📊)

Each icon button:
- Size: 28px × 28px
- Border: 1px solid #e0e0e0
- Border radius: 4px
- Color (default): #4b4d5d (text-secondary)
- Cursor: pointer
- Transition: 200ms ease

Icon button hover state:
- Background: #2f6fd5 (accent blue)
- Border: #2f6fd5
- Color: white
- Box shadow: subtle (0 2px 8px rgba(0,0,0,0.1))

**Background:**
- Light theme: #f5f7fa (light gray-blue)
- Dark theme: #1a1f2a (dark blue-gray)

**Border:**
- Bottom border: 1px solid #e0e0e0 (light) / #2a2d35 (dark)

### 4.2 Responsive Behavior

**Desktop (≥ 900px):**
- Icon menu visible with 5 items side-by-side
- Hamburger menu hidden

**Mobile (< 900px):**
- Icon menu hidden
- Hamburger menu (☰) appears in top-right
- Hamburger dimensions: 28px × 28px
- Three horizontal lines, 2px thick each, 4px gap between lines
- Color: matches text-primary (#1d2833 light / #e8eaee dark)

### 4.3 Interaction & Behavior

**Icon Menu:**
- Hover shows visual feedback (color change, background fill)
- Click: Opens tooltip or dropdown menu (MVP: placeholder, can be enhanced v1.2+)
- Keyboard accessible: Tab navigation, Enter to activate
- Tooltip text: Full category name on hover (e.g., "Industries")

**Hamburger Menu:**
- Click: Toggles submenu and nav items visibility (mobile only)
- State managed in LayoutWrapper component
- Animation: Smooth slide/fade transition (200ms)

---

## 5. Submenu Design

### 5.1 Visual Specification

**Dimensions:**
- Height: 44px (fixed)
- Width: 100vw
- Position: sticky (below header, remains visible while scrolling)
- Z-index: 999 (below header, above content)

**Layout:**
- Three equal-width items: flex with justify-content: space-around
- Background: #1a1a1a (dark charcoal)
- Border: 1px solid #e0e0e0 (bottom border)

**Submenu Items:**

1. **Self-Diagnostic** (active state, always)
   - Text: "Self-Diagnostic"
   - Font size: 13px
   - Font weight: 500
   - Color: #2f6fd5 (blue accent, active)
   - Border-bottom: 3px solid #2f6fd5
   - Padding: 12px 20px

2. **ClearFoundation Assessment** (inactive)
   - Text: "ClearFoundation Assessment"
   - Color: #ffffff (white)
   - Border-bottom: 3px solid transparent
   - Hover: Background becomes rgba(47, 111, 213, 0.1) (subtle blue tint)

3. **FAQs** (inactive)
   - Text: "FAQs"
   - Color: #ffffff
   - Border-bottom: 3px solid transparent
   - Hover: Background becomes rgba(47, 111, 213, 0.1)

**Common Item Styling:**
- Cursor: pointer
- Transition: all 200ms
- Padding: 12px 20px

### 5.2 Active State Logic

- **Self-Diagnostic:** Always active (blue text, blue bottom border) while user is on intro/questionnaire/results
- **ClearFoundation Assessment:** Becomes active when user navigates to `/clearfoundation` route
- **FAQs:** Becomes active when user navigates to `/faqs` route

Active state:
- Text color: #2f6fd5 (blue)
- Border-bottom: 3px solid #2f6fd5

Inactive state:
- Text color: #ffffff (white)
- Border-bottom: 3px solid transparent
- Hover: subtle background tint

### 5.3 Responsive Behavior

**Desktop (≥ 900px):**
- Items display horizontally with equal width
- Bottom border indicates active state
- All three items visible

**Mobile (< 900px):**
- Submenu hidden by default (when hamburger is closed)
- When hamburger opened: submenu items appear below navigation icons
- Items stack vertically (flex-direction: column)
- Left border (3px) instead of bottom border for active state
- Full width, padding: 16px 20px

---

## 6. LayoutWrapper Component

### 6.1 Structure & Layout

The LayoutWrapper is the main layout container that orchestrates the header, submenu, and main content area.

**HTML Structure:**
```html
<div className="layout">
  <Header />
  <Submenu />
  <div className="main-content">
    {children}
  </div>
</div>
```

**CSS Layout (Flexbox):**
```css
.layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
}

.header {
  flex-shrink: 0;
  height: 56px;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.submenu {
  flex-shrink: 0;
  height: 44px;
  position: sticky;
  top: 56px;
  z-index: 999;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 32px 24px;
}
```

**Key Properties:**
- Total fixed header height: 56px (header) + 44px (submenu) = 100px
- MainContent takes remaining vertical space (100vh - 100px)
- MainContent scrolls independently; header/submenu stay fixed
- `position: sticky` ensures smooth scrolling behavior

### 6.2 Scrolling Behavior

**Design Pattern:**
- Header + Submenu: Fixed to top, remain visible at all times
- MainContent: Independently scrollable
- When user scrolls questionnaire or results, header/submenu don't move
- Matches DXC's persistent navigation pattern

**Performance Considerations:**
- Use CSS `position: sticky` for better performance than `position: fixed`
- No JavaScript scroll event listeners needed
- Minimal repaints during scroll

---

## 7. Styling Approach

### 7.1 Color System

**Light Theme (default, prefers-color-scheme: light):**
```css
--color-bg: #ffffff
--color-text-primary: #1d2833
--color-text-secondary: #4b4d5d
--color-border: #e0e0e0
--color-accent: #2f6fd5 (DXC blue)
--color-header-bg: #f5f7fa
--color-submenu-bg: #1a1a1a
--color-submenu-text: #ffffff
```

**Dark Theme (prefers-color-scheme: dark):**
```css
--color-bg: #0f1419
--color-text-primary: #e8eaee
--color-text-secondary: #a8abb7
--color-border: #2a2d35
--color-accent: #2f6fd5 (unchanged)
--color-header-bg: #1a1f2a
--color-submenu-bg: #1a1a1a (unchanged)
--color-submenu-text: #ffffff (unchanged)
```

**Implementation:**
- Define all colors as CSS custom properties in `:root`
- Override in `@media (prefers-color-scheme: dark)`
- Override again in `:root[data-theme="dark"]` / `:root[data-theme="light"]` for manual theme toggles

### 7.2 Typography

**Font Stack:**
```
-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif
```

**Type Scale (reuse existing from V1.0):**
- Header title (page): 28px, weight 600, line-height 1.2
- Submenu text: 13px, weight 500
- Body text: 16px, weight 400, line-height 1.6
- Small text: 12px, weight 400, color text-secondary

**Typography Rules:**
- Running text max-width: 65 characters (in main-content padding)
- Headings: `text-wrap: balance` for better line breaks
- Icon menu: font-size 12px for icon characters, centered

### 7.3 File Organization

**`src/styles/layout.css`** (new file):
- All layout-specific CSS variables
- Header styling
- Submenu styling
- LayoutWrapper grid/flex layout
- Responsive media queries
- Dark mode overrides

**`src/index.css`** (modified):
- Add layout CSS variables (color tokens)
- Keep all existing component styles
- Add @media (prefers-color-scheme: dark) overrides for layout

---

## 8. Routing & State Management

### 8.1 Routes

Three main routes for the three submenu items:

- **`/`** → Self-Diagnostic (intro screen)
  - Flows into `/questionnaire` (internal state, not a separate route)
  - Then `/results` (internal state, not a separate route)
  - Submenu shows "Self-Diagnostic" as active

- **`/clearfoundation`** → ClearFoundation Assessment page
  - Placeholder page with informational content (user provides content)
  - Submenu shows "ClearFoundation Assessment" as active

- **`/faqs`** → FAQs page
  - Placeholder page with FAQs (user provides content)
  - Submenu shows "FAQs" as active

### 8.2 App.tsx Structure

```typescript
function App() {
  const [currentPage, setCurrentPage] = useState('selfDiagnostic')
  const [step, setStep] = useState<AppStep>('intro')
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  // Navigation handlers
  const handleNavigation = (page: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => {
    setCurrentPage(page)
    setMenuOpen(false) // Close mobile menu
  }

  return (
    <LayoutWrapper
      activeSubmenuItem={currentPage}
      onSubmenuClick={handleNavigation}
      menuOpen={menuOpen}
      onMenuToggle={() => setMenuOpen(!menuOpen)}
    >
      {currentPage === 'selfDiagnostic' && (
        <>
          {step === 'intro' && <IntroScreen ... />}
          {step === 'questionnaire' && <QuestionnaireFlow ... />}
          {step === 'results' && <ResultsScreen ... />}
        </>
      )}
      {currentPage === 'clearfoundation' && <ClearfoundationPage />}
      {currentPage === 'faqs' && <FAQsPage />}
    </LayoutWrapper>
  )
}
```

---

## 9. Mobile Responsiveness

### 9.1 Responsive Breakpoint

**Breakpoint: 900px**
- Screens ≥ 900px: Desktop layout (icon menu visible)
- Screens < 900px: Mobile layout (hamburger menu visible)

### 9.2 Desktop Layout (≥ 900px)

- Header: Logo left, icon menu right (visible)
- Submenu: Three items horizontally, bottom border for active state
- MainContent: Full width, scrollable
- No hamburger menu

### 9.3 Mobile Layout (< 900px)

**Closed State:**
- Header: Logo left, hamburger menu right
- Submenu: Hidden
- MainContent: Full width
- Content is accessible

**Open State (hamburger clicked):**
- Header: Logo left, close icon (✕) right
- Below header: Navigation menu appears
  - Five navigation items as text (instead of icons)
  - Submenu items below navigation (stacked vertically)
  - Left border (3px) indicates active submenu item
- MainContent: Still scrollable behind menu (or z-index managed)

**Navigation Items in Mobile Menu:**
```
Industries
Platforms
Advisory
Solutions
Insights
---
Self-Diagnostic
ClearFoundation Assessment
FAQs
```

### 9.4 Touch-Friendly Sizing

- All buttons/clickable items: minimum 44px × 44px tap target
- Padding: 16px 20px (from edges)
- Spacing: 8px between items

### 9.5 Hamburger Animation

- Three horizontal lines (2px thick each, 4px gap)
- On click: First and third lines rotate/skew toward center, middle line fades
- Smooth 200ms transition
- Color: --color-text-primary

---

## 10. Accessibility Requirements

### 10.1 Keyboard Navigation

- Tab through header icon buttons (left to right)
- Tab through submenu items (left to right)
- Enter key activates buttons/submenu items
- Shift+Tab navigates backward
- Escape closes mobile menu (if open)

### 10.2 Focus States

All interactive elements must have visible focus indicator:
```css
:focus-visible {
  outline: 2px solid #2f6fd5;
  outline-offset: 2px;
}
```

### 10.3 Semantic HTML

- Use `<header>` for header section
- Use `<nav>` for navigation menu
- Use `<button>` for icon buttons (not `<div>`)
- Use `<a>` for submenu items (navigation links)
- Use `aria-current="page"` on active submenu item

### 10.4 Screen Reader Considerations

- Icon buttons: Provide aria-label (e.g., `aria-label="Industries menu"`)
- Hamburger button: `aria-label="Toggle navigation menu"` and `aria-expanded={menuOpen}`
- Submenu: `aria-label="Main navigation"` on nav element
- Main content: `main` element wrapping MainContent

### 10.5 Motion & Animation

- Reduce motion: Use `@media (prefers-reduced-motion: reduce)` to disable transitions
- Hamburger animation: Simplified or removed for users with motion sensitivity

---

## 11. Implementation Strategy

### 11.1 Phasing

**Phase 1: Component Creation**
1. Create Header.tsx
2. Create Submenu.tsx
3. Create LayoutWrapper.tsx
4. Create layout.css with all styling

**Phase 2: Integration**
1. Refactor App.tsx to use LayoutWrapper
2. Add routing logic for three pages
3. Update index.css with layout variables

**Phase 3: Testing**
1. Functional testing (all pages accessible)
2. Responsive testing (desktop, tablet, mobile)
3. Accessibility testing (keyboard nav, screen reader)
4. Dark mode testing

**Phase 4: Polish**
1. Fix styling edge cases
2. Optimize animations
3. Verify DXC color accuracy
4. Final QA across browsers

### 11.2 Migration (V1.0 → V1.1)

- No breaking changes to existing components
- IntroScreen, QuestionnaireFlow, ResultsScreen stay ~95% unchanged
- Only wrapping changes (now inside LayoutWrapper)
- All state logic remains in App.tsx

### 11.3 Testing Checklist

- [ ] Intro → Questionnaire → Results flow works end-to-end
- [ ] Header sticky behavior on all pages
- [ ] Submenu active state updates correctly when navigating
- [ ] Mobile hamburger menu opens/closes without issues
- [ ] Content scrolls independently from header/submenu
- [ ] Dark mode: Colors adapt correctly
- [ ] Keyboard navigation: Tab through all interactive elements
- [ ] Focus states: Visible on all buttons and links
- [ ] Responsive: Desktop, tablet, mobile layouts correct
- [ ] No console errors or warnings

---

## 12. Future Enhancements (V1.2+)

- Mega-menu dropdowns for icon navigation items
- Breadcrumb navigation below submenu
- Search functionality in header
- User profile/login area in header
- Footer with legal/contact info
- Animated transitions between pages
- Customizable theme switching

---

## 13. Success Criteria

✅ Professional, DXC-aligned appearance  
✅ Persistent navigation across all pages  
✅ Mobile-responsive with hamburger menu  
✅ All existing functionality preserved  
✅ Keyboard accessible and screen-reader compatible  
✅ Dark mode support  
✅ Zero impact on questionnaire logic  
✅ Clean component architecture  

---

## 14. Questions & Clarifications

**Q: Will the logo/branding assets be provided?**  
A: User will provide DXC logo (PNG/SVG). If not available, text "DXC" will be used as placeholder.

**Q: What content goes in ClearFoundation Assessment and FAQs pages?**  
A: User will provide content later. V1.1 includes placeholder pages with routing.

**Q: How will icon menu dropdowns work in v1.1?**  
A: MVP: Tooltips only. Full dropdowns deferred to v1.2.

---

**Document Status:** ✅ Approved by User  
**Next Step:** Implementation Plan (writing-plans skill)
