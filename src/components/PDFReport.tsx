import React from 'react'
import { rubric } from '@/core'
import { maturityMatrix } from '@/core/maturityMatrix'
import { transitionFor, rationaleIntroFor, iconFor } from '@/core/capabilityTransitions'
import '@/styles/pdf.css'
import type { AssessmentResult } from '@/core/types'

function getTargetTierName(target: number): string {
  const tiers = [
    { threshold: 0.5, name: 'No AI Readiness' },
    { threshold: 1.5, name: 'Experimental, Isolated AI' },
    { threshold: 2.5, name: 'Emerging AI Capability' },
    { threshold: 3.5, name: 'Structured AI Platform' },
    { threshold: 4.5, name: 'Optimized AI Factory' },
    { threshold: 5.5, name: 'Autonomous AI Infrastructure' }
  ]

  for (let i = 0; i < tiers.length; i++) {
    if (target <= tiers[i].threshold) {
      return tiers[i].name
    }
  }

  return 'Autonomous AI Infrastructure'
}

/** Clamp a raw average score to the nearest discrete maturity level (0–5). */
function levelOf(value: number): number {
  return Math.max(0, Math.min(5, Math.round(value)))
}

const DxcLogo: React.FC = () => (
  <svg viewBox="0 0 860 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient
        id="dxc-logo-gradient"
        cx="-528.1"
        cy="658"
        fx="-528.1"
        fy="658"
        r="1"
        gradientTransform="translate(245234.6 54638.5) rotate(-15.8) scale(418.1 -180.8)"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#fbb77e" />
        <stop offset=".2" stopColor="#faa863" />
        <stop offset=".3" stopColor="#f9a061" />
        <stop offset=".6" stopColor="#f47d54" />
        <stop offset=".8" stopColor="#b78a99" />
        <stop offset="1" stopColor="#6d94cd" />
      </radialGradient>
    </defs>
    <path
      fill="url(#dxc-logo-gradient)"
      d="M220.1,60.8c32.9,0,59.6,26.7,59.6,59.5,0,32.8-26.7,59.5-59.6,59.5H61v-24.3h159.1c19.5,0,35.3-15.8,35.3-35.2s-15.8-35.2-35.3-35.2H61v-24.3h159.1ZM798,85h-159.1c-19.5,0-35.3,15.8-35.3,35.2s15.8,35.2,35.3,35.2h159.1v24.3h-159.1c-32.9,0-59.6-26.7-59.6-59.5,0-32.8,26.7-59.5,59.6-59.5h159.1v24.3ZM556.1,85c-26,0-44.2,11.5-63.6,23.7-6.3,4-12.6,7.9-19.3,11.5,6.6,3.6,13,7.5,19.3,11.5,19.3,12.2,37.6,23.7,63.6,23.7v24.3c-33,0-56.1-14.6-76.5-27.4-17-10.7-31.6-19.9-49.5-19.9s-32.6,9.2-49.5,19.9c-20.4,12.8-43.5,27.4-76.5,27.4v-24.3c26,0,44.2-11.5,63.6-23.7,6.3-4,12.6-7.9,19.3-11.5-6.6-3.6-13-7.5-19.3-11.5-19.3-12.2-37.6-23.7-63.6-23.7v-24.3c33,0,56.1,14.6,76.5,27.4,17,10.7,31.6,19.9,49.5,19.9h0c17.9,0,32.6-9.2,49.5-19.9,20.4-12.8,43.5-27.4,76.5-27.4v24.3Z"
    />
  </svg>
)

interface SlideHeaderProps {
  title: string
  subtitle?: string
}

const SlideHeader: React.FC<SlideHeaderProps> = ({ title, subtitle }) => (
  <div className="slide-header">
    <div className="header-titles">
      <div className="header-eyebrow">Indicative Self-Assessment</div>
      <div className="header-title">{title}</div>
      {subtitle && <div className="header-sub">{subtitle}</div>}
    </div>
    <div className="header-logo">
      <DxcLogo />
    </div>
  </div>
)

interface PDFReportProps {
  result: AssessmentResult
  metadata: {
    generatedDate: string
    prospectName?: string
    companyName?: string
    contactUrl?: string
    contactEmail?: string
  }
  pageSize?: 'letter' | 'a4'
}

