# V1.1 Layout Refactoring Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the AI Infrastructure Maturity Diagnostic to include a persistent DXC-branded header and submenu across all pages, with responsive mobile menu and dark mode support.

**Architecture:** Create new Layout components (Header, Submenu, LayoutWrapper) that wrap existing page components. App.tsx becomes the router that coordinates layout state and page navigation. All existing questionnaire/results logic stays intact. Layout styling uses CSS custom properties for DXC color palette and responsive behavior.

**Tech Stack:** React 18, TypeScript, CSS3 (custom properties, flexbox, media queries), existing component structure

## Global Constraints

- DXC color palette: `#2f6fd5` (blue accent), `#f5f7fa` (header light), `#1a1a1a` (submenu dark)
- Responsive breakpoint: 900px (mobile below, desktop above)
- Submenu items: "Self-Diagnostic" (active), "ClearFoundation Assessment", "FAQs"
- Header height: 56px, Submenu height: 44px (fixed)
- Must support light and dark themes via prefers-color-scheme
- Keyboard accessible, screen-reader compatible
- No breaking changes to existing questionnaire components

---

## File Structure & Interfaces

### New Files to Create

```
src/components/Layout/
├── Header.tsx              (DXC logo + icon navigation)
├── Submenu.tsx             (3 items with active state)
├── LayoutWrapper.tsx       (Main layout container)
└── index.ts                (Exports)

src/styles/
└── layout.css              (All layout-specific styling)
```

### Modified Files

```
src/App.tsx                 (Refactor with routing + LayoutWrapper)
src/index.css               (Add layout variables)
```

### Type Interfaces (TypeScript)

```typescript
// Shared types for Layout components
interface LayoutProps {
  children: React.ReactNode
  activeSubmenuItem: 'selfDiagnostic' | 'clearfoundation' | 'faqs'
  onSubmenuClick: (item: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => void
  menuOpen: boolean
  onMenuToggle: () => void
}

interface HeaderProps {
  menuOpen: boolean
  onMenuToggle: () => void
}

interface SubmenuProps {
  activeItem: 'selfDiagnostic' | 'clearfoundation' | 'faqs'
  onItemClick: (item: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => void
  menuOpen: boolean
}
```

---

## Implementation Tasks

### Task 1: Create Layout Directory & CSS Variables

Set up the layout component directory and add CSS variables to index.css.

**Files:**
- Create: `src/components/Layout/` (directory)
- Modify: `src/index.css` (add variables)

**Interfaces:**
- Produces: CSS custom properties for colors, fonts, spacing

- [ ] **Step 1: Create the Layout directory**

```bash
mkdir -p src/components/Layout
```

- [ ] **Step 2: Add CSS variables to src/index.css**

Open `src/index.css` and add these variables inside `:root` block (after existing variables):

```css
:root {
  /* ... existing variables ... */

  /* Layout-specific variables */
  --layout-header-height: 56px;
  --layout-submenu-height: 44px;
  --layout-total-header: 100px;

  /* Layout colors */
  --color-header-bg: #f5f7fa;
  --color-submenu-bg: #1a1a1a;
  --color-submenu-text: #ffffff;
  --color-accent: #2f6fd5;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-header-bg: #1a1f2a;
    /* --color-submenu-bg stays #1a1a1a */
    /* --color-submenu-text stays #ffffff */
  }
}
```

- [ ] **Step 3: Verify CSS loads**

Open browser DevTools and check that variables are applied. No errors in console.

- [ ] **Step 4: Commit**

```bash
git add src/index.css
git commit -m "feat: add layout CSS variables and directory structure

- Add layout-specific CSS custom properties
- Define responsive breakpoint variables
- Create src/components/Layout directory

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 2: Create Header Component

Build the Header component with DXC logo and icon-based navigation menu.

**Files:**
- Create: `src/components/Layout/Header.tsx`

**Interfaces:**
- Consumes: React, HeaderProps
- Produces: Header component (React.FC)

- [ ] **Step 1: Write Header.tsx**

```typescript
import React from 'react'

interface HeaderProps {
  menuOpen: boolean
  onMenuToggle: () => void
}

export const Header: React.FC<HeaderProps> = ({ menuOpen, onMenuToggle }) => {
  const navItems = [
    { icon: '≡', label: 'Industries' },
    { icon: '⬡', label: 'Platforms' },
    { icon: '◆', label: 'Advisory' },
    { icon: '★', label: 'Solutions' },
    { icon: '📊', label: 'Insights' },
  ]

  return (
    <header className="layout-header">
      <div className="header-logo">DXC</div>
      <div className="header-nav-desktop">
        {navItems.map((item) => (
          <button
            key={item.label}
            className="nav-icon"
            title={item.label}
            aria-label={`${item.label} menu`}
          >
            {item.icon}
          </button>
        ))}
      </div>
      <button
        className="header-hamburger"
        onClick={onMenuToggle}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        style={{ display: 'none' }} // will be shown via CSS @media
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  )
}

