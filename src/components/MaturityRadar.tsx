import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, ResponsiveContainer } from 'recharts'
import { AssessmentResult } from '@/core/types'

interface MaturityRadarProps {
  result: AssessmentResult
}

export function MaturityRadar({ result }: MaturityRadarProps) {
  const data = result.areas.map((area) => ({
    name: area.name,
    current: parseFloat(area.currentAvg.toFixed(1)),
    target: parseFloat(area.targetAvg.toFixed(1)),
  }))

  return (
    <div className="maturity-radar">
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={data} margin={{ top: 20, right: 40, bottom: 20, left: 40 }}>
            <PolarGrid stroke="#e0e0e0" />
            <PolarAngleAxis dataKey="name" tick={{ fontSize: 12 }} />
            <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 12 }} />
            <Radar
              name="Current"
              dataKey="current"
              stroke="#2f6fd5"
              fill="#2f6fd5"
              fillOpacity={0.3}
              dot={{ fill: '#2f6fd5', r: 4 }}
            />
            <Radar
              name="Target"
              dataKey="target"
              stroke="#4caf50"
              fill="#4caf50"
              fillOpacity={0.15}
              dot={{ fill: '#4caf50', r: 4 }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-description">
        <p>
          The radar chart shows your current maturity (blue) across four transformation areas compared to your target
          (green). Larger gaps indicate higher transformation priority.
        </p>
      </div>
    </div>
  )
}
