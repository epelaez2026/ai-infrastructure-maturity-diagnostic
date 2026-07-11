import { Capability, MaturityLevel } from '@/core/types'

interface QuestionProps {
  capability: Capability
  currentValue: MaturityLevel | null
  targetValue: MaturityLevel | null
  onCurrentChange: (value: MaturityLevel) => void
  onTargetChange: (value: MaturityLevel) => void
}

export function Question({
  capability,
  currentValue,
  targetValue,
  onCurrentChange,
  onTargetChange,
}: QuestionProps) {
  return (
    <div className="question">
      <div className="question-header">
        <h3 className="question-title">{capability.name}</h3>
        <p className="question-description">{capability.description}</p>
      </div>

      <div className="question-content">
        {/* Current State */}
        <div className="scale-group">
          <label className="scale-label">Current State</label>
          <fieldset className="scale-options">
            <legend className="sr-only">Current maturity level (0-5)</legend>
            {capability.levels.map((level) => (
              <div key={`current-${level.level}`} className="scale-option">
                <input
                  type="radio"
                  id={`${capability.id}-current-${level.level}`}
                  name={`${capability.id}-current`}
                  value={level.level}
                  checked={currentValue === level.level}
                  onChange={(e) => onCurrentChange(parseInt(e.target.value) as MaturityLevel)}
                  className="scale-input"
                />
                <label htmlFor={`${capability.id}-current-${level.level}`} className="scale-item">
                  <span className="scale-headline">{level.headline}</span>
                  <span className="scale-detail">{level.detail}</span>
                </label>
              </div>
            ))}
          </fieldset>
        </div>

        {/* Target State */}
        <div className="scale-group">
          <label className="scale-label">Target State (1–3 years)</label>
          <fieldset className="scale-options">
            <legend className="sr-only">Target maturity level (0-5)</legend>
            {capability.levels.map((level) => (
              <div key={`target-${level.level}`} className="scale-option">
                <input
                  type="radio"
                  id={`${capability.id}-target-${level.level}`}
                  name={`${capability.id}-target`}
                  value={level.level}
                  checked={targetValue === level.level}
                  onChange={(e) => onTargetChange(parseInt(e.target.value) as MaturityLevel)}
                  className="scale-input"
                />
                <label htmlFor={`${capability.id}-target-${level.level}`} className="scale-item">
                  <span className="scale-headline">{level.headline}</span>
                  <span className="scale-detail">{level.detail}</span>
                </label>
              </div>
            ))}
          </fieldset>
        </div>
      </div>

      {/* Validation message if target < current */}
      {currentValue !== null && targetValue !== null && targetValue < currentValue && (
        <div className="question-error">
          Target maturity must be ≥ current maturity for a meaningful gap.
        </div>
      )}
    </div>
  )
}