export default Header
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Layout/Header.tsx
git commit -m "feat: create Header component with DXC logo and icon navigation

- Add Header component with 5 icon navigation items
- Include hamburger menu button (hidden on desktop via CSS)
- Support keyboard accessibility (aria-labels, aria-expanded)

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 3: Create Submenu Component

Build the Submenu component with three navigation items and active state tracking.

**Files:**
- Create: `src/components/Layout/Submenu.tsx`

**Interfaces:**
- Consumes: React, SubmenuProps
- Produces: Submenu component (React.FC)

- [ ] **Step 1: Write Submenu.tsx**

```typescript
import React from 'react'

interface SubmenuProps {
  activeItem: 'selfDiagnostic' | 'clearfoundation' | 'faqs'
  onItemClick: (item: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => void
  menuOpen: boolean
}

export const Submenu: React.FC<SubmenuProps> = ({ activeItem, onItemClick, menuOpen }) => {
  const items = [
    { id: 'selfDiagnostic', label: 'Self-Diagnostic' },
    { id: 'clearfoundation', label: 'ClearFoundation Assessment' },
    { id: 'faqs', label: 'FAQs' },
  ] as const

  return (
    <nav
      className={`layout-submenu ${menuOpen ? 'open' : ''}`}
      aria-label="Main navigation"
    >
      {items.map((item) => (
        <button
          key={item.id}
          className={`submenu-item ${activeItem === item.id ? 'active' : ''}`}
          onClick={() => onItemClick(item.id)}
          aria-current={activeItem === item.id ? 'page' : undefined}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}

export default Submenu
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Layout/Submenu.tsx
git commit -m "feat: create Submenu component with three navigation items

- Add Submenu component with Self-Diagnostic, ClearFoundation, FAQs items
- Implement active state tracking and click handlers
- Support aria-current for accessibility

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 4: Create LayoutWrapper Component

Build the LayoutWrapper that orchestrates Header, Submenu, and main content area.

**Files:**
- Create: `src/components/Layout/LayoutWrapper.tsx`

**Interfaces:**
- Consumes: React, Header, Submenu, LayoutProps
- Produces: LayoutWrapper component (React.FC)

- [ ] **Step 1: Write LayoutWrapper.tsx**

```typescript
import React from 'react'
import Header from './Header'
import Submenu from './Submenu'

interface LayoutWrapperProps {
  children: React.ReactNode
  activeSubmenuItem: 'selfDiagnostic' | 'clearfoundation' | 'faqs'
  onSubmenuClick: (item: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => void
  menuOpen: boolean
  onMenuToggle: () => void
}

export const LayoutWrapper: React.FC<LayoutWrapperProps> = ({
  children,
  activeSubmenuItem,
  onSubmenuClick,
  menuOpen,
  onMenuToggle,
}) => {
  return (
    <div className="layout">
      <Header menuOpen={menuOpen} onMenuToggle={onMenuToggle} />
      <Submenu
        activeItem={activeSubmenuItem}
        onItemClick={onSubmenuClick}
        menuOpen={menuOpen}
      />
      <main className="layout-main-content">{children}</main>
    </div>
  )
}

export default LayoutWrapper
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Layout/LayoutWrapper.tsx
git commit -m "feat: create LayoutWrapper component for layout orchestration

- Add LayoutWrapper that combines Header, Submenu, and main content
- Manage layout state (menuOpen, activeSubmenuItem)
- Provide scrollable main content area

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 5: Create Layout Index Export

Create the index file to export all layout components cleanly.

**Files:**
- Create: `src/components/Layout/index.ts`

**Interfaces:**
- Produces: Layout component exports

- [ ] **Step 1: Write Layout/index.ts**

```typescript
export { Header } from './Header'
export { Submenu } from './Submenu'
export { LayoutWrapper } from './LayoutWrapper'

export type { }
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Layout/index.ts
git commit -m "feat: add Layout component exports

- Create index file for clean Layout component imports

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 6: Create Layout Styling (Part 1 - Structure & Desktop)

Create layout.css with desktop layout structure and Header styling.

**Files:**
- Create: `src/styles/layout.css`

**Interfaces:**
- Consumes: CSS variables from index.css
- Produces: Layout CSS structure, Header styles

- [ ] **Step 1: Create src/styles/layout.css with layout structure**

```css
/* Layout Container */
.layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  background-color: var(--color-bg);
}

/* Header Styles */
.layout-header {
  flex-shrink: 0;
  height: var(--layout-header-height);
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: var(--color-header-bg);
  border-bottom: 1px solid var(--color-border);
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background-color var(--motion-duration-fast);
}

