import { AssessmentResult, AreaCode } from '@/core/types'

interface CapabilityHeatmapProps {
  result: AssessmentResult
}

// Map maturity levels to color intensity
function getHeatmapColor(level: number | null): string {
  if (level === null) return '#f5f5f5'
  // Red (low) → Yellow (medium) → Green (high)
  if (level === 0) return '#ef5350' // red
  if (level === 1) return '#ff9800' // orange
  if (level === 2) return '#fdd835' // yellow
  if (level === 3) return '#66bb6a' // light green
  if (level === 4) return '#43a047' // green
  if (level === 5) return '#2e7d32' // dark green
  return '#f5f5f5'
}

function getTextColor(level: number | null): string {
  if (level === null || level === 0 || level === 1 || level === 2) return '#1d2833'
  return '#ffffff'
}

export function CapabilityHeatmap({ result }: CapabilityHeatmapProps) {
  // Create a flat list of all capabilities with their metrics
  const allCapabilities = result.areas.flatMap((area) =>
    area.capabilities.map((cap) => ({
      name: cap.capabilityName,
      areaCode: cap.areaCode,
      areaName: area.name,
      current: cap.current,
      target: cap.target,
      gap: cap.gap,
    }))
  )

  // Group by area for display
  const areaCodeOrder: AreaCode[] = [
    'INTENT_GOVERNANCE',
    'PLATFORM_INFRASTRUCTURE',
    'ENGINEERING_OPERATIONS',
    'VALUE_ECONOMICS',
  ]

  const groupedByArea = areaCodeOrder.map((areaCode) => ({
    areaCode,
    areaName: result.areas.find((a) => a.code === areaCode)?.name || '',
    capabilities: allCapabilities.filter((c) => c.areaCode === areaCode),
  }))

  return (
    <div className="capability-heatmap">
      <div className="heatmap-header">
        <h3>Capability Maturity Heatmap</h3>
        <p className="heatmap-description">
          Each capability is shown with current maturity (left) and target maturity (right). Green indicates higher
          maturity; red indicates areas for transformation.
        </p>
      </div>

      <div className="heatmap-legend">
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#ef5350' }}></span>
          Level 0
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#ff9800' }}></span>
          Level 1
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#fdd835' }}></span>
          Level 2
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#66bb6a' }}></span>
          Level 3
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#43a047' }}></span>
          Level 4
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#2e7d32' }}></span>
          Level 5
        </span>
      </div>

      <div className="heatmap-grid">
        {groupedByArea.map((group) => (
          <div key={group.areaCode} className="heatmap-area">
            <div className="area-name-header">{group.areaName}</div>
            <div className="capabilities-rows">
              {group.capabilities.map((cap) => (
                <div key={cap.name} className="capability-row">
                  <div className="capability-label">{cap.name}</div>

                  <div className="capability-cells">
                    <div className="cell-group">
                      <div className="cell-label">Current</div>
                      <div
                        className="heatmap-cell"
                        style={{
                          backgroundColor: getHeatmapColor(cap.current),
                          color: getTextColor(cap.current),
                        }}
                        title={`Current maturity: ${cap.current}`}
                      >
                        {cap.current}
                      </div>
                    </div>

                    <div className="cell-group">
                      <div className="cell-label">Target</div>
                      <div
                        className="heatmap-cell"
                        style={{
                          backgroundColor: getHeatmapColor(cap.target),
                          color: getTextColor(cap.target),
                        }}
                        title={`Target maturity: ${cap.target}`}
                      >
                        {cap.target}
                      </div>
                    </div>

                    <div className="cell-group">
                      <div className="cell-label">Gap</div>
                      <div
                        className="heatmap-cell gap-cell"
                        style={{
                          backgroundColor: cap.gap > 0 ? '#fff3cd' : '#e8f5e9',
                          color: cap.gap > 0 ? '#856404' : '#2e7d32',
                        }}
                        title={`Transformation gap: ${cap.gap} levels`}
                      >
                        {cap.gap > 0 ? `+${cap.gap}` : '0'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
