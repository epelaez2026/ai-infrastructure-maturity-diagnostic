import { Area, CapabilityResponse, MaturityLevel } from '@/core/types'
import { Question } from './Question'

interface AreaViewProps {
  area: Area
  responses: Map<string, CapabilityResponse>
  onResponseChange: (capabilityId: string, current: MaturityLevel | null, target: MaturityLevel | null) => void
}

export function AreaView({ area, responses, onResponseChange }: AreaViewProps) {
  const isAreaComplete = area.capabilities.every((cap) => {
    const response = responses.get(cap.id)
    return response && response.current !== null && response.target !== null && response.target >= response.current
  })

  return (
    <section className="area-view">
      <div className="area-header">
        <h2 className="area-title">{area.name}</h2>
        <p className="area-subtitle">
          {area.capabilities.length} capabilities
          {isAreaComplete && <span className="completion-badge">✓ Complete</span>}
        </p>
      </div>

      <div className="questions-list">
        {area.capabilities.map((capability) => {
          const response = responses.get(capability.id)
          return (
            <Question
              key={capability.id}
              capability={capability}
              currentValue={response?.current ?? null}
              targetValue={response?.target ?? null}
              onCurrentChange={(current) =>
                onResponseChange(capability.id, current, response?.target ?? null)
              }
              onTargetChange={(target) =>
                onResponseChange(capability.id, response?.current ?? null, target)
              }
            />
          )
        })}
      </div>
    </section>
  )
}