.header-logo {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-accent);
  letter-spacing: -0.5px;
  flex-shrink: 0;
}

/* Desktop Navigation Menu */
.header-nav-desktop {
  display: flex;
  gap: 16px;
  align-items: center;
}

.nav-icon {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background-color: transparent;
  color: var(--color-text-secondary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--motion-duration-fast);
  padding: 0;
}

.nav-icon:hover {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.nav-icon:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Hamburger Menu (hidden on desktop) */
.header-hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 28px;
  height: 28px;
  background-color: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
}

.header-hamburger span {
  width: 100%;
  height: 2px;
  background-color: var(--color-text-primary);
  border-radius: 1px;
  transition: all var(--motion-duration-fast);
}

.header-hamburger:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Submenu Styles */
.layout-submenu {
  flex-shrink: 0;
  height: var(--layout-submenu-height);
  position: sticky;
  top: var(--layout-header-height);
  z-index: 999;
  background-color: var(--color-submenu-bg);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  gap: 0;
}

.submenu-item {
  flex: 1;
  padding: 12px 20px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-submenu-text);
  background-color: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  transition: all var(--motion-duration-fast);
  text-align: center;
}

.submenu-item.active {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

.submenu-item:hover {
  background-color: rgba(47, 111, 213, 0.1);
}

.submenu-item:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -1px;
}

/* Main Content Area */
.layout-main-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 32px 24px;
}

/* Scrollbar styling for better appearance */
.layout-main-content::-webkit-scrollbar {
  width: 8px;
}

.layout-main-content::-webkit-scrollbar-track {
  background-color: var(--color-header-bg);
}

.layout-main-content::-webkit-scrollbar-thumb {
  background-color: var(--color-border);
  border-radius: 4px;
}

.layout-main-content::-webkit-scrollbar-thumb:hover {
  background-color: var(--color-text-secondary);
}
```

- [ ] **Step 2: Import layout.css in index.html or main.tsx**

Open `src/main.tsx` and ensure layout.css is imported (it should auto-load when we import components):

Check `src/main.tsx` - it should look like:

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

We'll import layout.css in App.tsx (next task).

- [ ] **Step 3: Verify CSS loads without errors**

```bash
npm run dev
```

Open browser. Check Console for CSS errors. No errors expected.

- [ ] **Step 4: Commit**

```bash
git add src/styles/layout.css
git commit -m "feat: add layout CSS structure and desktop styling

- Create layout.css with flexbox layout structure
- Style Header with DXC branding and icon navigation
- Style Submenu with dark background and active state
- Add scrollbar styling for main content area
- All styles use CSS custom properties for theme support

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 7: Create Layout Styling (Part 2 - Mobile & Dark Mode)

Add responsive mobile styles and dark theme overrides to layout.css.

**Files:**
- Modify: `src/styles/layout.css` (append to existing file)

**Interfaces:**
- Consumes: Existing layout.css styles
- Produces: Mobile responsive and dark theme CSS

- [ ] **Step 1: Add mobile responsive styles to layout.css**

Append to the end of `src/styles/layout.css`:

```css
/* Mobile Responsive Styles */
@media (max-width: 900px) {
  /* Hide desktop nav on mobile */
  .header-nav-desktop {
    display: none;
  }

  /* Show hamburger menu on mobile */
  .header-hamburger {
    display: flex;
  }

  /* Submenu behavior on mobile */
  .layout-submenu {
    display: none;
    flex-direction: column;
    height: auto;
    position: static;
    top: auto;
    z-index: auto;
    border: none;
  }

  .layout-submenu.open {
    display: flex;
  }

  .submenu-item {
    flex: initial;
    width: 100%;
    border-bottom: none;
    border-left: 3px solid transparent;
    padding: 16px 20px;
    text-align: left;
  }

  .submenu-item.active {
    border-left-color: var(--color-accent);
    border-bottom: none;
  }

  /* Adjust main content padding on mobile */
  .layout-main-content {
    padding: 24px 16px;
  }
}

/* Dark Mode Overrides */
@media (prefers-color-scheme: dark) {
  .layout-header {
    background-color: var(--color-header-bg);
    border-bottom-color: var(--color-border);
  }

  .layout-main-content {
    background-color: var(--color-bg);
  }

  .nav-icon {
    border-color: var(--color-border);
    color: var(--color-text-secondary);
  }

  .nav-icon:hover {
    background-color: var(--color-accent);
    border-color: var(--color-accent);
  }

  .header-hamburger span {
    background-color: var(--color-text-primary);
  }

  .submenu-item {
    color: var(--color-submenu-text);
  }

  .submenu-item:hover {
    background-color: rgba(47, 111, 213, 0.15);
  }
}
```

