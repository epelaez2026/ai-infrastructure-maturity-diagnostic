# DESIGN.md — Visual direction & design tokens

> Purpose: give Claude Code a concrete, reliable source for the app's look and
> feel. Fill in the values below from the DXC reference page (see §1), attach the
> screenshots, and Claude Code themes the UI from these tokens. This replaces
> "mimic this URL" with exact values, which is far more reliable.

---

## 0. How to use this file

1. Open the DXC reference page in your browser (see §1).
2. Grab the values below. Fastest ways to read them:
   - **Colors:** right-click an element → Inspect → read the `color` /
     `background-color` hex in DevTools; or use a browser color-picker extension.
   - **Fonts:** in DevTools, select a heading and a paragraph, read
     `font-family`, `font-size`, `font-weight` in the Computed panel.
   - **Spacing / radius / shadow:** inspect a button and a card; read
     `border-radius`, `padding`, `box-shadow`.
3. Attach 2–3 screenshots (hero, a content/card section, footer).
4. Hand this file + screenshots to Claude Code with the Phase 2 prompt.

**Rule:** approximate the DXC *aesthetic* — do NOT copy DXC's exact markup or
proprietary assets (logos, icon sets, photography). Everything here becomes CSS
variables (design tokens) so the theme can be swapped for DXC's real brand kit
later in one place.

---

## 1. Reference material

- **DXC reference page URL(s):** `______________________________________`
- **Screenshots attached:** [ ] hero  [ ] content/cards  [ ] footer  [ ] other: ___
- **Overall impression (1–2 lines):** e.g. "clean, corporate, lots of white space,
  dark headings, one strong accent color, restrained." → `__________________`

---

## 2. Color tokens

Fill in hex values. Leave blank any that don't apply; Claude Code will derive
sensible states (hover/active) if not specified.

| Token | Purpose | Value (hex) |
|-------|---------|-------------|
| `--color-primary` | Main brand color (primary buttons, key accents) | `#______` |
| `--color-primary-hover` | Primary hover/active state | `#______` |
| `--color-secondary` | Secondary brand color | `#______` |
| `--color-accent` | Highlight / call-to-action pop | `#______` |
| `--color-bg` | Page background | `#______` |
| `--color-surface` | Card / panel background | `#______` |
| `--color-text` | Primary body text | `#______` |
| `--color-text-muted` | Secondary / helper text | `#______` |
| `--color-border` | Card & input borders, dividers | `#______` |
| `--color-success` | Positive / on-track (charts, gap closed) | `#______` |
| `--color-warning` | Attention (medium gap) | `#______` |
| `--color-danger` | Large gap / binding constraint emphasis | `#______` |

**Chart palette** (for the radar + capability heatmap — needs to read clearly and
be colorblind-friendly). List 4–6 hues, ideally one per transformation area:

- Area 1 (Intent & Governance): `#______`
- Area 2 (Platform & Infrastructure): `#______`
- Area 3 (Engineering & Operations): `#______`
- Area 4 (AI Value Realization & Economics): `#______`
- Current-state series: `#______`  ·  Target-state series: `#______`

> Note: current-vs-target should be distinguishable by more than color alone
> (e.g. fill vs. outline, solid vs. dashed) for accessibility.

---

## 3. Typography tokens

| Token | Purpose | Value |
|-------|---------|-------|
| `--font-heading` | Headings font-family | `______________` |
| `--font-body` | Body font-family | `______________` |
| `--font-fallback` | System fallback stack | `system-ui, -apple-system, Segoe UI, Roboto, sans-serif` |
| Heading weight | e.g. 600 / 700 | `______` |
| Body weight | e.g. 400 | `______` |
| Base body size | e.g. 16px | `______` |

- **If DXC uses a licensed/paid font** you can't ship: note it here and pick the
  closest free Google Font as a stand-in → licensed: `________`, stand-in: `________`.
- Type scale (fill if you have a preference, else Claude Code uses a standard
  modular scale): H1 `___` · H2 `___` · H3 `___` · body `___` · small `___`.

---

## 4. Shape, spacing & elevation tokens

| Token | Purpose | Value |
|-------|---------|-------|
| `--radius-sm` | Inputs, small controls | `___px` |
| `--radius-md` | Buttons, cards | `___px` |
| `--radius-lg` | Large panels / modals | `___px` |
| `--space-unit` | Base spacing unit (4 or 8px is typical) | `___px` |
| `--shadow-card` | Card elevation | e.g. `0 1px 3px rgba(0,0,0,0.1)` → `__________` |
| `--container-max` | Max content width | e.g. `1120px` → `______` |

---

## 5. Component style notes

Short, plain-language descriptions Claude Code can follow. Fill what you can tell
from the reference page; leave the rest for Claude Code's judgment.

- **Buttons:** shape (pill / rounded / square) `______`; primary is (solid fill /
  outline) `______`; uppercase text? `______`; any arrow/icon convention? `______`
- **Cards/panels:** border (yes/no) `___`, shadow (subtle/pronounced/none) `___`,
  corner radius feel `___`.
- **Header/nav:** dark or light bar? `___`; logo left, links right? `___`
  (we'll use a neutral placeholder logo, not DXC's).
- **Links:** color `#______`; underlined always / on hover only `______`.
- **Overall density:** airy / balanced / compact → `______`.
- **Dark mode needed for V1?** yes / no → `___` (default: no).

---

## 6. Tone of the UI copy (optional but useful)

- Voice: e.g. "confident, board-level, plain English, no jargon." → `__________`
- Reminder for Claude Code: every result view stays **indicative / directional**
  (not an audit verdict) per CLAUDE.md. Keep that framing in headings and labels.

---

## 7. Implementation guidance (for Claude Code — leave as-is)

- Emit all tokens as CSS custom properties on `:root` in a single `theme.css` (or a
  `tokens.ts`), and reference them everywhere. **No hard-coded hex or px in
  components.** This is what makes the DXC-brand swap a one-file change.
- Provide sensible fallbacks for any token left blank above rather than failing.
- Meet WCAG AA contrast for text on backgrounds and for chart series; if a chosen
  DXC color fails contrast for text, keep it for accents and pick an accessible
  near-shade for text.
- Do not import DXC logos, icon fonts, or imagery. Use a neutral placeholder logo
  and an open-licensed icon set (e.g. lucide-react, already in the stack plan).
- Keep the theme centralized so DXC operations can drop in their real brand kit at
  handoff.
