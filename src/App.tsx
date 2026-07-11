import { useState } from 'react'
import { rubric, scoreAssessment, validateResponses } from './core'

function App() {
  const [responses, setResponses] = useState<Record<string, { current: number; target: number }>>({})
  const [result, setResult] = useState<any>(null)
  const [step, setStep] = useState<'intro' | 'questionnaire' | 'results'>('intro')

  const handleStartAssessment = () => {
    setStep('questionnaire')
  }

  const handleSubmitResponses = () => {
    try {
      validateResponses(responses)
      const scoringResult = scoreAssessment(rubric, responses)
      setResult(scoringResult)
      setStep('results')
    } catch (error) {
      alert(`Validation error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const handleReset = () => {
    setResponses({})
    setResult(null)
    setStep('intro')
  }

  return (
    <div className="app">
      {step === 'intro' && (
        <div className="intro-screen">
          <h1>AI Infrastructure Maturity Self-Diagnostic</h1>
          <p>
            Assess your organization's AI-infrastructure readiness in a few minutes.
            This diagnostic is indicative — a starting point for a conversation with DXC.
          </p>
          <button onClick={handleStartAssessment}>Begin Assessment</button>
        </div>
      )}

      {step === 'questionnaire' && (
        <div className="questionnaire-screen">
          <h2>Assessment Questionnaire</h2>
          <p>Rate your organization's current state and desired 1–3-year target for each capability.</p>

          {/* Phase 2: iterate on questionnaire flow here */}
          <div className="placeholder">
            Questionnaire form (14 capabilities, 0–5 scales for current & target) — Phase 2
          </div>

          <button onClick={handleSubmitResponses}>View Results</button>
        </div>
      )}

      {step === 'results' && result && (
        <div className="results-screen">
          <h2>Your Maturity Assessment Results</h2>

          {/* Phase 2: results visualization (radar, heatmap, recommendations) */}
          <div className="placeholder">
            Results dashboard (radar chart, capability heatmap, binding constraint, recommendations) — Phase 2
          </div>

          <pre style={{ fontSize: '12px', overflow: 'auto', marginTop: '20px' }}>
            {JSON.stringify(result, null, 2)}
          </pre>

          <button onClick={handleReset}>Start Over</button>
        </div>
      )}
    </div>
  )
}

export default App