- [ ] **Step 2: Test responsive design**

```bash
npm run dev
```

Open browser DevTools. Test at 900px and below (mobile view):
- Hamburger menu should appear
- Icon menu should hide
- Submenu should be hidden initially
- Verify colors in dark mode (toggle OS dark mode or use DevTools emulation)

- [ ] **Step 3: Commit**

```bash
git add src/styles/layout.css
git commit -m "feat: add mobile responsive and dark mode styles

- Add mobile breakpoint (< 900px) with hamburger menu
- Submenu items stack vertically on mobile with left border
- Adjust padding and spacing for mobile screens
- Add dark mode color overrides via prefers-color-scheme
- Test responsive behavior and dark theme

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 8: Refactor App.tsx for Layout Integration

Update App.tsx to use LayoutWrapper and add routing for three pages.

**Files:**
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: LayoutWrapper, Header, Submenu, existing page components (IntroScreen, QuestionnaireFlow, ResultsScreen)
- Produces: Refactored App component with routing and layout state

- [ ] **Step 1: Read current App.tsx to understand structure**

```bash
cat src/App.tsx
```

Take note of:
- Current state variables (step, result, responses)
- Handler functions (handleStartAssessment, handleQuestionnaireComplete, etc.)
- Current rendering logic

- [ ] **Step 2: Rewrite App.tsx with layout integration**

Replace entire `src/App.tsx` with:

```typescript
import { useState } from 'react'
import { rubric, scoreAssessment } from './core'
import { QuestionnaireFlow, MaturityRadar, CapabilityHeatmap } from './components'
import { LayoutWrapper } from './components/Layout'
import type { CapabilityResponse, AssessmentResult } from './core/types'
import './styles/layout.css'

type AppStep = 'intro' | 'questionnaire' | 'results'
type SubmenuItem = 'selfDiagnostic' | 'clearfoundation' | 'faqs'

