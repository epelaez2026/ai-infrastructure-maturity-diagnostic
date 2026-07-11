import { useState } from 'react'
import { rubric } from '@/core/rubric'
import { CapabilityResponse, MaturityLevel } from '@/core/types'
import { AreaView } from './AreaView'
import { QuestionnaireProgress } from './QuestionnaireProgress'

interface QuestionnaireFlowProps {
  onComplete: (responses: CapabilityResponse[]) => void
  onCancel: () => void
}

export function QuestionnaireFlow({ onComplete, onCancel }: QuestionnaireFlowProps) {
  const [currentAreaIndex, setCurrentAreaIndex] = useState(0)
  const [responses, setResponses] = useState<Map<string, CapabilityResponse>>(new Map())

  const currentArea = rubric.areas[currentAreaIndex]

  // Track which areas are complete (all capabilities have valid current and target)
  const completedAreas = new Set(
    rubric.areas
      .map((area, idx) =>
        area.capabilities.every((cap) => {
          const response = responses.get(cap.id)
          return (
            response &&
            response.current !== null &&
            response.target !== null &&
            response.target >= response.current
          )
        })
          ? idx
          : -1
      )
      .filter((idx) => idx !== -1)
  )

  const isCurrentAreaComplete = completedAreas.has(currentAreaIndex)
  const allAreasComplete = completedAreas.size === rubric.areas.length

  function handleResponseChange(capabilityId: string, current: MaturityLevel | null, target: MaturityLevel | null) {
    const newResponses = new Map(responses)
    const existing = newResponses.get(capabilityId)

    // Allow partial responses: save if either current or target is set
    if (current !== null || target !== null) {
      newResponses.set(capabilityId, {
        capabilityId,
        current: current ?? existing?.current ?? null,
        target: target ?? existing?.target ?? null,
      })
    } else {
      newResponses.delete(capabilityId)
    }
    setResponses(newResponses)
  }

  function handleNext() {
    if (currentAreaIndex < rubric.areas.length - 1) {
      setCurrentAreaIndex(currentAreaIndex + 1)
      // Scroll to top of area
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function handlePrevious() {
    if (currentAreaIndex > 0) {
      setCurrentAreaIndex(currentAreaIndex - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function handleSubmit() {
    if (allAreasComplete) {
      // Filter to only include complete responses (both current and target set)
      const allResponses = Array.from(responses.values()).filter(
        (r) => r.current !== null && r.target !== null
      ) as CapabilityResponse[]
      onComplete(allResponses)
    }
  }

  return (
    <div className="questionnaire-flow">
      <div className="questionnaire-container">
        <QuestionnaireProgress
          areas={rubric.areas}
          currentAreaIndex={currentAreaIndex}
          completedAreas={completedAreas}
        />

        <main className="questionnaire-main">
          <AreaView area={currentArea} responses={responses} onResponseChange={handleResponseChange} />

          <div className="questionnaire-actions">
            <button
              onClick={onCancel}
              className="button button-secondary"
              aria-label="Cancel assessment"
            >
              Cancel
            </button>

            {currentAreaIndex > 0 && (
              <button
                onClick={handlePrevious}
                className="button button-secondary"
                aria-label={`Go to previous section: ${rubric.areas[currentAreaIndex - 1].name}`}
              >
                ← Previous
              </button>
            )}

            {currentAreaIndex < rubric.areas.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!isCurrentAreaComplete}
                className="button button-primary"
                aria-label={`Go to next section: ${rubric.areas[currentAreaIndex + 1].name}`}
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!allAreasComplete}
                className="button button-primary"
                aria-label="Submit assessment and view results"
              >
                View Results
              </button>
            )}
          </div>

          {currentAreaIndex === rubric.areas.length - 1 && !allAreasComplete && (
            <p className="completion-message">
              Complete all sections above to view your results.
            </p>
          )}
        </main>
      </div>
    </div>
  )
}
