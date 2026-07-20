import React from 'react'
import { buildNarrative } from '@/utils/pdfNarrative'
import { MaturityRadar } from '@/components/MaturityRadar'
import { rubric } from '@/core'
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

export const PDFReport: React.FC<PDFReportProps> = ({
  result,
  metadata,
  pageSize = 'letter'
}) => {
  const organizationName = metadata.companyName || 'your organization'
  const narrative = buildNarrative(result)

  const tierNames = rubric.scale.tiers.map(t => `${t.level} ${t.name}`).join(' · ')

  return (
    <div className={`pdf-container${pageSize === 'a4' ? ' pdf-a4' : ''}`}>
      {/* ============ PAGE 1: VERDICT ============ */}
      <div className="pdf-page">
        {/* Header */}
        <div className="pdf-header">
          <div className="pdf-logo">
            <svg viewBox="0 0 860 240" xmlns="http://www.w3.org/2000/svg" width="100" height="28">
              <defs>
                <style>
                  {`.st0 { fill: url(#radial-gradient); }`}
                </style>
                <radialGradient id="radial-gradient" cx="-528.1" cy="658" fx="-528.1" fy="658" r="1" gradientTransform="translate(245234.6 54638.5) rotate(-15.8) scale(418.1 -180.8)" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#fbb77e"/>
                  <stop offset=".2" stopColor="#faa863"/>
                  <stop offset=".3" stopColor="#f9a061"/>
                  <stop offset=".6" stopColor="#f47d54"/>
                  <stop offset=".8" stopColor="#b78a99"/>
                  <stop offset="1" stopColor="#6d94cd"/>
                </radialGradient>
              </defs>
              <path className="st0" d="M220.1,60.8c32.9,0,59.6,26.7,59.6,59.5,0,32.8-26.7,59.5-59.6,59.5H61v-24.3h159.1c19.5,0,35.3-15.8,35.3-35.2s-15.8-35.2-35.3-35.2H61v-24.3h159.1ZM798,85h-159.1c-19.5,0-35.3,15.8-35.3,35.2s15.8,35.2,35.3,35.2h159.1v24.3h-159.1c-32.9,0-59.6-26.7-59.6-59.5,0-32.8,26.7-59.5,59.6-59.5h159.1v24.3ZM556.1,85c-26,0-44.2,11.5-63.6,23.7-6.3,4-12.6,7.9-19.3,11.5,6.6,3.6,13,7.5,19.3,11.5,19.3,12.2,37.6,23.7,63.6,23.7v24.3c-33,0-56.1-14.6-76.5-27.4-17-10.7-31.6-19.9-49.5-19.9s-32.6,9.2-49.5,19.9c-20.4,12.8-43.5,27.4-76.5,27.4v-24.3c26,0,44.2-11.5,63.6-23.7,6.3-4,12.6-7.9,19.3-11.5-6.6-3.6-13-7.5-19.3-11.5-19.3-12.2-37.6-23.7-63.6-23.7v-24.3c33,0,56.1,14.6,76.5,27.4,17,10.7,31.6,19.9,49.5,19.9h0c17.9,0,32.6-9.2,49.5-19.9,20.4-12.8,43.5-27.4,76.5-27.4v24.3Z"/>
            </svg>
          </div>
          <div className="pdf-header-content">
            <div className="pdf-title">AI Infrastructure Maturity</div>
            <div className="pdf-title">Indicative Self-Assessment</div>
            <div className="pdf-subtitle">
              Prepared for {organizationName} · {metadata.generatedDate}
            </div>
          </div>
        </div>

        {/* Disclaimer Banner */}
        <div className="pdf-banner">
          <p className="pdf-banner-text">
            <strong>Indicative, not definitive.</strong> These results are based on self-reported inputs and provide a starting point for a conversation about your AI infrastructure maturity. A detailed assessment requires evidence validation through interviews and workshops.
          </p>
        </div>

        {/* Headline Cards with Explanatory Text — 2x2 Grid Layout */}
        <div className="pdf-cards-wrapper">
          <div className="pdf-cards-grid">
            {/* Overall Maturity Card */}
            <div className="pdf-card-with-explanation">
              <div className="pdf-card">
                <div className="pdf-card-label">Overall Maturity</div>
                <div className="pdf-card-value">{result.overallCurrent.toFixed(1)}</div>
                <div className="pdf-card-title">out of 5</div>
                <div className="pdf-body-small">{result.overallTier.name}</div>
              </div>
              <div className="pdf-explanation">
                <p className="pdf-explanation-text">
                  Your current AI infrastructure maturity, scored from 0 (No AI Readiness) to 5 (Autonomous AI Infrastructure) across four transformation areas. <strong>It reflects how ready your foundations, operations, and governance are to run AI reliably and at scale today</strong> — an indicative baseline, not a definitive audit.
                </p>
              </div>
            </div>

            {/* Target Maturity Card */}
            <div className="pdf-card-with-explanation">
              <div className="pdf-card">
                <div className="pdf-card-label">Target Maturity</div>
                <div className="pdf-card-value">{result.overallTarget.toFixed(1)}</div>
                <div className="pdf-card-title">1–3 year goal</div>
                <div className="pdf-body-small">{getTargetTierName(result.overallTarget)}</div>
              </div>
              <div className="pdf-explanation">
                <p className="pdf-explanation-text">
                  <strong>The maturity level you aim to reach over a 1 to 3-year horizon</strong>, on the same 0–5 scale. It expresses ambition, not a prediction: how capable your AI infrastructure needs to become to support your intended use cases and business outcomes. The right target is rarely 5 — it's the level your strategy actually requires.
                </p>
              </div>
            </div>

            {/* Transformation Gap Card */}
            <div className="pdf-card-with-explanation">
              <div className="pdf-card">
                <div className="pdf-card-label">Transformation Gap</div>
                <div className="pdf-card-value">{result.overallGap.toFixed(1)}</div>
                <div className="pdf-card-title">levels</div>
                <div className="pdf-body-small">Current to target</div>
              </div>
              <div className="pdf-explanation">
                <p className="pdf-explanation-text">
                  The distance between your current and target maturity, expressed in levels. <strong>It signals the scale of change ahead: a larger gap means more foundational work across people, process, and technology</strong>. It helps frame the ambition and effort of the journey, and where sequencing and prioritization will matter most.
                </p>
              </div>
            </div>

            {/* Starting Point Card */}
            <div className="pdf-card-with-explanation">
              <div className="pdf-card">
                <div className="pdf-card-label">Starting Point</div>
                <div className="pdf-card-title">{result.bindingConstraint.capabilityName}</div>
                <div className="pdf-body-small">Lowest current capability</div>
              </div>
              <div className="pdf-explanation">
                <p className="pdf-explanation-text">
                  <strong>The capability with the lowest current maturity — a natural place to begin</strong>. Because weak foundations constrain everything built on top of them, addressing the lowest capability first often unlocks progress elsewhere. It highlights where early focus tends to yield the most leverage, not the only area that needs attention.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Radar Chart & Maturity Matrix Section */}
        <div className="pdf-section">
          <h2 className="pdf-section-heading">AI Transformation Areas Maturity - Early Indications</h2>

          <div className="pdf-radar-matrix-container">
            {/* Radar Chart */}
            <div className="pdf-radar-section">
              <div style={{ position: 'relative', width: '100%', height: '180px' }}>
                <MaturityRadar result={result} />
              </div>
              <div className="pdf-chart-legend">
                ■ Current State (solid) · □ Target State (dashed)
              </div>
            </div>

            {/* Maturity Matrix */}
            <div className="pdf-matrix-section">
              <table className="pdf-maturity-matrix">
                <thead className="pdf-matrix-header">
                  <tr>
                    <th className="pdf-matrix-level-col">LEVEL</th>
                    <th className="pdf-matrix-level">LEVEL 0<br/>No AI Readiness</th>
                    <th className="pdf-matrix-level">LEVEL 1<br/>Experimental,<br/>Isolated AI</th>
                    <th className="pdf-matrix-level">LEVEL 2<br/>Emerging AI<br/>Capability</th>
                    <th className="pdf-matrix-level">LEVEL 3<br/>Structured AI<br/>Platform</th>
                    <th className="pdf-matrix-level">LEVEL 4<br/>Optimized AI<br/>Factory</th>
                    <th className="pdf-matrix-level">LEVEL 5<br/>Autonomous AI<br/>Infrastructure</th>
                  </tr>
                </thead>
                <tbody className="pdf-matrix-body">
                  {result.areas.map(area => (
                    <tr key={area.code}>
                      <td className="pdf-matrix-area">{area.name}</td>
                      <td className="pdf-matrix-cell">No strategy; limited capability</td>
                      <td className="pdf-matrix-cell">Pilot initiatives; basic structure</td>
                      <td className="pdf-matrix-cell">Emerging approach; framework defined</td>
                      <td className="pdf-matrix-cell">Formal structure; aligned to business</td>
                      <td className="pdf-matrix-cell">Mature capabilities; continuous improvement</td>
                      <td className="pdf-matrix-cell">Autonomous optimization; self-governing</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Starting Point Callout */}
        <div className="pdf-callout">
          <div className="pdf-callout-title">Starting Point</div>
          <div className="pdf-callout-label">{result.bindingConstraint.capabilityName}</div>
          <div className="pdf-callout-detail">Current maturity: <strong>Level {result.bindingConstraint.current}</strong></div>
          <p className="pdf-body-small" style={{ marginTop: '6px' }}>
            This capability has the lowest current maturity and is a natural starting point for your AI infrastructure transformation.
          </p>
        </div>

        {/* Narrative Paragraph */}
        <p className="pdf-body">{narrative}</p>

        {/* Footer */}
        <div className="pdf-footer">
          <div className="pdf-footer-left">
            <p className="pdf-footer-text">Generated: {metadata.generatedDate}</p>
          </div>
          <div className="pdf-footer-center">
            <p className="pdf-footer-text">Page 1 of 2</p>
          </div>
          <div className="pdf-footer-right">
            <p className="pdf-footer-text">© 2026 DXC Technology</p>
          </div>
        </div>
      </div>

      {/* ============ PAGE 2: DETAIL ============ */}
      <div className="pdf-page">
        {/* Maturity by Transformation Area */}
        <div className="pdf-section">
          <h2 className="pdf-section-heading">Maturity by Transformation Area</h2>
          <div className="pdf-card-grid">
            {result.areas.map(area => (
              <div key={area.code} className="pdf-card">
                <div className="pdf-card-label">{area.code}</div>
                <div className="pdf-card-title">{area.name}</div>
                <div className="pdf-stat">
                  <span className="pdf-stat-label">Current</span>
                  <span className="pdf-stat-value">{area.currentAvg.toFixed(1)}</span>
                </div>
                <div className="pdf-stat">
                  <span className="pdf-stat-label">Target</span>
                  <span className="pdf-stat-value">{area.targetAvg.toFixed(1)}</span>
                </div>
                <div className="pdf-stat">
                  <span className="pdf-stat-label">Gap</span>
                  <span className="pdf-stat-value">+{area.gapAvg.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Priorities */}
        <div className="pdf-section">
          <h2 className="pdf-section-heading">Top Transformation Priorities</h2>
          <ul className="pdf-list">
            {result.priorities.slice(0, 5).map((priority, idx) => (
              <li key={priority.capabilityId} className="pdf-list-item">
                <div className="pdf-list-rank">#{idx + 1}</div>
                <div className="pdf-list-content">
                  <p className="pdf-list-name">{priority.capabilityName}</p>
                  <p className="pdf-list-detail">
                    Current: {priority.current} → Target: {priority.target} (gap: {priority.gap})
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {result.priorities.length > 5 && (
            <p className="pdf-body-small">
              {result.priorities.length - 5} further capabilities were assessed and are available in the full diagnostic.
            </p>
          )}
        </div>

        {/* Tier Reference Strip */}
        <div className="pdf-reference-strip">
          <div className="pdf-reference-strip-title">What the Levels Mean</div>
          <p style={{ margin: 0, fontSize: '8px' }}>
            {tierNames}
          </p>
        </div>

        {/* Call to Action */}
        <div className="pdf-cta-box">
          <h3 className="pdf-cta-heading">This self-assessment is a starting point.</h3>
          <p className="pdf-cta-body">
            A DXC AI Infrastructure Strategy engagement validates these findings through structured interviews and workshops, and produces a prioritized transformation roadmap aligned with your business objectives and compliance requirements.
          </p>
          <p className="pdf-cta-heading">Ready for the next step?</p>
          {metadata.contactUrl ? (
            <p className="pdf-cta-link">
              Request a 60-minute executive briefing: {metadata.contactUrl}
            </p>
          ) : metadata.contactEmail ? (
            <p className="pdf-cta-link">
              Request a 60-minute executive briefing: {metadata.contactEmail}
            </p>
          ) : (
            <p className="pdf-cta-link">Request a 60-minute executive briefing</p>
          )}
        </div>

        {/* Footer */}
        <div className="pdf-footer">
          <div className="pdf-footer-left">
            <p className="pdf-footer-text">Results are indicative only.</p>
          </div>
          <div className="pdf-footer-center">
            <p className="pdf-footer-text">Page 2 of 2</p>
          </div>
          <div className="pdf-footer-right">
            <p className="pdf-footer-text">© 2026 DXC Technology</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PDFReport
