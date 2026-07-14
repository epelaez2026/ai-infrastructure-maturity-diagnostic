import { useState } from 'react'
import { rubric, scoreAssessment } from './core'
import { QuestionnaireFlow, MaturityRadar, CapabilityHeatmap } from './components'
import { LeadCaptureForm } from './components/LeadCaptureForm'
import { LayoutWrapper } from './components/Layout'
import { downloadPdf } from './services/pdfGenerator'
import './styles/layout.css'
import type { CapabilityResponse, AssessmentResult } from './core/types'

type AppStep = 'intro' | 'questionnaire' | 'results'
type CurrentPage = 'selfDiagnostic' | 'clearfoundation' | 'faqs'

function App() {
  const [currentPage, setCurrentPage] = useState<CurrentPage>('selfDiagnostic')
  const [menuOpen, setMenuOpen] = useState(false)
  const [step, setStep] = useState<AppStep>('intro')
  const [result, setResult] = useState<AssessmentResult | null>(null)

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

  const handleSubmenuClick = (page: CurrentPage) => {
    setCurrentPage(page)
    setMenuOpen(false)
    // Reset questionnaire state when changing pages
    setStep('intro')
    setResult(null)
  }

  const handleMenuToggle = () => {
    setMenuOpen(!menuOpen)
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'selfDiagnostic':
        return (
          <div className="app">
            {step === 'intro' && <IntroScreen onStart={handleStartAssessment} />}

            {step === 'questionnaire' && (
              <QuestionnaireFlow onComplete={handleQuestionnaireComplete} onCancel={handleCancelQuestionnaire} />
            )}

            {step === 'results' && result && <ResultsScreen result={result} onReset={handleReset} />}
          </div>
        )
      case 'clearfoundation':
        return <ClearfoundationPage />
      case 'faqs':
        return <FAQsPage />
      default:
        return null
    }
  }

  return (
    <LayoutWrapper
      activeSubmenuItem={currentPage}
      onSubmenuClick={handleSubmenuClick}
      menuOpen={menuOpen}
      onMenuToggle={handleMenuToggle}
    >
      {renderContent()}
    </LayoutWrapper>
  )
}

function ClearfoundationPage() {
  return (
    <section className="screen">
      <div className="screen-container">
        <div className="intro-content">
          <h1>ClearFoundation Assessment</h1>
          <p>ClearFoundation Assessment page coming soon.</p>
        </div>
      </div>
    </section>
  )
}

function FAQsPage() {
  return (
    <section className="screen">
      <div className="screen-container">
        <div className="intro-content">
          <h1>Frequently Asked Questions</h1>
          <p>FAQs page coming soon.</p>
        </div>
      </div>
    </section>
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
  const handleDownloadPDF = async () => {
    try {
      const today = new Date().toISOString().split('T')[0]
      await downloadPdf(result, {
        generatedDate: today,
        prospectName: undefined,
        companyName: undefined,
        contactUrl: undefined,
        contactEmail: undefined
      })
    } catch (error) {
      console.error('Failed to download PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }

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

          <LeadCaptureForm />

          <div className="results-actions">
            <button onClick={handleDownloadPDF} className="button button-primary">
              Download PDF Report
            </button>
            <button onClick={onReset} className="button button-secondary">
              Start New Assessment
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default App