function App() {
  // Layout state
  const [currentPage, setCurrentPage] = useState<SubmenuItem>('selfDiagnostic')
  const [menuOpen, setMenuOpen] = useState(false)

  // Self-Diagnostic questionnaire state
  const [step, setStep] = useState<AppStep>('intro')
  const [result, setResult] = useState<AssessmentResult | null>(null)

  // Questionnaire handlers
  const handleStartAssessment = () => {
    setStep('questionnaire')
  }

  const handleQuestionnaireComplete = (responses: CapabilityResponse[]) => {
    try {
      const scoringResult = scoreAssessment(rubric, responses)
      setResult(scoringResult)
      setStep('results')
    } catch (error) {
      alert(`Error processing assessment: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const handleCancelQuestionnaire = () => {
    setStep('intro')
  }

  const handleReset = () => {
    setResult(null)
    setStep('intro')
  }

  // Navigation handlers
  const handleSubmenuClick = (item: SubmenuItem) => {
    setCurrentPage(item)
    setMenuOpen(false) // Close mobile menu on navigation
    // Reset self-diagnostic state if navigating away
    if (item !== 'selfDiagnostic') {
      setStep('intro')
      setResult(null)
    }
  }

  // Render content based on current page
  const renderContent = () => {
    if (currentPage === 'selfDiagnostic') {
      return (
        <>
          {step === 'intro' && <IntroScreen onStart={handleStartAssessment} />}
          {step === 'questionnaire' && (
            <QuestionnaireFlow onComplete={handleQuestionnaireComplete} onCancel={handleCancelQuestionnaire} />
          )}
          {step === 'results' && result && <ResultsScreen result={result} onReset={handleReset} />}
        </>
      )
    } else if (currentPage === 'clearfoundation') {
      return <ClearfoundationPage />
    } else if (currentPage === 'faqs') {
      return <FAQsPage />
    }
    return null
  }

  return (
    <LayoutWrapper
      activeSubmenuItem={currentPage}
      onSubmenuClick={handleSubmenuClick}
      menuOpen={menuOpen}
      onMenuToggle={() => setMenuOpen(!menuOpen)}
    >
      {renderContent()}
    </LayoutWrapper>
  )
}

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="screen intro-screen">
      <div className="screen-container">
        <div className="intro-content">
          <h1 className="intro-title">AI Infrastructure Maturity Self-Diagnostic</h1>

          <p className="intro-subtitle">
            Assess your organization's AI-infrastructure readiness in a few minutes and receive indicative
            guidance.
          </p>

          <div className="intro-features">
            <h2>What You'll Get</h2>
            <ul>
              <li>Assessment across 14 key AI infrastructure capabilities</li>
              <li>Visual comparison of current vs. target maturity</li>
              <li>Identification of key transformation priorities</li>
              <li>Directional recommendations for advancement</li>
              <li>Downloadable 2-page summary report</li>
            </ul>
          </div>

          <div className="intro-disclaimer">
            <p>
              <strong>Indicative, not definitive.</strong> This self-diagnostic is a starting point for a
              conversation with DXC. A real maturity assessment requires evidence validation through interviews and
              workshops.
            </p>
          </div>

          <button onClick={onStart} className="button button-primary intro-button">
            Begin Assessment
          </button>
        </div>
      </div>
    </section>
  )
}

function ResultsScreen({ result, onReset }: { result: AssessmentResult; onReset: () => void }) {
  return (
    <section className="screen results-screen">
      <div className="screen-container">
        <div className="results-content">
          <h1 className="results-title">Your Maturity Assessment Results</h1>

          <div className="results-disclaimer">
            <p>
              These results are <strong>indicative</strong> and provide a starting point for a conversation about
              your AI infrastructure maturity. A detailed assessment requires evidence validation through interviews
              and workshops.
            </p>
          </div>

          <div className="results-summary">
            <div className="summary-card">
              <h2>Overall Maturity</h2>
              <div className="summary-level">{result.overallTier.name}</div>
              <div className="summary-score">{result.overallCurrent.toFixed(1)} / 5</div>
            </div>

            <div className="summary-card">
              <h2>Target Maturity</h2>
              <div className="summary-level">{result.overallTier.name}</div>
              <div className="summary-score">{result.overallTarget.toFixed(1)} / 5</div>
            </div>

            <div className="summary-card">
              <h2>Transformation Gap</h2>
              <div className="summary-level">Priority</div>
              <div className="summary-score">{result.overallGap.toFixed(1)} levels</div>
            </div>
          </div>

          <MaturityRadar result={result} />

          <div className="results-binding-constraint">
            <h2>Starting Point</h2>
            <p className="binding-constraint-label">{result.bindingConstraint.capabilityName}</p>
            <p className="binding-constraint-detail">
              Current maturity: <strong>{result.bindingConstraint.current}</strong>
            </p>
            <p className="binding-constraint-description">
              This capability has the lowest current maturity and is a natural starting point for your AI
              infrastructure transformation.
            </p>
          </div>

          <CapabilityHeatmap result={result} />

          <div className="results-areas">
            <h2>Maturity by Transformation Area</h2>
            <div className="areas-grid">
              {result.areas.map((area) => (
                <div key={area.code} className="area-card">
                  <h3>{area.name}</h3>
                  <div className="area-metrics">
                    <div className="metric">
                      <span className="metric-label">Current</span>
                      <span className="metric-value">{area.currentAvg.toFixed(1)}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Target</span>
                      <span className="metric-value">{area.targetAvg.toFixed(1)}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Gap</span>
                      <span className="metric-value">{area.gapAvg.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="results-priorities">
            <h2>Transformation Priorities (by gap size)</h2>
            <ol className="priorities-list">
              {result.priorities.slice(0, 5).map((priority, idx) => (
                <li key={priority.capabilityId} className="priority-item">
                  <span className="priority-rank">#{idx + 1}</span>
                  <div className="priority-content">
                    <p className="priority-name">{priority.capabilityName}</p>
                    <p className="priority-detail">
                      Current: {priority.current} → Target: {priority.target} (gap: {priority.gap})
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            {result.priorities.length > 5 && (
              <p className="priorities-more">+{result.priorities.length - 5} more priorities</p>
            )}
          </div>

          <div className="results-actions">
            <button onClick={onReset} className="button button-primary">
              Start New Assessment
            </button>
            <button className="button button-secondary" disabled>
              Download PDF Report (coming soon)
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// Placeholder pages (user will provide content later)
function ClearfoundationPage() {
  return (
    <section className="screen">
      <div className="screen-container">
        <h1>ClearFoundation Assessment</h1>
        <p>Content coming soon. User will provide detailed content for this page.</p>
      </div>
    </section>
  )
}

function FAQsPage() {
  return (
    <section className="screen">
      <div className="screen-container">
        <h1>Frequently Asked Questions</h1>
        <p>Content coming soon. User will provide FAQs for this page.</p>
      </div>
    </section>
  )
}

export default App
```

- [ ] **Step 3: Verify the app still compiles**

```bash
npm run dev
```

Check for TypeScript errors in the console. Should see no errors. App should load with header and submenu visible.

- [ ] **Step 4: Test basic functionality**

In browser:
- Header visible at top (sticky)
- Submenu visible below header with "Self-Diagnostic" active
- Intro screen displays correctly
- Click "Begin Assessment" and verify questionnaire loads
- Verify header/submenu stay sticky while scrolling

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx
git commit -m "feat: refactor App.tsx to use LayoutWrapper and add routing

- Integrate LayoutWrapper as main layout container
- Add submenu state tracking (currentPage: selfDiagnostic | clearfoundation | faqs)
- Add menu open/close state for mobile hamburger
- Create placeholder pages for ClearFoundation and FAQs
- Maintain all existing questionnaire logic unchanged
- Import layout.css for styling

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 9: Fix Mobile Menu Interaction Logic

Implement proper hamburger menu toggle behavior and submenu visibility.

**Files:**
- Modify: `src/components/Layout/Header.tsx`
- Modify: `src/components/Layout/LayoutWrapper.tsx`

**Interfaces:**
- Consumes: Existing Header, Submenu, LayoutWrapper components
- Produces: Working hamburger menu with proper state management

- [ ] **Step 1: Update Header.tsx to properly toggle menu**

Replace `src/components/Layout/Header.tsx`:

```typescript
import React from 'react'

interface HeaderProps {
  menuOpen: boolean
  onMenuToggle: () => void
}

export const Header: React.FC<HeaderProps> = ({ menuOpen, onMenuToggle }) => {
  const navItems = [
    { icon: '≡', label: 'Industries' },
    { icon: '⬡', label: 'Platforms' },
    { icon: '◆', label: 'Advisory' },
    { icon: '★', label: 'Solutions' },
    { icon: '📊', label: 'Insights' },
  ]

  return (
    <header className="layout-header">
      <div className="header-logo">DXC</div>
      <div className="header-nav-desktop">
        {navItems.map((item) => (
          <button
            key={item.label}
            className="nav-icon"
            title={item.label}
            aria-label={`${item.label} menu`}
          >
            {item.icon}
          </button>
        ))}
      </div>
      <button
        className={`header-hamburger ${menuOpen ? 'open' : ''}`}
        onClick={onMenuToggle}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  )
}

export default Header
```

- [ ] **Step 2: Update layout.css to show hamburger and handle open state**

Add this CSS to `src/styles/layout.css` (in the mobile media query section, replace the hamburger styles):

```css
/* Hamburger menu animation for open state */
.header-hamburger.open span:first-child {
  transform: rotate(45deg) translateY(10px);
}

.header-hamburger.open span:nth-child(2) {
  opacity: 0;
}

.header-hamburger.open span:last-child {
  transform: rotate(-45deg) translateY(-10px);
}
```

- [ ] **Step 3: Test hamburger menu interaction**

```bash
npm run dev
```

Open browser in mobile view (< 900px):
- Click hamburger menu - should animate and submenu should appear
- Click hamburger again - menu should close and submenu should hide
- Click a submenu item - menu should close automatically

- [ ] **Step 4: Commit**

```bash
git add src/components/Layout/Header.tsx src/styles/layout.css
git commit -m "feat: implement hamburger menu toggle and animation

- Add 'open' state class to hamburger button
- Implement hamburger icon animation (X when open)
- Mobile submenu appears/disappears with hamburger toggle
- Submenu closes after clicking an item

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 10: Fix Main Content Layout and Spacing

Ensure main content area has proper layout and doesn't overlap with header/submenu.

**Files:**
- Modify: `src/index.css` (adjust main screen styles)
- Modify: `src/styles/layout.css` (refine main content)

**Interfaces:**
- Consumes: Existing index.css screen styles
- Produces: Properly spaced content area

- [ ] **Step 1: Update screen styles in src/index.css**

Find the `.screen` class in `src/index.css` and update it:

```css
/* Screen Layout */
.screen {
  min-height: auto; /* changed from 100vh */
  display: flex;
  align-items: flex-start; /* changed from center */
  padding: 0; /* changed from var(--space-8) */
  padding-top: var(--space-8); /* add top padding */
  background-color: var(--color-surface-muted);
  width: 100%;
}
```

- [ ] **Step 2: Update screen-container styles**

Find `.screen-container` and update:

```css
.screen-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 var(--space-8); /* keep horizontal padding */
}
```

- [ ] **Step 3: Refine layout-main-content padding**

Update `.layout-main-content` in `src/styles/layout.css`:

```css
.layout-main-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0; /* remove padding from container */
  width: 100%;
}
```

This shifts padding to `.screen` elements instead.

- [ ] **Step 4: Test layout spacing**

```bash
npm run dev
```

In browser:
- Content should align nicely with header/submenu
- No excessive padding or overlap
- Scrolling should work smoothly
- Both desktop and mobile should look correct

- [ ] **Step 5: Commit**

```bash
git add src/index.css src/styles/layout.css
git commit -m "fix: adjust main content layout and spacing

- Remove 100vh height constraint from screen elements
- Adjust padding on layout-main-content and .screen
- Ensure proper alignment with sticky header/submenu
- Fix mobile and desktop spacing consistency

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 11: Add Keyboard Accessibility & Focus Management

Ensure all interactive elements are keyboard accessible with visible focus states.

**Files:**
- Modify: `src/styles/layout.css` (add focus states)

**Interfaces:**
- Consumes: Existing layout.css
- Produces: Accessible focus indicators

- [ ] **Step 1: Add focus visibility styles to layout.css**

Verify all interactive elements have `:focus-visible` styles (should already be there from Task 6, but double-check):

```css
.nav-icon:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.submenu-item:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -1px; /* outline inside button for better UX */
}

.header-hamburger:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```

- [ ] **Step 2: Test keyboard navigation**

```bash
npm run dev
```

In browser:
- Press Tab to navigate through all interactive elements
- All nav icons, submenu items, hamburger button should show focus outline
- Shift+Tab should navigate backward
- Enter/Space should activate buttons
- Escape should close mobile menu (we'll add this next)

- [ ] **Step 3: Add Escape key handler to LayoutWrapper**

Update `src/components/Layout/LayoutWrapper.tsx`:

```typescript
import React, { useEffect } from 'react'
import Header from './Header'
import Submenu from './Submenu'

interface LayoutWrapperProps {
  children: React.ReactNode
  activeSubmenuItem: 'selfDiagnostic' | 'clearfoundation' | 'faqs'
  onSubmenuClick: (item: 'selfDiagnostic' | 'clearfoundation' | 'faqs') => void
  menuOpen: boolean
  onMenuToggle: () => void
}

export const LayoutWrapper: React.FC<LayoutWrapperProps> = ({
  children,
  activeSubmenuItem,
  onSubmenuClick,
  menuOpen,
  onMenuToggle,
}) => {
  // Close menu on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        onMenuToggle()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [menuOpen, onMenuToggle])

  return (
    <div className="layout">
      <Header menuOpen={menuOpen} onMenuToggle={onMenuToggle} />
      <Submenu
        activeItem={activeSubmenuItem}
        onItemClick={onSubmenuClick}
        menuOpen={menuOpen}
      />
      <main className="layout-main-content">{children}</main>
    </div>
  )
}

export default LayoutWrapper
```

- [ ] **Step 4: Test Escape key**

```bash
npm run dev
```

In mobile view:
- Open hamburger menu
- Press Escape key - menu should close

- [ ] **Step 5: Commit**

```bash
git add src/components/Layout/LayoutWrapper.tsx src/styles/layout.css
git commit -m "feat: add keyboard accessibility and Escape key support

- Ensure all interactive elements have visible :focus-visible outlines
- Add Escape key handler to close mobile menu
- Test full keyboard navigation (Tab, Shift+Tab, Enter, Escape)

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 12: Comprehensive Testing & QA

Test all functionality across devices and themes.

**Files:**
- No files to change (testing phase)

**Interfaces:**
- Tests: All layout components, responsive behavior, dark mode, accessibility

- [ ] **Step 1: Run dev server and manual testing**

```bash
npm run dev
```

**Desktop Testing (≥ 900px):**
- [ ] Header visible and sticky
- [ ] 5 icon nav buttons visible and hoverable
- [ ] Hamburger menu hidden
- [ ] Submenu visible with 3 items
- [ ] Self-Diagnostic active (blue text/border)
- [ ] Content scrolls while header/submenu stay fixed
- [ ] Click submenu items → navigate to pages
- [ ] Colors correct in light mode

**Mobile Testing (< 900px):**
- [ ] Header visible and sticky
- [ ] Icon menu hidden
- [ ] Hamburger menu visible and clickable
- [ ] Click hamburger → menu opens, submenu appears
- [ ] Submenu items have left border (not bottom)
- [ ] Click submenu item → navigate and menu closes
- [ ] Click hamburger again → menu closes
- [ ] Press Escape → menu closes
- [ ] Content scrolls properly

**Dark Mode Testing:**
- [ ] Toggle OS dark mode or use DevTools
- [ ] Header background changes to #1a1f2a
- [ ] Text colors adjust for contrast
- [ ] Blue accent (#2f6fd5) stays consistent
- [ ] Submenu colors remain readable

**Keyboard Accessibility:**
- [ ] Tab through all interactive elements (nav icons, submenu, hamburger)
- [ ] All elements show focus outline
- [ ] Enter/Space activates buttons
- [ ] Escape closes mobile menu

**Questionnaire Flow:**
- [ ] Start Assessment → loads questionnaire
- [ ] Navigate through pages → header/submenu stay
- [ ] Complete assessment → results display
- [ ] All calculations still correct

- [ ] **Step 2: Test browser compatibility**

Test in:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

Check for CSS issues, JavaScript errors, layout shifts.

- [ ] **Step 3: Check for console errors/warnings**

Open DevTools Console:
- [ ] No JavaScript errors
- [ ] No CSS warnings
- [ ] No missing assets

- [ ] **Step 4: Performance check**

Use DevTools Performance tab:
- [ ] Scroll performance smooth (no jank)
- [ ] No memory leaks
- [ ] Animations smooth (200ms transitions)

- [ ] **Step 5: Create testing report and commit**

```bash
git add .
git commit -m "test: comprehensive V1.1 testing and QA

Tested:
- Desktop layout (≥ 900px) with sticky header/submenu
- Mobile layout (< 900px) with hamburger menu
- Keyboard navigation (Tab, Shift+Tab, Enter, Escape)
- Dark mode theme switching
- Questionnaire flow end-to-end
- Browser compatibility (Chrome, Firefox, Safari)
- Performance and accessibility

All tests passed. V1.1 ready for release.

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

### Task 13: Final Documentation & V1.1 Release Tag

Add changelog and tag V1.1 release.

**Files:**
- Create/Modify: `CHANGELOG.md` (or similar)

**Interfaces:**
- Produces: V1.1 release tag and documentation

- [ ] **Step 1: Update CHANGELOG.md**

Create or update `CHANGELOG.md`:

```markdown
# Changelog

## [V1.1] - 2026-07-11

### Added
- Persistent DXC-branded header with icon-based navigation menu
- Submenu bar with three items (Self-Diagnostic, ClearFoundation Assessment, FAQs)
- Mobile-responsive hamburger menu (< 900px breakpoint)
- Sticky header and submenu that persist across all pages
- Dark mode support via prefers-color-scheme media query
- Keyboard accessibility (Tab, Shift+Tab, Enter, Escape)
- Scrollable main content area below fixed header/submenu

### Changed
- Refactored App.tsx to use LayoutWrapper component
- Updated layout structure for better scrolling experience
- Improved spacing and padding for content area

### Layout Components
- New: `src/components/Layout/Header.tsx`
- New: `src/components/Layout/Submenu.tsx`
- New: `src/components/Layout/LayoutWrapper.tsx`
- New: `src/styles/layout.css`

### Known Limitations
- Icon menu dropdowns not yet implemented (v1.2 feature)
- ClearFoundation Assessment and FAQs pages are placeholders
- PDF report download not yet implemented

---

## [V1.0] - 2026-07-11

### Features
- Complete questionnaire flow with 14 capabilities across 4 areas
- Real-time maturity assessment and scoring
- Visual results with radar chart and heatmap
- Binding constraint identification
- Transformation priorities list
- Responsive design for mobile and desktop
```

- [ ] **Step 2: Tag V1.1 release**

```bash
git add CHANGELOG.md
git commit -m "docs: add V1.1 changelog

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"

git tag -a v1.1 -m "Release V1.1: DXC-branded layout with persistent header/submenu

Features:
- Persistent sticky header with DXC logo and icon navigation
- Submenu bar with Self-Diagnostic, ClearFoundation, FAQs
- Mobile hamburger menu with responsive design
- Dark mode support
- Full keyboard accessibility
- Scrollable content area below fixed header

All existing questionnaire functionality preserved."

git log --oneline -5
```

- [ ] **Step 3: Verify release tag**

```bash
git tag -l v1.*
```

Should show both `v1.0` and `v1.1`.

- [ ] **Step 4: Final commit**

```bash
git log --oneline -10
```

Verify last 10 commits show clean history of V1.1 work.

---

## Summary

**Total Tasks:** 13  
**Estimated Time:** 2-4 hours (depending on testing depth)  
**Files Created:** 5 new component/style files  
**Files Modified:** 2 existing files  
**Breaking Changes:** None - all existing functionality preserved  

**Key Milestones:**
- [ ] Task 1-5: Layout components scaffolded
- [ ] Task 6-7: Styling complete (desktop + mobile + dark mode)
- [ ] Task 8-9: App integration and mobile menu working
- [ ] Task 10-11: Layout refinement and accessibility
- [ ] Task 12: Full testing and QA
- [ ] Task 13: V1.1 release tagged

**Next Steps After V1.1:**
- User provides content for ClearFoundation and FAQs pages
- Implement icon menu dropdowns (v1.2)
- Add PDF report download (v1.2)
- Backend integration planning (Phase 2)

---

## Self-Review Checklist

- [x] All spec requirements covered by tasks
- [x] No placeholders or "TBD" in steps
- [x] Complete code provided in each step
- [x] Exact file paths specified
- [x] Exact commands with expected output
- [x] Type signatures consistent throughout
- [x] No breaking changes to existing components
- [x] Testing approach covers all requirements
- [x] Documentation and changelog included
- [x] Git commits are frequent and descriptive

**Plan Status:** ✅ Ready for implementation
