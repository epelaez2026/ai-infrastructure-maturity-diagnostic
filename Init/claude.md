# CLAUDE.md — Markdown Specification for -- AI Infrastructure Maturity Self-Diagnostic

> This file is the source of truth for the project. Claude Code reads it at the
> start of every session. Keep it current: when an architectural decision, scope
> boundary, or convention changes, update this file in the same commit.

---

## 1. What this is

A lightweight, web-based **self-diagnostic** that lets an enterprise prospect
assess their AI-infrastructure maturity in a few minutes, see an indicative
visual result, receive high-level directional guidance, and be invited to engage
DXC for the full AI Infrastructure Strategy engagement.

This is a **pre-sales teaser**, not the paid product. Its single job is to create
a credible, self-serve taste of the diagnostic and generate a qualified lead. It
must never try to replace the guided, evidence-based consulting engagement.

**Definition of done for V1:** a prospect can complete a ~14-question assessment,
view a radar chart and capability heatmap of current-vs-target maturity, read
directional recommendations, download a branded 2-page PDF summary, and submit
their contact details to request a DXC executive briefing.

---

## 2. Core product principles (do not violate)

1. **Teaser, not substitute.** The real assessment is a *guided diagnostic
   conversation* run by DXC practitioners through interviews and workshops. This
   app previews it; it does not reproduce it. When in doubt about how much
   capability to add, add less.
