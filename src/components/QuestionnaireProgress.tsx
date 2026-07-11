import { Area } from '@/core/types'

interface QuestionnaireProgressProps {
  areas: Area[]
  currentAreaIndex: number
  completedAreas: Set<number>
}

export function QuestionnaireProgress({
  areas,
  currentAreaIndex,
  completedAreas,
}: QuestionnaireProgressProps) {
  return (
    <aside className="questionnaire-progress">
      <div className="progress-header">
        <h3>Assessment Progress</h3>
        <span className="progress-fraction">
          {completedAreas.size + (completedAreas.has(currentAreaIndex) ? 0 : 0)} / {areas.length} sections
        </span>
      </div>

      <nav className="progress-steps" aria-label="Assessment sections">
        <ol className="steps-list">
          {areas.map((area, idx) => (
            <li
              key={area.code}
              className={`step ${idx === currentAreaIndex ? 'step-active' : ''} ${
                completedAreas.has(idx) ? 'step-complete' : ''
              }`}
            >
              <button
                className="step-button"
                onClick={() => {
                  // This will be wired up by parent component
                }}
                aria-current={idx === currentAreaIndex ? 'step' : undefined}
              >
                <span className="step-number">{idx + 1}</span>
                <span className="step-label">{area.name}</span>
                {completedAreas.has(idx) && <span className="step-badge">✓</span>}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  )
}