export const PDFReport: React.FC<PDFReportProps> = ({ result, metadata }) => {
  const organizationName = metadata.companyName || 'your organization'

  // Level names keyed by level number (0–5) from the canonical rubric scale.
  const levelNames: Record<number, string> = {}
  rubric.scale.tiers.forEach(t => {
    levelNames[t.level] = t.name
  })

  // Maturity matrix rows render from Level 5 (top) down to Level 0 (bottom).
  const levelsDescending = [5, 4, 3, 2, 1, 0]

  // Slide 3 — top transformation priorities (largest gap first; N kept at 5).
  // priorities arrive pre-sorted by descending gap, so the first shown item
  // carries the largest gap and drives the intro's wide/moderate framing.
  const topPriorities = result.priorities.slice(0, 5)
  const topGap = topPriorities.length > 0 ? topPriorities[0].gap : 0

  // Gap bar: the ONE diagnostic figure allowed on slide 3 (documented exception
  // in SLIDE3_TRANSITION_NARRATIVE_INSTRUCTION.md). Shown only as a relative
  // orange bar — never a number — normalized against the 0–5 maturity scale.
  const GAP_SCALE_MAX = 5
  const gapBarPct = (gap: number) =>
    Math.max(0, Math.min(1, gap / GAP_SCALE_MAX)) * 100

  return (
    <div className="pdf-container">
      {/* ============================================================
          SLIDE 1 — Headline metrics
          ============================================================ */}
      <div className="pdf-slide">
        <SlideHeader
          title="AI Infrastructure Maturity"
          subtitle={`Prepared for ${organizationName} · ${metadata.generatedDate}`}
        />

        <div className="cards-grid">
          {/* Overall Maturity */}
          <div className="card">
            <div className="card-metric">
              <div className="card-label">Overall Maturity</div>
              <div className="card-value">{result.overallCurrent.toFixed(1)}</div>
              <div className="card-unit">out of 5</div>
              <div className="card-tier">{result.overallTier.name}</div>
            </div>
            <div className="card-explanation">
              <p>
                Your current AI infrastructure maturity, scored from 0 (No AI Readiness) to 5 (Autonomous AI Infrastructure) across four transformation areas. <strong>It reflects how ready your foundations, operations, and governance are to run AI reliably and at scale today</strong> — an indicative baseline, not a definitive audit.
              </p>
            </div>
          </div>

          {/* Target Maturity */}
          <div className="card">
            <div className="card-metric">
              <div className="card-label">Target Maturity</div>
              <div className="card-value">{result.overallTarget.toFixed(1)}</div>
              <div className="card-unit">1–3 year goal</div>
              <div className="card-tier">{getTargetTierName(result.overallTarget)}</div>
            </div>
            <div className="card-explanation">
              <p>
                <strong>The maturity level you aim to reach over a 1 to 3-year horizon</strong>, on the same 0–5 scale. It expresses ambition, not a prediction: how capable your AI infrastructure needs to become to support your intended use cases and business outcomes. The right target is rarely 5 — it's the level your strategy actually requires.
              </p>
            </div>
          </div>

          {/* Transformation Gap */}
          <div className="card">
            <div className="card-metric">
              <div className="card-label">Transformation Gap</div>
              <div className="card-value">{result.overallGap.toFixed(1)}</div>
              <div className="card-unit">levels</div>
              <div className="card-tier">Current to target</div>
            </div>
            <div className="card-explanation">
              <p>
                The distance between your current and target maturity, expressed in levels. <strong>It signals the scale of change ahead: a larger gap means more foundational work across people, process, and technology</strong>. It helps frame the ambition and effort of the journey, and where sequencing and prioritization will matter most.
              </p>
            </div>
          </div>

          {/* Starting Point */}
          <div className="card">
            <div className="card-metric">
              <div className="card-label">Starting Point</div>
              <div className="card-value text-value">{result.bindingConstraint.capabilityName}</div>
              <div className="card-unit">Lowest current capability</div>
            </div>
            <div className="card-explanation">
              <p>
                <strong>The capability with the lowest current maturity — a natural place to begin</strong>. Because weak foundations constrain everything built on top of them, addressing the lowest capability first often unlocks progress elsewhere. It highlights where early focus tends to yield the most leverage, not the only area that needs attention.
              </p>
            </div>
          </div>
        </div>

        <div className="slide-footer">
          <span className="footer-note">Indicative, not definitive — based on self-reported inputs.</span>
          <div className="footer-meta">
            <span>Slide 1</span>
            <span>© 2026 DXC Technology</span>
          </div>
        </div>
      </div>

      {/* ============================================================
          SLIDE 2 — Maturity matrix (replaces the spidergraph)
          ============================================================ */}
      <div className="pdf-slide">
        <SlideHeader title="AI Transformation Areas — Maturity by Level" />

        <div className="matrix-wrap">
          <table className="matrix">
            <colgroup>
              <col className="level-col" />
              <col className="area-col" />
              <col className="area-col" />
              <col className="area-col" />
              <col className="area-col" />
            </colgroup>
            <thead>
              <tr>
                <th className="corner">
                  <span className="corner-a">Maturity Level</span>
                  <br />
                  <span className="corner-b">Transformation Areas ▸</span>
                </th>
                {result.areas.map(area => (
                  <th key={area.code}>{area.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {levelsDescending.map(level => (
                <tr key={level}>
                  <td className="level-label">
                    <div className="lvl-num">Level {level}</div>
                    <div className="lvl-name">{levelNames[level]}</div>
                  </td>
                  {result.areas.map(area => {
                    const current = levelOf(area.currentAvg)
                    const target = levelOf(area.targetAvg)
                    const isCurrent = level === current
                    const isTarget = level === target && target !== current
                    const isGap = level > current && level < target
                    const cellClass = isCurrent
                      ? 'cell current'
                      : isTarget
                        ? 'cell target'
                        : isGap
                          ? 'cell gap'
                          : 'cell'
                    return (
                      <td key={area.code} className={cellClass}>
                        {isCurrent && <span className="tag current">Current</span>}
                        {isTarget && <span className="tag target">Target</span>}
                        {maturityMatrix[area.code][level]}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="slide-footer">
          <div className="legend">
            <div className="legend-item"><span className="sw current"></span> Current state of maturity</div>
            <div className="legend-item"><span className="sw target"></span> Target state (1–3 year)</div>
            <div className="legend-item"><span className="sw gap"></span> Identified gap</div>
          </div>
          <div className="footer-meta">
            <span>Slide 2</span>
            <span>© 2026 DXC Technology</span>
          </div>
        </div>
      </div>

      {/* ============================================================
          SLIDE 3 — Top Transformation Priorities
          ============================================================ */}
      <div className="pdf-slide">
        <SlideHeader title="What Moving From Current to Target Means" />

        <div className="slide-body transition-body">
          <p className="transition-intro">{rationaleIntroFor(topGap)}</p>

          <ol className="transition-list">
            {topPriorities.map(priority => (
              <li key={priority.capabilityId} className="transition-item">
                <span className="transition-icon" aria-hidden="true">
                  {iconFor(priority.capabilityId)}
                </span>
                <div className="transition-content">
                  <p className="transition-name">{priority.capabilityName}</p>
                  <div
                    className="transition-gapbar"
                    role="img"
                    aria-label="Relative size of the transformation gap"
                  >
                    <span
                      className="transition-gapbar-fill"
                      style={{ width: `${gapBarPct(priority.gap)}%` }}
                    />
                  </div>
                  <p className="transition-text">
                    {transitionFor(priority.capabilityId, priority.gap)}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="transition-note">
            {result.priorities.length > topPriorities.length && (
              <>
                <span>Further capabilities were assessed and are available in the full diagnostic.</span>
                <span className="transition-note-sep">|</span>
              </>
            )}
            <span className="transition-legend">
              <span className="transition-legend-bar" aria-hidden="true" />
              Required Transformation Gap
            </span>
          </p>
        </div>

        <div className="slide-footer">
          <span className="footer-note">Indicative starting point for a conversation with DXC — not a fixed roadmap.</span>
          <div className="footer-meta">
            <span>Slide 3</span>
            <span>© 2026 DXC Technology</span>
          </div>
        </div>
      </div>

      {/* ============================================================
          SLIDE 4 — Call to action
          ============================================================ */}
      <div className="pdf-slide">
        <SlideHeader title="This Self-Assessment Is a Starting Point" />

        <div className="slide-body">
          <div className="pdf-reference-strip">
            <div className="pdf-reference-strip-title">What the Levels Mean</div>
            <p style={{ margin: 0 }}>
              {rubric.scale.tiers.map(t => `${t.level} ${t.name}`).join('  ·  ')}
            </p>
          </div>

          <div className="pdf-cta-box">
            <p className="pdf-cta-body">
              A DXC AI Infrastructure Strategy engagement validates these findings through structured interviews and workshops, and produces a prioritized transformation roadmap aligned with your business objectives and compliance requirements.
            </p>
            <p className="pdf-cta-heading">Ready for the next step?</p>
            {metadata.contactUrl ? (
              <p className="pdf-cta-link">Request a 60-minute executive briefing: {metadata.contactUrl}</p>
            ) : metadata.contactEmail ? (
              <p className="pdf-cta-link">Request a 60-minute executive briefing: {metadata.contactEmail}</p>
            ) : (
              <p className="pdf-cta-link">Request a 60-minute executive briefing</p>
            )}
          </div>
        </div>

        <div className="slide-footer">
          <span className="footer-note">Results are indicative only.</span>
          <div className="footer-meta">
            <span>Slide 4</span>
            <span>© 2026 DXC Technology</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PDFReport