2. **The score is a by-product.** The value of the real engagement is the
   observations, evidence, and shared understanding it generates. In the app, the
   number is a conversation-starter and a hook — never presented as an audit-grade
   verdict. UI copy must reflect this ("indicative", "directional", "a starting
   point for a conversation").
3. **Protect the IP.** The proprietary evidence catalog, the full rubric detail,
   the "AI Factory Readiness Index", and internal scoring methodology are **not**
   shipped to the browser and **not** referenced in public-facing content. The app
   uses only the level *descriptors* needed to ask questions and label results.
4. **Evidence is the moat — so the teaser is honest about its own limits.** The
   app explicitly tells the user that a real maturity rating requires evidence
   validation, which is exactly what the DXC engagement provides. This is both
   ethically correct and the core sales argument.
5. **Board-readable language.** Copy must be legible to a non-technical executive
   (CIO, CISO, CFO, chief risk officer) — not just an architect.

---

## 3. The maturity model (authoritative content)

Source of truth for content: **`..\Content\CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx`**
(the gold-source maturity model) and the offering definition
**`..\Content\ClearFoundation AI Infrastructure Strategy V0.2.pdf`**. The app's rubric asset
is derived from these — never invent capabilities, levels, or descriptions.

> **Gold source:** V0.4 US supersedes V0.2 and V0.3. It is the American-English
> master (all UK/US spelling inconsistencies fixed) with tabs renamed to
> "AI Value Realization & Econ." and "AI Infra Transformation". Per DXC's
> region-independence policy, this is the US-region artifact. Always use V0.4 US
> for capability names, level descriptors, and evidence content.

**What the diagnostic tool is for (authoritative purpose).** In the paid
engagement, the tool facilitates structured discussion during stakeholder
interviews and workshops, helping practitioners and clients: (1) assess
current-state maturity across capabilities; (2) define an appropriate target-state
maturity over a 1–3-year horizon; (3) identify structural gaps between current and
target; (4) surface transformation priorities and dependencies; and (5) establish
an early basis for an **AI Factory Readiness Index** (developed in later phases).
The session is **not a scoring exercise alone** — it is a guided diagnostic
conversation designed to generate observations, evidence, and insights for
transformation. The web app is a lightweight, self-serve preview of purposes
(1)–(4); it does not attempt the AI Factory Readiness Index or the evidence
validation, which remain in the paid engagement.

### Four transformation areas → 14 capabilities (3 / 4 / 3 / 4)

**Area 1 — Intent & Governance**
- Strategic Intent and Workload Portfolio
- Governance, Risk, and Compliance
- Data and Knowledge Readiness for AI

**Area 2 — Platform & Infrastructure**
- Facilities and Sustainability Readiness
- Network and Interconnect
- Compute Platform Readiness
- Storage and Data Movement

**Area 3 — Engineering & Operations**
- Inference Platform Engineering & Operations
- Reliability, Observability, & Lifecycle Monitoring
- People, Operating Model, & Service Management

**Area 4 — AI Value Realization & Economics**
- FinOps and Inference Economics
- AI Value Measurement & Attribution
- AI Portfolio Performance & Optimization
- AI Adoption & Business Integration

### Six maturity levels (0–5)

| Level | Name |
|-------|------|
| 0 | No AI Readiness |
| 1 | Experimental, Isolated AI |
| 2 | Emerging AI Capability |
| 3 | Structured AI Platform |
| 4 | Optimized AI Factory |
| 5 | Autonomous AI Infrastructure |

Each capability has a plain-language descriptor per level (0–5), used both as the
answer anchors in the questionnaire and as result labels. The **AI Factory** is the
named target state.

### Scoring logic (V1)

- Each capability is answered on the 0–5 scale for **current state**, and the
  assessment also captures a **desired 1–3-year target state** on the same 0–5
  scale (confirmed V1 requirement). Both feed the gap view.
- **Gap analysis** = target minus current, per capability and per area. The results
  dashboard visualizes current-vs-target and surfaces the largest gaps as the
  primary transformation priorities. This mirrors the diagnostic tool's own
  purpose: assess current state, define a target over a 1–3-year horizon, and
  identify the structural gaps between them.
- **Area score** = average of its capability scores (rounded for display, exact
  for charts).
- **Overall indicative level** = average of the four area scores.
- **Binding-constraint callout:** identify and name the single lowest-scoring
  capability as the client's "binding constraint" / starting point. This previews
  the real model's binding-constraint logic *without* implementing full gating.
  Frame it as an opportunity, not a failure.
- All scoring lives in a **pure, unit-tested TypeScript module**. No scoring logic
  in UI components.

### Content, not code

The rubric (areas, capabilities, level descriptors, question text, recommendation
snippets) is a **structured data asset** (JSON/TS) bundled with the app, editable
without touching component code. American English spelling throughout the app; the
gold source (V0.4 US) is already fully American, so the app asset inherits US
spelling directly (e.g. Optimization, Realization) — no normalization step needed.

---

## 4. Architecture

### Frontend (where most of the app lives)
- **React + TypeScript + Vite**, single-page application.
- **Charts:** Recharts (radar for the 4 areas; bar/heatmap for the 14
  capabilities). MIT-licensed, React-native.
- **Structure:**
  - Landing / intro (positioning, "why this matters", what they'll get)
  - Questionnaire flow (one screen per transformation area; ~14 questions; 0–5
    answer anchors drawn from the level descriptors; captures **both** current
    state and a desired 1–3-year target state per capability)
  - Results dashboard (radar overlaying current vs. target + capability heatmap +
    current-vs-target gap view highlighting the largest gaps + binding-constraint
    callout)
  - Directional recommendations (curated, rules-based snippets keyed to score
    bands and lowest capabilities — NOT LLM-generated in V1)
  - Lead capture + CTA ("Request a 60-minute executive briefing with DXC")
- **State:** React state only. **No browser storage** (no localStorage/
  sessionStorage) — keep results in memory for the session.
- **Scoring module:** pure TS, fully unit-tested, imported by the results view.

### Backend (deliberately minimal)
- **Lead capture:** one serverless function (AWS Lambda + API Gateway, or the
  Amplify equivalent) that validates and stores a submitted lead in **DynamoDB**
  and notifies the sales alias via **SES**. This is the only strictly required
  backend for V1.
- **PDF summary (high-value, optional):** a serverless function that renders the
  result set into a branded 2-page PDF takeaway matching the offering's "2-page
  self-assessment" artifact. Frontend can develop against a mock until this exists.
- **Explicitly NOT in V1:** user accounts / auth, saved sessions, an admin portal,
  a client database of assessment history, and any LLM inference call. Do not add
  these without an explicit scope change recorded in this file.

### Data & privacy
- The only personal data collected is the lead-capture form. Treat it as PII.
- No PII in URLs, query strings, logs, or client-side storage.
- Confirm the collectible-fields list and retention with DXC before building the
  capture path (see Open Questions).

---

## 5. Deployment & handoff

This app is built/tested on a personal AWS domain, then **handed to DXC operations
to host under dxc.com.** Handoff-friendliness is a first-class requirement.

- **Now (fast iteration):** AWS **Amplify Hosting** — Git-based CI/CD, automatic
  SSL, SPA URL-rewrites, branch previews.
- **Design for handoff:** define **all** infrastructure as code (**AWS CDK** or
  CloudFormation) from day one, so DXC ops can redeploy onto their standard pattern
  (most likely **S3 + CloudFront + WAF** behind their DNS and security tooling).
- **Non-negotiables that make the migration painless:**
  - No hardcoded domains, secrets, regions, or endpoints — everything via
    environment config.
  - Clean separation of static build output vs. API.
  - WAF-ready, CloudFront access logging, dev/test/prod environment separation.
  - A `HANDOFF.md` for DXC ops: build commands, env vars, IaC deploy steps,
    architecture diagram, and known constraints.

---

## 6. Tech stack summary

| Layer | Choice |
|-------|--------|
| Frontend framework | React + TypeScript + Vite |
| Charts | Recharts |
| Styling | (decide re: DXC design system — see Open Questions) |
| Scoring | Pure TypeScript module + unit tests |
| Lead API | API Gateway + Lambda (or Amplify function) |
| Storage | DynamoDB (leads only) |
| Email | SES (sales notification) |
| PDF | Lambda-based renderer (optional V1) |
| Hosting (now) | AWS Amplify Hosting |
| Hosting (target) | S3 + CloudFront + WAF under dxc.com |
| IaC | AWS CDK (or CloudFormation) |

---

## 7. Conventions

- **Language:** TypeScript everywhere; `strict` mode on. No `any` without a
  written reason.
- **Spelling:** American English in all UI copy and content assets.
- **Testing:** the scoring/gap logic must have unit tests and must pass before UI
  work depends on it. Prefer testable pure functions over logic embedded in
  components.
- **Commits:** small, focused, reversible. One logical change per commit. Never
  leave the tree in a broken state between phases.
- **Content vs. code:** rubric and copy live in data/content files, not hardcoded
  in components.
- **No secrets in the repo.** Env config only.
- **Accessibility:** semantic HTML, keyboard-navigable questionnaire, sufficient
  color contrast in charts.

---

## 8. Build phases (follow in order)

1. **Phase 0 — Spec & scaffold.** This file + Vite/React/TS project scaffold.
   Commit.
2. **Phase 1 — Rubric data + scoring engine (headless).** Convert the V0.2 model
   into the typed rubric asset; build and **unit-test** scoring/gap/binding-
   constraint functions before any UI.
3. **Phase 2 — Frontend, screen by screen.** Questionnaire → results dashboard →
   landing/CTA. Commit and visually verify each screen before moving on. This is
   the phase to iterate on look and feel.
4. **Phase 3 — Thin backend.** Lead-capture Lambda + DynamoDB + SES + IaC; then
   optional PDF generation. Frontend develops against a mock API until ready.
5. **Phase 4 — Deployment & handoff hardening.** IaC, WAF, env config, `HANDOFF.md`.

**Working style with Claude Code:** let Claude own the deterministic, testable
layers (rubric, scoring, IaC, Lambda) in tight verify-as-you-go loops; keep the
human in the driver's seat for the visual/UX layer. Small commits over big
prompts.

---

## 9. Source materials (in the project Files)

- `ClearFoundation AI Infrastructure Strategy V0.2.pdf` — **primary** offering
  definition (positioning, deliverables, sales motion, 5-day Sprint).
- `CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx` — **primary, gold-source**
  diagnostic tool (4 areas, 14 capabilities, 6 levels, per-cell descriptors and
  evidence notes). American-English master; supersedes V0.2 and V0.3.
- Supplementary landscape/research PDFs — context only; the two primary sources
  above win on any conflict.

**Sourcing rule (project-wide):** The project Files are the **primary source of
data for every request and task** — the offering PDF and the V0.4 US gold-source
tool define the offering, the model, and the terminology. But it is **critical to
always also check external sources** (the internet and LLM knowledge) on every
task: for current regulations (EU AI Act, NIST AI RMF, ISO/IEC 42001, OWASP LLM
Top 10), current AWS practice, competitive/market context, and any time-sensitive
fact. Internal Files win on offering definition and model content; external
sources keep everything current and defensible. Never rely on Files alone for
anything the outside world can change.

---

## 10. Guardrails for content & recommendations

- Recommendations are **curated and rules-based** in V1 — reviewed, on-message,
  legally safe. No live LLM generation of client-facing text.
- No competitor disparagement; no specific vendor lock-in claims; DXC-partner
  neutrality until a client has chosen a stack.
- No pricing, no contractual commitments, no guarantees of outcomes in app copy.
- Regulatory references must be current and accurately attributed (check
  externally before shipping any regulatory claim).
- Every result view carries a short disclaimer: indicative, not an audit; a
  starting point for a conversation with DXC.

---

## 11. Open questions (resolve before or early in the build)

- [x] **DXC design system:** RESOLVED - DESIGN.md Style Extractor - TypeUI Google Extension
  was used to extract the Style from dxc.com. SKILL.md (see in .claude\skils\design-system).
- [ ] **Lead-capture fields & retention:** exact fields, consent language, storage
  region, and retention period — needs DXC privacy/GDPR sign-off before Phase 3.
- [x] **Target-state step:** RESOLVED — V1 captures **both** current state and a
  desired 1–3-year target state, and presents a gap view. This is a confirmed
  requirement (see §3 Scoring logic and §4 Frontend).
- [ ] **Binding-constraint framing:** confirm we surface the lowest capability as
  a "starting point" without exposing the full binding-constraint methodology.
- [X] **PDF in V1?** RESOLVED the branded 2-page PDF ships in V1.1.
- [ ] **Domain for testing:** the specific AWS test subdomain to use before dxc.com
  handoff.
